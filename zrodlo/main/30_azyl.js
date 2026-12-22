// ===== AZYL (925): schronienie bohaterow, zbudowane od zera z zestawu swiata (05a)
/* Miejsce, ktorego noc nie znalazla: zatoka, nabrzeze z pomostem, kaplica na osi rynku, gospoda, kantor, chata i kuznia, ognisko bohaterow, brama na trakt.
   Pole = 125 cm, polnoc u gory mapy, kamera patrzy z poludnia: wysokie rzeczy stoja na polnocy i po bokach, na poludniu tylko niskie.
   Kafle: 40 bruk, 41 sciezka, 42 trawa, 43 deski, 45 woda, 48 budynek, 31 kolizja rekwizytu. */
const AZYL_PLAN={
 srodek:[51.5,52.6],/* ognisko */
 domy:[
  {typ:'chata',x:29,z:43,w:6,d:5,herb:true,s:{dach:'gont',r:.95}},
  {typ:'kamienica',x:37,z:39,w:6,d:6,szyld:'kufel',wykusz:true,s:{tynk:'tynk',tc:0xeadcc4,dach:'dachowka',komin:1}},
  {typ:'kaplica',x:48,z:36,w:7,d:9,s:{podm:'mur',dach:'lupek',h:.9,r:.95}},
  {typ:'kantor',x:62,z:39,w:7,d:6,s:{tynk:'tynk_stary',tc:0xdcd6c6,dach:'lupek',komin:1,h:.95}},
  {typ:'szopa',x:72,z:43,w:6,d:5,szyld:'mlot',s:{sciana:'deski',dach:'gont_ciemny',r:1.1}}],
 // rekwizyty: [klucz, x, z, {s skala, f odbicie, kol pola kolizji wzgledem kafla, sw swiatlo}]
 rekwizyty:[
  ['studnia',60.6,50.6,{kol:[[-1,0],[0,0],[-1,-1],[0,-1]]}],
  ...[[41.2,56.6,1],[62.6,56.6],[54.9,34.2],[40.6,34.2,1],[67.4,34.2],[48.6,65.2,1],[54.4,65.2],[35.6,50.2,1],[70.4,50.2]].map(([x,z,f])=>['latarnia',x,z,{f:!!f,kol:[[0,0]],sw:[0xffb866,.95,5.6,1.34*SQ],sx:f?-.55:.55}]),
  // ognisko: lawki i pniaki wokol, drewno na zapas
  ['lawka_prosta',47.5,50.3,{kol:[[-1,0],[0,0]]}],['lawka_prosta',55.6,50.3,{f:1,kol:[[-1,0],[0,0]]}],['kosz_polan',58.4,51.4,{kol:[[0,0]]}],
  // gospoda, kantor, kaplica
  ['donica_drewniana',38.7,46.9,{}],['stol',35.4,46.9,{kol:[[-1,0],[0,0]]}],['zydel',36.8,47.4,{}],['zydel',34.1,47.3,{f:1}],['donica_beczulka',43.1,46.8,{kol:[[0,0]]}],
  ['donica_kamienna',49.0,46.2,{kol:[[0,0]]}],['donica_kamienna',54.0,46.2,{f:1,kol:[[0,0]]}],['kosz_ogniowy',47.1,46.6,{kol:[[0,0]],ogien:1}],['kosz_ogniowy',55.9,46.6,{f:1,kol:[[0,0]],ogien:1}],
  ['lawka_oparcie',70.9,46.4,{f:1,kol:[[-1,0],[0,0]]}],
  // nabrzeze i pomost
  ['skrzynia',41.9,35.4,{kol:[[0,0]]}],['wiata',63.6,35.6,{f:1,kol:[[-2,0],[1,0]]}],
  // kuznia i plac cwiczen
  ['pniak_siekiera',71.4,50.4,{kol:[[0,0]]}],['stojak',72.4,52.8,{kol:[[0,0]]}],['stojak',77.4,52.8,{f:1,kol:[[0,0]]}],
  // brama i trakt
  ['drogowskaz',47.4,69.9,{}],['kapliczka',56.2,69.8,{f:1}],['glazy',43.8,69.6,{kol:[[0,0]]}],
  // boki
  ['drewno',28.2,49.4,{kol:[[0,0]]}],['ul',26.3,52.4,{kol:[[0,0]]}],['ul',27.8,53.3,{f:1,kol:[[0,0]]}],['ul',25.4,54.1,{kol:[[0,0]]}],['glaz',74.2,62.2,{f:1,kol:[[0,0]]}],['glazy',26.8,36.2,{kol:[[0,0]]}],['glazy',81.4,37.2,{f:1,kol:[[0,0]]}]],
 mur:[[24,67.6,48.6,67.6],[54.4,67.6,82,67.6]],brama:[51.5,67.6,5],/* pasieka z wrzosem i plac cwiczen */plot:[[24.2,50.8,30.4,50.8],[24.2,50.8,24.2,56.6],[24.2,56.6,30.4,56.6],[30.4,50.8,30.4,52.2],[30.4,55.2,30.4,56.6],[70,54.2,80,54.2],[70,49.5,70,54.2],[80,49.5,80,54.2]],plotBrama:[]};
const azylBrzeg=x=>{const d=Math.abs(x-52.5),k=kitGlad(17,33,d);return 31-15*k+(d>14.5?(kitSzum(x*.42,3.1)-.5)*2.4*Math.min(1,(d-14.5)/3):0)};
function genAzyl(){const map=new Uint8Array(MW*MH).fill(42),under=new Uint8Array(MW*MH),PROPS=[],P=AZYL_PLAN,set=(x,z,t)=>{if(x>=0&&z>=0&&x<MW&&z<MH)map[z*MW+x]=t},get=(x,z)=>map[z*MW+x];
 const rect=(x0,z0,x1,z1,t)=>{for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++)set(x,z,t)},[ox,oz]=P.srodek;
 // woda i brzeg
 for(let x=0;x<MW;x++){const b=azylBrzeg(x+.5);for(let z=0;z<MH;z++)if(z+.5<b)set(x,z,45)}
 // rynek: bruk wokol ogniska z nierownym brzegiem, uliczki na nabrzeze, sciezki do chaty, kuzni i bramy
 for(let z=44;z<62;z++)for(let x=34;x<72;x++){const dx=(x+.5-ox)/14.2,dz=(z+.5-oz)/7.2,r=Math.hypot(dx,dz)+(kitSzum(x*.45,z*.45)-.5)*.3;if(r<1)set(x,z,40)}
 rect(36,45,70,48,40);rect(44,36,47,46,40);rect(56,36,61,46,40);rect(38,32,69,37,40);
 rect(28,48,38,51,41);rect(66,48,79,51,41);rect(50,58,53,76,41);for(let z=58;z<76;z++)if(kitSzum(z*.6,9)>.45)set(49,z,41);else set(53,z,41);rect(71,51,79,54,41);
 // pomost
 rect(56,18,60,32,43);rect(53,16,63,20,43);
 const kol=(x,z)=>{if(x<0||z<0||x>=MW||z>=MH)return;const i=z*MW+x;if(map[i]===31||map[i]===48)return;under[i]=map[i];map[i]=31};
 for(const d of P.domy){for(let z=d.z;z<d.z+d.d;z++)for(let x=d.x;x<d.x+d.w;x++){const i=z*MW+x;under[i]=map[i];map[i]=48}
  if(d.typ==='chata')for(let x=d.x;x<d.x+d.w;x++)kol(x,d.z+d.d);if(d.typ==='kaplica')for(const z of [d.z,d.z+Math.floor(d.d/2),d.z+d.d-1]){kol(d.x-1,z);kol(d.x+d.w,z)}
  if(d.szyld)kol(Math.floor(d.x+d.w+.5),Math.floor(d.z+d.d+(d.typ==='kamienica'?.75:.35)))}
 for(const [k,x,z,o] of P.rekwizyty)for(const [a,b] of o.kol||[])kol(Math.floor(x)+a,Math.floor(z-.05)+b);
 for(let a=-1;a<=1;a++)for(let b=-1;b<=0;b++)kol(Math.floor(ox)+a,Math.floor(oz)+b);
 const odc=L=>{for(const [x1,z1,x2,z2] of L){const n=Math.ceil(Math.hypot(x2-x1,z2-z1)*2);for(let i=0;i<=n;i++)kol(Math.floor(x1+(x2-x1)*i/n),Math.floor(z1+(z2-z1)*i/n))}};odc(P.mur);odc(P.plot);
 // granica: dokola las, za brama trakt zamkniety
 const las=[];for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){const i=z*MW+x;if(map[i]===45||map[i]===43)continue;const poza=x<24||x>=83||z>=70||(z<41&&(x<27||x>=80));if(poza)kol(x,z)}
 // drzewa: rzadsza siatka z przesunieciem; w glebi gesciej, przy scianach domow nigdy
 const R=rng(925007),drz=[];for(let gz=8;gz<MH-1;gz+=2.35)for(let gx=9;gx<MW-6;gx+=2.6){const x=gx+(R()-.5)*1.9,z=gz+(R()-.5)*1.7,r=R(),q=R();const b=azylBrzeg(x);if(z<b+1.1)continue;
  const bok=x<25.5||x>82.5,pol=z>72.6,gora=z<41.5&&(x<27.5||x>80.5);if(!(bok||pol||gora))continue;if(pol&&Math.abs(x-51.5)<3.4+(z-72)*.12)continue;if(!pol&&x>23.4&&x<84.6&&z>42&&r<.45)continue;
  drz.push([q<.78?'swierk':q<.9?'jarzab':'glog',x,z,.86+R()*.34,R()<.5])}
 // drzewa wewnatrz: kilka brzoz przy domach
 for(const [k,x,z,s,f] of [['jarzab',26.8,46.6,.95,0],['jarzab',80.8,46.2,1,1],['swierk',33.9,40.4,1,0],['swierk',36.0,38.6,.9,1],['swierk',70.3,40.2,.95,0],['jarzab',71.6,38.4,.9,1],['jarzab',30.4,60.2,1,0],['jarzab',77.4,60.6,1.05,1],['swierk',26.2,62.4,1,1]]){drz.push([k,x,z,s,!!f]);kol(Math.floor(x),Math.floor(z-.1))}
 // ziele: kepy przy murach, na skraju bruku i pod drzewami
 const zi=[];for(let z=36;z<73;z+=1)for(let x=22;x<86;x+=1){const r=R(),r2=R(),r3=R(),f=R()<.5;if(get(x,z)!==42)continue;const n=kitFbm(x*.8,z*.8,4),brz=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>[40,41,48].includes(get(x+a,z+b))),p=(brz?.3:.1)+(n>.56?.2:0);if(r>p)continue;
  zi.push([r3<.38?'kepa':r3<.68?'wrzos':'paproc',x+.2+r2*.6,z+.3+r*2,.75+R()*.35,f])}
 for(let x=22;x<84;x+=1.7){const b=azylBrzeg(x);if(Math.abs(x-52.5)>16.5&&R()<.7)zi.push(['trzcina',x+R(),b+.25+R()*.5,.8+R()*.3,R()<.5])}
 for(let z=51.9;z<56.3;z+=.95)for(let x=25;x<30;x+=.9)if(!P.rekwizyty.some(r=>r[0]==='ul'&&Math.hypot(r[1]-x,r[2]-z)<.9)&&R()<.8)zi.push(['wrzos',x+(R()-.5)*.3,z+(R()-.5)*.2,.6+R()*.2,R()<.5]);
 return{map,under,PROPS,clearways:new Set(),roofs:[],start:{x:51.5*TS,y:57*TS},shrines:[],region:()=>'azyl',idle:[],drz,zi,
  npcs:[{id:'chojrak',art:'chojrak',name:EN?'Chojrak, Lapsed Paladin':'Chojrak, paladyn bez Zakonu',x:58.9*TS,y:23.4*TS,lines:[]},
   {id:'marga',art:'marga',name:EN?'Marga':'Marga',x:44.4*TS,y:47.9*TS,lines:[]},
   {id:'wolch',art:'wolch',name:EN?'Wolch the Priest':'Wołch, żerca',x:53.9*TS,y:47.4*TS,lines:[]}]}}
// swiatlo: pozny zmierzch, cieple okna, zloto na dachach, chlodna woda
ATM[AZYL]={amb:0xb2b4c4,ai:1.28,hs:0xc0cfe0,hg:0x80684e,hi:.86,fog:0x4a5a68,fd:.0068,clear:0x30424e,mi:.5,mc:0xffd9ae,cold:0xdfe8f4,warm:0xffe6c4};
DEPTH_CH[AZYL]=[.95,.95,1.35,1.25,1,1.1,0x232c28];GRADE[AZYL]=[[.97,.99,1.05],[1.07,1.01,.92],1.06,1.05];ART_LIGHT[AZYL]=[0xffe6c8,.9,9];
function buildAzyl(I){const P=AZYL_PLAN,[ox,oz]=P.srodek;zyBohaterowie(W);
 kitPodloze({domyslny:42,brzeg:[42],zakres:[8,4,97,88],
  typy:{40:{img:I.kt_bruk,u:3.4,kol:0xb4aca0},41:{img:I.kt_sciezka,u:4.2,kol:0xb0a08c},42:{img:I.kt_trawa,u:4.4,kol:0x9aa088},43:{img:I.kt_deski,u:2.7,kol:0xb0a294,twarda:1,obrot:0},dno:{img:I.kt_ziemia,u:4,kol:0xb8b09a}},
  nakladki:[{kafle:[42],img:I.kt_igliwie,u:3.8,kol:0x94907c,zasieg:1,tylkoWewn:1,plamy:n=>kitGlad(.5,.7,n)*.8},{kafle:[41],img:I.kt_sciezka,u:4.2,kol:0xb0a08c,zasieg:.9,na:[40]},{kafle:[42],img:I.kt_trawa,u:4.4,kol:0x9aa088,zasieg:1.05}]});
 kitNabrzeze();W.water=waterHD(I.cc0_water,W.waters,-.19,5.8,0x7c9a9c,true);
 for(const d of P.domy)kitDom(d);kitScal();
 for(const [k,x,z,o] of P.rekwizyty){kitDodaj(k,x,z,o);if(o.ogien){const h=KIT[k][0]*1.77;addFlame(ROOT,x,h*SQ*.78,z+.05,.6);W.LSRC.push({col:0xff7a2a,base:1.05,dist:6,x,y:1.5,z:z+.3,kind:'fire',ph:x*1.3})}}
 for(const [k,x,z,s,f] of [...W.drz,...W.zi])kitDodaj(k,x,z,{s,f});kitRysuj();
 kitMur(P.mur);kitPlot(P.plot,[P.brama]);
 azylOgnisko(ox,oz);azylLodzie(I)}
// duze ognisko: krag kamieni, ulozone polana, trzy plomienie
function azylOgnisko(x,z){const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),geo=new THREE.DodecahedronGeometry(.24,0),im=new THREE.InstancedMesh(geo,kitMat('mur',0xb0a89c),13),c=new THREE.Color();
 for(let i=0;i<13;i++){const a=i/13*Math.PI*2+kitLos(i,3)*.12;m.compose(new THREE.Vector3(x+Math.cos(a)*1.12,.1,z+Math.sin(a)*1.05),q.setFromEuler(e.set(kitLos(i,1)*3,kitLos(i,2)*3,0)),new THREE.Vector3(1,.85+kitLos(i,5)*.4,1));im.setMatrixAt(i,m);im.setColorAt(i,c.setScalar(.8+kitLos(i,4)*.25))}
 im.castShadow=im.receiveShadow=true;ROOT.add(im);
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.3,g=new THREE.CylinderGeometry(.085,.11,1.25,7),l=new THREE.Mesh(g,kitMat('bale_spalone',0xa89888));l.position.set(x+Math.cos(a)*.34,.42,z+Math.sin(a)*.32);l.rotation.set(Math.sin(a)*.72,0,-Math.cos(a)*-.72,'YXZ');l.castShadow=true;ROOT.add(l)}
 for(const [a,b,s] of [[0,.05,1.9],[-.32,.2,1.3],[.34,.16,1.35]])addFlame(ROOT,x+a,.25,z+b,s);
 W.LSRC.push({col:0xff8236,base:2.5,dist:11,x,y:1.5,z:z+.25,kind:'fire',ph:1.7})}
// statek autora przy glowicy pomostu i lodz wioslowa: malowane obrazy
function azylLodzie(I){const st=I.kt_statek,w=13,h=w*st.height/st.width,t=kitTex(st),g=new THREE.PlaneGeometry(w,h).translate(0,h/2,0),n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,.8,.6);
 const m=new THREE.Mesh(g,phong({map:t,alphaTest:.35,color:0xe6e2dc,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.1,side:THREE.DoubleSide}));m.scale.y=SQ;m.position.set(68.2,-.75,25.4);m.name='azyl-statek';ROOT.add(m);W.statek=m;
 W.LSRC.push({col:0xffb866,base:1,dist:6,x:68.2+w*.44,y:h*SQ*.74,z:25.8,kind:'fire',ph:2.3},{col:0xffc888,base:.8,dist:6,x:68.2-w*.2,y:1.4,z:26.4,kind:'fire',ph:5.1});
 const l=I.kt_lodka,wl=3.6,d=wl*l.height/l.width/.564,tl=kitTex(l),gl=new THREE.PlaneGeometry(wl,d).rotateX(-Math.PI/2),ml=new THREE.Mesh(gl,phong({map:tl,alphaTest:.35,color:0xa8a29c,emissive:0xffffff,emissiveMap:tl,emissiveIntensity:.07}));ml.position.set(53.2,-.02,26.4);ml.renderOrder=3;ROOT.add(ml);
 const sh=new THREE.Mesh(gl,new THREE.MeshBasicMaterial({map:tl,color:0,transparent:true,opacity:.35,depthWrite:false}));sh.position.set(53.32,-.05,26.62);sh.renderOrder=2;ROOT.add(sh);W.lodka=ml}
MAPY[AZYL]={gen:genAzyl,buduj:buildAzyl};
