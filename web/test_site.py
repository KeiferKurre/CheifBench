import unittest,json,base64,gzip,re,csv
from pathlib import Path
root=Path(__file__).resolve().parents[1]
class Archive(unittest.TestCase):
 def test_leaderboard(self):
  page=root/'docs/index.html'
  self.assertTrue(page.is_file(), 'no offline leaderboard built')
  data=json.loads(gzip.decompress(base64.b64decode(re.search(r'id="payload">([^<]+)',page.read_text())[1])))
  self.assertEqual(len(data['rank']),122)
  self.assertEqual(len(data['screen']),42)
  self.assertEqual(len(data['cloud']),15)
  self.assertEqual(len(data['jobs']),3080)
  for r in data['rank']:
   if r['track']=='Local':
    key=next(q['setup'] for q in data['phases'] if q['label']==r['setup_or_route'])
    tasks=[t for t in data['jobs'] if t['setup']==key and (r['category'] in ('overall','speed') or t['kind']==r['category'])]
    self.assertEqual((len(tasks),sum(int(t['accepted']) for t in tasks)),(int(r['possible']),int(r['passed'])))
   else:
    self.assertTrue(any(t['Model / route']==r['setup_or_route'] and t['Caveat']=='All checks' for t in data['cloud']))
 def test_matrix(self):
  page=(root/'docs/index.html').read_text()
  data=json.loads(gzip.decompress(base64.b64decode(re.search(r'id="payload">([^<]+)',page)[1])))
  self.assertEqual(len(data.get('criteria',[])),63)
  self.assertEqual(len(data['studies']),14)
  self.assertEqual(len(data['findings']),992)
  for c in data['criteria']:
   self.assertEqual(int(c['rows']),sum(r['test_id']==c['test_id'] for r in data['findings']))
  self.assertEqual(len(data['phases']),sum(bool(r['date']) for r in data['phases']))
  self.assertNotRegex(page,r'(?i)/home/|file:///|cdn.openart.ai|<script src=')
 def test_public_build_is_art_free(self):
  page=(root/'docs/index.html').read_text()
  self.assertTrue('const ART={};' in page,'public output must have no illustrations')
  self.assertNotIn('data:image/',page)
  self.assertIn("img-src 'none'",page)
  self.assertNotIn('github.com/KeiferKurre',page)
  raw=gzip.decompress(base64.b64decode(re.search(r'id="payload">([^<]+)',page)[1])).decode()
  self.assertNotIn('github.com/KeiferKurre',raw)
  self.assertNotRegex(raw,r'(?i)\bcalli\b|/home/|/Users/|file://|github_pat_|openart\.ai|comfyui|zargtops|desky|rack gamer|\bflowzy\b|\bcheif\b|\bGPU-[a-f0-9]{8}|[\w.-]+@[\w.-]+\.[a-z]+|t_[0-9a-f]{8}')
  self.assertTrue(all(x.name in {'index.html','.nojekyll'} for x in (root/'docs').iterdir()))
if __name__=='__main__': unittest.main()