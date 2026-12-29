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
      ],
    },
    ore_scorpion: {
      gold: [95, 160],
      drops: [
        { id: 'mithril_ore',    chance: 1.00, qty: [2, 5] },
        { id: 'scorpion_shell', chance: 0.50, qty: [1, 2] },
        { id: 'crystal_core',   chance: 0.25, qty: [1, 1] },
        { id: 'golem_core',     chance: 0.25, qty: [1, 1] },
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
    corrupted_treant: {
      gold: [45, 75],
      drops: [
        { id: 'corrupted_wood',   chance: 0.50, qty: [1, 2] },
        { id: 'corrupted_branch', chance: 0.35, qty: [1, 1] },
      ],
    },
    corrupted_flower_sprite: {
      gold: [45, 75],
      drops: [
        { id: 'corrupted_flower_petal', chance: 0.50, qty: [1, 2] },
        { id: 'corrupted_thorn',        chance: 0.35, qty: [1, 1] },
      ],
    },
    goblin_warlord: {
      gold: [60, 110],
      drops: [
        { id: 'goblin_captain_greatsword', chance: 0.05, qty: [1, 1] },
        { id: 'goblin_blade',              chance: 0.05, qty: [1, 1] },
        { id: 'warlord_crest',             chance: 0.05, qty: [1, 1] },
      ],
    },
    withered_heart_treant: {
      gold: [120, 200],
      drops: [
        { id: 'corrupted_heart',     chance: 0.03, qty: [1, 1] },
        { id: 'treant_king_dewdrop', chance: 0.02, qty: [1, 1] },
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
    const recipients = (party && party.length) ? party : (killer ? [killer] : []);
    if (!table || !recipients.length) return null;

    const goldTotal = randInt(table.gold[0], table.gold[1]);
    const goldEach = goldTotal > 0 ? Math.max(1, Math.round(goldTotal / recipients.length)) : 0;
    if (goldEach > 0) recipients.forEach(h => { h.inv.gold = (h.inv.gold || 0) + goldEach; });

    const dropped = [];
    let floatIdx = 0;
    // Detect if killer is in a formal Party (for round-robin & even-split loot sharing)
    const grp = (killer && killer.group && killer.group.members && killer.group.members.length >= 2) ? killer.group : null;
    if (grp) {
      if (!(grp.lootReceived instanceof Set)) grp.lootReceived = new Set();
      if (typeof grp.lootCursor !== 'number') grp.lootCursor = 0;
    }

    // Helper: pick next party member in join order who hasn't received loot yet this round;
    // once ALL eligible members have received loot, reset the round and continue seamlessly!
    const pickNextRecipient = pool => {
      if (!grp || pool.length <= 1) return pool[0];
      let unserved = pool.filter(h => !grp.lootReceived.has(h.key));
      if (!unserved.length) {
        // Everyone in the party has received loot this round -> reset and continue count!
        grp.lootReceived.clear();
        unserved = pool.slice();
      }
      // Prefer starting from the member at/after lootCursor (or killer first if fresh round)
      const n = pool.length;
      let chosen = unserved[0];
      for (let off = 0; off < n; off++) {
        const cand = pool[(grp.lootCursor + off) % n];
        if (!grp.lootReceived.has(cand.key)) {
          chosen = cand;
          grp.lootCursor = (grp.lootCursor + off + 1) % n;
          break;
        }
      }
      grp.lootReceived.add(chosen.key);
      return chosen;
    };

    // Raid Enemy Material Drops: ALL dungeon enemies (not just Clear Chests!) drop matching Raid Materials!
    const instId = enemy.inst && enemy.inst.d ? enemy.inst.d.id : null;
    const isRaidMob = !!(instId && !enemy.isPillar && !enemy.isTreantRoot && !enemy.mineCrystalNode);
    const raidExtraDrops = [];
    if (isRaidMob) {
      if (instId === 'goblin_town' && !enemy.isFinalBoss &&
          (String(enemy.enemyId || enemy.id || enemy.type || '').toLowerCase().includes('goblin') || enemy.category === 'goblin')) {
        // Goblin Town: every Goblin guarantees >=1 Reinforced Leather / Elite Goblin Bone / Elite Goblin Fang
        raidExtraDrops.push({ id: ['enemy_leather', 'enemy_bone', 'enemy_tooth'][Math.floor(Math.random() * 3)], chance: 1.0, qty: [1, 1] });
      } else if (instId === 'swamp_ruins') {
        raidExtraDrops.push({ id: ['slime_gel', 'bone', 'fine_bone'][Math.floor(Math.random() * 3)], chance: enemy.isFinalBoss ? 1.0 : 0.45, qty: enemy.isFinalBoss ? [2, 3] : [1, 2] });
      } else if (instId === 'mine_cavern') {
        raidExtraDrops.push({ id: ['mithril_ore', 'crystal_core', 'scorpion_shell'][Math.floor(Math.random() * 3)], chance: enemy.isFinalBoss ? 1.0 : 0.55, qty: enemy.isFinalBoss ? [2, 3] : [1, 2] });
      } else if (instId === 'treant_sanctum') {
        raidExtraDrops.push({ id: ['treant_sap', 'flower_nectar', 'magic_crystal'][Math.floor(Math.random() * 3)], chance: (enemy.isFinalBoss || enemy.treantElite) ? 1.0 : 0.65, qty: enemy.isFinalBoss ? [2, 4] : [1, 2] });
      }
    }
    const dropsList = raidExtraDrops.length ? [...table.drops, ...raidExtraDrops] : table.drops;

    for (const d of dropsList) {
      if (d.forestOnly && !enemy.forestGoblin) continue; // Goblin Forest map exclusive!
      if (Math.random() > d.chance) continue;
      // Quest-only item: ONLY drops if at least one recipient has accepted the matching quest!
      let pool = recipients;
      if (d.questId) {
        pool = recipients.filter(h => Array.isArray(h.quests) && h.quests.includes(d.questId));
        if (!pool.length) continue;
      }
      const qty = randInt(d.qty[0], d.qty[1]);
      const meta = typeof MATERIALS !== 'undefined' ? MATERIALS.get(d.id) : null;
      const label = meta ? (meta.en || meta.zh || d.id) : d.id.toUpperCase();

      // Distribute each unit 1-by-1 so e.g. 2 slime_gel in a 2-player party -> 1 each,
      // and in a 6-player party if #1 already received loot -> auto-routes to #2..#6 continuously!
      const isArmorDrop = typeof CRAFTING !== 'undefined' && CRAFTING.ARMOR_ITEMS && !!CRAFTING.ARMOR_ITEMS[d.id];
      const isAccDrop   = typeof CRAFTING !== 'undefined' && CRAFTING.ACCESSORY_ITEMS && !!CRAFTING.ACCESSORY_ITEMS[d.id];
      const perHero = new Map();
      for (let u = 0; u < qty; u++) {
        const receiver = grp ? pickNextRecipient(pool) : pool[Math.floor(Math.random() * pool.length)];
        if (isArmorDrop || isAccDrop) {
          if (!Array.isArray(receiver.crafted)) receiver.crafted = [];
          if (!receiver.crafted.includes(d.id)) receiver.crafted.push(d.id);
          if (isAccDrop) {
            if (!receiver.gear) receiver.gear = { weapon: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
            if (!receiver.gear.accessory) receiver.gear.accessory = d.id;
          }
        } else {
          receiver.inv[d.id] = (receiver.inv[d.id] || 0) + 1;
        }
        perHero.set(receiver, (perHero.get(receiver) || 0) + 1);
      }

      for (const [receiver, got] of perHero.entries()) {
        dropped.push({ id: d.id, qty: got, to: receiver.name, meta });
        if (floatIdx < 4) {
          floater(receiver.x, receiver.y - 22 - (floatIdx % 2) * 8, '+' + got + ' ' + label, meta?.col || PAL.parch2);
          floatIdx++;
        }
        if (typeof CRAFTING !== 'undefined' && CRAFTING.processAutoGear && (CRAFTING.WEAPON_ITEMS[d.id] || CRAFTING.ARMOR_ITEMS[d.id])) {
          CRAFTING.processAutoGear(receiver);
        }
      }
    }
    return { goldTotal, goldEach, dropped };
  }

  return { CATEGORY_TABLES, TABLES, getTable, dropForEnemy };
})();
