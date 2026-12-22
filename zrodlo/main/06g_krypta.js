// ===== KRYPTA POD OSADA (925): losowe podziemie z zestawu swiata
/* Przy kazdym zejsciu nowy uklad: sala wejscia, krypty ze spiacymi umarlymi, sala z kociolkiem i sala Echa z jednym wejsciem. Uklad, ktory nie przejdzie
   sprawdzenia (sala bez dojscia, zla brama), jest odrzucany. W kazdej krypcie jedna scenka przy scianie, srodek sal wolny do walki.
   Kafle: 40 posadzka, 41 korytarz, 46 goly grunt z grobami, 21 mur. */
function genKrypta925(){const seed=(Math.random()*2147483647)|0;let w=null;for(let i=0;i<160&&!w;i++)w=genKryptaProba(seed+i*7717,false);return w||genKryptaProba(seed,true)}
function genKryptaProba(seed,byleJaka){const M=mapaNowa(21),r=rng(seed),ri=(a,b)=>a+((r()*(b-a+1))|0),sale=[],sr=R=>[R.x+(R.w>>1),R.y+(R.h>>1)],odl=(a,b)=>{const [p,q]=sr(a),[s,t]=sr(b);return Math.abs(p-s)+Math.abs(q-t)};
 const miesci=R=>R.x>=5&&R.y>=6&&R.x+R.w<=MW-5&&R.y+R.h<=MH-5&&sale.every(o=>R.x+R.w+5<=o.x||o.x+o.w+5<=R.x||R.y+R.h+5<=o.y||o.y+o.h+5<=R.y);
 const losuj=(n,ile,w0,w1,h0,h1,k,war)=>{for(let i=0;i<n&&sale.length<ile;i++){const R={x:0,y:0,w:ri(w0,w1),h:ri(h0,h1),k};R.x=ri(5,MW-5-R.w);R.y=ri(6,MH-5-R.h);if(miesci(R)&&(!war||war(R)))sale.push(R)}};
 losuj(300,1,24,28,17,20,'boss');const B=sale[0];if(!B)return null;losuj(500,2,15,18,11,13,'start',R=>odl(R,B)>54);if(sale.length<2)return null;losuj(1200,10,13,20,10,14,'crypt');if(sale.length<7&&!byleJaka)return null;
 for(const R of sale)M.rect(R.x,R.y,R.x+R.w,R.y+R.h,40);
 // korytarze: 3 pola szerokosci, zalamane pod katem prostym; drzewo rozpinajace i dwie petle
 const kor=new Set(),kop=(x,z)=>{if(x<3||z<3||x>MW-4||z>MH-4)return;if(M.get(x,z)===21){M.set(x,z,41);kor.add(z*MW+x)}};
 const lacz=(a,b)=>{const [x0,z0]=sr(a),[x1,z1]=sr(b),h=(p,q,z)=>{for(let x=Math.min(p,q)-1;x<=Math.max(p,q)+1;x++)for(let d=-1;d<2;d++)kop(x,z+d)},v=(p,q,x)=>{for(let z=Math.min(p,q)-1;z<=Math.max(p,q)+1;z++)for(let d=-1;d<2;d++)kop(x+d,z)};if(r()<.5){h(x0,x1,z0);v(z0,z1,x1)}else{v(z0,z1,x0);h(x0,x1,z1)}};
 const reszta=sale.slice(1),sa=[reszta[0]],poza=reszta.slice(1);while(poza.length){let bi=0,bj=0,bd=1e9;poza.forEach((o,i)=>sa.forEach((t,j)=>{const d=odl(o,t);if(d<bd){bd=d;bi=i;bj=j}}));lacz(poza[bi],sa[bj]);sa.push(poza.splice(bi,1)[0])}
 for(let i=0;i<2;i++){const a=reszta[ri(0,reszta.length-1)],b=reszta[ri(0,reszta.length-1)];if(a!==b)lacz(a,b)}
 // sala Echa: zamurowac przebite korytarze i przekopac jedno wejscie z najblizszej krypty (tam stoi kociolek)
 const pierscien=fn=>{for(let z=B.y-1;z<=B.y+B.h;z++)for(let x=B.x-1;x<=B.x+B.w;x++)if(x<B.x||z<B.y||x>=B.x+B.w||z>=B.y+B.h)fn(x,z)};
 pierscien((x,z)=>{M.set(x,z,21);kor.delete(z*MW+x)});const krypty=sale.filter(R=>R.k==='crypt');if(!krypty.length)return null;const pre=krypty.reduce((a,b)=>odl(a,B)<=odl(b,B)?a:b);pre.k='pre';lacz(pre,B);
 let brama=0;pierscien((x,z)=>{if(M.get(x,z)!==21)brama++});if(!byleJaka&&(brama<3||brama>6))return null;
 // nic nie stoi przy wylotach korytarzy
 const wolne=new Set();for(const i of kor){const x=i%MW,z=(i/MW)|0;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)wolne.add((z+b)*MW+x+a)}
 const pusto=(x,z,p,d)=>{for(let b=Math.floor(z-d);b<=z+.01;b++)for(let a=Math.floor(x-p);a<=x+p-.01;a++)if(M.get(a,b)!==40&&M.get(a,b)!==46||wolne.has(b*MW+a))return false;return true};
 // rekwizyt tylko tam, gdzie jest miejsce; p = polowa szerokosci
 const st=(k,x,z,p,o)=>{if(!pusto(x,z,p,1))return false;M.r(k,x,z,o);return true},swiecznik=(x,z,f)=>st('kandelabr',x,z,.6,{f:!!f,sw:[0xffc070,.95,5.4,1.5]}),kosz=(x,z,f)=>{if(!pusto(x,z,.6,1))return false;M.kosz(x,z,f);return true};
 // schody na powierzchnie w polnocnej scianie
 const schody=(R,exit)=>{const c=R.x+(R.w>>1);for(let o=0;o<R.w;o++)for(const s of [1,-1]){const x=c+s*o;if(x-3<R.x||x+3>R.x+R.w-1)continue;let ok=true;for(let a=-2;a<=2&&ok;a++)for(let b=-3;b<=2;b++)if(b<0?M.get(x+a,R.y+b)!==21:wolne.has((R.y+b)*MW+x+a)){ok=false;break}
  if(!ok)continue;for(let a=-1;a<=1;a++)M.kol(x+a,R.y);M.PROPS.push({k:'schody',x:x+.5,y:R.y+.9,exit});for(let a=-3;a<=3;a++)for(let b=0;b<5;b++)wolne.add((R.y+b)*MW+x+a);return x}return null};
 const S0=sale[1],sx=schody(S0,'start'),bx=schody(B,'boss');if(sx===null||bx===null)return null;
 const sceny=['rzad','groby','kosci','samotny','filar','zbroje','rzad','groby'];for(let i=sceny.length-1;i>0;i--){const j=(r()*(i+1))|0;[sceny[i],sceny[j]]=[sceny[j],sceny[i]]}let nr=0;
 for(const R of sale){const [cx,cz]=sr(R),L=R.x+2,P=R.x+R.w-2,G=R.y+1.4,D=R.y+R.h-1.2;
  if(R.k==='start'){kosz(sx-4.6,G,0);kosz(sx+5.6,G,1);st('kosci',P-.6,D,1.1,{f:1});continue}
  if(R.k==='boss'){for(const [x,z] of [[R.x+5.5,R.y+5.5],[R.x+R.w-5.5,R.y+5.5],[R.x+5.5,R.y+R.h-4.5],[R.x+R.w-5.5,R.y+R.h-4.5]])if(pusto(x,z,.6,1))M.filar(x,z,{h:4.4,r:.5});
   st('posag_a',bx-4.2,G,1,{s:1.25,kol:[[0,0]]});st('posag_a',bx+5.2,G,1,{s:1.25,f:1,kol:[[0,0]]});st('sarkofag',R.x+2.2,cz+1,1.4);st('sarkofag',R.x+R.w-2.2,cz+1,1.4,{f:1});for(const [x,z,f] of [[L,G],[P,G,1],[L,D],[P,D,1]])kosz(x,z,f);continue}
  if(R.k==='pre'){for(const [x,z] of [[cx,cz],[cx-3,cz],[cx+3,cz],[cx,cz+2],[cx,cz-2],[cx-4,cz+2],[cx+4,cz-2]])if(!M.shrines.length&&pusto(x+.5,z+.5,1.6,2)){M.kociolek(x+.5,z+1);break}swiecznik(L,G,0);swiecznik(P,G,1);continue}
  // pierwsza scenka z listy, ktora sie zmiesci; kazda krypta dostaje choc jedno swiatlo
  const ile=()=>M.plan.rek.length+M.plan.filary.length,ogni=()=>M.plan.plomien.length+M.plan.rek.filter(q=>q[3].sw).length,o0=ogni();for(let proba=0;proba<sceny.length;proba++){const p0=ile();scena(sceny[nr++%sceny.length],R,cx,cz,L,P,G,D);if(ile()-p0>1)break}
  if(ogni()===o0)for(const [x,y,f] of [[L,G,0],[P,G,1],[L,D,0],[P,D,1],[L,cz,0],[P,cz,1]])if(kosz(x,y,f))break}
 function scena(s,R,cx,cz,L,P,G,D){if(s==='rzad'){const n=R.w>16?3:2,kr=(R.w-4)/n;for(let i=0;i<n;i++)st('sarkofag',L+kr*(i+.5),G+.4,1.4,{f:i%2===1});for(let i=1;i<n;i++)swiecznik(L+kr*i,G-.1,i%2);if(n<3)swiecznik(P,D,1)}
  else if(s==='groby'){M.kolo(cx,cz,R.w*.42,R.h*.4,46,.35,[40]);for(let i=0;i<4;i++)st(i%2?'krzyz':'nagrobek',cx-R.w*.27+i*R.w*.18,cz-R.h*.16+(i%2)*1.3,.7,{f:i>1});kosz(r()<.5?L:P,G,0)}
  else if(s==='kosci'){const lewo=r()<.5,x=lewo?L+.6:P-.6;st('kosci',x,G+.2,1.1,{f:!lewo});st('czaszki',x+(lewo?2.3:-2.3),G,.8,{f:lewo});kosz(lewo?P:L,G,lewo)}
  else if(s==='samotny'){st('posag_a',cx,G-.1,1,{s:1.15,kol:[[0,0]]});st('sarkofag',cx,G+3.7,1.4);swiecznik(cx-2.4,G+3.4,0);swiecznik(cx+2.4,G+3.4,1)}
  else if(s==='filar'){const f=r()<.5;st('filar_zwalony',f?L+1.4:P-1.4,D-.6,1.6,{f});if(pusto(f?P-1.5:L+1.5,G+2,.6,1))M.filar(f?P-1.5:L+1.5,G+2,{h:4,r:.44});swiecznik(f?P:L,G,!f)}
  else{st('sarkofag',cx,G+.4,1.4);st('zbroja',cx-2.4,G,.7);st('zbroja',cx+2.4,G,.7,{f:1});kosz(L,G,0);kosz(P,G,1)}}
 if(!M.shrines.length&&!byleJaka)return null;
 // dojscie do kazdej sali
 const zly=new Set([21,31,48]),byl=new Uint8Array(MW*MH),stos=[(S0.y+3)*MW+sx];byl[stos[0]]=1;while(stos.length){const i=stos.pop();for(const d of [1,-1,MW,-MW]){const n=i+d;if(byl[n]||zly.has(M.map[n]))continue;byl[n]=1;stos.push(n)}}
 if(!byleJaka)for(const R of sale){const [x,z]=sr(R);let ok=false;for(let b=-2;b<=2&&!ok;b++)for(let a=-2;a<=2;a++)if(byl[(z+b)*MW+x+a]){ok=true;break}if(!ok)return null}
 M.rooms=sale;M.seed=seed;M.idle=[...sr(S0),10,6];M.region=()=>'hall';M.start0(sx+.5,S0.y+3.4);return M}
ATM[9]={amb:0x8a8e9e,ai:1.22,hs:0x98a2b4,hg:0x342c2c,hi:.7,fog:0x12141b,fd:.0092,clear:0x08090d,mi:.26,mc:0xb8c4da,cold:0xdce4f2,warm:0xffe2c4};
DEPTH_CH[9]=[.95,.95,1.35,1.25,1,1.1,0x14161c];GRADE[9]=[[.95,1,1.05],[1.08,1.01,.92],1.02,1.1];ART_LIGHT[9]=[0xffe6c8,1.15,9.5];GRID[9]=[104,91];
function buildKrypta925(I){const sc={m:kitMat('ciosy',0x8c8e90),c:kitMat('granit',0x7c7e84),pil:6};
 mapaBuduj(I,{mur:0x8c8e90,filar:{m:kitMat('granit',0x8c8e96),c:kitMat('ciosy',0xa09ea0)},sciany:{skala:{k:'kt_skala',u:4.8,kol:0x6c6e76},styl:()=>sc,wysoko:4.2},
  podloze:{domyslny:40,brzeg:[],woda:-9,sciany:[48,21],typy:{21:null,40:{img:I.cc0_c5_loch,u:4.6,kol:0xa6a8ac},41:{img:I.kt_bruk,u:3.8,kol:0x8c8e92},46:{img:I.kt_ziemia,u:4.6,kol:0x7c746c}},
   nakladki:[{kafle:[46],img:I.kt_ziemia,u:4.6,kol:0x7c746c,zasieg:1.1,na:[40]},{kafle:[40,41],img:I.kt_ziemia,u:4.6,kol:0x5e5a56,zasieg:1,tylkoWewn:1,plamy:n=>kitGlad(.54,.72,n)*.6}]},
  bryly:()=>{for(const p of W.PROPS)if(p.exit){const x=p.x,z=p.y,g=kitKawal(x,z);kitCzesc(g,'portal',x,0,z-.72,{sx:1.12,sy:1.12,mat:{ciosy:kitMatCz('ciosy',0xa4a6ac)}});kitCzesc(g,'schody',x,-.12,z-.6,{sx:1.15,sy:.9,sz:.95,mat:{ciosy:kitMatCz('ciosy',0xa4a6ac)}});
   const q=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.5),phong({color:0x0c1016,emissive:0x16273a,emissiveIntensity:1}));q.position.set(x,1.3,z-.74);g.add(q);W.LSRC.push({col:0x8cc4ff,base:1.3,dist:7,x,y:1.8,z:z+.5,kind:'rune',ph:x%9})}}})}
MAPY[9]={gen:genKrypta925,buduj:buildKrypta925};
