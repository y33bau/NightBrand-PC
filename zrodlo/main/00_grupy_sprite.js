// Siatka bezpieczenstwa startu (10.11.2026): blad podczas wczytywania nie moze zostawic paska na 40% bez slowa
addEventListener('error',ev=>{try{const p=document.getElementById('fenix-load'),rt=document.getElementById('fenix-retry');if(p&&!p.hidden&&window.NB_BOOT){window.NB_BOOT.fail(Error((ev&&ev.message?ev.message:'nieznany błąd')+(ev&&ev.lineno?' (wiersz '+ev.lineno+')':'')));if(rt){rt.textContent='Wyczyść pamięć podręczną i uruchom ponownie';rt.onclick=async()=>{try{for(const k of await caches.keys())await caches.delete(k);for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister()}catch(e){}location.reload()}}}}catch(e){}});
/*NB_ERRNET_END*/

// Shared atlas dependencies: CC0_FLOORS, buildDungeon/build* and buildAnims. Intro remains on demand.
const SPRITE_GROUPS={
  "cc0_c5_archiwum": ["r5"],
  "cc0_c5_atrament": ["r5"],
  "cc0_c5_dywan": ["r5"],
  "cc0_c5_dziedziniec": ["r5"],
  "cc0_c5_loch": ["r5","r9"],
  "cc0_c5_marmur": ["r5"],
  "cc0_c5_pieczec": ["r5"],
  "cc0_c5_skarbiec": ["r5"],
  "wl_c5_mur": ["r5"],
  "wl_c5_wew": ["r5"],
  "p4_cz_walk": ["r4"],
  "p4_fallen_log": ["r4"],
  "p4_reeds": ["core","r4"],
  "p4_mushrooms": ["core","r4"],
  "p4_wd0": ["r4"],
  "p4_wd1": ["r4"],
  "p4_wd2": ["r4"],
  "p4_wd3": ["r4"],
  "p4_wd4": ["r4"],
  "p4_wd5": ["r4"],
  "p4_wd6": ["r4"],
  "p4_wd7": ["r4"],
  "p4_wd8": ["r4"],
  "p4_wd9": ["r4"],
  "p4_wd10": ["r4"],
  "p4_wd11": ["r4"],
  "p4_sp0": ["r4"],
  "p4_sp1": ["r4"],
  "p4_sp2": ["r4"],
  "p4_sp3": ["r4"],
  "p4_sp4": ["r4"],
  "p4_sp5": ["r4"],
  "p4_sp6": ["r4"],
  "p4_sp7": ["r4"],
  "p4_sp8": ["r4"],
  "p4_sp9": ["r4"],
  "p4_sp10": ["r4"],
  "p4_sp11": ["r4"],
  "p0_np_grass": ["core"],
  "p0_np_tall": ["core"],
  "p0_np_fern": ["core"],
  "p0_np_thistle": ["core"],
  "p5_pillar_a": ["r5"],
  "p5_pillar_b": ["r5"],
  "p5_bench_a": ["r5"],
  "p5_bench_b": ["r5"],
  "p5_cage": ["r5"],
  "p5_ledgers": ["r5"],
  "p5_goldheap": ["r5"],
  "p5_chest": ["r5"],
  "p5_gallows": ["r5"],
  "p5_well": ["r5"],
  "p5_chest_open": ["r5"],
  "p5_scroll": ["r5"],
  "p5_book": ["r5"],
  "p5_inkwell": ["r5"],
  "p5_seal": ["r5"],
  "p5_chains_0": ["r5"],
  "p5_chains_1": ["r5"],
  "p5_shackles": ["r5"],
  "p5_skull": ["r5"],
  "p5_chair": ["r5"],
  "p5_inkbarrel": ["r5"],
  "p5_cart": ["r5"],
  "p5_pages_0": ["r5"],
  "p5_pages_1": ["r5"],
  "p5_raven_0": ["r5"],
  "p5_raven_1": ["r5"],
  "p5_purse": ["r5"],
  "p5_goblet": ["r5"],
  "p5_keys": ["r5"],
  "p5_swordbooks": ["r5"],
  "p4_standing_stone_dark": ["r4"],
  "p4_standing_stone_lit": ["r4"],
  "p1_order_bonfire": ["core"],
  "p3_pyre_0": ["r3"],
  "p3_pyre_1": ["r3"],
  "p3_pyre_2": ["r3"],
  "p3_pyre_3": ["r3"],
  "p2_fallen_pillar": ["core","r2"],
  "p4_brambles": ["core","r4"],
  "p1_crypt_stairs": ["core"],
  "p4_cz_fire_0": ["r4"],
  "p4_cz_fire_1": ["r4"],
  "p4_cz_fire_2": ["r4"],
  "p4_cz_fire_3": ["r4"],
  "p1_debris_fire_0": ["core"],
  "p1_debris_fire_1": ["core"],
  "p1_debris_fire_2": ["core"],
  "p1_debris_fire_3": ["core"],
  "p1_house_fire_0": ["core"],
  "p1_house_fire_1": ["core"],
  "p1_house_fire_2": ["core"],
  "p1_house_fire_3": ["core"],
  "skill_fx": [
    "core"
  ],
  "kat_fx": [
    "core"
  ],
  "combat_fx": [
    "core"
  ],
  "whirl_fx": [
    "core"
  ],
  "cc0_dirt2": [
    "core"
  ],
  "cc0_dirt3": [
    "r4"
  ],
  "cc0_ground1": [
    "core",
    "r2",
    "r5"
  ],
  "cc0_ground2": [
    "core",
    "r5"
  ],
  "cc0_zl_place": [
    "r3"
  ],
  "cc0_zl_street": [
    "r3"
  ],
  "wl_town": ["r3"],
  "wl_win": ["r3"],
  "rf_gold": ["r3"],
  "rf_goldm": ["r3"],
  "wl_fort": ["r3","r5"],
  "wl_cap": ["r3", "r5"],
  "wl_plank": ["r3"],
  "wl_hala": ["core","r2"],"wl_kuznia": ["r2"],"wl_kopalnia": ["r2"],"wl_urwisko": ["r2"],"wl_kolumna": ["core","r2","r3"],"wl_halacap": ["core","r2"],
  "wl_dolina": ["r4"],"wl_lasu": ["r4"],"wl_obozpal": ["r4"],"wl_wieza": ["r4"],
  "wl_palisada": ["core"],"wl_chata": ["core"],"wl_palecap": ["core"],
  "cc0_cracks": [
    "core"
  ],
  "cc0_charcoal": [
    "core",
    "r2"
  ],
  "cc0_deski": ["core"],
  "rf_lupek": ["core"],
  "p1_impaled_head": ["core"],
  "p1_shrine": ["core"],
  "p1_covered_corpses": ["core"],
  "p2_brazier_0": ["r2","r3","r5"],
  "p2_brazier_1": ["r2","r3","r5"],
  "p2_brazier_2": ["r2","r3","r5"],
  "p2_brazier_3": ["r2","r3","r5"],
  "p2_furnace_0": ["r2"],
  "p2_furnace_1": ["r2"],
  "p3_rot_bloom_0": ["r3"],
  "p3_rot_bloom_1": ["r3"],
  "p2_healing_shrine": ["core","r2"],
  "p2_depleted_shrine": ["core","r2"],
  "p2_dwarf_bones": ["core","r2"],
  "p2_chapel_stairs": ["core","r2"],
  "p2_clan_banner": ["core","r2"],
  "p3_beggar_bodies": ["r3"],
  "p3_broken_bell": ["r3"],
  "p3_cathedral_gate": ["r3"],
  "p3_depleted_shrine": ["r3"],
  "p3_doorway_bones": ["r3"],
  "p3_healing_shrine": ["r3"],
  "p3_noble_carriage": ["r3"],
  "p3_noble_door": ["r3"],
  "p3_street_lantern": ["r3"],
  "p3_roof_tile": ["r3"],
  "p3_roof_tile_gold": ["r3"],
  "p3_roof_ridge": ["r3"],
  "p3_wall_top": ["r3"],
  "p3_roof_shack": ["r3"],
  "p3_roof_lead": ["r3"],
  "p1_roof_burnt": ["core"],
  "water_shallow": ["core","r4"],
  "ford_stones": ["r4"],
  "p4_cz_shrine": ["r4"],
  "p4_cz_shrine_burnt": ["r4"],
  "p4_cz_skullpole": ["r4"],
  "p4_ferns": ["core","r4"],
  "cc0_lava": [
    "core"
  ],
  "cc0_water": [
    "core",
    "r4"
  ],
  "cc0_ash": [
    "core"
  ],
  "cc0_moss1": [
    "core"
  ],
  "cc0_zl_moss": [
    "r3"
  ],
  "cc0_forestmoss": [
    "r4"
  ],
  "cc0_abyss": [
    "r2"
  ],
  "cc0_blackrock": [
    "r2",
    "r5"
  ],
  "cc0_mud": [
    "r4"
  ],
  "cc0_leaves": [
    "r4"
  ],
  "cc0_darkrock": [
    "r4"
  ],
  "protagonist_a": [
    "core"
  ],
  "protagonist_b": [
    "core"
  ],
  "village_undead": [
    "core"
  ],
  "order_deep_dead": [
    "core"
  ],
  "boss_zrost": [
    "core"
  ],
  "cumlin": [
    "r2"
  ],
  "cumlin_fx": [
    "r2"
  ],
  "ally_npcs": [
    "core"
  ],
  "effects_pickups": [
    "core"
  ],
  "collector": [
    "core"
  ],
  "npc_new": [
    "core"
  ],
  "dm_floor": [
    "core",
    "r2"
  ],
  "dm_walls": [
    "core",
    "r2"
  ],
  "dm_props": [
    "core",
    "r2"
  ],
  "decals": [
    "core"
  ],
  "trans": [
    "core"
  ],
  "br_ground": [
    "core"
  ],
  "br_walls": [
    "core"
  ],
  "br_props": [
    "core"
  ],
  "zl_ground": [
    "r3"
  ],
  "zl_walls": [
    "r3"
  ],
  "zl_props": [
    "r3"
  ],
  "zl_en_b": [
    "r3"
  ],
  "morhad": [
    "r3"
  ],
  "pani_lasu": [
    "r4"
  ],
  "cy_ground": [
    "r5"
  ],
  "cy_big": [
    "r5"
  ],
  "cy_props": [
    "r5"
  ],
  "cy_walls": [
    "r5"
  ],
  "cy_npc": [
    "r5"
  ],
  "rachm": [
    "r5"
  ],
  "wierz1": [
    "r5"
  ],
  "wierz2": [
    "r5"
  ],
  "cz_ground": [
    "r4"
  ],
  "cz_walls": [
    "r4"
  ],
  "cz_trees": [
    "core",
    "r4"
  ],
  "cz_props": [
    "r4"
  ],
  "cz_npc": [
    "r4"
  ],
  "leszy": [
    "r4"
  ],
  "strzyga": [
    "r4"
  ],
  "strzyga_b": [
    "r4"
  ],
  "kat_d": [
    "core"
  ],
  "kat_db": [
    "core"
  ],
  "kat_dc": [
    "core"
  ],
  "kat_dd": [
    "core"
  ],
  "kat_def": [
    "core"
  ],
  "kat_death": [
    "core"
  ],
  "kat_leap": [
    "core"
  ],
  "kat_whirl": [
    "core"
  ],
  "zab_d": [
    "core"
  ],
  "dzw_d": [
    "core"
  ],
  "dzw_db": [
    "core"
  ],
  "dzw_dc": [
    "core"
  ],
  "dzw_dd": [
    "core"
  ],
  "dzw_def": [
    "core"
  ],
  "dzw_ex": [
    "core"
  ],
  "dzw_sk": [
    "core"
  ],
  "dzw_zas": [
    "core"
  ],
  "zab_db": [
    "core"
  ],
  "zab_dc": [
    "core"
  ],
  "zab_dd": [
    "core"
  ],
  "zab_def": [
    "core"
  ],
  "zab_death": [
    "core"
  ],
  "zab_rend": [
    "core"
  ],
  "zab_fan": [
    "core"
  ],
  "zab_whirl": [
    "core"
  ],
  "knight_d": [
    "core"
  ],
  "knight_db": [
    "core"
  ],
  "knight_dc": [
    "core"
  ],
  "knight_dd": [
    "core"
  ],
  "knight_def": [
    "core"
  ],
  "knight_death": [
    "core"
  ],
  "knight_whirl": [
    "core"
  ],
  "zab_atk45": [
    "core"
  ],
  "mob_possessed": ["core"],
  "mob_ghoul": ["core"],
  "mob_bat": ["core"],
  "mob_dwarf": ["core"],
  "mob_knight": ["core"],
  "mob_warden": ["core"],
  "mob_shieldman": ["core"],
  "mob_madman": ["r3", "core"],
  "mob_hound": ["r3"],
  "mob_rotknight": ["r3", "r5"],
  "mob_militia": ["r3", "r2"],
  "mob_marauder": ["r3", "r5"],
  "mob_gravedigger": ["r3", "r4"],
  "mob_goat": ["r4"],
  "mob_wolf": ["r4"],
  "mob_bandit": ["r4"],
  "mob_xbow": ["r4"],
  "mob_drowner": ["r4"],
  "mob_strzygon": ["r4"],
  "mob_zmora": ["r4"],
  "mob_wisp": ["r4"],
  "mob_bies": ["r4"],
  "mob_wight": ["r4"],
  "mob_guard": ["r5"],
  "mob_scribe": ["r5"],
  "mob_executioner": ["r5"],
  "mob_debtor": ["r5"],
  "mob_wraith": ["r5"],
  "mob_courtraven": ["r5"],
  "mob_paperrat": ["r5"],
  "mob_bookgolem": ["r5"],
  "mob_condemned": ["r5"],
  "mob_judge": ["r5"],
  "mob_arbiter": ["r5"],
  "mob_cursed": ["r5"],
  "npc_chojrak": ["core"],
  "npcp_chojrak": ["core"],
  "npc_marga": ["core"],
  "npcp_marga": ["core"],
  "npc_elder": ["core"],
  "npcp_elder": ["core"],
  "npc_wit": ["core"],
  "npcp_wit": ["core"],
  "npc_nawoj": ["core"],
  "npcp_nawoj": ["core"],
  "npc_mila": ["r2"],
  "npcp_mila": ["r2"],
  "npc_tharm": ["r2"],
  "npcp_tharm": ["r2"],
  "npc_rudna": ["r2"],
  "npcp_rudna": ["r2"],
  "npc_heri": ["r3"],
  "npcp_heri": ["r3"],
  "npc_izolda": ["r3"],
  "npcp_izolda": ["r3"],
  "npc_ottokar": ["r3"],
  "npcp_ottokar": ["r3"],
  "npc_aurel": ["r3"],
  "npcp_aurel": ["r3"],
  "npc_seweryna": ["r3"],
  "npcp_seweryna": ["r3"],
  "npc_wierz": ["r4"],
  "npcp_wierz": ["r4"],
  "npc_bartosz": ["r4"],
  "npcp_bartosz": ["r4"],
  "npc_wolch": ["r4"],
  "npcp_wolch": ["r4"],
  "npc_dobromir": ["r4"],
  "npcp_dobromir": ["r4"],
  "npc_skryba": ["r5"],
  "npcp_skryba": ["r5"],
  "npc_straznik": ["r5"],
  "npcp_straznik": ["r5"],
  "npc_pieczetnik": ["r5"],
  "npcp_pieczetnik": ["r5"],
  "npc_lucjan": ["r5"],
  "npcp_lucjan": ["r5"],
  "mil_d": ["core"],
  "mil_db": ["core"],
  "mil_dc": ["core"],
  "mil_dd": ["core"],
  "mil_def": ["core"],
  "mil_ex": ["core"],
  "mil_sk": ["core"],
  "mil_fx": ["core"],
  "mob_glizzard": ["r2"],
  "mob_glz_fx": ["r2"],
  "golem_a": [
    "core"
  ],
  "golem_b": [
    "core"
  ],
  "kat_hook": [
    "core"
  ],
  "fx_zab": [
    "core"
  ],
  "fx_kat": [
    "core"
  ],
  "hero_d": [
    "core"
  ],
  "hero_db": [
    "core"
  ],
  "hero_dc": [
    "core"
  ],
  "hero_dd": [
    "core"
  ],
  "hero_def": [
    "core"
  ],
  "intro1": [
    "core"
  ],
  "intro1_fallback": [
    "core"
  ],
  "intro2": [
    "r2"
  ],
  "intro2_fallback": [
    "r2"
  ],
  "intro3": [
    "r3"
  ],
  "intro3_fallback": [
    "r3"
  ],
  "intro4": [
    "r4"
  ],
  "intro4_fallback": [
    "r4"
  ],
  "intro5": [
    "r5"
  ],
  "intro5_fallback": [
    "r5"
  ]
};


// Rozdzial III (Solne Nabrzeze, numer techniczny 6): zasoby portu w grupie r6
{
 const add=(k,url)=>{SPRITE_DATA[k]=url;SPRITE_GROUPS[k]=['r6']};
 add('port_atlas','assets/rekwizyty/201e598e7e7a138e23dd51003cc170649947d446e51da7f4b2bdf698bf36a749.png');
 add('port_statek','assets/rekwizyty/ea7da3fa084717e705a0a0623c6ea968952c27be15984027ebc12257248bc1a6.webp');
 add('port_prom','assets/rekwizyty/2aa15a3577af03437d7d929ab87e1a539e1f2f80685a30e56bf434f31b2ae5b6.webp');// 15.11.2026: prom widziany prosto z gory (obraz autora, ChatGPT)
 // nawierzchnie: malowane tekstury gry (bruk, plyty, deski) przetworzone na mokry, chlodny, przesolony port
 add('port_bruk','assets/tekstury/7660f4dd57a7fc0e2a8bbacfdb499d589938ca75409482b72d9882bf460f2206.webp');
 add('port_trakt','assets/tekstury/d87776dd8beda5559f9bdafe07a810e23e40b02077de14c38dfcf1794faf19f8.webp');
 add('port_sol','assets/tekstury/67797f6c19e6b7beb78c7e3b1c77752da8e44e4a434984eab2cf352e060543f3.webp');
 add('port_mech','assets/tekstury/8454bbaadb3452d3e06c571e38f6b7eeafdada0921c731747d114c0fce0c3809.webp');
 add('port_plyty','assets/tekstury/4732ad1c63e0c41e0450a874ad6bba9e3bfd4b12136a9cc9a5721b2fdeeca9db.webp');
 add('port_nalot','assets/tekstury/4e76e1d91b2d570539cfc8432932a77a15478bb3eecc030f0484889d60a6a33f.webp');
 add('port_deski','assets/tekstury/23136565c5788d197ac9283c4a84c215f0a55380fc7808305435fd441077e4a5.webp');
 // zaloga portu (8 klatek 4x2) i Bosman (16 klatek 4x4)
 add('port_bosman','assets/wrogowie/377bbf229b70ac00cf00611949f8e2e98d05b3f00f7d4c3c28ad7d5dd3041611.webp');
 add('port_tragarz','assets/wrogowie/a6c15dfbdbb07987e7d0f397995885042928908d733f4c5fd36943f328c36f38.webp');
 add('port_sieciarka','assets/wrogowie/80c8765a01ea2a8b603d5bc4991ca62729b76179b6d27a35562ac1df43802902.webp');
 add('port_kalafater','assets/wrogowie/5d9af078d6aca19d63010f101ad8d7f6030d4f78fd6b31a99e29f658a054f770.webp');
 add('port_krab','assets/wrogowie/987ec9cd54cef2bc641c269ea87ff062c08df0cba59931f62f9b8eb66c035762.webp');
 add('port_latarnik','assets/wrogowie/73259f5be8c4cd08f5784232633c7e5b0a7b879e87972602d46ef5811e2f2a42.webp');
 add('port_nurek','assets/wrogowie/67c971100e3f00d7277f01e584a92f48affecd53c97bd2404f8090665c2a7458.webp');
 add('port_cumownik','assets/wrogowie/e8f00308a92193e885200e8dd414d06a424e0193c7cc8f4712ff7116f1e27853.webp');
 add('intro1','assets/tla/c8c3968edb367c7be327106c1fafd57e5edf67ba28a6181eda3bb585e73f84ef.webp');add('intro2','assets/tla/7c2d199370c18c4f9538807b7ed4ea2710679c89c412cdfb964d73c229e04c11.webp');add('intro3','assets/tla/3dc098a98d1294fe0047673365fdfb738239db093f7bdb89d526acf2c8d4f7ad.webp');add('intro4','assets/tla/b5acdd84a065fd7fbd3dc0d51dda1175fd3a0551641b5bf02964dafd288473a7.webp');add('intro5','assets/tla/76c4abede7b11dab955422e0b91d11d6a38a1feecdd13c62d91f37a0813a6057.webp');add('intro6','assets/tla/d1fa360949a93c4762b2578a14cf8957aaeb8e64bbf3a69445d984fc7aaa7c93.webp');
 // nowi z 15.11.2026: pijawczarz (zwykly), muszlowy rozbitek (ciezki), dzwonnik glebin (elita); atlas zbutwialych rekwizytow 4x3
 add('port_pijawczarz','assets/wrogowie/e7f35047a826d9869a7203e79760e423208cebe2f92ef3dd009c1a21aae8fc88.webp');add('port_muszlowy','assets/wrogowie/e17131ea32fcc99570c1a6f6a91602a627c001e461be571c8a8074f32332b536.webp');add('port_dzwonnik','assets/wrogowie/9b1c48e9e625b11c4e64d20bf504465baccbbfcc414a0b0f88c0d0b62dbe7953.webp');add('port_rekwizyty','assets/rekwizyty/9fce90821fc60ff3aaa76d78f7712cdc1819d4b2431b67e0252fb3b386939ae1.webp');
 // NPC portu (14.11.2026): Ambrozy (celnik) i Wieslawa (karczmarka); arkusz 4 klatki 256 px (gestosc 4) i portret
 add('npc_ambrozy','assets/npc/81a5fb580d7f0a1a390e467469ebc2904c26209d111626e0c0db1e4dd92c4d7c.webp');
 add('npc_wieslawa','assets/npc/20125bc556763b19c895c2be1c978cc264a38532b0fc627c4bdb81d3a5fb0772.webp');
 add('npcp_ambrozy','assets/npc/5effebccbad8f9e48fc9326cc40bb086b7c8d0379eccd5b6b9be53ee93906266.webp');
 add('npcp_wieslawa','assets/npc/1fbd07cb44e343db2b4a085e6797eb3f92fa5cf6c51deb22bfac206785b4bea9.webp');
 SPRITE_RES.npc_ambrozy=4;SPRITE_RES.npc_wieslawa=4;
 // koksowniki i mur oporowy korzystaja z grafik innych rozdzialow
 for(const k of ['p2_brazier_0','p2_brazier_1','p2_brazier_2','p2_brazier_3','wl_fort','wl_cap','wl_town','wl_plank','p3_roof_tile','p3_roof_shack','p3_street_lantern'])if(SPRITE_GROUPS[k]&&!SPRITE_GROUPS[k].includes('r6'))SPRITE_GROUPS[k].push('r6');
}

// Rycerz, nowy styl (15.11.2026): arkusz Wypadu (4 klatki: bok, dol, gora; rzad 4 = powrot: bok, dol, gora)
SPRITE_DATA.knight_lunge='assets/bohaterowie/1f76d653dbc6ba1a746da6d304996a61bbc6d9cba69ea996059bf3e316272727.webp';SPRITE_RES.knight_lunge=4;SPRITE_GROUPS.knight_lunge=['core'];

// 925: BOHATEROWIE W NOWYM STYLU (przeniesieni z gry NIGHTBRAND: Wyprawy, arkusze malowane 2048x3072, klatka 512 px).
// Uklad arkuszy bez zmian; nowe: *_roll (przewrot w trzech kierunkach, u Iwa celowo brak: autor woli jego wypad) i *_smuga_db/_dc (smugi lekkich ciosow, rysuje je 28_bohaterowie.js).
// Porownanie tylko lokalnie: ?bohaterowie=starzy
const HERO_ARK={
 dzw_d:'assets/bohaterowie/6d3e0236cc6b75205ae25ebf40e916cb96e5e2229667996ab2a9dac5bc7dd0f1.webp',
 dzw_db:'assets/bohaterowie/0cf7607567dfadb2eb94b26a483fd7f827da62db27a18e246e6ea2973018f9ce.webp',
 dzw_dc:'assets/bohaterowie/7c53e2a76b860f4a314bd209320156ad6d9ffb07bcc1bf0f0abf67aed47aa56b.webp',
 dzw_dd:'assets/bohaterowie/de94517aaf93232fefc1c5efa852cdc92777723fce727dd510d9e0dc42fc03d6.webp',
 dzw_def:'assets/bohaterowie/003b116bc235c913a3f1e26aef6edf1479a1be6ed7d1ff5953fa4f13df7945f3.webp',
 dzw_ex:'assets/bohaterowie/12e3a122f59ef153b40ae6fc47cd34b537607d0a3ad035d4342035fa6a1eddf6.webp',
 dzw_sk:'assets/bohaterowie/ad8920ea77cb934ffeb76b765126edd83ab41e1baad5243c799dd17e02978326.webp',
 dzw_smuga_db:'assets/bohaterowie/f2c419a46917246b29982fb0039dfae2387df279f6d351bdc81bf5460aa34e90.webp',
 dzw_smuga_dc:'assets/bohaterowie/be08ea7b3bb71f7b170a1335be375ce14a1d150eb12257b2e6bbf5de2c9822f6.webp',
 dzw_zas:'assets/bohaterowie/31fbddbe7dce90e180cd2cd9bbadf7f57e177effd79e6b6801e5740ffb443136.webp',
 kat_d:'assets/bohaterowie/c14ba532c6f69941f4a6d9f836285217144d9933b573cb67e6f1c231472c3ae9.webp',
 kat_db:'assets/bohaterowie/e85f81dc81f6d8ff7a3c8334f16a379e51acecc7c23df73daf22ebb2e6ad2f9d.webp',
 kat_dc:'assets/bohaterowie/71c11f9400c4a5dced714e533079c7580540b16aeca6e82fd410b6a995b83239.webp',
 kat_dd:'assets/bohaterowie/23fa013e46ec60d2109de66791d59825ffc746eade1370b41a4bdef090eee801.webp',
 kat_death:'assets/bohaterowie/08ad5087fd2e5ac44c69a3804bf1b7b8b352d149e0b18e2ce2c6ef41e28c1425.webp',
 kat_def:'assets/bohaterowie/91b9cd9476d76317499893bf8626c7cc64643d09b8cb1309a6fb97047c16e0f1.webp',
 kat_hook:'assets/bohaterowie/bc3da80c84a4895aeb132119aec8f31308114e27ba92962cc3c3575992e45a76.webp',
 kat_leap:'assets/bohaterowie/a24298a64bfdee1091d25282c409f1ad857a81c4ec6d2987c87e51c46a642f36.webp',
 kat_roll:'assets/bohaterowie/6be465ab1707655586b8e3a2251a56b95b47afaa7573e09dffb8a0c2badf3b71.webp',
 kat_smuga_db:'assets/bohaterowie/6cc6ae535f6d102e5486f449c05e62afd058baf34374800c78f5b7f66972e6fc.webp',
 kat_smuga_dc:'assets/bohaterowie/a07e53aeb6f81104843f2e0f811fafa81a7b9cddcef4beddb3bbf939e68fdbbe.webp',
 kat_whirl:'assets/bohaterowie/52abe29d6b98fcca896fa5d4096c93c57ba55eb6287750771224002c03414090.webp',
 knight_d:'assets/bohaterowie/682875fbca8a72e317c7e12a6a8f43fd860e16febecb6e3ddb3caf5531d88721.webp',
 knight_db:'assets/bohaterowie/360464466dbc0b3407f0aac09476678518c61981a8e6a41c8213ed8a5554ac5d.webp',
 knight_dc:'assets/bohaterowie/4ddca7851f1b76d5e5befcbbd2befe26437c5d3631ce448193cacc47dace630a.webp',
 knight_dd:'assets/bohaterowie/e5f3439b0dbac2fb2655efac7eaa1e8b43aa0b4d32ebe4dc01595ab522b26936.webp',
 knight_death:'assets/bohaterowie/372df3e7fb2479800dc0fe5b4bdb730582d86f5108117eea10ea23aaafdebd16.webp',
 knight_def:'assets/bohaterowie/05d5f6230249dac9e4200d0819413fa915bf31ea38d0a4f7a9e4a446291cf572.webp',
 knight_lunge:'assets/bohaterowie/dd1df1c731aa74b7b51cd50aea03829056145d52192879c71efe0b8160167d12.webp',
 knight_roll:'assets/bohaterowie/eafdf81888e5259075367ef563f8fa1f3562a76e4060d318b5ee9f1cfbbcde6e.webp',
 knight_smuga_db:'assets/bohaterowie/b08c40a9a154ccc151398abc8d3d63c675e34b794b52630e7abbe887583c68aa.webp',
 knight_smuga_dc:'assets/bohaterowie/7fb5e28a3f50499c92e43b632caa51bfe9c20fa2f1ef55314633aa5b7f68ef89.webp',
 knight_whirl:'assets/bohaterowie/15701082fdc8fa7a23f20875a4d36c8fbbb47bd227bd4fd7a92eee5f2bdcb3cf.webp',
 mil_d:'assets/bohaterowie/b9dcd93684fe4d1bc1e121b5b2001a3c6fec76f7d14cc89ceba5efde0778019d.webp',
 mil_db:'assets/bohaterowie/267af8f0d022d9fc3494ab3132c07a8284c974be7192cf1711cba3ef7f6ed5dc.webp',
 mil_dc:'assets/bohaterowie/3f0a232d8fc537a0bbb77e4505c8e644da06b7b8c1d767676731157fdfa35f1b.webp',
 mil_dd:'assets/bohaterowie/107c23f4e47f13d28f098dc861303edec88f86c8129d1ff7b46b704c7f495475.webp',
 mil_def:'assets/bohaterowie/7364b6ad4a845bf280f433161d55092fb7f8901e3d92fd780ae43fe9c5fc5d5b.webp',
 mil_ex:'assets/bohaterowie/f0ac2ea3c5319bae3e9a010581d24062c637e4e8e6f979384a05d72bf4f76c50.webp',
 mil_roll:'assets/bohaterowie/93af8571ab3fe9c3acb3d89410b28df814717172fecdcc71950cf0ac70aaa6bb.webp',
 mil_sk:'assets/bohaterowie/d3022ba7318086614944ce8d682435962961752e7d559931715b86aecd88e714.webp',
 mil_smuga_db:'assets/bohaterowie/f1e3bd520f5d99e72196fada557648f71596b90d152c4db9344b9fb7c3be842b.webp',
 mil_smuga_dc:'assets/bohaterowie/67e0ee6b6492a9b69111d8b3d9936a57edcbab93429ff6646d748a9e7c54fa9d.webp',
 /* Rectulus: ostatnia przyjeta wersja (wygladzona filtrem); lunge = Taran, whirl = okrzyk, echo = przywolanie wloczni */
 rec_d:'assets/bohaterowie/601564b553df0163603dc46168b0aec45943526263be097e0078a7c32d6bd318.webp',
 rec_db:'assets/bohaterowie/021677a36c703aebcb4df794e989c8b7d59ad2007a2ea8ee656ea316851f7818.webp',
 rec_dc:'assets/bohaterowie/4768a330a816f3b3a8c2e4010afa8d9e8feba760d753d86ff0a816de41b688c7.webp',
 rec_dd:'assets/bohaterowie/0ff29d53b13f3c0666dd6abbc36c20612cce364819f042eb0c6601b9f41b5c34.webp',
 rec_def:'assets/bohaterowie/e43f4b18116a9893a9a0f3f09ecd9cff9f64977cb3ada296b72478142fd9789f.webp',
 rec_death:'assets/bohaterowie/eef3c0aa9da7fd191abf2a03926fc41aead9da9ed58416cc6483aecfa4f0974d.webp',
 rec_lunge:'assets/bohaterowie/aea2ebe332f7a5175d3aac0f142f62ab1e0e17cbff516debdb0d53c70f3adec9.webp',
 rec_whirl:'assets/bohaterowie/971fa7fa4d0057672b62cfbfe65dc781e264946d8ed98e30922cbefca1bf3345.webp',
 rec_echo:'assets/bohaterowie/12b404962f2499bc529d9963716dfd7f69c34cda955d3db137fa1e3c7c27432c.webp',
 rec_spear:'assets/efekty/5c1b20fc8d6e4399bebe3e825a932c304aa2ed9f39bd5dac3c803996a0480af5.webp',
 zab_atk45:'assets/bohaterowie/4c4636c96d74ba45ceb118b1934b06c72bbfd2fa0e5876ea4311d3d183a7cef1.webp',
 zab_d:'assets/bohaterowie/55ab407d238e3051fe1f7cf9fccba814bc7535c8334145223e471c3ce53c0a26.webp',
 zab_db:'assets/bohaterowie/a273c503a608321771b009e16b29fab7b619859bcc06c524172dd3e2f19233c3.webp',
 zab_dc:'assets/bohaterowie/a2a06f1e72fdab0b8d0705bc65158182b0f41a58004044716503a54f1642b742.webp',
 zab_dd:'assets/bohaterowie/1522dea3c7bbad113b0056fda8a9c0e383230f7d4bb77a433616d4921438d3d2.webp',
 zab_death:'assets/bohaterowie/e029ca9a1ba47fa2fe3d5ce9281982b7176d40bad78a23b0ac9fbd7588003cd7.webp',
 zab_def:'assets/bohaterowie/7f4c9a798c4546b7e0bc7e64c1083617d14e7333310d5db2590226b0fcb86f65.webp',
 zab_fan:'assets/bohaterowie/f4e85595c766088c1cfb7f7a616e7573cfe49ed59048f0cf71d6ba3c95acb1c8.webp',
 zab_rend:'assets/bohaterowie/299bb7a749f535a9888fdbae30ecbeb80d336c91b64aef725c224997e156b7a0.webp',
 zab_roll:'assets/bohaterowie/55c66351b070b26c15a71dba713f7a3baf4826cb2073782009888da00d5ea237.webp',
 zab_smuga_db:'assets/bohaterowie/29bd30e58268d568b936cc8ef93b38f7dd3c6c4caf1409315fe0696cce0659b6.webp',
 zab_smuga_dc:'assets/bohaterowie/92b77aaa620fef58a1a9df085dd3d582c477665f320da5fee0012a150cd80594.webp',
 zab_whirl:'assets/bohaterowie/93c7e90d343f87662e5c06d1093476ece32fb9d137d4e3a78ba9a85584221d7e.webp'};
if(!((location.protocol==='file:'||/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname))&&/[?&]bohaterowie=starzy(&|$)/.test(location.search)))
 for(const k in HERO_ARK){SPRITE_DATA[k]=HERO_ARK[k];SPRITE_RES[k]=8}
// 925: arkusze bohaterow w osobnych paczkach (h_r, h_k, h_z, h_d, h_m, h_x): na starcie wczytuje sie tylko wybrany bohater, reszta w tle
const HERO_PRE={r:'knight_',k:'kat_',z:'zab_',d:'dzw_',m:'mil_',x:'rec_'},HERO_KEY=/^(knight|kat|zab|dzw|mil|rec)_/;
for(const k in SPRITE_DATA)for(const c in HERO_PRE)if(k.startsWith(HERO_PRE[c])&&!/_fallback$/.test(k))SPRITE_GROUPS[k]=['h_'+c];

// Efekty ataków HD (15.11.2026): 3 atlasy, komórki 320 px, 8 kolumn; spis klatek w SKM_HD (11_dwoch_graczy_gracz.js)
SPRITE_DATA.fxhd_0='assets/efekty/f86141e6be400f946b0ac1228df014b642838f615a1553b7b82bce44520078ba.webp';SPRITE_GROUPS.fxhd_0=['core'];SPRITE_DATA.fxhd_1='assets/efekty/b3ff692e2e82fbcef6a4532e54adea9eda780565db1a2ae91590ab212a55a0cc.webp';SPRITE_GROUPS.fxhd_1=['core'];SPRITE_DATA.fxhd_2='assets/efekty/48da6a443c84a91ce4ce4bc62216de2e31b42478eefa64d7230c47379b6b7819.webp';SPRITE_GROUPS.fxhd_2=['core'];

// Paczka azylu (r7, 925): malowany zestaw swiata z gry Wyprawy (domy i rekwizyty: 05a_zestaw_swiata.js, azyl: 30_azyl.js, mieszkancy: 31_zycie_azylu.js)
Object.assign(SPRITE_DATA,{
 kt_studnia:'assets/rekwizyty/c446fdaee7d079b5f23831d1eb815f5eca4e1bf52d72d78ec02498fa32afc720.webp',
 kt_latarnia:'assets/rekwizyty/bacdd34f6b26f28973c0a86d158ce6d50becb9a30391d6c7af1ada8ba0654545.webp',
 kt_wiata:'assets/rekwizyty/c47df21cf2ff1069bba26c19ee0414c76a91c7e73cc7ad290108a36660b941ca.webp',
 kt_lawka_oparcie:'assets/rekwizyty/2d8f3fc5a7d9b30f2569842832a5bb9b8c157a5a2cc8628956ab17ba57b13c86.webp',
 kt_lawka_prosta:'assets/rekwizyty/b9e60f583d9b83a352331ab4fb3ee14d63ecc838e3aa15c3847483f7c9487330.webp',
 kt_donica_kamienna:'assets/rekwizyty/acc6557738aea24a86febf33729483b2452119a38aeb9b12e8a55632af05f658.webp',
 kt_donica_drewniana:'assets/rekwizyty/7141bd99917a5c2a56d74d6c5d7f590e81374e09d136c07384a122739b3b5e8f.webp',
 kt_donica_beczulka:'assets/rekwizyty/bb1aba19d717519841c1d3507f760cbd3ec1fe03d6759e17c3faba05a1c3d390.webp',
 kt_stol:'assets/rekwizyty/dcde0ad51226931681b52244c5e8525376a10db03a8d62e13dad556a2f498cad.webp',
 kt_ceber:'assets/rekwizyty/9218e86b24fd1c6afcfdbbf3baf5770c51b2226ee2fc1349139a6f29f2eed17e.webp',
 kt_zydel:'assets/rekwizyty/f10e6f31336893a67e8d1ce18d778c79a3829cf70ec0f5db3eccbe07bfaecb15.webp',
 kt_kosz_polan:'assets/rekwizyty/6ce468c1cd5fb12315f518c265b88528c552db00af85f66ac237b70b33002c50.webp',
 kt_stojak:'assets/rekwizyty/7bab9e1c0c45a23a7e0f9e4642c94419bf6db1a24ce65e634b7c69c2b282f1f0.webp',
 kt_skrzynia:'assets/rekwizyty/ed1577ee88fc94edfed660b7fdb0d5ebe51cbaaee2fed30de5588743cd59bfaa.webp',
 kt_drogowskaz:'assets/rekwizyty/a4bd962e30047be92a757866917cb22be4451e0988a56b66efc1eef5b85c54a0.webp',
 kt_kapliczka:'assets/rekwizyty/8dcf2193bc0ee894b44e6a327e828a400a3f8e9a24132aac328d6bb0fd7ad28b.webp',
 kt_kosz_ogniowy:'assets/rekwizyty/d48f698e06afa176bfcc860e64a42439f821aad07731caf6303e38bb2f9bf9f5.webp',
 kt_glaz:'assets/rekwizyty/b828c80571cda1570f563f3467eafdcdbbfc121dc7e99c73be77b0966923a2d0.webp',
 kt_glazy:'assets/rekwizyty/4ecc64ad811f33461f72e8da9731d92236c90a33eb352e17ca1972fee07dafe8.webp',
 kt_pniak:'assets/rekwizyty/98906c70ff44f6b96cf2f2ebeb8c5e1ab6e84d1aa7cdf725696d6e1b7f4ed3ab.webp',
 kt_wrzos:'assets/rekwizyty/1cf9d393110fbcf4b69a0d5ab4247a2646ff0d089bb20e7a3fe654c72c7c9bc0.webp',
 kt_kepa:'assets/rekwizyty/4f3862cb8c7bcbf6757fd496fd66737e97c23bfcde2a0a31bd8e675f3ee856f7.webp',
 kt_paproc:'assets/rekwizyty/911d114f57632bcf075271a2d4c08274a2c6cd65c147c18a3f4954edb4ffc1ce.webp',
 kt_trzcina:'assets/rekwizyty/64d4b8cfd44ab5fb06812e9068b4f1e887817194c4d908c7d90e0832c0279723.webp',
 kt_brama_murek:'assets/rekwizyty/cb49f732a6a161da13be53837dfaf7a2402c1b17beb126d2d6b7e711acc6eb6d.webp',
 kt_szyld_kufel:'assets/rekwizyty/30a6ccafeecf94ab9fea3ffba2c6ca3d1d12a8634c33669bdbeb62501c5bf678.webp',
 kt_szyld_moneta:'assets/rekwizyty/2dc85b2a9aad255a8d286b5a9c539c9a6699f509719b80d1f3b9f9e4349db2b3.webp',
 kt_szyld_mlot:'assets/rekwizyty/9d42234e2bfb74ea19f6e2f2542923a112e263726ff9270dc9acd25a904bb01d.webp',
 kt_szyld_ziolo:'assets/rekwizyty/9acdbbde708ecb769adf252be998165fe872b40a318dde1f8d65c3c8774a61c2.webp',
 kt_bruk:'assets/tekstury/728355a68f55b2e77a6e45e5ac4ead1331ba20f7a553e37ecd8d190b773d0988.webp',
 kt_deski:'assets/tekstury/88bce62225ad4f17bf3bcb1d83047dc47659b0f7fce6823bad5cb0096a2a1103.webp',
 kt_trawa:'assets/tekstury/40970169739a5d34198c2829a4750f1b8f2cd53607630eb3060fdd23f04e2429.webp',
 kt_sciezka:'assets/tekstury/7b022efeb7c8eb374c1ae5eaa17f4ca8ff3e5b2ef9a068d60aa6b55cfd028c4a.webp',
 kt_ziemia:'assets/tekstury/477907852edf2a800fb9e0cff5b7706cc8d88fb02d8b0230d5eda16b616ad0eb.webp',
 kt_igliwie:'assets/tekstury/37c6953b83ff53907772b11a0058323ad3340d2f8df096e0a8dc5c3342bc1194.webp',
 kt_statek:'assets/rekwizyty/74d844bc90fc26bb7ac427ea88dedfd56ad94ef6928fc816b7b360743e320d39.webp',
 kt_lodka:'assets/rekwizyty/c6657af3d08d1158fbf3d67d05a5ad4701bc766c472561285a2960c5b8e6ccbf.webp',
 zy_bohaterowie:'assets/npc/d7d58c538a75397123e4a8b7ae6f8dc4af2aff08df6efab4eaad488740333f67.webp',
 zy_rybaczka:'assets/npc/28547186a271d7b2d814b8afacb64d0159a1dd3db0f05b381bd597ceb93501bb.webp',
 zy_tragarz:'assets/npc/31a55ae5e017bffe8038ee96a0d0e9c3906a3c48c945caf45b61d8dae1cf030f.webp',
 zy_latarnik:'assets/npc/58f4efef7c2646783322dfa30172a6eb2ec7bc6fde564e37c89d5e5607fd47ac.webp',
 zy_nosiwoda:'assets/npc/8245cdac1c59a3d198889a5cf44fd0f80f5a2b8f64d4e205cc0104f26770996f.webp',
 zy_sieciarz:'assets/npc/ebc1227892389558f140566fe1c93708be770b4ee5b63d5d8a75697ce794bc5c.webp',
 zy_mewa:'assets/npc/32273630a2b4736d7743e1b6503d6fda5620e172f38f75525673fe6c282183e8.webp',
 zy_kot:'assets/npc/8b51a1e4943a3548a804ed779478f809cafbaa4de659a2af5e82f04f76ecbcf0.webp',
 zy_pies:'assets/npc/44297b9b3c842e75c0627badc34826f2b255b85b5f2dd617a9f85b8d7787408e.webp'
});
// Rozdzialy z tego samego zestawu (05b, 06a...): podloza, drzewa i rekwizyty. Wspolne sa w paczce startowej, bo Osada stoi w tle menu
Object.assign(SPRITE_DATA,{
 kt_droga:'assets/tekstury/e171bd6c40732fa97fd11cdda9e38299e107bbded61cb148259ba612a2eace83.webp',
 kt_rynek:'assets/tekstury/a3fe10facef93a8beaffea14531da7bf9f63369bc6be4602b7e333bc5b530fdc.webp',
 kt_popiol:'assets/tekstury/a6f8401657276460bf0fe1a6429957f8b5dcef54bb1061a979fcc319727336e6.webp',
 kt_cmentarz:'assets/tekstury/fe5a910a4199dc49120337b2e832d3aafd00b1c13fb0cd18466494919e9fd2ec.webp',
 kt_deski_spalone:'assets/tekstury/df49e4fdf486575ec1053b7399bafc929464a7f27411efb51277c5689d774f6a.webp',
 kt_dab_spalony:'assets/rekwizyty/1aa77d0668887c5d40fbf816fa4ff27cc9cf5e17170808cc9fb1c7d9f8fb1a0b.webp',
 kt_sosna_spalona:'assets/rekwizyty/b2cf2464e4984377e6a9600b988329c25a8fe029f0f5bb41a9f2c808d6200b3a.webp',
 kt_brzoza_naga:'assets/rekwizyty/088cd0efeb90f9a6fbf4efd491ce918f8200c5e96cfd070e89300894793753fd.webp',
 kt_kikut:'assets/rekwizyty/efd4eb879998d09e79e222c5117e4019a57702dce1c38eaf8dac6ae90040df0a.webp',
 kt_kurhan:'assets/rekwizyty/2d84e5f8fc43dd3fd1ab142cb0efbe07e6ffab8874ca0d76e18005c660f5a6b1.webp',
 kt_namiot:'assets/rekwizyty/26f6e6b50627b6d31399b29a292a19d84a83dc537fce1b383204c2674b510c1f.webp',
 kt_palenisko:'assets/rekwizyty/1c486bbc5674d310cf94cd1da847a725a038bab443d03f2dad51d9259509a4ae.webp',
 kt_lozko:'assets/rekwizyty/272387c911c45b2c9a810eaa181d15bd6c827166cc688a1d13591dd5d09e0db9.webp',
 kt_polki:'assets/rekwizyty/5db1c4da62caa09291c443e40312c5918ff453acfc900922c02e81e52741302f.webp',
 kt_lodz_wrak:'assets/rekwizyty/9ad7d7f8b6424dede11b74598299d3fbeb49939e22f0c37391f19f96a578b51e.webp',
 kt_torf:'assets/tekstury/95784e7dd9e73b5b22bd1a410c13b7eb3f5c508ad4a840cbb2b00701960dd6b8.webp',
 kt_grobla:'assets/tekstury/68cd61423d0bb6a30ad135ba95dc57ae05c2816db875677efdf7c0de9713ff25.webp',
 kt_mech:'assets/tekstury/3b4c04b78a49ec552ae0f1b4dad403f1bc5db6299291182520cb020c78e49843.webp',
 kt_bloto:'assets/tekstury/d34476b4ea2d0a55ebaecbc3042fe91cbbace37c4971b62dcb0315cf71716a74.webp',
 kt_drzewo_bagno1:'assets/rekwizyty/c1011128643b85d3b7f23b73d41dcecd1ab727c2ce3ecd15808b560337f53cf7.webp',
 kt_drzewo_bagno2:'assets/rekwizyty/0f9b640bba5a7fb7b2e013f4ea32ddff01975f4f051fb8ae665660cc07bae5a7.webp',
 kt_drzewo_bagno3:'assets/rekwizyty/e03d0a0014037f2e0b100755c4615a363f0a377fd0ee937f9aacfe0be98681bc.webp',
 kt_kamien1:'assets/rekwizyty/98092dfb620a1368d25af06b2fd9083a81bed40eb63a7cad8b3683a4d417eab9.webp',
 kt_kamien2:'assets/rekwizyty/c6028636dc87e129a13a4212a0a4057bd18611ff5350d5d0bed01e34be0936bd.webp',
 kt_kamien3:'assets/rekwizyty/a60a91e2f28e7db0c4a3c498db16c58a26cfa0b6d15b244c0b1985e62b74182e.webp',
 kt_chata_pale:'assets/rekwizyty/88f7d3ad72cd982dc84c54b41bb31bb7835a170cc41bc517cae63d1785e60437.webp',
 kt_leze:'assets/rekwizyty/88708bb038dc2ac68266157ee8f92b70e448e0360ce4aaa593bfc3105b6bb755.webp',
 kt_owczarnia:'assets/rekwizyty/82e17c35ec343a71db43da5f60923795caebf2adaa5b9191f850925af52db0b2.webp',
 kt_skala:'assets/tekstury/376f0fff5717ae13df3094c8395bdce82846c43a77b70a6ce2b298ab7969bed8.webp'
});
for(const k in SPRITE_DATA)if(/^(kt|zy)_/.test(k))SPRITE_GROUPS[k]=['r7'];
// 925: malowane obiekty w jednym stylu (atlasy, opis w 05a KIT_OB)
for(const [k,h,g] of [['ob_wsp','4ee208bfed12bd4e25382e04caf8c2e4aed68c716e8b51c9b3ca373801f7d1b2',['core']],['ob_drz','ecfaa134ffb216b6db9834f64305f46a42f4526d3dffd438f5c7ee8d484a0dac',['core']],['ob_r2','42c51c356066999df88baceadc3a212b8b1bffe652419f7156fc91017bdc7755',['r2','r5','r9']],['ob_r3','ff0cc316624ea3d1d6e3ae8ba1f2c15863fb7ca4911e6fd3059be3a3c30eb2ce',['r3']],['ob_r4','43cd2448fa1e3258d976420e931dbcd2ee7aec91f5da750bd2d4e0b1b2089ae8',['r4']],['ob_r5','9804404ad7b1da7c22dadd7a5486cf6f4da63437d2bd39876acb902b8e2700d7',['r5','r9']]]){SPRITE_DATA[k]='assets/rekwizyty/'+h+'.webp';SPRITE_GROUPS[k]=g}

const KT_CORE='droga rynek popiol cmentarz deski_spalone dab_spalony sosna_spalona brzoza_naga kikut kurhan namiot palenisko lozko polki lodz_wrak studnia latarnia stol ceber zydel kosz_polan stojak skrzynia drogowskaz kapliczka kosz_ogniowy glaz glazy pniak wrzos kepa paproc trzcina szyld_kufel szyld_moneta szyld_mlot szyld_ziolo bruk deski trawa sciezka ziemia igliwie lawka_prosta donica_beczulka wiata'.split(' '),
 KT_R4='torf grobla mech bloto drzewo_bagno1 drzewo_bagno2 drzewo_bagno3 kamien1 kamien2 kamien3 chata_pale leze owczarnia skala'.split(' ');
for(const k of KT_CORE)SPRITE_GROUPS['kt_'+k]=['core'];for(const k of KT_R4)SPRITE_GROUPS['kt_'+k]=['r4'];SPRITE_GROUPS.kt_skala=['r2','r3','r4','r5','r6','r9'];SPRITE_GROUPS.kt_bloto=['r4','r3'];SPRITE_GROUPS.kt_statek=['r7','r6'];SPRITE_GROUPS.kt_lodka=['r7','r6'];
for(const k of ['zy_bohaterowie','zy_rybaczka','zy_tragarz','zy_latarnik','zy_nosiwoda','zy_sieciarz','zy_mewa','zy_kot','zy_pies'])SPRITE_RES[k]=8;
for(const k of ['cz_trees','cz_props','cc0_water','npc_wolch','npcp_wolch'])if(!SPRITE_GROUPS[k].includes('core'))SPRITE_GROUPS[k]=[...SPRITE_GROUPS[k],'r7'];
// 925: postacie fabularne wygladzone do 512 px na klatke (te same rysunki, Real-ESRGAN)
for(const [k,p] of Object.entries({npc_ambrozy:'assets/npc/286ce45a97f7c56a165ab2a1a87ce41bcc4fa6653a0ebf202e72d6de477fcaaa.webp',
 npc_aurel:'assets/npc/ef147c1f8c2a2164343ede526f22cdf102521917677176e1a838e909ac72268d.webp',
 npc_bartosz:'assets/npc/33bc27bc0a2fee89967f42deaca6b47a36dd336005483ff144cd1462da36ab9d.webp',
 npc_chojrak:'assets/npc/799bb796f94cd1107b1eebad1b59600f537d5a003e5dabb28111b4b579181185.webp',
 npc_dobromir:'assets/npc/2afc182f0d7c9956656024e6e6a6fabcb7725816590cf07253d04a96c537ce60.webp',
 npc_elder:'assets/npc/b39abccbdda45e396f0fc53eb4aa87e7db34166cd8d487d170db84d37ff60362.webp',
 npc_heri:'assets/npc/738426d2e601a5b997c531f6b5b411d31f93f88f8e1ab87293acb3f0d2c5d1b6.webp',
 npc_izolda:'assets/npc/254f3f9b083cce47cbd2e6c00fe231aa89132362c1df5a3f75b40aadd89d227f.webp',
 npc_lucjan:'assets/npc/51a90add1783a04b1a18d563c1ec8c1997abab509d92af55112682231659836e.webp',
 npc_marga:'assets/npc/c42ad4d26e635d92c62086a21da7d9c43dea24c1c0e0e7aaf4a3ed82b8b57a93.webp',
 npc_mila:'assets/npc/ffce72e89f74c715963d373a22a59de07c565105d8a83ccc5105a905fa188519.webp',
 npc_nawoj:'assets/npc/847ef430bad3a8c6b6ba8b315fcbc4bc0cb9b6922e0e5d1bdefc67e220e8254f.webp',
 npc_ottokar:'assets/npc/ced4444a8950aae4e9a1a8004a73da4c17118a3fc668d8fe6fda38ed237a1886.webp',
 npc_pieczetnik:'assets/npc/6c2b0e2a4350e5494226a3fa084250145e63fdaa6dc9264196329b5461934ffc.webp',
 npc_rudna:'assets/npc/f2ae3df2ea213089447efffbcf35f3b7669f08fb729835bc9f7b47ea3bad2c55.webp',
 npc_seweryna:'assets/npc/ecd5f4c3de026418198fb633ba0dfa20febfa346a44e5f4064cd334980f8488f.webp',
 npc_skryba:'assets/npc/feb009b3c9a618323fe7a1daefbf801c7be3a513b7cd15f71973de1d1e043ffc.webp',
 npc_straznik:'assets/npc/05f085e9a1fd9d713a2eebc22ac55c7a288bf57b3e3c2a562369650b4b7107db.webp',
 npc_tharm:'assets/npc/e54b41384e60d12a61e004a62df02bfef75e27492fedb3fac85d1f93a0cde01a.webp',
 npc_wierz:'assets/npc/f5bb5a01ddd53c12a3f8e4621b9657aa81071bd7d17d943a0682c023e386a6db.webp',
 npc_wieslawa:'assets/npc/ab7dabc5e5ae3439cd81496f1eb83c8e6886f4cc6f77549f8e8f47341fd6cf9b.webp',
 npc_wit:'assets/npc/8ca390ae21adee023b7b4d8f0e9989262dc805b8727f0c13ccfac93900234959.webp',
 npc_wolch:'assets/npc/1a873891cb79994727ae5a4cef1f53e02423265d65ff528e525833172e946e55.webp'})){SPRITE_DATA[k]=p;SPRITE_RES[k]=8}
// 925: nowe arkusze wrogow (33_moby.js): te same klucze, nowe pliki w wysokiej rozdzielczosci
Object.assign(SPRITE_DATA,{mob_possessed:'assets/wrogowie/5e7577f953b4d4d17d0ebb18609c8289ce778a4cc8e28edc535a9c8a8b62e2e4.webp',
 mob_ghoul:'assets/wrogowie/24ce0c9898d4ac9e9d9cf0a3d5c2e01322c451493cef5ef4e9cf325436b3abb7.webp',
 mob_knight:'assets/wrogowie/1f4d54a81969beaf9f553cddff188457fbc73984da7d0d2b2b7c3456ae6280c9.webp',
 mob_shieldman:'assets/wrogowie/5643d94eab8e48e5676959619fa5ec4ea90598f3f5c25deee28daf077cfd97cd.webp',
 mob_wolf:'assets/wrogowie/acd200949540e9a2e60ee83adb585270aa8d3aadf5b25d03f1deb3369969a193.webp',
 mob_bandit:'assets/wrogowie/e90d94c6b24b6d8bba48766b9cdbfd16ab1df76c25ec00347a49ed27a2255db4.webp',
 mob_xbow:'assets/wrogowie/6680deb76e9a9746fa6add5769528b3c91664a05b2c2440c9e691cc3727196b1.webp',
 mob_strzygon:'assets/wrogowie/46498888b359860335d4d23b602bfc3e55d3db54e333bc72be3cfff8346393d2.webp',
 mob_wight:'assets/wrogowie/3eb1d0d135afc0187ca9404979544ef2d8e1112ab96f3f5870861dd592c5bb3d.webp',
 mob_bies:'assets/wrogowie/d0579d58b9d37d09a187376fdf032cb6b5b2212258eeddd3dd071a8d656767a6.webp',
 mob_zmora:'assets/wrogowie/ee0155682629b58951dec7e0161eb4f4d6da6b83630679cbffefd8776e98c7b0.webp',
 mob_drowner:'assets/wrogowie/e27ddfd1ff238406c78a93052a66764c9e4bf9599e93e82e2c88a0179da5e332.webp',
 mob_drowner_up:'assets/wrogowie/8b8cc63129b99bfdce9929e2ee6183266378afec942f95d98aef64ff89be4d6b.webp',
 boss_zrost:'assets/wrogowie/438e54a84c9dd8d74a614528b575ce547a848c093a4e744c94e61c05d35591fe.webp',
 strzyga:'assets/wrogowie/ac600ff076beada155da5cd860215843a25fad629029c333d470cfcfd0743da6.webp',
 strzyga_b:'assets/wrogowie/9c5b52e911fc663efec565c5c1a078a776b81f516e5b6b8b3ff6d1b98449d5b2.webp',
 leszy:'assets/wrogowie/cf43395909aa9aea61ae2230d9d260468d6c1097f7cd640c5e59deb4c9ed762c.webp'});
SPRITE_GROUPS.mob_drowner_up=['r4'];for(const k of ['possessed','ghoul','knight','shieldman','wolf','bandit','xbow','strzygon','wight','bies','zmora','drowner','drowner_up'])SPRITE_RES['mob_'+k]=8;for(const k of ['boss_zrost','leszy','strzyga','strzyga_b'])SPRITE_RES[k]=6;
// 925: pozostali wrogowie i bossowie: te same rysunki wygladzone (Real-ESRGAN), komorka 384 px zamiast 256
for(const [k,p] of Object.entries({port_bosman:'assets/wrogowie/ffc4f4d6ffed807efbfc665643fa7c4caed6fe7840970761281dd9fb81e06b40.webp',
 port_tragarz:'assets/wrogowie/97125a306ec8f28e681d0995f45d1fb7916999dabdfcd0e432071ceaa694914b.webp',
 port_sieciarka:'assets/wrogowie/4f275607042529ba371133d6429d740e6de73807ce84bafb987213b7661fa5c4.webp',
 port_kalafater:'assets/wrogowie/e9a715ae03e058083121234d4016f5609ab5c470b0c29c8447d5dd0d02225f69.webp',
 port_krab:'assets/wrogowie/2448d03a70d3912e5b3e3ced38aeeeb8fbfd7f70eb61c03cded51d911494a067.webp',
 port_latarnik:'assets/wrogowie/2dd9be163a41da1591f505b41902e07d9c5e11db14ef1e82fa5d63bfdeacf663.webp',
 port_nurek:'assets/wrogowie/e122fba1932d30dd319af70812471ec4b072841b0172482e89323c23c356ce3f.webp',
 port_cumownik:'assets/wrogowie/f9978a29c905f9968596bd6feca9e8d6d3435b1933f6990ac3e9ed278093e5de.webp',
 port_pijawczarz:'assets/wrogowie/c793ccdc53b397b23d440a6c377066b95500550dac162bd4ba005cfe52c7d4cc.webp',
 port_muszlowy:'assets/wrogowie/34727136c5cf2e38290721f4eee302aa641e141168e9788f7c3e801bea73f5d4.webp',
 port_dzwonnik:'assets/wrogowie/83ea1988c929d9b7fa0040799f385f0148b46dda33fda4b102963a83f7a68b8f.webp',
 cumlin:'assets/wrogowie/9e33f44f39d2803c41f45c4a27ea9ff2a44969ac92d57af7d39b1b24f5c00f32.webp',
 cumlin_fx:'assets/wrogowie/122c30656682707f906504789ba376ca60ff8afcccc944b87f1e347ea3914c4f.webp',
 collector:'assets/wrogowie/42636ceb59c122a67c5211b5dd1904b69eac2e1d261f4ab2b2da9dedbcd61dc0.webp',
 morhad:'assets/wrogowie/7a7b4526cc3295cc4e5bab45bbf6afb304fd221ade003bc92e22262cb7983120.webp',
 pani_lasu:'assets/wrogowie/b3e3b2c52a214f4db620e22e762bf6f746a8ccb8b1dbf6e81ebe7c58cb1451ac.webp',
 rachm:'assets/wrogowie/69ce8c0e145262f6398e4e7d4911d85d8d4c2ceef7b53fa0ffee7e88dd3a08fe.webp',
 wierz1:'assets/wrogowie/79432abd4d94383f334ae8b1d14ff7fb1fd5ee8b718126e39e082c89db7fa55a.webp',
 wierz2:'assets/wrogowie/4484935e60dcd97005feb2d40eb31875947ed4dd93aad414f45bc0ca3a44a34c.webp',
 mob_bat:'assets/wrogowie/e6143a77ccede00a9c7cf80d7f041e71aef281ad6b0688e093c2f8143bbb3822.webp',
 mob_dwarf:'assets/wrogowie/2b89e16003601892f9ebf183fc03ca93b163127f9bf9075225e532f2aabc65ae.webp',
 mob_warden:'assets/wrogowie/9e0fcf29f0d11bd32c1ba2d34acc2731f5a5daf24d795b0bd7cb2d267e4721ee.webp',
 mob_madman:'assets/wrogowie/9fe1d111e575cfec2579ef7f441bca4edb9aad4777d9aec98da7e3404f6c99d1.webp',
 mob_hound:'assets/wrogowie/560dd6ba26afa600892eb50108418ca00eccd0f48dbfa36a3f9ec8264e99722f.webp',
 mob_rotknight:'assets/wrogowie/92e4d73457d5cc843763d9082e235f29490340a84ceb52d155a29b7b5669aa28.webp',
 mob_militia:'assets/wrogowie/a42599487e9eb2cda92ceff9f9a25291eefa639d47f553670ad020ea518ac463.webp',
 mob_marauder:'assets/wrogowie/143098ff793c724d6880e9614df72744ad502250d8724637b1de7754f54260ce.webp',
 mob_gravedigger:'assets/wrogowie/618d8f232deb46baa876ba12efba02d5ba3dc41cae9cf1bf9afde4df12b43499.webp',
 mob_goat:'assets/wrogowie/57ad5e2833e2379daae9d628bd3d94ab372c879797e315e9d3b2ef9833d985cd.webp',
 mob_guard:'assets/wrogowie/39c5f2eee7943e52d4008b6a42bfa62954b08e2695a33cf7c229ce4a39a76197.webp',
 mob_scribe:'assets/wrogowie/d6a1b2a0a625d548b30063828bca40b022d752478a0490d7c627a0dc2b04b03b.webp',
 mob_executioner:'assets/wrogowie/05ae880a3e32700b3fe5918ccc6de094c4a38d0a4c63783edb87b0b08042f079.webp',
 mob_debtor:'assets/wrogowie/7d8f4d6187ce84728e96d927e88339b6f1366a9b89e13f437838f193ca018a3b.webp',
 mob_wraith:'assets/wrogowie/c1b4db636a45fde756dcd2fddce217879ce1833147d69bde40b9790fc4e2e63d.webp',
 mob_courtraven:'assets/wrogowie/e97e8374b6280bc58766c043fc239a07ea3c2e9bdceebdffb2d14be84f572423.webp',
 mob_paperrat:'assets/wrogowie/0fb7988012c3dc9304a96725338e65dc31bf6a762c856630dd545673217a4ddd.webp',
 mob_bookgolem:'assets/wrogowie/6bfe983420a76cabfddef26eab36c257c6a8670c369a904d873c01fc91702d87.webp',
 mob_condemned:'assets/wrogowie/cfb59c5f91e2f3bb81a873cd654b7dc86a7335e72ea5de6c6d53be381bdbc469.webp',
 mob_judge:'assets/wrogowie/27aa0e8103881a130642accf4700824d7bdc8a45162640b5a822bfeaa1365d48.webp',
 mob_arbiter:'assets/wrogowie/7b7b65577601c444377b22abf19144337e3d618e4aad1b12f4178c29587ffa81.webp',
 mob_cursed:'assets/wrogowie/15330b368162943d22988a67df5d5fc7488e656ce3eebbd0b8a13333749e3e4b.webp',
 mob_glizzard:'assets/wrogowie/a419bf8bc4905eabfc8895afdf93df547ded3cdac3b1ba1d784fcd0c2be8c5fe.webp',
 mob_glz_fx:'assets/wrogowie/e061ba7773ec56341c807ca01912c28c749422661af5b58e3f105c7ae56c0470.webp',
 golem_a:'assets/wrogowie/93822424bf9c7c65b2445a01636ce0079b1e77134cac3d04403f772c398a750c.webp',
 golem_b:'assets/wrogowie/3a810727cbce63bb8cdeb7b1a41fb0fafe2af4609471faf3d8961b1c5c151a76.webp'})){SPRITE_DATA[k]=p;if(k!=='cumlin')SPRITE_RES[k]=(SPRITE_RES[k]||1)*1.5}
