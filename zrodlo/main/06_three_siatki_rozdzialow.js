// Ogien i Sycacy Kociolek (925): plomien z kodu oraz model kociolka. Rozdzialy buduja czesci 06a-06g z zestawu 05a/05b
// ostrosc tekstur ogladanych pod katem, wg ustawien grafiki
function nbAniso(){const m=renderer.capabilities.getMaxAnisotropy?renderer.capabilities.getMaxAnisotropy():4;return Math.max(1,Math.min(m,Math.max(4,GFX.aniso||4)))}
// plomien z kodu (pionowa plaszczyzna zwrocona do kamery, szum przesuwany w gore, addytywnie); czas: NB_WIN_T
let NB_FLAME_M=null;
function flameMat(){if(NB_FLAME_M)return NB_FLAME_M;NB_FLAME_M=new THREE.ShaderMaterial({uniforms:{uT:NB_WIN_T},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
  vertexShader:'varying vec2 vUv;varying float vPh;void main(){vUv=uv;vPh=fract(sin(dot(modelMatrix[3].xyz,vec3(12.99,78.23,37.71)))*43758.55);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uT;varying vec2 vUv;varying float vPh;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}'+
  'void main(){vec2 p=vUv;float t=uT*1.7+vPh*10.;float q=n(vec2(p.x*4.,p.y*3.-t*2.3))*.6+n(vec2(p.x*9.,p.y*6.-t*3.6))*.4;float w=(1.-p.y)*.4+.05;float dx=abs(p.x-.5+(q-.5)*.22*p.y);'+
  'float s=smoothstep(w,w*.3,dx)*smoothstep(0.,.1,p.y)*(1.-smoothstep(.45,.95,p.y+(q-.5)*.4));float f=s*(.6+.65*q);vec3 c=mix(vec3(.85,.16,.02),vec3(1.,.52,.08),smoothstep(.2,.6,f));c=mix(c,vec3(1.,.88,.5),smoothstep(.7,1.05,f));gl_FragColor=vec4(c*f*1.5,f);}'});return NB_FLAME_M}
function addFlame(root,x,y,z,size){const m=new THREE.Mesh(new THREE.PlaneGeometry(size*.75,size),flameMat());m.position.set(x,y+size*.42,z+.04);m.rotation.x=-.45;m.renderOrder=5;m.frustumCulled=false;root.add(m);return m}
// minimalny czytnik .glb: pierwsza siatka, POSITION/NORMAL/TEXCOORD_0/COLOR_0 i indeksy (bez biblioteki GLTFLoader)
function p3dParseGlb(buf){const dv=new DataView(buf);if(dv.getUint32(0,true)!==0x46546C67)throw Error('glb');let o=12,json=null,bin=null;
 while(o<buf.byteLength){const len=dv.getUint32(o,true),type=dv.getUint32(o+4,true);if(type===0x4E4F534A)json=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,o+8,len)));else if(type===0x004E4942)bin=buf.slice(o+8,o+8+len);o+=8+len}
 const pr=json.meshes[0].primitives[0],CT={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array},N={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
 const acc=i=>{const a=json.accessors[i],bv=json.bufferViews[a.bufferView],T=CT[a.componentType],n=N[a.type];let arr=new T(bin,(bv.byteOffset||0)+(a.byteOffset||0),a.count*n);
  if(a.normalized){const d=T===Uint8Array?255:T===Uint16Array?65535:1;arr=Float32Array.from(arr,x=>x/d)}return {arr,n}};
 const g=new THREE.BufferGeometry(),P=acc(pr.attributes.POSITION);g.setAttribute('position',new THREE.BufferAttribute(P.arr,3));
 if(pr.attributes.NORMAL!==undefined)g.setAttribute('normal',new THREE.BufferAttribute(acc(pr.attributes.NORMAL).arr,3));else g.computeVertexNormals();
 if(pr.attributes.TEXCOORD_0!==undefined)g.setAttribute('uv',new THREE.BufferAttribute(acc(pr.attributes.TEXCOORD_0).arr,2));
 if(pr.attributes.COLOR_0!==undefined){const C=acc(pr.attributes.COLOR_0),c=new Float32Array(P.arr.length);for(let i=0;i<P.arr.length/3;i++){c[i*3]=C.arr[i*C.n];c[i*3+1]=C.arr[i*C.n+1];c[i*3+2]=C.arr[i*C.n+2]}g.setAttribute('color',new THREE.BufferAttribute(c,3))}
 if(pr.indices!==undefined){const I=acc(pr.indices);g.setIndex(new THREE.BufferAttribute(I.arr instanceof Uint8Array?Uint16Array.from(I.arr):I.arr,1))}
 g.computeBoundingBox();return g}
// kociolek z malunku (Meshy, plomienie wyciete; od 22.11 bez ognia pod garnkiem); wczytywany od startu gry
let KOCIOL_GEO=null,KOCIOL_M=null;
fetch('assets/rekwizyty/fe14fda9fd4ab25a29252b1fe7279c715eeb3c216e6b3820ffcffb40f37b8170.glb').then(r=>r.arrayBuffer()).then(b=>{KOCIOL_GEO=p3dParseGlb(b)}).catch(e=>quietErr('kociolek',e));
function kociolMat(){if(KOCIOL_M)return KOCIOL_M;const t=new THREE.TextureLoader().load('assets/rekwizyty/ef2f9c37861f6a672cf0eacc48c5bd66dc44751618f2974e845d64d4d660766b.webp');t.flipY=false;t.anisotropy=nbAniso();
 return KOCIOL_M=phong({map:t,color:0xc6b8ae,shininess:6,specular:0x101010,side:THREE.DoubleSide})}
