// ===== ROZDZIAL IV: UPADLY ZLOTOGROD (925): stolica ulozona od nowa z zestawu
/* Os miasta: brama na poludniu, aleja krolewska, plac z Fontanna Krolowej, bazylika na polnocy. Zachod: domy rodow, wschod: klasztor ognia za murem,
   poludnie po obu stronach alei: biedota, bloto i kaluze zgnilizny. Mury i domy panow z jasnego ciosu, chaty z zestawu.
   Kafle: 50 plyty placu, 51 aleja, 41 bruk, 42 bloto, 54 zgnilizna (spowalnia), 56 popiol klasztoru, 57 martwy ogrod, 21 mur. */
const ZL_REGION=(x,y)=>y>=47?'slums':x>=71?'monastery':'city';
function genZlotogrod925(){const M=mapaNowa(21);
 M.rect(4,5,100,87,41);M.rect(34,18,70,44,50);M.rect(49,20,55,87,51);M.rect(4,48,47,87,42);M.rect(57,48,100,87,42);
 for(const [x0,z0,x1,z1] of [[6,22,20,26],[22,20,31,25]])M.rect(x0,z0,x1,z1,57);
 M.droga([[4,59.6],[24,60],[47,59.6]],3,41,[42]);M.droga([[57,59.6],[78,59.4],[100,59.6]],3,41,[42]);M.droga([[4,74.6],[26,74.4],[47,74.8]],2.6,41,[42]);M.droga([[57,74.6],[78,74.8],[100,74.4]],2.6,41,[42]);
 // --- klasztor: mur dookola, dwie bramy, w srodku popiol
 M.rect(70,5,100,44,41);M.rect(72,5,100,10,21);M.rect(72,10,74,42,21);M.rect(98,10,100,42,21);M.rect(72,40,100,42,21);M.rect(74,10,98,40,56);M.rect(72,27,74,33,56);M.rect(82,40,88,42,56);
 // --- zgnilizna
 for(const [x,z,rx,rz] of [[40,66.6,3.2,2.1],[12,71,2.6,1.4],[24.6,82.6,3,1.6],[42.6,79.4,2.4,1.8],[64,71.4,2.6,1.7],[81.6,57.2,3,1.4],[95.6,72.6,2.6,1.9],[79,80,3.2,2],[37,41.6,1.8,1.2],[22.6,42.4,2,1.1],[67.6,20.4,1.4,1.2],[93.4,55.4,2,1.3]])M.kolo(x,z,rx,rz,54,.35,[42,41,50]);
 // --- domy
 const ka=(tc,dach,o)=>Object.assign({podm:'ciosy_jasne',tynk:'tynk',tc,dach,gladki:1},o||{});
 M.dom({typ:'katedra',x:40,z:4,w:24,d:16,swiatlo:1,s:{podm:'ciosy_jasne'}});
 M.dom({typ:'kantor',x:6,z:7,w:15,d:9,swiatlo:.5,s:ka(0xe8dcc0,'dachowka_ciemna',{h:1.15})});M.dom({typ:'kamienica',x:24,z:8,w:7,d:8,swiatlo:.6,s:ka(0xd8c49c,'lupek')});M.dom({typ:'kamienica',x:33,z:9,w:6,d:8,swiatlo:.3,s:ka(0xc8b8a0,'dachowka')});M.dom({typ:'kamienica',x:65,z:9,w:6,d:8,swiatlo:.3,s:ka(0xd0bc98,'dachowka_ciemna')});
 M.dom({typ:'kamienica',x:6,z:28,w:7,d:8,swiatlo:.4,s:ka(0xd4c8b0,'dachowka')});M.dom({typ:'kamienica',x:15,z:28,w:7,d:8,swiatlo:.6,s:ka(0xccb08c,'lupek')});M.dom({typ:'kantor',x:24,z:28,w:8,d:8,swiatlo:.4,s:ka(0xe0d2b0,'dachowka_ciemna')});
 M.dom({typ:'kaplica',x:82,z:11,w:8,d:9,swiatlo:1,s:{podm:'ciosy_jasne',pc:0xb8aca0,dach:'lupek'}});
 const ch=o=>Object.assign({dach:'gont_ciemny'},o||{}),st=(tc,o)=>Object.assign({tynk:'tynk_stary',tc,dach:'gont_ciemny'},o||{});
 M.dom({typ:'chata',x:7,z:49,w:8,d:6,swiatlo:.4,s:ch({dach:'gont_mech'})});M.dom({typ:'szopa',x:18,z:49,w:7,d:7,swiatlo:0,s:{sciana:'deski',dach:'gont_ciemny'}});M.dom({typ:'chata',x:28,z:48,w:10,d:9,schron:'heri',swiatlo:.7,s:ch({dach:'gont',komin:1})});
 M.dom({typ:'kamienica',x:6,z:62,w:6,d:7,swiatlo:.3,s:st(0xa89c88)});M.dom({typ:'szopa',x:16,z:64,w:8,d:7,swiatlo:0,s:{sciana:'bale',dach:'gont_mech'}});M.dom({typ:'chata',x:27,z:64,w:8,d:6,swiatlo:.5,s:ch()});M.dom({typ:'szopa',x:8,z:77,w:8,d:6,swiatlo:0,s:{sciana:'deski',dach:'gont_ciemny'}});M.dom({typ:'chata',x:30,z:77,w:8,d:6,swiatlo:.2,s:ch({dach:'lupek'})});
 M.dom({typ:'szopa',x:72,z:48,w:8,d:7,swiatlo:0,s:{sciana:'bale',dach:'gont_ciemny'}});M.dom({typ:'chata',x:84,z:48,w:8,d:6,swiatlo:.5,s:ch({dach:'gont'})});M.dom({typ:'kamienica',x:59,z:62,w:6,d:7,swiatlo:.3,s:st(0xa09a90,{dach:'lupek'})});M.dom({typ:'chata',x:70,z:64,w:9,d:6,swiatlo:.4,s:ch()});M.dom({typ:'szopa',x:85,z:63,w:8,d:7,swiatlo:0,s:{sciana:'deski',dach:'gont'}});M.dom({typ:'chata',x:62,z:77,w:8,d:6,swiatlo:.3,s:ch({dach:'gont_mech'})});M.dom({typ:'szopa',x:87,z:77,w:8,d:6,swiatlo:0,s:{sciana:'bale',dach:'gont_ciemny'}});
 // --- plac
 M.r('fontanna_krol',52,34);for(const [x,z,f] of [[42,28],[62,28,1],[42,40],[62,40,1]])M.r('swiety',x,z,{f:!!f});
 M.r('choragiew_krol',46.4,23.8).r('choragiew_krol',57.6,23.8,{f:1}).r('nedzarze',44,24.6).r('nedzarze',60.4,24.4,{f:1}).r('nedzarze',47.4,26.6,{s:.85}).r('dzwon',36.4,24.4).r('kareta',66.6,31.2,{f:1}).r('wozek_reczny',37,34.6);
 for(const [x,z] of [[38,21.6],[38,31],[38,45],[47.4,47],[47.4,56],[47.4,66.4],[47.4,78]]){M.r('latarnia_zl',x,z,{f:1,sw:[0xffb060,1,6,2.3]});M.r('latarnia_zl',104-x,z,{sw:[0xffb060,1,6,2.3]})}
 for(const z of [51.6,61.4,72.4,84])for(const x of [47.6,56.4])M.kosz(x,z,x>50);for(const x of [47.6,56.4])M.kosz(x,23.4,x>50);
 // --- dzielnica rodow
 M.kamien(0,'misa',19.6,20.2);for(const [x,z,k] of [[8,24.4,'jarzab'],[12.4,23.6,'glog'],[17.4,24.8,'jarzab'],[24,23.6,'glog'],[29.4,24.4,'jarzab']])M.r(k,x,z,{s:.86});
 M.plot([6,21.8,10.6,21.8],[14.4,21.8,20,21.8],[6,26.3,20,26.3]);M.r('kareta',9.6,39.4).r('kareta',26.6,18.2,{f:1}).r('klatka',33.4,38.8).r('nedzarze',21.4,40.2).r('beczka',5.4,37.4).r('choragiew_krol',5.6,18).r('donica_beczulka',11.6,17).r('donica_beczulka',15.4,17,{f:1}).r('lawka_prosta',27,37.6).r('czerep',33.6,45).r('czerep',70.6,45.4,{f:1}).r('kruk',5.4,45).r('zwloki',14.4,44);
 for(const [x,z,f] of [[22.6,17.6],[4.9,27.6],[14,37.4],[23,37.4,1]])M.latarnia(x,z,f);
 // --- klasztor ognia
 M.r('stos',85.6,31,{ogien:2});M.kamien(1,'misa',78.4,25.6);for(const z of [16,22,28,34])for(const x of [76.4,95.6])M.filar(x,z,{h:z===22&&x>90||z===34&&x<80?0:3.6,zlamany:z===22&&x>90||z===34&&x<80});
 M.r('choragiew',79.6,20.6).r('choragiew',92.4,20.6,{f:1}).r('czerep',80.6,43.2).r('czerep',89.6,43.2,{f:1}).r('czerep',71.2,25.8).r('czerep',71.2,34.6).r('nagrobek',93.4,26).r('nagrobek',93.4,36.6).r('nagrobek',78.2,37.6).r('drewno',89.6,33.4).r('drewno',81.4,34,{f:1}).r('kolo',91.6,29).r('zwloki',88.4,36.4).r('zwloki',80.2,29.4).r('stos',94,13.4).r('stos',77.8,13.4);
 for(const [x,z,f] of [[80.8,22.4],[91.4,22.4,1],[83.4,38.6],[86.8,38.6,1]])M.kosz(x,z,f);
 // --- biedota: zachod
 M.kamien(2,'misa',37.4,71.2);M.r('siano',5.8,58.4).r('beczka',16.4,56.4).r('beczka',26.4,57.4).r('stos',43.4,56.4,{ogien:1}).r('nedzarze',42.4,53).r('nedzarze',14.4,73).r('klatka',25.8,73.2).r('wozek_reczny',43.6,71).r('kolo',14.2,62.4).r('kon',36.4,62.6).r('kruk',5.2,75.4).r('stos',20,75.8,{ogien:1}).r('nedzarze',27.4,85.2,{f:1}).r('beczka',18.4,79.4).r('siano',42,85.4).r('dyby',44.6,63.6).r('kosz_polan',15.6,53).r('ceber',26,71).r('pniak_siekiera',5.6,85);
 // --- biedota: wschod
 M.kamien(3,'misa',84.6,74);M.r('szubienica',65.4,53.6).r('zwloki',68,56.4).r('kruk',60.4,52.8).r('beczka',82,56.2).r('stos',95.4,60.4,{ogien:1}).r('nedzarze',89.6,57.2).r('nedzarze',68.4,60.4,{f:1}).r('wozek_reczny',83,67.2,{f:1}).r('klatka',58.6,72.6).r('stos',72.4,75.8,{ogien:1}).r('siano',97.4,83).r('kon',74.2,84.8,{f:1}).r('beczka',85.4,82.4).r('kolo',98,65.4).r('nedzarze',94.6,85).r('kosz_polan',93.6,53).r('ceber',80.6,69.4).r('dyby',60.6,85);
 for(const [x,z,f] of [[17,57.8],[41.4,59],[26,76.2],[12.6,76],[70,58],[86.4,61.2],[70.6,76.4,1],[92,76]])M.latarnia(x,z,f);
 for(const [x,z] of [[36.4,68.8],[43.8,64.6],[9,72.6],[21.6,80.8],[40.2,82],[66.8,73],[78.4,58.8],[92.6,74.6],[76,78.4],[34.8,40.6]])M.r('zarodnia',x,z,{prop:{k:'rot_bloom'}});
 M.ziele({ziarno:71,na:[42],gat:[['kepa',5],['paproc',1.4],['glazy',.7,.8]],gestosc:.05,brzegi:.14});M.ziele({ziarno:72,na:[57],gat:[['kepa',4],['paproc',2]],gestosc:.3,brzegi:.4});
 M.brama(52,86.4,6.4);M.kociolek(60.4,45.4).kociolek(24.6,61.2);
 M.start0(52,82.6);M.region=ZL_REGION;M.idle=[52,45,15,10];M.gates=[[52*TS,23*TS],[13.5*TS,17*TS]];
 M.npc('izolda',EN?'Countess Isolda of Vermar':'Hrabina Izolda z Vermarów',18,17.4,IZOLDA_LINES).npc('ottokar',EN?"Count Ottokar, King's Treasurer":'Hrabia Ottokar, skarbnik korony',29.2,17.6,OTTOKAR_LINES).npc('aurel',EN?'Young Aurel of House Halder':'Młody Aurel z rodu Halderów',20.4,37.6,AUREL_LINES).npc('heri',EN?'Heri of the Royal Guard':'Heri, wojak z gwardii królewskiej',34.4,52.4,HERI_LINES).npc('seweryna',EN?'Seweryna, the Mourning Seamstress':'Seweryna, Krawcowa Żałobna',13.6,58.2,SEWERYNA_LINES).npc('chojrak',CHOJRAK_NM(),58.2,80.6);
 const w=M;w.altar={col:0xffcf70,pc:'#ffd27a',hint:(EN?'Bowls stand in four districts. Defeat enemies beside them. Avoid the rot flowers; they burst underfoot.':'W czterech dzielnicach stoją misy. Pokonuj przy nich wrogów. Omijaj kwiaty zgnilizny, pękają pod stopami.'),
      one:n=>(EN?`An offering bowl fills with golden light. Full: ${n} of 4.`:`Misa ofiarna napełnia się złotym światłem. Pełne: ${n} z 4.`),all:(EN?'The golden bowls overflow. Your wounds heal, and you gather 30 coins.':'Złote misy przelewają się. Rany się goją, a ty zbierasz 30 monet.')};
    w.wave={msg:(EN?'A procession of fire leaves the monastery. Monks lead a mob of madmen.':'Z klasztoru wychodzi procesja ognia. Mnisi prowadzą tłum szaleńców.'),list:[['monk',5],['madman',8]]}
 return M}
ATM[3]={amb:0x9298a4,ai:1.3,hs:0xacb0bc,hg:0x3e3834,hi:.78,fog:0x20202a,fd:.0082,clear:0x100c0e,mi:.4,mc:0xd2cad0,cold:0xe4e6f2,warm:0xffeed8};
DEPTH_CH[3]=[.95,.95,1.35,1.25,1,1.1,0x221c1a];GRADE[3]=[[.96,.98,1.05],[1.05,1.01,.94],1.02,1.07];ART_LIGHT[3]=[0xfff0dc,1.06,9.5];GRID[3]=[104,91];
function buildZlotogrod925(I){const cj=OSADA_TX.tp_ciosy_jasne[0],mm={m:kitMat('ciosy_jasne',0xbab6ac),c:kitMat('ciosy'),pil:7,blanki:1},kl={m:kitMat('ciosy_jasne',0x96928c),c:kitMat('ciosy',0x8e867c),pil:6},bl={img:I.kt_bloto,u:3.2,kol:0x7a2028,jas:1.5};
 mapaBuduj(I,{mur:0xc4bcae,filar:{m:kitMat('ciosy_jasne',0xa89a88),c:kitMat('ciosy')},sciany:{skala:{k:'kt_skala',u:4.6,kol:0x7e7672},styl:(x,z)=>x>=70&&z>=9&&z<44?kl:mm,wysoko:4.2},
  podloze:{domyslny:41,brzeg:[],woda:-9,sciany:[48,21],typy:{21:null,50:{img:cj,u:3.6,kol:0xa6a6a8},51:{img:I.kt_bruk,u:3.8,kol:0xf0e2c8,jas:1.12},41:{img:I.kt_bruk,u:3.8,kol:0xb8b0a4},42:{img:I.kt_ziemia,u:4.6,kol:0xa8988a},54:bl,56:{img:I.kt_popiol,u:4.6,kol:0xb8a498,jas:1.1},57:{img:I.kt_trawa,u:4.4,kol:0x8a8468},dno:{img:I.kt_ziemia,u:4,kol:0x9c9a90}},
   nakladki:[{kafle:[42],img:I.kt_ziemia,u:4.6,kol:0xa8988a,zasieg:1.1,na:[41,51]},{kafle:[41],img:I.kt_bruk,u:3.8,kol:0xb8b0a4,zasieg:.6,na:[42,57]},{kafle:[56],img:I.kt_popiol,u:4.6,kol:0xb8a498,zasieg:1.2,na:[41]},Object.assign({kafle:[54],zasieg:.9,na:[42,41,50]},bl),{kafle:[41],img:I.kt_ziemia,u:4.6,kol:0x9a8c7e,zasieg:1,tylkoWewn:1,plamy:n=>(1-kitGlad(.24,.36,n))*.8}]}})}
MAPY[3]={gen:genZlotogrod925,buduj:buildZlotogrod925};
