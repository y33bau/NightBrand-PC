// ===== NOWI BOHATEROWIE (925): smugi lekkich ciosow, skala przewrotow (przeniesione z gry NIGHTBRAND: Wyprawy 0.238-0.252)
/* Smugi lekkich ciosow sa namalowane w osobnych arkuszach (*_smuga_db: bok i przod, *_smuga_dc: tyl) o tej samej siatce co arkusz ataku.
   Klatka smugi nalezy do klatki postaci, wiec nie zalezy od czasu ani etapu ciosu. Zastepuja ciecie rysowane z kodu; silne ciosy bez zmian. */
const SMUGA_MAP=new WeakMap(),SMUGA_TINT={fire:0xffa050,ice:0xa8e0ff,poison:0x9cff6a,blood:0xff4058};let smugaMesh=null,SMUGA_N=0;
function smugaBuild(D,img,rows0){
  const W=img.naturalWidth||img.width,cs=W/4,mini=document.createElement('canvas');mini.width=mini.height=32;const mg=mini.getContext('2d',{willReadFrequently:true});let n=SMUGA_N;
  const rows=rows0||[...D.light.side,...D.light.down];
  for(let r=0;r<rows.length&&r<6;r++)for(let c=0;c<rows[r].length&&c<4;c++){
    if(c===3)continue;/* 0.249: klatka 4 lekkiego ciosu to ta sama klatka co poza gotowosci (idle[0], 08_sprite_sheets), wiec smuga pojawiala sie w stojce */
    mg.clearRect(0,0,32,32);mg.drawImage(img,c*cs,r*cs,cs,cs,0,0,32,32);const q=mg.getImageData(0,0,32,32).data;let any=false;for(let i=3;i<q.length;i+=4)if(q[i]>12){any=true;break}
    if(!any)continue;
    const cv=document.createElement('canvas');cv.width=cv.height=cs;cv.getContext('2d').drawImage(img,c*cs,r*cs,cs,cs,0,0,cs,cs);
    const tex=texFrom(cv);tex.magFilter=tex.minFilter=THREE.LinearFilter;
    SMUGA_MAP.set(rows[r][c],new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));n++}
  SMUGA_N=n}
/* 0.241: ta sama nakladka dla Gorana (kat), Miry (zab), Iwa (dzw) i Mileny (mil); prefiks arkuszy jak w applyHeroSkin */
{const b0=buildAnims;buildAnims=function(imgs){const r=b0.apply(this,arguments);try{if(r&&r.heroD)SMUGA_N=0;
  const pre=katOn()&&imgs.kat_d?'kat':zabOn()&&imgs.zab_d?'zab':dzwOn()&&imgs.dzw_d?'dzw':milOn()&&imgs.mil_d?'mil':charId()==='r'&&imgs.knight_d&&imgs.knight_dd&&imgs.knight_def?'knight':null;
  if(pre&&r&&r.heroD&&r.heroD.light&&imgs[pre+'_smuga_db']){smugaBuild(r.heroD,imgs[pre+'_smuga_db']);if(imgs[pre+'_smuga_dc']&&r.heroD.light.up)smugaBuild(r.heroD,imgs[pre+'_smuga_dc'],r.heroD.light.up)}}catch(er){quietErr('smugaBuild',er)}return r}}
function heroSmugaDraw(){
  const m=SMUGA_N>0&&S&&S.heroHF&&heroMesh&&heroMesh.visible?SMUGA_MAP.get(S.heroHF):null;
  if(!m){if(smugaMesh)smugaMesh.visible=false;return}
  if(!smugaMesh){smugaMesh=new THREE.Mesh(geo32,m);smugaMesh.renderOrder=6;smugaMesh.frustumCulled=false;scene.add(smugaMesh)}
  const t=COMBAT_TRAIL[encLevel()[0]]||embTrail();m.color.setHex(SMUGA_TINT[t]||0xffffff);
  smugaMesh.material=m;smugaMesh.position.copy(heroMesh.position);smugaMesh.scale.copy(heroMesh.scale);smugaMesh.rotation.copy(heroMesh.rotation);
  /* 0.239 (autor: czubek smugi konczy sie przed czubkiem miecza): nakladka powiekszona wzgledem srodka klatki, wiec czubki wychodza dalej od postaci */
  const k=SMUGA_SK;if(k!==1){smugaMesh.scale.x*=k;smugaMesh.scale.y*=k;smugaMesh.position.y-=.875*(k-1)*heroMesh.scale.y}
  smugaMesh.visible=true}
const SMUGA_SK=1.18;
/* ciecie z kodu zostaje dla silnych ciosow; Mira: tylko trzy pierwsze lekkie, 4-5 maja wlasny arkusz zab_atk45 bez smugi */
const smugaSkip=a=>!!(a&&a.kind!=='h'&&SMUGA_N>0&&!(pl2&&S&&S.mpTurn===2)/* drugi gracz: ciecie z kodu, nakladka jest tylko dla heroMesh */&&(a.combo==null||a.combo<3));
{const e0=emitWeaponSlash;emitWeaponSlash=function(a,c,s,R,owner){if((owner===undefined||owner===pl)&&smugaSkip(a))return null;return e0.apply(this,arguments)}}
{const k0=katSlashFx;katSlashFx=function(a){if(smugaSkip(a))return true;return k0.apply(this,arguments)}}

/* Arkusze przewrotow narysowano w wiekszej skali niz stojka: klatki sa pomniejszane wzgledem stop wg pomiaru pola sylwetki (tabela) i dodatkowo w srodku przewrotu (UNIK_M) */
const UNIK_MAP=new Map(),
  /* 0.252: skala klatek uniku wg pomiaru arkuszy: pole sylwetki klatki do pola stojki (1/pierwiastek, dla danego kierunku), potem dodatkowo m (glowa i barki w przysiadzie sa ok. 1,5x wieksze niz w stojce przy tym samym polu). Rectulus (stary przewrot, mierzony 1,0-1,05) bez zmian. */
  UNIK_TAB={"knight":{"side":[0.88,0.86,0.92,0.89,0.88,0.84],"down":[0.82,0.85,0.82,0.84,0.82,0.78],"up":[0.86,0.88,0.9,0.9,0.86,0.82]},"zab":{"side":[0.89,0.91,0.93,0.93,0.95,0.87],"down":[0.86,0.98,0.88,0.91,0.93,0.82],"up":[0.87,0.93,0.91,0.96,0.91,0.82]},"kat":{"side":[0.9,0.96,0.97,0.97,0.97,0.94],"down":[0.77,0.8,0.86,0.83,0.81,0.78],"up":[0.88,0.95,0.95,0.94,0.96,0.91]},"mil":{"side":[0.82,0.88,0.88,0.93,0.94,0.85],"down":[0.77,0.8,0.84,0.81,0.8,0.74],"up":[0.87,0.92,0.91,0.97,0.92,0.84]}},UNIK_M=[.78,.8,.86,.88,.92,.78];
{const b1=buildAnims;buildAnims=function(imgs){const r=b1.apply(this,arguments);try{const R=r&&r.heroD&&r.heroD.rollDir;if(R){UNIK_MAP.clear();const h=['knight','zab','kat','mil'].find(k=>imgs[k+'_roll']&&nbSame(imgs.hero_dd,imgs[k+'_dd']));const T=h&&UNIK_TAB[h];
  if(T)for(const d of ['side','down','up'])(R[d]||[]).forEach((f,i)=>{const k=(T[d][i]||1)*(UNIK_M[i]||.85);UNIK_MAP.set(f,k)})}}catch(er){quietErr('unik',er)}return r}}
{const hm0=heroMotion;heroMotion=function(p,mesh){const r=hm0.apply(this,arguments);try{if(p===pl&&p.roll>0&&UNIK_MAP.size&&S&&S.heroHF){const k=UNIK_MAP.get(S.heroHF);if(k&&k<1){mesh.scale.x*=k;mesh.scale.y*=k}}}catch(er){quietErr('unik',er)}return r}}
