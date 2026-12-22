/* ============ THREE SETUP ============ */
const cvs=$('gl');
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cvs,antialias:false,powerPreference:'high-performance'})}catch(e){$('screen').insertAdjacentHTML('beforeend',(EN?'<div id="err">This browser does not support WebGL, so the 3D game cannot start.</div>':'<div id="err">Ta przeglądarka nie obsługuje WebGL, więc gra 3D nie ruszy.</div>'));return}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.setClearColor(0x030205);
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x050308,.015);
const cam=new THREE.PerspectiveCamera(24,16/9,.5,120);
const amb=new THREE.AmbientLight(0x5a4f78,.85);scene.add(amb);
const hemi=new THREE.HemisphereLight(0x302848,0x1a0a06,.55);scene.add(hemi);
const moon=new THREE.DirectionalLight(0xd0c0ff,0);moon.position.set(-6,14,-10);scene.add(moon);scene.add(moon.target);
let filmUniforms=null;
// Wspolny standard oprawy, indywidualna paleta kazdej mapy. ?art=0 = porownanie przed.
// Dotychczasowy przelacznik ?art1=0 nadal pozwala porownac tylko rozdzial I.
const ART_ON=nbParam('art')!=='0';
const CH1_ART_ON=ART_ON&&nbParam('art1')!=='0';
const chapterArt=(ch=CH)=>ch===1?CH1_ART_ON:ART_ON;
// Swiatlo i glebia (runda swiatlo-pc-1): rozdzialy I-V, bez krypty. ?depth=0 = porownanie przed.
// Wiersz: mnoznik swiatla otoczenia, nieba, ognisk, zasiegu ognisk, swiatla bohatera, jego zasiegu, kolor ziemi za mapa.
const DEPTH_ON=nbParam('depth')!=='0';
const DEPTH_CH={1:[.6,.72,1.75,1.35,1.22,1.15,0x262729],2:[.62,.72,1.8,1.35,1.2,1.15,0x15131a],3:[.74,.8,1.6,1.3,1.2,1.15,0x1d1a18],4:[.72,.8,1.7,1.35,1.2,1.15,0x121a16],5:[.72,.8,1.75,1.35,1.3,1.15,0x16151c]};
const depthOn=(ch=CH)=>DEPTH_ON?DEPTH_CH[ch]||null:null;
const ART_LIGHT={1:[0xffdfba,1.55,10.5],2:[0xffe1b9,1.4,9.5],3:[0xffe4c1,1.45,10],4:[0xcfe4db,1.5,10],5:[0xdde1f0,1.55,10.5],9:[0xd0dded,1.4,9.5]};
const ATM={1:CH1_ART_ON?{amb:0x707784,ai:.98,hs:0x8999ae,hg:0x302622,hi:.46,fog:0x111722,fd:.0085,clear:0x080b11,mi:.22,mc:0xafbdd7,cold:0xe5ecf2,warm:0xf3dfc4}:{amb:0x65738c,ai:1,hs:0x8a9ebf,hg:0x2b1b17,hi:.42,fog:0x0b101b,fd:.010,clear:0x05070d,mi:.16,mc:0x9ebbea,cold:0xdceaff,warm:0xffeedc},
  2:{amb:0x5c5269,ai:.98,hs:0x5c6380,hg:0x25120c,hi:.5,fog:0x0c0910,fd:.013,clear:0x040307,mi:.18,mc:0xb6bbd5,cold:0xdce1ff,warm:0xffe5c9},
  3:{amb:0x6b6076,ai:.7,hs:0xb59a6a,hg:0x2b1921,hi:.32,fog:0x19121a,fd:.009,clear:0x0c080d,mi:.26,mc:0xc7cbe9,cold:0xe2defb,warm:0xffedcf},
  9:{amb:0x55546e,ai:.94,hs:0x566181,hg:0x1d1217,hi:.48,fog:0x090912,fd:.015,clear:0x030309,mi:.12,mc:0xaab9df,cold:0xd9e3ff,warm:0xffead7},
  5:{amb:0x5e586e,ai:1.21/*22.11: +15% (korytarze za ciemne po x0.7 lamp)*/,hs:0x74728e,hg:0x28141b,hi:.575,fog:0x0e0b15,fd:.013,clear:0x05030a,mi:.18,mc:0xc8bedf,cold:0xe5ddff,warm:0xffe5d9},
  4:{amb:0x556d70,ai:.9,hs:0x799cac,hg:0x19251d,hi:.42,fog:0x0b161a,fd:.011,clear:0x040a0d,mi:.25,mc:0xb3d8df,cold:0xd6f2f3,warm:0xffedcf}};
// 10.11.2026: paleta rozdziału w obrazie końcowym: [barwa cieni], [barwa świateł], nasycenie, kontrast
const GRADE={1:[[.90,.98,1.12],[1.14,1.02,.86],1.16,1.05],2:[[.98,.95,1.04],[1.15,.99,.82],1.10,1.06],3:[[.93,1.02,.93],[1.12,1.05,.84],1.06,1.05],4:[[.88,1.03,1.0],[.98,1.05,1.03],1.04,1.06],5:[[.93,.96,1.10],[1.07,1.02,.95],.94,1.09],9:[[.92,1.0,1.07],[1.05,1.02,.95],.96,1.05]};
const DAWN=new THREE.Color(0xc0a898),TMPC=new THREE.Color(),WHITE_C=new THREE.Color(1,1,1);
if(CH1_ART_ON)GRADE[1]=[[.94,.99,1.05],[1.07,1.01,.93],1.06,1.06];
if(ART_ON){
 Object.assign(ATM,{
  2:{amb:0x68646f,ai:.98,hs:0x737b8c,hg:0x2c211c,hi:.5,fog:0x101019,fd:.011,clear:0x06050a,mi:.21,mc:0xbcc8d7,cold:0xe3e7ef,warm:0xf5dfbd},
  3:{amb:0x777078,ai:.76,hs:0xb09d7d,hg:0x302527,hi:.36,fog:0x181519,fd:.0085,clear:0x0c0a0e,mi:.25,mc:0xd0cfdd,cold:0xe8e4ee,warm:0xf4e4c7},
  4:{amb:0x657673,ai:.94,hs:0x8ea8ad,hg:0x202a24,hi:.44,fog:0x101b1b,fd:.010,clear:0x070d0d,mi:.25,mc:0xc1d9d7,cold:0xe0efea,warm:0xe9e7d2},
  5:{amb:0x70707b,ai:1.18/*22.11: +15%*/,hs:0x9297aa,hg:0x28232b,hi:.575,fog:0x14131c,fd:.011,clear:0x08070d,mi:.22,mc:0xcbd0e2,cold:0xe8e7f1,warm:0xeee0d0},
  9:{amb:0x656972,ai:.96,hs:0x798694,hg:0x202027,hi:.46,fog:0x11151d,fd:.0125,clear:0x06080e,mi:.17,mc:0xb7c8de,cold:0xe0e9f2,warm:0xecdfcc}
 });
 Object.assign(GRADE,{
  2:[[.98,.98,1.02],[1.10,1.01,.90],1.04,1.06],
  3:[[.97,1,.96],[1.07,1.04,.93],1.02,1.06],
  4:[[.94,1.03,1],[1.01,1.04,1.01],1,1.06],
  5:[[.98,.99,1.05],[1.04,1.02,.98],.97,1.07],
  9:[[.96,1,1.04],[1.04,1.02,.98],.96,1.06]
 });
}
// Rozdzial III, Solne Nabrzeze (numer techniczny 6): mgla znad wody, stalowy ksiezyc, bursztynowe latarnie.
{
  DEPTH_CH[6]=DEPTH_CH[1];
  ATM[6]={amb:0x788998,ai:.93,hs:0x9bb9ce,hg:0x283038,hi:.54,
    fog:0x293e4b,fd:.017,clear:0x16232d,mi:.33,mc:0xc0d9ec,
    cold:0xc1dce9,warm:0xefc596};
  GRADE[6]=[[.84,.98,1.09],[1.03,1.02,.99],.91,1.05];
  ART_LIGHT[6]=[0xd3e0e5,1.28,8.5];
}
/* 24.11.2026 (911, autor: "mapy jak w najlepszych grach typu Diablo, super klimat"): ciemniej poza plamami swiatla,
   cieplejsze swiatlo bohatera o wiekszym zasiegu, glebsza mgla i mocniejszy kontrast obrazu. Porownanie lokalnie ?klimat=0 */
const KLIMAT_ON=nbParam('klimat')!=='0';
if(KLIMAT_ON){
 // [mnoznik swiatla ogolnego, mnoznik nieba, mnoznik gestosci mgly, +kontrast, +nasycenie, mnoznik zasiegu swiatla bohatera]
 const K={1:[.7,.74,1.15,.07,.03,1.18],2:[.76,.78,1.1,.06,.03,1.15],3:[.8,.8,1.08,.05,.03,1.12],4:[.84,.84,1.05,.05,.02,1.1],5:[.76,.78,1.12,.07,.04,1.18],6:[.7,.72,.9,.07,.05,1.18],9:[.8,.82,1.1,.06,.03,1.14]};
 for(const c of Object.keys(K)){const a=ATM[c],k=K[c];if(!a)continue;a.ai*=k[0];a.hi*=k[1];a.fd*=k[2];
  const g=GRADE[c];if(g){g[3]+=k[3];g[2]+=k[4];g[1]=[g[1][0]*1.02,g[1][1],g[1][2]*.97];g[0]=[g[0][0]*.98,g[0][1],g[0][2]*1.02]}
  const l=ART_LIGHT[c];if(l){l[2]*=k[5];l[1]*=1.06}}
 // port: zimna, ciezka mgla znad wody zamiast jasnej mlecznej (obraz byl splaszczony)
 ATM[6].fog=0x1c2c37;ATM[6].clear=0x0e171e;ATM[6].amb=0x6f7f8e;
 // Cytadela: kamien mniej sinoszary, swiece i ogniska Zakonu cieplej
 ATM[5].amb=0x6e6a74;ATM[5].warm=0xf6dcc0;
}
function applyAtmos(){const a=ATM[CH],dp=depthOn();amb.color.setHex(a.amb);amb.intensity=a.ai*(dp?dp[0]:1);hemi.color.setHex(a.hs);hemi.groundColor.setHex(a.hg);hemi.intensity=a.hi*(dp?dp[1]:1);scene.fog.color.setHex(a.fog);scene.fog.density=a.fd/KAMO;renderer.setClearColor(a.clear);moon.intensity=(a.mi||0)*SPOJ_SKY;/* 26.11 autor: ksiezyc -10% wzgledem 912 */if(a.mc)moon.color.setHex(a.mc);RIMU.k.value=RIM_K*(.5+(a.mi||0)*3);RIMU.col.value.setHex(a.mc||0x9ebbea);if(filmUniforms){filmUniforms.cold.value.setHex(a.cold);filmUniforms.warm.value.setHex(a.warm);const g=GRADE[CH]||GRADE[9],gk=nbParam('oprawa3d')!=='0'?1.8:1,sc=v=>1+(v-1)*gk;/* 19.11.2026: filmowe kolory rozdzialow mocniej (autor) */filmUniforms.gSh.value.set(...g[0].map(sc));filmUniforms.gHi.value.set(...g[1].map(sc));filmUniforms.gSat.value=sc(g[2]);filmUniforms.gCon.value=sc(g[3])}if(typeof setAmbience==='function')setAmbience()}
// moon rim light on sprites: figure pixels whose screen-left neighbour is empty get a cold edge glow (flips with the sprite mirroring)
const RIM_K=.55;
const RIMU={col:{value:new THREE.Color(0x9ebbea)},k:{value:0}};
function moonRim(m,step){const prev=m.onBeforeCompile;m.customProgramCacheKey=()=>'moonrim2';
  m.onBeforeCompile=sh=>{if(prev)prev.call(m,sh);sh.uniforms.uRimC=RIMU.col;sh.uniforms.uRimK=RIMU.k;sh.uniforms.uRimStep={value:step};sh.uniforms.uFireP=NB3D_FIRE.p;sh.uniforms.uFireC=NB3D_FIRE.c;sh.uniforms.uFireR=NB3D_FIRE.r;sh.uniforms.uFireK=NB3D_FIRE.k;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vRimS;varying vec3 vRimO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRimS=modelMatrix[0][0]>=0.?1.:-1.;vRimO=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vRimS;varying vec3 vRimO;uniform vec3 uRimC;uniform float uRimK;uniform float uRimStep;uniform vec4 uFireP[4];uniform vec3 uFireC[4];uniform float uFireR[4];uniform float uFireK;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float ra=texture2D(map,vUv).a;float rl=texture2D(map,vUv+vec2(-vRimS*uRimStep,0.)).a;float rl2=texture2D(map,vUv+vec2(-vRimS*uRimStep*2.,0.)).a;float rim=step(.5,ra)*(1.-step(.5,rl))+step(.5,ra)*step(.5,rl)*(1.-step(.5,rl2))*.45;totalEmissiveRadiance+=uRimC*uRimK*rim;\nif(uFireK>0.){vec3 fAdd=vec3(0.);for(int i=0;i<4;i++){vec4 L=uFireP[i];if(L.w<=0.)continue;vec2 dd=L.xz-vRimO.xz;float ds=length(dd);float k=L.w*clamp(1.-ds/uFireR[i],0.,1.)*smoothstep(.05,.45,abs(dd.x)/max(ds,.01));if(k<=0.)continue;float su=(dd.x>=0.?1.:-1.)*vRimS*uRimStep;float fa=texture2D(map,vUv+vec2(su,0.)).a;float fb=texture2D(map,vUv+vec2(su*2.,0.)).a;float fr=step(.5,ra)*(1.-step(.5,fa))+step(.5,ra)*step(.5,fa)*(1.-step(.5,fb))*.5;float sideW=clamp(.5+(dd.x>=0.?1.:-1.)*vRimS*(vUv.x-.5)*2.,0.,1.);fAdd+=uFireC[i]*k*uFireK*(fr*.9+step(.5,ra)*sideW*sideW*.1);}totalEmissiveRadiance+=min(fAdd,vec3(.22));}}')}}
const phong=o=>{const detail=o.map&&o.map.userData&&o.map.userData.surface,m=new THREE.MeshPhongMaterial(Object.assign({shininess:0,specular:0x000000},detail?{bumpMap:o.map,bumpScale:.075,shininess:18,specular:0x151820}:{},o));if(detail)m.userData.surfaceDetail=o.map;return m};
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function texFrom(c,rep){const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.LinearFilter;/* 925: styl malowany, wszystko probkowane gladko */t.generateMipmaps=false;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}



 // runda 317: aktualizacja z eksportu 5.11.2026


const glowC=(col)=>{const c=canvas(16,16),g=c.getContext('2d');const gr=g.createRadialGradient(8,8,0,8,8,8);gr.addColorStop(0,'#fff');gr.addColorStop(.25,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,16,16);return texFrom(c)};
const contactTex=(()=>{const c=canvas(32,32),g=c.getContext('2d');let gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(.6,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);
  gr=g.createRadialGradient(16,16,0,16,16,8.5);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return texFrom(c)})();
const blobTex=(()=>{const c=canvas(64,64),g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.5,'rgba(0,0,0,.75)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return texFrom(c)})();

const floorGeo=new THREE.PlaneGeometry(MW,MH);floorGeo.rotateX(-Math.PI/2);
const decalC=canvas(WW,WH),dg=decalC.getContext('2d');const decalTex=texFrom(decalC);
const decal=new THREE.Mesh(floorGeo,phong({map:decalTex,transparent:true,depthWrite:false}));decal.position.set(MW/2,.02,MH/2);decal.receiveShadow=true;scene.add(decal);
let decalDirty=false,decalT=0;


