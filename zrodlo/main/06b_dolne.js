// ===== ROZDZIAL II: DOLNE MIASTO (925): miasto pod gora ulozone od nowa z zestawu
/* Zachod: Wielka Hala (nawa miedzy filarami, na polnoc krypty przodkow i zbrojownia), pod nia dwie ulice z kamiennymi domami w jaskini.
   Srodek: przepasc z lawa, przez nia kamienny most w osi hali i drewniana kladka na poludniu. Wschod: kuznia z wrotami na powierzchnie, pod nia kopalnia.
   Kafle: 20 plyty hali, 29 os hali, 26 posadzka kuzni, 41 bruk ulic, 42 grunt jaskini, 32 kopalnia, 43 deski, 23 przepasc, 24 lawa, 25 most, 21 skala. */
Object.assign(KIT_ATLAS,{posag:['dm_props',0,32,32,64,128],kowadlo:['dm_props',32,32,32,32,128],wozek:['dm_props',64,32,32,32,128],kilofy:['dm_props',96,32,32,32,128],runa:['dm_props',32,64,32,32,128],lancuchy:['dm_props',96,64,32,32,128],filar_zwalony:['dm_props',0,96,64,32,128],
 kosci:['dm_props',64,96,32,32,128],miechy:['dm_props',96,96,32,32,128],piec:['dm_props',0,128,64,32,128],sarkofag:['dm_props',0,160,32,32,128],latarnia_run:['dm_props',32,160,32,32,128],proch:['dm_props',64,160,32,32,128],sztandar_klanu:['dm_props',96,160,32,32,128]});
Object.assign(KIT,{posag:[2.3,.1,0xd0ccc8,.14,1],kowadlo:[1.5,.35,0xd0ccc8,.12],wozek:[2,.3,0xccc8c0,.12],kilofy:[2,.2,0xccc8c0,.12],runa:[2.2,.25,0xccc8c4,.16],lancuchy:[2.1,.15,0xccc8c0,.12],filar_zwalony:[3.8,.4,0xccc8c4,.12],kosci:[1.7,.4,0xc4beb4,.1],
 miechy:[1.9,.35,0xccc8c0,.12],piec:[5.4,.2,0xd8d0c8,.5,1],sarkofag:[2.4,.4,0xccc8c4,.12],latarnia_run:[1.7,.2,0xd4d0cc,.35],proch:[1.4,.3,0xccc8c0,.14],sztandar_klanu:[2,.2,0xd0ccc4,.14,1]});
Object.assign(KIT_BLOK,{posag:[2,1],piec:[4,1],filar_zwalony:[3,1],sarkofag:[2,1],miechy:[1,1],kosci:0,kilofy:[2,1]});
const DOL_REGION=(x,z)=>x>=65&&z>=68?'mine':x>=65?'forge':'hall';
function genDolne925(){const M=mapaNowa(21);let i=0;
 // --- hala: nawa, a na polnoc od niej krypta przodkow i zbrojownia
 M.rect(6,28,57,51,20);M.rect(6,37,57,42,29);M.rect(8,11,31,23,20);M.rect(36,11,56,23,20);M.rect(13,23,19,28,20);M.rect(43,23,49,28,20);M.rect(31,15,36,20,20);
 // --- jaskinia z ulicami
 M.kolo(18,69,15,13,42,.3);M.kolo(42,69,17,13,42,.3);M.rect(8,58,56,81,42);M.rect(11,51,16,60,20);M.rect(43,51,49,60,20);
 M.droga([[13.5,57],[14,65.5],[32,65.8],[46,65.6],[55,65.4]],4,41);M.droga([[46,57],[46,66]],4,41);M.droga([[8,79],[30,79.2],[52,78.4],[57,78.4]],3.6,41);M.droga([[32.5,66],[32.6,79]],3.2,41);M.rect(53,75,57,82,42);
 // --- przepasc i dwa przejscia
 M.rect(57,4,65,88,23);M.most(57,35,65,44);M.most(57,76,65,80,43);
 // --- kuznia i kopalnia
 M.rect(65,12,101,65,26);for(const z of [22,53])for(const x of [69,87])M.rect(x,z,x+11,z+3,24);
 M.rect(86,65,93,74,32);M.kolo(83,78.5,18.5,7.5,32,.26);M.rect(65,75,76,82,32);
 // --- filary: dwa rzedy nawy, dwa mniejsze w kuzni
 for(const z of [31.5,47.5])for(const x of [12.5,19.5,26.5,33.5,40.5,47.5,53.5])M.filar(x,z,x===33.5&&z===47.5?{zlamany:1}:{});
 for(const x of [74.5,83,91.5])for(const z of [30.5,47.5])if(x!==83)M.filar(x,z,{h:3.4});
 for(const [x,z] of [[14.5,17.5],[24.5,17.5],[41.5,17.5],[50.5,17.5]])M.filar(x,z,{h:3.4,r:.34});
 M.r('filar_zwalony',36.6,49.4);
 // --- krypta przodkow: sarkofagi w dwoch rzedach, posagi krolow przy wejsciach
 for(const x of [10.5,14.5,19.5,24.5,28.5])M.r('sarkofag',x,13.6,{f:x>19});for(const x of [10.5,19.5,28.5])M.r('sarkofag',x,20.4,{f:x>19});
 M.r('posag',19.5,29.4,{f:1}).r('posag',12.6,29.4).r('posag',42.6,29.4).r('posag',49.6,29.4,{f:1}).r('posag',7.8,34).r('posag',7.8,46.4).r('posag',55,33.4,{f:1}).r('posag',55,47.4,{f:1});
 // --- zbrojownia
 for(const x of [38,41.4,45.4,49])M.r('kilofy',x,12.8,{f:x>44});for(const x of [37.4,54.4])M.r('stojak',x,15.6,{f:x>44});M.r('skrzynia',52.2,12.9).r('skrzynia',53.6,13.2,{f:1}).r('sztandar_klanu',43.4,12.4).r('sztandar_klanu',51,12.4,{f:1}).r('lancuchy',37.6,21).r('wozek',53.4,21.6,{f:1}).r('kosci',45.6,18.6);
 for(const x of [16,30,37,51])M.r('sztandar_klanu',x,28.9,{f:x>32});for(const x of [9.6,23,30])M.r('kilofy',x,50.2,{f:x>20});M.r('kosci',22.4,45.8).r('kosci',50.6,34.8,{f:1}).r('lancuchy',52.4,50.2);
 for(const [x,z] of [[16,34.6],[16,44.6],[30,34.6],[30,44.6],[44,34.6],[44,44.6],[55,37],[55,42.9]])M.kosz(x,z,++i%2);for(const [x,z] of [[17,14],[22,20.8],[47.4,14.4],[40,21]])M.kosz(x,z,++i%2);
 // --- domy w jaskini: kamien po dach, lupek
 const kam={tynk:'mur',tc:0xc4beb8,podm:'granit',pc:0xb8b4b4,dach:'lupek',dc:0xa8a6a6};
 M.dom({typ:'kamienica',x:18,z:56,w:6,d:7,swiatlo:.7,s:kam});M.dom({typ:'kantor',x:26,z:56,w:8,d:7,swiatlo:.6,szyld:'mlot',s:Object.assign({bezWiezy:1},kam)});M.dom({typ:'kamienica',x:36,z:56,w:6,d:7,swiatlo:.3,s:kam});M.dom({typ:'chata',x:50,z:57,w:6,d:6,swiatlo:.5,s:Object.assign({r:.9},kam)});
 M.dom({typ:'kamienica',x:8,z:70,w:6,d:7,swiatlo:.4,s:kam});M.dom({typ:'szopa',x:17,z:70,w:7,d:6,swiatlo:0,s:Object.assign({sciana:'bale'},kam)});M.dom({typ:'kamienica',x:37,z:69,w:6,d:8,swiatlo:.6,s:kam});M.dom({typ:'chata',x:46,z:70,w:7,d:6,swiatlo:.2,s:Object.assign({r:.9},kam)});
 M.latarnia(17,64.4).latarnia(34.8,63.6,1).latarnia(43.2,68.6).latarnia(26,77.6,1).latarnia(53.8,74.8,1);M.r('studnia',29,72.8).r('lawka_prosta',25.6,63.8).r('beczka',25.2,64.8,{kol:0}).r('beczka',48.8,63.9).r('skrzynia',44.6,76.6).r('wozek',26.8,68.6).r('kosz_polan',24.8,76.4).r('ceber',30.8,72.9).r('kosci',38.6,79.8).r('zwloki',21,79.6).r('glazy',55,70).r('glaz',9.4,62.4).r('glazy',30.4,82).r('wozek',47.4,81.4,{f:1});
 // --- kuznia: piece przy scianie, w srodku wrota na powierzchnie
 M.r('piec',72.5,13.4).r('piec',94,13.4,{f:1}).r('miechy',76.4,13.8).r('miechy',90,13.8,{f:1}).r('sztandar_klanu',79,13.2).r('sztandar_klanu',87.4,13.2,{f:1}).r('sztandar_klanu',67,13.2).r('sztandar_klanu',99.4,13.2,{f:1});M.wrota(83,12);
 for(const [x,z] of [[73,20.6],[92,20.6],[73,51.4],[92,51.4],[76.5,34.6],[90,34.6]])M.r('kowadlo',x,z,{f:x>83});M.r('kilofy',99.2,22.6).r('kilofy',99.2,33.4).r('kilofy',67,46.4).r('wozek',98.8,28.2,{f:1}).r('wozek',98.6,40,{f:1}).r('lancuchy',67,18.8).r('lancuchy',67,61.6).r('kosci',78,39.8).r('kosci',89,60.2,{f:1}).r('drewno',67.2,24.4).r('ceber',74.8,21.4).r('stojak',67.2,34.2);
 for(const [x,z] of [[69.5,17.6],[96.6,17.6],[79.6,33.8],[86.6,33.8],[79.6,45.6],[86.6,45.6],[69,41],[97.4,46.6],[72,61.4],[94.4,61.4]])M.kosz(x,z,++i%2);
 for(const [x,z] of [[69.4,29.4],[96.6,30.6],[96.8,49],[68.6,57.8],[98.6,19.4]])M.r('proch',x,z,{prop:{osobno:1}});
 for(const w of [[95.8,74.6],[93.2,83.6]])M.r('proch',...w,{prop:{osobno:1}});for(const p of M.PROPS)if(p.k==='proch')p.k='black_powder';
 // --- kopalnia: tory, stemple, wozki, zyly
 M.tory([89.5,63.4,89.5,78.4],[67,78.8,99,78.8]);M.brama(89.5,66.2,6.2).brama(89.5,70.4,6.2);
 M.r('wozek',75.4,78.9).r('wozek',94.6,78.9,{f:1}).r('kilofy',72.6,73.2).r('kilofy',82,72.4).r('proch',97.6,82.2,{f:1}).r('kosci',84.6,83.4).r('glazy',70.4,83.6).r('glazy',99,76).r('glaz',80,74).r('drewno',86.2,75.4).r('filar_zwalony',78.4,84.4).r('zwloki',91.8,75.4);
 for(const [x,z] of [[78.6,75.4],[95.4,81.4],[69.2,75.8]])M.kosz(x,z);
 // cztery runiczne latarnie i ogniska mocy
 M.kamien(0,'runa',29.6,20.6).kamien(1,'runa',99,25.6).kamien(2,'runa',9.2,79.2).kamien(3,'runa',98.6,62.6);
 for(const [x,z] of [[56.2,34.4],[56.2,45],[65.8,34.4],[65.8,45]])M.r('latarnia_run',x,z,{f:x>60,sw:[0x6aa8ff,.8,4.6,1.5]});
 M.kociolek(10.5,67.4).kociolek(70,63.4);
 M.start0(9.5,39.9);M.region=DOL_REGION;M.idle=[31,39.5,19,9];
 M.npc('tharm',EN?"Tharm's Ghost":'Duch kowala Tharma',84.4,39.6,THARM_LINES).npc('mila',EN?'Mila, the Amazon':'Mila, amazonka',34.6,36.4,MILA_LINES).npc('rudna',EN?'Rudna, Listener of the Veins':'Rudna, Słuchaczka Żył',74.6,75.6,RUDNA_LINES).npc('chojrak',CHOJRAK_NM(),17.4,37);
 M.altar={col:0x5fb0ff,pc:'#7fd0ff',hint:EN?'Four rune lanterns have gone dark. Defeat enemies at the lanterns. A death beside a powder keg sets off an explosion.':'Cztery runiczne latarnie zgasły. Pokonuj wrogów przy latarniach. Śmierć przy beczce prochu wywoła wybuch.',
  one:n=>EN?`A rune lantern awakens. Lit: ${n} of 4.`:`Latarnia runiczna budzi się. Zapalone: ${n} z 4.`,all:EN?"The smiths' runes answer. Your wounds close. 30 coins fall from the stone.":'Odzywają się runy kowali. Rany się goją. Z kamienia wypada 30 monet.'};
 M.wave={msg:EN?'The mine shaft collapses. Dead miners pour out of the darkness.':'Sztolnia się zawala. Z ciemności wysypują się martwi górnicy.',list:[['dwarf',12],['warden',2]]};
 return M}
ATM[2]={amb:0x8e8da4,ai:1.3,hs:0x8c92b0,hg:0x5a3220,hi:.72,fog:0x15121c,fd:.0095,clear:0x08070c,mi:.22,mc:0xb6bbd5,cold:0xdce1ff,warm:0xffe5c9};
DEPTH_CH[2]=[.95,.95,1.3,1.2,1,1.1,0x1c1a22];GRADE[2]=[[.99,.97,1.03],[1.1,1,.88],1.07,1.08];ART_LIGHT[2]=[0xffdcb4,1.15,9.5];GRID[2]=[104,91];
// Wielka Waga (kanon: Poborca wazy przy niej urobek): nad lawa, na polnoc od mostu
function dolWaga(x,z){const g=kitKawal(x,z),B0=-4,zel=KIT_KOL('zelazo',0x34302c,{specular:0x333333,shininess:30}),br=KIT_KOL('braz',0x5e4830,{specular:0x3a2c18,shininess:18}),zar=KIT_KOL('urobek',0x7a4a24,{emissive:0xff5a10,emissiveIntensity:.35,flatShading:true}),ci=kitMat('ciosy'),
 put=(geo,m,a,y,b,rz,rx)=>{const e=new THREE.Mesh(geo,m);e.position.set(x+a,y,z+b);e.rotation.set(rx||0,0,rz||0);g.add(e)},T=2.6,k=.07;
 put(new THREE.CylinderGeometry(.62,.9,T+7,8),ci,0,(T-7)/2,0);for(const y of [B0+.6,-.6,T-.2])put(new THREE.CylinderGeometry(.84,.84,.3,8),br,0,y,0);put(new THREE.ConeGeometry(.4,1.1,8),br,0,T+1.1,0);put(new THREE.BoxGeometry(6.2,.32,.4),zel,0,T+.45,0,k);
 for(const s of [-1,1]){const X=s*2.9,Y=T+.45+s*2.9*k;put(new THREE.SphereGeometry(.28,10,8),br,X,Y,0);for(let i=0;i<3;i++){const a=i*2.094+.5,cx=Math.cos(a)*.95,cz=Math.sin(a)*.95,l=2.2;put(new THREE.CylinderGeometry(.035,.035,Math.hypot(l,.95),4),zel,X+cx/2,Y-l/2,cz/2,Math.atan2(cx,l),-Math.atan2(cz,l))}
  put(new THREE.CylinderGeometry(1.2,.8,.4,14),br,X,Y-2.4,0);put(new THREE.IcosahedronGeometry(.85,0),zar,X,Y-2.15,0);W.LSRC.push({col:0xff8a3a,base:1,dist:6,x:x+X,y:Y-1.6,z:z+.8,kind:'lava',ph:s+1})}}
function buildDolne925(I){const L=(c,b,d,x,y,z,k)=>W.LSRC.push({col:c,base:b,dist:d,x,y,z,kind:k,ph:(x*1.3+z)%9});
 const hal={m:kitMatI('wl_hala',4,0xd8d2d6),c:kitMat('granit',0xb0acb0),pas:KIT_KOL('braz',0x5e4830,{specular:0x3a2c18,shininess:18}),pil:4},kuz={m:kitMatI('wl_kuznia',3.4,0xd0b8ac),c:kitMat('granit',0xa8a0a0),pas:hal.pas,pil:6},sk={m:kitMatI('kt_skala',4.2,0x9a949c)},skK={m:kitMatI('kt_skala',4.2,0xa8948a)};
 mapaBuduj(I,{mur:0xb0acb0,lawa:1,filar:{m:kitMatI('wl_kolumna',1.6,0xc8c0bc),c:hal.c,pas:hal.pas},otchlan:{k:'wl_urwisko',kol:0xc8b8b4,c:hal.c,m:hal.m},
  sciany:{skala:{k:'kt_skala',u:4.6,kol:0x8a848c},styl:(x,z)=>x>=65?z>=66?skK:kuz:z>=52?sk:hal},bryly:()=>dolWaga(61,22.6),
  podloze:{domyslny:20,brzeg:[],woda:-9,sciany:[48,21],typy:{21:null,23:null,24:null,20:{img:I.wl_halacap,u:4.4,kol:0xc4bec4},29:{img:I.kt_rynek,u:3.4,kol:0xb4aeb4},25:{img:I.wl_halacap,u:4.4,kol:0xb8b0b4},26:{img:I.kt_rynek,u:3.8,kol:0xb8a49a},41:{img:I.kt_bruk,u:3.8,kol:0xb4b0b4},42:{img:I.kt_ziemia,u:4.6,kol:0x9a929a},32:{img:I.kt_ziemia,u:4.6,kol:0xa08e80},43:{img:I.kt_deski,u:2.7,kol:0xa09488,twarda:1},dno:{img:I.kt_ziemia,u:4,kol:0x9c9486}},
   nakladki:[{kafle:[42,32],img:I.kt_skala,u:4.2,kol:0x8c868c,zasieg:1,tylkoWewn:1,plamy:n=>kitGlad(.48,.6,n)*.9},{kafle:[41],img:I.kt_bruk,u:3.8,kol:0xb4b0b4,zasieg:.7,na:[42]},{kafle:[42],img:I.kt_ziemia,u:4.6,kol:0x9a929a,zasieg:.8,na:[20]},{kafle:[32],img:I.kt_ziemia,u:4.6,kol:0xa08e80,zasieg:1.2,na:[26]}]}});
 for(const z of [23.5,54.5])for(const x of [71.5,76.5,89.5,95])L(0xff4a10,1.5,7,x,.7,z,'lava');for(let z=8;z<MH-2;z+=9)L(0xa02a0c,1.4,12,61,-3,z,'abyss');for(const x of [72.5,94])L(0xff6a1a,1.9,8,x,1.3,14.6,'fire')}
MAPY[2]={gen:genDolne925,buduj:buildDolne925};
