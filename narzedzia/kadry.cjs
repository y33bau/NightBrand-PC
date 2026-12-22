// NightBrand: zrzuty z miejsc mapy na karcie graficznej (22.12.2026), bez grania. Zawsze ten sam uklad (stale Math.random).
// Uzycie: node narzedzia/kadry.cjs KATALOG_GRY KATALOG_WYNIKU ROZDZIAL PLAN.json [parametry adresu bez '?']
//   ROZDZIAL w numeracji kodu: 1 Osada, 2 Dolne Miasto, 3 Zlotogrod, 4 Czarnobor, 5 Cytadela, 6 port
//   PLAN.json = {"kadry":[{"id":"rynek","x":30,"y":32,"z":1}],"hero":"r","start":"kod przed noca","przed":"kod przed zdjeciami","js":"wyrazenie do wypisania"}
//   x,y w siatce zrodlowej (jak 02_swiaty.js); "duza":true w kadrze = kafle duzej mapy; z = oddalenie kamery (1 = jak w grze); "kod" = kod przed tym zdjeciem
//   "hud":true zostawia interfejs, "wrogowie":true zostawia wrogow. Hak testowy tylko w pamieci serwera, nie trafia do gry.
const PW=process.env.PW||'C:/Users/Admin/AppData/Local/npm-cache/_npx/e0a404b5f25142d8/node_modules/playwright';
const {chromium}=require(PW),fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto');
const G=path.resolve(process.argv[2]),OUT=path.resolve(process.argv[3]),CH=+process.argv[4],PLAN=JSON.parse(fs.readFileSync(process.argv[5],'utf8')),Q=process.argv[6]||'';
fs.mkdirSync(OUT,{recursive:true});const w=ms=>new Promise(r=>setTimeout(r,ms)),t00=Date.now(),L=s=>console.log(((Date.now()-t00)/1000).toFixed(0)+'s r'+CH+': '+s);
const bledy=[],braki=[];const straz=setTimeout(()=>{L('ZAWIESZONE; bledy: '+JSON.stringify([...new Set(bledy)].slice(0,4))+' braki: '+braki.slice(0,4));process.exit(3)},(PLAN.limit||240)*1000);
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wav':'audio/wav','.woff2':'font/woff2','.ttf':'font/ttf','.txt':'text/plain','.webmanifest':'application/manifest+json'};
const PAM=new Map();function dane(f){if(PAM.has(f))return PAM.get(f);let b=fs.readFileSync(f);
 if(f.endsWith('.js')&&b.includes('requestAnimationFrame(frame);\n})();'))b=Buffer.from(b.toString().replace('requestAnimationFrame(frame);\n})();','window.__t=s=>eval(s);requestAnimationFrame(frame);\n})();'));
 if(f===path.join(G,'assets','manifest.json')){const m=JSON.parse(b);for(const e of m.files)if(e.url.endsWith('.js')){const d=dane(path.join(G,e.url));e.bytes=d.length;e.sha256=crypto.createHash('sha256').update(d).digest('hex')}b=Buffer.from(JSON.stringify(m))}
 if(/\.(js|json|css|html)$/.test(f))PAM.set(f,b);return b}
(async()=>{
 const srv=http.createServer((q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(G,path.normalize(u));if(!f.startsWith(G)||!fs.existsSync(f)){s.writeHead(404);return s.end()}
  s.writeHead(200,{'Content-Type':MIME[path.extname(f).toLowerCase()]||'application/octet-stream'});s.end(dane(f))});
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const URL0='http://127.0.0.1:'+srv.address().port+'/';
 const b=await chromium.launch({headless:true,channel:'chromium',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist','--mute-audio']});
 const ctx=await b.newContext({viewport:{width:PLAN.w||1600,height:PLAN.h||900},serviceWorkers:'block'});
 await ctx.addInitScript(J=>{try{for(const [k,v] of Object.entries({pn_lang:J||'pl',pn_story:'0',pn_hints:'0',pn_tut_a:'1',pn_tut_s:'1',pn_powitanie:'0'}))localStorage.setItem(k,v);sessionStorage.nbPow='1'}catch(e){}
  let a=12345;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},PLAN.jezyk);
 const p=await ctx.newPage();
 p.on('pageerror',e=>bledy.push(String(e&&e.message||e).slice(0,300)));p.on('console',m=>{if(m.type()==='error')bledy.push('konsola: '+m.text().slice(0,300))});p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))braki.push(r.status()+' '+r.url().replace(URL0,''))});
 const T=async c=>{try{return await p.evaluate(c=>{try{return String(window.__t(c))}catch(e){return 'ERR '+e.message+' '+String(e.stack).slice(0,300)}},c)}catch(e){return 'ERR '+e.message.slice(0,150)}};
 const czekaj=async(c,ms)=>{const t=Date.now();while(Date.now()-t<ms){if(await T(c)==='true')return true;await w(250)}L('NIE DOCZEKANO: '+c+' -> '+await T(c));return false};
 await p.goto(URL0+(Q?'?'+Q:''),{waitUntil:'load',timeout:90000});await p.waitForFunction(()=>typeof window.__t==='function',null,{timeout:120000});
 await czekaj("typeof A!=='undefined'&&!!A&&!!heroMesh",120000);
 L('gra wczytana, karta: '+await T('(()=>{const g=renderer.getContext(),x=g.getExtension("WEBGL_debug_renderer_info");return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL).slice(0,60):"?"})()'));
 let K=PLAN.kadry||[];
 if(CH){
  await T(`STORY=false;STORYMODE=false;goFull=()=>{};try{finishTutorial()}catch(e){};SETT.qmode="${PLAN.jakosc||'high'}";try{qualityFromMode();gfxApply()}catch(e){};try{loadGroup(${CH})}catch(e){};1`);
  if(PLAN.start)L('start: '+await T(PLAN.start));
  await czekaj(`groupReady(${CH})`,120000);const st=await T(`start(${CH});1`);if(st!=='1')L('start: '+st);if(st.startsWith('ERR')){await b.close();process.exit(2)}await czekaj(`!!(S&&S.phase==='play'&&CH===${CH})`,60000);
  await T(`{const z0=nb3dZoom;nb3dZoom=function(d){return z0(d)*(window.__z||1)}};S.intro=false;S.notice=null;S.noticeQueue=[];S.dialog=null;S.banner=null;try{TRN.god=true}catch(e){};1`);
  if(!PLAN.hud)await T(`renderer.domElement.classList.add('kadr');{const s=document.createElement('style');s.textContent='*{visibility:hidden!important}canvas.kadr{visibility:visible!important}';document.head.append(s)};1`);
  if(!PLAN.wrogowie)await T(`window.__bezWrogow=setInterval(()=>{try{window.__t("for(const e of S.enemies)if(!e.__zost){e.x=-9999;e.y=-9999};pl.inv=9;pl.hp=pl.max")}catch(e){}},60);1`);
  if(PLAN.przed)L('przed: '+await T(PLAN.przed));await w(1200);
  for(const k of K){const X=k.x,Y=k.y,ust=X===undefined?'1':await T(`window.__z=${k.z||1};pl.x=${X}*16;pl.y=${Y}*16;pl.vx=pl.vy=0;camTarget.x=${X};camTarget.z=${Y};1`);if(ust!=='1')bledy.push('ustawienie kadru: '+ust);if(k.kod)L(k.id+': '+await T(k.kod));await w(k.czas||PLAN.czas||900);
   if(!k.luz&&X!==undefined)await T(`pl.x=${X}*16;pl.y=${Y}*16;1`);await p.screenshot({path:path.join(OUT,'r'+CH+'_'+k.id+'.jpg'),type:'jpeg',quality:85})}
 }else for(const k of K){if(k.kod)L(k.id+': '+await T(k.kod));await w(k.czas||900);await p.screenshot({path:path.join(OUT,'m_'+k.id+'.jpg'),type:'jpeg',quality:85})}
 if(PLAN.js)L('js: '+await T(PLAN.js));
 L(K.length+' kadrow, bledy strony '+bledy.length+(bledy.length?': '+[...new Set(bledy)].slice(0,6).join(' | '):'')+', brakujace pliki '+braki.length+(braki.length?': '+braki.slice(0,4).join(' | '):''));
 clearTimeout(straz);await b.close();srv.close();process.exit(0)
})().catch(e=>{L('BLAD '+e.message.slice(0,300));process.exit(1)});
