// ===== ROZDZIAL VI: CYTADELA WIERZYCIELI (925): twierdza ulozona od nowa z zestawu
/* Os: brama, dziedziniec, sala sadu z czerwonym chodnikiem, sala tronowa. Zachod: kancelaria, nad nia lochy. Wschod: skarbiec, nad nim krypta relikwii.
   Kazda sala ma co najmniej dwa wyjscia, wiec wszedzie da sie krazyc. Meble stoja przy scianach, srodki sal sa puste; ksiazek na posadzce nie ma (decyzja autora).
   Kafle: 70 dziedziniec, 71 czarny marmur, 72 kancelaria, 73 chodnik, 74 skarbiec, 75 lochy i droga przez dziedziniec, 76 sala tronowa, 77 atrament, 21 mur. */
const CYT_REGION=(x,z)=>z>=68?'dziedziniec':z>=35?(x<32?'kancelaria':x>=72?'skarbiec':'sala'):x>=36&&x<68?'tron':'krypta';
function genCytadela925(){const M=mapaNowa(21);
 M.rect(6,70,98,87,70);M.rect(50,70,54,87,75);M.rect(34,40,70,66,71);M.rect(6,36,30,66,72);M.rect(74,36,98,66,74);M.rect(6,8,34,30,75);M.rect(70,8,98,30,75);M.rect(38,6,66,34,76);
 // przejscia
 M.rect(47,66,57,70,71);M.rect(15,66,21,70,72);M.rect(83,66,89,70,74);M.rect(47,34,57,40,71);M.rect(15,30,21,36,75);M.rect(83,30,89,36,75);
 for(const z of [44,57]){M.rect(30,z,34,z+5,71);M.rect(70,z,74,z+5,71)}M.rect(34,18,38,24,75);M.rect(66,18,70,24,75);
 // chodniki i plamy atramentu
 M.rect(49,12,55,68,73);M.rect(16,41,20,63,73);for(const [x,z,a,b] of [[25,45,2.4,1.5],[10,59,1.8,1.2],[28.4,24.6,2.4,1.4],[90,20,2.2,1.4]])M.kolo(x,z,a,b,77,.35,[72,75]);
 // cele w lochach: niskie scianki
 M.rect(13,8,14,14,21);M.rect(22,8,23,14,21);
 // --- dziedziniec
 M.brama(52,86.6,6.4);
 for(const [x,z,f] of [[44.6,72.2],[59.4,72.2,1]])M.r('posag_b',x,z,{s:1.35,f:!!f});
 for(const [x,z,f] of [[46,70.9],[58,70.9,1],[14,70.9],[22,70.9,1],[82,70.9],[90,70.9,1],[47.4,85],[56.6,85,1]])M.kosz(x,z,f);
 for(const [x,f] of [[38,0],[66,1]])M.r('choragiew',x,71.3,{f});
 M.r('szubienica',29,77.6).r('dyby',34.4,82.4).r('klatka_c',19.4,75);
 M.r('woz_plotno',92,80.6).r('studnia',76,77.6);
 for(const [x,z,f] of [[30,72.4],[74,72.4,1],[44,80.6],[60,80.6,1]])M.latarnia(x,z,f);
 /* dwie kamienne bramy na osi: do sali sadu i do sali tronowej */for(const z of [69,39])for(const x of [47,48,55,56])M.kol(x,z);
 // --- sala sadu
 const F=(x,z,o={})=>M.filar(x,z,o);for(const z of [45.5,51.5,57.5,63.5])for(const x of [42.5,61.5])F(x,z,{h:4.4,r:.46});
 M.r('waga',44.4,42,{s:1.5}).r('waga',59.6,42,{s:1.5,f:1}).r('posag_b',38.4,41.6,{s:1.1}).r('posag_b',65.6,41.6,{s:1.1,f:1});
 for(const z of [47.4,51,60.6])M.r('lawa_c',36.8,z,{kol:[[-1,0],[0,0]]}).r('lawa_c',67.2,z,{f:1,kol:[[-1,0],[0,0]]});for(const [x,z] of [[46.4,48.6],[57.6,48.6],[46.4,60.6],[57.6,60.6]])M.r('kandelabr',x,z,{sw:[0xffc070,.9,5,1.5]});
 for(const x of [35.4,68.6])M.kosz(x,55.4,x>50);
 // --- kancelaria
 for(const [x,k] of [[7.6,'regal'],[9.9,'regal_zwoje'],[12.2,'regal'],[23.6,'regal_zwoje'],[25.9,'regal'],[28.2,'regal_zwoje']])M.r(k,x,37.3);
 for(const z of [43.4,52])M.r('biurko',8.6,z).r('kandelabr',11,z-.4,{s:.9,sw:[0xffc070,.7,4,1.3]});M.r('biurko',27,56.4,{f:1});M.r('kandelabr',24.6,55.8,{s:.9,sw:[0xffc070,.7,4,1.3]}).r('pulpit',24.4,38.8);
 // --- skarbiec
 for(const x of [77.4,81])M.r('skarbiec',x,37.4);for(const x of [91.4,95])M.r('skarbiec',x,37.4,{f:1});
 for(const [x,z,f] of [[76,43],[96,42.6,1],[76.2,63.8],[95.6,63.4,1]])M.r('kufer_zloto',x,z,{f:!!f});for(const [x,z,f] of [[78.2,43.6],[94,43.6,1],[78.6,64.4]])M.r('zloto_kopiec',x,z,{f:!!f});
 for(const [x,z] of [[80.6,44.6],[91.4,44.6],[80.6,58],[91.4,58]])M.r('slup_klodka',x,z);M.r('waga',86,49.4,{s:1.25}).r('zbroja',84,38).r('zbroja',88.2,38,{f:1});
 for(const [x,z] of [[79,40],[93,40],[84,51],[88,51]])M.r('kandelabr',x,z,{sw:[0xffc870,.9,5,1.5]});
 // --- lochy
 M.r('loze',9,10).r('kajdany',11.4,9.6,{f:1}).r('loze',16.6,10).r('kajdany',19.6,9.6).r('kajdany',28,9.6).r('klatka_c',31.4,11,{f:1}).r('klatka_c',8,18.4).r('dyby',26.4,20.6);
 for(const [x,z,f] of [[13.5,16.4],[22.5,16.4,1],[32.6,16.4],[10,24.6],[27.4,26.6,1]])M.kosz(x,z,f);
 // --- krypta relikwii
 for(const [x,z,f] of [[74.6,12],[79.6,12],[92.4,12,1],[96,16.4,1],[74.4,27],[95.2,27,1]])M.r('sarkofag',x,z,{f:!!f});for(const [x,z,f] of [[84.2,10.2],[87.8,10.2,1]])M.r('relikwiarz_c',x,z,{f:!!f});for(const [x,z,f] of [[82,9.4],[90,9.4,1]])M.r('posag_a',x,z,{f:!!f,kol:[[0,0]]});
 for(const [x,z] of [[82,13],[90,13],[78,26],[92,26.4]])M.r('kandelabr',x,z,{sw:[0xffc070,.85,4.6,1.4]});
 // --- sala tronowa
 for(const z of [13.5,20.5,27.5])for(const x of [43.5,60.5])F(x,z,{h:4.6,r:.48});
 M.r('tron',52,9.8,{s:1.75,kol:[[-2,0],[-1,0],[0,0],[1,0],[-1,-1],[0,-1]]}).r('posag_b',46.2,9,{s:1.35}).r('posag_b',57.8,9,{s:1.35,f:1}).r('choragiew',41,8.2).r('choragiew',63,8.2,{f:1}).r('zloto_kopiec',55.8,9.6).r('zloto_kopiec',48,10,{f:1});
 for(const z of [14,21,28])M.r('kandelabr',47.4,z,{sw:[0xffb870,.9,5,1.5]}).r('kandelabr',56.6,z,{f:1,sw:[0xffb870,.9,5,1.5]});for(const [x,z,f] of [[39.4,14],[64.6,14,1],[39.4,30.6],[64.6,30.6,1]])M.kosz(x,z,f);
 // zaniedbany dziedziniec: trawa przy murach, dwa nagie drzewa
 M.r('brzoza_naga',9.6,76).r('brzoza_naga',95,84,{f:1});M.ziele({ziarno:91,na:[70],gat:[['kepa',5,.8],['wrzos',1.4,.7]],gestosc:.012,brzegi:.3,zakres:[6,70,98,87]});
 M.kociolek(82,82.3).kociolek(25.4,49.4).kociolek(86,24.4);
 M.start0(52,82.6);M.region=CYT_REGION;M.idle=[52,76,22,6];
 M.npc('skryba',EN?'Condemned Scribe':'Skazany Skryba',18,12.4,SKRYBA_LINES).npc('straznik',EN?'The Guard Who Fled':'Strażnik, który uciekł',38,76.4,STRAZNIK_LINES).npc('pieczetnik',EN?'The Senior Bookkeeper':'Starszy Księgowy',11.6,48.8,PIECZETNIK_LINES).npc('lucjan',EN?'Lucjan, the Eraser':'Lucjan, Wymazywacz',25.6,39.8,LUCJAN_LINES).npc('chojrak',CHOJRAK_NM(),57.6,80);
 return M}
// swiatlo: zimny kamien, cieple swiece, fiolet przy tronie
ATM[5]={amb:0x9a99a8,ai:1.28,hs:0xa8aabe,hg:0x3c3236,hi:.76,fog:0x17161e,fd:.0078,clear:0x0b0a0f,mi:.34,mc:0xc6c8de,cold:0xe2e4f4,warm:0xffe4c8};
DEPTH_CH[5]=[.95,.95,1.35,1.25,1,1.1,0x1b1a21];GRADE[5]=[[.97,.98,1.04],[1.07,1.01,.93],1.03,1.09];ART_LIGHT[5]=[0xffecd4,1.12,9.5];GRID[5]=[104,91];
function buildCytadela925(I){const bordo=KIT_KOL('bordo',0x5c1a22),wew={m:kitMatI('wl_c5_mur',3.4,0xb4b2ba),c:kitMat('ciosy',0x9c98a0),pas:bordo,pil:6},zew={m:kitMatI('wl_c5_mur',3.4,0xc4c2c8),c:kitMat('ciosy',0xb0acb2),pil:7,blanki:1},loch={m:kitMatI('cc0_c5_loch',3.2,0x9c9a9e),c:kitMat('ciosy',0x86828a)};
 mapaBuduj(I,{mur:0xb0acb2,filar:{m:kitMat('granit',0x9a98a2),c:kitMat('ciosy',0xb0acb4),pas:bordo},sciany:{skala:{k:'cc0_c5_loch',u:5.2,kol:0x8e8c94,gladka:1},styl:(x,z)=>z>=70?zew:x<34&&z<30||x>=70&&z<30?loch:wew,wysoko:4.6},
  podloze:{domyslny:70,brzeg:[],woda:-9,sciany:[48,21],typy:{21:null,70:{img:I.cc0_c5_dziedziniec,u:4.8,kol:0xb8b8c0},71:{img:I.cc0_c5_marmur,u:5,kol:0xd8d4dc,jas:1.5},72:{img:I.cc0_c5_archiwum,u:4,kol:0xb4b0b4},73:{img:I.cc0_c5_dywan,u:4,kol:0xf0d8d4,jas:1.35,twarda:1},74:{img:I.cc0_c5_skarbiec,u:4,kol:0xf0e0cc,jas:1.45,twarda:1},75:{img:I.cc0_c5_loch,u:4.6,kol:0xa8a6ac},76:{img:I.cc0_c5_pieczec,u:4,kol:0xf0e4e8,jas:1.6,twarda:1},77:{img:I.cc0_c5_atrament,u:3.6,kol:0x9c9aa4}},
   nakladki:[{kafle:[77],img:I.cc0_c5_atrament,u:3.6,kol:0x9c9aa4,zasieg:.8,na:[72,75]},{kafle:[70],img:I.kt_ziemia,u:4.6,kol:0x8c867e,zasieg:1,tylkoWewn:1,plamy:n=>(1-kitGlad(.26,.4,n))*.62},{kafle:[75],img:I.kt_ziemia,u:4.6,kol:0x5c5854,zasieg:1,tylkoWewn:1,plamy:n=>kitGlad(.56,.72,n)*.55}]},
  bryly:()=>{for(const z of [69.4,39.4])kitCzesc(kitKawal(52,z),'brama',52,0,z,{sx:1.15,mat:{ciosy:kitMatCz('ciosy',0xd2ced6)}})},
  wiecej:()=>{W.LSRC.push({col:0x9a6aff,base:1.4,dist:9,x:52,y:1.6,z:11.4,kind:'rune',ph:1},{col:0xffcf70,base:1.1,dist:10,x:86,y:1.8,z:50.6,kind:'fire',ph:2})}})}
MAPY[5]={gen:genCytadela925,buduj:buildCytadela925};
