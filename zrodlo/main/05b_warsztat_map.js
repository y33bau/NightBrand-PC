// ===== WARSZTAT MAP (925): wspolne narzedzia do ukladania rozdzialow z zestawu swiata (05a)
/* Kazda mapa ma 104 x 91 pol po 125 cm. Rozdzial = plan w jednym pliku (06a...): gen() uklada siatke kolizji i liste obiektow, buduj() stawia to z zestawu.
   Kafle: 40 plac, 41 droga, 42 grunt, 43 deski, 44 gruz, 45 woda, 46 cmentarz, 48 sciana, 31 kolizja rekwizytu (pod spodem under[]). */
const MAPY={};
// ---- 1. rekwizyty z osobnych obrazow, ktorych nie ma w azylu
Object.assign(KIT,{namiot:[4.7,.24,0xc4bcae,.12,1],chata_pale:[5.2,.12,0xb8b2a2,.14,1],leze:[3.2,.6,0xb0aca0,.07],owczarnia:[7,.5,0xb8b2a8,.08],palenisko:[2,.3,0xd0c4b4,.2],lozko:[2.1,.6,0xc8bcac,.1],polki:[2,.2,0xc8bcac,.12]});
KIT_WIATR.add('dab_spalony');
Object.assign(OSADA_TX,{kb_gont_mech:['assets/tekstury/fc218bbba368f1c813ef9fdb3e015b77c92fb59e617e9a251231c6f7e293eb7a.webp',OSADA_TX.kb_gont[1]]});
Object.assign(KIT_MT,{gont_mech:['kb_gont_mech',2,0xc8c4b8],granit:['tp_granit',3.2,0xdcd6d8],ciosy_jasne:['tp_ciosy_jasne',2.6,0xe4dccc]});
/* kolizja: ile pol szerokosci i glebokosci zajmuje podstawa; brak wpisu = 1 pole, 0 = mozna przejsc */
const KIT_BLOK={studnia:[2,2],wiata:[4,1],kurhan:[4,2],glazy:[2,1],stol:[2,1],namiot:[3,2],chata_pale:[4,2],leze:[2,1],owczarnia:[5,3],lodz_wrak:[2,1],palenisko:[2,1],lozko:[2,2],polki:[2,1],lawka_oparcie:[2,1],lawka_prosta:[2,1],zydel:0,ceber:0,donica_drewniana:0,wrzos:0,kepa:0,paproc:0,trzcina:0,drogowskaz:0,beczki:[2,1],siano:[2,1],zwloki:0,kon:[2,1],szubienica:[3,2],woz:[3,2],choragiew:[2,1],dyby:[2,1],kolo:0,dzbany:[1,1],worki_zboza:[2,1],drewutnia:[3,1],lawa_stara:[2,1],ruina_szopy:[3,2],belki_zar:[2,1],plot_zlamany:[2,1],drewno:[1,1],nedzarze:0,wozek_reczny:[2,1],woz_plotno:[3,2],posag:[2,2],kowadlo:[1,1],wozek:[2,1],kilofy:[2,1],lancuchy:[2,1],filar_zwalony:[3,1],kosci:[2,1],miechy:[2,1],piec:[3,2],sarkofag:[2,1],wegiel:[2,1],fontanna_krol:[4,3],swiety:[2,1],kareta:[3,2],klatka:[2,1],zarodnia:0,sarkofag_zl:[2,1],relikwiarz:[2,1],swieta:[1,1],szalas:[3,2],skory:[2,1],mogila:[2,1],kosci_zwierz:0,szubienica_las:[3,2],ambona:[2,2],buda:[2,1],plot_czaszki:[2,1],leb_wilka:[1,1],woz_utopiony:[2,1],pomost_stary:0,kloda_mech:[2,1],dab_swiety:[3,2],krag_ognia:[2,1],regal:[2,1],regal_zwoje:[2,1],klatka_c:[2,2],biurko:[2,1],loze:[2,1],waga:[1,1],posag_a:[1,1],posag_b:[2,1],tron:[2,2],skarbiec:[3,1],lawa_c:[2,1],kufer_zloto:[1,1],zloto_kopiec:0,stol_ksiegi:[2,1],kajdany:0,relikwiarz_c:[2,1],ksiegi:0};
// ---- 2. siatka mapy
function mapaNowa(tlo){const N=MW*MH,map=new Uint8Array(N).fill(tlo),under=new Uint8Array(N),PROPS=[],wew=(x,z)=>x>=0&&z>=0&&x<MW&&z<MH,
 plan={domy:[],ruiny:[],rek:[],mur:[],plot:[],bramy:[],palisada:[],plomien:[],kociolki:[],filary:[],mosty:[],tory:[],wrota:[]},
 M={map,under,PROPS,plan,shrines:[],npcs:[],clearways:new Set(),roofs:[],idle:[52,46,14,9],region:()=>''};
 const get=M.get=(x,z)=>wew(x,z)?map[z*MW+x]:21,set=M.set=(x,z,t)=>{if(wew(x,z))map[z*MW+x]=t},moze=(x,z,na)=>!na||na.includes(get(x,z));
 // grunt pod kolizja
 M.grunt=(x,z)=>{const t=get(x,z);return t===31||t===48?under[z*MW+x]:t};
 M.rect=(x0,z0,x1,z1,t,na)=>{for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++)if(moze(x,z,na))set(x,z,t)};
 M.kolo=(cx,cz,rx,rz,t,szum=.3,na)=>{for(let z=Math.floor(cz-rz-3);z<=cz+rz+3;z++)for(let x=Math.floor(cx-rx-3);x<=cx+rx+3;x++){const r=Math.hypot((x+.5-cx)/rx,(z+.5-cz)/rz)+(kitSzum(x*.45,z*.45)-.5)*szum;if(r<1&&moze(x,z,na))set(x,z,t)}};
 // droga: lamana o szerokosci sz z nierownym brzegiem
 M.droga=(pts,sz,t,na)=>{for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){if(!moze(x,z,na))continue;const X=x+.5,Z=z+.5;let d=99;for(let i=1;i<pts.length;i++){const [ax,az]=pts[i-1],[bx,bz]=pts[i],dx=bx-ax,dz=bz-az,k=Math.max(0,Math.min(1,((X-ax)*dx+(Z-az)*dz)/(dx*dx+dz*dz||1)));d=Math.min(d,Math.hypot(X-ax-dx*k,Z-az-dz*k))}
  if(d<sz/2+(kitSzum(x*.5+3,z*.5)-.5)*.9)set(x,z,t)}};
 const kol=M.kol=(x,z)=>{if(!wew(x,z))return;const i=z*MW+x;if(map[i]===31||map[i]===48||map[i]===45)return;under[i]=map[i];map[i]=31};
 const odc=(x1,z1,x2,z2)=>{const n=Math.ceil(Math.hypot(x2-x1,z2-z1)*2);for(let i=0;i<=n;i++)kol(Math.floor(x1+(x2-x1)*i/n),Math.floor(z1+(z2-z1)*i/n))};
 // rekwizyt; o: s skala, f odbicie, kol (lista pol, 0 = bez kolizji), ogien (1 maly, 2 duzy plomien), swieci (latarnia), prop (pola wpisu PROPS)
 M.r=(k,x,z,o={})=>{plan.rek.push([k,x,z,o]);const b=o.kol!==undefined?o.kol:KIT_BLOK[k]===undefined?[1,1]:KIT_BLOK[k];
  if(b){if(Array.isArray(b[0]))for(const [a,c] of b)kol(Math.floor(x)+a,Math.floor(z-.05)+c);else{const w=b[0]*(o.s||1),x0=Math.round(x-w/2),n=Math.max(1,Math.round(w));for(let i=0;i<n;i++)for(let j=0;j<b[1];j++)kol(n===1?Math.floor(x):x0+i,Math.floor(z-.05)-j)}}
  if(o.ogien)M.ogien(x,z,o.ogien,k==='stos'?{stos:o.s||1}:o);if(o.prop)PROPS.push(o.wpis=Object.assign({k,x,y:z},o.prop));return M};/* prop z polem osobno: 1 dostaje wlasna siatke (znika albo zmienia sie w grze) */
 // filar: podstawa zajmuje jedno pole; most: kafle 25 nad przepascia; tory: szyny bez kolizji; wrota: brama konca rozdzialu
 M.filar=(x,z,o={})=>{plan.filary.push([x,z,o]);kol(Math.floor(x),Math.floor(z));return M};
 M.most=(x0,z0,x1,z1,t=25,wzdluz)=>{M.rect(x0,z0,x1,z1,t);plan.mosty.push([x0,z0,x1,z1,t,wzdluz]);return M};M.tory=(...L)=>{plan.tory.push(...L);return M};
 M.wrota=(x,z)=>{plan.wrota.push([x,z]);return M};
 // plomien na rekwizycie (y) albo na ziemi; wpis PROPS.fire czyta minimapa, iskry i ostrzezenia
 M.ogien=(x,z,n,o={})=>{plan.plomien.push({x,z,n,y:o.py,stos:o.stos});PROPS.push({k:'ogien',x,y:z,fire:true,big:n>1})};
 M.dom=o=>{plan.domy.push(o);for(let z=o.z;z<o.z+o.d;z++)for(let x=o.x;x<o.x+o.w;x++){const i=z*MW+x;if(!wew(x,z))continue;if(map[i]!==48)under[i]=map[i]===31?under[i]:map[i];map[i]=48}
  if(o.typ==='chata'&&!o.bezGanku&&!o.schron)for(let x=o.x;x<o.x+o.w;x++)kol(x,o.z+o.d);if(o.typ==='katedra')for(let x=Math.floor(o.x+o.w/2)-3;x<o.x+o.w/2+3;x++)for(const z of [0,1])kol(x,o.z+o.d+z);if(o.typ==='kaplica')for(const z of [o.z,o.z+Math.floor(o.d/2),o.z+o.d-1]){kol(o.x-1,z);kol(o.x+o.w,z)}
  if(o.szyld)kol(Math.floor(o.x+o.w+.5),Math.floor(o.z+o.d+(o.typ==='kamienica'?.75:.35)));
  if(o.schron){const dx=Math.floor(o.x+o.w/2+(o.typ==='chata'?-o.w*.18:o.typ==='kamienica'?o.w*.22:0)),dz=o.z+o.d-1,ho=new Set();
   for(let z=o.z+1;z<dz;z++)for(let x=o.x+1;x<o.x+o.w-1;x++){set(x,z,43);under[z*MW+x]=0;ho.add(z*MW+x)}set(dx,dz,43);ho.add(dz*MW+dx);
   o.drzwi=[dx,dz];addShelter(M,{x:o.x,y:o.z,w:o.w,h:o.d,door:[dx,dz],tiles:ho,kind:o.schron})}return M};
 // zgliszcza domu: podmurowka z przerwa od poludnia, do srodka mozna wejsc
 M.ruina=o=>{plan.ruiny.push(o);const {x:X,z:Z,w,d}=o,g=Math.floor(X+w/2);for(let z=Z;z<Z+d;z++)for(let x=X;x<X+w;x++){set(x,z,44);if(x===X||x===X+w-1||z===Z||(z===Z+d-1&&Math.abs(x-g)>1))kol(x,z)}
  const kx=X+Math.round(w*(o.f?.22:.74)),kz=Z+1;kol(kx,kz);kol(kx-1,kz);if(o.ogien)M.ogien(X+w*(o.f?.68:.3),Z+d*.5,o.ogien);return M};
 M.mur=(...L)=>{for(const l of L){plan.mur.push(l);odc(...l)}return M};M.plot=(...L)=>{for(const l of L){plan.plot.push(l);odc(...l)}return M};
 M.palisada=(...L)=>{for(const l of L){plan.palisada.push(l);odc(...l)}return M};M.brama=(x,z,w)=>{plan.bramy.push([x,z,w]);kol(Math.floor(x-w/2),Math.floor(z));kol(Math.floor(x+w/2),Math.floor(z));return M};
 M.zamknij=fn=>{for(let z=0;z<MH;z++)for(let x=0;x<MW;x++)if(fn(x+.5,z+.5))kol(x,z)};
 // wolne pole: w promieniu r nie ma scian, drog i rekwizytow
 M.wolne=(x,z,r,co=[31,48,40,41,45])=>{for(let b=Math.floor(z-r);b<=z+r;b++)for(let a=Math.floor(x-r);a<=x+r;a++)if(co.includes(get(a,b)))return false;return true};
 // las: siatka z przesunieciem; gat [[obiekt, udzial, skala]], gdzie(x,z) -> 0..1 gestosc; poza mapa tylko obrazek
 M.las=({ziarno,krok=[2.7,2.4],gat,gdzie,blok=1,swiatla=3.4,z0=-7,z1=MH+3,x0=-7,x1=MW+7})=>{const R=rng(ziarno),suma=gat.reduce((a,g)=>a+g[1],0);for(let gz=z0;gz<z1;gz+=krok[1])for(let gx=x0;gx<x1;gx+=krok[0]){const x=gx+(R()-.5)*krok[0]*.75,z=gz+(R()-.5)*krok[1]*.75,q=R()*suma,sk=R(),f=R()<.5,p=R();
   if(p>gdzie(x,z)||plan.plomien.some(f=>Math.abs(f.x-x)<swiatla&&f.z-z<2&&z-f.z<swiatla+1.2))continue;/* drzewo nie zaslania ognia */let n=q,g=gat[0];for(const e of gat){if(n<e[1]){g=e;break}n-=e[1]}plan.rek.push([g[0],x,z,{s:(g[2]||1)*(.84+sk*.34),f}]);if(blok&&wew(Math.floor(x),Math.floor(z-.1)))kol(Math.floor(x),Math.floor(z-.1))}return M};
 // ziele i drobiazgi: na polach z listy na, gestosc wieksza przy brzegach drog i scian
 M.ziele=({ziarno,na=[42],gat,gestosc=.12,brzegi=.3,zakres=[0,0,MW,MH],krok=1})=>{const R=rng(ziarno),suma=gat.reduce((a,g)=>a+g[1],0);for(let z=zakres[1];z<zakres[3];z+=krok)for(let x=zakres[0];x<zakres[2];x+=krok){const r=R(),dx=R(),dz=R(),q=R()*suma,sk=R(),f=R()<.5;if(!na.includes(get(x,z)))continue;
   const n=kitFbm(x*.8,z*.8,4),br=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const t=get(x+a,z+b);return t!==get(x,z)&&t!==31&&t!==45}),p=(br?brzegi:gestosc)+(n>.56?gestosc*1.6:0);if(r>p)continue;
   let m=q,g=gat[0];for(const e of gat){if(m<e[1]){g=e;break}m-=e[1]}plan.rek.push([g[0],x+.2+dx*.6,z+.3+dz*.6,{s:(g[2]||1)*(.75+sk*.4),f}])}return M};
 /* zagroda przy budynku: plot z wejsciem (strona s/w/e/n, srodek g) i to, co w niej rosnie: 'ogrod' rzedy ziela, 'sad' drzewka, 'wybieg' trawa i siano */
 M.zagroda=(x,z,w,d,{wej='s',co='ogrod',g,drzewa=['jarzab','glog'],ziarno=1}={})=>{const X=x+w,Z=z+d,q=1.35,c=g===undefined?(wej==='s'||wej==='n'?x+w/2:z+d/2):g,L=[];
  for(const [s,x1,z1,x2,z2] of [['n',x,z,X,z],['s',x,Z,X,Z],['w',x,z,x,Z],['e',X,z,X,Z]]){if(s!==wej){L.push([x1,z1,x2,z2]);continue}if(s==='n'||s==='s'){if(c-q>x+.4)L.push([x,z1,c-q,z1]);if(c+q<X-.4)L.push([c+q,z1,X,z1])}else{if(c-q>z+.4)L.push([x1,z,x1,c-q]);if(c+q<Z-.4)L.push([x1,c+q,x1,Z])}}
  M.plot(...L);const R=rng(ziarno*977+Math.round(x*31+z));
  if(co==='ogrod'){let n=0;for(let b=z+.9;b<Z-.5;b+=1.05,n++)for(let a=x+.7;a<X-.45;a+=.82)if(R()<.86)M.r(['kepa','paproc','wrzos'][n%3],a+(R()-.5)*.16,b+(R()-.5)*.1,{s:n%3?.5+R()*.12:.68+R()*.16,f:R()<.5,kol:0})}
  else if(co==='sad'){for(let b=z+2;b<Z-.6;b+=3)for(let a=x+1.8;a<X-1;a+=3.2)M.r(drzewa[(R()*drzewa.length)|0],a+(R()-.5)*.4,b+(R()-.5)*.3,{s:.62+R()*.14,f:R()<.5,kol:[[0,0]]});for(let i=0;i<w*d*.22;i++)M.r(R()<.6?'kepa':'wrzos',x+.6+R()*(w-1.2),z+.8+R()*(d-1.2),{s:.6+R()*.3,f:R()<.5,kol:0})}
  else{M.r('siano',x+w*.32,z+1.9,{s:.9});for(let i=0;i<w*d*.3;i++)M.r('kepa',x+.6+R()*(w-1.2),z+1+R()*(d-1.4),{s:.6+R()*.35,f:R()<.5,kol:0})}
  return M};
 // ognisko mocy (kociolek): stoi pole za miejscem, w ktorym leczy
 M.kociolek=(x,z)=>{M.shrines.push({x:x*TS,y:z*TS});plan.kociolki.push([x,z-.55]);kol(Math.floor(x),Math.floor(z-.6));return M};
 M.kamien=(i,k,x,z,o={})=>M.r(k,x,z,Object.assign({prop:{stone:i}},o));
 // kosz z zarem: plomien w koszu
 M.kosz=(x,z,f)=>M.r('kosz_ogniowy',x,z,{f,ogien:1,py:.95*1.77*SQ*.78});
 M.latarnia=(x,z,f)=>M.r('latarnia',x,z,{f:!!f,sw:[0xffb866,.95,5.6,1.34*SQ],sx:f?-.55:.55});
 M.npc=(id,name,x,z,lines=[],o={})=>{M.npcs.push(Object.assign({id,art:id,name,x:x*TS,y:z*TS,lines},o));return M};
 M.start0=(x,z)=>{M.start={x:x*TS,y:z*TS}};
 return M}
const CHOJRAK_NM=()=>EN?'Chojrak, Lapsed Paladin':'Chojrak, paladyn bez Zakonu';
// ---- 3. swiat z planu: listy kafli i swiatla
function initMapa(ch){setGrid(ch);const w=MAPY[ch].gen();
 Object.assign(w,{ch,group:new THREE.Group(),propObjs:[],npcMeshes:{},walls:[],cliffs:[],pillars:[],lavas:[],braziers:[],waters:[],rots:[],shallow:[],LSRC:[]});scene.add(w.group);
 const ta=(x,y)=>x<0||y<0||x>=MW||y>=MH?21:w.map[y*MW+x];
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const t=ta(x,y);if(t===24)w.lavas.push([x,y]);else if(t===45)w.waters.push([x,y]);else if(t===54)w.rots.push([x,y]);else if(t===90)w.shallow.push([x,y]);
  if(!VOID.has(t)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>VOID.has(ta(x+a,y+b))))w.cliffs.push([x,y])}
 const L=(col,base,dist,x,y,z,kind,extra)=>{const o=Object.assign({col,base,dist,x,y,z,kind,ph:(x*1.7+z)%9},extra||{});w.LSRC.push(o);return o};
 w.shrines.forEach((s,i)=>L(0xffa355,1.1,5,s.x/16,1.2,s.y/16+.4,'shrine',{si:i}));
 for(const n of w.npcs)if(!n.boh&&!n.lure)L(n.id==='chojrak'?0xfff0c0:0xffc070,.06,2.8,n.x/16,.29,n.y/16-.4,'npc',{npc:n.id});/* nisko: bez poswiaty nad glowa i na dachu */
 if(w.altar)for(const p of w.PROPS)if(p.stone!==undefined)L(w.altar.col||0x7fd0ff,1.6,6,p.x,1.4,p.y-.3,'stone',{si:p.stone});
 w.stoneP=w.PROPS.filter(p=>p.stone!==undefined).sort((a,b)=>a.stone-b.stone).map(p=>({x:p.x*16,y:p.y*16}));
 w.zoneLight=L(0xff6a1a,0,7,0,1,0,'zone');w.merchantLight=L(0xffb060,1.4,6,0,1.1,0,'merchant');WORLDS[ch]=w}
/* ustawienie planu w 3D; o: {podloze, woda:{kol,skala,y,deski,brzeg}, mur, palisada:'zweglona'|'sosna', spal, obrzeze kolor} */
function mapaBuduj(I,o){const P=W.plan,pd=Object.assign({domyslny:42,brzeg:[42],zakres:[0,0,MW,MH]},o.podloze);kitPodloze(pd);if(o.obrzeze)kitObrzeze(o.obrzeze);
 if(W.waters.length&&o.woda){kitNabrzeze(43,45,o.woda.naturalne||[42]);W.woda=waterHD(I.cc0_water,W.waters,o.woda.y===undefined?-.19:o.woda.y,o.woda.skala||5.8,o.woda.kol,true)}
 if(o.sciany)kitSciany(o.sciany);if(o.otchlan)kitOtchlan(o.otchlan,I);else if(P.mosty.length)kitMosty(P.mosty,kitMat('ciosy'),kitMat('mur',o.mur));if(o.lawa){kitNabrzeze(43,24,[]);lavaHD(I.cc0_lava,W.lavas,-.3,5)}if(P.filary.length)kitFilary(P.filary,o.filar||{});if(P.tory.length)kitTory(P.tory);for(const w of P.wrota)kitWrota(...w);
 for(const d of P.domy)kitDom(d);for(const r of P.ruiny)kitRuina(r);if(o.bryly)o.bryly(I);kitScal();
 for(const [k,x,z,q] of P.rek)if(!(q.prop&&q.prop.osobno))kitDodaj(k,x,z,q);kitRysuj();for(const [k,x,z,q] of P.rek)if(q.prop&&q.prop.osobno)q.wpis.obj={mesh:kitOsobno(k,x,z,q)};
 if(P.mur.length)kitMur(P.mur,o.mur);if(P.plot.length||P.bramy.length)kitPlot(P.plot,P.bramy,o.spal);if(P.palisada.length)kitPalisada(P.palisada,o.palisada||'sosna');
 for(const p of P.plomien){const n=p.n;if(p.stos){const s=p.stos;/* stos: ogien siedzi w drewnie, nie przed nim */for(const [a,y,b,w] of n>1?[[0,.78,.02,1.75],[-.5,.42,.16,1.15],[.52,.4,.14,1.2]]:[[.05,.7,.02,1.15],[-.4,.38,.14,.75]])addFlame(ROOT,p.x+a*s,y*s,p.z+b,w*s);}else{addFlame(ROOT,p.x,p.y===undefined?.3:p.y,p.z+.05,n>1?1.6:p.y===undefined?.95:.62);if(n>1){addFlame(ROOT,p.x-.34,.26,p.z+.14,1.1);addFlame(ROOT,p.x+.36,.26,p.z+.1,1.15)}}
  W.LSRC.push({col:0xff7a2a,base:n>1?2.1:1.05,dist:n>1?10:6,x:p.x,y:n>1?1.4:1.5,z:p.z+.3,kind:'fire',ph:p.x*1.3})}
 kitKociolki(P.kociolki);if(o.wiecej)o.wiecej(I)}
// ognisko mocy: obrazek kociolka ustawia preparePowerFires (część 11)
function kitKociolki(L){L.forEach(([x,z],i)=>{const m=new THREE.Mesh(geo32,new THREE.MeshBasicMaterial({visible:false}));m.position.set(x,0,z);m.scale.y=SQ;ROOT.add(m);W.propObjs.push({mesh:m,frames:[],fps:0,ph:0,kind:'shrine',si:i})});if(L.length)preparePowerFires(W)}
// ziemia za krawedzia mapy: ten sam obraz, ciemniejszy, wiec mapa nie konczy sie uskokiem
function kitObrzeze({img,u,kol,jas=1}){const t=kitTex(img,true),A=[[-40,-40,MW+40,0],[-40,MH,MW+40,MH+40],[-40,0,0,MH],[MW,0,MW+40,MH]],pos=[],uv=[],idx=[];
 for(const [x0,z0,x1,z1] of A){const b=pos.length/3;for(const [x,z] of [[x0,z0],[x1,z0],[x1,z1],[x0,z1]]){pos.push(x,-.004,z);uv.push(x/u,-z/u)}idx.push(b,b+3,b+2,b,b+2,b+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,phong({map:t,color:kol,shininess:3,specular:0x050505}));m.material.color.multiplyScalar(jas);m.name='obrzeze';ROOT.add(m)}
/* ---- 4. zgliszcza: kamienna podmurowka, resztki zrebu, osmalone slupy, zawalone krokwie i komin, ktory przetrwal ogien; o: {x,z,w,d,f} */
function kitRuina(o){const {x:X,z:Z,w,d}=o,cx=X+w/2,cz=Z+d/2,g=kitKawal(cx,cz),los=k=>kitLos(X*1.3+k,Z*2.1),mur=kitMat('mur',0xbcb4aa),ciosy=kitMat('ciosy'),zr=kitMat('bale_spalone',0xc8bcb0),bel=kitBelkaMat(true);let n=0;
 const add=(geo,m,x,y,z,rx,ry,rz)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.rotation.set(rx||0,ry||0,rz||0);q.castShadow=q.receiveShadow=true;g.add(q);return q},
  belka=(a,b,c,x,y,z,rx,ry,rz)=>{const s=new THREE.BoxGeometry(a,b,c),f=kitBelkaFaz(s)||s;kitBelkaUV(f);return add(f,bel,x,y,z,rx,ry,rz)};
 // podmurowka: nierowna korona, przerwa na wejscie
 const rzad=(x1,z1,x2,z2,h0,h1)=>{const L=Math.hypot(x2-x1,z2-z1),a=-Math.atan2(z2-z1,x2-x1);let t=0;while(t<L-.1){const l=Math.min(L-t,.7+los(++n)*.7),h=h0+(h1-h0)*los(++n),k=(t+l/2)/L;add(new THREE.BoxGeometry(l+.02,h,.46+los(++n)*.06),mur,x1+(x2-x1)*k,h/2,z1+(z2-z1)*k,0,a+(los(++n)-.5)*.04,0);t+=l}};
 const g0=X+Math.floor(w/2),x0=X+.3,x1=X+w-.3,z0=Z+.3,z1=Z+d-.3;rzad(x0,z0,x1,z0,.6,.95);rzad(x0,z0,x0,z1,.5,.85);rzad(x1,z0,x1,z1,.5,.85);rzad(x0,z1,g0-1.1,z1,.34,.6);rzad(g0+2.1,z1,x1,z1,.34,.6);
 // zrab: na polnocy najwyzej, belki urwane na roznych dlugosciach
 for(let i=0;i<5;i++){const y=.95+i*.27,l=(w-.4)*(1-i*.13-los(++n)*.16),s=o.f?1:-1;add(new THREE.BoxGeometry(l,.26,.27),zr,cx+s*(w-.4-l)/2,y,z0,0,0,(los(++n)-.5)*.02)}
 for(let i=0;i<3;i++)for(const [x,q] of [[x0,1],[x1,2]]){const l=(d-.6)*(.85-i*.22-los(++n)*.2);if(l>.6)add(new THREE.BoxGeometry(.27,.26,l),zr,x,.85+i*.27,z0+l/2,0,0,0)}
 // slupy i zawalona wiezba
 for(const [x,z,h] of [[x0,z0,2.7],[x1,z0,3],[x0,z1,1.2+los(31)],[x1,z1,1.5+los(32)],[cx+(o.f?-.6:.6),z0,2.2]])belka(.26,h,.26,x,h/2,z,(los(++n)-.5)*.08,0,(los(++n)-.5)*.1);
 const sk=o.f?-1:1;belka(.2,w*.62,.2,cx-sk*w*.1,1.15,cz-d*.12,.12,.2,sk*1.02);belka(.18,d*.7,.18,cx-sk*w*.3,.75,cz,1.12,.35*sk,0);belka(.17,w*.5,.17,cx+sk*w*.12,.32,cz+d*.16,.1,.5,1.42);
 for(let i=0;i<7;i++){const x=X+1+los(40+i)*(w-2),z=Z+1.2+los(50+i)*(d-2.4);belka(.13,.8+los(60+i)*.9,.12,x,.1+i*.012,z,Math.PI/2,los(70+i)*6.3,0)}
 // komin z kamienia
 const kx=X+Math.round(w*(o.f?.22:.74)),kz=Z+1.35;add(new THREE.BoxGeometry(1.5,1.25,1.05),mur,kx,.62,kz);add(new THREE.BoxGeometry(1.62,.16,1.16),ciosy,kx,1.3,kz);add(new THREE.BoxGeometry(.92,2.7+los(9)*.8,.78),mur,kx,2.6,kz);add(new THREE.BoxGeometry(.62,.6,.1),KIT_KOL('sadza',0x0c0a0a),kx,.42,kz+.52);
 // zarzewie: skrzyzowane, zweglone polana pod plomieniem i cienki dym
 if(o.ogien){const fx=X+w*(o.f?.68:.3),fz=Z+d*.5,k=o.ogien>1?1:.72;for(let i=0;i<7;i++){const a=i/7*6.283+los(80+i)*.5;belka(.16*k,1.35*k,.16*k,fx+Math.cos(a)*.36*k,.3*k,fz+Math.sin(a)*.3*k,Math.sin(a)*1.05,0,-Math.cos(a)*-1.05)}
  (W.kitDym||(W.kitDym=[])).push([fx,.9,fz-.1,o.ogien>1?1.1:.8])}}
// ---- 5. palisada: zaostrzone pale z malowana kora i dwie opaski z liny
const KIT_PAL={sosna:'assets/tekstury/52940e7b31983f88b71cc4e8cceb31517794846884911d930a63cc5d9c75805d.webp',zweglona:'assets/tekstury/41f4d8365973f56852d00b78a5b8c706d442f083c1c34646d005dd0ec5f2b598.webp',czubek:'assets/tekstury/2a21721ccb516e8e7f436c3d001e65ccda0cccc064088d452b48424b119ef34c.webp',lina:'assets/tekstury/6a9b9bf487985831ba938ce9455757f0fd1d79ca5a695b1c25d899ce02453e38.webp'};
function kitPalMat(k,kol){return kitM('pal|'+k,()=>{const t=kitTex(KIT_PAL[k],true);if(k==='sosna'||k==='zweglona')t.repeat.set(1,2.4);else if(k==='lina')t.repeat.set(2,1);return cutaway(phong({map:t,color:kol,emissive:k==='zweglona'?0x120e0a:0x060504,shininess:4,specular:0x0a0806,alphaTest:k==='lina'?.4:0}))})}
function kitPalisada(list,skin){const S0=[],T=[],B=[],m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s3=new THREE.Vector3();let n=0;const los=()=>kitLos(++n,17),mk=(A0,x,y,z,sx,sy,sz,rx,rz)=>{q.setFromEuler(e.set(rx||0,0,rz||0));A0.push(m.compose(v.set(x,y,z),q,s3.set(sx,sy,sz)).clone())};
 for(const [x1,z1,x2,z2] of list){const L=Math.hypot(x2-x1,z2-z1),N=Math.max(2,Math.round(L*3.1));let br=0;for(let i=0;i<=N;i++){const x=x1+(x2-x1)*i/N+(los()-.5)*.05,z=z1+(z2-z1)*i/N+(los()-.5)*.05;if(br>0)br--;else if(skin==='zweglona'&&los()<.035)br=3+Math.floor(los()*3);
  if(br){const h=.4+los()*.9;mk(S0,x,0,z,1,h,1,(los()-.5)*.5,(los()-.5)*.5);continue}
  const h=2.2+los()*.5,rx=(los()-.5)*.06,rz=(los()-.5)*.06;mk(S0,x,0,z,1,h,1,rx,rz);mk(T,x-Math.sin(rz)*h,h-.02,z+Math.sin(rx)*h,1,1,1,rx,rz);for(const y of [.62,1.6])mk(B,x-Math.sin(rz)*y,y+los()*.05,z+Math.sin(rx)*y,1,1,1,rx,rz)}}
 const pal=new THREE.CylinderGeometry(.14,.16,1,8);pal.translate(0,.5,0);const cz=new THREE.ConeGeometry(.155,.42,8);cz.translate(0,.21,0);const inst=(geo,mat,A0)=>{if(!A0.length)return;const im=new THREE.InstancedMesh(geo,mat,A0.length);A0.forEach((a,i)=>im.setMatrixAt(i,a));im.castShadow=im.receiveShadow=true;im.frustumCulled=false;im.name='zestaw-palisada';ROOT.add(im)};
 inst(pal,kitPalMat(skin,skin==='zweglona'?0xffffff:0xe6dcd2),S0);inst(cz,kitPalMat('czubek',skin==='zweglona'?0xa89a8e:0xc8bcb0),T);inst(new THREE.CylinderGeometry(.17,.17,.14,8,1,true),kitPalMat('lina',0xe8dccc),B)}

// ---- 6. wnetrza: sciany komnat, skala wokol nich, filary, przepasc, mosty, tory, wrota
function kitOsobno(k,x,z,o){const n=ROOT.children.length;kitDodaj(k,x,z,o);kitRysuj();const g=new THREE.Group();for(const c of ROOT.children.slice(n))g.add(c);ROOT.add(g);return g}
// material z obrazu rozdzialu (bez mapy wypuklosci), wspolrzedne swiata
const kitMatI=(k,u,kol,o)=>kitM('mi|'+k+'|'+u+'|'+kol+'|'+(o?JSON.stringify(o):''),()=>{const m=phong(Object.assign({color:kol,shininess:6,specular:0x0a0a0c},o||{}));return worldSurf(cutaway(m),IMGS[k],u,'a')});
// statek (obraz z boku) i lodz widziana z gory; o.y0 zapamietane, kolysanie w kitZycieTick
function kitStatek(I,x,z,w,f){const st=I.kt_statek;if(!st)return null;const h=w*st.height/st.width,t=kitTex(st),g=new THREE.PlaneGeometry(w,h).translate(0,h/2,0),n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,.8,.6);
 const m=new THREE.Mesh(g,phong({map:t,alphaTest:.35,color:0xd8d6d2,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.09,side:THREE.DoubleSide}));m.scale.set(f?-1:1,SQ,1);m.position.set(x,-.75,z);m.name='statek';ROOT.add(m);(W.kitFale||(W.kitFale=[])).push({m,y:-.75,k:.035,a:.012});return{m,h:h*SQ}}
function kitLodka(I,x,z,w=3.6,ry=0){const l=I.kt_lodka;if(!l)return;const d=w*l.height/l.width/.564,t=kitTex(l),g=new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),m=new THREE.Mesh(g,phong({map:t,alphaTest:.35,color:0xa8a29c,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.07}));m.position.set(x,-.02,z);m.rotation.y=ry;m.renderOrder=3;ROOT.add(m);
 const s=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,color:0,transparent:true,opacity:.35,depthWrite:false}));s.position.set(x+.12,-.05,z+.22);s.rotation.y=ry;s.renderOrder=2;ROOT.add(s);(W.kitFale||(W.kitFale=[])).push({m,y:-.02,k:.03,a:.03})}
// skalna bryla: cztery ksztalty, powyginane dwudziestosciany
const KIT_BRYLY=[];function kitBryla(i){if(KIT_BRYLY[i])return KIT_BRYLY[i];const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j),k=.8+kitLos(Math.round(x*20)+i*31,Math.round(y*20)*3+Math.round(z*20)*7)*.36;p.setXYZ(j,x*k,y*k,z*k)}g.computeVertexNormals();return KIT_BRYLY[i]=g}
/* Sciany z siatki. Pole sciany przy podlodze = mur z gzymsem, dalej skala, ktora ciemnieje. Wysokosc liczy sie od polnocy: sciana, za ktora (na polnoc) jest podloga, zostaje niska, wiec z kamery nic sie za nia nie chowa.
   o: {kafle:[21], wysoko, nisko, skala:{k obraz,u,kol}, zasieg, styl:(x,z)=>{m mur, c gzyms (brak = surowa skala), pas kolor listwy, pil co ile pol pilaster}} (x,z = pole podlogi przy scianie) */
function kitSciany(o){const M=W.map,SC=new Set(o.kafle||[21]),wys=o.wysoko||3.3,nis=o.nisko||.9,ZA=o.zasieg||8,sc=(x,z)=>x<0||z<0||x>=MW||z>=MH||SC.has(M[z*MW+x]),N=MW*MH,od=new Uint8Array(N).fill(250),Q=[];
 for(let z=0;z<MH;z++)for(let x=0;x<MW;x++)if(!sc(x,z)){od[z*MW+x]=0;Q.push([x,z])}
 for(let i=0;i<Q.length;i++){const [x,z]=Q[i],d=od[z*MW+x]+1;if(d>ZA)continue;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Z=z+b;if(X<0||Z<0||X>=MW||Z>=MH||od[Z*MW+X]<=d)continue;od[Z*MW+X]=d;Q.push([X,Z])}}
 const H0=new Float32Array(N);for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){let n=0;while(n<4&&sc(x,z-n-1))n++;H0[z*MW+x]=sc(x,z)?Math.min(wys,nis+n*1.15):0}
 for(let r=0;r<2;r++)for(let z=0;z<MH;z++){for(let x=1;x<MW;x++)if(H0[z*MW+x]&&H0[z*MW+x-1])H0[z*MW+x]=Math.min(H0[z*MW+x],H0[z*MW+x-1]+1.2);for(let x=MW-2;x>=0;x--)if(H0[z*MW+x]&&H0[z*MW+x+1])H0[z*MW+x]=Math.min(H0[z*MW+x],H0[z*MW+x+1]+1.2)}
 const H=(x,z)=>H0[Math.max(0,Math.min(MH-1,z))*MW+Math.max(0,Math.min(MW-1,x))];W.scianaH=H;const glaz1=new Uint8Array(N);
 const put=(g,geo,m,x,y,z)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;g.add(q);return q};
 for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){if(od[z*MW+x]!==1)continue;let f=null;for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!sc(x+a,z+b)){f=[x+a,z+b];break}if(!f)continue;
  const s=o.styl(f[0],f[1]),h=H(x,z)*(s.c?1:.86+kitLos(x,z*1.7)*.35),g=kitKawal(x,z),pd=!sc(x,z+1);
  if(!s.c){glaz1[z*MW+x]=1;const L1=k=>kitLos(x*3+k,z*1.3),q=put(g,kitBryla((L1(1)*4)|0).clone(),s.m,x+.5+(L1(2)-.5)*.3,h*.4,z+.45+(L1(3)-.5)*.3);q.scale.set(.86+L1(4)*.3,h*.64+.12,.84+L1(5)*.3);q.rotation.y=L1(6)*6.3;if(L1(7)<.45){const e=put(g,kitBryla((L1(8)*4)|0).clone(),s.m,x+.2+L1(9)*.6,.1,z+(pd?1.05:.4)+L1(10)*.25);e.scale.setScalar(.2+L1(11)*.26);e.rotation.y=L1(12)*6}continue}
  put(g,new THREE.BoxGeometry(1,h+.6,1),s.m,x+.5,h/2-.3,z+.5);
  put(g,new THREE.BoxGeometry(1.001,.2,1.16),s.c,x+.5,h+.1,z+.5);if(pd){put(g,new THREE.BoxGeometry(1.001,.36,.2),s.c,x+.5,.18,z+1.06);if(s.pas&&h>2.6)put(g,new THREE.BoxGeometry(1.001,.12,.1),s.pas,x+.5,h-.62,z+1.03)}if(s.blanki&&(x+z)%2===0)put(g,new THREE.BoxGeometry(.98,.6,.7),s.m,x+.5,h+.48,z+.5);
   if(pd&&s.pil&&h>2.6&&x%s.pil===0){put(g,new THREE.BoxGeometry(.74,h+.42,.4),s.m,x+.5,(h+.42)/2,z+1.12);put(g,new THREE.BoxGeometry(.96,.3,.62),s.c,x+.5,h+.4,z+1.14);put(g,new THREE.BoxGeometry(.98,.5,.6),s.c,x+.5,.25,z+1.14);if(s.pas)put(g,new THREE.BoxGeometry(.8,.12,.46),s.pas,x+.5,h-.62,z+1.12)}}
 // skala
 const S1=o.skala,pos=[],col=[],idx=[],hv=(x,z)=>{let s=0;for(const [a,b] of [[0,0],[-1,0],[0,-1],[-1,-1]])s+=H(x+a,z+b);return S1.gladka?s/4+.06:s/4*(.92+kitSzum(x*.6,z*.6)*.5)+.02};/* gladka: kamienny dach murow zamiast skaly */
 for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){const d=od[z*MW+x];if(d<1||d===1&&!glaz1[z*MW+x]||d>ZA)continue;const b=pos.length/3,c0=(X,Z)=>{let m=0;for(const [a,e] of [[0,0],[-1,0],[0,-1],[-1,-1]]){const i=Math.max(0,Math.min(MH-1,Z+e))*MW+Math.max(0,Math.min(MW-1,X+a));m+=Math.min(ZA,od[i])}return Math.max(0,1-(m/4-1)/(ZA-1.5))**(S1.gladka?.8:1.25)};
  for(const [a,e] of [[0,0],[1,0],[0,1],[1,1]]){pos.push(x+a,hv(x+a,z+e),z+e);const k=c0(x+a,z+e);col.push(k,k,k)}idx.push(b,b+2,b+1,b+1,b+2,b+3)}
 if(idx.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,kitMatI(S1.k,S1.u,S1.kol,{vertexColors:true}));m.receiveShadow=true;m.frustumCulled=false;m.name='skala';ROOT.add(m)}}
// filary: kwadratowa baza, osmiokatny trzon, glowica; o.zlamany = kikut
function kitFilary(L,d){for(const [x,z,o] of L){const g=kitKawal(x,z),q=Object.assign({h:3.9,r:.4},d,o),c=q.c||kitMat('ciosy'),m=q.m||kitMat('mur'),h=o.zlamany?1.1+kitLos(x,z)*.8:q.h,put=(geo,mt,y,ry)=>{const e=new THREE.Mesh(geo,mt);e.position.set(x,y,z);if(ry)e.rotation.y=ry;e.castShadow=e.receiveShadow=true;g.add(e)},r=q.r;
  put(new THREE.BoxGeometry(r*2.9,.34,r*2.9),c,.17);put(new THREE.BoxGeometry(r*2.45,.24,r*2.45),c,.44);put(new THREE.CylinderGeometry(r*.94,r,h,8),m,.5+h/2,Math.PI/8);if(q.pas)for(const y of o.zlamany?[.72]:[.72,h*.5+.5,h+.28])put(new THREE.CylinderGeometry(r*1.06,r*1.06,.14,8),q.pas,y,Math.PI/8);
  if(!o.zlamany){put(new THREE.CylinderGeometry(r*1.35,r*.96,.34,8),c,h+.62,Math.PI/8);put(new THREE.BoxGeometry(r*2.8,.26,r*2.8),c,h+.9)}}}
/* przepasc: pionowe urwisko pod kazda krawedzia podlogi, kamienna krawedz i lawa na dnie; mosty maja boki, luki i porecze */
function kitOtchlan(o,I){const M=W.map,P=W.plan,G=o.gleboko||7,nad=(x,z)=>P.mosty.some(m=>x>=m[0]&&x<m[2]&&z>=m[1]&&z<m[3]),pu=(x,z)=>{if(x<0||z<0||x>=MW||z>=MH)return true;const t=M[z*MW+x];return t===23||nad(x,z)},pos=[],uv=[],col=[],idx=[],dno=[],R=[1,.62,.3,.16],lawa=o.lawa!==false;
 const pas=(x0,z0,x1,z1,ux0,ux1)=>{for(let j=0;j<3;j++){const b=pos.length/3,y0=-G*j/3,y1=-G*(j+1)/3;for(const [X,Z,y,u,k] of [[x0,z0,y0,ux0,R[j]],[x1,z1,y0,ux1,R[j]],[x0,z0,y1,ux0,R[j+1]],[x1,z1,y1,ux1,R[j+1]]]){pos.push(X,y,Z);uv.push(u/5,y/5);const zar=lawa?Math.max(0,(-y/G-.55))*1.1:0;col.push(k+zar,k+zar*.36,k+zar*.16)}idx.push(b,b+2,b+1,b+1,b+2,b+3)}};
 for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){if(!pu(x,z))continue;dno.push([x,z]);if(!pu(x,z-1))pas(x,z,x+1,z,x,x+1);if(!pu(x-1,z))pas(x,z+1,x,z,z+1,z);if(!pu(x+1,z))pas(x+1,z,x+1,z+1,z,z+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,phong({map:kitTex(I[o.k],true),color:o.kol,vertexColors:true,side:THREE.DoubleSide,shininess:4,emissive:lawa?0x1c0803:0x05060a}));m.frustumCulled=false;m.name='urwisko';ROOT.add(m);if(lawa)lavaHD(I.cc0_lava,dno,-G,6,{keep:true,h:[0,0,0],spd:.6});
 // krawedz
 const K=[];for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){if(pu(x,z)||[21].includes(M[z*MW+x]))continue;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(pu(x+a,z+b)&&!nad(x+a,z+b))K.push([x+.5+a*.4,z+.5+b*.4,a])}
 const c=o.c||kitMat('ciosy');kitMosty(P.mosty,c,o.m||kitMat('mur'));if(K.length)instanced(new THREE.BoxGeometry(1.01,.3,.36),c,K,([x,z,a])=>{M4.makeRotationY(a?Math.PI/2:0);M4.setPosition(x,.06,z);return M4})}
function kitMosty(L,c,mur){const put=(q,geo,mt,x,y,z,rx,rz)=>{const e=new THREE.Mesh(geo,mt);e.position.set(x,y,z);e.rotation.set(rx||0,0,rz||0);e.castShadow=e.receiveShadow=true;q.add(e)};
 for(const [x0,z0,x1,z1,t,wzdluz] of L){const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0,q=kitKawal(cx,cz);if(t===43){const dab=kitMat('dab_ciemny',0xa89684);
    /* kladka polnoc-poludnie: porecze po bokach, wejscia otwarte */if(wzdluz){for(const x of [x0-.12,x1+.12]){put(q,new THREE.BoxGeometry(.3,.36,d+.4),dab,x,-.14,cz);put(q,new THREE.BoxGeometry(.13,.12,d+.3),dab,x,.86,cz);put(q,new THREE.BoxGeometry(.1,.1,d+.2),dab,x,.48,cz);for(let i=0,n=Math.max(2,Math.round(d/1.8));i<=n;i++)put(q,new THREE.BoxGeometry(.2,1.08+kitLos(i,x)*.12,.2),dab,x,.42,z0+.1+(d-.2)*i/n)}continue}
    for(const z of [z0+.2,z1-.2]){put(q,new THREE.BoxGeometry(w+.8,.36,.3),dab,cx,-.2,z);put(q,new THREE.BoxGeometry(w+.6,.12,.12),dab,cx,.86,z);for(let x=x0;x<=x1;x+=w/4)put(q,new THREE.BoxGeometry(.2,1.05,.2),dab,x,.42,z)}continue}
  put(q,new THREE.BoxGeometry(w+.4,.5,d),mur,cx,-.27,cz);// luk: lamana podpora z klincow
  for(const z of [z0+.5,cz,z1-.5])for(let i=0;i<7;i++){const a=(i+.5)/7*Math.PI,r=w/2+.2;put(q,new THREE.BoxGeometry(w*.25,.5,.9),c,cx+Math.cos(a)*r*.94,-2.4+Math.sin(a)*1.75,z,0,Math.atan2(Math.cos(a)*1.75,-Math.sin(a)*r*.94)+Math.PI)}
  for(const z of [z0+.2,z1-.2]){put(q,new THREE.BoxGeometry(w,.56,.34),mur,cx,.27,z);put(q,new THREE.BoxGeometry(w+.1,.14,.5),c,cx,.6,z);for(const x of [x0,cx,x1]){put(q,new THREE.BoxGeometry(.62,.95,.62),mur,x,.47,z);put(q,new THREE.BoxGeometry(.78,.18,.78),c,x,1.02,z)}}}}
// tory kopalni: podklady i dwie szyny; odcinek [x1,z1,x2,z2]
function kitTory(L){const P=[],S1=[],zel=KIT_KOL('szyna',0x4a4540,{specular:0x3a342c,shininess:20}),dab=kitMat('dab_ciemny',0x8c7a6a);for(const [x1,z1,x2,z2] of L){const l=Math.hypot(x2-x1,z2-z1),a=-Math.atan2(z2-z1,x2-x1),n=Math.round(l/.62);for(let i=0;i<=n;i++)P.push([x1+(x2-x1)*i/n,z1+(z2-z1)*i/n,a+(kitLos(i,l)-.5)*.1]);for(const s of [-.42,.42])S1.push([(x1+x2)/2+Math.sin(a)*s,(z1+z2)/2+Math.cos(a)*s,a,l])}
 instanced(new THREE.BoxGeometry(.2,.08,1.35),dab,P,([x,z,a])=>{M4.makeRotationY(a);M4.setPosition(x,.035,z);return M4});for(const [x,z,a,l] of S1){const m=new THREE.Mesh(new THREE.BoxGeometry(l,.1,.08),zel);m.position.set(x,.1,z);m.rotation.y=a;m.receiveShadow=true;kitKawal(x,z).add(m)}}
// wrota konca rozdzialu w scianie polnocnej: kamienny portal, dwa skrzydla otwieraja sie w scenie wyjscia (S.opening)
function kitWrota(x,z){const g=new THREE.Group(),c=kitMat('ciosy'),m=kitMat('granit'),dab=kitMat('dab_ciemny'),zel=KIT_KOL('zelazo',0x34302c,{specular:0x333333,shininess:30}),put=(r,geo,mt,X,y,Z,rz)=>{const e=new THREE.Mesh(geo,mt);e.position.set(X,y,Z);if(rz)e.rotation.z=rz;e.castShadow=e.receiveShadow=true;r.add(e);return e};
 for(const s of [-1,1]){put(g,new THREE.BoxGeometry(1,4.3,.9),m,s*2.5,2.15,.2);put(g,new THREE.BoxGeometry(1.3,.6,1.2),c,s*2.5,.3,.25);put(g,new THREE.BoxGeometry(1.24,.34,1.12),c,s*2.5,4.4,.2)}
 put(g,new THREE.BoxGeometry(5.6,.8,.9),m,0,4.5,.15);put(g,new THREE.BoxGeometry(6.2,.24,1.2),c,0,5,.2);put(g,new THREE.BoxGeometry(1,1,.3),c,0,4.6,.62,Math.PI/4);
 const sw=new THREE.Mesh(new THREE.PlaneGeometry(4,4.1),new THREE.MeshBasicMaterial({color:0xd8e4ff,fog:false}));sw.position.set(0,2.05,.02);g.add(sw);
 for(const s of [-1,1]){const sk=new THREE.Group();sk.position.set(s*2,0,.3);for(let i=0;i<4;i++)put(sk,new THREE.BoxGeometry(.49,4.1,.16),dab,-s*(.25+i*.5),2.05,0);for(const y of [.7,2.05,3.4])put(sk,new THREE.BoxGeometry(2,.2,.24),zel,-s,y,0);const p=new THREE.Mesh(new THREE.TorusGeometry(.2,.045,6,14),zel);p.position.set(-s*1.72,1.9,.16);sk.add(p);g.add(sk);(W.kitWrota||(W.kitWrota=[])).push({m:sk,s})}
 g.position.set(x,0,z);ROOT.add(g);W.LSRC.push({col:0xd8e4ff,base:0,dist:14,x,y:2.2,z:z+1.4,kind:'gate',ph:0})}
