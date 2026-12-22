/* ============ WORLDS ============ */
// Each chapter has its own tile map, props, NPCs, lights and meshes. useWorld(ch) swaps the active one.
// 14.11.2026: szesc rozdzialow. Solne Nabrzeze to rozdzial III kampanii, ale ma numer techniczny 6 (zapisy s3-s5 i tablice rozdzialow zostaja bez zmian).
// CAMPAIGN = kolejnosc kampanii; chNo = numer widoczny dla gracza; chRoman = ten numer rzymski; chPrev/chNext = sasiedzi w kampanii.
const PORT=6,AZYL=7,CAMPAIGN=[1,2,6,3,4,5],ROMAN=['I','II','III','IV','V','VI'],chNo=c=>CAMPAIGN.indexOf(c)+1,chRoman=c=>ROMAN[chNo(c)-1]||'',chPrev=c=>CAMPAIGN[CAMPAIGN.indexOf(c)-1],chNext=c=>CAMPAIGN[CAMPAIGN.indexOf(c)+1];
const SOLID=new Set([21,22,23,24,27,31,45,48,58,59,68,69,78,80,91]),VOID=new Set([23,24,25]);
let CH=2,W=null,map,PROPS,START,SHRINES,region,walls,cliffs,pillars,lavas,braziers,waters,LSRC,propObjs;
const WORLDS={};
const tileAt=(x,y)=>(x<0||y<0||x>=MW||y>=MH)?21:map[y*MW+x];
const solidAt=(px,py)=>SOLID.has(tileAt(Math.floor(px/TS),Math.floor(py/TS)));
// 23.11.2026 (autor: do Heriego wchodzi tylko bohater): kafle W.heroOnly sa zamkniete dla wrogow i przywolancow
const heroOnlyAt=(px,py)=>{const h=W&&W.heroOnly;return !!h&&h.has(Math.floor(py/TS)*MW+Math.floor(px/TS))};
// schronienia (dom Heriego, chata Chojraka, sklep Margi): {x,y,w,h,door,tiles,kind,closed}
const shelterAt=(px,py)=>{const L=W&&W.shelters;if(!L)return null;const i=Math.floor(py/TS)*MW+Math.floor(px/TS);for(const s of L)if(s.tiles.has(i))return s;return null};
 // chapters I, III and IV: small stake/post props removed (cache 200); gibbets stay

// Map scale: every chapter is generated on its own grid (GW x GH) and then stretched by MK to the shared big map (MW x MH = 104 x 91).
// Chapters I-III keep their hand-made 64x56 layouts (MK 1.625); chapter IV is generated directly on 80x70 (MK 1.3).
// FT(i) is the first big-map tile of source tile i, MP(u) maps a continuous source coordinate, GTX/GTY give the source tile of a big-map tile.
let MK=1.625,GW=64,GH=56,GTX=[],GTY=[];
const FT=i=>Math.ceil(i*MK-1e-9),MP=u=>{const i=Math.floor(u);return FT(i)+(u-i)*(FT(i+1)-FT(i))};
const GRID={1:[64,56],2:[64,56],3:[64,56],4:[80,70],5:[80,70],6:[64,56],7:[104,91],9:[64,56]};
function setGrid(ch){[GW,GH]=GRID[ch];MK=MW/GW;GTX=[];GTY=[];for(let X=0;X<MW;X++){let i=0;while(FT(i+1)<=X)i++;GTX[X]=i}for(let Y=0;Y<MH;Y++){let i=0;while(FT(i+1)<=Y)i++;GTY[Y]=i}}
setGrid(1);











