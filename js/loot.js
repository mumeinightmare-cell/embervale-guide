// ===== Embervale — Enemy Unit Loot Drop System =====
'use strict';

const LOOT = (() => {
  // Category-wide drop tables (merged automatically for ALL enemies of that category!)
  const CATEGORY_TABLES = {
    skeleton: {
      gold: [4, 9],
      drops: [
        { id: 'bone',      chance: 1.00, qty: [1, 1] },
        { id: 'fine_bone', chance: 0.05, qty: [1, 1] },
        { id: 'bone_hand', chance: 0.01, qty: [1, 1] }, // 骨手 (武器)
      ],
    },
    goblin: {
      gold: [5, 10],
      drops: [
        { id: 'goblin_tooth', chance: 0.60, qty: [1, 1] }, // 所有哥布林類敵人都會掉落哥布林牙齒!
      ],
    },
  };

  // Per-enemy drop tables
  const TABLES = {
    // ---- Embervale Starter Area ----
    slime: {
      gold: [1, 3],
      drops: [
        { id: 'slime_gel', chance: 0.30, qty: [1, 3] },
      ],
    },
    goblin: {
      gold: [2, 5],
      drops: [
        // goblin_tooth is automatically inherited from CATEGORY_TABLES.goblin!
        { id: 'wood_club',    chance: 0.05, qty: [1, 1] }, // 木棍 (武器)
        { id: 'goblin_ear',   chance: 0.50, qty: [1, 1], questId: 'goblin_ear_quest' }, // 任務道具，沒接任務不會掉落
      ],
    },
    skeleton: CATEGORY_TABLES.skeleton,
    golem: {
      gold: [35, 60],
      drops: [
        { id: 'stone',      chance: 1.00, qty: [1, 1] },
        { id: 'golem_core', chance: 0.10, qty: [1, 1] },
      ],
    },

    // ---- Goblin Forest Exclusive Drops (basic drop inherits goblin_tooth 60% + starter goblin drops) ----
    goblin_peon: {
      gold: [5, 10],
      drops: [
        { id: 'wood_club',  chance: 0.05, qty: [1, 1] },
        { id: 'goblin_ear', chance: 0.50, qty: [1, 1], questId: 'goblin_ear_quest' },
      ],
    },
    goblin_archer: {
      gold: [8, 15],
      drops: [
        { id: 'lv20_bow',          chance: 0.10,  qty: [1, 1], forestOnly: true },
        { id: 'goblin_shortbow',   chance: 0.01,  qty: [1, 1], forestOnly: true },
        { id: 'goblin_archer_hat', chance: 0.005, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_wizard_fire: {
      gold: [10, 18],
      drops: [
        { id: 'goblin_staff',       chance: 0.05, qty: [1, 1], forestOnly: true },
        { id: 'goblin_wizard_robe', chance: 0.01, qty: [1, 1], forestOnly: true },
        { id: 'magic_crystal',      chance: 0.20, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_wizard_water: {
      gold: [10, 18],
      drops: [
        { id: 'goblin_staff',       chance: 0.05, qty: [1, 1], forestOnly: true },
        { id: 'goblin_wizard_robe', chance: 0.01, qty: [1, 1], forestOnly: true },
        { id: 'magic_crystal',      chance: 0.20, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_wizard_ice: {
      gold: [10, 18],
      drops: [
        { id: 'goblin_staff',       chance: 0.05, qty: [1, 1], forestOnly: true },
        { id: 'goblin_wizard_robe', chance: 0.01, qty: [1, 1], forestOnly: true },
        { id: 'magic_crystal',      chance: 0.20, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_wizard_wind: {
      gold: [10, 18],
      drops: [
        { id: 'goblin_staff',       chance: 0.05, qty: [1, 1], forestOnly: true },
        { id: 'goblin_wizard_robe', chance: 0.01, qty: [1, 1], forestOnly: true },
        { id: 'magic_crystal',      chance: 0.20, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_assassin: {
      gold: [10, 18],
      drops: [
        { id: 'goblin_cloak',   chance: 0.03, qty: [1, 1], forestOnly: true },
        { id: 'goblin_daggers', chance: 0.01, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_healer: {
      gold: [10, 18],
      drops: [
        { id: 'goblin_holy_staff', chance: 0.05, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_shield: {
      gold: [12, 20],
      drops: [
        { id: 'goblin_guard_shield', chance: 0.05, qty: [1, 1], forestOnly: true },
        { id: 'goblin_guard_armor',  chance: 0.01, qty: [1, 1], forestOnly: true },
      ],
    },
    goblin_captain: {
      gold: [35, 65],
      drops: [
        { id: 'goblin_captain_helm',       chance: 0.005, qty: [1, 1], forestOnly: true },
        { id: 'goblin_captain_body',       chance: 0.005, qty: [1, 1], forestOnly: true },
        { id: 'goblin_captain_legs',       chance: 0.005, qty: [1, 1], forestOnly: true },
        { id: 'goblin_captain_greatsword', chance: 0.001, qty: [1, 1], forestOnly: true },
      ],
    },

    // ---- Ironpeak Mine Mountain (Lv.15-30 + Lv.33 Boss) ----
    cave_bat: {
      gold: [4, 9],
      drops: [
        { id: 'ore',      chance: 0.25, qty: [1, 1] },
        { id: 'bat_wing', chance: 0.35, qty: [1, 2] }, // 煉金系統素材 (Potion System — 未開放)
      ],
    },
    ore_slime: {
      gold: [8, 15],
      drops: [
        { id: 'slime_gel', chance: 0.45, qty: [1, 3] },
        { id: 'ore',       chance: 0.65, qty: [1, 2] },
        { id: 'stone',     chance: 0.50, qty: [1, 2] },
        { id: 'iron',      chance: 0.05, qty: [1, 1] },
      ],
    },
    acid_slime: {
      gold: [9, 16],
      drops: [
        { id: 'slime_gel',  chance: 0.55, qty: [2, 3] },
        { id: 'ore',        chance: 0.50, qty: [1, 2] },
        { id: 'acid_fluid', chance: 0.20, qty: [1, 1] }, // 煉金素材
      ],
    },
    cave_spider: {
      gold: [10, 18],
      drops: [
        { id: 'spider_carapace', chance: 0.50, qty: [1, 1] }, // 裝備/盾素材
        { id: 'spider_fang',     chance: 0.05, qty: [1, 1] }, // 武器素材/煉金
        { id: 'spider_silk',     chance: 0.75, qty: [1, 1] }, // 素材
      ],
    },
    undead_miner: {
      // Inherits CATEGORY_TABLES.skeleton (bone 100%, fine_bone 5%, bone_hand 1%)!
      gold: [12, 22],
      drops: [
        { id: 'ore',           chance: 0.55, qty: [1, 2] },
        { id: 'miner_pickaxe', chance: 0.04, qty: [1, 1] },
        { id: 'miner_helm',    chance: 0.02, qty: [1, 1] },
      ],
    },
    rock_worm: {
      gold: [18, 32],
      drops: [
        { id: 'stone',       chance: 1.00, qty: [2, 4] },
        { id: 'ore',         chance: 0.80, qty: [2, 3] },
        { id: 'iron',        chance: 0.30, qty: [1, 1] },
        { id: 'mithril_ore', chance: 0.35, qty: [1, 2] },
        { id: 'worm_meat',   chance: 0.40, qty: [1, 1] }, // 煉金素材
      ],
    },
    iron_golem: {
      gold: [28, 48],
      drops: [
        { id: 'stone',       chance: 1.00, qty: [2, 4] },
        { id: 'ore',         chance: 0.90, qty: [2, 4] },
        { id: 'iron',        chance: 0.50, qty: [1, 2] },
        { id: 'golem_core',  chance: 0.18, qty: [1, 1] },
        { id: 'mithril_ore', chance: 0.25, qty: [1, 2] },
      ],
    },
    crystal_golem: {
      gold: [30, 52],
      drops: [
        { id: 'magic_crystal', chance: 0.45, qty: [1, 2] },
        { id: 'crystal_core',  chance: 0.12, qty: [1, 1] },
        { id: 'mithril_ore',   chance: 0.20, qty: [1, 1] },
        { id: 'iron',          chance: 0.10, qty: [1, 1] },
      ],
    },
    ore_scorpion: {
      gold: [95, 160],
      drops: [
        { id: 'mithril_ore',    chance: 1.00, qty: [2, 5] },
        { id: 'iron',           chance: 1.00, qty: [2, 2] },
        { id: 'scorpion_shell', chance: 0.50, qty: [1, 2] },
        { id: 'crystal_core',   chance: 0.25, qty: [1, 1] },
        { id: 'golem_core',     chance: 0.25, qty: [1, 1] },
      ],
    },
    // Mine Cavern 3-Boss Raid Direct Drops (guaranteed 2-4 Iron Ingots per boss + raidExtraDrops below!)
    mine_boss_1: {
      gold: [120, 200],
      drops: [
        { id: 'iron', chance: 1.00, qty: [2, 4] },
      ],
    },
    mine_boss_2: {
      gold: [140, 220],
      drops: [
        { id: 'iron', chance: 1.00, qty: [2, 4] },
      ],
    },
    mine_boss_3: {
      gold: [160, 260],
      drops: [
        { id: 'iron', chance: 1.00, qty: [2, 4] },
      ],
    },
    // Northern Tall-Grass Treant Forest (古樹高草林, Lv.36-47)
    treant: {
      gold: [36, 62],
      drops: [
        { id: 'treant_sap',    chance: 0.45, qty: [1, 2] },
        { id: 'wood',          chance: 1.00, qty: [2, 4] },
        { id: 'magic_crystal', chance: 0.18, qty: [1, 1] },
      ],
    },
    flower_sprite: {
      gold: [40, 68],
      drops: [
        { id: 'flower_nectar',  chance: 0.45, qty: [1, 2] },
        { id: 'healing_potion', chance: 0.25, qty: [1, 1] },
        { id: 'magic_crystal',  chance: 0.28, qty: [1, 1] },
      ],
    },
    treant_elder: {
      gold: [155, 260],
      drops: [
        { id: 'treant_sap',          chance: 0.60, qty: [1, 3] },
        { id: 'flower_nectar',       chance: 0.60, qty: [1, 3] },
        { id: 'treant_elder_branch', chance: 0.05, qty: [1, 1] },
        { id: 'wood',                chance: 1.00, qty: [4, 8] },
        { id: 'magic_crystal',       chance: 0.50, qty: [1, 2] },
      ],
    },
    // Corrupted Forest Raid Mobs & Final Boss Direct Drops (separate from Clear Chest!)
    // Note: Treants (3 total) & Flower Sprites (pack total) drop their guaranteed pack mats on pack clear in raidExtraDrops below!
    corrupted_treant: {
      gold: [45, 75],
      drops: [],
    },
    corrupted_flower_sprite: {
      gold: [45, 75],
      drops: [],
    },
    goblin_warlord: {
      gold: [60, 110],
      drops: [
        { id: 'enemy_leather',             chance: 1.00, qty: [1, 1] }, // Guaranteed Raid Mats (outside Chest!)
        { id: 'enemy_bone',                chance: 1.00, qty: [1, 1] },
        { id: 'enemy_tooth',               chance: 1.00, qty: [1, 1] },
        { id: 'goblin_captain_greatsword', chance: 0.05, qty: [1, 1] },
        { id: 'goblin_blade',              chance: 0.05, qty: [1, 1] },
        { id: 'warlord_crest',             chance: 0.05, qty: [1, 1] },
      ],
    },
    withered_heart_treant: {
      gold: [120, 200],
      drops: [
        { id: 'corrupted_wood',         chance: 1.00, qty: [1, 1] }, // Guaranteed >=1 Wood + >=1 Flower + >=1 Branch + >=1 Thorn (outside Chest!)
        { id: 'corrupted_flower_petal', chance: 1.00, qty: [1, 1] },
        { id: 'corrupted_branch',       chance: 1.00, qty: [1, 1] },
        { id: 'corrupted_thorn',        chance: 1.00, qty: [1, 1] },
        { id: 'corrupted_heart',        chance: 0.03, qty: [1, 1] },
        { id: 'treant_king_dewdrop',    chance: 0.02, qty: [1, 1] },
      ],
    },
    // Obsidian Volcanic Rift (黑曜火山裂谷, Lv.48-54)
    fire_lizard: {
      gold: [50, 82],
      drops: [
        { id: 'magma_scale',        chance: 0.55, qty: [1, 2] },
        { id: 'fire_lizard_tongue', chance: 0.40, qty: [1, 1] },
      ],
    },
    fire_elemental: {
      gold: [58, 92],
      drops: [
        { id: 'flame_core',    chance: 0.45, qty: [1, 1] },
        { id: 'magic_crystal', chance: 0.30, qty: [1, 2] },
      ],
    },
    lava_hound: {
      gold: [54, 88],
      drops: [
        { id: 'lava_fang',   chance: 0.50, qty: [1, 2] },
        { id: 'magma_scale', chance: 0.35, qty: [1, 1] },
      ],
    },
    lava_pup: {
      gold: [8, 15],
      drops: [
        { id: 'lava_fang', chance: 0.15, qty: [1, 1] },
      ],
    },
    flame_steed: {
      gold: [140, 220],
      drops: [
        { id: 'flame_horseshoe', chance: 0.65, qty: [1, 1] },
        { id: 'flame_core',      chance: 0.65, qty: [1, 2] },
        { id: 'magma_scale',     chance: 0.80, qty: [2, 3] },
      ],
    },
    lava_eel: {
      gold: [350, 520],
      drops: [
        { id: 'lava_eel_heart', chance: 0.30, qty: [1, 1] },
        { id: 'lava_eel_scale', chance: 1.00, qty: [2, 4] },
        { id: 'lava_eel_liver', chance: 0.55, qty: [1, 2] },
        { id: 'lava_eel_gill',  chance: 0.55, qty: [1, 2] },
        { id: 'magma_scale',    chance: 1.00, qty: [3, 6] },
      ],
    },
    // Volcano Raid (Infernal Caldera, Lv.55) Final Boss Direct Drops (separate from Clear Chest!)
    infernal_bat: {
      gold: [35, 65],
      drops: [
        { id: 'infernal_bat_wing', chance: 0.45, qty: [1, 1] },
      ],
    },
    infernal_seraph: {
      gold: [450, 700],
      drops: [
        { id: 'infernal_ash',    chance: 1.00,  qty: [2, 2] }, // Guaranteed x2 per player
        { id: 'seraph_feather',  chance: 0.10,  qty: [1, 1] }, // 10%
        { id: 'purifying_ember', chance: 0.05,  qty: [1, 1] }, // 5%
        { id: 'infernal_bow',    chance: 0.025, qty: [1, 1] }, // 2.5% Boss-only (NOT in loot chest!)
        { id: 'lost_necklace',   chance: 0.005, qty: [1, 1], maxOwned: 1 }, // 0.5%, strict max 1 per player!
      ],
    },
    // Abyssal Sea (Lv.52-58) — currently Gold + XP only (item drops paused until Sea gear/weapons are finalized!)
    tidehunter: {
      gold: [55, 90],
      drops: [
        { id: 'fish',             chance: 1.00, qty: [1, 1] },
        { id: 'sea_ore_raw',      chance: 0.25, qty: [1, 1] },
        { id: 'abyssal_scale',    chance: 0.35, qty: [1, 2] },
        { id: 'murloc_chainmail', chance: 0.15, qty: [1, 1] },
        { id: 'tattered_trident', chance: 0.01, qty: [1, 1] },
      ],
    },
    sahuagin_guard: {
      gold: [65, 105],
      drops: [
        { id: 'fish',               chance: 1.00, qty: [1, 1] },
        { id: 'sea_ore_raw',        chance: 0.25, qty: [1, 1] },
        { id: 'abyssal_scale',      chance: 0.35, qty: [1, 2] },
        { id: 'murloc_heavy_armor', chance: 0.10, qty: [1, 1] },
        { id: 'murloc_shield',      chance: 0.03, qty: [1, 1] },
      ],
    },
    murloc_berserker: {
      gold: [68, 110],
      drops: [
        { id: 'fish',                chance: 1.00, qty: [1, 1] },
        { id: 'sea_ore_raw',         chance: 0.25, qty: [1, 1] },
        { id: 'abyssal_scale',       chance: 0.35, qty: [1, 2] },
        { id: 'murloc_chainmail',    chance: 0.05, qty: [1, 1] },
        { id: 'tattered_greatsword', chance: 0.02, qty: [1, 1] },
      ],
    },
    murloc_slinger: {
      gold: [60, 95],
      drops: [
        { id: 'fish',          chance: 1.00,   qty: [1, 1] },
        { id: 'sea_ore_raw',   chance: 0.25,   qty: [1, 1] },
        { id: 'abyssal_scale', chance: 0.35,   qty: [1, 2] },
        { id: 'shell_dagger',  chance: 0.03,   qty: [1, 1] },
        { id: 'rune_dagger',   chance: 0.0015, qty: [1, 1] },
      ],
    },
    murloc_archer: {
      gold: [65, 100],
      drops: [
        { id: 'fish',          chance: 1.00, qty: [1, 1] },
        { id: 'sea_ore_raw',   chance: 0.25, qty: [1, 1] },
        { id: 'abyssal_scale', chance: 0.35, qty: [1, 2] },
        { id: 'murloc_bow',    chance: 0.10, qty: [1, 1] },
      ],
    },
    murloc_priest: {
      gold: [72, 115],
      drops: [
        { id: 'fish',              chance: 1.00,  qty: [1, 1] },
        { id: 'abyssal_scale',     chance: 0.35,  qty: [1, 2] },
        { id: 'priest_cloak',      chance: 0.05,  qty: [1, 1] },
        { id: 'murloc_holy_staff', chance: 0.015, qty: [1, 1] },
      ],
    },
    deep_summoner: {
      gold: [78, 120],
      drops: [
        { id: 'fish',                chance: 1.00,  qty: [1, 1] },
        { id: 'abyssal_scale',       chance: 0.35,  qty: [1, 2] },
        { id: 'tidal_pearl',         chance: 0.07,  qty: [1, 1] },
        { id: 'abyssal_faith_staff', chance: 0.015, qty: [1, 1] },
        { id: 'abyssal_robe',        chance: 0.03,  qty: [1, 1] },
      ],
    },
    sahuagin_baron: {
      gold: [220, 360],
      drops: [
        { id: 'fish',             chance: 1.00,   qty: [1, 1] },
        { id: 'abyssal_scale',    chance: 1.00,   qty: [2, 3] },
        { id: 'tidal_pearl',      chance: 0.40,   qty: [1, 1] },
        { id: 'sea_demon_core',   chance: 0.25,   qty: [1, 1] },
        { id: 'sea_king_trident', chance: 0.005,  qty: [1, 1] },
        { id: 'sea_lord_body',    chance: 0.0075, qty: [1, 1] },
        { id: 'sea_lord_helm',    chance: 0.01,   qty: [1, 1] },
      ],
    },
    kraken: {
      gold: [650, 980],
      drops: [
        { id: 'fish',               chance: 1.00, qty: [1, 1] },
        { id: 'tidal_pearl',        chance: 1.00, qty: [2, 3] },
        { id: 'sea_demon_core',     chance: 1.00, qty: [1, 2] },
        { id: 'kraken_heart_charm', chance: 0.35, qty: [1, 1] },
        { id: 'kraken_tentacle',    chance: 0.03, qty: [1, 1] },
      ],
    },
  };

  function randInt(min, max) {
    if (max <= min) return min;
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function getTable(enemy) {
    const key = enemy.bossId || enemy.enemyId || enemy.id || enemy.type;
    const kStr = String(key || '');
    const catKey = enemy.category || (kStr.startsWith('goblin') ? 'goblin' : kStr.startsWith('skel') ? 'skeleton' : enemy.type);
    const catTbl = CATEGORY_TABLES[catKey] || null;
    const unitTbl = TABLES[key] || TABLES[enemy.type] || null;
    if (!catTbl && !unitTbl) return null;
    if (!catTbl) return unitTbl;
    if (!unitTbl || unitTbl === catTbl) return catTbl;
    // Merge category-wide drops + unit-specific drops cleanly (dedupe by item id)
    const seen = new Set(unitTbl.drops.map(d => d.id));
    const mergedDrops = [...unitTbl.drops, ...catTbl.drops.filter(d => !seen.has(d.id))];
    return { gold: unitTbl.gold || catTbl.gold, drops: mergedDrops };
  }

  function dropForEnemy(enemy, killer, party) {
    if (!enemy || enemy.isPillar) return null;
    // Final Bosses only run dropForEnemy if they have an explicit direct boss drop table (e.g. goblin_warlord, withered_heart_treant)!
    if (enemy.isFinalBoss && !(enemy.bossId && TABLES[enemy.bossId])) return null;
    const table = getTable(enemy);
    const isRaidInst = !!enemy.inst;
    let recipients;
    if (isRaidInst && typeof activeHeroes === 'function') {
      // Personal Loot for ALL heroes inside this Raid instance (no distance cutoff, no fighting over materials!)
      recipients = activeHeroes().filter(o => o && o.inst === enemy.inst);
      if (!recipients.length) recipients = (party && party.length) ? party : (killer ? [killer] : []);
    } else {
      recipients = (party && party.length) ? party : (killer ? [killer] : []);
    }
    if (!table || !recipients.length) return null;

    const goldTotal = randInt(table.gold[0], table.gold[1]);
    // Gold is always split evenly across all participating party members (both Raid & Overworld)!
    const goldEach = goldTotal > 0 ? Math.max(1, Math.round(goldTotal / recipients.length)) : 0;
    if (goldEach > 0) recipients.forEach(h => { h.inv.gold = (h.inv.gold || 0) + goldEach; });

    const dropped = [];
    // Helper to award qty of item d.id directly to a single receiver's hero.inv (weapons, armors, accessories & materials!)
    const giveItemTo = (receiver, itemId, qty) => {
      if (itemId === 'extra_raid_1' || itemId === 'extra_raid_2') {
        const mult = itemId === 'extra_raid_2' ? 2 : 1;
        receiver.extraRaids = (receiver.extraRaids || 0) + qty * mult;
        return;
      }
      const isAccDrop = typeof CRAFTING !== 'undefined' && CRAFTING.ACCESSORY_ITEMS && !!CRAFTING.ACCESSORY_ITEMS[itemId];
      receiver.inv[itemId] = (receiver.inv[itemId] || 0) + qty;
      if (isAccDrop) {
        if (!receiver.gear) receiver.gear = { weapon: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
        if (!receiver.gear.accessory) receiver.gear.accessory = itemId;
      }
      if (typeof CRAFTING !== 'undefined' && CRAFTING.processAutoGear && (CRAFTING.WEAPON_ITEMS[itemId] || CRAFTING.ARMOR_ITEMS[itemId])) {
        CRAFTING.processAutoGear(receiver);
      }
    };

    // Raid Enemy Material Drops: EVERY Raid guarantees >=1 of each signature Raid Material (outside Clear Chests!)
    const instId = enemy.inst && enemy.inst.d ? enemy.inst.d.id : null;
    const isRaidMob = !!(instId && !enemy.isPillar && !enemy.isTreantRoot && !enemy.mineCrystalNode);
    const raidExtraDrops = [];
    if (isRaidMob) {
      if (instId === 'goblin_town' && !enemy.isFinalBoss &&
          (String(enemy.enemyId || enemy.id || enemy.type || '').toLowerCase().includes('goblin') || enemy.category === 'goblin')) {
        raidExtraDrops.push({ id: ['enemy_leather', 'enemy_bone', 'enemy_tooth'][Math.floor(Math.random() * 3)], chance: 1.0, qty: [1, 1] });
      } else if (instId === 'swamp_ruins') {
        if (enemy.bossKind === 'slime_king') {
          raidExtraDrops.push({ id: 'slime_gel', chance: 1.0, qty: [2, 3] }); // Slime King: NO fine_bone!
        } else if (enemy.bossKind === 'skeleton_king') {
          raidExtraDrops.push({ id: 'bone', chance: 1.0, qty: [2, 3] }, { id: 'fine_bone', chance: 1.0, qty: [1, 2] });
        } else {
          raidExtraDrops.push({ id: ['slime_gel', 'bone', 'fine_bone'][Math.floor(Math.random() * 3)], chance: 0.55, qty: [1, 2] });
        }
      } else if (instId === 'mine_cavern') {
        if (enemy.bossId === 'mine_boss_1') {
          raidExtraDrops.push({ id: 'mithril_ore', chance: 1.0, qty: [3, 4] }, { id: 'crystal_core', chance: 1.0, qty: [1, 1] });
        } else if (enemy.bossId === 'mine_boss_2') {
          raidExtraDrops.push({ id: 'mithril_ore', chance: 1.0, qty: [3, 4] }, { id: 'scorpion_shell', chance: 1.0, qty: [1, 1] });
        } else if (enemy.bossId === 'mine_boss_3') {
          raidExtraDrops.push({ id: 'mithril_ore', chance: 1.0, qty: [3, 4] }, { id: 'golem_core', chance: 1.0, qty: [1, 1] });
        } else {
          raidExtraDrops.push({ id: 'mithril_ore', chance: 1.0, qty: [1, 1] });
          raidExtraDrops.push({ id: ['mithril_ore', 'crystal_core', 'scorpion_shell'][Math.floor(Math.random() * 3)], chance: 0.55, qty: [1, 2] });
        }
      } else if (instId === 'treant_sanctum') {
        // 3 Corrupted Treants COMBINED: 100% 1-2 Corrupted Wood + 50% 1 Corrupted Branch (triggered when last Treant falls)
        if (enemy.enemyId === 'corrupted_treant' && enemy.inst && !enemy.inst._treantPackLooted) {
          const otherTreantsAlive = (enemy.inst.enemies || []).some(o => o !== enemy && !o.dead && o.enemyId === 'corrupted_treant');
          if (!otherTreantsAlive) {
            enemy.inst._treantPackLooted = true;
            raidExtraDrops.push({ id: 'corrupted_wood', chance: 1.0, qty: [1, 2] });
            raidExtraDrops.push({ id: 'corrupted_branch', chance: 0.50, qty: [1, 1] });
          }
        }
        // All Corrupted Flower Sprites COMBINED: 100% 1-2 Corrupted Flower + 50% 1 Corrupted Thorn (triggered when last Sprite falls)
        if (enemy.enemyId === 'corrupted_flower_sprite' && enemy.inst && !enemy.inst._flowerPackLooted) {
          const otherSpritesAlive = (enemy.inst.enemies || []).some(o => o !== enemy && !o.dead && o.enemyId === 'corrupted_flower_sprite');
          if (!otherSpritesAlive) {
            enemy.inst._flowerPackLooted = true;
            raidExtraDrops.push({ id: 'corrupted_flower_petal', chance: 1.0, qty: [1, 2] });
            raidExtraDrops.push({ id: 'corrupted_thorn', chance: 0.50, qty: [1, 1] });
          }
        }
        raidExtraDrops.push({ id: ['treant_sap', 'flower_nectar', 'magic_crystal'][Math.floor(Math.random() * 3)], chance: (enemy.isFinalBoss || enemy.treantElite) ? 1.0 : 0.65, qty: enemy.isFinalBoss ? [2, 4] : [1, 2] });
      }
    }
    const dropsList = raidExtraDrops.length ? [...table.drops, ...raidExtraDrops] : table.drops;

    // PERSONAL LOOT (Both Raid & Overworld): every participating player rolls EVERY material/item drop independently!
    for (const receiver of recipients) {
      let heroFloats = 0;
      for (const d of dropsList) {
        if (d.forestOnly && !enemy.forestGoblin) continue;
        if (d.questId && !(Array.isArray(receiver.quests) && receiver.quests.includes(d.questId))) continue;
        // Strict unique-item cap (e.g. lost_necklace: player can NEVER own more than 1!)
        const metaCheck = typeof MATERIALS !== 'undefined' ? MATERIALS.get(d.id) : null;
        const capOwned = d.maxOwned || (metaCheck && metaCheck.maxOwned) || 0;
        if (capOwned > 0 && ((receiver.inv[d.id] || 0) >= capOwned || (receiver.gear && receiver.gear.accessory === d.id))) continue;
        if (Math.random() > d.chance) continue;
        const qty = randInt(d.qty[0], d.qty[1]);
        const meta = typeof MATERIALS !== 'undefined' ? MATERIALS.get(d.id) : null;
        const label = meta ? (meta.en || meta.zh || d.id) : d.id.toUpperCase();
        giveItemTo(receiver, d.id, qty);
        dropped.push({ id: d.id, qty, to: receiver.name, meta });
        if (heroFloats < 3) {
          floater(receiver.x, receiver.y - 22 - (heroFloats % 2) * 8, '+' + qty + ' ' + label, meta?.col || PAL.parch2);
          heroFloats++;
        }
      }
    }
    return { goldTotal, goldEach, dropped };
  }

  return { CATEGORY_TABLES, TABLES, getTable, dropForEnemy };
})();
