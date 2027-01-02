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
    // Volcano Raid (Infernal Caldera, Lv.55) Adds & Final Boss Direct Drops (separate from Clear Chest!)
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
    // Ghost Captain Raid Final Boss direct drops (Floor 3: Ghost Captain Mord)
    ghost_captain_mord: {
      gold: [750, 1100],
      drops: [
        { id: 'ghost_coin',            chance: 1.00, qty: [3, 3] },
        { id: 'cursed_compass',        chance: 0.12, qty: [1, 1] },
        { id: 'soul_lantern_core',     chance: 0.06, qty: [1, 1] },
        { id: 'purifying_ember',       chance: 0.08, qty: [1, 1] },
        { id: 'ghost_captain_cutlass', chance: 0.01,   qty: [1, 1] },
        { id: 'cursed_compass_charm',  chance: 0.0025, qty: [1, 1] },
      ],
    },
    // Plague Mire (毒霧遺址, Lv.54-60 — Reserved until map opens)
    wraith: {
      gold: [75, 110],
      drops: [
        { id: 'soul_remnant',       chance: 0.45,   qty: [1, 1] },
        { id: 'toxic_mist_essence', chance: 0.25,   qty: [1, 1] },
        { id: 'soul_devour_ring',   chance: 0.0009, qty: [1, 1] },
      ],
    },
    banshee: {
      gold: [85, 120],
      drops: [
        { id: 'soul_remnant',         chance: 0.45,  qty: [1, 1] },
        { id: 'banshee_wail_crystal', chance: 0.15,  qty: [1, 1] },
        { id: 'shadow_cloth',         chance: 0.05,  qty: [1, 1] },
        { id: 'banshee_staff',        chance: 0.007, qty: [1, 1] },
      ],
    },
    specter: {
      gold: [85, 120],
      drops: [
        { id: 'toxic_mist_essence',   chance: 0.40,  qty: [1, 1] },
        { id: 'shadow_cloth',         chance: 0.15,  qty: [1, 1] },
        { id: 'plague_shadow_dagger', chance: 0.012, qty: [1, 1] },
      ],
    },
    death_knight: {
      gold: [200, 280],
      drops: [
        { id: 'necrotic_black_iron', chance: 0.65,  qty: [1, 1] },
        { id: 'toxic_mist_essence',  chance: 0.50,  qty: [2, 2] },
        { id: 'death_knight_shield', chance: 0.025, qty: [1, 1] },
        { id: 'plague_undead_body',  chance: 0.015, qty: [1, 1] },
      ],
    },
    headless_swordsman: {
      gold: [750, 1050],
      drops: [
        { id: 'headless_soul_shard',  chance: 0.10,  qty: [1, 1] },
        { id: 'necrotic_black_iron',  chance: 1.00,  qty: [3, 3] },
        { id: 'headless_greatsword',  chance: 0.01,  qty: [1, 1] },
        { id: 'headless_knight_helm', chance: 0.008, qty: [1, 1] },
        { id: 'plague_ward_charm',    chance: 0.003, qty: [1, 1] },
      ],
    },
    // Grove World Boss (Lv.56 Ancient World Treant): 100% 3~5 Ancient Spirit Wood split evenly + Soul/Spirit Treant Set/Luck Charm
    ancient_world_treant: {
      gold: [650, 950],
      drops: [
        { id: 'ancient_spirit_soul', chance: 0.015,  qty: [1, 1] },
        { id: 'spirit_treant_helm',  chance: 0.005,  qty: [1, 1] },
        { id: 'spirit_treant_body',  chance: 0.0025, qty: [1, 1] },
        { id: 'spirit_treant_legs',  chance: 0.005,  qty: [1, 1] },
        { id: 'grove_luck_charm',    chance: 0.0005, qty: [1, 1] },
      ],
      partySplitDrops: [
        { id: 'ancient_spirit_wood', chance: 1.00, qty: [3, 5] },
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
      if (isGlobalUniqueT7(itemId)) {
        claimGlobalUniqueT7(itemId, receiver.key, receiver.name);
      }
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

    // World Boss Party-Split Drops (100% guaranteed pool of e.g. 3~5 materials split evenly among participating party!)
    if (Array.isArray(table.partySplitDrops) && table.partySplitDrops.length && recipients.length) {
      for (const sd of table.partySplitDrops) {
        if (Math.random() > (sd.chance ?? 1)) continue;
        const totalPool = randInt(sd.qty[0], sd.qty[1]);
        const order = recipients.slice().sort(() => Math.random() - 0.5);
        const shares = new Map();
        for (let i = 0; i < totalPool; i++) {
          const rec = order[i % order.length];
          shares.set(rec, (shares.get(rec) || 0) + 1);
        }
        const meta = typeof MATERIALS !== 'undefined' ? MATERIALS.get(sd.id) : null;
        const label = meta ? (meta.en || meta.zh || sd.id) : sd.id.toUpperCase();
        for (const [rec, qty] of shares.entries()) {
          giveItemTo(rec, sd.id, qty);
          dropped.push({ id: sd.id, qty, to: rec.name, meta });
          floater(rec.x, rec.y - 26, '+' + qty + ' ' + label, meta?.col || PAL.parch1);
        }
      }
    }

    // PERSONAL LOOT (Both Raid & Overworld): every participating player rolls EVERY material/item drop independently!
    for (const receiver of recipients) {
      let heroFloats = 0;
      const luckPct = (typeof CRAFTING !== 'undefined' && CRAFTING.gearBonus) ? (CRAFTING.gearBonus(receiver).luckDropChance || 0) : 0;
      for (const d of dropsList) {
        if (d.forestOnly && !enemy.forestGoblin) continue;
        if (d.questId && !(Array.isArray(receiver.quests) && receiver.quests.includes(d.questId))) continue;
        // T7 Unique Server Quota Gate: if remaining === 0 (already dropped & held on server), CANNOT drop again until dismantled!
        if (isGlobalUniqueT7(d.id) && !canDropGlobalUniqueT7(d.id)) continue;
        // Strict unique-item cap (e.g. lost_necklace: player can NEVER own more than 1!)
        const metaCheck = typeof MATERIALS !== 'undefined' ? MATERIALS.get(d.id) : null;
        const capOwned = d.maxOwned || (metaCheck && metaCheck.maxOwned) || 0;
        if (capOwned > 0 && ((receiver.inv[d.id] || 0) >= capOwned || (receiver.gear && receiver.gear.accessory === d.id))) continue;
        // Luck (e.g. +3% Luck Charm): multiplicative drop chance (1% -> 1.03%, NOT 4%) + independent 3% chance for +1 bonus qty!
        const effChance = Math.min(1.0, d.chance * (1 + luckPct));
        if (Math.random() > effChance) continue;
        let qty = randInt(d.qty[0], d.qty[1]);
        if (luckPct > 0 && !isGlobalUniqueT7(d.id) && !(capOwned > 0) && Math.random() < luckPct) qty += 1;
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

  // ---------- Unified T1–T7 Tier System & T7 Global Unique Guard (Whole Save Only 1!) ----------
  const TIER_DEFS = {
    T1: { tier: 1, zh: '普通', en: 'COMMON',    col: '#cbd5e1' },
    T2: { tier: 2, zh: '精良', en: 'UNCOMMON',  col: '#4ade80' },
    T3: { tier: 3, zh: '稀有', en: 'RARE',      col: '#60a5fa' },
    T4: { tier: 4, zh: '史詩', en: 'EPIC',      col: '#c084fc' },
    T5: { tier: 5, zh: '傳說', en: 'LEGENDARY', col: '#f59e0b' },
    T6: { tier: 6, zh: '神話', en: 'MYTHIC',    col: '#ef4444' },
    T7: { tier: 7, zh: '唯一', en: 'UNIQUE',    col: '#fde047', globalUnique: true },
  };
  const T7_OWNER_KEY = 'embervale_t7_unique_owners';

  function isGlobalUniqueT7(itemId) {
    if (!itemId) return false;
    if (typeof CRAFTING !== 'undefined') {
      const def = (CRAFTING.WEAPON_ITEMS && CRAFTING.WEAPON_ITEMS[itemId])
        || (CRAFTING.ARMOR_ITEMS && CRAFTING.ARMOR_ITEMS[itemId])
        || (CRAFTING.ACCESSORY_ITEMS && CRAFTING.ACCESSORY_ITEMS[itemId]);
      if (def && (def.gearTier === 'T7' || def.globalUnique)) return true;
    }
    if (typeof MATERIALS !== 'undefined' && MATERIALS.LIST && MATERIALS.LIST[itemId]) {
      const m = MATERIALS.LIST[itemId];
      if (m.gearTier === 'T7' || m.globalUnique) return true;
    }
    return false;
  }

  function stripItemFromHeroObj(obj, itemId) {
    if (!obj) return false;
    let had = false;
    if (obj.inv && (obj.inv[itemId] || 0) > 0) { delete obj.inv[itemId]; had = true; }
    if (Array.isArray(obj.crafted) && obj.crafted.includes(itemId)) {
      obj.crafted = obj.crafted.filter(id => id !== itemId);
      had = true;
    }
    if (obj.gear) {
      for (const sl of ['weapon', 'offhand', 'head', 'body', 'legs', 'accessory']) {
        if (obj.gear[sl] === itemId) {
          obj.gear[sl] = null;
          if (sl === 'weapon') obj.gear.grip = '1h';
          had = true;
        }
      }
    }
    if (obj.gearSets) {
      for (const preset of Object.values(obj.gearSets)) {
        if (!preset || !preset.gear) continue;
        for (const sl of ['weapon', 'offhand', 'head', 'body', 'legs', 'accessory']) {
          if (preset.gear[sl] === itemId) preset.gear[sl] = null;
        }
      }
    }
    return had;
  }

  // Whole-Save T7 Unique Server Quota Rule:
  // Every T7 Unique item starts with server drop quota = 1.
  // Once it drops -> quota becomes 0 (NO MORE DROPS anywhere on the server!).
  // Only when the owner dismantles it does quota return to 1 (re-enabling server drop).
  // If the owner transfers it to another player, quota stays 0 (still only 1 exists on server).
  function loadT7Quota() {
    try { return JSON.parse(localStorage.getItem(T7_OWNER_KEY) || '{}') || {}; } catch (_) { return {}; }
  }
  function saveT7Quota(map) {
    try { localStorage.setItem(T7_OWNER_KEY, JSON.stringify(map || {})); } catch (_) {}
  }
  function countItemAcrossServer(itemId) {
    let count = 0;
    const seenKeys = new Set();
    if (typeof S !== 'undefined' && S.heroes) {
      for (const [k, oh] of S.heroes) {
        seenKeys.add(k);
        const eq = oh.gear && Object.values(oh.gear).includes(itemId);
        const n = (oh.inv && oh.inv[itemId]) || 0;
        if (n > 0 || eq) count += Math.max(1, n);
      }
    }
    if (typeof loadAll === 'function') {
      try {
        for (const [k, d] of Object.entries(loadAll())) {
          if (seenKeys.has(k) || !d) continue;
          const eq = d.gear && Object.values(d.gear).includes(itemId);
          const n = (d.inv && d.inv[itemId]) || 0;
          if (n > 0 || eq) count += Math.max(1, n);
        }
      } catch (_) {}
    }
    return count;
  }
  function canDropGlobalUniqueT7(itemId) {
    if (!itemId) return false;
    const qMap = loadT7Quota();
    const rec = qMap[itemId];
    if (rec && rec.remaining <= 0) return false;
    if (countItemAcrossServer(itemId) >= 1) {
      qMap[itemId] = { remaining: 0, ownerKey: (rec && rec.ownerKey) || 'existing', updatedAt: Date.now() };
      saveT7Quota(qMap);
      return false;
    }
    return true;
  }
  function claimGlobalUniqueT7(itemId, ownerKey, ownerName) {
    if (!itemId || !ownerKey) return;
    if (typeof S !== 'undefined' && S.heroes) {
      const h = S.heroes.get(ownerKey);
      if (h && h.inv && (h.inv[itemId] || 0) > 1) h.inv[itemId] = 1;
    }
    const qMap = loadT7Quota();
    qMap[itemId] = { remaining: 0, ownerKey, ownerName: ownerName || ownerKey, claimedAt: Date.now() };
    saveT7Quota(qMap);
    if (typeof log === 'function') {
      log(`[T7 唯一] ${String(ownerName || ownerKey).toUpperCase()} 獲得全服唯一 ${itemId.toUpperCase()}（全服剩餘配額: 0）`, '#fde047');
    }
  }
  function releaseGlobalUniqueT7(itemId, byName) {
    if (!itemId || !isGlobalUniqueT7(itemId)) return;
    // Only reopen quota = 1 if nobody else on the server still holds a copy
    if (countItemAcrossServer(itemId) > 0) return;
    const qMap = loadT7Quota();
    qMap[itemId] = { remaining: 1, ownerKey: null, ownerName: null, releasedAt: Date.now() };
    saveT7Quota(qMap);
    if (typeof log === 'function') {
      log(`[T7 唯一] ${String(byName || 'PLAYER').toUpperCase()} 分解了 ${itemId.toUpperCase()} — 全服重新開放掉落（剩餘配額: 1）！`, '#fde047');
    }
  }
  function transferGlobalUniqueT7(itemId, fromHero, toHero) {
    if (!itemId || !fromHero || !toHero || !isGlobalUniqueT7(itemId)) return false;
    if (!stripItemFromHeroObj(fromHero, itemId)) return false;
    if (!toHero.inv) toHero.inv = { wood: 0, ore: 0, fish: 0, gold: 0 };
    toHero.inv[itemId] = 1;
    const qMap = loadT7Quota();
    qMap[itemId] = { remaining: 0, ownerKey: toHero.key, ownerName: toHero.name, transferredAt: Date.now() };
    saveT7Quota(qMap);
    if (typeof log === 'function') {
      log(`[T7 唯一] ${fromHero.name.toUpperCase()} 將 ${itemId.toUpperCase()} 轉讓給 ${toHero.name.toUpperCase()}（剩餘配額維持: 0）`, '#fde047');
    }
    return true;
  }

  return {
    CATEGORY_TABLES, TABLES, TIER_DEFS, getTable, dropForEnemy,
    isGlobalUniqueT7, canDropGlobalUniqueT7, claimGlobalUniqueT7, releaseGlobalUniqueT7, transferGlobalUniqueT7,
  };
})();
