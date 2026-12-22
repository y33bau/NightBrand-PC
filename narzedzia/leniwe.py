"""NightBrand: co gra pobiera na starcie. Uzycie: python narzedzia/leniwe.py gra   (po zmianie tabeli OBRAZY w 00_grupy_sprite.js; potem wydaj.py wersja)
Manifest: obrazy z tabeli dostaja znacznik "sprite" (wczytuje je sama gra, paczkami), muzyka rozdzialow "lazy" (pobierana, gdy zaczyna grac); reszta pobiera sie przed ekranem tytulowym.
sw.js: F = trzymane od razu po pierwszej wizycie (powloka, bohaterowie, paczka core i azyl), L = trzymane po pierwszym uzyciu (rozdzialy, krypta, muzyka rozdzialow).
Pliki obecne na dysku, a nieobecne w manifescie, sa dopisywane."""
import sys,os,re,json,hashlib
R=sys.argv[1].rstrip('/\\');A=R+'/assets/'
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','zrodlo','main','00_grupy_sprite.js'),encoding='utf8').read()
tab={u:g.split() for u,g in re.findall(r"\n \w+:\['(assets/[^']+)','([^']*)'",src)}
js=''.join(open(A+f,encoding='utf8',errors='ignore').read() for f in os.listdir(A) if f.endswith('.js'))
muz=set(re.findall(r'"(?:c\d|crypt)":"(assets/muzyka/[0-9a-f]{64}\.mp3)"',js))
m=json.load(open(A+'manifest.json',encoding='utf8'));zn={f['url'] for f in m['files']}|set(m['styles'])|set(m['scripts'])
html=open(R+'/index.html',encoding='utf8').read();n=0
for d,_,fs in os.walk(A):
    for x in fs:
        u=os.path.join(d,x).replace('\\','/')[len(R)+1:]
        if re.match(r'[0-9a-f]{64}\.',x) and u not in zn and u not in html:
            b=open(R+'/'+u,'rb').read();m['files'].append({'url':u,'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest()});n+=1
for f in m['files']:
    if f['url'] in tab:f.pop('lazy',None);f['sprite']=True
    elif f.pop('sprite',None):f['lazy']=True
    if f['url'] in muz:f['lazy']=True
open(A+'manifest.json','w',encoding='utf8',newline='').write(json.dumps(m,ensure_ascii=False,separators=(',',':')))
start=[f for f in m['files'] if not f.get('lazy') and not f.get('sprite')]
sw=open(R+'/sw.js',encoding='utf8').read()
mF=re.search(r'F=\[(.*?)\]',sw,re.S);F=re.findall(r'"([^"]+)"',mF.group(1));mL=re.search(r'const L=\[(.*?)\]',sw,re.S);L=re.findall(r'"([^"]+)"',mL.group(1))
wsz=list(dict.fromkeys(F+L+[f['url'] for f in m['files']]))
def pozniej(u):return u in muz or (u in tab and not any(g=='core' or g=='r7' or g.startswith('h_') for g in tab[u])) or (u not in tab and u in L)
F2=[u for u in wsz if not pozniej(u)];L2=[u for u in wsz if pozniej(u)]
sw=sw[:mL.start(1)]+','.join('"%s"'%u for u in L2)+sw[mL.end(1):];sw=sw[:mF.start(1)]+','.join('"%s"'%u for u in F2)+sw[mF.end(1):]
open(R+'/sw.js','w',encoding='utf8',newline='').write(sw)
print('dopisane do manifestu: %d; przed ekranem tytulowym: %d plikow, %.1f MB; obrazy wczytywane przez gre: %d; sw.js: %d od razu, %d po uzyciu'%(n,len(start),sum(f['bytes'] for f in start)/1e6,sum(1 for f in m['files'] if f.get('sprite')),len(F2),len(L2)))
