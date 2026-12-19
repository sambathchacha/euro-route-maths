import * as T from "three";
import { grid, mesh, pbr, paint, canvas, instances, batch } from "./mesh.js";
import { frame, random, mix, length, section, smooth } from "./route.mjs";
import { ground } from "./alps.js";
const tile = 160;
function direction(text) {
  return canvas(1024, 256, (c, w, h) => {
    c.fillStyle = "#035446";
    c.fillRect(0, 0, w, h);
    c.lineWidth = 7;
    c.strokeStyle = "#fffee9";
    c.beginPath();
    c.roundRect(8, 8, w - 16, h - 16, 16);
    c.stroke();
    c.fillStyle = "#cc211f";
    c.fillRect(52, 42, 150, 78);
    c.strokeRect(52, 42, 150, 78);
    c.fillStyle = "#e7f6f1";
    c.font = "bold 59px Arial";
    c.fillText("A2", 88, 103);
    c.font = "bold 90px Arial";
    c.fillText(text, 240, 111);
    c.font = "bold 70px Arial";
    c.fillText("Milano", 240, 205);
    for (let x of [126, 892]) {
      c.lineWidth = 14;
      c.beginPath();
      c.moveTo(x, 219);
      c.lineTo(x, 156);
      c.moveTo(x - 25, 184);
      c.lineTo(x, 155);
      c.lineTo(x + 25, 184);
      c.stroke();
    }
  });
}
function surface(assets) {
  const asphalt = pbr(0x848cad, 0.03, 0.69, {
    map: assets.road,
    normalMap: assets.normal,
    normalScale: new T.Vector2(0.47, 0.47),
    roughnessMap: assets.orm,
  });
  asphalt.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <map_fragment>",
        `
 #include <map_fragment>
 vec2 pos=vMapUv*5.;
 float lane=abs(mod(abs(pos.x)-1.15,3.6)-1.8);
 float rut=(1.-smoothstep(0.,.35,abs(lane-.87)));
 float patchValue=texture2D(map,vMapUv*.202).r;
 float edge=1.-smoothstep(.2,1.8,abs(pos.x));
 diffuseColor.rgb*=(.86+.84*patchValue-.19*rut-.42*edge);
 `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor+.12-.13*rut+.19*patchValue,.38,.95);
 `,
      );
  };
  return asphalt;
}
export function pass(scene, opt, assets) {
  const road = surface(assets);
  const white = pbr(0xeae6d9, 0, 0.7),
    silver = pbr(0xb9c0c8, 0.58, 0.32),
    concrete = pbr(0xb7bed1, 0, 0.81, { map: assets.concrete }),
    post = pbr(0x404550, 0.58, 0.47),
    amber = paint(0xffbf5b);
  const grass = pbr(0xdadeab, 0, 1, {
    map: assets.grass,
    side: T.DoubleSide,
    vertexColors: true,
  });
  grass.onBeforeCompile = (shader) => {
    shader.uniforms.crag = { value: assets.rock };
    shader.fragmentShader =
      "uniform sampler2D crag;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
 vec3 rock=texture2D(crag,vMapUv*.51).rgb;
 float stone=smoothstep(.1,.59,1.-abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y)+.35*rock.r);
 diffuseColor.rgb=mix(diffuseColor.rgb*texture2D(map,vMapUv).rgb,rock*vec3(.68,.66,.77),stone);
 `,
      );
  };
  const plaster = [0xf1dfbc, 0xe5ccae, 0xecc38b, 0xf5ebd7].map((c) =>
    pbr(c, 0, 0.96, { map: assets.plaster }),
  );
  const oak = pbr(0x926351, 0, 0.69, { map: assets.wood }),
    windowMat = pbr(0x253444, 0.45, 0.18),
    roof = pbr(0x4c4143, 0.2, 0.65, { map: assets.concrete });
  const cube = new T.BoxGeometry();
  const crags = new T.IcosahedronGeometry(0.52, opt.shadow ? 2 : 1);
  const pos = crags.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    let f =
      1 +
      0.13 * Math.cos(x * 16 + y * 7) * Math.sin(z * 12 - y * 8) +
      0.052 * Math.cos(x * 30 - y * 33 + z * 13);
    pos.setXYZ(i, x * f, y * f, z * f);
  }
  crags.computeVertexNormals();
  const distantRock = new T.IcosahedronGeometry(0.52, 0);
  const cragMat = pbr(0xa6a7c7, 0, 0.93, { map: assets.rock });
  const lamp = paint(0xffdfad);

  const sectors = [];
  for (let id = -1; id <= Math.ceil(length / tile) + 2; id++) {
    const start = id * tile,
      r = random(50 + id * 17391),
      root = new T.Group();
    scene.add(root);
    const { box, finish } = batch(root);
    const far = new T.Group(),
      near = new T.Group();
    root.add(far, near);
    const roadSteps = 80;
    mesh(
      root,
      grid(8, roadSteps, (i, j) => {
        let s = start + j * 2,
          d = mix(-10.56, 10.56, i / 8);
        return [frame(s).point(d), [d / 5, s / 5]];
      }),
      road,
      false,
    );
    const geometry = [];
    const ribbons = (m, profile, at = 0, to = tile, step = 2) => {
      const n = Math.ceil((to - at) / step);
      const g = grid(profile.length - 1, n, (i, j) => [
        frame(start + mix(at, to, j / n)).point(...profile[i]),
        [i * 0.13, (at + ((to - at) * j) / n) / 4],
      ]);
      geometry.push([m, g]);
    };
    ribbons(concrete, [
      [-0.62, -0.13],
      [-0.62, 0.24],
      [-0.31, 0.68],
      [-0.29, 0.94],
      [0.29, 0.94],
      [0.31, 0.68],
      [0.62, 0.24],
      [0.62, -0.13],
    ]);
    const supports = [],
      reflectors = [];
    for (let j = 0; j < tile; j += 5) {
      const a = frame(start + j);
      supports.push([
        new T.Matrix4()
          .makeRotationY(a.yaw)
          .scale(new T.Vector3(0.613, 0.32, 0.031))
          .setPosition(...a.point(0, 0.786)),
      ]);
    }
    for (let side of [-1, 1]) {
      const distances = [
        10.35, 11, 12.5, 14, 16, 19, 22, 25, 29, 34, 41, 49, 60, 74, 90, 110,
        136, 170, 215,
      ];
      mesh(
        root,
        grid(distances.length - 1, 64, (i, j) => {
          let s = start + j * 2.5,
            d = side * distances[i],
            h = ground(s, d),
            pt = frame(s).point(d, h);
          let shade =
            (0.62 +
              0.27 * Math.sin(s * 0.081 + d * 0.09) +
              0.07 * Math.sin(d * 0.39)) *
            (1 - smooth(24, 93, h) * 0.47);
          return [
            pt,
            [(pt[0] + h * side * 0.35) / 6, (pt[2] + h * 0.21) / 6],
            [shade, shade, shade],
          ];
        }),
        grass,
        true,
      );
      for (let d of [1.12, 8.35])
        ribbons(white, [
          [side * d - 0.085, 0.019],
          [side * d + 0.085, 0.019],
        ]);
      for (let t = 0; t < tile; t += 16)
        ribbons(
          white,
          [
            [side * 4.75 - 0.09, 0.019],
            [side * 4.75 + 0.09, 0.019],
          ],
          t,
          t + 6,
        );
      const rail = [
        [9.77, 0.54],
        [9.65, 0.6],
        [9.65, 0.65],
        [9.74, 0.705],
        [9.65, 0.78],
        [9.65, 0.82],
        [9.77, 0.86],
        [9.86, 0.86],
        [9.86, 0.54],
      ];
      ribbons(
        silver,
        (side > 0 ? rail : rail.slice().reverse()).map(([x, y]) => [
          x * side,
          y,
        ]),
      );
      for (let j = 0; j < tile; j += 4) {
        const a = frame(start + j);
        const matrix = (d, y, w, h, l) =>
          new T.Matrix4()
            .makeRotationY(a.yaw)
            .scale(new T.Vector3(w, h, l))
            .setPosition(...a.point(d, y));
        supports.push([matrix(9.86 * side, 0.415, 0.12, 0.88, 0.15)]);
        if (j % 16 === 0)
          reflectors.push(
            [matrix(side * 9.72, 0.92, 0.16, 0.12, 0.091)],
            [matrix(side * 0.322, 0.778, 0.078, 0.099, 0.063)],
          );
      }
    }
    instances(root, cube, post, supports);
    instances(root, cube, amber, reflectors, false);
    // All ribbons of a given material form a single draw per sector.
    const strips = batch(root);
    white.side = silver.side = concrete.side = T.DoubleSide;
    for (const [m, g] of geometry) strips.add(g, m);
    strips.finish();
    const signAt = [0, 6, 12, 19, 26, 29].includes(id) ? start + 94 : null;
    if (signAt !== null) {
      const f = frame(signAt);
      const sign = paint(0xffffff, {
        map: direction(id === 29 ? "Como" : section(signAt)[2]),
      });
      for (let d of [0.03, 10.6])
        box(post, 0.27, 7.88, 0.27, ...f.point(d, 3.94), f.yaw);
      for (let y of [5.9, 7.67])
        box(silver, 11.02, 0.16, 0.33, ...f.point(5.3, y), f.yaw);
      for (let i = 0; i < 14; i++)
        box(
          silver,
          0.083,
          1.94,
          0.09,
          ...f.point(i * 0.8 + 0.1, 6.8),
          f.yaw,
          0,
          i % 2 ? 0.41 : -0.41,
        );
      box(
        sign,
        8.34,
        2.085,
        0.106,
        ...frame(signAt - 0.26).point(4.84, 6.85),
        f.yaw,
      );
    }
    if ([3, 8, 16, 23, 27].includes(id)) {
      const f = frame(start + 55);
      box(concrete, 43, 0.98, 8, ...f.point(0, 6.21), f.yaw);
      for (let d of [-13, 0, 13])
        box(concrete, 1.12, 9, 3.7, ...f.point(d, 1.26), f.yaw);
      for (let dz of [-3.88, 3.88]) {
        const pos = (x, y) =>
          new T.Vector3(x, y, dz)
            .applyAxisAngle(new T.Vector3(0, 1, 0), f.yaw)
            .add(new T.Vector3(...f.point(0)));
        for (let y of [6.8, 7.26, 7.68])
          box(silver, 43, 0.09, 0.08, ...pos(0, y), f.yaw);
        for (let d = -21; d <= 21; d += 2)
          box(post, 0.074, 1, 0.08, ...pos(d, 7.21), f.yaw);
      }
    }
    // Hamlet plots on the uphill side. The masonry plinth continues into the slope.
    const village = [2, 3, 7, 9, 10, 14, 20, 21, 24, 27, 28].includes(id);
    if (village)
      for (let i = 0; i < 5; i++) {
        let s = start + 15 + i * 29,
          d = -19 - r() * 14,
          f = frame(s),
          a = f.yaw + 0.24 * (r() - 0.5),
          h = ground(s, d) - 1.12,
          p = new T.Vector3(...f.point(d, h));
        let floors = 2 + Math.floor(r() * 3),
          top = floors * 2.65;
        const part = (m, w, b, l, x, y, z, rz = 0) =>
          box(
            m,
            w,
            b,
            l,
            ...new T.Vector3(x, y, z)
              .applyAxisAngle(new T.Vector3(0, 1, 0), a)
              .add(p),
            a,
            0,
            rz,
          );
        part(concrete, 9.25, 17, 11.25, 0, -8.5, 0);
        part(plaster[(i + id) % 4], 9, top, 11, 0, top * 0.5, 0);
        for (let row = 0; row < 8; row++)
          part(oak, 8.52 - row * 1.04, 0.297, 11, 0, top + row * 0.233, 0);
        part(oak, 9.12, 2.5, 11.08, 0, top - 1.25, 0);
        for (let side of [-1, 1]) {
          part(
            roof,
            5.92,
            0.351,
            12.41,
            side * 2.64,
            top + 0.87,
            0,
            -side * 0.445,
          );
          for (let level = 0; level < floors; level++) {
            for (let j = -1; j < 2; j++) {
              part(
                plaster[3],
                0.083,
                1.49,
                0.265,
                j * 2.53,
                level * 2.65 + 1.35,
                side * 5.49,
              );
              part(
                oak,
                1.78,
                0.11,
                0.44,
                j * 2.53,
                level * 2.65 + 0.57,
                side * 5.49,
              );
              part(
                plaster[3],
                0.27,
                1.48,
                0.093,
                side * 4.5,
                level * 2.65 + 1.35,
                j * 2.92,
              );
              part(
                windowMat,
                1.42,
                1.48,
                0.21,
                j * 2.53,
                level * 2.65 + 1.35,
                side * 5.49,
              );
              part(
                windowMat,
                0.21,
                1.46,
                1.47,
                side * 4.5,
                level * 2.65 + 1.35,
                j * 2.92,
              );
            }
            if (level > 0) {
              if (opt.shadow)
                for (let k = -8; k <= 8; k++)
                  part(
                    oak,
                    0.13,
                    0.89,
                    0.113,
                    side * 5.21,
                    level * 2.65 + 0.445,
                    k * 0.535,
                  );
              part(oak, 0.23, 0.118, 9, side * 5.21, level * 2.65 + 0.89, 0);
              part(oak, 1.07, 0.15, 9, side * 4.93, level * 2.65, 0);
            }
          }
        }
        part(plaster[1], 0.82, 2.57, 0.79, 2, top + 1.58, -2);
      }
    if (village || signAt !== null)
      for (let i = 0; i < 4; i++) {
        let f = frame(start + 20 + i * 40);
        box(post, 0.115, 9.54, 0.115, ...f.point(0, 4.76), f.yaw);
        for (let d of [-1, 1]) {
          box(
            post,
            2.14,
            0.095,
            0.102,
            ...f.point(d, 9.61),
            f.yaw,
            0,
            d * 0.158,
          );
          box(post, 1, 0.145, 0.339, ...f.point(d * 2.295, 9.79), f.yaw);
          box(lamp, 0.901, 0.047, 0.31, ...f.point(d * 2.295, 9.71), f.yaw);
        }
      }
    finish();
    const trees = assets.trees.map(() => []),
      close = assets.trees.map(() => []),
      rocks = [];
    for (let i = 0; i < 575; i++) {
      let s = start + r() * tile,
        d = (r() < 0.52 ? -1 : 1) * (13 + Math.pow(r(), 1.72) * 133);
      if (village && d < 0 && d > -42 && d < -15) continue;
      let h = ground(s, d),
        f = frame(s),
        type = Math.floor(r() * assets.trees.length);
      let tall = (6 + 14 * r()) * (type === 1 ? 0.7 : 1);
      if (village && d < 0 && d >= -15) tall *= 0.4;
      if (h < -1.65 || h > 96 || (d > 0 && (s < 650 || s > 3960))) continue;
      const matrix = new T.Matrix4()
        .makeRotationY(r() * 6.28)
        .scale(new T.Vector3(tall, tall, tall))
        .setPosition(...f.point(d, h - 1.65));
      const clr = new T.Color().setRGB(
        0.65 + r() * 0.5,
        0.71 + r() * 0.5,
        0.68 + r() * 0.46,
      );
      if (
        Math.abs(d) > 14 &&
        (Math.abs(d) > 32 || r() > 0.3) &&
        i < 575 * opt.forest
      ) {
        trees[type].push([matrix, clr]);
        if (Math.abs(d) < 38) close[type].push([matrix, clr]);
      }
      if (d < 0 && d > -33 && h > 1) {
        let scale = Math.min(3 + 6 * r(), -d - 10.9);
        rocks.push([
          new T.Matrix4()
            .makeRotationY(r() * 6)
            .scale(new T.Vector3(scale * 0.76, scale, scale * 0.76))
            .setPosition(...f.point(d - 2, h - 0.44 * scale)),
        ]);
      }
    }
    const shrubs = [];
    for (let i = 0; i < 98; i++) {
      let d = (r() < 0.5 ? 1 : -1) * (11.6 + 7 * r()),
        s = start + r() * tile,
        h = ground(s, d),
        size = 1.1 + 2.55 * r();
      if (h < -1.72 || r() > opt.forest) continue;
      let f = frame(s);
      shrubs.push([
        new T.Matrix4()
          .makeRotationY(f.yaw + (d < 0 ? 1 : -1) * (0.36 + r() * 0.9))
          .scale(new T.Vector3(size, size, size))
          .setPosition(...f.point(d, h - 0.42)),
        new T.Color().setRGB(
          0.56 + r() * 0.7,
          0.61 + r() * 0.5,
          0.53 + r() * 0.51,
        ),
      ]);
    }
    const plant = (obj, matrices, parent, cast) =>
      obj.forEach(({ g, m }) => instances(parent, g, m, matrices, cast));
    plant(assets.scrub, shrubs, root, false);
    assets.trees.forEach(({ lod, full }, i) => {
      plant(lod, trees[i], far, false);
      if (opt.shadow) {
        plant(full, close[i], near, true);
        plant(
          lod,
          trees[i].filter((t) => !close[i].includes(t)),
          near,
          false,
        );
      }
    });
    instances(far, distantRock, cragMat, rocks, false);
    if (opt.shadow) instances(near, crags, cragMat, rocks, true);
    sectors.push({ root, near, far, start });
  }
  return (s) => {
    for (let { root, near, far, start } of sectors) {
      root.visible = start - s < opt.range && start - s > -tile - 42;
      near.visible = !!opt.shadow && start - s < opt.detail;
      far.visible = !near.visible;
    }
  };
}
