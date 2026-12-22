// Shared sheets keep identical proportions in the village, city, forge and crypt.
const SURFACE_TIME={value:0};
const FOLIAGE_MOTION={value:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1};
function foliageWind(fr){for(const m of [fr.n,fr.d]){if(!m)continue;const previous=m.onBeforeCompile;m.onBeforeCompile=sh=>{previous.call(m,sh);sh.uniforms.uFoliageTime=SURFACE_TIME;sh.uniforms.uFoliageMotion=FOLIAGE_MOTION;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uFoliageTime;uniform float uFoliageMotion;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat windPhase=0.;\n#ifdef USE_INSTANCING\nwindPhase=instanceMatrix[3].x*.37+instanceMatrix[3].z*.21;\n#endif\ntransformed.x+=sin(uFoliageTime*.65+windPhase)*pow(max(position.y,0.)*.18,2.)*.075*uFoliageMotion;')};m.customProgramCacheKey=()=> 'nightbrand-foliage-'+m.type}}
function liquidMat(options,kind=0){const m=phong(options);m.onBeforeCompile=sh=>{sh.uniforms.uFlow=SURFACE_TIME;sh.uniforms.uLiquid={value:kind};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vLiquid;').replace('#include <project_vertex>','#include <project_vertex>\nvec4 lp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nlp=instanceMatrix*lp;\n#endif\nvLiquid=(modelMatrix*lp).xz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vLiquid;uniform float uFlow;uniform float uLiquid;').replace('#include <dithering_fragment>',`float drift=sin(vLiquid.x*4.8+vLiquid.y*2.1+uFlow*.65)+sin(vLiquid.y*7.1-vLiquid.x*1.3-uFlow*.9);
    float glint=pow(max(0.,sin(vLiquid.x*9.+vLiquid.y*5.+sin(vLiquid.y*2.+uFlow*.45))),12.);
    if(uLiquid>1.5){float w1=sin(vLiquid.x*3.1+vLiquid.y*1.7+uFlow*.8),w2=sin(vLiquid.y*4.3-vLiquid.x*2.2-uFlow*.6);
    float n=sin(vLiquid.x*11.3+w1*2.1)*sin(vLiquid.y*9.7-w2*1.9+uFlow*.7)*sin((vLiquid.x+vLiquid.y)*5.3+uFlow*.37);
    gl_FragColor.rgb+=vec3(.08,.10,.13)*pow(max(0.,n),9.)*.9+vec3(.006,.009,.013)*(w1+w2);}else
    gl_FragColor.rgb+=uLiquid>.5?vec3(.065,.025,.008)*(drift*.25+.4):vec3(.035,.055,.07)*(glint*.55+drift*.12);
    #include <dithering_fragment>`)};m.customProgramCacheKey=()=> 'nightbrand-liquid-'+kind;return m}
const groundFxGeo=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const groundShadowMat=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,opacity:.72,depthWrite:false,color:0x0c0912});
const groundGlowTex=(()=>{const c=canvas(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.8)');r.addColorStop(.38,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);const t=texFrom(c);t.magFilter=t.minFilter=THREE.LinearFilter;return t})();
const groundGlowMat=new THREE.MeshBasicMaterial({map:groundGlowTex,transparent:true,opacity:.14,depthWrite:false,blending:THREE.AdditiveBlending});
// Runda 257: lun nad zrodlami swiatla (billboard ku kamerze, addytywny); haloGeo tworzone leniwie, bo PITCH jest zdefiniowane pozniej
let haloGeo=null;const haloMat=new THREE.MeshBasicMaterial({map:groundGlowTex,transparent:true,opacity:.45,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,fog:false}),coreMat=new THREE.MeshBasicMaterial({map:groundGlowTex,transparent:true,opacity:.55,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,fog:false});
const HALO_KINDS=['fire','shrine','rune','npc','stone','merchant','rot'];
const PROP_FEET=new WeakMap();
const PROP_RAWB=new WeakMap(); // surowy dol nieprzezroczystej czesci sprite'a (ulamek wysokosci od gory)
function propFoot(image){if(!image)return null;/* 23.11.2026: tekstura jeszcze bez obrazka (wczytywana w tle) */if(PROP_FEET.has(image))return PROP_FEET.get(image);if(!image.getContext)return null;const W=image.width,H=image.height,d=image.getContext('2d').getImageData(0,0,W,H).data;let bottom=-1,top=-1;const w=new Float32Array(H);for(let y=0;y<H;y++){let c=0;for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>=128)c++;w[y]=c;if(c){bottom=y;if(top<0)top=y}}
 let foot=bottom<0?null:(bottom+1)/H;if(foot!==null)PROP_RAWB.set(image,{b:foot,t:top/H});
 // runda 301: rekwizyt z okragla podstawa (kopczyk, cokol, tarcza ziemi) stoi srodkiem podstawy na ziemi, nie jej przednia krawedzia: kotwica w najszerszym wierszu dolnych 22% (cien i styk z podlozem wypadaja u pnia); korpus musi byc wyraznie wezszy od podstawy
 if(foot!==null){const lo=Math.max(top,bottom-Math.floor(.22*H));if(bottom-lo>=12){let pr=lo;for(let y=lo;y<=bottom;y++)if(w[y]>w[pr])pr=y;const dd=bottom-pr;let mn=1e9;for(let y=Math.max(top,pr-Math.floor(.3*H));y<=Math.max(top+1,pr-Math.floor(.04*H));y++)if(w[y]>0&&w[y]<mn)mn=w[y];
  if(dd>=H*.02&&mn<1e9&&w[pr]>=1.8*mn)foot-=Math.min(.16,Math.round(dd/H/.02)*.02)+.01}}
 PROP_FEET.set(image,foot);return foot}
// 13.11.2026: NPC staly 16 cm pod posadzka (plaszczyzna geo32 zaczyna sie pod ziemia, a rysunki NPC nie maja pustego marginesu u dolu); podnosimy tak, by najnizszy nieprzezroczysty wiersz lezal na ziemi
const NPC_LIFT=new WeakMap();function npcLift(m){const img=m.material&&m.material.map&&m.material.map.image;if(!img)return 0;let v=NPC_LIFT.get(img);if(v===undefined){propFoot(img);const R=PROP_RAWB.get(img),g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox;v=R?Math.max(0,.01-(bb.max.y-R.b*(bb.max.y-bb.min.y))*SQ):0;NPC_LIFT.set(img,v)}return v}
function settleProp(m){const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const box=g.boundingBox,height=box.max.y-box.min.y,foot=propFoot(m.material.map.image);if(height<.3||foot===null)return;/* 12.11.2026 (autor): rekwizyt nie lewituje i nie wpada w posadzke - najnizszy nieprzezroczysty wiersz lezy tuz nad ziemia (wczesniej kotwica 'foot' topila przod podstawy, a PROP_LIFT unosil reszte o 10 cm) */const raw=PROP_RAWB.get(m.material.map.image),local=box.max.y-(raw?raw.b:foot)*height,before=m.position.y+local*m.scale.y;const lift=.008;m.position.y=.02-local*m.scale.y;m.userData.groundContact={before,after:.02};if(height*m.scale.y<1.5)m.castShadow=false;
  {const sp0=propBase(m.material.map.image);if(sp0&&height*m.scale.y>=.5&&sp0.w*(box.max.x-box.min.x)*m.scale.x<=2.8)baseFade(m.material,sp0.vb,sp0.fh)}
  // miekki cien kontaktowy pod stopa: styka rekwizyt z podlozem zamiast ostrej krawedzi sprite'a
  if(!m.userData.decal&&!m.userData.noDecal&&height*m.scale.y>=.5){const img=m.material.map.image,sp=propBase(img);if(sp&&sp.w*(box.max.x-box.min.x)*m.scale.x<=2.8){const gw=box.max.x-box.min.x,d=new THREE.Mesh(PLANE1,decalMat());d.rotation.x=-Math.PI/2;d.position.set((sp.cx-.5)*gw,local-(.006+lift)/m.scale.y,0);const sx=Math.min(2.6,Math.max(.5,sp.w*gw*1.3));d.scale.set(sx/m.scale.x,sx*.5/Math.max(.01,m.scale.z),1);d.castShadow=false;d.receiveShadow=false;d.renderOrder=-1;d.userData.decalMesh=true;m.add(d);m.userData.decal=d}}}
// rozmyty (dithering) dol sprite'a: rekwizyt przechodzi w podloze zamiast konczyc sie ostra, pozioma krawedzia
function baseFade(mat,vb,fh){if(mat.userData.pf)return;mat.userData.pf=1;const prev=mat.onBeforeCompile,pk=mat.customProgramCacheKey?mat.customProgramCacheKey():'';
 mat.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);sh.uniforms.uPf={value:new THREE.Vector2(vb,fh)};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vPy;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPy=uv.y;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vPy;uniform vec2 uPf;').replace('void main() {','void main() {\nif(vPy<uPf.x+uPf.y){float f=clamp((vPy-uPf.x)/uPf.y,0.0,1.0);float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(f<n)discard;}')};
 mat.customProgramCacheKey=()=>pk+'|pf';mat.needsUpdate=true}
const PLANE1=new THREE.PlaneGeometry(1,1),PROP_BASE=new WeakMap();let DECAL_MAT=null;
function decalMat(){if(DECAL_MAT)return DECAL_MAT;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(0,0,0,.62)');r.addColorStop(.55,'rgba(0,0,0,.3)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);DECAL_MAT=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return DECAL_MAT}
// szerokosc i srodek podstawy: dolne 16% widocznej tresci obrazu
function propBase(image){if(PROP_BASE.has(image))return PROP_BASE.get(image);let res=null;if(image&&image.getContext){const W=image.width,H=image.height,d=image.getContext('2d').getImageData(0,0,W,H).data;let bottom=-1,top=-1;for(let y=0;y<H;y++){let any=false;for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>=128){any=true;break}if(any){bottom=y;if(top<0)top=y}}
 if(bottom>=0){const lo=Math.max(top,bottom-Math.max(2,Math.floor((bottom-top)*.16)));let x0=W,x1=-1;for(let y=lo;y<=bottom;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>=128){if(x<x0)x0=x;if(x>x1)x1=x}if(x1>=0)res={w:(x1-x0+1)/W,cx:(x0+x1+1)/2/W,vb:1-(bottom+1)/H,fh:Math.max(3,(bottom-top+1)*.09)/H}}}
PROP_BASE.set(image,res);return res}


 // runda 317: rosliny mapy I z edytora (eksport 5.11.2026): [rodzaj,x,y,skala,odbicie,kolor?]; zastepuja losowe rosliny rozdz. I
let roofT=0;
function roofTick(){const rs=W&&W.roofs;if(!rs||!S)return;const ps=[pl1||pl,pl2].filter(p=>p&&!p.dead),dt=Math.min(.1,Math.max(0,clock-roofT));roofT=clock;
 for(const r of rs){if(!r.mesh)continue;let inside=false;const pd=r.pad||.3;for(const p of ps){const tx=p.x/16,ty=p.y/16;if(tx>r.x-pd&&tx<r.x+r.w+pd&&ty>r.y-pd&&ty<r.y+r.h+pd){inside=true;break}}
  r.a+=((inside?0:1)-r.a)*Math.min(1,dt*7);if(r.mats)for(const m of r.mats)m.opacity=r.a;else r.mesh.material.opacity=r.a;r.mesh.visible=r.a>.02}}

/* 24.11.2026 (grafik, standard map): Dolne Miasto - nawa wielkiej sali i droga przez most wylozone duzymi ciosami (tekstura tm03_ciosy) zamiast drobnego bruku;
   pas od krypty polnocnej do poludniowej krzyzuje sie z droga jak na rynku, obramowanie z ciemniejszego kamienia. Tylko oprawa: kolizje i trasy bez zmian. Porownanie lokalnie ?std=0 */
/* 24.11.2026: posadzki z tekstur autora (folder NOWE MODELE): granitowe plyty twierdzy (nawa Dolnego Miasta), jasne ciosy Zlotogrodu (rynek); mapa wypuklosci z jasnosci */
if(typeof OSADA_TX!=='undefined')Object.assign(OSADA_TX,{tp_granit:['assets/tekstury/cf1e6103bcf384647417ad293bdb0d7dae4cbba2a7b398d88901426555188305.webp','assets/tekstury/57fa4c19db19a68385353bc82c0dc245557a3ff04cbb6b4f8ee984464a9de597.webp'],
 tp_ciosy_jasne:['assets/tekstury/e9bb129136df616c30ed25d56ddde7ea266567e8c0ee5d092145e16414f0c241.webp','assets/tekstury/d5b53c75692c438292386a55ab36270acc1edacf90b6661092a0dc067e73b672.webp']});
// krag swiatla na ziemi i poswiata przy kazdym zrodle
function finishWorldLights(w){
  const lights=w.LSRC.filter(l=>['fire','shrine','rune','npc','stone','merchant'].includes(l.kind)&&l.base>0&&[-1,0,1].every(dy=>[-1,0,1].every(dx=>!VOID.has(tileAt(Math.floor(l.x)+dx,Math.floor(l.z)+dy))))).slice(0,48);w.groundL=lights;
  w.groundLights=instanced(groundFxGeo,groundGlowMat,lights,l=>{const s=l.kind==='fire'?3.5:l.kind==='shrine'?3:2.2;return M4.compose(V.set(l.x,.028,l.z),Q.identity(),SC.set(s,1,s*.7))},false,false);
  lights.forEach((l,i)=>w.groundLights.setColorAt(i,new THREE.Color(l.col)));w.groundLights.instanceColor&&(w.groundLights.instanceColor.needsUpdate=true);
  if(!haloGeo)haloGeo=new THREE.PlaneGeometry(1,1).rotateX(-PITCH);
  const hl=w.LSRC.filter(l=>HALO_KINDS.includes(l.kind)&&l.base>0&&l.y>.3).slice(0,64);w.haloL=hl;
  const hsz=l=>Math.max(2.4,1.5+l.dist*.55);
  w.halos=instanced(haloGeo,haloMat,hl,l=>{const s=hsz(l);return M4.compose(V.set(l.x,l.y,l.z),Q.identity(),SC.set(s,s,1))},false,false);
  w.cores=instanced(haloGeo,coreMat,hl,l=>{const s=hsz(l)*.38;return M4.compose(V.set(l.x,l.y,l.z),Q.identity(),SC.set(s,s,1))},false,false);
  for(const m of [w.halos,w.cores]){m.frustumCulled=false;m.renderOrder=40;hl.forEach((l,i)=>m.setColorAt(i,new THREE.Color(l.col)))}
  applySurfaceQuality(w);
}
function applySurfaceQuality(w){const seen=new Set();w.group.traverse(o=>{for(const m of [].concat(o.material||[])){if(m.groundLite)m.groundLite.value=SETT.quality==='low'?1:0;if(seen.has(m)||!m.userData.surfaceDetail)continue;seen.add(m);const map=SETT.quality==='low'?null:m.userData.surfaceDetail;if(m.bumpMap!==map){m.bumpMap=map;m.needsUpdate=true}const tex=m.userData.surfaceDetail,aniso=Math.min(GFX.aniso,renderer.capabilities.getMaxAnisotropy());if(tex.anisotropy!==aniso){tex.anisotropy=aniso;tex.needsUpdate=true}}})}
function decals(I){const dec=row=>[0,1,2,3].map(i=>{const cv=canvas(32,32);cv.getContext('2d').drawImage(I.decals,i*32,row*32,32,32,0,0,32,32);return cv});
  DEC.pool=dec(0);DEC.spray=dec(1);DEC.scorch=dec(2);DEC.crack=dec(3);DEC.bones=dec(5)}


