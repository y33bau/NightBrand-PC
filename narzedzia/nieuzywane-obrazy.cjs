// Klucze obrazow (SPRITE_DATA), ktorych nazwa nie pada nigdzie w zywym kodzie. Uwaga: kt_, mob_, npc_, npcp_, zy_, intro i arkusze bohaterow sa skladane z nazwy, wiec sa na liscie, choc gra ich uzywa.
const fs=require('fs'),path=require('path'),vm=require('vm');const G='gra/assets';
const base=fs.readFileSync(G+'/'+fs.readdirSync(G).find(f=>f.startsWith('24cd57ef')),'utf8');
const dir='zrodlo/main';const src=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort().map(f=>[f,fs.readFileSync(dir+'/'+f,'utf8')]);
const zero=src.find(x=>x[0].startsWith('00'))[1];
const ctx={addEventListener(){},location:{protocol:'https:',hostname:'x',search:''},document:{},window:{},navigator:{}};vm.createContext(ctx);
let code=base+';\n'+zero;try{vm.runInContext(code+';this.D=SPRITE_DATA;this.GR=SPRITE_GROUPS;this.RS=SPRITE_RES;',ctx)}catch(e){console.log('ERR',e.message)}
const D=ctx.D,GR=ctx.GR;const live=src.filter(x=>!x[0].startsWith('00')).map(x=>x[1]).join('\n');
const keys=Object.keys(D);const byp={};let un=[];
for(const k of keys){const kk=k.replace(/_fallback$/,'');const re=new RegExp('(?<![\\w$])'+kk+'(?![\\w$])');const hit=re.test(live);if(!hit)un.push(k)}
console.log('kluczy',keys.length,'bez literalu',un.length);
const g={};for(const k of un){const p=k.split('_')[0];(g[p]=g[p]||[]).push(k)}
for(const p in g)console.log(p+' ('+g[p].length+'): '+g[p].slice(0,400).join(' '));
const gg=Object.keys(GR).filter(k=>!D[k]);console.log('w GROUPS bez DATA:',gg.length,gg.join(' '));
const rr=Object.keys(ctx.RS).filter(k=>!D[k]);console.log('w RES bez DATA:',rr.length,rr.join(' '));
fs.writeFileSync(process.argv[2]||require('os').tmpdir()+'/klucze.json',JSON.stringify({D,GR,un}));
