"""Récupère et vérifie les maîtres V7 listés par le rapport de collecte (SHA-256, taille, MD5 fournisseur).
Usage : python3 -I fetch-masters.py <rapport_collecte.json> <dossier_maitres>
Reprend les transferts partiels ; écrit <dossier_maitres>/integrity.json. Hôtes : dl.polyhaven.org,
ambientcg.com et acg-download.struffelproductions.com (CDN ambientCG). Drive refuse > 10 Mo au connecteur."""
import hashlib, json, os, subprocess, sys
rep_p, dest = sys.argv[1:3]
rep = json.load(open(rep_p)); st_p = os.path.join(dest, 'integrity.json')
st = json.load(open(st_p)) if os.path.exists(st_p) else {}
for e in sorted(rep, key=lambda e: e['bytes']):
    if st.get(e['path'], {}).get('sha256_ok'): continue
    dst = os.path.join(dest, 'raw', e['path']); os.makedirs(os.path.dirname(dst), exist_ok=True)
    r = subprocess.run(['curl', '-sSfL', '--retry', '3', '-C', '-', '-o', dst, e['url']], capture_output=True, text=True)
    if not os.path.exists(dst): print('ÉCHEC', e['path'], r.stderr.strip()[:200]); continue
    h, m = hashlib.sha256(), hashlib.md5()
    with open(dst, 'rb') as f:
        for c in iter(lambda: f.read(1 << 22), b''): h.update(c); m.update(c)
    sz = os.path.getsize(dst)
    st[e['path']] = {'bytes': sz, 'bytes_ok': sz == e['bytes'], 'sha256_ok': h.hexdigest() == e['sha256'].lower(),
                     'md5_provider_ok': (m.hexdigest() == e['md5']) if e.get('md5') else None}
    print(e['path'], sz, 'ok' if st[e['path']]['sha256_ok'] else 'EMPREINTE DIFFÉRENTE', flush=True)
    json.dump(st, open(st_p, 'w'), indent=1)
ok = sum(1 for v in st.values() if v['bytes_ok'] and v['sha256_ok'] and v['md5_provider_ok'] in (True, None))
print(f'{ok}/{len(rep)} fichiers conformes')
