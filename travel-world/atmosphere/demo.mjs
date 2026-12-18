import * as T from 'three';
import { createAtmosphere } from './index.mjs';

const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(1120, 630, false);
document.body.append(renderer.domElement);
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(54, 16/9, .1, 650);
camera.position.set(1.7, 2.45, 7);
camera.lookAt(0, 6.3, -29);
const params = new URLSearchParams(location.search);
const mood = params.get('mood') || 'day';
const profile = params.get('profile') || 'high';
const baseURL = new URL('../library/v7/sky/', location.href);
const focus = new T.Vector3(0, 0, -11);
const options = { profile, mood, azimuth: -1.72, baseURL, maxBytes: +(params.get('budget') ?? 693000) };
let atmosphere;
if (mood === 'reference') {
  scene.background = new T.Color(0x9dc6e4);
  scene.fog = new T.FogExp2(0xabbab0, .0056);
  const sun = new T.DirectionalLight(0xffedc4, 2.1);
  sun.position.set(-5,7,-4);
  scene.add(sun, new T.HemisphereLight(0xfffaff,0xaaa19b,1.94));
} else {
  atmosphere = createAtmosphere(scene, renderer, options);
  atmosphere.update(camera, focus);
}

// Décor synthétique fixe, sans données du jeu.
const cube = new T.BoxGeometry();
const batches = new Map();
const surface = (color, extra) => new T.MeshStandardMaterial({ color, ...extra });
function place(material, x,y,z, w,h,d, geometry = cube, cast = true) {
  if (!batches.has(material)) batches.set(material, { geometry, cast, matrices: [] });
  batches.get(material).matrices.push(new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
}
const loader = new T.TextureLoader();
async function ground(id, w, repeat, y) {
  const map = await loader.loadAsync('../library/v7/surfaces/'+id+'/512/diff.webp');
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(w / repeat, 520 / repeat);
  map.anisotropy = 4;
  place(surface(0xffffff,{map}),0,y-.1,-250,w,.2,520,cube,false);
}
await Promise.all([ground('Grass004',340,5,0),ground('Asphalt001',8,4,.03)]);
const white = surface(0xfff9df), edge = surface(0xfaf9ee), black = surface(0x26282a);
for(let z=6;z>-240;z-=9) place(white,0,.037,z,.13,.01,4,cube,false);
for(const side of [-1,1]){
  place(white,side*3.65,.037,-249,.13,.01,518,cube,false);
  for(let z=1;z>-175;z-=14){
    place(edge,side*4.45,.49,z,.13,.98,.17);
    place(black,side*4.45,.79,z,.14,.21,.18);
  }
}
let seed = 41;
function random() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
const cone = new T.ConeGeometry(1,1,10);
const trunk = surface(0x654935);
const leaves = [0x34563b,0x536638,0x26493b,0x425931].map(c=>surface(c));
for(let i=0;i<165;i++){
  const x = (i%2 ? -1 : 1)*(5.8+random()*32), z = 4-random()*155;
  const h = 4+random()*10;
  if (Math.abs((x-1.7)/(7-z)+.15)<.094) continue;
  place(trunk,x,h*.21,z,.36,h*.42,.36,cube,z>-34);
  const leaf = leaves[i%4];
  for(let j=0;j<3;j++){
    const r = h*(.21-j*.038);
    place(leaf,x,h*(.41+j*.18),z,r,h*.51,r,cone);
  }
}
const rock = new T.DodecahedronGeometry(1,1);
for(let layer=0;layer<3;layer++){
  const ridge = surface([0x4c6446,0x53615c,0x596378][layer]);
  for(let i=-6;i<=6;i++){
    const height = 36+random()*55+layer*16;
    const valley = Math.min(1,Math.abs(i)*.45);
    place(ridge,i*52-20-layer*14,-25,-130-layer*97,50,27+(height-27)*valley,46,rock,false);
  }
}
const paint = surface(0xb72d18,{metalness:.36,roughness:.27});
const glass = surface(0x213847,{metalness:.4,roughness:.14});
const lamp = surface(0xf84119,{emissive:0x9a1205});
place(paint,1.85,.72,-3,1.94,.76,4.2);
place(glass,1.85,1.31,-3,1.76,.52,3.35);
place(paint,1.85,1.6,-3,1.86,.12,3.48);
place(black,1.85,.46,-.88,1.94,.17,.13);
place(edge,1.85,.69,-.88,.54,.15,.06);
for(const side of [-1,1]){
  place(lamp,1.85+side*.73,.89,-.88,.4,.19,.09);
  for(const z of [-1.6,-4.4]) place(black,1.85+side*.86,.34,z,.27,.68,.72);
}
const contact = new T.Mesh(new T.PlaneGeometry(2.15,4.45),
  new T.MeshBasicMaterial({color:0x141721, transparent:true, opacity:.64}));
contact.rotation.x = -Math.PI/2;
contact.position.set(1.85,.045,-3);
scene.add(contact);
for (const [material,{geometry,cast,matrices}] of batches) {
  const mesh = new T.InstancedMesh(geometry,material,matrices.length);
  matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  scene.add(mesh);
}
renderer.info.autoReset = false;
function draw(){
  renderer.info.reset();
  renderer.render(scene,camera);
  const {calls,triangles} = renderer.info.render;
  return {calls,triangles,textures:renderer.info.memory.textures};
}
window.first = draw();
window.ready = (async()=>{
  const pending = atmosphere?.load();
  if (params.has('cancel')) atmosphere.dispose();
  const mode = pending ? await pending : 'reference';
  const stats = draw();
  const bytes = performance.getEntriesByType('resource').filter(r=>r.name.startsWith(baseURL.href))
    .reduce((n,r)=>n+r.encodedBodySize,0);
  return {mode,bytes,...stats};
})();
window.release = () => {
  atmosphere.dispose();
  atmosphere.dispose();
  return { ...draw(), restored: !scene.fog && !scene.environment && !renderer.shadowMap.enabled &&
    renderer.toneMapping === T.NoToneMapping };
};
