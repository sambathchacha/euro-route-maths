import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { afterDecor } from "./nordic.js";
import { isV7Route } from "./biomes/route.mjs";

/* V6.5.1 : trafic du trajet pilote (Stockholm–Oslo). Six véhicules du « Low Poly Cars Pack » (matisosanimation, CC BY),
 * extraits, quantifiés et texturés en WebP (public/models/trafic, 446 Ko). Chargés une seule fois au premier trajet
 * pilote ; matériaux Lambert (éclairés comme le décor, jour et nuit), un seul matériau par couleur unie ; feux allumés
 * de nuit et dans le tunnel. Les voitures dessinées restent le repli et le trafic des autres trajets. */
const trafficBase = new URL(
  "models/trafic/",
  document.currentScript?.src || document.baseURI,
);
// Ordre des emplacements du trafic (0 à 3 : voie opposée ; 4 et 5 : même sens).
const PILOT_TRAFFIC = ["fourgon", "citadine", "monospace", "berline", "pickup", "camionnette"];
// Conserver les six fichiers compressés, pas les graphes de scène du premier
// profil. Un changement de plafond reconstruit uniquement le jeu actif.
const binaries = new Map();
let pilotFleet = null;
function trafficFile(id) {
  if (!binaries.has(id)) {
    const loader = new T.FileLoader().setResponseType("arraybuffer");
    const file = loader.loadAsync(new URL(id + ".glb", trafficBase).href)
      .catch(error => { binaries.delete(id); throw error; });
    binaries.set(id, file);
  }
  return binaries.get(id);
}
function loadPilotFleet(limit) {
  const flat = new Map(),
    loader = new GLTFLoader();
  const convert = (m) => {
    if (m.map) return new T.MeshLambertMaterial({ map: m.map, side: T.DoubleSide });
    const key = m.color.getHex();
    if (!flat.has(key)) flat.set(key, new T.MeshLambertMaterial({ color: m.color, side: T.DoubleSide }));
    return flat.get(key);
  };
  return Promise.all(
    PILOT_TRAFFIC.map((id) =>
      trafficFile(id)
        .then(bytes => loader.parseAsync(bytes, trafficBase.href))
        .then((gltf) => {
          const root = gltf.scene;
          root.traverse((o) => {
            if (!o.isMesh) return;
            const old = o.material;
            // Cartes de carrosserie 1024² intégrées aux GLB. Réduire avant le
            // premier envoi à la carte graphique, sans changer les modèles ni les feux.
            const image = old.map?.image;
            if (limit && image?.width > limit) {
              const canvas = document.createElement("canvas");
              canvas.width = canvas.height = limit;
              const ctx = canvas.getContext("2d");
              if (ctx) {
                ctx.drawImage(image,0,0,limit,limit);
                old.map.image = canvas;
                old.map.needsUpdate = true;
              }
            }
            o.material = convert(old);
            if (o.material.map !== old.map || !old.map) old.dispose();
          });
          return root;
        })
        .catch((error) => {
          console.warn("Trafic : modèle de repli", id, error);
          return null;
        }),
    ),
  );
}

// V7.4.1 : les voitures garées des villes réutilisent les mêmes modèles (une seule lecture des GLB).
export function pilotModels(limit) {
  if (!pilotFleet || pilotFleet.limit !== limit) {
    const entry = pilotFleet = { limit, models: loadPilotFleet(limit) };
    // Réessayer les fichiers manquants au trajet suivant, sans perdre les autres.
    entry.models.then(roots => {
      if (pilotFleet === entry && roots.includes(null)) pilotFleet = null;
    });
  }
  return pilotFleet.models;
}

// Moving scenery uses travelled metres as its clock. A stopped car freezes everything.
export function traffic({
  disposed = () => false,
  corridor = () => null,
  textureLimit,
  visibleCars = () => Infinity,
  contact = () => null,
  scene,
  mesh,
  box,
  batch,
  lit,
  basic,
  X,
  Y,
  yaw,
  shade,
}) {
  const rubber = lit(0x192331),
    window = basic(0x354858),
    lamp = basic(0xfff6bf),
    tail = basic(0xff3229);
  const cars = [0xd3dadf, 0x235699, 0xffbd36, 0xb52238, 0x2a5453, 0xe5e6db].map(
    (tint, i) => {
      const g = new T.Group(),
        paint = lit(tint),
        van = i === 5 || i === 0;
      const round = (m, y, z, w, h, d, r) =>
        mesh(new RoundedBoxGeometry(w, h, d, 1, r), m, g, 0, y, z);
      round(paint, 0.66, 0, 1.88, 0.82, 4.2, 0.19);
      round(
        window,
        1.19,
        0.18,
        1.72,
        van ? 1.06 : 0.68,
        van ? 3.62 : 2.81,
        0.29,
      );
      round(paint, van ? 1.8 : 1.52, 0.23, 1.67, 0.18, van ? 3.4 : 2.23, 0.09);
      if (van) round(paint, 1.38, 0.88, 1.8, 1.13, 2.4, 0.11);
      for (const d of [-1, 1]) {
        for (const z of [-1.34, 1.34])
          mesh(
            new T.CylinderGeometry(0.34, 0.34, 0.23, 12),
            rubber,
            g,
            d * 0.87,
            0.34,
            z,
          ).rotation.z = Math.PI / 2;
        box(g, lamp, d * 0.61, 0.75, -2.1, 0.48, 0.14, 0.05);
        box(g, tail, d * 0.61, 0.75, 2.1, 0.48, 0.17, 0.05);
      }
      box(g, rubber, 0, 0.49, -2.11, 0.94, 0.18, 0.04);
      batch(g);
      scene.add(g);
      return g;
    },
  );
  const drawn = cars.map((g) => g.children.slice());
  // Même empreinte et même matériau pour toutes les voitures, en une passe.
  const plane = new T.PlaneGeometry(5, 8).rotateX(-Math.PI / 2).translate(0, 0.09, 0);
  const contacts = new T.InstancedMesh(plane, shade, cars.length);
  contacts.instanceMatrix.setUsage(T.DynamicDrawUsage);
  contacts.frustumCulled = false; // six plans au maximum, déjà filtrés avec les voitures
  contacts.count = 0;
  scene.add(contacts);
  let fleet = null;
  function equip(models) {
    models.forEach((template, i) => {
      if (!template) return;
      // Les géométries restent partagées avec le parking, les feux et le
      // parent Three.js appartiennent uniquement à ce monde.
      const root = template.clone();
      const box = new T.Box3().setFromObject(root),
        w = box.max.x - box.min.x,
        h = box.max.y - box.min.y,
        lights = new T.Group();
      // Feux : petites plaques posées sur la face avant et arrière réelle, à hauteur de phare, visibles seulement la nuit.
      const y0 = box.min.y + h * 0.42,
        y1 = box.min.y + h * 0.54,
        v = new T.Vector3();
      let front = box.max.z,
        back = box.min.z;
      root.updateMatrixWorld(true);
      root.traverse((o) => {
        if (!o.isMesh) return;
        const pos = o.geometry.attributes.position;
        for (let k = 0; k < pos.count; k++) {
          v.fromBufferAttribute(pos, k).applyMatrix4(o.matrixWorld);
          if (v.y < y0 || v.y > y1 || Math.abs(v.x) < w * 0.12 || Math.abs(v.x) > w * 0.3) continue;
          front = Math.min(front, v.z);
          back = Math.max(back, v.z);
        }
      });
      for (const [m, z, turn] of [
        [lamp, front - 0.015, Math.PI],
        [tail, back + 0.015, 0],
      ])
        for (const d of [-1, 1]) {
          mesh(new T.PlaneGeometry(0.24, 0.08), m, lights, d * w * 0.22, (y0 + y1) / 2, z).rotation.y = turn;
        }
      batch(lights, true); // les quatre plaques, couleurs par sommet
      lights.visible = false;
      root.add(lights);
      root.userData.lights = lights;
      root.visible = false;
      cars[i].add(root);
      cars[i].userData.model = root;
    });
  }
  // Réserver les six modèles existants aux véhicules visibles les plus proches.
  const slots=cars.map(()=>null);
  return (s, journey, light = {}, vehicles) => {
    if(vehicles){
      const visible=vehicles.filter(a=>a.s>s-12 && a.s<s+235 && a.s<1490)
        .sort((a,b)=>Math.abs(a.s-s)-Math.abs(b.s-s)).slice(0,Math.min(cars.length,visibleCars()));
      for(let i=0;i<slots.length;i++) if(!visible.includes(slots[i])) slots[i]=null;
      for(const a of visible) if(!slots.includes(a)) slots[slots.indexOf(null)]=a;
    } else slots.fill(null);
    const nordic = isV7Route(journey);
    contacts.material = contact() || shade;
    // V6.5.2 : véhicules chargés après les textures du décor, y compris celles de l'eau demandées plus loin dans la
    // même image (d'où le setTimeout) ; le décor passe ainsi en premier, même voiture arrêtée à une question.
    if (nordic && !fleet)
      fleet = new Promise((next) => setTimeout(next))
        .then(afterDecor)
        .then(() => disposed() ? null : pilotModels(textureLimit?.()))
        .then(models => { if (models && !disposed()) equip(models); });
    cars.forEach((g, i) => {
      const model = g.userData.model,
        modern = !!(nordic && model);
      if (model && model.visible !== modern) {
        model.visible = modern;
        for (const o of drawn[i]) o.visible = !modern;
      }
      if (modern) model.userData.lights.visible = !!(light.night || light.tunnel);
      if(vehicles){
        const a=slots[i];
        g.visible=!!a;
        if(!a) return;
        const t=a.s, dx=(X(t+1)-X(t-1))/2;
        g.position.set(X(t)+a.u,Y(t)+a.rise+.05,-t);
        g.rotation.set((Y(t+1)-Y(t-1))*.5*a.ts,Math.atan2(-dx*a.ts-a.tu,a.ts),0,"YXZ");
        return;
      }
      const opposite = i < 4;
      const t = opposite
        ? s +
          ((((i * 104 + (journey.seed % 83) + 52 - 1.83 * s) % 416) + 416) %
            416) -
          20
        : s + 58 + (i - 4) * 105 + 19 * Math.sin(s / 115 + i);
      g.visible = journey.map !== "alsace" && t - s < 235 && t < 1490;
      if (!g.visible) return;
      const path = corridor();
      if (path && path.at(t).mode !== "car") { g.visible = false; return; }
      g.position.set(X(t) + (path?.side(t) ?? 1) * (opposite ? -1.84 : 1.82), Y(t) + 0.05, -t);
      g.rotation.set(
        (Y(t + 1) - Y(t - 1)) * (opposite ? -0.5 : 0.5),
        yaw(t) + (opposite ? Math.PI : 0),
        0,
        "YXZ",
      );
    });
    contacts.count = 0;
    for (const g of cars) if (g.visible) {
      g.updateMatrix();
      contacts.setMatrixAt(contacts.count++, g.matrix);
    }
    contacts.instanceMatrix.needsUpdate = true;
  };
}

export function roadside({
  corridor = () => null,
  mesh,
  box,
  basic,
  lit,
  tex,
  signs,
  X,
  Y,
  ground,
  waterLevel,
  yaw,
  pilotInfra = () => null,
  plaza = () => false, lanes = () => null, tunnelStart = () => 812,
  paved = () => false,
}) {
  const steel = lit(0x82919c),
    wall = lit(0xbab5a8),
    dark = lit(0x374557),
    light = basic(0xfff5bc),
    blue = lit(0x155383),
    red = lit(0xc73527),
    stripe = basic(0xfaf2d7),
    asphalt = lit(0x686966);
  function panel(p, title, x, y, z, w, h, bg) {
    const m = basic(
      0xffffff,
      tex(512, 128, (c) => {
        c.fillStyle = bg;
        c.fillRect(0, 0, 512, 128);
        c.strokeStyle = "#fff";
        c.lineWidth = 7;
        c.strokeRect(7, 7, 498, 114);
        c.fillStyle = "#fff";
        c.font = "bold 80px sans-serif";
        c.textAlign = "center";
        c.fillText(title, 256, 92, 470);
      }),
    );
    signs.add(m);
    const face=mesh(new T.PlaneGeometry(w, h), m, p, x, y, z);
    if(p.scale.x<0)face.scale.x=-1;
  }
  function site(p, t, game, final, service = false) {
    const g = new T.Group();
    p.add(g);
    const route=lanes();
    const side=corridor()?.side(t)??1;
    g.scale.x=side;
    const shift=route ? (t===383 && !service && route.layout.pads.length ? 14 : route.edge(t)-4) : 0;
    g.position.set(X(t)+side*shift, Y(t), -t);
    g.rotation.y = service ? 0 : yaw(t);
    g.rotation.x = (Y(t + 2) - Y(t - 2)) / 4;
    const station = game === "station",
      toll = game === "peage";
    const title = station ? "STATION" : toll ? "PÉAGE" : "P   PARKING";
    const extent = service ? 38 : 12;
    // Continuous apron following the road edges, including through bends.
    if (!paved()) {
      const vertices=[], indices=[], uv=[];
      for (let i = -extent; i <= extent; i+=2) {
        const n = vertices.length / 3;
        for (const edge of [4,16]) {
          vertices.push(X(t+i)+side*edge,Y(t+i)+.052,-t-i);
          uv.push(edge,i);
        }
        if(n) {
          if(side>0) indices.push(n-2,n-1,n,n-1,n+1,n);
          else indices.push(n-1,n-2,n,n+1,n-1,n);
        }
      }
      const pad = new T.BufferGeometry();
      pad.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
      pad.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      pad.setIndex(indices); pad.computeVertexNormals();
      mesh(pad,asphalt,p);
    }
    for (let i = 0; i < 6; i++)
      box(g, stripe, 12, 0.07, 10 - i * 4, 6, 0.02, 0.1);
    if (station || toll) {
      const x = toll ? (route ? 10 : 0) : 10,
        w = toll ? 11 : 10;
      box(g, station ? red : blue, x, 5.95, 0, w, 0.64, 9);
      box(g, stripe, x, 5.67, 0, w + 0.03, 0.09, 9.04);
      for (const d of [-1, 1]) {
        const u = toll ? x + d * 4.85 : 10;
        box(g, wall, u, 2.8, d * 3, 0.38, 5.6, 0.38);
        box(g, light, x + d * 2, 5.6, 0, 1.3, 0.07, 5);
        box(g, station ? red : blue, u, 1, d * 3, toll ? 1.32 : 1.1, 2, 1.5);
        box(g, dark, u, 1.54, d * 3, toll ? 1.35 : 1.14, 0.63, 1.52);
        box(g, stripe, u, 1.56, d * 3 + 0.78, 0.77, 0.34, 0.05);
      }
      panel(g, title, x, 6.3, 4.55, 5, 1.16, station ? "#b32c20" : "#11558b");
    } else {
      for (const d of [-1, 1]) {
        box(g, blue, 12, 0.69, d * 6, 4, 0.83, 1.94);
        box(g, dark, 12, 1.3, d * 6, 2.61, 0.62, 1.81);
        for (const x of [10.7, 13.3])
          mesh(
            new T.CylinderGeometry(0.38, 0.38, 2, 12),
            dark,
            g,
            x,
            0.4,
            d * 6,
          ).rotation.x = Math.PI / 2;
      }
    }
    if (service) {
      // Keep bollards and signs clear of the entry lane and the chase camera.
      box(g,steel,13.8,1.55,10,.12,3.1,.12);
      panel(g,title,13.8,3.2,10,3.2,.9,"#12548c");
      return;
    }
    box(g, steel, 5.6, 1.55, 8, 0.12, 3.1, 0.12);
    panel(g, final ? "ARRIVÉE" : title, 5.6, 3.2, 8, 2.85, 0.85, "#12548c");
  }
  return function decorate(p, start, style, journey) {
    const local = journey.map === "alsace";
    const path=corridor();
    if(path?.transfer && start===path.start){
      const t=start+12;
      panel(p,path.transfer.name,X(t)+path.side(t)*((lanes()?.edge(t)??4)+3.5),Y(t)+3,-t,6,1.3,"#12548c");
    }
    if (journey.pump != null && start === Math.floor(journey.pump / 100) * 100)
      site(p, journey.pump, "station", false, true);
    for (const t of [375, 750, 1125, 1500]) {
      if (start !== Math.floor((t + 8) / 100) * 100) continue;
      if (!local && ["peage", "parking"].includes(journey.game))
        site(p, t + 8, journey.game, t === 1500);
      else if (t === 1500 && !plaza())
        panel(
          p,
          journey.b.name,
          X(t + 8) + (path?.side(t+8)??1) * (lanes()?.edge(t+8) ?? 3.6),
          Y(t + 8) + 2.5,
          -t - 8,
          3.8,
          1,
          "#117057",
        );
    }
    if (!lanes() && (start === 100 || start === 1000)) {
      const t = start + 56,
        g = new T.Group();
      p.add(g);
      g.position.set(X(t), Y(t), -t);
      g.rotation.y = yaw(t);
      if (!paved()) box(g, asphalt, -12, 0.014, 0, 16, 0.05, 5.8);
      for (let i = 0; i < 4; i++)
        box(g, stripe, -5.7, 0.055, i * 1.3 - 2, 0.35, 0.03, 0.69);
      box(g, steel, -5, 1.48, 5, 0.12, 3, 0.12);
      panel(g, local ? "← Parc" : "← Centre", -5, 3, 5, 2.76, 0.81, "#155185");
    }
    // V6.2 : béton texturé partagé sur le trajet pilote (null ailleurs : rendu inchangé).
    const infra = pilotInfra(journey),
      slab = (q, m, x, y, z, w, hh, dd) => {
        const b = box(q, infra ? (m === dark ? infra.concreteDark : infra.concrete) : m, x, y, z, w, hh, dd);
        if (infra) infra.tile(b, w, hh, dd, 3);
        return b;
      };
    if (start === 500) {
      // A viaduct across the route, with beams and railings.
      const t = start + 48,
        h = Y(t);
      for (const d of [-1, 1]) {
        slab(p, wall, X(t) + d * (lanes() ? lanes().edge(t,d)+3 : 7), h + 2, -t, 2.5, 10, 7);
        box(p, steel, X(t), h + 9, -t + d * 4.4, 108, 0.18, 0.19);
        for (let i = -43; i < 44; i += 3)
          box(p, steel, X(t) + i, h + 8.37, -t + d * 4.4, 0.13, 1.29, 0.13);
      }
      slab(p, wall, X(t), h + 7, -t, 108, 1.5, 9);
      slab(p, dark, X(t), h + 6.32, -t, 95, 0.5, 6);
      panel(
        p,
        journey.road || "↑",
        X(t),
        h + 7,
        -t + 4.54,
        5.7,
        1.37,
        "#12684f",
      );
    }
    if (start === Math.floor(tunnelStart()/100)*100 && !local) {
      // Curved masonry gallery following the actual road grade.
      for (let t = tunnelStart(); t < tunnelStart()+72; t += 4) {
        const g = new T.Group();
        p.add(g);
        g.position.set(X(t), Y(t), -t);
        g.rotation.order = "YXZ";
        g.rotation.y = yaw(t);
        g.rotation.x = (Y(t + 2) - Y(t - 2)) / 4;
        for (const d of [-1, 1]) {
          slab(g, wall, d * 5.61, 1.45, 0, 1, 6, 5.6);
          box(g, stripe, d * 5.08, 1.26, 0, 0.08, 0.19, 5.6);
          slab(g, dark, d * 4.46, 5.45, 0, 1.4, 4, 5.6).rotation.z = d * 0.72;
          if (t % 12 === 0) box(g, light, d * 3.22, 5.57, 0, 0.26, 0.23, 2.4);
        }
        slab(g, wall, 0, 7.24, 0, 8.5, 1.88, 5.6);
      }
    }
    if (style.kind === "coast") {
      for (let k = 0; k < 3; k++) {
        const t = start + 18 + k * 28,
          x = X(t) + journey.side * (38 + k * 22),
          y = waterLevel?.(t) ?? ground(t, journey.side * 40); // V6.4 : à flot sur le lac du trajet pilote
        box(p, blue, x, y + 0.48, -t, 5, 1, 1.6);
        box(p, steel, x, y + 4, -t, 0.08, 8, 0.08);
        const sail = new T.Shape();
        sail.moveTo(0, 1);
        sail.lineTo(0, 8);
        sail.lineTo(3, 1);
        mesh(new T.ShapeGeometry(sail), stripe, p, x, y, -t);
      }
    }
  };
}
