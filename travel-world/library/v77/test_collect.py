import unittest,json,tempfile
from pathlib import Path
from collect import SOURCES,verify,review

class Rights(unittest.TestCase):
    def setUp(self):
        self.row=SOURCES[-1]
        self.data=dict(uid=self.row[0],name=self.row[1],user=dict(displayName='Test'),
            license=dict(url='https://creativecommons.org/licenses/by/4.0/'),isDownloadable=True)
    def test_inventory(self):
        self.assertEqual(len(set(uid for uid,_,_ in SOURCES)),6)
        self.assertEqual(len(set(v for _,_,vs in SOURCES for v in vs)),7)
    def test_metadata(self):
        self.assertEqual(verify(self.row,self.data)['author'],'Test')
        for change in [dict(uid='other'),dict(isDownloadable=False),dict(user=None),
                       dict(license=None),dict(license=dict(url='https://creativecommons.org/licenses/by-nc/4.0/'))]:
            with self.assertRaises(ValueError):verify(self.row,self.data|change)
    def test_blocked(self):
        with tempfile.TemporaryDirectory() as root:
            folder=Path(root)
            record=dict(uid=self.row[0],sha256='test',provenance='test',thirdPartyEvidence='test',
                quarantineRecord='test',modification=True,redistribution=True,
                thirdPartyCleared=True,outsideQuarantine=True,
                variants={v:dict(objects=[v]) for v in self.row[2]})
            (folder/'metadata.json').write_text(json.dumps(self.data))
            def check(data):
                (folder/'review.json').write_text(json.dumps(data))
                return review(self.row,folder)
            check(record)
            for key in ('outsideQuarantine','thirdPartyCleared','modification','redistribution'):
                with self.assertRaises(ValueError):check(record|{key:False})
            with self.assertRaises(ValueError):check(record|{'variants':{v:dict(objects=['same']) for v in self.row[2]}})
