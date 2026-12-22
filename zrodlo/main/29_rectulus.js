// ===== RECTULUS (925): szosty bohater, wskrzeszony legionista (przeniesiony z gry NIGHTBRAND: Wyprawy)
/* Kod postaci: 'x', znacznik S.rec. Silnik walki traktuje go jak Rycerza (S.kn, statystyki miecza), ta czesc naklada roznice.
   Rdzen: pasek Czlowiek-Trup (parowania i bloki -> Czlowiek, przyjete ciosy i zabojstwa -> Trup), Rytm Legionu (pchniecie tarcza, sztychy w takt, Marsz), silny atak Wyrok.
   Techniki: Taran (silnik Wypadu), Ani kroku wstecz (okrzyk), Echo Legionu (widmowe wlocznie). Wszystkie liczby w REC, takie jak w Wyprawach. */
const REC={
  hit:{block:8,parry:20,hurt:-15,kill:-8,heavyKill:-16},prog:50,
  human:{hurt:.85},corpse:{dmg:1.2,leech:.02,leechCd:.6,parry:.65},
  shove:{dmg:.7,arc:1.3,stun:.34,push:9},thrust:{arc:.5,range:40},march:{dmg:1.6,arc:.24,range:84,lunge:150,poise:40},
  beat:{dmg:1.3,need:3,late:.2,idle:1.4,open:.68},
  verdict:{dmg:1.15,arc:.85,range:42,stun:.9,poise:30},
  ram:{hurt:.5,push:14,poise:45,stun:.8},
  stand:{cost:35,dur:[8,10,12],cd:18,dmg:1.5,slow:.85,hurt:.85,roar:1},
  echo:{cost:24,cooldown:[10,9,8],spears:[7,9,11],dmg:.8,r:20,spread:34,range:140,wind:.45,act:.4,gap:.08,fall:.3},
  roll:.6};
const recOn=()=>!!(S&&S.rec&&pl);
// rytm ciosow osobno dla kazdego gracza (kooperacja); pasek Czlowiek-Trup i okrzyk sa wspolne
const recB=()=>pl.rb&&pl.rb.o===pl?pl.rb:(pl.rb={o:pl,n:0,next:false,last:-9,open:false});
const recHeavy=e=>!!(e&&(e.mini||BIG.has(e.type)||e.type==='collector'));
let recSrc=null;
// ---- techniki
const recPL=v=>String(v).replace('.',',');
Object.assign(SK,{
 taran:{name:EN?'The Ram':'Taran',kind:EN?'Active technique · Legionary':'Technika aktywna · Legionista',ic:'taran',max:3,who:'x',lv:[1,2,3].map(L=>EN?`${LUNGE.cost} stamina, cooldown ${LUNGE.cooldown[L-1]} s. A charge of about 4 tiles behind the shield: up to ${LUNGE.maxT} enemies take ${Math.round(LUNGE.mul[L-1]*100)}% of a quick attack each, ordinary foes are knocked back and stunned for ${REC.ram.stun} s, the guard of big ones breaks sooner. While charging you take half damage.`:`${LUNGE.cost} staminy, odnowienie ${LUNGE.cooldown[L-1]} s. Szarża za tarczą na ok. 4 pola: do ${LUNGE.maxT} wrogów dostaje po ${Math.round(LUNGE.mul[L-1]*100)}% szybkiego ataku, zwykłych odrzuca i ogłusza na ${recPL(REC.ram.stun)} s, wielkim szybciej łamie gardę. W biegu otrzymujesz połowę obrażeń.`)},
 wstecz:{name:EN?'Not One Step Back':'Ani kroku wstecz',kind:EN?'Active technique · Legionary':'Technika aktywna · Legionista',ic:'wstecz',max:3,who:'x',lv:[1,2,3].map(L=>EN?`${REC.stand.cost} stamina, cooldown ${REC.stand.cd} s. A war cry. For ${REC.stand.dur[L-1]} s: +50% damage, 15% less damage taken and blows cannot push you, but you move and attack 15% slower.`:`${REC.stand.cost} staminy, odnowienie ${REC.stand.cd} s. Okrzyk. Przez ${REC.stand.dur[L-1]} s: +50% obrażeń, o 15% mniej otrzymywanych obrażeń i ciosy cię nie odpychają, ale chodzisz i atakujesz o 15% wolniej.`)},
 legecho:{name:EN?'Echo of the Legion':'Echo Legionu',kind:EN?'Active technique · Legionary':'Technika aktywna · Legionista',ic:'legecho',max:3,who:'x',lv:[1,2,3].map(L=>EN?`${REC.echo.cost} mana, cooldown ${REC.echo.cooldown[L-1]} s. ${REC.echo.spears[L-1]} ghostly spears of the fallen rain down ahead of you, each for ${Math.round(REC.echo.dmg*100)}% of a quick attack.`:`${REC.echo.cost} many, odnowienie ${REC.echo.cooldown[L-1]} s. ${REC.echo.spears[L-1]} widmowych włóczni poległych spada przed tobą, każda za ${Math.round(REC.echo.dmg*100)}% szybkiego ataku.`)}});
LEVEL_SK.push('taran','wstecz','legecho');ACTIVE_SK.push('taran','wstecz','legecho');SKATK.push('rroar','rleg');
Object.assign(ACTIVE_CFG,{taran:{cost:LUNGE.cost,resource:'stamina',cd:'lungeCd',wait:L=>LUNGE.cooldown[Math.min(3,Math.max(1,L))-1]},
 wstecz:{cost:REC.stand.cost,resource:'stamina',cd:'whirlCd',wait:()=>REC.stand.cd},legecho:{cost:REC.echo.cost,cd:'legCd',wait:L=>REC.echo.cooldown[Math.min(3,Math.max(1,L))-1]}});
MP_ACTIVE_KEYS.push('legCd');
// ---- pasek Czlowiek-Trup: -100 (Trup) ... +100 (Czlowiek)
function recReset(){if(!S)return;S.rm=0;S.rStand=0;if(pl)pl.rb=null;S.rSpears=[];S.rLeech=0;S.rPW=1;S.legCd=0;S.xMarch=S.xRam=S.xRow=S.xLegK=S.xStandK=S.xHum=S.xCor=0;recSrc=null}
{const ac=applyChar;applyChar=function(){const r=ac.apply(this,arguments);if(S.rec)recReset();return r}}
const recForm=()=>{const v=(S&&S.rm)||0;return v>=REC.prog?1:v<=-REC.prog?-1:0};
function recMove(v){if(!recOn()||pl.dead)return;const was=recForm();S.rm=Math.max(-100,Math.min(100,(S.rm||0)+v*(S.pk.xRm||1)));const now=recForm();
  if(now!==was&&now){ftx(now>0?(EN?'HUMAN':'CZŁOWIEK'):(EN?'CORPSE':'TRUP'),pl.x,pl.y,3,'i');play(now>0?'bless':'poiseBreak',0)}}
function recParryWin(){if(!S.pk)return;const want=recForm()<0?REC.corpse.parry:1,old=S.rPW||1;if(want!==old){S.pk.parryWin=(S.pk.parryWin||1)/old*want;S.rPW=want}}
{const op=onParry;onParry=function(){const r=op.apply(this,arguments);if(recOn())recMove(REC.hit.parry);return r}}
{const hp=hurtPlayer;hurtPlayer=function(dmg){if(!recOn())return hp.apply(this,arguments);
    const a=pl.atk,args=[...arguments];let m=1;if(recForm()>0)m*=1-(1-REC.human.hurt)*(S.pk.xHum??1);if(a&&a.kind==='wypad'&&a.stage==='dash')m*=REC.ram.hurt;if(S.rStand>0)m*=REC.stand.hurt;args[0]=dmg*m;
    const px=pl.x,py=pl.y,hp1=pl.hp,g=pl.gHitT||0;pl.gHitT=0;const r=hp.apply(this,args),blocked=pl.gHitT>0;if(S.rStand>0){pl.x=px;pl.y=py}if(!blocked)pl.gHitT=g;
    if(r===true&&pl.hp<hp1&&!blocked){recMove(REC.hit.hurt);recB().n=0}else if(blocked&&!(pl.broken>0))recMove(REC.hit.block);return r}}
{const kl=killEnemy;killEnemy=function(e){const was=e&&!e.dead,r=kl.apply(this,arguments);if(was&&recOn()){recMove(recHeavy(e)?REC.hit.heavyKill:REC.hit.kill);if(recSrc==='leg')S.xLegK++;if(S.rStand>0)S.xStandK++}return r}}
{const de=damageEnemy;damageEnemy=function(e,dmg,nx,ny,kb,src){if(!recOn()||!e||e.dead)return de.apply(this,arguments);
    const mine=ftMelee||(typeof src==='string'&&src.startsWith('sk:')),corpse=recForm()<0,args=[...arguments];if(mine&&corpse)args[1]=dmg*REC.corpse.dmg;if(S.rStand>0&&(mine||src==='parry'))args[1]*=REC.stand.dmg;
    const r=de.apply(this,args);if(r&&corpse&&ftMelee&&!pl.dead&&clock>(S.rLeech||0)){S.rLeech=clock+REC.corpse.leechCd;heal(pl.max*REC.corpse.leech*(S.pk.xLeech||1))}return r}}
// ---- Rytm Legionu: pchniecie tarcza, sztych w takt, po 3 udanych taktach Marsz
const recNeed=()=>Math.max(1,REC.beat.need-(S.pk.xNeed||0));
function recBeatWindow(){const a=pl.atk,b=recB();if(a&&a.kind==='l')return a.stage==='rec'&&a.t<=SL.light.rec*REC.beat.open;return !a&&clock-b.last<REC.beat.late}
function recBeatFlash(){for(let i=0;i<14;i++){const an=i/14*Math.PI*2;S.parts.push({k:'e',x:pl.x+Math.cos(an)*9,y:pl.y+Math.sin(an)*6,z:20,vx:Math.cos(an)*26,vy:Math.sin(an)*14,vz:6,c:i%2?'#fff2c0':'#8fe8d0',life:.18})}}
function recPush(e,dx,dy,dist){if(e.dead||BIG.has(e.type)||e.type==='collector')return;moveBox(e,dx*dist,dy*dist,e.hw||Math.max(2,e.r-1),3)}
{const ah=attackHit;attackHit=function(a){if(!recOn())return ah.apply(this,arguments);
    const L=SL.light,H=SL.heavy,kl={range:L.range,arc:L.arc,dmg:L.dmg,stun:L.stun},kh={range:H.range,arc:H.arc,dmg:H.dmg,stun:H.stun},hp0=new Map(S.enemies.filter(e=>!e.dead).map(e=>[e,e.hp]));
    if(a.kind==='l'){let m=a.beat?REC.beat.dmg:1;
      if(a.march){m=REC.march.dmg;L.range=REC.march.range;L.arc=REC.march.arc}else if(a.combo===0){m*=REC.shove.dmg;L.arc=REC.shove.arc;L.stun=[REC.shove.stun,kl.stun[1],kl.stun[2]]}else{L.arc=REC.thrust.arc;L.range=REC.thrust.range}
      L.dmg=kl.dmg.map(v=>v*m)}
    else{const V=REC.verdict;H.range=V.range;H.arc=V.arc;H.dmg=kh.dmg*V.dmg;H.stun=V.stun}
    try{return ah.apply(this,arguments)}finally{Object.assign(L,kl);Object.assign(H,kh);
      for(const [e,h] of hp0){if(e.hp>=h)continue;const dx=e.x-pl.x,dy=e.y-pl.y,d=Math.hypot(dx,dy)||1;
        if(a.kind==='l'&&a.combo===0&&!a.march)recPush(e,dx/d,dy/d,REC.shove.push);
        if(a.march&&!e.dead)breakPoise(e,REC.march.poise);if(a.kind==='h'&&!e.dead&&recHeavy(e))breakPoise(e,REC.verdict.poise)}}}}
{const su=slashUpdate;slashUpdate=function(dt,p2){if(!recOn())return su.apply(this,arguments);
    if(!p2){recParryWin();recSpearTick(dt);const f=recForm();if(f>0)S.xHum+=dt;else if(f<0)S.xCor+=dt;
    if(S.rStand>0){S.rStand=Math.max(0,S.rStand-dt);if(Math.random()<dt*14)S.parts.push({k:'e',x:pl.x+rnd(-9,9),y:pl.y+rnd(-4,4),z:rnd(2,22),vx:0,vy:0,vz:rnd(8,18),c:Math.random()<.5?'#ff9a3a':'#c9402a',life:.4});if(!S.rStand)ftInfo(EN?'The stand ends':'Postawa mija')}}
    if(pl.atk&&pl.atk.kind==='rroar'){recRoarTick(dt,p2);return}
    if(pl.atk&&pl.atk.kind==='rleg'){recLegTick(dt,p2);return}
    const b=recB(),before=pl.atk,held=keys.j||mouseL||tAtk||PAD.atk;
    if(held&&!pl.atkHeld&&!pl.block&&!(pl.broken>0)){if(recBeatWindow()){b.n++;b.next=true;b.last=-9;play('equip',0);ftInfo((EN?'Beat ':'Takt ')+Math.min(b.n,recNeed())+'/'+recNeed())}else if(before&&before.kind==='l'){b.n=0;b.next=false}}
    if(!pl.atk&&clock-(b.end||-9)>REC.beat.idle){b.n=0;b.next=false}
    const march=before&&before.march&&before.stage==='act',lg=SL.light.lunge;if(march)SL.light.lunge=[REC.march.lunge,REC.march.lunge,REC.march.lunge];
    try{su.apply(this,arguments)}finally{SL.light.lunge=lg}
    let a=pl.atk;
    if(before&&before.kind==='l'&&a!==before){b.last=clock;b.end=clock}
    if(b.next&&!a&&!pl.block&&!(pl.broken>0)&&pl.roll<=0){startAttack('l',0);a=pl.atk}
    if(a&&a!==before&&a.kind==='l'&&b.next){b.next=false;b.last=-9;a.beat=true;if(b.n>=recNeed()){b.n=0;a.march=true;a.combo=2;S.xMarch++;ftInfo(EN?'THE MARCH':'MARSZ');play('katana',0);shake(.15,.12)}}
    const open=!!(a&&a.kind==='l')&&recBeatWindow();if(open&&!b.open)recBeatFlash();b.open=open;if(a)b.end=clock}}
// ---- unik: krotki krok za tarcza; Ani kroku wstecz: wolniejszy chod
{const up=updPlayer;updPlayer=function(){if(!recOn()||!S.pk)return up.apply(this,arguments);const r=S.pk.roll,v=S.pk.spd;S.pk.roll=r*REC.roll;if(S.rStand>0)S.pk.spd=v*REC.stand.slow;try{return up.apply(this,arguments)}finally{S.pk.roll=r;S.pk.spd=v}}}
// ---- Taran (silnik Wypadu)
{const lh=lungeHits;lungeHits=function(a){if(!recOn())return lh.apply(this,arguments);const old=new Set(a.hit),r=lh.apply(this,arguments),R=REC.ram;
    for(const e of a.hit){if(old.has(e))continue;S.xRam++;if(e.dead)continue;breakPoise(e,R.poise);if(!BIG.has(e.type)&&e.type!=='collector')e.stun=Math.max(e.stun||0,R.stun);recPush(e,a.dx,a.dy,R.push)}S.xRow=Math.max(S.xRow||0,a.hit.size);return r}}
// ---- Ani kroku wstecz: okrzyk i czasowe wzmocnienie; po okrzyku walka jak zwykle
function beginStand(L){const T=REC.stand,lv=Math.min(3,Math.max(1,L));payActive('wstecz');S.whirlCd=T.cd*(S.pk.xStandCd||1);S.actions.skill=(S.actions.skill||0)+1;skPrep();
  S.rStand=T.dur[lv-1]+(S.pk.xStand||0);pl.atk={kind:'rroar',stage:'rec',t:T.roar};pl.fx=0;pl.fy=1;pl.dir=0;pl.s=1;pl.swingT=0;ftInfo(EN?'Not one step back!':'Ani kroku wstecz!');play('poiseBreak',0);shake(.2,.25);
  for(let i=0;i<22;i++){const an=i/22*Math.PI*2;S.parts.push({k:'d',x:pl.x+Math.cos(an)*8,y:pl.y+Math.sin(an)*6,z:2,vx:Math.cos(an)*70,vy:Math.sin(an)*45,vz:8,c:'#c9b48a',life:.35})}}
function recRoarTick(dt,p2){const a=pl.atk;manaTick(dt);swordTick(dt,p2);if(pl.dead||pl.broken>0){pl.atk=null;return}skTickCommon(dt);a.t-=dt;if(a.t<=1e-8)pl.atk=null}
{const ar=atkRate;atkRate=function(){const v=ar.apply(this,arguments);return recOn()&&S.rStand>0?v*REC.stand.slow:v}}
// ---- Echo Legionu: przywolanie, rozkaz, deszcz widmowych wloczni
function beginLegEcho(L){const [dx,dy]=skDir();pl.fx=dx;pl.fy=dy;payActive('legecho');S.legCd=ACTIVE_CFG.legecho.wait(L);S.actions.skill=(S.actions.skill||0)+1;skPrep();recLegFrames();
  pl.atk={kind:'rleg',stage:'wind',t:REC.echo.wind,L:Math.min(3,Math.max(1,L)),dx,dy};play('bless',0)}
{const as=activateSlot;activateSlot=function(i){const k=S&&S.activeSlots&&S.activeSlots[i];if(k!=='taran'&&k!=='wstecz'&&k!=='legecho')return as.apply(this,arguments);
    if(!recOn()||!swordCanAct())return false;const L=sk(k),c=ACTIVE_CFG[k];if(!L)return false;if((S[c.cd]||0)>0){play('empty',.2);return false}if(!canPayActive(k)){activeResourceFlash(k);return false}S.combatLock=4;
    if(k==='taran')beginLunge(L);else if(k==='wstecz')beginStand(L);else beginLegEcho(L);renderActiveHud();return true}}
{const at0=activeSlotsTick;activeSlotsTick=function(dt){if(S&&S.legCd>0)S.legCd=Math.max(0,S.legCd-dt);return at0.apply(this,arguments)}}
{const cs=clearSwordTransient;clearSwordTransient=function(){if(S)S.rSpears=[];if(pl&&pl.atk&&(pl.atk.kind==='rroar'||pl.atk.kind==='rleg'))pl.atk=null;return cs.apply(this,arguments)}}
function recAim(a){const R=REC.echo.range;let b=null,bd=1e9;for(const e of S.enemies){if(e.dead||e.rise>0)continue;const x=e.x-pl.x,y=e.y-pl.y,d=Math.hypot(x,y)||1,f=(x*a.dx+y*a.dy)/d;if(d>R||f<.5||!sightSword(pl.x,pl.y,e.x,e.y))continue;const s=d*(1.8-f);if(s<bd){bd=s;b=e}}return b?[b.x,b.y]:[pl.x+a.dx*70,pl.y+a.dy*70]}
function recLegTick(dt,p2){const a=pl.atk,E=REC.echo;manaTick(dt);swordTick(dt,p2);if(pl.dead||pl.broken>0){pl.atk=null;return}skTickCommon(dt);a.t-=dt;if(a.t>1e-8)return;
  if(a.stage==='wind'){a.stage='act';a.t=E.act;const [tx,ty]=recAim(a),n=E.spears[a.L-1];ftInfo(EN?'Loose!':'Włócznie!');play('swing',0);
    for(let i=0;i<n;i++){const an=i*2.4,rr=i?E.spread*Math.sqrt(i/(n-1)):0;S.rSpears.push({x:tx+Math.cos(an)*rr,y:ty+Math.sin(an)*rr*.75,delay:i*E.gap,t:E.fall,flip:a.dx<-.1?-1:1,f:null})}return}
  if(a.stage==='act'){a.stage='rec';a.t=.2;return}pl.atk=null}
const REC_FR={leg:null,spear:null};
function recCut(img,rows,kind){const out=[];for(let r=0;r<rows;r++){const a=[];for(let c=0;c<4;c++)a.push(procFrame(img,c*64,r*64,64,64,kind,2));out.push(a)}return out}
function recLegFrames(){if(!REC_FR.leg&&IMGS.rec_echo){const f=recCut(IMGS.rec_echo,6);REC_FR.leg={side:f[0].concat(f[3]),down:f[1].concat(f[4]),up:f[2].concat(f[5])}}return REC_FR.leg}
function recSpearFrames(){if(!REC_FR.spear&&IMGS.rec_spear){const f=recCut(IMGS.rec_spear,2,'fx');REC_FR.spear={fall:[f[0][0],f[0][1],f[0][0],f[0][1]],hit:f[1]}}return REC_FR.spear}
function recSpearTick(dt){const L=S.rSpears;if(!L||!L.length)return;const E=REC.echo,F=recSpearFrames();
  for(let i=L.length-1;i>=0;i--){const p=L[i];if(p.delay>0){p.delay-=dt;continue}
    if(!p.f&&F){addVfx(F.fall,E.fall+.05,p.x-p.flip*26,p.y,2.4,1.5,'bill',0,p.flip);p.f=S.vfx[S.vfx.length-1]}
    p.t-=dt;const q=Math.max(0,p.t/E.fall);if(p.f){p.f.x=p.x-p.flip*26*q;p.f.h=.2+2.2*q}
    if(p.t>0)continue;L.splice(i,1);if(p.f)p.f.t=p.f.dur;if(F)addVfx(F.hit,.4,p.x,p.y,.2,1.4,'bill',0,p.flip);
    const dmg=SL.light.dmg[0]*E.dmg*lvlMul()*skillMul()*might();recSrc='leg';
    try{for(const e of [...S.enemies]){if(e.dead||e.rise>0)continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);if(d>E.r+e.r)continue;if(damageEnemy(e,dmg,dx/(d||1),dy/(d||1),.3,'sk:legecho')&&!e.dead){if(BIG.has(e.type)||e.type==='collector')breakPoise(e,10);else slashStagger(e,.3,true)}}}finally{recSrc=null}
    shake(.07,.08);play('hit',.08)}}
// ---- klatki: okrzyk bez uderzania mieczem w tarcze (zamach 0-3, ryk 4-6-8, powrot 12-15), unik w dol/gore z klatek Taranu, dluzsze pchniecie tarcza
const REC_ROAR=[0,1,2,3,4,6,8,6,4,6,8,4,12,13,14,15];
{const hf=heroFrameV2;heroFrameV2=function(D){if(!S||!S.rec||!pl||!D.kn)return hf.apply(this,arguments);const a=pl.atk,K=D.kn,ix=(F,i)=>F[Math.max(0,Math.min(F.length-1,i|0))];
  if(pl.roll>0&&K.lunge&&Math.abs(pl.rvy)>Math.abs(pl.rvx)){pl.s=1;return K.lunge[pl.rvy>0?'down':'up'][[0,1,2,4][Math.max(0,Math.min(3,pl.rollT/.3*4|0))]]}
  if(a&&a.kind==='l'&&!a.visualRiposte&&!(a.combo>0)&&D.light){const P=SL.light,d=pl.swingDir===2?'side':pl.swingDir===0?'down':'up',F=D.light[d]&&D.light[d][0];if(F&&F.length>3)return F[a.stage==='wind'?(a.t>P.wind*.4?0:1):a.stage==='act'?2:a.t>P.rec*.3?2:3]}
  if(a&&a.kind==='rroar'&&K.whirlWind){const F=K.whirlWind.concat(K.whirlLoop,K.whirlRec);return F[REC_ROAR[Math.max(0,Math.min(REC_ROAR.length-1,(1-a.t/REC.stand.roar)*REC_ROAR.length|0))]]}
  if(a&&a.kind==='rleg'){const F=recLegFrames();if(F){const d=Math.abs(pl.fx)>Math.abs(pl.fy)?'side':pl.fy>0?'down':'up';return ix(F[d],a.stage==='wind'?Math.min(3,(1-a.t/REC.echo.wind)*4|0):a.stage==='act'?4+Math.min(2,(1-a.t/REC.echo.act)*3|0):7)}}
  return hf.apply(this,arguments)}}
// ---- HUD: pasek Czlowiek-Trup nad umiejetnosciami
{const st=document.createElement('style');st.textContent=`#recPas{position:fixed;left:50%;bottom:calc(clamp(86px,13vh,140px) + 22px);transform:translateX(-50%);z-index:24;pointer-events:none;display:flex;align-items:center;gap:8px;font:600 13px Cinzel,Georgia,serif;color:#cfc3ab;text-shadow:0 1px 3px #000}
#recPas[hidden]{display:none}#recPas .tr{position:relative;width:clamp(160px,18vw,260px);height:9px;border:1px solid #6d573a;background:linear-gradient(90deg,#2f6f66,#14100f 40%,#14100f 60%,#8a5a2a);box-shadow:0 0 0 1px #000}
#recPas .tr:before,#recPas .tr:after{content:'';position:absolute;top:-3px;bottom:-3px;width:1px;background:#d9b46a88;left:25%}#recPas .tr:after{left:75%}
#recPas .mk{position:absolute;top:50%;width:11px;height:11px;transform:translate(-50%,-50%) rotate(45deg);background:#f1e3c4;border:1px solid #000}
#recPas .bf{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);white-space:nowrap;font-style:normal;color:#ffb36a}#recPas img{width:30px;height:30px}#recPas span{opacity:.55;min-width:66px}#recPas span.l{text-align:right}#recPas.h span.r{opacity:1;color:#ffd79a}#recPas.c span.l{opacity:1;color:#8fe8d0}`;document.head.append(st)}
function recHud(){let el=$('recPas');const on=!!(S&&S.rec&&pl&&S.phase==='play'&&!S.paused&&!S.notice&&!S.dialog&&!S.choosing&&!S.shop&&!S.intro&&!pl.dead);
  if(!on){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='recPas';el.innerHTML=`<span class="l">${EN?'Corpse':'Trup'}</span><img alt="" src="assets/ikony/a41ef8c2474fe6b8f3bf85b7c4f2270795f4314f51e319d7e509f1154f7b19cb.webp"><div class="tr"><i class="mk"></i></div><span class="r">${EN?'Human':'Człowiek'}</span><em class="bf"></em>`;document.body.append(el)}
  const f=recForm(),k=`${Math.round(S.rm||0)}|${Math.ceil(S.rStand||0)}`;el.hidden=false;if(el.dataset.k===k)return;el.dataset.k=k;el.classList.toggle('h',f>0);el.classList.toggle('c',f<0);el.querySelector('.mk').style.left=(50+(S.rm||0)/2)+'%';
  el.querySelector('.bf').textContent=S.rStand>0?(EN?'Not one step back · ':'Ani kroku wstecz · ')+Math.ceil(S.rStand)+' s':''}
{const h0=hud;hud=function(){const r=h0.apply(this,arguments);recHud();return r}}
