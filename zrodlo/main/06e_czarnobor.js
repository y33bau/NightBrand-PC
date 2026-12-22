// ===== ROZDZIAL V: CZARNOBOR (925): dolina ulozona od nowa z zestawu
/* Od poludnia: oboz uciekinierow za palisada, laki i rzeka z kladka, pole kurhanow z kamiennym kregiem na wschodzie, dalej na zachodzie bagno z grobla i chata
   na palach, na wschodzie gesty bor ze Swietym Debem, na polnocy Lysa Gora z kregiem ognisk. Jedna droga laczy oboz z gora, boczne sciezki prowadza do kregu, debu i chaty.
   Kafle: 60 bor, 61 droga, 62 laka, 63 pole kamieni, 64 brod (wolniej), 65 bagno (wolniej), 66 grobla, 67 udeptana ziemia, 43 deski. */
const CZB=(x,z)=>x<6.5+(kitSzum(z*.21,3)-.5)*4||x>97.5+(kitSzum(z*.19,8)-.5)*4||z<5.5+(kitSzum(x*.23,5)-.5)*3||z>87.5+(kitSzum(x*.2,11)-.5)*1.6,
 CZ_RZEKA=x=>61.4+2.2*Math.sin(x*.105+.8)+1.1*Math.sin(x*.041),CZ_OBOZ=(x,z)=>x>33&&x<71.5&&z>69,
 CZ_REGION=(x,z)=>CZ_OBOZ(x,z)?'camp':z>=56?'meadows':z>=40?'stones':z<18&&x>31&&x<74?'hill':x<46?'marsh':'forest',CZ_DRZEWA=new Set('swierk jarzab glog brzoza_naga drzewo_bagno1 drzewo_bagno2 drzewo_bagno3 dab_spalony'.split(' '));
function genCzarnobor925(){const M=mapaNowa(60);
 M.rect(0,55,MW,MH,62);M.rect(0,40,MW,55,63);M.kolo(8,58,14,4,62,.5);M.kolo(56,56,16,3,62,.5);M.kolo(90,42,14,4,60,.5);M.kolo(16,41,12,3,60,.5);
 M.kolo(52,10.5,21,8.6,63,.2);M.kolo(52,10.6,9.6,4.8,67,.15);
 // rzeka: cala do przejscia w brod, ale spowalnia; droga idzie kladka
 for(let x=0;x<MW;x++){const c=CZ_RZEKA(x+.5);for(let z=Math.floor(c-2.1);z<=c+1.7;z++)M.set(x,z,64)}
 // bagno: rozlewiska z krzywym brzegiem
 for(const [x,z,a,b] of [[13,13,6,3.6],[26,13.4,5.4,3],[11,28.6,5,4.4],[24.4,31.4,6.4,3.4],[36.6,33.4,4.2,2.6],[37.6,20,3.4,2.1],[18,36.6,3.2,1.8]])M.kolo(x,z,a,b,65,.5,[60]);
 M.rect(35,71,70,87,67);M.rect(0,87,MW,MH,60);
 // drogi
 M.droga([[52,88],[52,69],[50.6,65],[50.4,58],[47.6,53],[50.6,45],[55.4,38.6],[53.4,31],[50.4,24],[52,17]],3.4,61);
 M.droga([[53,34.6],[64,33.4],[74,30.6],[83,30.6]],2.8,61);M.droga([[49,49.4],[62,48.4],[74,49.4]],2.8,61);
 M.droga([[51,26.4],[42,26],[33,22.6],[24,21.6],[16.4,21.4]],3,66);
 M.kolo(83,28.4,7.4,4.4,67,.25);M.kolo(80.6,49.4,8.4,5.6,63,.2);M.kolo(80.6,49.6,4.6,2.8,66,.2);M.kolo(15.4,21.4,4.4,2.6,66,.25);
 M.most(48,58,53,65,43,1);for(let z=58;z<65;z++){M.kol(47,z);M.kol(53,z)}
 // --- oboz uciekinierow
 M.palisada([35,70.4,48.6,70.4],[55.4,70.4,70,70.4],[35,70.4,35,87],[70,70.4,70,87]);M.brama(52,70.4,6);
 M.r('krag_ognia',52,78.2,{s:1.15,ogien:2,kol:[[0,0],[-1,0]]});M.r('lawa_stara',48,78.8).r('lawa_stara',56.2,79,{f:1}).kosz(48.2,72.4).kosz(55.8,72.4,1);
 M.r('woz_plotno',41,75.4).r('woz_plotno',64.6,84,{f:1}).r('szalas',45.4,75).r('szalas',38.6,80.6,{f:1}).r('szalas',60,75.2,{f:1}).r('namiot',66.4,75.6,{f:1}).r('drewutnia',45.6,84.4).r('skory',57.8,84.8).r('pniak_siekiera',47.4,82.2);
 M.r('mogila',66,87).r('mogila',68.2,85.8,{f:1});
 for(const [x,z,f] of [[65.6,79.4],[67.2,80.2,1],[68.4,79]])M.r('ul',x,z,{f:!!f});M.latarnia(44,72.4).latarnia(60,72.4,1);
 M.r('pal_czaszki',48,68.8,{s:.95}).r('pal_czaszki',56,68.8,{f:1,s:.95});
 // --- laki i rzeka
 M.r('szubienica_las',57.6,57.2).r('strach',28.6,67.4).r('owczarnia',80,69.4).r('lodz_wrak',26,60.6).r('kapliczka_las',45.6,66.6).r('drogowskaz',47,49.4);
 M.zagroda(75.6,71.4,12.4,6.6,{co:'wybieg',wej:'w',ziarno:9});
 // --- pole kurhanow i kamienny krag
 M.barrows=[];for(const [x,z,f] of [[12.6,46.4],[23.6,44.2,1],[33.4,50.4],[37.8,43.2,1],[62,42.6],[66.6,54.6,1],[92.6,47.4],[25,53.6]]){M.kolo(x,z-.4,3,1.7,66,.3,[63,62,60]);M.r('kurhan',x,z,{f:!!f,s:.96});M.barrows.push({x:x*TS,y:z*TS+14})}
 [[80.6,44.6,'kamien_runiczny'],[86.2,48,'menhir_runy'],[84.4,53.8,'kamien_runiczny'],[77,54,'menhir_runy'],[75,48,'kamien_runiczny']].forEach(([x,z,k],i)=>M.kamien(i,k,x,z,{s:1.25,f:i%2}));M.r('ofiara',80.6,50);
 for(const [k,x,z,s,f] of [['kamien1',72,43.4,.9],['kamien3',89.6,44,.8],['kamien2',16.4,51.4,.85]])M.r(k,x,z,{s,f:!!f});
 M.r('kosci_zwierz',19.6,48.6,{f:1});
 // --- bagno: chata na palach na koncu grobli
 M.r('chata_pale',14.6,19.8);M.r('ambona',22.6,18.4).r('lodz_wrak',10.6,24.2,{f:1}).r('kloda_mech',29,27.2).r('pomost_stary',19.4,15.6).r('leze',9.4,35.2);
 M.latarnia(18.8,20.2).latarnia(27.4,20.2,1);
 M.wisps=[[12,12.4],[16,14.4],[25,12.6],[28.6,14.4],[10.4,28],[13,31],[23,31],[27.4,32.4],[37,33.4]].map(([x,z])=>({x,z}));
 // --- Lysa Gora: krag ognisk i bozek
 for(const [x,z] of [[45.2,8.6],[45.4,13],[50,14.6],[55.4,14.4],[59,12.6],[58.8,8.4]])M.r('stos',x,z,{s:.72,ogien:1});
 M.r('bozek',52,9.6,{s:1.75,kol:[[0,0],[-1,0]]}).r('kopiec_swiece',49.6,10.4).r('kopiec_swiece',54.6,10.4,{f:1}).r('pal_czaszki',47.6,17.2).r('pal_czaszki',56.4,17.2,{f:1}).r('kamien3',66.6,10.4,{s:.8});
 // --- Swiety Dab
 M.r('dab_swiety',83,25.8,{kol:[[-1,0],[0,0],[1,0],[0,-1]]}).r('ofiara',79.8,27.6).r('kopiec_swiece',86.4,27.4).r('kapliczka_las',89.4,29);
 M.r('leze',93,14.6).r('kloda_mech',75,36.6);
 M.kociolek(30.6,57.2).kociolek(72.4,57.3).kociolek(31.6,25.3);
 // --- las: gesty brzeg doliny, bor na wschodzie, kepy na lakach, martwe drzewa na bagnie
 M.zamknij((x,z)=>CZB(x,z));const BOR=[['swierk',7,1.25],['swierk',4,1],['jarzab',1.1,1],['brzoza_naga',1.2,1]],pole=(x,z)=>M.get(Math.floor(x),Math.floor(z));
 M.las({ziarno:4001,gat:BOR,krok:[2.5,2.3],blok:0,z1:84,gdzie:(x,z)=>CZB(x,z)?.92:0});M.las({ziarno:4002,gat:[['glog',2,.8],['kikut',3,.9],['swierk',2,.72]],krok:[3.4,2.6],blok:0,z0:84,gdzie:(x,z)=>!CZB(x,z)||Math.abs(x-52)<4?0:x<34||x>71?.8:z>90?.5:.16});
 M.las({ziarno:4003,gat:BOR,krok:[3.5,3.2],x0:60,x1:98,z0:6,z1:40,gdzie:(x,z)=>pole(x,z)===60&&M.wolne(x,z,1.5,[31,61,67,66])&&!CZB(x,z)&&Math.hypot((x-83)/9,(z-28)/7)>1&&!(z>30&&z<33&&x>76&&x<90)?.8:0});
 M.las({ziarno:4004,gat:[['drzewo_bagno1',3],['drzewo_bagno2',3],['drzewo_bagno3',3],['brzoza_naga',2]],krok:[4.6,4.2],x0:7,x1:47,z0:7,z1:41,gdzie:(x,z)=>(pole(x,z)===60||pole(x,z)===65)&&M.wolne(x,z,1.6,[31,61,67,66])&&!CZB(x,z)?.66:0});
 M.las({ziarno:4005,gat:[['swierk',3,1.05],['jarzab',3,.95],['brzoza_naga',2],['glog',2,.85]],krok:[4.8,4.4],x0:7,x1:97,z0:40,z1:86,gdzie:(x,z)=>[60,62,63].includes(pole(x,z))&&M.wolne(x,z,1.8,[31,61,64,43,66])&&!CZB(x,z)&&!CZ_OBOZ(x,z)&&Math.hypot((x-80.6)/10,(z-49.4)/8)>1&&!(z>66&&Math.abs(x-52)<8)?(pole(x,z)===62?.6:.24):0});
 M.treeP=M.plan.rek.filter(([k,x,z])=>CZ_DRZEWA.has(k)&&!CZB(x,z)).map(([k,x,z])=>({x:x*TS,y:z*TS}));
 // --- poszycie
 M.ziele({ziarno:41,na:[60],gat:[['paproc',5],['kepa',3],['glaz',.7,.8],['pniak',.5,.8]],gestosc:.075,brzegi:.16,zakres:[2,3,102,89]});M.ziele({ziarno:42,na:[62],gat:[['kepa',6],['wrzos',2.4,.85],['paproc',.8]],gestosc:.09,brzegi:.16,zakres:[2,40,102,89]});
 M.ziele({ziarno:44,na:[67],gat:[['kepa',5,.8],['kepa',2,.6]],gestosc:.035,brzegi:.2,zakres:[34,70,71,88]});M.ziele({ziarno:43,na:[63],gat:[['kepa',3],['wrzos',3,.8],['glaz',1.2,.7]],gestosc:.05,brzegi:.08,zakres:[2,3,102,56]});
 {const R=rng(4401);for(let z=4;z<68;z++)for(let x=4;x<100;x++){const t=M.get(x,z);if((t===65||t===64)&&R()<(t===65?.26:.1)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>[60,62,63].includes(M.get(x+a,z+b))))M.r('trzcina',x+.2+R()*.6,z+.3+R()*.6,{s:.75+R()*.45,f:R()<.5,kol:0})}}
 M.start0(52,82.6);M.region=CZ_REGION;M.idle=[52,62,14,8];
 M.npc('wierz',EN?'Wierzchoslava, the Whisperer':'Wierzchosława, szeptucha',49.4,80.6,WIERZ_LINES).npc('bartosz',EN?'Bart the Scout':'Bartosz Tropiciel',46.4,56.2,BARTOSZ_LINES).npc('wolch',EN?'Volch, Pagan Priest':'Żerca Wołch',83.4,30.6,WOLCH_LINES)
  .npc('dobromir',EN?'Dobromir, Keeper of Empty Hives':'Dobromir, Pszczelarz Pustych Uli',64,81.2,DOBROMIR_LINES).npc('chojrak',CHOJRAK_NM(),57.4,81.4).npc('boginka','',90.6,13.4,[],{lure:true,art:'boginka_lure'});
 M.altar={col:0x7fd0ff,pc:'#7fd0ff',one:n=>EN?`The stone flares blue. Stones awakened: ${n} of 5.`:`Kamień rozbłyska błękitem. Obudzone kamienie: ${n} z 5.`,all:EN?'The circle closes. An old power heals your wounds and casts 30 coins from the earth.':'Krąg się zamyka. Stara moc leczy twoje rany i wyrzuca z ziemi 30 monet.'};
 return M}
// swiatlo: zmierzch w borze, zielonkawy ksiezyc, cieple ogniska obozu
ATM[4]={amb:0x8c9c9a,ai:1.26,hs:0xa4bcb8,hg:0x3c4436,hi:.82,fog:0x1f2e2e,fd:.0066,clear:0x141f20,mi:.5,mc:0xc0dcdc,cold:0xdcf0ee,warm:0xffe6c4};
DEPTH_CH[4]=[.95,.95,1.35,1.25,1,1.1,0x18211f];GRADE[4]=[[.94,1.01,1.0],[1.04,1.03,.95],1.05,1.08];ART_LIGHT[4]=[0xffe8c8,1.12,9.5];GRID[4]=[104,91];
function buildCzarnobor(I){const kaf=t=>{const L=[];for(let z=0;z<MH;z++)for(let x=0;x<MW;x++){const i=z*MW+x;if((W.map[i]===31?W.under[i]:W.map[i])===t)L.push([x,z])}return L},
  las={img:I.kt_mech,u:4.6,kol:0xc8ccb4,jas:2.1},laka={img:I.kt_trawa,u:4.4,kol:0x929a78},glina={img:I.kt_ziemia,u:4.6,kol:0xa8a290},droga={img:I.kt_droga,u:4.4,kol:0xb4a898},torf={img:I.kt_grobla,u:4.2,kol:0xb8ac9c,jas:1.25};
 mapaBuduj(I,{palisada:'sosna',obrzeze:{img:I.kt_mech,u:4.6,kol:0xc8ccb4,jas:1.9},
  podloze:{domyslny:60,brzeg:[60,62,63],woda:[64,65],glebia:.26,typy:{60:las,61:droga,62:laka,63:glina,64:{img:I.kt_ziemia,u:4.6,kol:0x5c6660},65:{img:I.kt_bloto,u:4,kol:0x9aa48c,jas:1.3},66:torf,67:{img:I.kt_grobla,u:4.6,kol:0xb4aa94,jas:1.3},43:{img:I.kt_deski,u:2.7,kol:0xc4b6a6,jas:1.35,twarda:1,obrot:0},dno:{img:I.kt_ziemia,u:4,kol:0x7c7a68}},
   nakladki:[Object.assign({kafle:[62],zasieg:1.5,na:[60,63,64]},laka),Object.assign({kafle:[60],zasieg:1.2,na:[63,65]},las),{kafle:[63],img:I.kt_skala,u:5,kol:0x8c8a86,zasieg:1,tylkoWewn:1,plamy:n=>(1-kitGlad(.3,.44,n))*.85},{kafle:[62],img:I.kt_ziemia,u:4.6,kol:0x9c9684,zasieg:1,tylkoWewn:1,plamy:n=>(1-kitGlad(.26,.38,n))*.8},{kafle:[60],img:I.kt_ziemia,u:4.6,kol:0x8a8874,zasieg:1,tylkoWewn:1,plamy:n=>kitGlad(.54,.7,n)*.8},
    Object.assign({kafle:[66],zasieg:1.1,na:[60,62,63]},torf),{kafle:[67],img:I.kt_grobla,u:4.6,kol:0xb4aa94,jas:1.3,zasieg:1.4,na:[60,62,63]},{kafle:[67],img:I.kt_trawa,u:4.4,kol:0x8c8c70,zasieg:1,tylkoWewn:1,plamy:n=>(1-kitGlad(.34,.47,n))*.9},{kafle:[67],img:I.kt_ziemia,u:4.6,kol:0xb8a890,zasieg:1,tylkoWewn:1,plamy:n=>kitGlad(.54,.68,n)*.9},Object.assign({kafle:[61],zasieg:1,na:[60,62,63,66,67]},droga)]},
  wiecej:()=>{waterHD(I.water_shallow||I.cc0_water,kaf(64),-.08,5.2,0x5a6a6a,false);waterHD(I.cc0_water,kaf(65),-.081,5.6,0x5a6a52,true);
   for(const q of W.wisps)Object.assign(q,{col:0x7fffd0,base:.8,dist:3.5,y:.8,kind:'rune',ph:q.x}),W.LSRC.push(q);
   W.LSRC.push({col:0xffb862,base:1.05,dist:6,x:83,y:.9,z:27,kind:'fire',ph:1},{col:0xa8e888,base:.8,dist:10,x:83,y:4.2,z:24.8,kind:'rune',ph:2})}})}
MAPY[4]={gen:genCzarnobor925,buduj:buildCzarnobor};
