// Reproduction du canvas et des largeurs hors pilote de main.js à dbc722c.
// Le même maillage sert aux deux rendus pour isoler le changement de surface.
import * as T from 'three';
export function reference() {
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function tex(width, height, draw) {
    const canvas = Object.assign(document.createElement('canvas'), { width, height });
    draw(canvas.getContext('2d'), width, height);
    const t = new T.CanvasTexture(canvas);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }
  function grain(c, w, h, n) {
    for (let i = 0; i < n; i++) {
      c.fillStyle = rnd() > 0.5 ? '#ffffff20' : '#00000026';
      c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
    }
  }
  const asphalt = tex(512, 1024, (c, w, h) => {
    c.fillStyle = '#575858';
    c.fillRect(0, 0, w, h);
    for (let x of [65, 187, 325, 447]) {
      let g = c.createLinearGradient(x - 45, 0, x + 45, 0);
      g.addColorStop(0, '#16161700');
      g.addColorStop(0.5, '#16161730');
      g.addColorStop(1, '#16161700');
      c.fillStyle = g;
      c.fillRect(x - 45, 0, 90, h);
    }
    c.fillStyle = '#fffcde';
    for (let x of [15, 489]) c.fillRect(x, 0, 8, h);
    c.fillRect(251, 0, 10, 340);
    for (let i = 0; i < 23; i++) {
      c.beginPath();
      c.strokeStyle = i % 3 ? '#171f232b' : '#ffffff12';
      let x = rnd() * w,
        y = rnd() * h;
      c.moveTo(x, y);
      for (let j = 0; j < 12; j++) c.lineTo((x += rnd() * 10 - 4), (y += rnd() * 14));
      c.stroke();
    }
    grain(c, w, h, 190000);
  });
  const field = tex(256, 256, (c, w, h) => {
    const col = '#9ca849';
    c.fillStyle = col;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 256; i += 8) {
      c.fillStyle = '#30270925';
      c.fillRect(i, 0, 3, h);
    }
    for (let i = 0; i < 550; i++) {
      c.fillStyle = i % 2 ? '#24351f12' : '#f4df831c';
      c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 3 + rnd() * 18);
    }
    grain(c, w, h, 30000);
  });
  const mat = new T.MeshBasicMaterial({ map: asphalt });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.field = { value: field };
    shader.vertexShader =
      'attribute vec3 roadMask; varying float accessDist, light;\n' +
      shader.vertexShader.replace(
        '#include <uv_vertex>',
        '#include <uv_vertex>\n accessDist=roadMask.x;light=roadMask.z;',
      );
    shader.fragmentShader =
      'uniform sampler2D field; varying float accessDist, light;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        vec2 p=vMapUv;
        vec3 road=texture2D(map,vec2(p.x/8.+.5,p.y/12.)).rgb;
        vec3 grass=texture2D(field,p/vec2(4.5,5.)).rgb;
        vec3 side=abs(p.x)<4.5?vec3(.485,.412,.27):grass;
        diffuseColor.rgb=light*(abs(p.x)<=4.?road:(accessDist<0.?vec3(.095):side));
      `,
      );
  };
  return mat;
}
