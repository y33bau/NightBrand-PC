// ===== NOWE ARKUSZE WROGOW (925): dwanascie mobkow i trzech bossow w wysokiej rozdzielczosci
/* Format mobka: 4 x 3 pola po 256 px (chod, atak, smierc); atak = zamach, cios, wybieg, powrot, trafienie przypada na klatke ciosu.
   Boss: 4 x 5 pol po 384 px. Zmienia sie tylko wyglad: liczby, zachowanie i czasy atakow zostaja. Skala jest wzgledem Rycerza (180 cm). */
const MOBY_SKALA={possessed:1,ghoul:1,knight:1.05,shieldman:1,wolf:1.05,bandit:1,xbow:1,strzygon:.95,wight:1.14,bies:1.3,zmora:.95,drowner:1,boss:1.1,strzyga:1,leszy:.78};
const mobyNowy=im=>!!im&&im.height/im.width>.7;
// stopy na ziemi: najnizszy nieprzezroczysty wiersz rzedu chodu jako ulamek pola
function mobyStopa(im){try{const cell=im.width/4,c=canvas(im.width,cell),g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,im.width,cell).data;
  for(let y=cell-1;y>=0;y--){let n=0;for(let x=0;x<im.width;x++)if(d[(y*im.width+x)*4+3]>60&&++n>3)return (y+1)/cell}}catch(er){quietErr('mobyStopa',er)}return .9375}
function mobyRzedy(im,rows,L,kolor,moc){const cell=im.width/4;im.nbDensity=cell/L;const R=Array.from({length:rows},(_,r)=>Array.from({length:4},(_,c)=>procFrame(im,c*L,r*L,L,L,'portCrew')));for(const w of R)for(const f of w){f.n.color.setHex(kolor);f.n.emissiveIntensity=moc}return R}
function mobyArkusz(im,k,up){const R=mobyRzedy(im,3,32,0xb4b2aa,.28);return{walk:R[0],attack:R[1],death:R[2],...(up?{rise:mobyRzedy(up,1,32,0xb4b2aa,.28)[0]}:{}),scale:MOBY_SKALA[k],stopa:mobyStopa(im),moby:1,sheet:1}}
function mobyBossowie(imgs){const o={},B=im=>mobyRzedy(im,5,64,0xd6d2ca,.5);
  if(mobyNowy(imgs.boss_zrost)){const R=B(imgs.boss_zrost);o.boss={walk:R[0],attack:R[1],slam:R[2],rage:R[3],death:R[4],scale:MOBY_SKALA.boss,moby:1}}
  if(mobyNowy(imgs.leszy)){const R=B(imgs.leszy);o.leszy={walk:R[0],summon:R[1],root:R[2],attack:R[2],tree:R[3],death:R[4],scale:MOBY_SKALA.leszy,moby:1}}
  if(mobyNowy(imgs.strzyga)&&mobyNowy(imgs.strzyga_b)){const P=B(imgs.strzyga),Q=B(imgs.strzyga_b);o.strzyga={walk:P[0],scream:P[1],slash:P[2],attack:P[2],dive:P[3],trans:P[4],crawl:Q[0],leap:Q[1],land:Q[2],roar:Q[3],death:Q[4],scale:MOBY_SKALA.strzyga,moby:1}}
  return o}
function mobyUbierz(e){const a=A[e.type];if(!a||!a.moby||e.portArt)return;e.portArt=a;e.moby=1;if(a.stopa)e.footY=-(1.875-2*a.stopa)*SQ*a.scale}
const mobyK=(L,k)=>L[Math.max(0,Math.min(3,k|0))];
function mobyPoza(e){const a=e.portArt,A2=a.attack,t=e.type;
  if(t==='boss')return mobyZrost(e,a);if(t==='strzyga')return mobyStrzyga(e,a);if(t==='leszy')return mobyLeszy(e,a);
  if(t==='drowner'&&e.emerge>0&&a.rise)return mobyK(a.rise,(1-e.emerge/.8)*4);
  if(e.stun>0)return a.walk[0];
  if(t==='xbow'){if(e.atkA>.2)return A2[2];if(e.aim>0)return A2[e.aim>SL.aim*.6?0:1];if(e.atkA>0)return A2[3];return at(a.walk,e.walk+e.ph,6)}
  if(t==='drowner'){if(e.atkA>.2)return A2[2];if(e.tw>0)return A2[e.tw>.15?0:1];if(e.sw>0)return A2[e.sw>SL.enemyWind*.5?0:1];if(e.atkA>0)return A2[3];return at(a.walk,e.walk+e.ph,6)}
  if(t==='bies'&&(e.mode==='wind'||e.mode==='charge'))return A2[e.mode==='wind'?0:1];
  if(e.leap>0)return A2[1];
  if(e.ghoulWind>0||e.tw>0||e.drainWind>0||e.sw>0||e.atkT>0)return A2[e.sw>0&&e.sw<SL.enemyWind*.3?1:0];
  if(e.atkA>.2)return A2[1];if(e.atkA>.1)return A2[2];if(e.atkA>0)return A2[3];
  if(t==='zmora')return at(a.walk,clock+e.ph,7);
  return at(a.walk,e.walk+e.ph,t==='wolf'||t==='strzygon'?8:5)}
function mobyZrost(e,a){if(e.stun>0)return a.walk[0];
  if(e.ph2&&!e.mbRyk)e.mbRyk=clock;const r=e.mbRyk?clock-e.mbRyk:9;
  if(e.atkT>0){e.mbSlam=1;return mobyK(a.slam,e.atkT>.25?0:1)}
  if(e.mbSlam&&e.atkA>0)return mobyK(a.slam,e.atkA>.25?1:e.atkA>.12?2:3);
  e.mbSlam=0;if(r<.9)return mobyK(a.rage,r/.9*4);
  if(e.sw>0)return a.attack[e.sw>SL.enemyWind*.3?0:1];
  if(e.atkA>.2)return a.attack[1];if(e.atkA>.1)return a.attack[2];if(e.atkA>0)return a.attack[3];
  return at(a.walk,e.walk+e.ph,4)}
function mobyStrzyga(e,a){if(e.trans>0)return mobyK(a.trans,(1-e.trans/1.8)*4);
  if(e.phase===2){if(e.roarT>0)return mobyK(a.roar,(1-e.roarT/1.2)*4);if(e.mode==='raise')return mobyK(a.roar,1+(1-e.mt)*2);if(e.mode==='up')return mobyK(a.leap,(1-e.mt/.8)*3);if(e.mode==='down')return a.leap[3];
    if(e.atkA>0)return mobyK(a.land,(1-e.atkA/.5)*4);if(e.sw>0||e.atkT>0)return a.land[0];return at(a.crawl,e.walk+e.ph,6)}
  if(e.mode==='scream')return mobyK(a.scream,(1-e.mt/.8)*4);if(e.mode==='wind')return a.dive[0];if(e.mode==='dive')return mobyK(a.dive,1+(1-e.mt/.5)*3);
  if(e.sw>0)return a.slash[e.sw>SL.enemyWind*.3?0:1];
  if(e.atkA>.2||e.atkT>0)return a.slash[1];if(e.atkA>.1)return a.slash[2];if(e.atkA>0)return a.slash[3];
  return at(a.walk,clock+e.ph,4)}
function mobyLeszy(e,a){if(e.mode==='merge')return mobyK(a.tree,(1-e.mt/.8)*4);if(e.mode==='emerge')return mobyK(a.tree,e.mt/.6*4);if(e.mode==='summon')return mobyK(a.summon,(1-e.mt/.9)*4);
  if(e.mode==='root')return mobyK(a.root,e.mt>.45?0:1);if(e.atkT>0)return mobyK(a.root,e.atkT>.4?0:1);if(e.atkA>0)return a.root[e.atkA>.2?2:3];
  return at(a.walk,e.walk,2.6)}
