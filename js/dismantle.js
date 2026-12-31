// ===== Embervale — Dismantle / Salvage System =====
// Dismantles fish, materials, weapons, armor & accessories into materials from MATERIALS.LIST.
// Smart Safety Rule: Unless hero.autoSellLowerTier is ON, automatically keeps 2 copies of dual-wieldable weapons
// and 1 copy of non-dual weapons / armors / accessories in bag!
'use strict';

const DISMANTLE = (() => {
  // exclusive: true -> pick exactly ONE output from the weighted chance list (e.g. 5% Bone Essence vs 95% Bone Dust)
  const RULES = {
    // ---- Fish (魚) ----
    fish: {
      kind: 'fish', nameZh: '魚', nameEn: 'FISH',
      aliases: ['fish', '魚', '魚肉'],
      inputQty: 5,
      outputs: [{ id: 'fish_bone', chance: 1.0, qty: [1, 1] }],
    },

    // ---- Loot / Materials (素材分解) ----
    bone: {
      kind: 'loot', nameZh: '骨頭', nameEn: 'BONE',
      aliases: ['bone', '骨頭', '骨'],
      exclusive: true,
      outputs: [
        { id: 'bone_essence', chance: 0.05, qty: [1, 1] },
        { id: 'bone_dust',    chance: 0.95, qty: [1, 1] },
      ],
    },
    fine_bone: {
      kind: 'loot', nameZh: '精品骨頭', nameEn: 'FINE BONE',
      aliases: ['fine_bone', 'fine bone', '精品骨頭', '精骨'],
      outputs: [{ id: 'bone_essence', chance: 1.0, qty: [1, 1] }],
    },
    mithril_ingot: {
      kind: 'loot', nameZh: '秘銀錠', nameEn: 'MITHRIL INGOT',
      aliases: ['mithril_ingot', 'mithril ingot', '秘銀錠'],
      outputs: [{ id: 'mithril_dust', chance: 1.0, qty: [3, 3] }],
    },
    scorpion_shell: {
      kind: 'loot', nameZh: '礦石蠍甲殼', nameEn: 'SCORPION SHELL',
      aliases: ['scorpion_shell', 'scorpion shell', '礦石蠍甲殼', '蠍甲殼'],
      exclusive: true,
      outputs: [
        { id: 'diamond',     chance: 0.30, qty: [1, 1] },
        { id: 'mithril_ore', chance: 0.70, qty: [2, 2] },
      ],
    },
    goblin_blade: {
      kind: 'loot', nameZh: '酋長之牙', nameEn: 'WARLORD FANG',
      aliases: ['goblin_blade', 'warlord fang', '酋長之牙'],
      exclusive: true,
      outputs: [
        { id: 'diamond', chance: 0.20, qty: [2, 2] },
        { id: 'diamond', chance: 0.80, qty: [1, 1] },
      ],
    },
    enemy_leather: {
      kind: 'loot', nameZh: '強化皮革', nameEn: 'REINFORCED LEATHER',
      aliases: ['enemy_leather', 'reinforced leather', '強化皮革'],
      outputs: [{ id: 'leather', chance: 1.0, qty: [1, 1] }],
    },
    crystal_core: {
      kind: 'loot', nameZh: '水晶核心', nameEn: 'CRYSTAL CORE',
      aliases: ['crystal_core', 'crystal core', '水晶核心'],
      inputQty: 3,
      outputs: [{ id: 'crystal_powder', chance: 1.0, qty: [1, 1] }],
    },
    tidal_pearl: {
      kind: 'loot', nameZh: '潮汐珍珠', nameEn: 'TIDAL PEARL',
      aliases: ['tidal_pearl', 'tidal pearl', '潮汐珍珠'],
      inputQty: 2,
      outputs: [{ id: 'tidal_pearl_powder', chance: 1.0, qty: [1, 1] }],
    },

    // ---- Weapons (武器分解) ----
    wood_club: {
      kind: 'weapon', nameZh: '木棍', nameEn: 'WOOD CLUB',
      aliases: ['wood_club', 'wood club', '木棍'],
      outputs: [{ id: 'wood', chance: 1.0, qty: [3, 3] }],
    },
    bone_hand: {
      kind: 'weapon', nameZh: '骨手', nameEn: 'BONE HAND',
      aliases: ['bone_hand', 'bone hand', '骨手'],
      exclusive: true,
      outputs: [
        { id: 'bone_essence', chance: 0.15, qty: [1, 1] },
        { id: 'bone_dust',    chance: 0.85, qty: [1, 1] },
      ],
    },
    lv20_bow: {
      kind: 'weapon', nameZh: '20級弓', nameEn: 'LV20 BOW',
      aliases: ['lv20_bow', 'lv20 bow', '20級弓'],
      outputs: [
        { id: 'wood',        chance: 1.0, qty: [4, 4] },
        { id: 'spider_silk', chance: 1.0, qty: [2, 2] },
      ],
    },
    goblin_staff: {
      kind: 'weapon', nameZh: '哥布林法杖', nameEn: 'GOBLIN STAFF',
      aliases: ['goblin_staff', 'goblin staff', '哥布林法杖'],
      outputs: [
        { id: 'wood',          chance: 1.0, qty: [4, 4] },
        { id: 'magic_crystal', chance: 1.0, qty: [1, 1] },
      ],
    },
    goblin_guard_shield: {
      kind: 'weapon', nameZh: '哥布林盾衛盾', nameEn: 'GUARD SHIELD',
      aliases: ['goblin_guard_shield', 'guard shield', '哥布林盾衛盾'],
      outputs: [{ id: 'iron', chance: 1.0, qty: [2, 3] }],
    },
    mithril_staff: {
      kind: 'weapon', nameZh: '秘銀杖', nameEn: 'MITHRIL STAFF',
      aliases: ['mithril_staff', 'mithril staff', '秘銀杖'],
      outputs: [{ id: 'mithril_ingot', chance: 1.0, qty: [1, 2] }],
    },
    amethyst_conductor_staff: {
      kind: 'weapon', nameZh: '紫晶雷核法杖', nameEn: 'AMETHYST CONDUCTOR STAFF',
      aliases: ['amethyst_conductor_staff', 'amethyst staff', '紫晶雷核法杖'],
      outputs: [{ id: 'thunder_core', chance: 1.0, qty: [1, 1] }],
    },
    miner_pickaxe: {
      kind: 'weapon', nameZh: '礦工十字鎬', nameEn: 'MINER PICKAXE',
      aliases: ['miner_pickaxe', 'miner pickaxe', '礦工十字鎬', '十字鎬'],
      outputs: [{ id: 'iron', chance: 1.0, qty: [1, 2] }],
    },
    tattered_greatsword: {
      kind: 'weapon', nameZh: '破爛巨劍', nameEn: 'TATTERED GREATSWORD',
      aliases: ['tattered_greatsword', 'tattered greatsword', '破爛巨劍'],
      outputs: [
        { id: 'sea_ore', chance: 1.0, qty: [2, 2] },
        { id: 'iron',    chance: 1.0, qty: [2, 2] },
      ],
    },
    rune_dagger: {
      kind: 'weapon', nameZh: '符文小刀', nameEn: 'RUNE DAGGER',
      aliases: ['rune_dagger', 'rune dagger', '符文小刀', '符文匕首'],
      outputs: [{ id: 'rune_stone', chance: 1.0, qty: [1, 1] }],
    },
    shell_dagger: {
      kind: 'weapon', nameZh: '貝殼小刀', nameEn: 'SHELL DAGGER',
      aliases: ['shell_dagger', 'shell dagger', '貝殼小刀'],
      outputs: [{ id: 'shell_powder', chance: 1.0, qty: [1, 1] }],
    },

    // ---- Armors (防具分解) ----
    goblin_guard_armor: {
      kind: 'armor', nameZh: '哥布林盾衛重甲', nameEn: 'GUARD ARMOR',
      aliases: ['goblin_guard_armor', 'guard armor', '哥布林盾衛重甲'],
      outputs: [{ id: 'iron', chance: 1.0, qty: [5, 7] }],
    },
    goblin_archer_hat: {
      kind: 'armor', nameZh: '哥布林弓手帽', nameEn: 'ARCHER HAT',
      aliases: ['goblin_archer_hat', 'archer hat', '哥布林弓手帽'],
      exclusive: true,
      outputs: [
        { id: 'magic_cloth', chance: 0.20, qty: [1, 1] },
        { id: 'cloth',       chance: 0.80, qty: [2, 2] },
      ],
    },
    goblin_wizard_robe: {
      kind: 'armor', nameZh: '哥布林巫師長袍', nameEn: 'WIZARD ROBE',
      aliases: ['goblin_wizard_robe', 'wizard robe', '哥布林巫師長袍'],
      exclusive: true,
      outputs: [
        { id: 'magic_cloth', chance: 0.20, qty: [1, 2] },
        { id: 'cloth',       chance: 0.80, qty: [2, 3] },
      ],
    },
    obsidian_scorpion_helm: {
      kind: 'armor', nameZh: '黑曜金蠍頭盔', nameEn: 'OBSIDIAN SCORPION HELM',
      aliases: ['obsidian_scorpion_helm', 'obsidian helm', '黑曜金蠍頭盔'],
      outputs: [{ id: 'obsidian_pearl', chance: 1.0, qty: [1, 1] }],
    },
    miner_helm: {
      kind: 'armor', nameZh: '礦工安全帽', nameEn: 'MINER HELM',
      aliases: ['miner_helm', 'miner helm', '礦工安全帽', '安全帽'],
      outputs: [{ id: 'iron', chance: 1.0, qty: [1, 2] }],
    },

    // ---- Accessories (飾品分解) ----
    goblin_cloak: {
      kind: 'accessory', nameZh: '哥布林斗篷', nameEn: 'GOBLIN CLOAK',
      aliases: ['goblin_cloak', 'goblin cloak', '哥布林斗篷'],
      outputs: [{ id: 'camo_cloth', chance: 1.0, qty: [1, 1] }],
    },
    obsidian_venom_charm: {
      kind: 'accessory', nameZh: '黑曜毒尾護符', nameEn: 'OBSIDIAN VENOM CHARM',
      aliases: ['obsidian_venom_charm', 'obsidian venom charm', 'venom charm', '黑曜毒尾護符', '毒尾護符', '黑曜護符'],
      outputs: [{ id: 'obsidian_pearl', chance: 1.0, qty: [1, 1] }],
    },
    thunder_core_necklace: {
      kind: 'accessory', nameZh: '雷核之心項鍊', nameEn: 'THUNDER CORE NECKLACE',
      aliases: ['thunder_core_necklace', 'thunder necklace', '雷核之心項鍊'],
      outputs: [{ id: 'thunder_core', chance: 1.0, qty: [1, 1] }],
    },
  };

  // ---- Auto-Register Mineral-Tier Gear Dismantle Rules (鐵 / 鑽石 / 海礦) ----
  // Rule: Refunds 40% of its ore/ingot cost ONLY (iron / diamond / sea_ore); NEVER refunds monster materials!
  if (typeof CRAFT_RECIPES !== 'undefined') {
    const ORE_KEYS = ['sea_ore', 'diamond', 'iron'];
    for (const [rid, rec] of Object.entries(CRAFT_RECIPES)) {
      if (RULES[rid] || !rec || (rec.kind !== 'weapon' && rec.kind !== 'armor')) continue;
      if (!/^(iron|diamond|sea_ore)_/.test(rid)) continue;
      const cost = rec.cost || {};
      const oreMat = ORE_KEYS.find(k => (cost[k] || 0) > 0) || (rid.startsWith('iron_') ? 'iron' : null);
      if (!oreMat) continue;
      const baseCost = cost[oreMat] || (cost.ore ? Math.ceil(cost.ore / 5) : 5);
      const retQty = Math.max(1, Math.round(baseCost * 0.40));
      RULES[rid] = {
        kind: rec.kind,
        nameZh: rec.nameZh || rid,
        nameEn: rec.nameEn || rid.toUpperCase(),
        aliases: [rid, ...(rec.aliases || [])],
        mineralGear40: true,
        outputs: [{ id: oreMat, chance: 1.0, qty: [retQty, retQty] }],
      };
    }
  }

  function randInt(min, max) {
    if (max <= min) return min;
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function findRule(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return null;
    if (RULES[q]) return { id: q, ...RULES[q] };
    const norm = s => String(s || '').trim().toLowerCase().replace(/[\s_-]+/g, '');
    const qn = norm(q);
    for (const [id, r] of Object.entries(RULES)) {
      if (norm(id) === qn ||
          (r.nameEn && (r.nameEn.toLowerCase() === q || norm(r.nameEn) === qn)) ||
          (r.nameZh && (r.nameZh.toLowerCase() === q || norm(r.nameZh) === qn)) ||
          (r.aliases && r.aliases.some(a => a.toLowerCase() === q || norm(a) === qn))) {
        return { id, ...r };
      }
    }
    return null;
  }

  // Smart Keep-Safety: dual-wieldable weapons keep 2, other weapons/armors keep 1 (unless hero.autoSellLowerTier is ON).
  // Accessories only protect 1 copy if currently equipped — unequipped accessories (e.g. obsidian_venom_charm) can be dismantled down to 0!
  function keepCountFor(hero, rule) {
    const isEquip = rule.kind === 'weapon' || rule.kind === 'armor' || rule.kind === 'accessory';
    if (!isEquip) return 0;
    const isEquipped = !!(hero.gear && Object.values(hero.gear).includes(rule.id));
    if (rule.kind === 'accessory') return isEquipped ? 1 : 0;
    if (hero.autoSellLowerTier) return isEquipped ? 1 : 0;
    if (rule.kind === 'weapon' && typeof CRAFTING !== 'undefined' && CRAFTING.WEAPON_ITEMS && CRAFTING.WEAPON_ITEMS[rule.id]) {
      return CRAFTING.WEAPON_ITEMS[rule.id].dualOk ? 2 : 1;
    }
    return 1;
  }

  function dismantle(hero, query, count = 1) {
    const r = findRule(query);
    if (!r) {
      floater(hero.x, hero.y - 24, 'CANNOT DISMANTLE', PAL.parch3);
      return false;
    }
    const isAll = String(count || '').toLowerCase() === 'all';
    const times = isAll ? Infinity : Math.max(1, parseInt(count, 10) || 1);
    const isEquip = r.kind === 'weapon' || r.kind === 'armor' || r.kind === 'accessory';
    const perBatch = Math.max(1, r.inputQty || 1);

    let batches = 0;
    let consumed = 0;
    if (isEquip) {
      let invCnt = hero.inv[r.id] || 0;
      if (invCnt <= 0 && Array.isArray(hero.crafted) && hero.crafted.includes(r.id)) invCnt = 1;
      const keepMin = keepCountFor(hero, r);
      const avail = Math.max(0, invCnt - keepMin);
      if (avail <= 0) {
        const isEq = !!(hero.gear && Object.values(hero.gear).includes(r.id));
        const reason = invCnt > 0 ? (isEq ? 'UNEQUIP FIRST' : ('KEEPING ' + keepMin + 'X')) : 'NOT OWNED';
        floater(hero.x, hero.y - 24, reason, PAL.hp);
        return false;
      }
      batches = Math.min(avail, times);
      consumed = batches;
      hero.inv[r.id] = invCnt - consumed;
      if (hero.inv[r.id] <= 0) delete hero.inv[r.id];
      if (Array.isArray(hero.crafted) && !(hero.inv[r.id] > 0)) {
        hero.crafted = hero.crafted.filter(id => id !== r.id);
      }
      if (typeof LOOT !== 'undefined' && LOOT.isGlobalUniqueT7 && LOOT.isGlobalUniqueT7(r.id)) {
        LOOT.releaseGlobalUniqueT7(r.id, hero.name);
      }
    } else {
      const have = hero.inv[r.id] || 0;
      const maxBatches = Math.floor(have / perBatch);
      if (maxBatches <= 0) {
        floater(hero.x, hero.y - 24, perBatch > 1 ? `NEED ${perBatch} ${r.nameEn || r.id.toUpperCase()}` : 'NONE IN BAG', PAL.hp);
        return false;
      }
      batches = Math.min(maxBatches, times);
      consumed = batches * perBatch;
      hero.inv[r.id] = have - consumed;
    }

    const gained = {};
    for (let t = 0; t < batches; t++) {
      if (r.exclusive) {
        let roll = Math.random();
        for (const out of (r.outputs || [])) {
          const ch = out.chance ?? 1;
          if (roll < ch) {
            const q = randInt(out.qty[0], out.qty[1]);
            gained[out.id] = (gained[out.id] || 0) + q;
            hero.inv[out.id] = (hero.inv[out.id] || 0) + q;
            break;
          }
          roll -= ch;
        }
      } else {
        for (const out of (r.outputs || [])) {
          if (Math.random() > (out.chance ?? 1)) continue;
          const q = randInt(out.qty[0], out.qty[1]);
          gained[out.id] = (gained[out.id] || 0) + q;
          hero.inv[out.id] = (hero.inv[out.id] || 0) + q;
        }
      }
    }

    const entries = Object.entries(gained);
    if (!entries.length) {
      floater(hero.x, hero.y - 24, 'DISMANTLED', PAL.parch2);
    } else {
      entries.slice(0, 2).forEach(([matId, qty], i) => {
        const meta = typeof MATERIALS !== 'undefined' ? MATERIALS.get(matId) : null;
        const label = meta ? (meta.en || meta.zh || matId) : matId.toUpperCase();
        floater(hero.x, hero.y - 24 - i * 8, '+' + qty + ' ' + label, meta?.col || PAL.parch1);
      });
    }
    if (typeof save === 'function') save();
    return { consumed, gained };
  }

  function command(hero, cmd, arg) {
    if (cmd === 'dismantle' || cmd === 'salvage') {
      if (!arg.length) {
        floater(hero.x, hero.y - 24, 'USE !DISMANTLE <ITEM> [QTY|ALL]', PAL.parch2);
        return true;
      }
      const last = arg[arg.length - 1];
      const hasQty = arg.length > 1 && (/^\d+$/.test(last) || last.toLowerCase() === 'all');
      const qty = hasQty ? (last.toLowerCase() === 'all' ? 'all' : parseInt(last, 10)) : 1;
      const itemQuery = (hasQty ? arg.slice(0, -1) : arg).join(' ');
      dismantle(hero, itemQuery, qty);
      return true;
    }
    return false;
  }

  return { RULES, findRule, dismantle, command };
})();
