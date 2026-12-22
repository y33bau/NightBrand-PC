// ===== ROZDZIAL I: SPALONA OSADA (925): wies ulicowka ulozona od nowa z zestawu
/* Trzy ulice wschod-zachod, domy zawsze po ich polnocnej stronie (front ku kamerze), na poludniu tylko niskie rzeczy. Srodek: rynek ze studnia, nad nim spalona kaplica.
   Polnocny wschod: cmentarz z grobowcem (krypta). Wschod: sklep Margi. Polnocny zachod: chata Chojraka. Poludniowy zachod: oboz Zakonu, poludniowy wschod: staw.
   Dookola spalony las. Pozary dogasaja: z chat zostaly podmurowki i kominy, kilka domow stoi osmalonych. */
const OSADA_BRZEG=(x,z)=>x<9.5+(kitSzum(z*.23,2)-.5)*4||x>94.5+(kitSzum(z*.23,7)-.5)*4||z<11+(kitSzum(x*.21,4)-.5)*3||z>82.5+(kitSzum(x*.21,9)-.5)*3;
function genOsada(){const M=mapaNowa(42),droga=x=>Math.abs(x-51.5)<3;
 // staw i strumien, potem drogi: rynek (40), ulice (41), cmentarz (46)
 M.kolo(84,70.5,9.2,5.6,45,.35);M.rect(80,60,82,75,42);
 M.rect(62,12,87,24,46);
 M.droga([[51.5,96],[51.6,78],[50.6,66],[51.2,52]],4.4,41);M.droga([[-4,48.6],[16,46.8],[34,47.6],[51,48.6],[70,47],[88,46.6],[108,48.8]],4.2,41);
 M.droga([[12,25.6],[30,26.4],[52,25.4],[66,25.8],[84,25.6]],3.3,41);M.droga([[54.8,46],[54.6,34],[53.6,26]],3,41);M.droga([[25.4,46],[24.6,34],[25,27]],2.6,41);
 M.droga([[17,66],[34,66.6],[50,66],[66,66.4],[77.5,65]],3.2,41);M.droga([[77.6,64],[79,56],[78,48]],2.6,41);M.droga([[25.4,66],[25.6,72]],3,41);
 M.kolo(51.4,48.4,10.6,5.2,40,.3);M.rect(69,22,73,25,41);M.droga([[74.4,18.6],[71,21],[71,25]],2.4,41);
 // deska na staw: pomost rybaka
 M.rect(81,62,83,72,43);
 // --- domy: calych juz prawie nie ma
 const spal={spal:1,dach:'gont_ciemny',dc:0x6c625a};
 M.dom({typ:'chata',x:14,z:16,w:8,d:7,schron:'chata',bezGanku:1,swiatlo:1,s:{dach:'gont',r:.95}});
 M.dom({typ:'kantor',x:78,z:33,w:10,d:9,schron:'shop',szyld:'moneta',swiatlo:1,s:{tynk:'tynk_stary',tc:0xcfc4b0,dach:'gont',komin:1,bezWiezy:1,h:.9,r:.8}});
 M.dom({typ:'kaplica',x:42,z:29,w:7,d:9,swiatlo:0,s:{podm:'mur',pc:0xa49c92,dach:'lupek',dc:0x8a8684,h:.9,r:.95}});
 M.dom({typ:'grobowiec',x:72,z:12,w:5,d:4,swiatlo:1});
 M.dom({typ:'szopa',x:28,z:53,w:9,d:8,swiatlo:0,s:Object.assign({sciana:'bale_spalone',h:1.1,r:.95},spal)});
 M.dom({typ:'chata',x:12,z:36,w:7,d:6,swiatlo:0,s:Object.assign({r:.95},spal)});
 M.dom({typ:'kamienica',x:59,z:35,w:6,d:7,swiatlo:0,s:Object.assign({tynk:'tynk_stary',tc:0x8f8478,pc:0xa49c92},spal)});
 M.dom({typ:'chata',x:59,z:55,w:7,d:6,swiatlo:0,s:Object.assign({r:.95},spal)});
 M.dom({typ:'szopa',x:36,z:15,w:7,d:6,swiatlo:0,s:Object.assign({sciana:'bale_spalone'},spal)});
 M.ruina({x:26,z:15,w:7,d:7,f:1,ogien:1});M.ruina({x:47,z:15,w:7,d:7});M.ruina({x:29,z:36,w:8,d:7,ogien:2});M.ruina({x:68,z:36,w:7,d:7,f:1});
 M.ruina({x:14,z:54,w:8,d:7,ogien:1});M.ruina({x:42,z:55,w:6,d:6,f:1});M.ruina({x:69,z:55,w:7,d:7,ogien:1});M.ruina({x:88,z:52,w:6,d:6});
 // wnetrza schronien
 M.r('palenisko',17,18.2,{kol:[[0,0]]}).r('lozko',20,19.6,{kol:[[0,0],[0,-1]]}).r('stojak',15.7,20.4,{s:.8,kol:[[0,0]]});
 for(const x of [80.1,82.05,84,85.95])M.r('polki',x,34.9,{s:.95,kol:[[-1,0],[0,0]]});M.r('stol',81.4,37.9,{kol:[[-1,0],[0,0]]}).r('stol',84.8,37.9,{f:1,kol:[[-1,0],[0,0],[-2,0]]}).r('skrzynia',86.2,38.8,{kol:[[0,0]]}).r('beczka',79.8,38.9,{s:.8,kol:[[0,0]]});
 // --- cmentarz: murek, brama, rzedy grobow
 M.mur([62,11.8,87,11.8],[62,11.8,62,24],[87,11.8,87,24],[62,24,69,24],[73.2,24,87,24]);
 for(const [x,z,k] of [[64.6,15,'krzyz'],[67.4,15.2,'nagrobek'],[69.8,14.8,'krzyz'],[80.2,15,'nagrobek'],[82.8,15.2,'krzyz'],[85.2,14.8,'nagrobek'],[64.4,18.6,'nagrobek'],[67,18.4,'krzyz'],[80,18.8,'krzyz'],[82.6,18.4,'nagrobek'],[85.2,18.8,'krzyz'],[64.8,22,'krzyz'],[67.3,22.2,'nagrobek'],[80.4,22.2,'nagrobek'],[83.1,22,'krzyz']])M.r(k,x,z,{f:(x*7|0)%2});
 M.r('drzewo_wisielcow',77.4,21.6).r('dab_spalony',88.4,14.4,{s:.95}).r('kapliczka',68.2,26.9,{kol:[[0,0]]}).r('kapliczka',74.4,26.9,{f:1,kol:[[0,0]]}).kosz(71.4,17.6).kosz(77.7,17.6,1);
 // --- rynek i ulice
 M.kosz(43.6,43.6).kosz(58.6,51.8,1);M.r('szubienica',61.6,51.6).r('woz',40.6,52.4,{f:1}).r('drogowskaz',54.4,53.6).r('kolo',38,51.2).r('beczka',58,43.2).r('zwloki',45.6,53,{prop:{ambush:1}});
 M.r('siano',86,49.6).r('woz',91.6,42.6,{s:.95}).r('beczka',89.4,43).r('skrzynia',77,43.6).r('kosz_polan',89.6,41.4).latarnia(76.9,45);
 M.r('kon',33.6,49.8).r('czerep',47.8,57.5).r('czerep',54.8,60.6,{f:1}).r('czerep',47.6,63.6).r('czerep',54.9,70,{f:1}).r('kruk',57.6,65);
 M.r('zwloki',20.4,49.6).r('kolo',19,45).r('siano',11.6,44.4).r('beczka',36,44.6).r('zwloki',66,49.4,{prop:{ambush:1}}).r('kruk',65.6,45.2,{f:1});
 M.r('beczka',35.6,22.6).r('kolo',45,23.4).r('zwloki',57.6,27.6,{prop:{ambush:1}}).r('drewno',23.4,22.4).r('pniak',12.8,24).r('kon',46.6,28.2,{f:1}).r('siano',56.8,20.4);
 M.latarnia(23.2,24).r('ceber',22.8,22.9);
 // --- oboz Zakonu: resztki palisady, namioty, stos, choragwie
 M.palisada([14,71,14,81],[14,71,23.6,71],[27.8,71,37,71],[37,71,37,77.6]);M.brama(25.7,71,4.2);
 M.r('namiot',18,75.4).r('namiot',33,75.2,{f:1}).r('namiot',18.4,80.6,{s:.92}).r('stos',25.8,77.4,{ogien:2}).r('choragiew',22.4,74).r('choragiew',29.6,74,{f:1}).r('skrzynia',30.4,79.6).r('stojak',21.8,78.6).r('czerep',23.4,69.8).r('czerep',28.2,69.8,{f:1}).r('beczka',35,79.8);
 // --- staw
 M.r('lodz_wrak',86.6,64.6,{f:1}).r('kosz_polan',79.7,62.4).r('ceber',80.2,63.6).r('glazy',93.2,66.4).r('glaz',75,73.4);
 // --- plac przy bramie poludniowej: tu zaczyna sie noc
 M.kosz(48,80.4).kosz(55.2,80.4,1);M.r('beczka',57.4,78.6).r('siano',62.4,76.4).r('zwloki',58.6,72.6);
 M.plot([6,82.6,48.2,82.6],[54.8,82.6,97,82.6],[57,74,66,74],[66,74,66,79]);M.brama(51.5,82.6,6.4);
 M.plot([38,29.8,38,34.4],[31,34.4,38,34.4],[21,30,21,34.6],[10.6,34.6,21,34.6],[57,30.2,66,30.2],[66,30.2,66,33.8],[38.6,63.4,40.4,63.4],[57.2,52.8,57.2,53.6]);
 // cztery groby spalonych na krancach osady
 M.kamien(0,'nagrobek',12.6,28.6).kamien(1,'nagrobek',91.2,29.2).kamien(2,'nagrobek',11.8,66.4).kamien(3,'nagrobek',73,79.6);
 M.kociolek(32.5,30.4).kociolek(86,58.4);
 // --- granica: spalony las, ku krawedzi coraz gesciej; droga wychodzi z mapy, ale zamyka ja noc
 M.zamknij((x,z)=>OSADA_BRZEG(x,z));
 const GAT=[['sosna_spalona',5,1.15],['brzoza_naga',3],['dab_spalony',2.4,1.05],['swierk_suchy',1.6],['kikut',1.2,.8]];
 M.las({ziarno:92511,gat:GAT,krok:[2.55,2.35],blok:0,gdzie:(x,z)=>{if(!OSADA_BRZEG(x,z)||droga(x)&&z>78||Math.abs(z-47.8)<3.2&&(x<12||x>92))return 0;return z>84?.5:.86}});
 // pojedyncze drzewa w srodku: przy plotach i za domami, nigdy na ulicy ani przed frontem
 M.las({ziarno:92512,gat:[['brzoza_naga',4,.92],['sosna_spalona',4],['kikut',3,.7],['dab_spalony',1.4,.85]],krok:[5.2,4.6],x0:10,x1:94,z0:12,z1:80,gdzie:(x,z)=>M.get(Math.floor(x),Math.floor(z))===42&&M.wolne(x,z,2)&&!OSADA_BRZEG(x,z)&&!(z>70&&x<62)?.62:0});
 M.ziele({ziarno:92513,na:[42,46],gat:[['kepa',6],['wrzos',1,.75]],gestosc:.055,brzegi:.17,zakres:[2,6,102,88]});
 M.ziele({ziarno:92514,na:[42],gat:[['glaz',2,.7],['pniak',1,.7]],gestosc:.006,brzegi:.004,zakres:[10,12,94,82]});
 {const R=rng(92515);for(let i=0;i<34;i++){const a=i/34*6.283,x=84+Math.cos(a)*(9.6+R()*.8),z=70.5+Math.sin(a)*(6+R()*.6);if(M.get(Math.floor(x),Math.floor(z))===42&&R()<.7)M.r('trzcina',x,z,{s:.8+R()*.4,f:R()<.5})}}
 M.start0(51.5,78.6);M.region=()=>'village';
 M.npc('elder',EN?'Dying Old Man':'Umierający przy studni',50.8,46.6,ELDER_LINES,{solid:[50,46]}).npc('marga',EN?'Marga, the Bone Trader':'Marga, handlarka kości',83.1,37.6,MARGA_LINES,{talkR:50,approach:[83.1*TS,39.3*TS]})
  .npc('wit',EN?'Brother Wit, Prisoner in the Stocks':'Brat Wit, więzień w dybach',45.4,73.2,WIT_LINES,{solid:[45,73]}).npc('chojrak',CHOJRAK_NM(),18.4,20.6,CHOJRAK_LINES).npc('nawoj',EN?'Nawoj, Keeper of Names':'Nawoj, Strażnik Imion',66.4,26.9,NAWOJ_LINES);
 for(const [x,z] of [[50,46],[51,46],[50,45],[51,45],[44,72],[45,72],[46,72]])M.kol(x,z);
 M.margaSpot=[83.1*TS,37.6*TS];M.crypt={x:74.5*TS,y:17.6*TS};
 M.altar={col:0x9ad0ff,pc:'#bfe8ff',hint:EN?'The burned lie at the four corners of the settlement. Defeat enemies at their graves so the dead can leave.':'W czterech krańcach osady leżą spaleni. Pokonuj wrogów przy ich grobach, żeby zmarli mogli odejść.',
  one:n=>EN?`The grave flares with a pale light. Souls at rest: ${n} of 4.`:`Grób rozbłyska bladym światłem. Dusze w spokoju: ${n} z 4.`,all:EN?'The graves fall quiet. Your wounds close. 30 coins are left in the ash.':'Groby cichną. Rany się goją. W popiele zostało 30 monet.'};
 M.wave={msg:EN?'A crusade of the Holy Order marches in from the southern road. Fanatics advance in column.':'Od południowej drogi nadciąga krucjata Zakonu. Fanatycy maszerują kolumną.',list:[['knight',7],['possessed',6]]};
 return M}
// swiatlo: noc po deszczu, chlodny ksiezyc, dogasajace pozary
ATM[1]={amb:0x98a0b2,ai:1.3,hs:0xa8bacf,hg:0x5a463a,hi:.8,fog:0x26313d,fd:.008,clear:0x19212b,mi:.46,mc:0xb9c8e2,cold:0xdfe8f4,warm:0xffe2c0};
DEPTH_CH[1]=[.95,.95,1.35,1.25,1,1.1,0x1c2026];GRADE[1]=[[.96,.99,1.05],[1.09,1.01,.9],1.05,1.1];ART_LIGHT[1]=[0xffe0bc,1.15,9.5];GRID[1]=[104,91];
function buildOsada(I){mapaBuduj(I,{spal:true,palisada:'zweglona',mur:0xb4aca2,obrzeze:{img:I.kt_popiol,u:4.4,kol:0x6a645e},woda:{kol:0x6f8288,skala:5.8,naturalne:[42,41,46]},
 podloze:{typy:{40:{img:I.kt_rynek,u:3.6,kol:0xf2e8dc},41:{img:I.kt_droga,u:4.4,kol:0xc0b4a8},42:{img:I.kt_ziemia,u:4.6,kol:0xa8a096},43:{img:I.kt_deski,u:2.7,kol:0xa09488,twarda:1,obrot:0},44:{img:I.kt_popiol,u:3.6,kol:0x8e8680},46:{img:I.kt_cmentarz,u:4.6,kol:0xbcb6a4},dno:{img:I.kt_ziemia,u:4,kol:0x9c9486}},
  nakladki:[{kafle:[42],img:I.kt_popiol,u:4.4,kol:0xaaa49e,zasieg:1,tylkoWewn:1,plamy:n=>kitGlad(.46,.66,n)*.92},{kafle:[42],img:I.kt_trawa,u:4.4,kol:0x8a8a72,zasieg:1,tylkoWewn:1,plamy:n=>1-kitGlad(.3,.42,n)},
   {kafle:[46],img:I.kt_cmentarz,u:4.6,kol:0xbcb6a4,zasieg:.9,na:[42]},{kafle:[41],img:I.kt_droga,u:4.4,kol:0xc0b4a8,zasieg:1,na:[42,46]},{kafle:[40],img:I.kt_rynek,u:3.6,kol:0xf2e8dc,zasieg:.8,na:[42,41]},{kafle:[44],img:I.kt_popiol,u:3.6,kol:0x8e8680,zasieg:1.2,na:[42]}]}})}
MAPY[1]={gen:genOsada,buduj:buildOsada};
