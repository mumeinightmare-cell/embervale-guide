// ===== Embervale — Boss Reward Chests & Random Loot Tables =====
// Dedicated file so each Dungeon / Field / Event Boss can define its own weighted random drops.
'use strict';

const CHEST = (() => {
  // Loot tables keyed by bossId — easy to add new bosses later!
  const LOOT_TABLES = {
    goblin_warlord: {
      name: 'GOBLIN WARLORD CHEST',
      gold: [80, 180],
      xpBonusPct: 0.25, // +25% of current level xpNeed
      // Guaranteed random rolls from the weighted pool
      rolls: 2,
      pool: [
        { id: 'enemy_tooth',   name: 'ELITE GOBLIN FANG',  qty: [2, 5], weight: 28, rarity: 'COMMON',   col: '#edd2ba' },
        { id: 'enemy_bone',    name: 'ELITE GOBLIN BONE',  qty: [2, 5], weight: 28, rarity: 'COMMON',   col: '#ded0bc' },
        { id: 'enemy_leather', name: 'REINFORCED LEATHER', qty: [2, 4], weight: 24, rarity: 'COMMON',   col: '#cc8460' },
        { id: 'iron',          name: 'IRON INGOT',         qty: [2, 4], weight: 18, rarity: 'UNCOMMON', col: '#b3c2d9' },
        { id: 'goblin_blade',  name: 'WARLORD FANG',       qty: [1, 1], weight: 10, rarity: 'RARE',     col: '#52c2eb' },
        { id: 'warlord_crest', name: 'WARLORD CREST',      qty: [1, 1], weight: 7,  rarity: 'EPIC',     col: '#c97ee8' },
      ],
      extraDrops: [
        { id: 'extra_raid_1', name: 'EXTRA RAID ×1', qty: [1, 1], chance: 0.03, rarity: 'TICKET', col: '#ffe066', isRaidTicket: 1 },
        { id: 'extra_raid_2', name: 'EXTRA RAID ×2', qty: [1, 1], chance: 0.01, rarity: 'TICKET', col: '#ff9d47', isRaidTicket: 2 },
      ],
    },
    swamp_ruins_kings: {
      name: 'SWAMP RUINS DUAL-BOSS CHEST',
      gold: [60, 140],
      xpBonusPct: 0.25,
      rolls: 2,
      pool: [
        { id: 'slime_gel',      name: 'SLIME GEL',      qty: [4, 8], weight: 28, rarity: 'COMMON',   col: '#9fc28a' },
        { id: 'bone',           name: 'BONE',           qty: [4, 8], weight: 28, rarity: 'COMMON',   col: '#ded0bc' },
        { id: 'healing_potion', name: 'HEALING POTION', qty: [2, 4], weight: 22, rarity: 'UNCOMMON', col: '#66f0a8' },
        { id: 'fine_bone',          name: 'FINE BONE',          qty: [1, 3], weight: 14, rarity: 'RARE',      col: '#fcf6eb' },
        { id: 'bone_hand',          name: 'BONE HAND',          qty: [1, 1], weight: 5,  rarity: 'EPIC',      col: '#52c2eb' },
      ],
      // Independent rare boss drops (rolled once per chest, NOT in the 2-roll pool)
      extraDrops: [
        { id: 'slime_king_helm',     name: 'SLIME KING HELM',     qty: [1, 1], chance: 0.04, rarity: 'LEGENDARY', col: '#52cce0' },
        { id: 'skeleton_king_helm',  name: 'SKELETON KING HELM',  qty: [1, 1], chance: 0.04, rarity: 'LEGENDARY', col: '#ffe175' },
        { id: 'slime_king_necklace', name: 'SLIME KING NECKLACE', qty: [1, 1], chance: 0.01, rarity: 'ACCESSORY', col: '#52cce0' },
        { id: 'skeleton_king_staff', name: 'SKELETON KING STAFF', qty: [1, 1], chance: 0.01, rarity: 'LEGENDARY', col: '#52f0ff' },
        { id: 'extra_raid_1',        name: 'EXTRA RAID ×1',       qty: [1, 1], chance: 0.03, rarity: 'TICKET',    col: '#ffe066', isRaidTicket: 1 },
        { id: 'extra_raid_2',        name: 'EXTRA RAID ×2',       qty: [1, 1], chance: 0.01, rarity: 'TICKET',    col: '#ff9d47', isRaidTicket: 2 },
      ],
    },
    mine_cavern: {
      name: 'IRONPEAK CAVERN 3-BOSS CHEST',
      gold: [140, 280],
      xpBonusPct: 0.30,
      rolls: 2,
      pool: [
        { id: 'mithril_ore',    name: 'MITHRIL ORE',    qty: [3, 6], weight: 30, rarity: 'UNCOMMON', col: '#b8e4ff' },
        { id: 'golem_core',     name: 'GOLEM CORE',     qty: [1, 2], weight: 22, rarity: 'RARE',     col: '#f6c15b' },
        { id: 'crystal_core',   name: 'CRYSTAL CORE',   qty: [1, 2], weight: 20, rarity: 'RARE',     col: '#6eeaff' },
        { id: 'scorpion_shell', name: 'SCORPION SHELL', qty: [1, 2], weight: 18, rarity: 'EPIC',     col: '#aab6c6' },
        { id: 'healing_potion', name: 'HEALING POTION', qty: [3, 5], weight: 10, rarity: 'UNCOMMON', col: '#66f0a8' },
      ],
      // Independent rare 3-Boss exclusive drops (rolled once per chest)
      extraDrops: [
        { id: 'dreadbore_axe',            name: 'DREADBORE AXE',            qty: [1, 1], chance: 0.03, rarity: 'EPIC',      col: '#ff8a3d' },
        { id: 'obsidian_scorpion_helm',   name: 'OBSIDIAN SCORPION HELM',   qty: [1, 1], chance: 0.04, rarity: 'LEGENDARY', col: '#f6c15b' },
        { id: 'obsidian_venom_charm',     name: 'OBSIDIAN VENOM CHARM',     qty: [1, 1], chance: 0.01, rarity: 'ACCESSORY', col: '#f59e0b' },
        { id: 'amethyst_conductor_staff', name: 'AMETHYST CONDUCTOR STAFF', qty: [1, 1], chance: 0.01, rarity: 'LEGENDARY', col: '#c084fc' },
        { id: 'thunder_core_necklace',    name: 'THUNDER CORE NECKLACE',    qty: [1, 1], chance: 0.01, rarity: 'ACCESSORY', col: '#6eeaff' },
        { id: 'purifying_stone',          name: 'PURIFYING STONE',          qty: [1, 1], chance: 0.01, rarity: 'LEGENDARY', col: '#88f3ff' },
        { id: 'extra_raid_1',             name: 'EXTRA RAID ×1',            qty: [1, 1], chance: 0.03, rarity: 'TICKET',    col: '#ffe066', isRaidTicket: 1 },
        { id: 'extra_raid_2',             name: 'EXTRA RAID ×2',            qty: [1, 1], chance: 0.01, rarity: 'TICKET',    col: '#ff9d47', isRaidTicket: 2 },
      ],
    },
    treant_sanctum: {
      name: 'WITHERED HEART CHEST',
      gold: [220, 420],
      xpBonusPct: 0.35,
      rolls: 2,
      pool: [
        { id: 'treant_sap',             name: 'TREANT SAP',             qty: [3, 6], weight: 28, rarity: 'UNCOMMON', col: '#f5b83d' },
        { id: 'flower_nectar',          name: 'FLOWER NECTAR',          qty: [3, 6], weight: 28, rarity: 'UNCOMMON', col: '#ff88c2' },
        { id: 'greater_healing_potion', name: 'GREATER HEALING POTION', qty: [2, 4], weight: 20, rarity: 'RARE',     col: '#ff5277' },
        { id: 'magic_crystal',          name: 'MAGIC CRYSTAL',          qty: [2, 4], weight: 16, rarity: 'RARE',     col: '#e580ff' },
        { id: 'treant_elder_branch',    name: 'TREANT ELDER BRANCH',    qty: [1, 1], weight: 8,  rarity: 'EPIC',     col: '#4ade80' },
      ],
      extraDrops: [
        { id: 'purifying_stone', name: 'PURIFYING STONE', qty: [1, 1], chance: 0.02, rarity: 'LEGENDARY', col: '#88f3ff' },
        { id: 'extra_raid_1',    name: 'EXTRA RAID ×1',   qty: [1, 1], chance: 0.03, rarity: 'TICKET',    col: '#ffe066', isRaidTicket: 1 },
        { id: 'extra_raid_2',    name: 'EXTRA RAID ×2',   qty: [1, 1], chance: 0.01, rarity: 'TICKET',    col: '#ff9d47', isRaidTicket: 2 },
      ],
    },
    volcano_raid: {
      name: 'INFERNAL CALDERA CHEST',
      gold: [350, 650],
      xpBonusPct: 0.40,
      rolls: 2,
      pool: [
        { id: 'infernal_ash',      name: 'INFERNAL ASH',      qty: [1, 2], weight: 32, rarity: 'RARE',   col: '#fb923c' },
        { id: 'flame_core',        name: 'FLAME CORE',        qty: [2, 4], weight: 24, rarity: 'RARE',   col: '#facc15' },
        { id: 'infernal_bat_wing', name: 'INFERNAL BAT WING', qty: [1, 2], weight: 24, rarity: 'RARE',   col: '#f97316' },
        { id: 'seraph_feather',    name: 'SERAPH FEATHER',    qty: [1, 1], weight: 12, rarity: 'EPIC',   col: '#fde047' },
        { id: 'purifying_ember',   name: 'PURIFYING EMBER',   qty: [1, 1], weight: 8,  rarity: 'EPIC',   col: '#38bdf8' },
      ],
      extraDrops: [
        { id: 'obsidian_god_core', name: 'OBSIDIAN GOD CORE', qty: [1, 1], chance: 0.50, rarity: 'EPIC',   col: '#ef4444' },
        { id: 'extra_raid_1',      name: 'EXTRA RAID ×1',     qty: [1, 1], chance: 0.03, rarity: 'TICKET', col: '#ffe066', isRaidTicket: 1 },
        { id: 'extra_raid_2',      name: 'EXTRA RAID ×2',     qty: [1, 1], chance: 0.01, rarity: 'TICKET', col: '#ff9d47', isRaidTicket: 2 },
      ],
    },
    ghost_captain_raid: {
      name: "GHOST CAPTAIN'S CHEST",
      gold: [480, 820],
      xpBonusPct: 0.45,
      rolls: 2,
      pool: [
        { id: 'ghost_coin',        name: 'GHOST COIN',        qty: [2, 4], weight: 40, rarity: 'RARE',   col: '#2dd4bf' },
        { id: 'cursed_compass',    name: 'CURSED COMPASS',    qty: [1, 1], weight: 28, rarity: 'EPIC',   col: '#f59e0b' },
        { id: 'soul_lantern_core', name: 'SOUL LANTERN CORE', qty: [1, 1], weight: 12, rarity: 'EPIC',   col: '#22d3ee' },
        { id: 'purifying_ember',   name: 'PURIFYING EMBER',   qty: [1, 1], weight: 10, rarity: 'EPIC',   col: '#38bdf8' },
        { id: 'sea_ore',           name: 'SEA ORE',           qty: [2, 4], weight: 10, rarity: 'RARE',   col: '#67e8f9' },
      ],
      extraDrops: [
        { id: 'spectral_captain_coat', name: 'SPECTRAL CAPTAIN COAT', qty: [1, 1], chance: 0.02, rarity: 'EPIC', col: '#2dd4bf' },
        { id: 'extra_raid_1',          name: 'EXTRA RAID ×1',         qty: [1, 1], chance: 0.03, rarity: 'TICKET', col: '#ffe066', isRaidTicket: 1 },
        { id: 'extra_raid_2',          name: 'EXTRA RAID ×2',         qty: [1, 1], chance: 0.01, rarity: 'TICKET', col: '#ff9d47', isRaidTicket: 2 },
      ],
    },
  };

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function pickWeighted(pool) {
    const total = pool.reduce((s, it) => s + it.weight, 0);
    let r = Math.random() * total;
    for (const it of pool) {
      r -= it.weight;
      if (r <= 0) return it;
    }
    return pool[pool.length - 1];
  }

  /**
   * Roll an independent random reward bundle for 1 player from a boss's loot table.
   */
  function rollLoot(bossId, hero) {
    const table = LOOT_TABLES[bossId] || LOOT_TABLES.goblin_warlord;
    const gold = randInt(table.gold[0], table.gold[1]) + (hero ? hero.lvl * 4 : 0);
    const items = [];
    for (let i = 0; i < table.rolls; i++) {
      const pick = pickWeighted(table.pool);
      const qty = randInt(pick.qty[0], pick.qty[1]);
      items.push({ id: pick.id, name: pick.name, qty, rarity: pick.rarity, col: pick.col });
    }
    for (const ex of (table.extraDrops || [])) {
      if (Math.random() < ex.chance) {
        const qty = randInt(ex.qty[0], ex.qty[1]);
        items.push({ id: ex.id, name: ex.name, qty, rarity: ex.rarity, col: ex.col });
      }
    }
    return { gold, xpBonusPct: table.xpBonusPct || 0, items };
  }

  /**
   * Spawn 1 personal reward chest per player around (cx, cy) after defeating a boss.
   */
  function spawnForParty(inst, bossId, heroes, cx, cy) {
    inst.chests = [];
    const n = Math.max(1, heroes.length);
    heroes.forEach((h, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      const rx = n === 1 ? 0 : Math.cos(a) * 26;
      const ry = n === 1 ? 14 : Math.sin(a) * 18;
      inst.chests.push({
        ownerKey: h.key,
        ownerName: h.name,
        bossId,
        x: Math.round(cx + rx),
        y: Math.round(cy + ry),
        opened: false,
        openT: 0,
        loot: null,
      });
    });
  }

  /**
   * Open a player's chest and grant its random loot directly to their inventory.
   */
  function openChest(ch, hero, inst) {
    if (ch.opened || !hero) return null;
    ch.opened = true;
    const loot = rollLoot(ch.bossId, hero);
    ch.loot = loot;
    hero.inv.gold = (hero.inv.gold || 0) + loot.gold;
    let gotArmor = false;
    for (const it of loot.items) {
      if (it.id === 'extra_raid_1' || it.id === 'extra_raid_2') {
        const addR = (it.id === 'extra_raid_2' ? 2 : 1) * (it.qty || 1);
        hero.extraRaids = (hero.extraRaids || 0) + addR;
        continue;
      }
      const isArmor = typeof CRAFTING !== 'undefined' && CRAFTING.ARMOR_ITEMS && CRAFTING.ARMOR_ITEMS[it.id];
      const isAcc   = typeof CRAFTING !== 'undefined' && CRAFTING.ACCESSORY_ITEMS && CRAFTING.ACCESSORY_ITEMS[it.id];
      hero.inv[it.id] = (hero.inv[it.id] || 0) + (it.qty || 1);
      if (isArmor) {
        gotArmor = true;
      } else if (isAcc) {
        if (!hero.gear) hero.gear = { weapon: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
        if (!hero.gear.accessory) hero.gear.accessory = it.id;
      }
    }
    if (gotArmor && typeof CRAFTING !== 'undefined' && CRAFTING.processAutoGear) CRAFTING.processAutoGear(hero);
    if (loot.xpBonusPct > 0 && typeof gainXp === 'function' && typeof xpNeed === 'function') {
      gainXp(hero, Math.round(xpNeed(hero.lvl) * loot.xpBonusPct));
    }
    S.curZone = inst || null;
    floater(ch.x, ch.y - 16, '+' + loot.gold + 'G', PAL.fth);
    loot.items.forEach((it, idx) => {
      floater(ch.x, ch.y - 24 - idx * 8, '+' + it.qty + ' ' + it.name, it.col);
    });
    S.curZone = null;
    const best = loot.items[loot.items.length - 1];
    log((typeof shortName === 'function' ? shortName(hero.name) : hero.name).toUpperCase() + ' LOOTED ' + best.name + ' (+' + loot.gold + 'G)', best.col);
    return loot;
  }

  /**
   * Draw all spawned reward chests in an instance.
   */
  function drawChests(inst) {
    if (!inst.chests || !inst.chests.length) return;
    for (const ch of inst.chests) {
      drawShadow(ch.x, ch.y + 1, 14);
      if (ch.opened) {
        // Open chest lid visual
        px(ch.x - 6, ch.y - 6, PAL.ol, 12, 7);
        px(ch.x - 5, ch.y - 5, PAL.wood2, 10, 5);
        px(ch.x - 5, ch.y - 5, '#1c1714', 10, 2);
        px(ch.x - 1, ch.y - 3, PAL.fth, 2, 2);
      } else {
        ctx.drawImage(ART.chest, ch.x - 6, ch.y - 7);
        // Subtle golden sparkle
        if (Math.floor(S.t * 4 + ch.x) % 2 === 0) px(ch.x, ch.y - 9, PAL.fire1, 2, 2);
      }
      const nm = (typeof shortName === 'function' ? shortName(ch.ownerName) : ch.ownerName).toUpperCase();
      FONT.draw(ctx, nm, ch.x, ch.y - 14, ch.opened ? PAL.parch3 : PAL.fire1, { align: 'center' });
    }
  }

  return { LOOT_TABLES, rollLoot, spawnForParty, openChest, drawChests };
})();
