"""Build offline CheifBench. No network or server required."""
from pathlib import Path
import csv,json,gzip,base64,re,argparse,os
web=Path(__file__).resolve().parent
repo=web.parent

def rows(path):
    with (repo/path).open(encoding='utf8',newline='') as stream:
        return list(csv.DictReader(stream))

def b64(raw):return base64.b64encode(raw).decode('ascii')
def read(name):return (web/name).read_text(encoding='utf8')

def load():
    data={k:rows(p+'.csv') for k,p in dict(rank='rankings/standings',screen='results/atlas/screen-38',full='results/atlas/full-144',cloud='results/atlas/cloud-packets',packets='results/atlas/packet-detail',jobs='results/league/assignments',phases='results/league/phases').items()}
    dates=json.loads(read('history.json'))
    configs={r['setup']:r for r in json.loads(read('../environment/league-presets.json'))}
    cases=json.loads(read('../environment/repair-cases.json'))
    for row in data['phases']:
        key=row['setup']; row['date']=dates.get(key+'/'+row['phase'],'')
        cfg=configs.get(key,{})
        src=cfg.get('model','')+' '+cases.get(cfg.get('case'),{}).get('source','')+' '+row['label']
        match=re.search(r'(?:IQ|Q)[2-8](?:_[A-Z0-9]+)*|NVFP4|BF16|FP16|FP8|AWQ|GPTQ',src,re.I)
        row['quant']=match[0].upper() if match else 'Unreported'
    data['studies']={k:title for k,title in re.findall(r'^\| ([A-N]) \| \[([^\]]+)\]',read('../hive-matrix/README.md'),re.M)}
    coverage={r['test_id']:r for r in rows('hive-matrix/04-studies/coverage.csv')}
    data['criteria']=[{**coverage[r['test_id']],**r} for r in rows('hive-matrix/criteria.csv')]
    data['findings']=rows('hive-matrix/findings.csv')
    for idx,(claim,r) in enumerate(zip(rows('hive-matrix/04-studies/claims.csv'),data['findings'],strict=True),2):
        assert claim['test_id']==r['test_id'] and int(claim['merged_csv_row'])==idx
        r.update(claim)
    data['conflicts']=json.loads(read('../hive-matrix/04-studies/conflicts.json'))
    data['methods']=read('../METHODOLOGY.md');data['hardware']=read('../environment/README.md')
    data['systems']=[[s.strip().replace('**','').replace('`','') for s in line.split('|')[1:-1]] for line in data['hardware'].split('| System |',1)[1].split('\n\n',1)[0].splitlines()[2:] if line.startswith('| ') and not re.match(r'^\|\s*[:-]',line)]
    data['library']={}
    for p in sorted((repo/'results/atlas').glob('*.csv')):
        with p.open(newline='',encoding='utf8') as f:data['library'][p.stem]=list(csv.reader(f))
    data['team']=read('../results/team/Screen.md');data['scaling']=read('../results/team/draft-scaling.md')
    for key,source in [('repair-trials','results/repair/modes.csv'),('recognition-by-clip','results/speech/recognition.numeric.csv')]:
        with (repo/source).open(newline='',encoding='utf8') as f:data['library'][key]=list(csv.reader(f))
    data['retrieval']=read('../results/language/rerankers.md');data['nlp']=read('../results/language/RESULTS.md')
    data['pocket']=read('../results/speech/Pocket.md');data['notes']=read('../results/README.md')
    data['repairs']=rows('results/repair/configurations.csv')
    data['duos']=rows('results/atlas/review-pairs.csv')
    data['swarm']=rows('results/team/Screen.csv')
    data['relay']={k:json.loads(read('../challenge/'+k+'.json')) for k in ('local','cloud','key')}
    data['relay']['questions']=read('../challenge/packet.txt').splitlines()[1:]
    data['relay']['prompt']=read('../challenge/packet.txt')
    data['engines']={k:cfg.get('case') or cfg['kind'] for k,cfg in configs.items()}
    data['duel']={key:json.loads(read('../coding/'+file+'.json')) for key,file in [('rows','receipts'),('summary','summary'),('prompts','prompts')]}
    data['budget']={key:json.loads(read('../budget/'+file+'.json')) for key,file in [('rows','receipts'),('summary','summary')]}
    data['headroom']={key:json.loads(read('../headroom/'+file+'.json')) for key,file in [('rows','receipts'),('summary','summary')]}
    data['overnight']={key:rows('results/overnight/'+key+'.csv') for key in ('speech','conditions','cad')}
    for key in ('speech','conditions','cad','speech-stages','cad-attempts'):
        with (repo/'results/overnight'/(key+'.csv')).open(newline='',encoding='utf8') as f:data['library']['overnight-'+key]=list(csv.reader(f))
    return data

def build(out,plain=True):
    absolute=Path(os.path.abspath(out))
    if not plain and (absolute.is_relative_to(repo) or out.resolve().is_relative_to(repo)):
        raise SystemExit('Write the illustrated preview outside the repository')
    if out.is_symlink() or absolute!=out.resolve() or (out.exists() and out.stat().st_nlink!=1):
        raise SystemExit('Only write directly to an unlinked regular file')
    data=load()
    media=web/'media'
    # Preserve the release's license ordering across filesystem layouts.
    for f in sorted(media.glob('*.woff2'),reverse=True):
        data[f.stem+'License']=f.with_suffix('.txt').read_text()
    data['publicEdition']=plain
    raw=json.dumps(data,ensure_ascii=False,separators=(',',':'))
    if plain and re.search(r'(?i)github.com/KeiferKurre|\bcalli\b|openart\.ai|data:image/|/home/|file://',raw):
        raise SystemExit('Non-public data detected; review source')
    payload=b64(gzip.compress(raw.encode(),mtime=0))
    art={} if plain else {f.stem:'data:image/webp;base64,'+b64(f.read_bytes()) for f in sorted(media.glob('*.webp'))}
    style=read('style.css')+'\n'+read('arena.css')
    for f in media.glob('*.woff2'):style=style.replace('@@'+f.stem+'@@',b64(f.read_bytes()))
    page=read('shell.html').replace('@@style@@',style).replace('@@payload@@',payload).replace('@@art@@',json.dumps(art)).replace('@@app@@',read('app.js')+'\n'+read('arena.js'))
    if plain:
        page=page.replace('https://github.com/KeiferKurre/CheifBench','#lab').replace('img-src data:',"img-src 'none'")
        if 'data:image/' in page or 'const ART={};' not in page:raise SystemExit('Unexpected art in release')
    assert '@@' not in page
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(page,encoding='utf8')
    print(out,len(page.encode()),'bytes')
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--illustrated',action='store_true');ap.add_argument('--out',type=Path,default=repo/'docs/index.html');args=ap.parse_args();build(args.out,not args.illustrated)
