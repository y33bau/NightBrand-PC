// ===== ZESTAW SWIATA (925): jeden malowany styl domow, rekwizytow i podloza dla azylu i rozdzialow
/* Wybrane i uporzadkowane z gry NIGHTBRAND: Wyprawy (Przystan, Wrzosowiska, malowana Osada). Kolejnosc:
   1. osadzenie malowanych obrazkow na ziemi, 2. domy zaslaniajace bohatera, 3. rekwizyty malowane, 4. materialy i domy,
   5. mury, ploty i pomosty, 6. podloze, 7. dym z kominow.
   Skala: bohater ma 1,44 pola (180 cm), wiec 1 pole = 125 cm. Drzwi 2,15 pola, parter 2,5 pola, lawka 0,6 pola. */

// ---- 1. osadzenie: obrazek jest zalamany wzdluz linii styku. To, co pod linia, lezy na ziemi, reszta stoi pionowo; cien to pas wzdluz tej samej linii
const STOPA_N=32,STOPA_L=new Map(),STOPA_G=new WeakMap();
function stopaLinia(img,pas){let M=STOPA_L.get(img);if(!M)STOPA_L.set(img,M={});if(M[pas]!==undefined)return M[pas];
  const W0=img.width,H0=img.height,c=canvas(W0,H0),g=c.getContext('2d');g.drawImage(img,0,0);const d=g.getImageData(0,0,W0,H0).data,pts=[];
  for(let x=0;x<W0;x++)for(let y=H0-1;y>=H0*(1-pas);y--)if(d[(y*W0+x)*4+3]>128){pts.push([x,H0-1-y]);break}
  if(pts.length<2)return M[pas]=null;
  const h=[];for(const p of pts){while(h.length>1){const a=h[h.length-2],b=h[h.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)h.pop();else break}h.push(p)}
  const na=x=>{if(x<=h[0][0])return h[0][1]/H0;for(let i=1;i<h.length;i++)if(x<=h[i][0]){const [a,b]=h[i-1],[e,f]=h[i];return(b+(f-b)*(x-a)/(e-a||1))/H0}return h[h.length-1][1]/H0};
  return M[pas]={b:Array.from({length:STOPA_N+1},(_,i)=>na(i/STOPA_N*(W0-1))),na:u=>na(u*(W0-1)),x0:pts[0][0]/W0,x1:(pts[pts.length-1][0]+1)/W0}}
// punkt obrazka na wysokosci v widziany z kamery gry trafia w ziemie w glebi; k = o ile rozsunac obraz, zeby perspektywa go nie zmniejszyla
function stopaRzut(v){const Y=Math.sin(PITCH)*DIST,Z=Math.cos(PITCH)*DIST,k=Y/(Y-Math.min(v,Y*.5));return{k,z:-Z*(k-1)}}
function stopaGeo(img,f,pas){let G=STOPA_G.get(f.geo);if(G)return G;
  const w=f.geo.parameters.width,h=f.geo.parameters.height,plasko=pas===0,L=plasko?null:stopaLinia(img,pas);if(!plasko&&!L)return f.geo;
  const ly=.012/SQ,pos=[],uv=[],nor=[],idx=[],R=4;
  for(let i=0;i<=STOPA_N;i++){const u=i/STOPA_N,x=(u-.5)*w,b=plasko?h:L.b[i]*h,p=stopaRzut(b*SQ),m=stopaRzut(b*SQ/2);
    pos.push(x,ly,0, x*m.k,ly,m.z, x*p.k,ly,p.z, x*p.k,ly+(h-b)*p.k,p.z);uv.push(u,0, u,b/h/2, u,b/h, u,1);for(let j=0;j<R;j++)nor.push(0,.8,.6)}
  for(let i=0;i<STOPA_N;i++)for(let j=0;j<R-1;j++){const a=i*R+j,b=a+R;idx.push(a,b,a+1,a+1,b,b+1)}
  G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeBoundingSphere();
  STOPA_G.set(f.geo,G);return G}
function stopaCienMat(){return kitM('stopaCien',()=>{const c=canvas(64,64),g=c.getContext('2d'),im=g.createImageData(64,64);
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){const v=1-y/63,u=x/63,a=(v<.4?v/.4:(1-v)/.6)*Math.min(1,Math.min(u,1-u)/.12);im.data[(y*64+x)*4+3]=Math.round(165*Math.max(0,a))}
  g.putImageData(im,0,0);return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,side:THREE.DoubleSide})})}
function stopaCien(img,f,list,dz,pas){if(!pas||!list.length)return null;const L=stopaLinia(img,pas);if(!L)return null;
  const w=f.geo.parameters.width,h=f.geo.parameters.height,pos=[],uv=[],idx=[],N=16;
  list.forEach(p=>{const s=p.s||1,flip=p.flip?-1:1,o=pos.length/3;
    for(let i=0;i<=N;i++){const t=i/N,u=L.x0-.03+(L.x1-L.x0+.06)*t,q=stopaRzut(L.na(u)*h*s*SQ),x=p.x+flip*(u-.5)*w*s*q.k,z=p.y+dz+q.z;
      pos.push(x,.022,z-.14, x,.022,z+.02, x,.022,z+.26);uv.push(t,0, t,.4, t,1)}
    for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=o+i*3+j,b=a+3;idx.push(a,b,a+1,a+1,b,b+1)}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
  const m=new THREE.Mesh(g,stopaCienMat());m.frustumCulled=false;m.renderOrder=1;ROOT.add(m);return m}

// ---- 2. dom, ktory zaslania bohatera, chowa sie caly do podmurowki (uDom w czesci 04), sasiednie stoja
const DOM_PKT=[[0,0],[1.6,0],[-1.6,0],[0,-1.8],[0,1.4]];
function domLista(){if(!W.kitDomy)return[];if(W.kitDomyQ)return W.kitDomy;W.kitDomyQ=true;const L=W.kitDomy;
 // przy sasiedzie prostokat konczy sie na wspolnej scianie, z wolnej strony obejmuje okap
 for(const d of L){const s=(p,q,os)=>L.some(o=>o!==d&&(os==='x'?Math.abs(p-q(o))<.3&&o.z0<d.z1-.2&&o.z1>d.z0+.2:Math.abs(p-q(o))<.3&&o.x0<d.x1-.2&&o.x1>d.x0+.2));
  d.a=0;d.on=false;d.cx=(d.x0+d.x1)/2;d.q=new THREE.Vector4(d.x0-(s(d.x0,o=>o.x1,'x')?-.02:.75),d.z0-(s(d.z0,o=>o.z1,'z')?-.02:.75),d.x1+(s(d.x1,o=>o.x0,'x')?-.02:.75),d.z1+(s(d.z1,o=>o.z0,'z')?-.02:d.przod||1))}
 return L}
function domZaslania(d,px,pz){const C=cam.position,py=.9;if(d.z1<pz-.1)return false;
 for(let z=Math.max(d.z0-.3,pz+.1);z<=d.z1+.5;z+=.45){const t=(z-pz)/(C.z-pz);if(t<=0||t>=1)continue;const x=px+(C.x-px)*t,y=py+(C.y-py)*t,u=1-Math.abs(x-d.cx)/((d.x1-d.x0)/2+.45);if(u>0&&y<d.e+d.r*u)return true}return false}
function domZnikaTick(dt){for(let i=0;i<DOM_N;i++)CUTA.value[i]=0;if(!W||!S||!W.kitDomy)return;const L=domLista();if(!L.length)return;
 const hx=pl.x/16,hz=pl.y/16,k=[];
 for(const d of L){let on=false;if(!pl.dead&&d.x1>hx-9&&d.x0<hx+9&&d.z1>hz-4&&d.z0<hz+16){let n=0;for(let i=0;i<DOM_PKT.length;i++)if(domZaslania(d,hx+DOM_PKT[i][0],hz+DOM_PKT[i][1])){n+=i?1:9;if(n>1)break}on=d.on?n>0:n>1}
  d.on=on;d.a+=((on?1:0)-d.a)*Math.min(1,dt*9);if(on&&d.a>.985)d.a=1;if(!on&&d.a<.015)d.a=0;if(d.a>0)k.push([Math.abs(d.cx-hx)+Math.max(0,d.z0-hz)*.6,d])}
 k.sort((a,b)=>a[0]-b[0]);k.slice(0,DOM_N).forEach(([,d],i)=>{CUTD.value[i].copy(d.q);CUTA.value[i]=d.a})}

// ---- 3. rekwizyty malowane: wspolna tabela dla calej gry
/* klucz: [szerokosc w polach, pas styku (jaka czesc obrazka od dolu stoi na ziemi), odcien, wlasne swiecenie, przygasa przed bohaterem, os (ulamek szerokosci, w ktorym jest podpora)] */
const KIT={
 studnia:[3.1,.3,0xe4dccf,.2],latarnia:[1.96,.1,0xece4d8,.26,0,.3],wiata:[5.16,.3,0xe0d6c8,.16,1],
 lawka_oparcie:[2.2,.45,0xe0d6c8,.16],lawka_prosta:[1.9,.45,0xe0d6c8,.16],donica_kamienna:[1.5,.5,0xe0d6c8,.14],donica_drewniana:[1.4,.5,0xe0d6c8,.14],donica_beczulka:[.8,.35,0xe0d6c8,.14],
 stol:[2.1,.4,0xc8b8a4,.12],ceber:[.85,.4,0xb8a894,.08],zydel:[.6,.4,0xb8a894,.08],kosz_polan:[.9,.45,0xb8a894,.08],stojak:[1.1,.2,0xb8aea0,.1],skrzynia:[1.35,.4,0xb8a894,.1],
 drogowskaz:[1.15,.12,0xdcd0bc,.16],kapliczka:[1,.2,0xc4bcae,.14],kosz_ogniowy:[.95,.25,0xc8c0b4,.12],kamien1:[.75,.15,0x9c9a92,.05,1],kamien2:[1.25,.25,0xa09e96,.06,1],kamien3:[1.5,.25,0xa09e96,.06,1],
 kurhan:[5.2,.35,0xd4ccc4,.14],glaz:[1.5,.5,0xb8b6ae,.09],glazy:[2,.4,0xb8b6ba,.09],brama_murek:[3.4,.45,0xb8b6ba,.08],pniak:[1.3,.45,0xd8ccbc,.12],kloda:[1.7,.7,0xb8b0a0,.08],trzcina:[1.35,.2,0xa8a08c,.08],lodz_wrak:[2.6,.6,0xb8b0a0,.08],
 wrzos:[1.55,.25,0xdcd2ca,.1],kepa:[1.05,.2,0xa29a86,.05],paproc:[1.3,.12,0xc09c86,.1],
 drzewo_bagno1:[4.6,.1,0xb0aa9c,.06,1],drzewo_bagno2:[5.2,.12,0xb0aa9c,.06,1],drzewo_bagno3:[5.4,.12,0xb0aa9c,.06,1],
 dab_spalony:[4.45,.12,0xb4b0a8,.05,1],sosna_spalona:[1.57,.06,0xb4b0a8,.05,1],brzoza_naga:[4.47,.08,0xb4b0a8,.05,1],kikut:[2,.3,0xb4b0a8,.05],
 kosz_zar:[1,.25,0xc8c0b4,.12],kapliczka_mech:[1.05,.2,0xb8b2a2,.1],glaz_mech:[1.7,.5,0xb8b2a2,.06],palisada_mech:[2.1,.8,0xb0a898,.06],mur_mech:[2.3,.8,0xb0aca0,.06],drogowskaz_mech:[1.2,.12,0xc8bca8,.1]};
// wycinki z atlasow: [atlas, x, y, szer, wys, szerokosc atlasu w tych samych jednostkach]; reszta jak w KIT
const KIT_ATLAS={};
/* malowane obiekty (925): jeden styl, jedno swiatlo i kat patrzenia; wyrenderowane z modeli i zlozone w atlasy ob_* (px). [x, y, szer, wys, szerokosc w polach, osadzenie, swiecenie, wysoki] */
const KIT_OB={
 ob_wsp:[2048,{szubienica:[4,4,455,489,3.5,0.42,0.12,1],woz_plotno:[465,4,442,452,3.4,0.42,0.12,1],woz:[913,4,429,441,3.3,0.42,0.12,1],ruina_szopy:[1348,4,390,363,3,0.42,0.12,0],kruk:[1744,4,195,362,1.5,0.2,0.12,0],czerep:[4,499,158,317,0.95,0.3,0.12,0],drewutnia:[168,499,338,317,2.6,0.42,0.12,1],bozek:[512,499,208,317,1.6,0.25,0.12,0],choragiew:[726,499,260,306,2,0.22,0.12,1],dyby:[992,499,260,297,2,0.3,0.12,1],beczki:[1258,499,227,291,1.75,0.42,0.12,0],stos:[1491,499,286,269,2.2,0.42,0.12,0],plot_zlamany:[1783,499,234,268,1.8,0.42,0.12,0],beczka:[4,822,170,239,0.92,0.42,0.12,0],strach:[180,822,175,225,1.35,0.15,0.12,0],nagrobek:[361,822,170,224,1.05,0.3,0.12,0],wozek_reczny:[537,822,351,218,2.7,0.42,0.12,0],krzyz:[894,822,175,215,1.35,0.35,0.12,0],czaszki:[1075,822,175,213,1.35,0.42,0.12,0],siano:[1256,822,273,205,2.1,0.42,0.12,0],worki_zboza:[1535,822,234,196,1.8,0.42,0.12,0],kon:[4,1067,325,192,2.5,0.42,0.12,0],kolo:[335,1067,175,179,1.35,0.2,0.12,0],wiadro:[516,1067,170,173,1.05,0.42,0.12,0],lawa_stara:[692,1067,221,171,1.7,0.42,0.12,0],dzbany:[919,1067,182,169,1.4,0.42,0.12,0],drewno:[1107,1067,195,168,1.5,0.42,0.12,0],ul:[1308,1067,170,167,1,0.42,0.12,0],kufer:[1484,1067,182,165,1.4,0.42,0.12,0],kruk_czaszka:[1672,1067,170,155,1,0.42,0.12,0],nedzarze:[4,1265,299,152,2.3,0.42,0.12,0],pniak_siekiera:[309,1265,170,149,1.25,0.42,0.12,0],zwloki:[485,1265,260,146,2,0.42,0.12,0],belki_zar:[751,1265,247,144,1.9,0.42,0.22,0]}],
 ob_drz:[1171,{swierk:[4,4,324,516,3.5,0.06,0.1,1],jarzab:[334,4,403,420,4.6,0.2,0.1,1],glog:[743,4,422,252,5.2,0.2,0.1,1]}],
 ob_r2:[2048,{piec:[4,4,377,434,2.9,0.42,0.2,1],sztandar_klanu:[387,4,188,405,1.45,0.15,0.12,1],posag:[581,4,351,404,2.7,0.28,0.12,1],filar_zwalony:[938,4,390,373,3,0.42,0.12,0],lancuchy:[1334,4,273,308,2.1,0.25,0.12,1],runa:[1613,4,214,305,1.65,0.3,0.22,0],kilofy:[4,444,286,284,2.2,0.42,0.12,0],sarkofag:[296,444,351,276,2.7,0.42,0.12,0],wozek:[653,444,286,265,2.2,0.42,0.12,0],wegiel:[945,444,234,239,1.8,0.42,0.12,0],kowadlo:[1185,444,208,230,1.6,0.42,0.12,0],kosci:[1399,444,273,220,2.1,0.42,0.12,0],miechy:[1678,444,312,217,2.4,0.42,0.12,0]}],
 ob_r3:[2048,{fontanna_krol:[4,4,620,639,4.8,0.42,0.12,0],swiety:[630,4,260,451,2,0.2,0.12,1],choragiew_krol:[896,4,195,420,1.5,0.15,0.12,1],swieta:[1097,4,208,408,1.6,0.25,0.12,1],klatka:[1311,4,286,400,2.2,0.42,0.12,1],latarnia_zl:[1603,4,170,380,1.25,0.15,0.25,1],kareta:[4,649,403,370,3.1,0.42,0.12,1],relikwiarz:[413,649,247,334,1.9,0.42,0.2,1],sarkofag_zl:[666,649,351,276,2.7,0.42,0.12,0],dzwon:[1023,649,221,240,1.7,0.42,0.12,0],misa:[1250,649,208,236,1.6,0.42,0.18,0],zarodnia:[1464,649,175,192,1.35,0.3,0.22,0]}],
 ob_r4:[2048,{dab_swiety:[4,4,686,746,8.6,0.2,0.12,1],ambona:[696,4,351,480,2.7,0.42,0.12,1],szubienica_las:[1053,4,429,455,3.3,0.42,0.12,1],szalas:[1488,4,416,381,3.2,0.42,0.12,1],woz_utopiony:[4,756,351,347,2.7,0.42,0.12,0],buda:[361,756,312,346,2.4,0.42,0.12,0],menhir_runy:[679,756,221,320,1.7,0.42,0.2,0],kamien_runiczny:[906,756,221,311,1.7,0.42,0.12,0],plot_czaszki:[1133,756,260,294,2,0.42,0.12,1],skory:[1399,756,273,288,2.1,0.3,0.12,1],mogila:[1678,756,338,287,2.6,0.42,0.12,0],pal_czaszki:[4,1109,195,284,1.5,0.25,0.12,1],pomost_stary:[205,1109,312,281,2.4,0.42,0.12,0],kapliczka_las:[523,1109,175,245,1.35,0.25,0.12,0],leb_wilka:[704,1109,221,240,1.7,0.42,0.12,0],kloda_mech:[931,1109,260,227,2,0.42,0.12,0],kopiec_swiece:[1197,1109,182,189,1.4,0.42,0.18,0],krag_ognia:[1385,1109,234,183,1.8,0.42,0.12,0],ofiara:[1625,1109,182,160,1.4,0.42,0.12,0],kosci_zwierz:[1813,1109,208,130,1.6,0.42,0.12,0]}],
 ob_r5:[2048,{skarbiec:[4,4,377,490,2.9,0.42,0.12,1],posag_b:[387,4,260,449,2,0.25,0.12,1],tron:[653,4,351,448,2.7,0.42,0.12,1],posag_a:[1010,4,234,378,1.8,0.25,0.12,1],regal_zwoje:[1250,4,273,377,2.1,0.42,0.12,1],regal:[1529,4,273,359,2.1,0.42,0.12,1],zbroja:[1808,4,170,352,1.05,0.18,0.12,1],klatka_c:[4,500,286,346,2.2,0.42,0.12,1],relikwiarz_c:[296,500,247,334,1.9,0.42,0.2,1],slup_klodka:[549,500,182,314,1.4,0.42,0.12,0],loze:[737,500,338,294,2.6,0.42,0.12,0],waga:[1081,500,273,293,2.1,0.25,0.12,0],kandelabr:[1360,500,170,273,1.05,0.2,0.3,0],biurko:[1536,500,286,251,2.2,0.42,0.12,0],pulpit:[1828,500,175,250,1.35,0.42,0.12,0],stol_ksiegi:[4,852,247,235,1.9,0.42,0.12,0],krzeslo:[257,852,170,230,1.25,0.42,0.12,0],beczka_smoly:[433,852,170,222,1.05,0.42,0.12,0],kufer_zloto:[609,852,195,203,1.5,0.42,0.12,0],lawa_c:[810,852,286,202,2.2,0.42,0.12,0],ksiegi:[1102,852,170,160,1.05,0.42,0.12,0],kajdany:[1278,852,234,154,1.8,0.42,0.12,0],zloto_kopiec:[1518,852,195,128,1.5,0.42,0.12,0]}]};
for(const [g,[W0,L]] of Object.entries(KIT_OB))for(const [k,[x,y,w,h,sz,pas,em,wys]] of Object.entries(L)){KIT_ATLAS[k]=[g,x,y,w,h,W0];KIT[k]=[sz,pas,0xccc8c2,em,wys]}
const KIT_WIATR=new Set(['swierk','jarzab','glog','brzoza_naga','trzcina','drzewo_bagno1','drzewo_bagno2','drzewo_bagno3']);
// materialy i klatki sa wspolne w obrebie jednego swiata; zwolnienie swiata (releaseWorld) zwalnia je razem z nim
const KIT_SW=new WeakMap();
function kitSwiat(){const k=W||scene;let c=KIT_SW.get(k);if(!c)KIT_SW.set(k,c={mat:new Map(),kl:new Map(),kaw:new Map(),tex:new Map()});return c}
function kitM(klucz,rob){const m=kitSwiat().mat;let v=m.get(klucz);if(!v)m.set(klucz,v=rob());return v}
function kitTex(zrodlo,rep){const T=kitSwiat().tex;let t=T.get(zrodlo);if(t)return t;
 if(typeof zrodlo==='string'){t=new THREE.TextureLoader().load(zrodlo)}else{t=new THREE.Texture(zrodlo);t.needsUpdate=true}
 t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=nbAniso();if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;T.set(zrodlo,t);return t}
function kitKlatka(k){const C=kitSwiat().kl;let f=C.get(k);if(f)return f;const d=KIT[k],a=KIT_ATLAS[k];if(!d)throw Error('zestaw: brak obiektu '+k);
 let img=IMGS[a?a[0]:'kt_'+k];if(!img||!img.width)return null;
 if(a){const D=img.width/a[5],c=canvas(a[3]*D,a[4]*D);c.getContext('2d').drawImage(img,a[1]*D,a[2]*D,c.width,c.height,0,0,c.width,c.height);img=c}
 const w=d[0],h=w*img.height/img.width,t=kitTex(img),geo=new THREE.PlaneGeometry(w,h).translate(0,h/2,0);
 const fr={n:phong({map:t,alphaTest:.42,side:THREE.DoubleSide,color:d[2],emissive:0xffffff,emissiveMap:t,emissiveIntensity:d[3],shininess:2}),d:new THREE.MeshDistanceMaterial({map:t,alphaTest:.42})};
 if(d[4])cutDrzewo(fr.n,w,h);if(KIT_WIATR.has(k))foliageWind(fr);
 f={fr,geo,img,w,h,pas:d[1],os:d[5]===undefined?.5:d[5]};C.set(k,f);return f}
// dopisanie obiektu do swiata; o: s skala, f odbicie, kol lista pol kolizji [[dx,dy],...], sw swiatlo [kolor, moc, zasieg, wysokosc]
function kitDodaj(k,x,z,o={}){(W.kitL||(W.kitL=[])).push({k,x,z,s:o.s||1,f:!!o.f});if(o.sw)W.LSRC.push({col:o.sw[0],base:o.sw[1],dist:o.sw[2],x:x+(o.sx||0),y:o.sw[3],z:z+.35,kind:'fire',ph:x*1.37+z})}
function kitRysuj(){const by={};for(const p of W.kitL||[])(by[p.k]=by[p.k]||[]).push(p);W.kitL=[];
 for(const [k,L] of Object.entries(by)){const f=kitKlatka(k);if(!f){quietErr('kitRysuj',Error('brak obrazu '+k));continue}
  const P=L.map(p=>({x:p.x+(p.f?-1:1)*(.5-f.os)*f.w*p.s,y:p.z,flip:p.f,s:p.s})),im=new THREE.InstancedMesh(stopaGeo(f.img,f,f.pas),f.fr.n,P.length),M=new THREE.Matrix4(),A0=new THREE.Vector3(),Q0=new THREE.Quaternion(),S0=new THREE.Vector3();
  P.forEach((p,i)=>im.setMatrixAt(i,M.compose(A0.set(p.x,0,p.y),Q0,S0.set((p.flip?-1:1)*p.s,p.s*SQ,p.s))));im.customDistanceMaterial=f.fr.d;im.castShadow=im.receiveShadow=false;im.frustumCulled=false;im.name='zestaw-'+k;ROOT.add(im);
  stopaCien(f.img,f,P,0,f.pas)}}

// ---- 4. materialy domow. Kazda para to malowana tekstura i jej mapa wypuklosci; trzecia liczba: ile pol zajmuje jedno powtorzenie, czwarta: odcien
Object.assign(OSADA_TX,{
 kb_tynk:['assets/tekstury/8badf3793e6f56eb690656b553b010c264f30800d2758601183d07358c8c8301.webp','assets/tekstury/e904475825df0d6cc468e70a151e301920a5f2480707ed6d659be868ad8b94b7.webp'],
 kb_tynk_stary:['assets/tekstury/374d4497480813fafe37e9abd3c00488e9b81363dde734aa6499a07cfc0393e0.webp','assets/tekstury/11798135cc67fdfe08530062a4ef27ebec6b4ac99168637d19c1bab6008cae4b.webp'],
 kb_mur:['assets/tekstury/2d3ac9e61eb65450559fe4ee8cf0871d8fda9adc52559bf726df3ae85dd4b7f7.webp','assets/tekstury/0c432b7ec0da90a1e2330fe75cf0151298efc99fc3061270d92cee6ca59a0ca0.webp'],
 kb_cegla:['assets/tekstury/e9bb129136df616c30ed25d56ddde7ea266567e8c0ee5d092145e16414f0c241.webp','assets/tekstury/0da5ca31ca3658f956bbe938837ab784fee6b4cc93add0dcbc4aa4b8b24fb036.webp'],
 kb_dachowka:['assets/tekstury/73e35e08aa717af457d1a0fd177788863ea376b93073b16acdb0a761dce06098.webp','assets/tekstury/80432ed9e65b7f7886739d7c9d51ccd0b27fcba6e2a2e175471a8049cbf676a5.webp'],
 kb_lupek:['assets/tekstury/e464e4422aad53c2487cc715d83b89015f025865c157c1e99a9cff7e153a2a27.webp','assets/tekstury/b7e5982630456a2b3eb8510ad1410a739de9e1d1fb3ea5ff83ec8e11ce9df834.webp'],
 kb_gont:['assets/tekstury/58b956c3dfac8cddc9b30225031eac06cb7bfbb5267d9c463a28b93fb40a1a23.webp','assets/tekstury/3ee70e0f96e3258fc35a3cc7e4343e6a26b85f50b8e7a214cce672a61d34ecd6.webp'],
 kb_bale:['assets/tekstury/e660d50968158a8da6566b860090b648a0070095766887b4e20140c13a17282e.webp','assets/tekstury/2a6399e8296929809ce2d044e7c33f5e3088d7f55f6592f04c8ef5499f5e76f7.webp'],
 kb_deski:['assets/tekstury/1a2c375b3542c61c7bbda9eaa9a9dc99d0e128859d707d4a34efb1131c3ef0f0.webp','assets/tekstury/ef09d585ab118d69458ff8138c1149cb40c57a1bc1405fb8d736e5a3d30fecf2.webp'],
 kb_podloga:['assets/tekstury/153dd805c5bfeb170b3267a32de0de32c9cae6d028b597e563aaaa11b4bef65b.webp','assets/tekstury/c8b781324b124e8df7ea259285e380948eb1ee635919ebfe8997e27007068b8a.webp'],
 kb_dab:['assets/tekstury/4ff53bfdf820def27b5ca62e810134a6c79c2d11df4c70b615d7f280b977202d.webp','assets/tekstury/a0dee7784353422db1548701ffdfad95266579c67b20ad72d6b4fc19a0e7ff57.webp'],
 kb_bale_spalone:['assets/tekstury/d586cc6e0fda84f8a3d034494e0be4d6ff6993eb769671351b88bdded3c9417a.webp','assets/tekstury/54b12142b2971e0fef607ee0238a6f90d424ec6753822548b43e4466fa6c9871.webp'],
 kb_belka_spalona:['assets/tekstury/0c531f7f819cbbeb3f6f70598a2fb3b78b9e045ebc81858a19f2e0a6dea17ace.webp','assets/tekstury/63e1f422dfd77f1aca2b0aefd6fb4889dbb13961c1defb78540c7dff3c116d99.webp']});
const KIT_MT={tynk:['kb_tynk',2.4,0xeee8dc],tynk_stary:['kb_tynk_stary',2.4,0xe4dccc],mur:['kb_mur',2.05,0xd8d2c8],ciosy:['kb_mur',1.8,0xa8a096],cegla:['kb_cegla',1.1,0xd8c4b2],
 dachowka:['kb_dachowka',1.65,0xd4c4b6],dachowka_ciemna:['kb_dachowka',1.65,0xa88e80],lupek:['kb_lupek',1.8,0xc2bfb8],gont:['kb_gont',2,0xe4d8cc],gont_ciemny:['kb_gont',2,0x8a7e74],
 bale:['kb_bale',2.05,0xe0d4c8],deski:['kb_deski',2.05,0xe0d4c8],podloga:['kb_podloga',2.6,0xb0a294],dab:['kb_dab',1.3,0xd0c4b8],dab_ciemny:['kb_dab',.9,0x8a7a6c],
 bale_spalone:['kb_bale_spalone',2.05,0xd8ccc0],belka_spalona:['kb_belka_spalona',1.4,0xc8bcb0]};
function kitMat(k,kol,dwie){const d=KIT_MT[k],c=kol===undefined?d[2]:kol;return kitM('mt|'+k+'|'+c+'|'+!!dwie,()=>worldSurfN(cutaway(phong(dwie?{color:c,side:THREE.DoubleSide}:{color:c})),d[0],d[1],1.9,1.7))}
const KIT_KOL=(k,c,o)=>kitM('kol|'+k,()=>cutaway(phong(Object.assign({color:c},o||{}))));
// malowane okna, drzwi, wrota: tafla z obrazem na scianie, swiecace czesci z osobnej maski
const KIT_SCIANA={okno_1:['assets/rekwizyty/f28c625909ab9fde800fa1a4950c42b8e277e8e6427c8e637ae04263edc72cce.webp',380/384,'assets/rekwizyty/1b9dcaf8bdca258231fbd82d9c3a6cbde3465f7aecbdb1bfd806f02a913e072a.webp'],
 okno_2:['assets/rekwizyty/263874cab0c86d45fcbfdf0eb2e7df2fbdd30031a79b3386026a158200f8e408.webp',345/384,'assets/rekwizyty/08bcda469669d87b6040cc1f95ca90dfc121d8705c23dab8700a4405cb456038.webp'],
 okno_ciemne:['assets/rekwizyty/71c7b1aa5b59af3a2e6d9ee8ae25872802ef5f68a94bb0e12a9fcfdf50677fde.webp',384/381],
 okienko:['assets/rekwizyty/c86f47e0ee0a2764be7b53e72cbb9d15c6f09ab52021d19f53af1fee5faebbc9.webp',309/320,'assets/rekwizyty/4398bebc6c83a3070b04bca3317f2b51eaf3bfcc9233a7dccd1e1cdc96dd86af.webp'],
 drzwi:['assets/rekwizyty/b347c1c7a05d1c62c6544baa188554c5a1efa5309a2c287853704da6c6084501.webp',277/512],drzwi_luk:['assets/rekwizyty/4d88ba6efba0b658cd7f32c621cacfb203e504d44ec8c1aa4da3d214d9df14e6.webp',352/512,'assets/rekwizyty/c822e032924bdc6ddc81eab3258b9bec9a2e6d9dd3a133156f10192f68658175.webp'],
 wrota:['assets/rekwizyty/c7b1e3c391baab82f50a0015e89b21ce56e2c9de4e8e29b5aef95a37c4cc0529.webp',1],klapa:['assets/rekwizyty/25b1a6542018f5aa5c884ffbfe385aca3edfe683e2dc0451f0f144761898708b.webp',512/455],
 herb:['assets/rekwizyty/d97171b84e8ed3115e3e6a88427df5128155967ffccdeab09eb8b70e1df13e5a.webp',405/512]};
function kitObrazMat(k,ton){return kitM('ob|'+k+'|'+(ton||0),()=>{const [u,,sw]=KIT_SCIANA[k],t=kitTex(u);
 return cutaway(phong({map:t,color:ton||0xd8d0c4,emissive:0xffffff,emissiveMap:sw?kitTex(sw):t,emissiveIntensity:sw?.62:.18,alphaTest:.5,shininess:4}))})}
const kitLos=(a,b)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)};
// belka: ciosana (przekroj osmiokatny), sloje wzdluz belki; bryly grubsze niz 0,36 pola dostaja zwykly material debu
let KIT_BELKA_NR=0;
function kitBelkaMat(spal){return kitM('belka'+!!spal,()=>{const t=kitTex(spal?OSADA_TX.kb_belka_spalona[0]:'assets/tekstury/f6e3e26fc6875dd63f20b680e6c35465dd517c7b2d95d2a24ffab04179da4fd7.webp',true);
 return cutaway(phong({map:t,color:spal?0xb8aca0:0xfff2e4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:spal?.04:.1,shininess:6,specular:0x14100c}))})}
function kitBelkaUV(geo){const p=geo.parameters,D=[p.width,p.height,p.depth],Z=D.slice().sort((a,b)=>b-a);if(Z[1]>.36)return false;
 const L=D.indexOf(Z[0]),P=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv,n=KIT_BELKA_NR++,rz=n%4,du=(n*.373)%1,V3=['getX','getY','getZ'];
 for(let i=0;i<P.count;i++){const nn=[Math.abs(N.getX(i)),Math.abs(N.getY(i)),Math.abs(N.getZ(i))],os=nn.indexOf(Math.max(...nn)),r=[0,1,2].filter(a=>a!==os),a=r.includes(L)?L:(D[r[0]]>=D[r[1]]?r[0]:r[1]),b=r[0]===a?r[1]:r[0];
  U.setXY(i,P[V3[a]](i)/2.2+du,(rz+.03+(P[V3[b]](i)/D[b]+.5)*.94)*.25)}return true}
function kitBelkaFaz(geo){const p=geo.parameters,D=[p.width,p.height,p.depth],Z=D.slice().sort((a,b)=>b-a);if(Z[1]>.36)return null;
 const L=D.indexOf(Z[0]),A0=[0,1,2].filter(i=>i!==L),ha=D[A0[0]]/2,hb=D[A0[1]]/2,hl=D[L]/2,n=KIT_BELKA_NR,rnd=k=>kitLos(n,k),c=Math.min(ha,hb)*2*(.16+.1*rnd(1)),
  sec=[[ha-c,hb],[-ha+c,hb],[-ha,hb-c],[-ha,-hb+c],[-ha+c,-hb],[ha-c,-hb],[ha,-hb+c],[ha,hb-c]],
  Pt=(i,e)=>{const q=sec[i],j=.012*(rnd(i*2+e+3)-.5),v=[0,0,0];v[L]=e?hl:-hl;v[A0[0]]=q[0]*(1+j);v[A0[1]]=q[1]*(1-j);return v},pos=[];
 for(let i=0;i<8;i++){const j=(i+1)%8,o=[0,0,0];o[A0[0]]=sec[i][0]+sec[j][0];o[A0[1]]=sec[i][1]+sec[j][1];kitTri(pos,Pt(i,0),Pt(j,0),Pt(j,1),o);kitTri(pos,Pt(i,0),Pt(j,1),Pt(i,1),o)}
 for(const e of [0,1]){const cc=[0,0,0],o=[0,0,0];cc[L]=e?hl:-hl;o[L]=e?1:-1;for(let i=0;i<8;i++)kitTri(pos,cc,Pt(i,e),Pt((i+1)%8,e),o)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.parameters={width:p.width,height:p.height,depth:p.depth};return g}
// trojkat zwrocony w strone want
function kitTri(arr,a,b,c,want){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 if(n[0]*want[0]+n[1]*want[1]+n[2]*want[2]<0)arr.push(...a,...c,...b);else arr.push(...a,...b,...c)}
// domy trafiaja do kawalkow 24x24 pola; kitScal laczy kazdy kawalek po materiale (kilkaset rysowan zamiast kilkunastu tysiecy)
function kitKawal(x,z){const C=kitSwiat().kaw,k=Math.floor(x/24)+','+Math.floor(z/24);let g=C.get(k);if(!g){C.set(k,g=new THREE.Group());ROOT.add(g)}return g}
function kitScal(){for(const g of kitSwiat().kaw.values()){g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),M=new THREE.Matrix4(),by=new Map();
 g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.osobno)return;const k=o.material.uuid+'|'+(+o.castShadow)+(+o.receiveShadow)+'|'+o.renderOrder;(by.get(k)||by.set(k,[]).get(k)).push(o)});
 for(const L of by.values()){if(L.length<2)continue;const pos=[],nor=[],uv=[],kol=L[0].geometry.attributes.color?[]:null;
  for(const o of L){const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(M.multiplyMatrices(inv,o.matrixWorld));const p=q.attributes.position,n=q.attributes.normal,t=q.attributes.uv;
   for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n?n.getX(i):0,n?n.getY(i):1,n?n.getZ(i):0);uv.push(t?t.getX(i):0,t?t.getY(i):0);if(kol){const c=q.attributes.color;kol.push(c.getX(i),c.getY(i),c.getZ(i))}}q.dispose()}
  const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));b.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));b.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));if(kol)b.setAttribute('color',new THREE.Float32BufferAttribute(kol,3));
  const m=new THREE.Mesh(b,L[0].material);m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;m.renderOrder=L[0].renderOrder;g.add(m);for(const o of L){o.parent.remove(o);o.geometry.dispose()}}}
 kitSwiat().kaw.clear()}
// witraz: ostrolukowe okno (n>=0) albo rozeta (n=-1), rysowane raz: barwione szybki w olowiu, swieca od srodka
function kitWitraz(n){n=n<0&&n!==-1?1:n===-1?-1:n%3;return kitM('witraz'+n,()=>{const roz=n===-1,w=roz?256:96,h=roz?256:240,c=canvas(w,h),g=c.getContext('2d'),R=rng(71+n*13),F=[['#8a1c18','#b8862c','#23407c','#5e1a3c'],['#23407c','#2f6a5a','#b8862c','#8a1c18'],['#b8862c','#8a1c18','#d8c08a','#23407c']][roz?0:n],sz=()=>{const q=F[(R()*F.length)|0];g.fillStyle=q;g.fill();g.fillStyle='rgba(255,230,170,'+(R()*.28)+')';g.fill();g.lineWidth=roz?4:3;g.strokeStyle='#120e0c';g.stroke()};
  if(roz){g.beginPath();g.arc(128,128,127,0,7);g.fillStyle='#120e0c';g.fill();for(const [r0,r1,k] of [[30,72,8],[72,122,16]])for(let i=0;i<k;i++){const a=i/k*6.283,b=(i+1)/k*6.283;g.beginPath();g.arc(128,128,r1,a+.03,b-.03);g.arc(128,128,r0,b-.06,a+.06,true);g.closePath();sz()}g.beginPath();g.arc(128,128,28,0,7);sz()}
  else{const luk=()=>{g.beginPath();g.moveTo(4,h-3);g.lineTo(4,74);g.quadraticCurveTo(8,26,w/2,4);g.quadraticCurveTo(w-8,26,w-4,74);g.lineTo(w-4,h-3);g.closePath()};luk();g.fillStyle='#120e0c';g.fill();g.save();luk();g.clip();for(let y=0;y<10;y++)for(let x=0;x<3;x++){const X=6+x*28.5,Y=y*25-4;g.beginPath();if(x===1&&y%3===1)g.ellipse(X+13,Y+12,12,14,0,0,7);else g.rect(X,Y,26,23);sz()}g.restore();luk();g.lineWidth=7;g.strokeStyle='#4a423a';g.stroke()}
  const t=kitTex(c);return cutaway(phong({map:t,color:0x9a9490,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.72,alphaTest:.5,shininess:30}))})}
/* Dom z zestawu. o: {typ, x, z, w, d, s, szyld, swiatlo}
   typ: kamienica (kamienny parter, nadwieszone pietro z muru pruskiego, szczyt od ulicy), kantor (dach czterospadowy z wiezyczka), szopa (deski lub bale, wrota),
        chata (bale na zrab, ganek), kaplica (kamien, przypory, dzwonniczka);
   s (styl): tynk, tc kolor tynku, podm podmurowka, dach, sciana (szopa), h wysokosc, r stromosc, komin, spal (spalone belki);
   swiatlo: 0..1 ile okien swieci. Front zawsze ku kamerze (poludnie). Kolizje ustawia mapa (kafel 48). */
/* 925: czesci budynkow z Blendera (docs/modele/czesci_budynkow.py): kamienie z fazami, cien z zakamarkow w kolorze wierzcholkow. Nazwa siatki = czesc__material */
const KIT_CZ={},KIT_CZ_GOTOWE=fetch('assets/rekwizyty/ea03a9ab5b1b0d5f9d22940832e3a6edd70514edf4c763f424abbc8e239df6f9.glb').then(r=>r.arrayBuffer()).then(b=>{const dv=new DataView(b),n=dv.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,n))),o0=28+n,TY={5126:[Float32Array,4],5125:[Uint32Array,4],5123:[Uint16Array,2],5121:[Uint8Array,1]},SZ={SCALAR:1,VEC3:3,VEC4:4};
 const czyt=i=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView],[T,s]=TY[a.componentType],k=SZ[a.type],p=o0+(v.byteOffset||0)+(a.byteOffset||0);return{a:new T(b.slice(p,p+a.count*k*s)),k}};
 for(const m of j.meshes){const p=m.primitives[0],g=new THREE.BufferGeometry(),c=czyt(p.attributes.COLOR_0),C=new Float32Array(c.a.length/c.k*3);for(let i=0;i<C.length/3;i++)C.fill(Math.min(1.7,.28+1.35*c.a[i*c.k]/(c.a instanceof Uint16Array?65535:c.a instanceof Uint8Array?255:1)),i*3,i*3+3);
  g.setAttribute('position',new THREE.BufferAttribute(czyt(p.attributes.POSITION).a,3));g.setAttribute('normal',new THREE.BufferAttribute(czyt(p.attributes.NORMAL).a,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setIndex(new THREE.BufferAttribute(czyt(p.indices).a,1));const [cz,mt]=m.name.split('__');(KIT_CZ[cz]||(KIT_CZ[cz]={}))[mt]=g}}).catch(e=>quietErr('czesci budynkow',e));
// material czesci: ta sama malowana faktura co sciany, razem z kolorem wierzcholkow
function kitMatCz(k,kol){const d=KIT_MT[k],c=kol===undefined?d[2]:kol;return kitM('cz|'+k+'|'+c,()=>{const m=worldSurfN(cutaway(phong({color:c})),d[0],d[1],1.9,1.7);m.vertexColors=true;return m})}
const KIT_KOLCZ=(k,c,o)=>kitM('kolcz|'+k,()=>cutaway(phong(Object.assign({color:c,vertexColors:true},o||{}))));
const KIT_CZ_MAT={ciosy:()=>kitMatCz('ciosy',0xd8cec0),glina:()=>KIT_KOLCZ('glina',0x8a4a30),dab:()=>kitMatCz('dab',0x9a8878),tynk:()=>kitMatCz('tynk')};
function kitCzesc(g,k,x,y,z,{ry=0,rz=0,sx=1,sy=1,sz=1,mat={},q}={}){const C=KIT_CZ[k];if(!C)return;for(const mt in C){const m=new THREE.Mesh(C[mt],mat[mt]||KIT_CZ_MAT[mt]());m.position.set(x,y,z);if(q)m.quaternion.copy(q);else m.rotation.set(0,ry,rz);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;m.userData.czesc=1;g.add(m)}}
/* polac dachu: od kalenicy a-b do okapu c-d; siada na srodku (sag), przy okapie lagodnieje, ma grubosc. Zwraca punkt(u,v) */
const KIT_WKL=ri=>Math.min(.13,.04*ri);
function kitPolac(pts,a,b,c,d,want,{sag=0,wk=0,gr=.13}={}){const L=Math.max(Math.hypot(b[0]-a[0],b[2]-a[2]),Math.hypot(d[0]-c[0],d[2]-c[2])),nu=Math.max(2,Math.round(L/1.2)),nv=5,
  pt=(u,v)=>{const p=[0,1,2].map(i=>(a[i]*(1-u)+b[i]*u)*(1-v)+(c[i]*(1-u)+d[i]*u)*v),br=u>.001&&u<.999;p[1]-=wk*Math.sin(Math.PI*v)+sag*4*u*(1-u)*(1-.8*v);if(br)p[1]+=(kitLos(Math.round(u*nu)+a[0],v*5+a[2])-.5)*.045;return p};
 for(let i=0;i<nu;i++)for(let k=0;k<nv;k++){const p=pt(i/nu,k/nv),q=pt((i+1)/nu,k/nv),r=pt((i+1)/nu,(k+1)/nv),s=pt(i/nu,(k+1)/nv);kitTri(pts,p,q,r,want);kitTri(pts,p,r,s,want)}
 const dn=p=>[p[0],p[1]-gr,p[2]];for(let i=0;i<nu;i++){const p=pt(i/nu,1),q=pt((i+1)/nu,1),w=[want[0],-.2,want[2]];kitTri(pts,p,q,dn(q),w);kitTri(pts,p,dn(q),dn(p),w)}
 return pt}
function kitDom(o){const {typ,x:bx,z:bz,w:bw,d:bd}=o,s=Object.assign({tynk:'tynk',podm:'mur',dach:typ==='grobowiec'?'lupek':'dachowka',sciana:'deski',h:1,r:1},o.s||{}),jasno=o.swiatlo===undefined?1:o.swiatlo,
 cx=bx+bw/2,cz=bz+bd/2,front=bz+bd,g=kitKawal(cx,cz),
 tynk=kitMat(s.tynk,s.tc),mur=kitMat(s.podm,s.pc),ciosy=kitMat('ciosy'),dach=kitMat(s.dach,s.dc,true),dabJ=kitMat(s.spal?'belka_spalona':'dab'),dabC=kitMat(s.spal?'belka_spalona':'dab_ciemny'),zelazo=KIT_KOL('zelazo',0x34302c,{specular:0x333333,shininess:30});
 let E=0,rise=0,przod=1;
 const swieci=(a,b)=>kitLos(a*3.1+bx,b*7.7+bz)<jasno;
 const surowo=(geo,m,x,y,z,rx,ry,rz)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.rotation.set(rx||0,ry||0,rz||0);q.castShadow=q.receiveShadow=true;g.add(q);return q};
 const add=(geo,m,x,y,z,rx,ry,rz)=>{if((m===dabC||m===dabJ)&&geo.type==='BoxGeometry'){const f=kitBelkaFaz(geo);if(f){kitBelkaUV(f);geo=f;m=kitBelkaMat(s.spal)}}return surowo(geo,m,x,y,z,rx,ry,rz)};
 const B=(w,h,d,m,x,y0,z,ry)=>add(new THREE.BoxGeometry(w,h,d),m,x,y0+h/2,z,0,ry||0,0);
 const mesh=(arr,m)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));q.computeVertexNormals();return surowo(q,m,0,0,0)};
 // rama z czterech belek (wieniec pod okapem)
 const wieniec=(W0,D0,y,z0)=>{for(const k of [-1,1]){B(W0,.18,.18,dabC,cx,y,z0+k*(D0/2-.09));B(.18,.18,D0-.36,dabC,cx+k*(W0/2-.09),y,z0)}B(W0-.4,.16,D0-.4,ciosy,cx,y,z0)};
 const dachCz={dach:kitMatCz(s.dach,s.dc)},cegly=!s.spal&&s.dach!=='gont'&&s.dach!=='gont_ciemny',V3=p=>new THREE.Vector3(...p);
 // gasiory od p do q (lamana), okap: rzad dachowek wzdluz krawedzi pt(u,1), w dol polaci
 const gasiory=(p,q)=>{const a=V3(p),b=V3(q),L=a.distanceTo(b),n=Math.max(1,Math.round(L)),Q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(b,a,UP));for(let i=0;i<n;i++){const t=a.clone().lerp(b,i/n);kitCzesc(g,'kalenica',t.x,t.y,t.z,{q:Q,sz:L/n,mat:dachCz})}};
 const okap=pt=>{const a=V3(pt(0,1)),b=V3(pt(1,1)),L=a.distanceTo(b),n=Math.max(1,Math.round(L));for(let i=0;i<n;i++){const p=V3(pt(i/n,1)),q=V3(pt((i+1)/n,1)),w=V3(pt((i+.5)/n,.9)),zz=q.clone().sub(p).normalize(),d=p.clone().lerp(q,.5).sub(w),xx=d.addScaledVector(zz,-d.dot(zz)).normalize(),yy=zz.clone().cross(xx),Q=new THREE.Quaternion();
   if(yy.y<0){p.copy(q);zz.negate();yy.negate()}Q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx,yy,zz));kitCzesc(g,'okap',p.x,p.y,p.z,{q:Q,sz:L/n,mat:dachCz})}};
 const szczyt=(x0,x1,z0,z1,E0,ri,m,mS,oh,bezTylu)=>{const c=(x0+x1)/2,hw=(x1-x0)/2,dy=oh*ri/hw,pts=[],gp=[],D=z1-z0+oh*2,duzy=hw>1.2,wk=duzy?KIT_WKL(ri):0,sag=duzy?Math.min(.17,D*.016):0;let P0=null;
  for(const k of [1,-1]){const pt=kitPolac(pts,[c,E0+ri,z0-oh],[c,E0+ri,z1+oh],[c+k*(hw+oh),E0-dy,z0-oh],[c+k*(hw+oh),E0-dy,z1+oh],[k,1,0],{sag,wk,gr:duzy?.13:.07});if(cegly&&duzy)okap(pt);if(k>0)P0=pt;
   for(const u of [0,1])for(const v of [0,.5]){const p=pt(u,v),q=pt(u,v+.5),zz=p[2]+(u?.04:-.04),b=add(new THREE.BoxGeometry(.1,.25,Math.hypot(q[0]-p[0],q[1]-p[1])+.06),dabC,(p[0]+q[0])/2,(p[1]+q[1])/2-.03,zz);b.lookAt(p[0],p[1]-.03,zz)}}
  for(const [z,sg] of bezTylu?[[z1,1]]:[[z0,-1],[z1,1]]){const w=wk*1.05,mk=k=>[c+k*hw/2,E0+ri/2-w,z];kitTri(gp,[x0,E0,z],[x1,E0,z],mk(1),[0,0,sg]);kitTri(gp,[x0,E0,z],mk(1),mk(-1),[0,0,sg]);kitTri(gp,mk(-1),mk(1),[c,E0+ri-.05,z],[0,0,sg])}mesh(pts,m);mesh(gp,mS);
  const n=duzy?4:1;for(let i=0;i<n;i++){const p=P0(i/n,0),q=P0((i+1)/n,0);if(cegly&&duzy)gasiory([c,p[1]+.07,p[2]],[c,q[1]+.07,q[2]]);else{const b=add(new THREE.BoxGeometry(.18,.18,Math.hypot(q[2]-p[2],q[1]-p[1])+.05),dabC,c,(p[1]+q[1])/2-.02,(p[2]+q[2])/2);b.lookAt(c,q[1]-.02,q[2])}}};
 const czterospad=(E0,ri,m,oh)=>{const a=bw/2+oh,b=bd/2+oh,k=Math.max(0,b-a),T=E0+ri,y0=E0-oh*ri/Math.min(a,b),pts=[],r0=[cx,T,cz-k],r1=[cx,T,cz+k],C=[[cx-a,y0,cz-b],[cx+a,y0,cz-b],[cx+a,y0,cz+b],[cx-a,y0,cz+b]];
  const op={wk:KIT_WKL(ri)},P=[kitPolac(pts,r0,r1,C[0],C[3],[-1,1,0],op),kitPolac(pts,r0,r1,C[1],C[2],[1,1,0],op),kitPolac(pts,r0,r0,C[0],C[1],[0,1,-1],op),kitPolac(pts,r1,r1,C[3],C[2],[0,1,1],op)];mesh(pts,m);
  if(cegly){for(const q of P)okap(q);const w=p=>[p[0],p[1]+.06,p[2]];if(k>.3)gasiory(w(r0),w(r1));for(const [q,u] of [[P[2],0],[P[2],1],[P[3],0],[P[3],1]])for(let i=0;i<3;i++)gasiory(w(q(u,i/3)),w(q(u,(i+1)/3)))}
  return P[3]};
 // lukarna na polaci: front w pionie, okno z ramka
 const lukarna=(x,y,z,sk)=>{kitCzesc(g,'lukarna',x,y,z,{sx:sk,sy:sk,sz:sk,mat:Object.assign({tynk:kitMatCz(s.tynk,s.tc)},dachCz)});okno(x,y+.62*sk,z+.03,0,.8*sk,.72*sk)};
 const narozniki=(x0,x1,z0,z1,y)=>{kitCzesc(g,'naroznik',x1,y,z1);kitCzesc(g,'naroznik',x0,y,z1,{ry:-Math.PI/2});kitCzesc(g,'naroznik',x1,y,z0,{ry:Math.PI/2});kitCzesc(g,'naroznik',x0,y,z0,{ry:Math.PI})};
 const portal=(x,z,h)=>kitCzesc(g,'portal',x,0,z,{sx:h/2.4,sy:h/2.4});
 // tafla malowana na scianie: srodek (x,y,z), obrot ry; zwraca nic, proporcje z KIT_SCIANA
 const tafla=(k,x,y,z,ry,w,h)=>{const a=KIT_SCIANA[k][1];w=Math.min(w,(h||w/a)*a);h=w/a;const q=surowo(new THREE.PlaneGeometry(w,h),kitObrazMat(k,s.spal&&/^(drzwi|wrota|klapa)/.test(k)?0x7c7068:0),x,y,z,0,ry||0,0);q.castShadow=false;return[w,h]};
 const okno=(x,y,z,ry,w,h)=>{const lit=!s.spal&&swieci(x,y+z),maly=Math.max(w,h||w)<=.66,k=!lit?'okno_ciemne':maly?'okienko':kitLos(x,z+y)<.5?'okno_1':'okno_2',[w1,h1]=tafla(k,x,y,z,ry,w,h);
  if(lit&&NB_WIN){const n=[Math.sin(ry||0),Math.cos(ry||0)],q=surowo(new THREE.PlaneGeometry(w1*1.7,h1*1.6),winSpillMat(),x+n[0]*.012,y-h1*.2,z+n[1]*.012,0,ry||0,0);q.castShadow=q.receiveShadow=false}};
 const drzwi=(k,x,y0,z,h)=>tafla(k,x,y0+h/2,z,0,h*KIT_SCIANA[k][1],h);
 /* szkielet jak w prawdziwym domu z muru pruskiego: slupy narozne, podwalina i oczep, rygle pod i nad oknem, w skrajnych polach zastrzaly; wo=[srodek okna, pol wysokosci] */
 const szkielet=(len,h0,h1,pos,ry,n,okna,wo)=>{const t=.14,sw=len/n,p0=pos(0);for(const y of [h0+.08,h1-.08])B(len+.08,.16,t+.02,dabC,p0[0],y-.08,p0[1],ry);
  for(let k=0;k<=n;k++){const [x,z]=pos(-len/2+sw*k),c=k===0||k===n?.21:t;B(c,h1-h0,c,dabC,x,h0,z,ry)}
  for(let k=0;k<n;k++){const [x,z]=pos(-len/2+sw*(k+.5));
   if(okna&&okna.includes(k)){const lo=wo[0]-wo[1]-.07,hi=wo[0]+wo[1]+.07;if(lo-h0>.25)B(sw-t,.12,t,dabC,x,lo-.06,z,ry);if(h1-hi>.3)B(sw-t,.12,t,dabC,x,hi-.06,z,ry);continue}
   if(k===0||k===n-1){const sg=k===0?1:-1,L=Math.hypot(sw,h1-h0),q=add(new THREE.BoxGeometry(t,L,t),dabC,x,(h0+h1)/2,z,0,ry||0,0);q.rotateZ(sg*Math.atan2(sw,h1-h0))}
   B(sw-t,.12,t,dabC,x,(h0+h1)/2-.06,z,ry)}};
 const pole=(len,n,k)=>-len/2+len*(k+.5)/n,prawa=dz=>t=>[bx+bw+.07,cz+dz-t],lewa=dz=>t=>[bx-.07,cz+dz+t];
 const komin=(x,z,y0,top,w)=>{const f=w/.66;kitCzesc(g,'komin',x,top,z,{sx:f,sz:f,sy:Math.max(1,(top-y0)/3.8)});if(jasno>0)(W.kitDym||(W.kitDym=[])).push([x,top+.5,z,w>.7?1.3:1])};
 const swiatlo=(x,z,m,y)=>{if(jasno>0)W.LSRC.push({col:0xffb866,base:m*jasno,dist:4.6,x,y:y||1.5,z,kind:'fire',ph:x*1.7})};
 if(typ!=='szopa')B(bw-.2,.07,bd-.2,kitMat('podloga'),cx,0,cz);/* widac ja, gdy dom chowa sie do podmurowki */

 if(typ==='kamienica'){const F1=2.45,J=.45,G=F1+.06,nf=bw>=6?5:4,wf=bw>=6?[1,3]:[1,2],fr=front+J;E=F1+2.25*s.h;rise=bw*.52*s.r;przod=1.5;
  B(bw,F1,bd,mur,cx,0,cz);narozniki(bx,bx+bw,bz,front,F1-.05);B(bw-.06,E-F1,bd+J-.06,tynk,cx,F1,cz+J/2);B(bw+.1,.2,.3,dabC,cx,F1-.1,fr-.1);for(let i=1;i<nf*2;i++)B(.16,.17,.62,dabC,bx+bw*i/(nf*2),F1-.25,front+.14);
  const lo=G+.065,hi=E-.115,Hp=Math.min(.82,hi-lo-.16),yp=(lo+hi)/2-.02;
  if(!s.gladki){szkielet(bw,G,E-.05,t=>[cx+t,fr+.07],0,nf,wf,[yp,Hp/2]);szkielet(bd+J,G,E-.05,prawa(J/2),Math.PI/2,3,[1],[(F1+E)/2,.41]);szkielet(bd+J,G,E-.05,lewa(J/2),-Math.PI/2,3,[1],[(F1+E)/2,.41])}
  wieniec(bw+.18,bd+J+.18,E-.02,cz+J/2);for(const k of [-1,1]){const q=add(new THREE.BoxGeometry(.12,.12,.7),dabC,cx+k*(bw/2-.2),F1-.35,front+.2);q.rotation.x=-.6}
  szczyt(bx,bx+bw,bz,fr,E,rise,dach,tynk,.42);
  if(!s.gladki){const zg=fr+.07,yj=E+Math.max(1.2,rise*.45),f=(yj-E)/rise;if(f<.78){B(bw*(1-f)-.1,.14,.14,dabC,cx,yj-.07,zg);for(const k of [-1,1])B(.13,yj-E,.13,dabC,cx+k*.5,E,zg)}}
  okno(cx-bw*.25,1.3,front+.015,0,.95,.95);for(const k of wf)okno(cx+pole(bw,nf,k),yp,fr-.015,0,Math.min(.76,bw/nf-.25),Hp);okno(cx,E+.72,fr+.012,0,.64);
  okno(bx-.02,(F1+E)/2,cz+J/2,-Math.PI/2,.78,.82);okno(bx+bw+.02,(F1+E)/2,cz+J/2,Math.PI/2,.78,.82);okno(bx+bw+.015,1.3,cz,Math.PI/2,.8,.82);
  if(o.szyld==='kufel'){drzwi('drzwi_luk',cx+bw*.22,0,front+.1,2.05);portal(cx+bw*.22,front+.02,2.05)}else drzwi('drzwi',cx+bw*.22,0,front+.02,2.15);
  if(o.wykusz){const x=cx-bw*.24,z=front+.38;B(1.55,1.04,.8,tynk,x,3.8,z-.35);szczyt(x-.8,x+.8,z-.82,z+.12,4.83,.72,dach,tynk,.13);okno(x,4.32,z+.065,0,.66)}
  if(s.komin)komin(cx+bw*.26,bz+bd*.3,E+rise*.2,E+rise+.55,.62);swiatlo(cx-bw*.3,front+.8,.75);swiatlo(cx+bw*.25,front+.8,.6)}
 else if(typ==='kantor'){const F1=2.6,G=F1+.05,r1=2*s.r,nk=bw>11?2*Math.floor(bw/4)+1:5,wk=Array.from({length:nk-2},(_,i)=>i+1);E=F1+2.3*s.h;rise=r1*1.3;
  B(bw,F1,bd,mur,cx,0,cz);B(bw+.08,.16,bd+.08,ciosy,cx,F1-.08,cz);B(bw-.06,E-F1,bd-.06,tynk,cx,F1,cz);
  const lo=G+.065,hi=E-.115,Hp=Math.min(.8,hi-lo-.16),yp=(lo+hi)/2-.02,us=(F1+E)/2;
  if(!s.gladki){szkielet(bw,G,E-.05,t=>[cx+t,front+.07],0,nk,wk,[yp,Hp/2]);szkielet(bd,G,E-.05,prawa(0),Math.PI/2,4,[1,2],[us,.4]);szkielet(bd,G,E-.05,lewa(0),-Math.PI/2,4,[1,2],[us,.4]);szkielet(bw,G,E-.05,t=>[cx-t,bz-.07],Math.PI,nk)}
  else for(const k of [-1,1]){B(.5,E-.1,.3,ciosy,cx+k*(bw/2-.22),0,front+.02);B(.3,E-.1,.5,ciosy,cx+k*(bw/2+.02),0,front-.22)}
  wieniec(bw+.2,bd+.2,E-.02,cz);const PF=czterospad(E+.15,rise,dach,.5);narozniki(bx,bx+bw,bz,front,F1-.05);
  if(bw>7.4)for(const k of bw>11?[-1,1]:[-.8,.8]){const p=PF(.5+k*.2,.62);lukarna(cx+k*bw*.2,p[1]+.1,p[2]+.1,.78)}
  if(!s.bezWiezy){const d0=E+rise-r1;B(1,.9,1,tynk,cx,d0+1.4,cz);add(new THREE.ConeGeometry(.82,.9,4),kitMat('lupek',0x9ab4a8,true),cx,d0+2.75,cz,0,Math.PI/4,0);B(.03,.9,.03,zelazo,cx,d0+3.2,cz)}
  if(nk>5)for(const k of wk){if(k!==(nk-1)/2)okno(cx+pole(bw,nk,k),1.4,front+.015,0,.92)}else for(const k of [-1,1])okno(cx+k*bw*.3,1.4,front+.015,0,.9);for(const k of wk)okno(cx+pole(bw,nk,k),yp,front-.015,0,Math.min(.74,bw/nk-.25),Hp);
  for(const t of [-bd/8,bd/8]){okno(bx-.02,us,cz+t,-Math.PI/2,bd/4-.25,.8);okno(bx+bw+.02,us,cz+t,Math.PI/2,bd/4-.25,.8)}
  B(1.4,F1-.08,.2,ciosy,cx,0,front+.04);drzwi('drzwi',cx,o.schron?.03:.22,front+.156,F1-.36);if(!o.schron)kitCzesc(g,'schody',cx,-.18,front+.18,{sx:.95,sy:.8,sz:.85});
  if(s.komin)komin(cx-bw*.3,bz+bd*.28,E,E+.15+rise*.8+.45,.62);swiatlo(cx-bw*.32,front+.7,.7);swiatlo(cx+bw*.32,front+.7,.7)}
 else if(typ==='szopa'){const sc=kitMat(s.sciana);E=2.9*s.h;rise=bw*.34*s.r;
  B(bw,.5,bd,ciosy,cx,0,cz);B(bw-.06,E-.5,bd-.06,sc,cx,.5,cz);for(const a of [-1,1])for(const b of [-1,1])B(.24,E+.05,.24,dabC,cx+a*(bw/2-.06),0,cz+b*(bd/2-.06));
  wieniec(bw+.12,bd+.12,E-.1,cz);szczyt(bx,bx+bw,bz,front,E,rise,dach,sc,.35);tafla('wrota',cx,1.2,front+.03,0,2.4);tafla('klapa',cx,E+.45,front+.03,0,.9);
  for(const z of [bz+bd*.3,bz+bd*.7]){okno(bx-.02,1.6,z,-Math.PI/2,.66);okno(bx+bw+.02,1.6,z,Math.PI/2,.66)}
  if(o.szyld==='mlot'){const x=bx+bw*.76,z=bz+bd*.38;B(.82,4.85,.78,mur,x,0,z);for(const y of [3.8,4.5])B(.88,.09,.84,zelazo,x,y,z);B(1.02,.18,.98,ciosy,x,4.85,z);if(jasno>0)(W.kitDym||(W.kitDym=[])).push([x,5.25,z,1.5])}}
 else if(typ==='chata'){const LG=.26,NC=9,P0=.55,oh=.55,dX=cx-bw*.18,wX=cx+bw*.24,FD=o.bezGanku?.04:P0-.06,PH=2.2,sc=kitMat(s.spal?'bale_spalone':'dab');E=P0+NC*LG;rise=bw*.55*s.r;przod=o.bezGanku?1:2.2;
  B(bw+.14,P0,bd+.14,mur,cx,0,cz);B(bw-.3,E-P0,bd-.3,ciosy,cx,P0,cz);
  for(let i=0;i<NC;i++){const y=P0+i*LG;for(const z of [bz+.13,front-.13])B(bw+.32,LG-.012,LG,dabJ,cx,y,z);for(const x of [bx+.13,bx+bw-.13])B(LG,LG-.012,bd+.32,dabJ,x,y+LG/2,cz)}
  wieniec(bw+.36,bd+.36,E-.02,cz);szczyt(bx,bx+bw,bz,front,E+.1,rise,dach,s.spal?kitMat('deski',0x6a5e56):kitMat('podloga',0xd8cab8),oh);
  {const th=Math.atan2(rise,bw/2),ry=E+.1+rise,zz=front+oh+.05;for(const k of [1,-1])add(new THREE.BoxGeometry(.12,.9,.1),dabC,cx+k*Math.cos(th)*.4,ry+Math.sin(th)*.4,zz,0,0,k>0?th-Math.PI/2:Math.PI/2-th)}
  if(o.herb)tafla('herb',cx,E+.1+rise*.36-.16,front+.09,0,1.18*KIT_SCIANA.herb[1],1.18);else okno(cx,E+.8,front+.03,0,.62);
  drzwi('drzwi',dX,FD,front+.03,2.15);for(const k of [-1,1])B(.16,2.3,.2,dabC,dX+k*.67,FD,front+.07);B(1.62,.2,.22,dabC,dX,FD+2.18,front+.08);
  okno(wX,1.6,front+.03,0,.95,.95);B(1.2,.12,.16,dabC,wX,1.03,front+.07);B(1.2,.12,.16,dabC,wX,2.06,front+.07);for(const k of [-1,1])B(.12,1.03,.16,dabC,wX+k*.56,1.03,front+.07);
  okno(bx-.03,1.6,cz,-Math.PI/2,.85);okno(bx+bw+.03,1.6,cz,Math.PI/2,.85);
  if(!o.bezGanku){B(bw-.2,FD,1.3,ciosy,cx,0,front+.65);for(let i=0;i<7;i++)B(bw-.28,.07,.18,dabJ,cx,FD-.02,front+.1+i*.19);B(1.5,.27,.4,ciosy,dX,0,front+1.5);
   const zp=front+1.16;for(const k of [-1,1]){const x=cx+k*(bw/2-.28);B(.3,.18,.3,ciosy,x,FD,zp);B(.2,PH,.2,dabC,x,FD,zp);add(new THREE.BoxGeometry(.12,.72,.12),dabJ,x-k*.24,FD+PH-.34,zp,0,0,-k*.73)}
   B(bw-.2,.18,.22,dabC,cx,FD+PH-.1,zp);const y1=E+.35,y2=FD+PH+.12,z2=zp+.32,L=Math.hypot(z2-front,y1-y2);surowo(new THREE.BoxGeometry(bw+.3,.1,L),dach,cx,(y1+y2)/2+.06,(front+z2)/2,Math.atan2(y1-y2,z2-front),0,0)}
  if(s.komin!==0)komin(bx+bw*.8,cz-bd*.15,E-.3,E+.1+rise*.78,.72);swiatlo(dX+.2,front+1.05,.85)}
 else if(typ==='kaplica'){const P0=.5;E=4.1*s.h;rise=bw*.78*s.r;przod=1.6;
  B(bw+.3,P0,bd+.3,ciosy,cx,0,cz);B(bw-.5,.02,bd-.5,kitMat('podloga'),cx,P0,cz);B(bw,E-P0,bd,mur,cx,P0,cz);
  // przypory: schodkowe, po trzy na bok i dwie od frontu
  const przypora=(x,z,dx,dz)=>{for(const [h,t] of [[E*.45,.62],[E*.78,.38]]){const w=.46;B(dx?t:w,h,dz?t:w,ciosy,x+dx*t/2,0,z+dz*t/2)}};
  for(const z of [bz+.35,cz,front-.35]){przypora(bx,z,-1,0);przypora(bx+bw,z,1,0)}for(const k of [-1,1])przypora(cx+k*(bw/2-.3),front,0,1);
  B(bw+.24,.2,bd+.24,ciosy,cx,E-.1,cz);szczyt(bx,bx+bw,bz,front,E+.08,rise,dach,mur,.34);
  // portal z ciosow, drzwi lukowe, okna wysokie i okragla roseta nad portalem
  drzwi('drzwi_luk',cx,.04,front+.13,2.4);portal(cx,front+.06,2.42);kitCzesc(g,'schody',cx,-.4,front+.12,{sx:1.1,sy:.92,sz:.8});
  for(const k of [-1,1])okno(cx+k*bw*.33,2.0,front+.02,0,.72,.8);okno(cx,E+.55,front+.03,0,1.05,1.1);
  for(const z of [bz+bd*.28,bz+bd*.72]){okno(bx-.02,2.3,z,-Math.PI/2,.8,.88);okno(bx+bw+.02,2.3,z,Math.PI/2,.8,.88)}
  // dzwonniczka na kalenicy
  const zw=front-.85,y0=E+rise-.35;B(1.3,.5,1.3,mur,cx,y0,zw);for(const a of [-1,1])for(const b of [-1,1])B(.16,1.25,.16,dabC,cx+a*.48,y0+.5,zw+b*.48);wieniec(1.32,1.32,y0+1.7,zw);
  add(new THREE.ConeGeometry(1.12,1.55,4),dach,cx,y0+2.6,zw,0,Math.PI/4,0);B(.05,.8,.05,zelazo,cx,y0+3.3,zw);B(.34,.05,.05,zelazo,cx,y0+3.75,zw);
  add(new THREE.CylinderGeometry(.16,.3,.46,12),KIT_KOL('zloto',0xb08a40,{emissive:0x2a1c06,specular:0x806020,shininess:30}),cx,y0+1.22,zw);E+=.4;rise+=1.2;swiatlo(cx,front+1,1.05,1.9)}
 else if(typ==='katedra'){/* bazylika: nawa glowna, dwie nizsze nawy boczne, dwie wieze od frontu, kopula na skrzyzowaniu */
  const P0=.45,nw=bw*.42,an=(bw-nw)/2,tw=4.3,EA=4.7,RN=nw*.6,md=kitMat('lupek',0x9ecab4,true),zl=KIT_KOL('zloto',0xb08a40,{emissive:0x2a1c06,specular:0x806020,shininess:30}),wit=(x,y,z,ry,w,h,n)=>{B(w+.34,.2,.3,ciosy,x,y-h/2-.2,z,ry);surowo(new THREE.PlaneGeometry(w,h),kitWitraz(n),x+Math.sin(ry)*.1,y,z+Math.cos(ry)*.1,0,ry,0).castShadow=false},krzyz=(x,y,z,h)=>{B(.1,h,.1,zl,x,y,z);B(h*.55,.1,.1,zl,x,y+h*.58,z)};
  E=8;rise=RN+2.4;przod=1.8;B(bw+.6,P0,bd+.6,ciosy,cx,0,cz);B(nw,E-P0,bd,mur,cx,P0,cz);
  for(const k of [-1,1]){const xa=cx+k*nw/2,xb=cx+k*bw/2,p=[];B(an,EA-P0,bd-.4,mur,(xa+xb)/2,P0,cz-.2);B(an+.2,.24,bd-.2,ciosy,(xa+xb)/2,EA-.12,cz-.2);const za=bz-.3,zb=front,q=[[xa,EA+2.3,za],[xa,EA+2.3,zb],[xb+k*.4,EA,za],[xb+k*.4,EA,zb]];kitTri(p,q[0],q[2],q[3],[k,1,0]);kitTri(p,q[0],q[3],q[1],[k,1,0]);mesh(p,md);
   for(let i=0;i<4;i++){const z=bz+1.4+i*(bd-6)/3;for(const [h,t] of [[EA*.62,.8],[EA*.95,.45]])B(t,h,.6,ciosy,xb+k*t/2,0,z);if(i<3)wit(xb+k*.02,2.7,z+(bd-6)/6,k*Math.PI/2,.95,2.3,i+k)}
   // wieza
   const tx=cx+k*(bw/2-tw/2+.25),tz=front-tw/2+.55,H=11.4;B(tw+.5,.9,tw+.5,ciosy,tx,0,tz);B(tw,H,tw,mur,tx,0,tz);for(const y of [4.5,8.1,H-.15])B(tw+.34,.3,tw+.34,ciosy,tx,y,tz);
   for(const a of [-1,1])for(const b of [-1,1]){B(.62,H,.62,ciosy,tx+a*(tw/2-.2),0,tz+b*(tw/2-.2));B(.5,1.1,.5,ciosy,tx+a*(tw/2-.12),H+.1,tz+b*(tw/2-.12));add(new THREE.ConeGeometry(.42,.9,4),md,tx+a*(tw/2-.12),H+1.6,tz+b*(tw/2-.12),0,Math.PI/4,0)}
   add(new THREE.ConeGeometry(tw*.68,5.4,4),md,tx,H+2.85,tz,0,Math.PI/4,0);krzyz(tx,H+5.4,tz,1.3);const zf=tz+tw/2;wit(tx,6.3,zf,0,1.1,2.3,k+2);for(const a of [-.62,.62]){wit(tx+a,9.9,zf,0,.72,1.9,k+a>0?1:0)}for(const e of [-1,1])wit(tx+e*tw/2,9.9,tz,e*Math.PI/2,.8,1.9,1);
   B(2.1,3,.3,ciosy,tx,0,zf+.12);B(2.5,.24,.44,ciosy,tx,2.96,zf+.14);drzwi('drzwi_luk',tx,.2,zf+.29,2.5);swiatlo(tx,zf+1,.8,1.9)}
  B(nw+.24,.3,bd+.1,ciosy,cx,E-.15,cz);szczyt(cx-nw/2,cx+nw/2,bz,front,E+.1,RN,md,mur,.35);krzyz(cx,E+RN+.1,front+.2,1.4);
  // portal schodkowy z wimperga i rozeta
  for(const [w,h,d1] of [[5,5.1,.5],[4.2,4.6,.85],[3.5,4.1,1.15]])B(w,h,d1,ciosy,cx,0,front+d1/2);{const p=[],f=front+.95;kitTri(p,[cx-2.6,5,f],[cx+2.6,5,f],[cx,7.1,f],[0,0,1]);mesh(p,ciosy);for(const k of [-1,1]){const L=Math.hypot(2.7,2.2),q=surowo(new THREE.BoxGeometry(L,.24,1.1),ciosy,cx+k*1.32,6.12,front+.5,0,0,-k*Math.atan2(2.2,2.7));q.castShadow=true}}
  drzwi('drzwi_luk',cx,.3,front+1.17,3.5);for(let i=0;i<3;i++)B(6.2-i*.5,.13,.62,ciosy,cx,i*.12,front+2.25-i*.45);surowo(new THREE.CircleGeometry(1.62,28),kitWitraz(-1),cx,E+.5,front+.1).castShadow=false;add(new THREE.TorusGeometry(1.7,.17,8,30),ciosy,cx,E+.5,front+.12);
  for(const k of [-1,1])wit(cx+k*(nw/2-1.15),5.4,front+.02,0,.9,2.6,k+1);
  // kopula: beben z pilastrami, czasza z zebrami, latarnia
  const kz=bz+bd*.36,R0=nw*.36,y0=E+RN*.35,y1=E+RN+1.7;add(new THREE.CylinderGeometry(R0,R0,y1-y0,20),mur,cx,(y0+y1)/2,kz);add(new THREE.CylinderGeometry(R0+.3,R0+.3,.34,20),ciosy,cx,y1,kz);for(let i=0;i<10;i++){const a=i/10*6.283;B(.4,y1-y0,.4,ciosy,cx+Math.cos(a)*R0,y0,kz+Math.sin(a)*R0,-a)}
  add(new THREE.SphereGeometry(R0+.12,24,10,0,Math.PI*2,0,Math.PI/2),md,cx,y1+.14,kz);for(let i=0;i<10;i++)add(new THREE.TorusGeometry(R0+.14,.07,5,14,Math.PI/2),zl,cx,y1+.14,kz,0,i/10*6.283,0);add(new THREE.CylinderGeometry(.6,.7,1.3,10),ciosy,cx,y1+R0+.7,kz);add(new THREE.ConeGeometry(.85,1.2,10),md,cx,y1+R0+1.9,kz);krzyz(cx,y1+R0+2.4,kz,1.3);W.kopula=[cx,kz,R0];
  swiatlo(cx,front+2.6,1.5,2.4)}
 else if(typ==='grobowiec'){const P0=.35;E=2.7*s.h;rise=bw*.3*s.r;
  B(bw+.36,P0,bd+.36,ciosy,cx,0,cz);B(bw,E-P0,bd,mur,cx,P0,cz);for(const a of [-1,1])for(const b of [-1,1])B(.6,E-.1,.6,ciosy,cx+a*(bw/2-.2),0,cz+b*(bd/2-.2));B(bw+.44,.26,bd+.44,ciosy,cx,E-.2,cz);
  szczyt(bx-.1,bx+bw+.1,bz-.1,front+.1,E+.06,rise,dach,mur,.2);B(2.2,2.5,.3,ciosy,cx,0,front+.12);B(2.6,.26,.42,ciosy,cx,2.44,front+.14);add(new THREE.BoxGeometry(1.36,2.1,.06),KIT_KOL('otchlan',0x07080c),cx,1.05,front+.28);
  for(let i=0;i<3;i++)B(1.36,.1,.34,ciosy,cx,.3-i*.13,front+.36+i*.3);for(const k of [-1,1])B(.3,.9,.3,mur,cx+k*1.05,0,front+1.05);B(.1,.9,.1,zelazo,cx,E+rise,front+.1);B(.5,.1,.1,zelazo,cx,E+rise+.5,front+.1);swiatlo(cx,front+.9,.95,1.1)}
 else throw Error('zestaw: nieznany typ domu '+typ);
 if(o.szyld)kitSzyld(g,o.szyld,bx+bw+.5,front+(typ==='kamienica'?.75:.35),B,dabC);
 (W.kitDomy||(W.kitDomy=[])).push({x0:bx,z0:bz,x1:bx+bw,z1:front,e:E+.2,r:rise,przod})}
// szyld: malowana deska na wsporniku, buja sie w tickach (kitZycieTick)
function kitSzyld(g,k,x,z,B,mat){B(.14,2.75,.14,mat,x,0,z);const img=IMGS['kt_szyld_'+k];if(!img)return;const S1=1.5,m=new THREE.Mesh(new THREE.PlaneGeometry(S1,S1),cutaway(new THREE.MeshBasicMaterial({map:kitTex(img),color:0xc8beaa,alphaTest:.4,side:THREE.DoubleSide})));
 m.position.set(x+S1*.47,2.86-S1/2,z+.05);m.userData.osobno=true;g.add(m);(W.kitSzyldy||(W.kitSzyldy=[])).push({m,x:m.position.x,y:m.position.y,S:S1,ph:x*1.7});W.LSRC.push({col:0xffc888,base:.5,dist:3,x:x+.7,y:2.1,z:z+.7,kind:'fire',ph:x})}

// ---- 5. mury i ploty: lista odcinkow [x1,z1,x2,z2]; kolizje ustawia mapa
function kitMur(list,kol){let k=7;const rnd=()=>kitLos(++k,1),put=[];
 for(const [x1,z1,x2,z2] of list){const dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz),th=Math.atan2(dz,dx),px=-Math.sin(th),pz=Math.cos(th),at=(a,off)=>[x1+Math.cos(th)*a+px*off,z1+Math.sin(th)*a+pz*off];
  const row=(y0,h0,hv,dep,start,l0,lv)=>{let a0=start;while(a0<L){const l=l0+rnd()*lv,a=Math.max(a0,0),b=Math.min(a0+l,L);a0+=l;if(b-a<.2)continue;const h=h0+rnd()*hv,[x,z]=at((a+b)/2,0);put.push([x,y0+h/2,z,b-a+.01,h,dep+rnd()*.012,-th+(rnd()-.5)*.03,(rnd()-.5)*.02,.84+rnd()*.16])}};
  row(0,.28,.07,.4,0,.55,.5);row(.27,.25,.07,.42,-.1-rnd()*.4,.55,.5);
  let a0=-.2;while(a0<L){const l=.8+rnd()*.5,a=Math.max(a0,0),b=Math.min(a0+l,L);a0+=l;if(b-a<.25)continue;const h=.13+rnd()*.03,[x,z]=at((a+b)/2,(rnd()-.5)*.03);put.push([x,.53+h/2,z,b-a-.012,h,.5+rnd()*.05,-th+(rnd()-.5)*.025,(rnd()-.5)*.02,.88+rnd()*.12])}}
 if(!put.length)return;const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),kitMat('mur',kol||0xd2ccc2),put.length),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();
 put.forEach(([x,y,z,w,h,d,ry,rz,sh],i)=>{m4.compose(new THREE.Vector3(x,y,z),q.setFromEuler(e.set(0,ry,rz,'YXZ')),new THREE.Vector3(w,h,d));im.setMatrixAt(i,m4);im.setColorAt(i,c.setScalar(sh))});
 im.instanceColor.needsUpdate=true;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;im.name='zestaw-mur';ROOT.add(im)}
// plot z ciosanych belek: slupy z ostrym czubkiem, trzy zerdzie na przeslo; bramy: [x,z,szerokosc]
function kitPlot(list,bramy,spal){const P=[],Nn=[],U=[],m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();let k=0;const rnd=()=>kitLos(++k,2);
 const put=(geo,x,y,z,rx,ry,rz)=>{m4.compose(new THREE.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz,'YXZ')),new THREE.Vector3(1,1,1));const g=geo.index?geo.toNonIndexed():geo;g.applyMatrix4(m4);for(const [A0,n] of [[P,'position'],[Nn,'normal'],[U,'uv']])A0.push(...g.attributes[n].array)};
 const belka=(w,h,d)=>{const b=new THREE.BoxGeometry(w,h,d),f=kitBelkaFaz(b)||b;kitBelkaUV(f);return f};
 for(const [x1,z1,x2,z2] of list){const dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz),a=-Math.atan2(dz,dx),n=Math.max(1,Math.round(L/1.8)),nx=Math.sin(-a),nz=Math.cos(-a),at=t=>[x1+dx*t,z1+dz*t];
  for(let i=0;i<=n;i++){const [x,z]=at(i/n),h=1.22+rnd()*.18,tx=(rnd()-.5)*.07,tz=(rnd()-.5)*.07;put(belka(.17,h,.17),x,h/2-.05,z,tx,a,tz);const c=new THREE.ConeGeometry(.12,.26,4);c.rotateY(Math.PI/4);put(c,x-Math.sin(tz)*h*.5,h+.08,z+Math.sin(tx)*h*.5,tx,a,tz)}
  for(let i=0;i<n;i++){const [xa,za]=at(i/n),[xb,zb]=at((i+1)/n),sl=L/n+.28,cx=(xa+xb)/2+nx*.11,cz=(za+zb)/2+nz*.11;for(const [j,hh] of [[0,.38],[1,.74],[2,1.06]]){let y=hh+(rnd()-.5)*.06,r=(rnd()-.5)*.05;if(j===0&&rnd()<.14){y=.22;r=(rnd()<.5?1:-1)*.24}put(belka(sl,.1,.09),cx,y,cz,0,a,r)}}}
 for(const [x,z,w] of bramy||[]){for(const s of [-1,1]){const h=2.55;put(belka(.24,h,.24),x+s*w/2,h/2-.05,z,0,0,0);put(new THREE.BoxGeometry(.4,.2,.4),x+s*w/2,.05,z,0,0,0);put(belka(.12,.7,.12),x+s*(w/2-.3),2.05,z,0,0,s*.7)}put(belka(w+.9,.22,.26),x,2.55,z,0,0,0);put(belka(w+.5,.16,.2),x,2.78,z,0,0,0)}
 if(!P.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
 const m=new THREE.Mesh(g,kitBelkaMat(spal));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.name='zestaw-plot';ROOT.add(m)}

// ---- 6. podloze: ciagla siatka z malowanych tekstur
/* typy: {kafel:{img,u (pol na powtorzenie),kol,obrot}}; nakladki: [{kafle:[..],img,u,kol,zasieg,plamy}] rysowane na sasiednich nawierzchniach z postrzepionym brzegiem;
   brzeg: kafle, ktore schodza lagodnie pod wode (naturalny brzeg); woda: kafel wody. Cien przy scianach i wilgoc przy wodzie sa w kolorach wierzcholkow, wiec nie ma skokow po kaflach */
function kitGlad(a,b,x){const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function kitOdl(X,Z,r,jest){let d=r+1;for(let z=Math.floor(Z)-r-1;z<=Z+r;z++)for(let x=Math.floor(X)-r-1;x<=X+r;x++){if(!jest(x,z))continue;const dx=Math.max(x-X,0,X-x-1),dz=Math.max(z-Z,0,Z-z-1),q=Math.hypot(dx,dz);if(q<d)d=q}return d}
function kitSzum(x,y){const h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=h(ix,iy),b=h(ix+1,iy),c=h(ix,iy+1),d=h(ix+1,iy+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const kitFbm=(x,y,s)=>.62*kitSzum(x*.3+s,y*.3)+.38*kitSzum(x*.85+s*3,y*.85+7);
function kitPodloze({typy,nakladki=[],brzeg=[],woda=45,glebia=.62,sciany=[48],domyslny,zakres}){const map=W.map,NB4=4,plytko=Array.isArray(woda),/* woda [kody] + mala glebia = brod: da sie przez niego przejsc */toWoda=t=>plytko?woda.includes(t):t===woda,[X0,Z0,X1,Z1]=zakres||[0,0,MW,MH],
 kaf=(x,y)=>{if(x<0||y<0||x>=MW||y>=MH)return -1;let t=map[y*MW+x];if(t===31||t===27)t=W.under[y*MW+x]||domyslny;if(sciany.includes(t))t=W.under[y*MW+x]||domyslny;return t},
 mokro=(x,z)=>toWoda(kaf(x,z)),mur=(x,z)=>x>=0&&z>=0&&x<MW&&z<MH&&sciany.includes(map[z*MW+x]),brz=new Set(brzeg),ladN=(x,z)=>brz.has(kaf(x,z)),tone=new THREE.Color();
 // odcien w punkcie: lagodna zmiennosc, wilgoc przy wodzie, cien pod sciana
 const ton=(X,Z,kol,blisko,jas)=>{const sh=.93+.05*Math.sin(X*.31+Z*.17)+.04*Math.cos(Z*.53-X*.12)+(kitSzum(X*.21+5,Z*.21)-.5)*.14,n=Math.sin(X*1.37+Z*.71)*.5+Math.cos(Z*1.13-X*.59)*.5;
  const wet=blisko&1?1-kitGlad(0,2.6,kitOdl(X,Z,3,mokro)+n*.45):0,wal=blisko&2?1-kitGlad(0,1.5,kitOdl(X,Z,2,mur)+n*.25):0;
  tone.setHex(kol).multiplyScalar(sh*(1-.34*wet)*(1-.4*wal)*(jas||1));tone.r*=1-.06*wet;tone.b*=1+.04*wet;return tone};
 const flagi=new Uint8Array(MW*MH);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let f=0;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){if(mokro(x+a,y+b))f|=1;if(mur(x+a,y+b))f|=2;if(ladN(x+a,y+b)&&Math.abs(a)<=2&&Math.abs(b)<=2)f|=4}flagi[y*MW+x]=f}
 // wysokosc: przy naturalnym brzegu grunt schodzi pod lustro wody, wiec linia brzegu sama wychodzi nieregularna
 // linia brzegu z usrednionej okolicy (promien 1.8 pola), wiec schodki siatki zamieniaja sie w lagodny luk
 const PROB=[];for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(i*i+j*j<=17)PROB.push([i*.44,j*.44,1.25-Math.hypot(i,j)/4.6]);const PSUM=PROB.reduce((a,p)=>a+p[2],0);
 const wys=(X,Z)=>{let s=0;for(const [a,b,w] of PROB)if(mokro(Math.floor(X+a),Math.floor(Z+b)))s+=w;const d=(.5-s/PSUM)*2.7+(kitSzum(X*.9,Z*.9)-.5)*.7;return -glebia*(1-kitGlad(-1.1,.62,d))};
 W.kitBrzeg=(X,Z)=>{for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const x=Math.floor(X+a*.9),z=Math.floor(Z+b*.9),t=kaf(x,z);if(t!==-1&&!toWoda(t)&&!brz.has(t))return -9}return wys(X,Z)};/* przy pomoscie i nabrzezu woda dochodzi do krawedzi */
 const siatki=new Map(),dodaj=(klucz,f,x,y,n,h,alfa,jest)=>{let s=siatki.get(klucz);if(!s)siatki.set(klucz,s={f,pos:[],uv:[],col:[],idx:[]});const b=s.pos.length/3;
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){let X=x+i/n,Z=y+j/n;/* nakladka zachodzi na wlasna nawierzchnie, zeby na styku nie bylo ciemnej kreski */if(jest){if(!i&&jest(x-1,y))X-=.06;if(i===n&&jest(x+1,y))X+=.06;if(!j&&jest(x,y-1))Z-=.06;if(j===n&&jest(x,y+1))Z+=.06}const c=ton(X,Z,f.kol,flagi[y*MW+x],f.jas);s.pos.push(X,h?h(X,Z)+(f.y||0):f.y||0,Z);s.uv.push((f.obrot?Z:X)/f.u,-(f.obrot?X:Z)/f.u);s.col.push(c.r,c.g,c.b);if(alfa)s.col.push(alfa(X,Z))}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=b+j*(n+1)+i,c=a+n+1;if(alfa){const C=s.col,q=k=>C[k*4+3];if(q(a)+q(a+1)+q(c)+q(c+1)===0)continue}s.idx.push(a,c,c+1,a,c+1,a+1)}};
 for(let y=Z0;y<Z1;y++)for(let x=X0;x<X1;x++){const t=kaf(x,y),fl=flagi[y*MW+x],nat=(fl&1)&&(fl&4);
  if(toWoda(t)){if(nat||plytko)dodaj('dno',{img:typy.dno.img,u:typy.dno.u,kol:typy.dno.kol},x,y,NB4,wys);continue}
  if(typy[t]===null)continue;/* 'pod': nawierzchnia pod plama = najblizszy inny kafel; sama plama to nakladka 'miekko' */let t0=t;if(typy[t]==='pod'){t0=domyslny;pod:for(let r=1;r<9;r++)for(const [dx,dz] of [[0,-r],[r,0],[0,r],[-r,0],[r,r],[-r,r],[r,-r],[-r,-r]]){const q=kaf(x+dx,y+dz);if(q!==-1&&q!==t&&typy[q]&&typy[q]!=='pod'){t0=q;break pod}}}const f=typy[t0]||typy[domyslny];dodaj('t'+t0,f,x,y,brz.has(t)&&nat?NB4:fl&3?2:1,brz.has(t)&&nat?wys:null)}
 nakladki.forEach((f,ni)=>{const S0=new Set(f.kafle),jest=(x,z)=>S0.has(kaf(x,z)),R=Math.ceil(f.zasieg)+2;f.y=.004+ni*.003;
  for(let y=Z0;y<Z1;y++)for(let x=X0;x<X1;x++){const t=kaf(x,y);if(t===-1||toWoda(t)&&!(f.na&&f.na.includes(t)&&flagi[y*MW+x]&4)||!toWoda(t)&&(!typy[t]||typy[t].twarda))continue;const self=S0.has(t);if(self&&!f.plamy&&!f.miekko||f.na&&!f.na.includes(t))continue;if(!self&&(f.tylkoWewn||kitOdl(x+.5,y+.5,R,jest)>f.zasieg*1.6+1.5))continue;const nat=(brz.has(t)||toWoda(t))&&(flagi[y*MW+x]&5)===5;
   dodaj('n'+ni,f,x,y,NB4,nat?wys:null,(X,Z)=>{const n=kitFbm(X,Z,ni*13+3);if(f.miekko){let a=0,w=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const x0=Math.floor(X)+i,z0=Math.floor(Z)+j,q=Math.exp(-((x0+.5-X)**2+(z0+.5-Z)**2)/1.15);w+=q;if(jest(x0,z0))a+=q}return kitGlad(.3,.52,a/w+(n-.5)*.5)}if(f.plamy){const e=f.tylkoWewn?Math.min(1,kitOdl(X,Z,1,(a,b)=>!jest(a,b))/.9):1;return e*f.plamy(kitFbm(X*1.1,Z*1.1,ni*7+5))}return 1-kitGlad(0,f.zasieg*(.45+1.1*n),kitOdl(X,Z,R,jest))},self?null:jest)}});
 for(const [k,s] of siatki){const g=new THREE.BufferGeometry(),nak=k[0]==='n';g.setAttribute('position',new THREE.Float32BufferAttribute(s.pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(s.uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(s.col,nak?4:3));g.setIndex(s.idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,phong({map:kitTex(s.f.img,true),vertexColors:true,shininess:4,specular:0x07090a,...(nak?{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1-+k.slice(1),polygonOffsetUnits:-1-+k.slice(1)}:{})}));
  m.receiveShadow=true;m.frustumCulled=false;if(nak)m.renderOrder=-10+ +k.slice(1);m.name='podloze-'+k;ROOT.add(m)}}
// krawedzie pomostu i nabrzeza: kafel desek -> belka i pale, kafel bruku -> ciosy
function kitNabrzeze(deski=43,woda=45,naturalne=[42]){const M=W.map,t=(x,y)=>{if(x<0||y<0||x>=MW||y>=MH)return woda;const i=y*MW+x;return M[i]===31?W.under[i]:M[i]},K=[],D=[],P=[];
 for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const a=t(x,y);if(a===woda||naturalne.includes(a))continue;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(t(x+dx,y+dy)===woda){(a===deski?D:K).push([x+.5+dx*.45,y+.5+dy*.45,dx]);if(a===deski&&(x+y)%3===0)P.push([x+.5+dx*.55,y+.5+dy*.55])}}
 const lay=(geo,mat,L,h)=>{if(L.length)instanced(geo,mat,L,([x,y,dx])=>{M4.makeRotationY(dx?Math.PI/2:0);M4.setPosition(x,h,y);return M4})};
 lay(new THREE.BoxGeometry(1.01,.8,.24),kitMat('mur',0xb8b2a8),K,-.36);lay(new THREE.BoxGeometry(1,.1,.42),kitMat('mur',0xd2ccc2),K,.05);
 lay(new THREE.BoxGeometry(1.01,.34,.14),kitMat('dab_ciemny',0x9a8878),D,-.12);lay(new THREE.BoxGeometry(1.02,.1,.2),kitMat('dab',0xb8a898),D,.05);
 W.kitPale=P;if(P.length)instanced(new THREE.CylinderGeometry(.13,.16,1.7,8),kitMat('dab_ciemny',0x9a8878),P,([x,y])=>M4.makeTranslation(x,-.1,y))}

// ---- 7. zycie swiata: dym z kominow, bujajace sie szyldy
const KIT_DYM={w:null,p:null,t:0},KIT_DYM_N=30;
function kitZycieTick(dt){const on=W&&S&&W.kitDym&&W.kitDym.length&&GFX.fx>0;KIT_DYM.t+=dt;const t=KIT_DYM.t;
 if(W&&W.kitWrota){const k=S&&S.opening?Math.min(1,(3.4-S.opening)/2.2):0;for(const w of W.kitWrota)w.m.rotation.y=w.s*k*k*(3-2*k)*1.75}
 if(W)for(const f of W.kitFale||[]){const p=f.m.position.x;f.m.position.y=f.y+Math.sin(t*.7+p)*f.k;f.m.rotation.z=Math.sin(t*.53+p)*f.a}
 if(W)for(const s of W.kitSzyldy||[]){const a=Math.sin(t*1.25+s.ph)*.045+Math.sin(t*.53+s.ph*2)*.02;s.m.rotation.z=a;s.m.position.x=s.x+s.S/2*Math.sin(a);s.m.position.y=s.y+s.S/2*(1-Math.cos(a))}
 if(KIT_DYM.w!==W||!on){if(KIT_DYM.p){KIT_DYM.p.parent&&KIT_DYM.p.parent.remove(KIT_DYM.p);KIT_DYM.p.geometry.dispose();KIT_DYM.p.material.dispose();KIT_DYM.p=null}KIT_DYM.w=null;if(!on)return}
 const src=W.kitDym;if(!KIT_DYM.p){const N=src.length*KIT_DYM_N,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));g.setAttribute('aLife',new THREE.BufferAttribute(new Float32Array(N),1));g.setAttribute('aSize',new THREE.BufferAttribute(new Float32Array(N),1));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{uPx:{value:500},uCol:{value:new THREE.Color(0xa4aebb)},uA:{value:.1}},
   vertexShader:'attribute float aLife;attribute float aSize;uniform float uPx;varying float vL;void main(){vL=aLife;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uPx/-mv.z;gl_Position=projectionMatrix*mv;}',
   fragmentShader:'uniform vec3 uCol;uniform float uA;varying float vL;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;if(r>1.)discard;float a=(1.-r*r)*smoothstep(0.,.15,vL)*pow(1.-vL,1.5)*uA;gl_FragColor=vec4(uCol,a);}'});
  const p=new THREE.Points(g,mat);p.frustumCulled=false;p.renderOrder=6;W.group.add(p);KIT_DYM.p=p;KIT_DYM.w=W}
 const g=KIT_DYM.p.geometry,P=g.attributes.position.array,L=g.attributes.aLife.array,Z=g.attributes.aSize.array;KIT_DYM.p.material.uniforms.uPx.value=renderer.domElement.height*cam.projectionMatrix.elements[5]*.5;
 for(let s=0;s<src.length;s++){const [x,y,z,k]=src[s];for(let i=0;i<KIT_DYM_N;i++){const j=s*KIT_DYM_N+i,l=(t*.09/k+i/KIT_DYM_N+s*.37)%1,sw=Math.sin(t*.7+i*1.9+s)*.42*l;P[j*3]=x+l*l*1.6*k+sw;P[j*3+1]=y+l*3.1*k;P[j*3+2]=z+l*.35+sw*.5;L[j]=l;Z[j]=(.75+l*2.6)*k}}
 g.attributes.position.needsUpdate=g.attributes.aLife.needsUpdate=g.attributes.aSize.needsUpdate=true}
