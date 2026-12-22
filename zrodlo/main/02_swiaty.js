/* ============ WORLDS ============ */
// Each chapter has its own tile map, props, NPCs, lights and meshes. useWorld(ch) swaps the active one.
// 14.11.2026: szesc rozdzialow. Solne Nabrzeze to rozdzial III kampanii, ale ma numer techniczny 6 (zapisy s3-s5 i tablice rozdzialow zostaja bez zmian).
// CAMPAIGN = kolejnosc kampanii; chNo = numer widoczny dla gracza; chRoman = ten numer rzymski; chPrev/chNext = sasiedzi w kampanii.
const PORT=6,AZYL=7,CAMPAIGN=[1,2,6,3,4,5],ROMAN=['I','II','III','IV','V','VI'],chNo=c=>CAMPAIGN.indexOf(c)+1,chRoman=c=>ROMAN[chNo(c)-1]||'',chPrev=c=>CAMPAIGN[CAMPAIGN.indexOf(c)-1],chNext=c=>CAMPAIGN[CAMPAIGN.indexOf(c)+1];
const SOLID=new Set([21,22,23,24,27,31,45,48,58,59,68,69,78,80,91]),VOID=new Set([23,24,25]);
let CH=2,W=null,map,PROPS,START,SHRINES,region,lavas,LSRC;
const WORLDS={};
const tileAt=(x,y)=>(x<0||y<0||x>=MW||y>=MH)?21:map[y*MW+x];
const solidAt=(px,py)=>SOLID.has(tileAt(Math.floor(px/TS),Math.floor(py/TS)));
// 23.11.2026 (autor: do Heriego wchodzi tylko bohater): kafle W.heroOnly sa zamkniete dla wrogow i przywolancow
const heroOnlyAt=(px,py)=>{const h=W&&W.heroOnly;return !!h&&h.has(Math.floor(py/TS)*MW+Math.floor(px/TS))};
// schronienia (dom Heriego, chata Chojraka, sklep Margi): {x,y,w,h,door,tiles,kind,closed}
const shelterAt=(px,py)=>{const L=W&&W.shelters;if(!L)return null;const i=Math.floor(py/TS)*MW+Math.floor(px/TS);for(const s of L)if(s.tiles.has(i))return s;return null};


