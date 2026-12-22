// lights: many sources per chapter, only the 10 closest to the camera feed a fixed pool of point lights
const LPOOL=[];for(let i=0;i<10;i++){const l=new THREE.PointLight(0xffffff,0,8,2);scene.add(l);LPOOL.push(l)}
const plLight=new THREE.PointLight(0xffd2a0,2.1,13,2);plLight.castShadow=true;plLight.shadow.mapSize.set(1024,1024);plLight.shadow.camera.near=.2;plLight.shadow.camera.far=16;plLight.shadow.bias=-.002;plLight.shadow.radius=2;scene.add(plLight);

/* port: ladunek pod magazynami albo na skraju nabrzeza (zaladunek), nie na srodku placu */
// 23.11.2026 (autor): dom Heriego w slumsach Zlotogrodu. Mury dookola, jedno waskie wejscie od frontu (poludnie); do srodka wchodzi tylko bohater (W.heroOnly)
function addShelter(w,sh){(w.shelters||(w.shelters=[])).push(sh);if(!w.heroOnly)w.heroOnly=new Set();for(const i of sh.tiles)w.heroOnly.add(i)}
// swiat rozdzialu powstaje raz: plan z MAPY (06a-06g, 30_azyl), budowa z zestawu, siatki postaci, minimapa
function ensureWorld(ch){if(!chapterReady(ch))return loadGroup(groupFor(ch)).then(()=>ensureWorld(ch));if(WORLDS[ch])return;initMapa(ch);useWorld(ch);ROOT=W.group;try{MAPY[ch].buduj(IMGS);finishWorldLights(W);for(const n of W.npcs){const fr=A[n.art],m=new THREE.Mesh(geo32,fr[0].n);if(fr[0].d){m.customDistanceMaterial=fr[0].d;m.castShadow=true}ROOT.add(m);W.npcMeshes[n.id]=m}buildMini()}finally{ROOT=scene}}
function useWorld(ch){CH=ch;W=WORLDS[ch];setGrid(ch);if(A&&A.collectorC5){if(!A.collectorC0)A.collectorC0=A.collector;A.collector=ch===5?A.collectorC5:A.collectorC0}
  if(A&&A.bossC5){if(!A.boss0)A.boss0=A.boss;A.boss=ch===5?A.bossC5:A.boss0}
  ({map,PROPS,LSRC,propObjs,walls,cliffs,pillars,lavas,braziers,waters,region}=W);START=W.start;SHRINES=W.shrines;
  for(const k in WORLDS)WORLDS[k].group.visible=(+k===ch);
  if(typeof applyAtmos==='function')applyAtmos()}


