// ===== ZYCIE AZYLU (925): bohaterowie przy ognisku, mieszkancy, zwierzeta
/* Zachowanie mieszkancow i zwierzat przeniesione z Wypraw (0.146-0.231). Stan zyje w W.zy, a obiekty w grupie swiata, wiec znikaja razem z azylem.
   Bohaterowie przy ognisku to zwykle postacie do rozmowy (id 'h_'+klasa); wybrany bohater ma stan 'gone', bo gra nim gracz. */
const ZY_WIERSZ={r:0,k:1,z:2,d:3,m:4,x:5};
// miejsca przy ogniu: [klasa, x, z, strona] (strona 1 = patrzy w prawo); Goran i Milena stoja za ogniem przodem do kamery
const ZY_OGNISKO=[['z',49.1,52.3,1],['d',48.3,54.1,1],['k',50.2,50.8,1],['m',52.9,50.7,1],['r',53.9,52.4,-1],['x',54.7,54.2,-1]];
const zyKlatki=(im,wiersz,roz,rodzaj,ile=4)=>Array.from({length:ile},(_,c)=>procFrame(im,c*roz,wiersz*roz,roz,roz,rodzaj));
function zyArt(k){const key='zy_'+k;if(A[key])return A[key];const im=IMGS[key];if(!im)return null;const jasny=k==='mewa'?[0xb4b8bc,.12]:/^(kot|pies)$/.test(k)?[0x9c9a92,.05]:[0xa09488,.04];
 const R=[0,1,2].map(r=>zyKlatki(im,r,32,'portCrew'));for(const L of R)for(const f of L){f.n.color.setHex(jasny[0]);f.n.emissiveMap=f.n.map;f.n.emissiveIntensity=jasny[1]}return A[key]=R}
function zyBohaterArt(c){const key='boh_'+c;if(A[key])return A[key];const im=IMGS.zy_bohaterowie;if(!im)return null;return A[key]=zyKlatki(im,ZY_WIERSZ[c],64,'npc')}
function zyBohaterowie(w){for(const [c,x,z,f] of ZY_OGNISKO){if(!zyBohaterArt(c))continue;w.npcs.push({id:'h_'+c,boh:c,art:'boh_'+c,name:heroName(c,1),x:x*TS,y:z*TS,face:f,talkR:24,lines:[]});const i=Math.floor(z-.05)*MW+Math.floor(x);if(w.map[i]!==31){w.under[i]=w.map[i];w.map[i]=31}}}
// droga po wolnych polach (przeszukiwanie wszerz i prostowanie)
function zyWolne(x,y){return x>=0&&y>=0&&x<MW&&y<MH&&!SOLID.has(W.map[y*MW+x])}
const zyPunkt=(x,z)=>zyWolne(Math.floor(x),Math.floor(z));
function zyDroga(ax,az,bx,bz){const sx=Math.floor(ax),sy=Math.floor(az),tx=Math.floor(bx),ty=Math.floor(bz);if(!zyWolne(tx,ty))return null;
 const prev=new Map(),k=(x,y)=>y*MW+x,q=[[sx,sy]];prev.set(k(sx,sy),-1);let hit=false;
 for(let h=0;h<q.length&&!hit;h++){const [x,y]=q[h];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,ny=y+dy,nk=k(nx,ny);
   if(prev.has(nk)||!zyWolne(nx,ny))continue;if(dx&&dy&&(!zyWolne(x+dx,y)||!zyWolne(x,y+dy)))continue;prev.set(nk,k(x,y));if(nx===tx&&ny===ty){hit=true;break}q.push([nx,ny])}}
 if(!hit&&!(sx===tx&&sy===ty))return null;
 const pts=[];for(let c=k(tx,ty);c!==-1&&c!==undefined;c=prev.get(c))pts.push([c%MW+.5,Math.floor(c/MW)+.5]);pts.reverse();pts[0]=[ax,az];pts[pts.length-1]=[bx,bz];
 const los=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.2);for(let i=1;i<n;i++){const u=i/n,x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u;for(const [ox,oz] of [[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]])if(!zyPunkt(x+ox,z+oz))return false}return true};
 const out=[pts[0]];let i=0;while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!los(pts[i],pts[j]))j--;out.push(pts[j]);i=j}return out}
// trasy mieszkancow: [x, z, czynnosc?]; latarnik chodzi od latarni do latarni
const ZY_TRASY={
 rybaczka:[[54.6,17.6,1],[58,25.6],[50.4,34.6,1],[45.5,40.6],[41.4,48.8,1],[46,47.6]],
 tragarz:[[42.7,36.7,1],[57.6,33.6],[61.2,18.6,1],[58.5,40.4],[66.4,48.6,1],[58.4,46.6]],
 nosiwoda:[[59.0,52.1,1],[40.4,48.4],[33.2,50.2,1],[45,50.9],[72.6,50.6,1]],
 sieciarz:[[53.9,18.6,1],[57.4,28.2],[47.6,34.6,1],[65.2,34.4,1],[58.6,37.4]]};
let ZY_CIEN=null;
function zyCienMat(){if(ZY_CIEN)return ZY_CIEN;const c=canvas(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.55)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return ZY_CIEN=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false})}
function zyPostac(art,cien=true){const mesh=new THREE.Mesh(geo32,art[1][0].n);mesh.castShadow=false;W.group.add(mesh);let sh=null;if(cien){sh=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),zyCienMat());sh.renderOrder=2;W.group.add(sh)}return{art,mesh,cien:sh}}
function zyBuild(){const Z=W.zy={t:0,ludzie:[],mewy:[],kot:null,pies:null,pts:null},P=AZYL_PLAN,R=rng(5521);
 const lat=P.rekwizyty.filter(r=>r[0]==='latarnia').map(([,x,z,o])=>[x+(o.f?-.55:.55),1.34*SQ,z+.08]);
 const trasy={...ZY_TRASY,latarnik:lat.map(([x,,z])=>{const q=[[x-1.05,z+.35],[x+1.05,z+.35],[x,z+1.1]].find(q=>zyPunkt(q[0],q[1]));return q?[q[0],q[1],1,x]:null}).filter(Boolean)};let nr=0;
 for(const k in trasy){const art=zyArt(k),st=trasy[k].filter(s=>zyPunkt(s[0],s[1]));if(!art||st.length<2)continue;const i=(nr++*2)%st.length;Z.ludzie.push({...zyPostac(art),stops:st,i,x:st[i][0],z:st[i][1],path:null,pi:0,mode:'idle',mt:1+R()*2,face:1,ph:R()*9})}
 // mewy: trzy kraza nad zatoka, dwie siedza na palach pomostu
 Z.pale=(W.kitPale||[]).filter(p=>p[1]<30).map(([x,z])=>[x,.75,z]);const am=zyArt('mewa');
 if(am)for(let i=0;i<5;i++){const g={...zyPostac(am,false),ph:R()*9,face:1,post:-1,fl:R()*5,nf:3+R()*5,land:12+R()*25};zyOrbita(g,R);const n=i===3?3:Z.pale.length-4;if(i<3||!Z.pale[n]){g.mode='fly';g.a=R()*6.28}else{const p=Z.pale[n];Object.assign(g,{mode:'perch',post:n,x:p[0],y:p[1],z:p[2],pt:20+R()*30,pz:0,pose:0,face:R()<.5?1:-1})}Z.mewy.push(g)}
 const ak=zyArt('kot');if(ak)Z.kot={...zyPostac(ak),x:50.1,z:54.5,ph:R()*5,face:1};
 const ap=zyArt('pies');if(ap){const st=[[36.6,48.8],[43.4,49.4],[50.2,48.6],[58.2,48.8],[66.6,48.9]].filter(s=>zyPunkt(s[0],s[1]));if(st.length>1)Z.pies={...zyPostac(ap),stops:st,i:0,dir:1,x:st[0][0],z:st[0][1],path:null,pi:0,mode:'idle',mt:2,st:0,face:1}}
 // cmy przy kloszach i iskry nad ogniskiem
 Z.lat=lat;const NM=lat.length*3,NS=26,N=NM+NS,g=new THREE.BufferGeometry();for(const [n,s] of [['position',3],['aCol',3],['aA',1],['aSize',1]])g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(N*s),s));
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,uniforms:{uPx:{value:500}},
  vertexShader:'attribute vec3 aCol;attribute float aA;attribute float aSize;uniform float uPx;varying vec3 vC;varying float vA;void main(){vC=aCol;vA=aA;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(1.5,aSize*uPx/-mv.z);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(vC*(1.-r*r)*vA,1.);}'});
 const p=new THREE.Points(g,mat);p.frustumCulled=false;p.renderOrder=8;W.group.add(p);Z.pts=p;Z.ns=NS}
function zyOrbita(g,R){g.cx=52+(R()-.5)*18;g.cz=17+(R()-.5)*8;g.rx=4+R()*6;g.rz=2+R()*3;g.h=3.4+R()*2.2;g.w=(R()<.5?-1:1)*(.16+R()*.1)}
function zyLudzieTick(m,dt,t,hx,hz){const near=Math.hypot(hx-m.x,hz-m.z)<1.5;let row=1,fi=Math.floor(t*2.2+m.ph)%4;
 if(m.mode==='walk'){if(near)m.face=hx>=m.x?1:-1;else{const tg=m.path[m.pi],dx=tg[0]-m.x,dz=tg[1]-m.z,d=Math.hypot(dx,dz),st=1.35*dt;
   if(d<=st){m.x=tg[0];m.z=tg[1];m.pi++;if(m.pi>=m.path.length){const s=m.stops[m.i];m.mode=s[2]?'act':'idle';m.mt=s[2]?4.2:1.5+Math.random()*3;if(s[3]!==undefined)m.face=s[3]>=m.x?1:-1}}
   else{m.x+=dx/d*st;m.z+=dz/d*st;if(Math.abs(dx)>.05)m.face=dx>0?1:-1}row=0;fi=Math.floor(t*6.5+m.ph)%4}}
 else{m.mt-=dt;if(m.mode==='act'){row=2;fi=Math.max(0,Math.min(3,Math.floor((1-m.mt/4.2)*4)))}if(near&&m.mode==='idle'){m.face=hx>=m.x?1:-1;m.mt=Math.max(m.mt,.8)}
  if(m.mt<=0){if(m.mode==='act'){m.mode='idle';m.mt=1+Math.random()*1.5}else{for(let q=0;q<m.stops.length;q++){m.i=(m.i+1)%m.stops.length;const s=m.stops[m.i],p=zyDroga(m.x,m.z,s[0],s[1]);if(p&&p.length>1){m.path=p;m.pi=1;m.mode='walk';break}}if(m.mode!=='walk')m.mt=2}}}
 setFrame(m.mesh,m.art[row][fi]);m.mesh.position.set(m.x,npcLift(m.mesh),m.z);m.mesh.scale.set(m.face,SQ,1);m.cien.position.set(m.x,.035,m.z);m.cien.scale.set(1.1,1,.65)}
function zyMewaTick(g,Z,dt,t,hx,hz){let row=1,fi=0,s=.62;
 if(g.mode==='fly'){g.a+=g.w*dt;const dx=-Math.sin(g.a)*g.rx*g.w;g.x=g.cx+Math.cos(g.a)*g.rx;g.z=g.cz+Math.sin(g.a)*g.rz;g.y=g.h+Math.sin(t*.6+g.ph)*.25;if(Math.abs(dx)>.02)g.face=dx>0?1:-1;
  g.fl-=dt;if(g.fl<-1.3){g.fl=g.nf;g.nf=4+Math.random()*6}const m=g.fl<0;row=m?0:1;fi=m?Math.floor(t*9+g.ph)%4:Math.floor(t*1.1+g.ph)%4;
  g.land-=dt;if(g.land<=0){const i=Z.pale.findIndex((p,i)=>!Z.mewy.some(o=>o.post===i)&&Math.hypot(hx-p[0],hz-p[2])>4);if(i>=0){g.post=i;g.mode='go';g.tg=Z.pale[i];g.then='perch'}else g.land=10}}
 else if(g.mode==='go'){const dx=g.tg[0]-g.x,dy=g.tg[1]-g.y,dz=g.tg[2]-g.z,d=Math.hypot(dx,dy,dz),st=2.4*dt;row=0;fi=Math.floor(t*9+g.ph)%4;if(Math.abs(dx)>.02)g.face=dx>0?1:-1;
  if(d<=st){[g.x,g.y,g.z]=g.tg;if(g.then==='perch'){g.mode='perch';g.pt=20+Math.random()*35;g.pz=0;g.pose=0}else{g.mode='fly';g.land=25+Math.random()*25}}else{g.x+=dx/d*st;g.y+=dy/d*st;g.z+=dz/d*st}}
 else{row=2;s=.5;g.pt-=dt;g.pz-=dt;if(g.pz<=0){g.pose=[0,0,0,1,1,2,3][Math.floor(Math.random()*7)];g.pz=1.2+Math.random()*2.6}fi=g.pose;
  if(Math.hypot(hx-g.x,hz-g.z)<2.4||g.pt<=0){g.post=-1;zyOrbita(g,Math.random);g.a=Math.atan2(g.z-g.cz,g.x-g.cx);g.mode='go';g.then='fly';g.tg=[g.cx+Math.cos(g.a)*g.rx,g.h,g.cz+Math.sin(g.a)*g.rz]}}
 setFrame(g.mesh,g.art[row][fi]);g.mesh.scale.set(g.face*s,SQ*s,1);g.mesh.position.set(g.x,g.mode==='perch'?g.y-.109*SQ*s:g.y-.875*SQ*s,g.z)}
// pies chodzi ulica przed domami, siada i drapie sie; kot lezy przy ogniu i oblizuje sie, a przy bohaterze podnosi glowe
function zyPiesTick(p,dt,t){let row=1,fi=2;
 if(p.mode==='walk'){const tg=p.path[p.pi],dx=tg[0]-p.x,dz=tg[1]-p.z,d=Math.hypot(dx,dz),st=1.05*dt;if(d<=st){p.x=tg[0];p.z=tg[1];p.pi++;if(p.pi>=p.path.length){const siad=Math.random()<.65;p.mode=siad?'siad':'idle';p.st=0;p.zaj=null;p.mt=siad?5+Math.random()*5:.6}}else{p.x+=dx/d*st;p.z+=dz/d*st;if(Math.abs(dx)>.05)p.face=dx>0?1:-1}row=0;fi=Math.floor(t*7)%4}
 else if(p.mode==='siad'){p.st+=dt;p.mt-=dt;if(p.st<.7){row=1;fi=p.st<.35?0:1}else if(p.mt>1.1){const u=p.st-.7;if(!p.zaj)p.zaj=[2+Math.random()*2,Math.random()<.5?0:1];if(u>p.zaj[0]&&u<p.zaj[0]+1.4){row=2;fi=p.zaj[1]}else{row=1;fi=2+Math.floor(t*1.6)%2}}else{row=2;fi=p.mt>.55?2:3}if(p.mt<=0){p.mode='idle';p.mt=.1}}
 else{p.mt-=dt;row=2;fi=2;if(p.mt<=0){let n=p.i+p.dir;if(n<0||n>=p.stops.length){p.dir=-p.dir;n=p.i+p.dir}const s=p.stops[n],q=zyDroga(p.x,p.z,s[0],s[1]);if(q&&q.length>1){p.i=n;p.path=q;p.pi=1;p.mode='walk'}else{p.dir=-p.dir;p.mt=1}}}
 const s=.55;setFrame(p.mesh,p.art[row][fi]);p.mesh.position.set(p.x,npcLift(p.mesh)*s,p.z);p.mesh.scale.set(p.face*s,SQ*s,1);p.cien.position.set(p.x,.035,p.z);p.cien.scale.set(1.05,1,.45)}
function zyKotTick(k,t,hx,hz){const d=Math.hypot(hx-k.x,hz-k.z),s=.47,fi=d<2.2?2:(t+k.ph)%5<3.2?3:2;if(d<2.2)k.face=hx>=k.x?1:-1;setFrame(k.mesh,k.art[2][fi]);k.mesh.scale.set(k.face*s,SQ*s,1);k.mesh.position.set(k.x,.02-.109*SQ*s,k.z);k.cien.position.set(k.x,.035,k.z);k.cien.scale.set(.7,1,.4)}
function azylZycieTick(dt){if(!W||CH!==AZYL||!S)return;if(!W.zy)zyBuild();const Z=W.zy,t=(Z.t+=dt),hx=pl.x/16,hz=pl.y/16;
 for(const m of Z.ludzie)zyLudzieTick(m,dt,t,hx,hz);for(const g of Z.mewy)zyMewaTick(g,Z,dt,t,hx,hz);if(Z.kot)zyKotTick(Z.kot,t,hx,hz);if(Z.pies)zyPiesTick(Z.pies,dt,t);
 if(W.lodka){W.lodka.position.y=-.02+Math.sin(t*1.1)*.03;W.lodka.rotation.z=Math.sin(t*.9)*.03;W.lodka.rotation.x=Math.sin(t*.7+1)*.018}if(W.statek){W.statek.position.y=-.75+Math.sin(t*.6)*.035;W.statek.rotation.z=Math.sin(t*.45)*.006}
 const g=Z.pts.geometry,P=g.attributes.position.array,C=g.attributes.aCol.array,Al=g.attributes.aA.array,Q=g.attributes.aSize.array,[ox,oz]=AZYL_PLAN.srodek;Z.pts.visible=GFX.fx>0;Z.pts.material.uniforms.uPx.value=renderer.domElement.height*cam.projectionMatrix.elements[5]*.5;let j=0;
 Z.lat.forEach(([x,y,z],l)=>{for(let i=0;i<3;i++,j++){const a=t*(1.7+i*.6)+l*2.1+i*2.09,r=.22+.14*Math.sin(t*2.9+i*1.3+l);P[j*3]=x+Math.cos(a)*r;P[j*3+1]=y+.05+Math.sin(t*4.1+i*2+l)*.12;P[j*3+2]=z+Math.sin(a)*r*.7;C[j*3]=1;C[j*3+1]=.88;C[j*3+2]=.62;Al[j]=.55+.45*Math.sin(t*13+i*5+l*3);Q[j]=.09}});
 for(let i=0;i<Z.ns;i++,j++){const l=(t*.42+i/Z.ns)%1,sw=Math.sin(t*2.6+i*2.3)*.3*l;P[j*3]=ox+sw+Math.sin(i*7.1)*.5*(1-l*.5);P[j*3+1]=.7+l*4.2;P[j*3+2]=oz-.1+Math.cos(i*5.3)*.3*(1-l)+sw*.4;C[j*3]=1;C[j*3+1]=.55+.3*(1-l);C[j*3+2]=.18;Al[j]=(1-l)*(1-l)*(.7+.3*Math.sin(t*20+i));Q[j]=.16*(1-l*.6)}
 for(const n in g.attributes)g.attributes[n].needsUpdate=true;zyMorzeTick(hz)}
// szum morza: petla 16 s z dwiema falami liczona raz; glosniej na pomoscie, cicho przy bramie
function zyMorzeTick(hz){if(!AC)return;if(!sfxBuffers.has('zyMorze')){const sr=AC.sampleRate,n=sr*16,b=AC.createBuffer(2,n,sr);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);let br=0,lp=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;br=(br+.02*w)*.996;lp+=(w-lp)*.08;const ph=(i/sr+c*.35)/8%1,sw=Math.pow(Math.sin(Math.PI*Math.min(1,ph/.75)),2)*(ph<.75?1:0);d[i]=(br*3.2*(.25+.75*sw)+lp*.22*Math.pow(sw,3))*.9}const f=Math.floor(sr*.05);for(let i=0;i<f;i++){const k=i/f;d[i]=d[i]*k+d[n-f+i]*(1-k)}}
  sfxBuffers.set('zyMorze',b)}
 loopSnd('zyMorze','zyMorze',.05+.3*Math.max(0,Math.min(1,1-(hz-26)/24)))}
