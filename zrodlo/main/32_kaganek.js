// ===== KAGANEK POWROTU (925): przejscia trakt - azyl - trakt, rozmowy w azylu, brama i lodz
/* Kazdy bohater niesie kaganek powrotu (bez osobnej grafiki). Zapalony na trakcie przenosi do azylu, a z azylu z powrotem DOKLADNIE w to samo miejsce.
   Noc na trakcie stoi: caly stan (S, pl, pl2, swiat, mgla, slady) czeka w AZ.z, a obiekty walki sa zdjete ze sceny. Azyl ma wlasny, pusty stan S.azyl
   (S.train: bez zegara, wrogow i smierci), wiec pobyt niczego nie leczy ani nie zmienia. Teksty EN niezatwierdzone. */
const AZ={z:null,ruch:0,mapa:0,cwicz:0},KAG_CZAS=3;
const azT=(pl_,en)=>EN?en:pl_;
// ---- zaslona z napisem na czas przejscia
function azylMrok(){let m=$('azylMrok');if(m)return m;m=document.createElement('div');m.id='azylMrok';m.setAttribute('role','status');m.style.cssText='position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at 50% 56%,#1a100a 0,#0a0709 46%,#050406 100%);opacity:0;visibility:hidden;transition:opacity .34s ease;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6vh;color:#e9d3a8;text-align:center;pointer-events:auto;cursor:default';
 m.innerHTML='<b style="font:600 min(6.4vw,11vh)/1 Cinzel,Georgia,serif;letter-spacing:.14em;text-shadow:0 0 34px rgba(255,140,60,.45)"></b><span style="font:italic min(1.9vw,3.2vh)/1.3 Georgia,serif;color:#bda47c"></span>';document.body.append(m);return m}
const azylCzekaj=ms=>new Promise(r=>setTimeout(r,ms));
async function azylPrzejscie(fn,tytul,pod){if(AZ.ruch)return;AZ.ruch=1;resetInput();if(S)S.paused=true;const m=azylMrok();m.children[0].textContent=tytul;m.children[1].textContent=pod;m.style.visibility='visible';void m.offsetWidth;m.style.opacity='1';
 try{await azylCzekaj(360);await fn();await azylCzekaj(720)}catch(e){console.error(e);AZ.z=null;try{toMenu()}catch(er){}say(azT('Nie udało się przejść. Odśwież grę i spróbuj ponownie.','The passage failed. Refresh the game and try again.'))}
 finally{AZ.ruch=0;resetInput();m.style.opacity='0';setTimeout(()=>{if(!AZ.ruch)m.style.visibility='hidden'},360)}}
// ---- wejscie do azylu: nowy, pusty stan
function azylNowy(x,y){const q=prog(),bank=q.bank;Object.assign(PREP,{perks:[],chal:null,ofiara:null,train:true});q.bank=0;try{newGame();S.azyl=1;applyPrep()}finally{q.bank=bank}
 S.azyl=1;S.go=1;S.noticeQueue=[];S.banner=null;if(x!==undefined){pl.x=x;pl.y=y}const h=S.npc['h_'+charId()];if(h)h.state='gone';pl.dir=0;pl.fx=0;pl.fy=1;camTarget.set(pl.x/16,0,pl.y/16);lastHud=''}
function azylPokaz(){for(const id of ['title','end','lvl','dialog','prep','pause','hud','boss','prompt','kap','shop','chal'])if($(id))$(id).hidden=true;$('msg').classList.remove('on');$('activeSkillHud').hidden=true;MUS.base='title';musStart('title')}
function azylSwiat(){for(const k of Object.keys(WORLDS))if(+k!==AZYL&&+k!==1&&!(AZ.z&&AZ.z.ch===+k))releaseWorld(+k);ensureWorld(AZYL);useWorld(AZYL)}
const azylNapis=()=>[azT('Azyl','The Haven'),azT('Miejsce, którego noc nie znalazła','The place the night never found')];
function azylStart(){if(AZ.z)azylPorzuc();azylWrocNapis(0);AZ.cwicz=0;const b=$('trainBox');if(b)b.remove();return azylPrzejscie(async()=>{const o=$('azylMrok').children[1],p=o.textContent;if(!groupReady(AZYL))await loadGroup(AZYL,t=>{o.textContent=t});o.textContent=p;ftClear();hbClear();initAudio();if(AC&&AC.state==='suspended')acResume();azylSwiat();azylNowy();azylPokaz()},...azylNapis()).then(azylDroga)}
// podpowiedz dla nowego gracza: przy kazdym wejsciu, dopoki pierwszy raz nie wyruszy brama albo lodzia; wylacza ja opcja Podpowiedzi
function azylDroga(){if(!S||!S.azyl||AZ.z||!HINTS_ENABLED)return;try{if(localStorage.getItem('pn_azyl_droga')==='1')return}catch(e){return}
 S.noticeQueue.push({text:azT('Idź ścieżką na południe, do bramy. Za nią zaczyna się trakt.','Follow the path south to the gate. The trail begins beyond it.'),kind:'event',czas:7})}
// ---- zawieszenie i wznowienie nocy
function azylObiekty(s){return [...s.enemies.map(e=>e.mesh),...s.picks.flatMap(p=>[p.mesh,p.glow]),...s.vfx.map(f=>f.mesh),...s.corpses.map(c=>c.mesh),...s.golems.map(g=>g.mesh),...s.zones.map(z=>z.mesh),...(s.eproj||[]).map(f=>f.mesh),...(s.deathPurses||[]).map(p=>p.mesh),...(s.echoes||[]).map(e=>e.mesh)].filter(m=>m&&m.parent===scene)}
function azylZawies(){const kopia=(c,w,h)=>{const k=canvas(w,h);k.getContext('2d').drawImage(c,0,0);return k};if(pl2)asP2(clearSwordTransient);clearSwordTransient();clearNoteMesh();S.noteInit=0;S.kag=null;S.swordTrails=[];
 const z=AZ.z={S,pl,pl1,pl2,ch:CH,mus:MUS.cur,base:MUS.base,obj:azylObiekty(S),fog:kopia(MINI.fog,MW,MH),dec:kopia(decalC,WW,WH)};for(const m of z.obj)scene.remove(m);if(mesh2)mesh2.visible=false;S=null;return z}
function azylPrzywroc(){const z=AZ.z;AZ.z=null;clearScene();S=null;useWorld(z.ch);S=z.S;pl=z.pl;pl1=z.pl1;pl2=z.pl2;for(const m of z.obj)scene.add(m);if(mesh2)mesh2.visible=!!pl2;heroMesh.visible=true;
 const f=MINI.fog.getContext('2d');f.globalCompositeOperation='source-over';f.clearRect(0,0,MW,MH);f.drawImage(z.fog,0,0);dg.clearRect(0,0,WW,WH);dg.drawImage(z.dec,0,0);decalDirty=true;MINI.t=0;lastHud='';chipsDirty=true;
 for(const p of [pl1,pl2])if(p)Object.assign(p,{roll:0,swingT:0,inv:Math.max(p.inv||0,1),atk:null,block:false,charging:false,atkHeld:false,vx:0,vy:0});S.paused=false;camTarget.set(pl.x/16,0,pl.y/16);
 for(const id of ['prompt','dialog','pause'])$(id).hidden=true;$('hud').hidden=false;MUS.base=z.base;musStart(z.mus===null||z.mus===undefined||z.mus===0?z.ch:z.mus)}
// porzucenie zawieszonej nocy (wyjscie do menu, nowa gra): sprzata jej obiekty, stan biezacy zostaje
function azylPorzuc(){const z=AZ.z;if(!z)return;AZ.z=null;const teraz=[S,pl,pl1,pl2];S=z.S;pl=z.pl;pl1=z.pl1;pl2=z.pl2;try{clearScene()}finally{[S,pl,pl1,pl2]=teraz}}
// ---- zapalanie kaganka na trakcie: 3 s w bezruchu, cios albo krok gasi plomien
function kaganekBlok(){if(S.dg)return azT('Pod ziemią kaganek gaśnie. Najpierw wyjdź z krypty.','The lamp dies underground. Leave the crypt first.');
 if(S.enemies.some(e=>!e.dead&&(bossBar(e)||e.type==='collector'))||S.stage==='collector')return azT('Przy takim wrogu płomień się nie zajmie.','The flame will not catch near such a foe.');
 if(S.trial||S.ottoGuard)return azT('Najpierw dokończ to, co obiecane.','First finish what you promised.');return ''}
const kaganekWolno=()=>!!(S&&S.phase==='play'&&!S.azyl&&!S.train&&!pl.dead&&!S.won&&!S.opening&&!allDead());
function kaganek(){if(AZ.ruch||!S)return;if(S.azyl){if(AZ.z)azylPowrot();return}if(!kaganekWolno()||S.kag)return;const b=kaganekBlok();if(b){ftInfo(b);return}
 loadGroup(AZYL).catch(()=>{});S.kag={t:0,x:pl.x,y:pl.y,hp:pl.hp};play('bless',0);ftInfo(azT('Zapalasz kaganek powrotu','You light the lamp of return'))}
function kaganekTick(dt){const k=S&&S.kag;if(!k)return;if(pl.dead||S.won){S.kag=null;return}
 if(pl.hp<k.hp-.01){S.kag=null;ftInfo(azT('Cios zgasił płomień','The blow put out the flame'));return}k.hp=pl.hp;
 if(Math.hypot(pl.x-k.x,pl.y-k.y)>7||pl.atk||pl.roll>0){S.kag=null;ftInfo(azT('Płomień zgasł. Stój w miejscu.','The flame went out. Stand still.'));return}
 k.t+=dt;const u=Math.min(1,k.t/KAG_CZAS);for(let i=0;i<2;i++)if(Math.random()<.35+u*.6){const a=clock*3.4+i*Math.PI+rnd(-.2,.2),r=17-u*9;S.parts.push({k:'e',x:pl.x+Math.cos(a)*r,y:pl.y+Math.sin(a)*r*.6,z:2+u*20+rnd(0,4),vx:-Math.sin(a)*7,vy:Math.cos(a)*4,vz:10+u*22,c:Math.random()<.6?'#ffc860':'#ffe9b0',life:rnd(.4,.9)})}
 if(k.t>=KAG_CZAS){if(!groupReady(AZYL))return;S.kag=null;azylPrzejscie(()=>{ftClear();hbClear();azylZawies();azylSwiat();azylNowy();azylPokaz()},...azylNapis())}}
function azylPowrot(){if(!AZ.z||AZ.ruch)return;return azylPrzejscie(()=>{ftClear();azylPrzywroc()},CHN[AZ.z.ch-1],azT('Płomień kaganka prowadzi w to samo miejsce','The flame leads back to the very same place'))}
// koniec wedrowki z azylu: noc konczy sie jak po smierci (doswiadczenie, Popioly, rekordy), tylko z innym podpisem
function azylKoniecNocy(){if(!AZ.z)return;return azylPrzejscie(()=>{azylPrzywroc();endGame(false);$('endKicker').textContent=azT('Kaganek zgaszony','The lamp is out');$('endTitle').classList.remove('lost');$('endTitle').textContent=azT('Powrót','Return');$('endTitle').setAttribute('aria-label',azT('Powrót','Return'));
  $('endText').textContent=azT('Marga stawia kropkę i zamyka księgę. Trakt poczeka na następny raz.','Marga puts down a full stop and closes the book. The trail will wait for the next time.')},azT('Powrót','Return'),azT('Marga dopisuje ostatni wiersz','Marga writes the last line'))}
// ---- mapa podrozy: brama = kampania, lodz Chojraka = wyprawy
function azylMapa(kampania){try{localStorage.setItem('pn_azyl_droga','1')}catch(e){}return azylPrzejscie(()=>{toMenu();$(kampania?'sFab':'sArc').click();$('title').classList.remove('pc-home');azylWrocNapis(1)},kampania?azT('Trakt','The Trail'):azT('Wyprawa','Expedition'),kampania?azT('Droga do Cytadeli','The road to the Citadel'):azT('Łódź odbija od pomostu','The boat casts off'))}
function azylWrocNapis(on){AZ.mapa=on;const b=$('pcMainMenuBack');if(!b)return;b.dataset.azyl=on?'1':'';const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),a=azT('Menu główne','Main menu'),c=azT('Azyl','The Haven');let n;while(n=w.nextNode())n.data=on?n.data.replace(a,c):n.data.replace(c,a)}
addEventListener('click',e=>{if(!AZ.mapa||!(e.target.closest&&e.target.closest('#pcMainMenuBack')))return;e.preventDefault();e.stopImmediatePropagation();azylWrocNapis(0);azylStart()},true);
// ---- rozmowy: imie, jedna kwestia i wybory (te same przyciski co wybory w rozdzialach)
function azylKwestia(n){const zostan={t:azT('Zostań','Stay'),f:()=>{}};
 if(n.boh){const H=HEROES[n.boh];return{txt:H.mot,opt:[{t:azT('Idź na trakt: ','Take the trail: ')+H.n+' · '+H.cls,f:()=>azylBohater(n.boh)},{t:azT('Zostań przy ogniu','Stay by the fire'),f:()=>{}}]}}
 if(n.id==='chojrak')return AZ.z?{txt:azT('„Twoje ślady na trakcie jeszcze nie ostygły. Dokończ jedną drogę, zanim wsiądziesz do łodzi.”','“Your tracks on the trail are still warm. Finish one road before you step into the boat.”'),opt:[zostan]}:
  {txt:azT('„Łódź przecieka, ale pływa. Wskaż brzeg, a zawiozę. Wracasz, kiedy zechcesz. Kaganek trafi do pomostu.”','“The boat leaks, but it floats. Point at a shore and I will take you there. Come back when you please. The lamp knows the way to the pier.”'),opt:[{t:azT('Wypłyń na wyprawę','Set out on an expedition'),f:()=>azylMapa(false)},zostan]};
 if(n.id==='wolch')return{txt:azT('„Popiół pamięta każdego, kto go przyniósł. Połóż go na kamieniu, a odda ci trochę siły.”','“Ash remembers everyone who carried it. Lay it on the stone and it will give some strength back.”'),opt:[{t:azT('Wejdź do Kaplicy','Enter the Chapel'),f:()=>azylOkno(openKap)},zostan]};
 if(n.id==='marga'){const o=[{t:azT('Otwórz Kronikę','Open the Chronicle'),f:()=>azylOkno(openKron)}];if(AZ.z)o.push({t:azT('Zgaś kaganek i zakończ wędrówkę','Put out the lamp and end the journey'),f:azylKoniecNocy});o.push(zostan);
  return{txt:AZ.z?azT('„Zapisałam, gdzie zgasły twoje ślady. Wrócisz tam przez bramę. Mogę też postawić kropkę. Wtedy zostanie to, co już zebrane.”','“I wrote down where your tracks end. The gate will take you back there. Or I can put a full stop. You keep what you have gathered.”'):azT('„Zapisuję, kto wyszedł i kto wrócił. Drugiej kolumny pilnuję bardziej.”','“I write down who left and who came back. I watch the second column more closely.”'),opt:o}}
 return{txt:'',opt:[zostan]}}
function azylRozmowa(n){resetInput();const K=azylKwestia(n);S.dialog=n;S.dlg=0;S.witChoice=true;S.choiceOpts=K.opt;$('dlgWho').textContent=n.name;$('dlgTxt').textContent=K.txt;$('dlgBtns').hidden=true;$('witChoices').hidden=false;document.querySelector('#dialog .next').hidden=true;$('dialog').hidden=false;setChoiceButtons(K.opt);$('witLeave').focus()}
function azylZamknijRozmowe(){S.dialog=null;S.witChoice=false;S.choiceOpts=null;$('witChoices').hidden=true;$('dialog').hidden=true;document.querySelector('#dialog .next').hidden=false;resetInput()}
function azylWybor(i){const o=S&&S.choiceOpts&&S.choiceOpts[i];if(!o||!S.dialog)return;azylZamknijRozmowe();o.f()}
// zmiana bohatera przy ognisku; przy zawieszonej nocy niemozliwa, bo kaganek nalezy do tego, kto go zapalil
function azylBohater(c){if(AZ.z){say(azT('Kaganek czeka na tego, kto go zapalił. Najpierw wróć na trakt albo poproś Margę o postawienie kropki.','The lamp waits for the one who lit it. Return to the trail first, or ask Marga to put a full stop.'));return}
 const q=prog();if(q.char===c)return;q.char=c;q.sel=[];PREP.perks=[];saveProg();const x=pl.x,y=pl.y;return azylPrzejscie(async()=>{await loadGroup(AZYL);azylNowy(x,y);azylPokaz()},HEROES[c].n,HEROES[c].cls)}
// okno Kaplicy i Kroniki nad azylem: gra stoi, zamkniecie wraca do azylu (closeKap)
function azylOkno(fn){S.paused=true;S.okno=1;$('prompt').hidden=true;fn()}
function azylZamknijOkno(){KAPMODE='kap';$('kap').hidden=true;$('title').hidden=true;S.paused=false;S.okno=0;resetInput();const x=pl.x,y=pl.y;applyHeroSkin();pl.x=x;pl.y=y}
// ---- miejsca z podpowiedzia: brama na trakt i plac cwiczen
function azylMiejsce(){const x=pl.x/16,z=pl.y/16;if(Math.abs(x-51.5)<3&&z>65.2)return{x:51.5*16,y:66.4*16,kind:'brama',lbl:AZ.z?azT('Wróć na trakt','Return to the trail'):azT('Wyrusz na trakt','Set out on the trail')};
 if(!AZ.z&&Math.hypot(x-75,z-51.4)<2.6)return{x:75*16,y:50.6*16,kind:'plac',lbl:azT('Ćwicz walkę','Practise fighting')};return null}
function azylUzyj(n){if(n.kind==='brama')return AZ.z?azylPowrot():azylMapa(true);if(n.kind==='plac'){AZ.cwicz=1;startTraining()}}
// ---- ekran konca nocy: przycisk do azylu
{const b=document.createElement('button');b.type='button';b.id='endAzyl';b.className='go alt';b.textContent=azT('Do azylu','To the Haven');$('menuBtn').before(b);b.addEventListener('click',()=>azylStart())}
// ---- pauza: podpisy przyciskow i kaganek
function azylPauza(){const m=$('pauseMenuBtn');if(!m||!S)return;let b=$('pauseKag');if(!b){b=document.createElement('button');b.type='button';b.id='pauseKag';b.className='go alt';m.before(b);b.addEventListener('click',()=>{togglePause(false);kaganek()})}
 m.textContent=S.train&&!S.azyl&&AZ.cwicz?azT('Wróć do azylu','Back to the Haven'):S.azyl||S.train?azT('Menu główne','Main menu'):azT('Porzuć noc','Abandon night');b.hidden=!(S.azyl?AZ.z:kaganekWolno());b.textContent=S.azyl?azT('Wróć na trakt','Return to the trail'):azT('Kaganek powrotu','Lamp of return')}
