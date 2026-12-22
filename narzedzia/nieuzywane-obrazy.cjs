// Obrazy z tabeli OBRAZY (00_grupy_sprite.js), ktorych gra nie uzywa, i pliki w gra/assets, do ktorych nic nie prowadzi. Tylko raport.
// Uzycie: node narzedzia/nieuzywane-obrazy.cjs. Usuwanie: wpis z tabeli, zbuduj.py, potem wydaj.py usun gra HASH...
const fs=require('fs'),path=require('path');const dir='zrodlo/main/',A='gra/assets/';
const tab=[...fs.readFileSync(dir+'00_grupy_sprite.js','utf8').matchAll(/\n (\w+):\['(assets\/[^']+)','([^']*)'/g)];
const zyw=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!f.startsWith('00')).map(f=>fs.readFileSync(dir+f,'utf8')).join('\n');
const slowo=k=>new RegExp("(?:IMGS|imgs|I)\\."+k+"(?![\\w$])|['\"`]"+k+"['\"`]|[{,\\s]"+k+":\\[").test(zyw);
// nazwy skladane w locie: bohaterowie (HERO_PRE), mob_, npc_, npcp_, port_ (zaloga portu), zy_ (azyl), kt_szyld_, intro
const skladane=k=>{let m;if(/^(knight|kat|zab|dzw|mil|rec|mob|npc|npcp)_|^intro\d|^kt_szyld_/.test(k))return true;
 if(m=/^(port|zy|kt)_(\w+)$/.exec(k))return new RegExp("['\"`]"+m[2]+"['\"`]|[{,\\s]"+m[2]+":").test(zyw);return false};
const bez=tab.map(x=>x[1]).filter(k=>!slowo(k)&&!skladane(k));console.log('obrazow w tabeli',tab.length,'| bez uzycia',bez.length,bez.join(' '));
const pl=[];(function w(d){for(const f of fs.readdirSync(d,{withFileTypes:true}))f.isDirectory()?w(d+f.name+'/'):pl.push(d+f.name)})(A);
const m=JSON.parse(fs.readFileSync(A+'manifest.json')),kod=[...m.styles,...m.scripts],razem=fs.readFileSync('gra/index.html','utf8')+kod.map(u=>fs.readFileSync('gra/'+u,'utf8')).join('');
const mar=pl.filter(p=>/^[0-9a-f]{64}\./.test(path.basename(p))&&!p.endsWith('.txt')&&!razem.includes(path.basename(p).slice(0,64))&&!kod.includes(p.slice(4)));
console.log('plikow w assets',pl.length,'| bez odwolania',mar.length);for(const p of mar)console.log(' '+p);
