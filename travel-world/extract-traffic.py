"""V6.5.1 : extraction d'un véhicule du « Low Poly Cars Pack » (matisosanimation, CC BY ; Z vers le haut) en GLB autonome,
Y vers le haut, avant vers -Z, roues posées en y = 0, maillage soudé et quantifié (KHR_mesh_quantization), textures WebP.
usage : python3 extract-traffic.py low_poly_cars_pack.glb sortie.glb '<spec json>'
spec : {"bodies":[i,...], "front":"+x|-x|+y|-y", "length":m, "tex":1024, "q":78, "name":..., "credit":...}
Commandes de V6.5.1 (indices de carrosserie du pack, orientation, longueur en mètres) :
  citadine [0] +y 3.9 · monospace [2] +x 4.3 · camionnette [7] +x 4.0 · fourgon [12] -x 5.2 · berline [18] -y 4.4 · pickup [27,28] +x 5.2
Les pièces partagées (roues, jantes, soubassements) sont rattachées par emprise au sol de la carrosserie."""
import json, struct, sys, io
import numpy as np
from PIL import Image
src, out, spec = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
d = open(src, 'rb').read()
L = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + L]); B = 20 + L + 8
CT = {5126: ('f4', 4), 5123: ('u2', 2), 5125: ('u4', 4), 5121: ('u1', 1)}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
def acc(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    dt, sz = CT[a['componentType']]; n = NC[a['type']]
    off = B + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    stride = bv.get('byteStride', sz * n)
    arr = np.ndarray((a['count'], n), dtype='<' + dt, buffer=d, offset=off, strides=(stride, sz))
    return np.array(arr)
prims = []
for mi, m in enumerate(j['meshes']):
    for p in m['primitives']:
        P = acc(p['attributes']['POSITION']); N = acc(p['attributes']['NORMAL']); U = acc(p['attributes']['TEXCOORD_0'])
        I = acc(p['indices']).ravel() if 'indices' in p else np.arange(len(P))
        prims.append((mi, p['material'], P, N, U, I.reshape(-1, 3)))
bodies = spec['bodies']
lo = np.min([prims[b][2].min(0) for b in bodies], 0); hi = np.max([prims[b][2].max(0) for b in bodies], 0)
pad = spec.get('pad', 0.05)
groups = {}  # matériau -> listes
for mi, mat, P, N, U, I in prims:
    c = P[I].mean(1)
    if mi in bodies: keep = np.ones(len(I), bool)
    elif mi < 45: continue  # carrosserie d'une autre variante
    else: keep = np.all((c[:, :2] > lo[:2] - pad) & (c[:, :2] < hi[:2] + pad), 1)
    if not keep.any(): continue
    g = groups.setdefault(mat, [])
    g.append((P, N, U, I[keep]))
# axes : (x, y, z) Z-up -> monde Y-up ; avant vers -Z
rot = {'+x': lambda v: np.stack([-v[:, 1], v[:, 2], -v[:, 0]], 1),
       '-x': lambda v: np.stack([v[:, 1], v[:, 2], v[:, 0]], 1),
       '+y': lambda v: np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1),
       '-y': lambda v: np.stack([-v[:, 0], v[:, 2], v[:, 1]], 1)}[spec['front']]
allP = np.concatenate([rot(P[np.unique(I)]) for g in groups.values() for P, N, U, I in g])
mn, mx = allP.min(0), allP.max(0)
scale = spec['length'] / (mx[2] - mn[2]); centre = np.array([(mn[0] + mx[0]) / 2, mn[1], (mn[2] + mx[2]) / 2])
# --- écriture GLB quantifiée (KHR_mesh_quantization) ---
bin_ = bytearray(); views = []; accs = []; meshes_prims = []; materials = []; textures = []; images = []
def push(b, target=None):
    while len(bin_) % 4: bin_.append(0)
    views.append({'buffer': 0, 'byteOffset': len(bin_), 'byteLength': len(b), **({'target': target} if target else {})}); bin_.extend(b); return len(views) - 1
def add_acc(arr, ctype, typ, norm=False, minmax=False):
    v = push(arr.tobytes(), 34962 if typ != 'SCALAR' else 34963)
    a = {'bufferView': v, 'componentType': ctype, 'count': len(arr), 'type': typ}
    if norm: a['normalized'] = True
    if minmax: a['min'] = arr.min(0).tolist(); a['max'] = arr.max(0).tolist()
    accs.append(a); return len(accs) - 1
ext = (mx - mn) * scale; qs = float(np.max(ext)) / 32000  # pas de quantification (m)
tri_total = 0
texcache = {}
for mat, parts in groups.items():
    Ps, Ns, Us, Is, base = [], [], [], [], 0
    for P, N, U, I in parts:
        used, inv = np.unique(I, return_inverse=True)
        Ps.append((rot(P[used]) - centre) * scale); Ns.append(rot(N[used])); Us.append(U[used]); Is.append(inv.reshape(-1, 3) + base); base += len(used)
    P = np.concatenate(Ps); N = np.concatenate(Ns); U = np.concatenate(Us); I = np.concatenate(Is)
    # soudure des sommets identiques
    key = np.round(np.hstack([P / 1e-4, N * 100, U * 4096])).astype(np.int64)
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    P, N, U, I = P[first], N[first], U[first], inv.ravel()[I]
    tri_total += I.size
    Pq = np.round(P / qs).astype('<i2'); Pq = np.hstack([Pq, np.zeros((len(Pq), 1), '<i2')])
    Nn = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    Nq = np.hstack([np.round(Nn * 127).astype('<i1'), np.zeros((len(Nn), 1), '<i1')])
    has_tex = 'baseColorTexture' in j['materials'][mat].get('pbrMetallicRoughness', {})
    attrs = {'POSITION': None, 'NORMAL': None}
    # positions : vec3 int16 avec un octet de remplissage (stride 8)
    pv = push(Pq.tobytes(), 34962); views[pv]['byteStride'] = 8
    accs.append({'bufferView': pv, 'componentType': 5122, 'count': len(Pq), 'type': 'VEC3', 'min': Pq[:, :3].min(0).tolist(), 'max': Pq[:, :3].max(0).tolist()}); attrs['POSITION'] = len(accs) - 1
    nv = push(Nq.tobytes(), 34962); views[nv]['byteStride'] = 4
    accs.append({'bufferView': nv, 'componentType': 5120, 'count': len(Nq), 'type': 'VEC3', 'normalized': True}); attrs['NORMAL'] = len(accs) - 1
    if has_tex:
        Uq = np.round(np.clip(U, 0, 1) * 65535).astype('<u2')
        attrs['TEXCOORD_0'] = add_acc(Uq, 5123, 'VEC2', norm=True)
    idx = add_acc(I.astype('<u2' if len(P) < 65535 else '<u4').reshape(-1), 5123 if len(P) < 65535 else 5125, 'SCALAR')
    src_m = j['materials'][mat]; pbr = src_m.get('pbrMetallicRoughness', {})
    m = {'name': src_m['name'], 'pbrMetallicRoughness': {'metallicFactor': 0, 'roughnessFactor': 0.8}}
    if has_tex:
        ti = pbr['baseColorTexture']['index']; im = j['textures'][ti]['source']
        if im not in texcache:
            bv = j['bufferViews'][j['images'][im]['bufferView']]
            I0 = Image.open(io.BytesIO(d[B + bv.get('byteOffset', 0):B + bv.get('byteOffset', 0) + bv['byteLength']])).convert('RGB')
            size = spec.get('tex', 512) if src_m['name'] != 'blinn2SG' else spec.get('rim', 256)
            buf = io.BytesIO(); I0.resize((size, size), Image.LANCZOS).save(buf, 'WEBP', quality=spec.get('q', 80), method=6)
            images.append({'bufferView': push(buf.getvalue()), 'mimeType': 'image/webp'}); textures.append({'extensions': {'EXT_texture_webp': {'source': len(images) - 1}}, 'sampler': 0})
            texcache[im] = len(textures) - 1
        m['pbrMetallicRoughness']['baseColorTexture'] = {'index': texcache[im]}
        if 'baseColorFactor' in pbr: m['pbrMetallicRoughness']['baseColorFactor'] = pbr['baseColorFactor']
    else:
        m['pbrMetallicRoughness']['baseColorFactor'] = pbr.get('baseColorFactor', [0.03, 0.03, 0.03, 1])
    materials.append(m)
    meshes_prims.append({'attributes': attrs, 'indices': idx, 'material': len(materials) - 1})
gl = {'asset': {'version': '2.0', 'generator': 'euro-route-maths extract.py', 'copyright': spec.get('credit', '')},
      'extensionsUsed': ['KHR_mesh_quantization', 'EXT_texture_webp'], 'extensionsRequired': ['KHR_mesh_quantization', 'EXT_texture_webp'],
      'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': [{'name': spec.get('name', 'vehicle'), 'mesh': 0, 'scale': [qs] * 3}],
      'meshes': [{'primitives': meshes_prims}], 'materials': materials, 'buffers': [{'byteLength': 0}], 'bufferViews': views, 'accessors': accs,
      'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 33071, 'wrapT': 33071}]}
if textures: gl['textures'] = textures; gl['images'] = images
while len(bin_) % 4: bin_.append(0)
gl['buffers'][0]['byteLength'] = len(bin_)
js = json.dumps(gl, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
glb = b'glTF' + struct.pack('<II', 2, 12 + 8 + len(js) + 8 + len(bin_)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(bin_)) + b'BIN\x00' + bytes(bin_)
open(out, 'wb').write(glb)
print(json.dumps({'out': out, 'bytes': len(glb), 'tris': tri_total // 3, 'materials': len(materials), 'size_m': (ext).round(2).tolist()}))
