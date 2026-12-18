"""Public metadata only. Never fetch model content or credentials."""
import json
from pathlib import Path
import sys
from urllib.request import urlopen

HERE = Path(__file__).resolve().parent
SOURCES = json.loads((HERE/'sources.json').read_text())
LICENSES = {'https://creativecommons.org/licenses/by/4.0',
            'https://creativecommons.org/publicdomain/zero/1.0'}

def verify(row, data):
    uid, title, _ = row
    if data.get('uid') != uid or data.get('name') != title:
        raise ValueError('Fiche inattendue')
    if not data.get('isDownloadable') or data.get('isRestricted') or data.get('isPrivate'):
        raise ValueError('Téléchargement indisponible ou restreint')
    license_url = (data.get('license') or {}).get('url','').rstrip('/')
    author = (data.get('user') or {}).get('displayName','').strip()
    if not author or license_url not in LICENSES:
        raise ValueError('Auteur ou licence à vérifier')
    return {'author':author,'license':license_url,'title':title,
            'url':'https://sketchfab.com/models/'+uid}

def review(row, folder):
    uid, _, variants = row
    credit = verify(row,json.loads((folder/'metadata.json').read_text()))
    proof = json.loads((folder/'review.json').read_text())
    if proof.get('uid') != uid or any(not isinstance(proof.get(k),str) or not proof[k].strip()
        for k in ('provenance','thirdPartyEvidence','quarantineRecord','sha256')):
        raise ValueError('Dossier incomplet')
    if any(proof.get(k) is not True for k in ('modification','redistribution','thirdPartyCleared','outsideQuarantine')):
        raise ValueError('Droits ou quarantaine non validés')
    if set(proof['variants']) != set(variants):
        raise ValueError('Variantes incorrectes')
    if len(variants)>1:
        a,b = (set(proof['variants'][v]['objects']) for v in variants)
        if not a or not b or a & b:
            raise ValueError('Sélectionner deux palmiers distincts')
    return credit,proof

def inspect(root):
    root.mkdir(exist_ok=True,parents=True)
    failed = 0
    for row in SOURCES:
        uid,title,variants=row
        folder=root/uid
        folder.mkdir(exist_ok=True)
        try:
            with urlopen('https://api.sketchfab.com/v3/models/'+uid,timeout=15) as response:
                data=json.load(response)
            (folder/'metadata.json').write_text(json.dumps(data,indent=2))
            print(title,verify(row,data),'→ contrôle humain requis')
        except (OSError,ValueError) as e:
            print(title,e)
            failed+=1
    return failed

if __name__=='__main__':
    sys.exit(inspect(Path(sys.argv[1])))
