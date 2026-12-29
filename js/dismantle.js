// ===== Embervale — Dismantle / Salvage System =====
// Dismantles fish, weapons, armor, loot drops, etc. into materials from MATERIALS.LIST.
// Rules are intentionally empty — ready to fill in one by one!
'use strict';

const DISMANTLE = (() => {
  // Dismantle rules (empty for now)
  // Format per source item/equipment ID:
  // 'source_id': {
  //   kind: 'fish' | 'weapon' | 'armor' | 'loot',
  //   nameZh: '...', nameEn: '...', aliases: [],
  //   outputs: [ { id: 'material_id', chance: 1.0, qty: [1, 2] } ],
  // }
  const RULES = {
    // ---- Fish (魚) ----
    fish: {
      kind: 'fish',
      nameZh: '魚', nameEn: 'FISH',
      aliases: ['fish', '魚', '魚肉'],
      inputQty: 5, // Every 5 fish dismantles into 1 Fish Bone!
      outputs: [{ id: 'fish_bone', chance: 1.0, qty: [1, 1] }],
    },

    // ---- Weapons (武器) ----

    // ---- Armor (防具) ----

    // ---- Loot Drops (怪物掉落物) ----
  };

  function randInt(min, max) {
    if (max <= min) return min;
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function findRule(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return null;
    if (RULES[q]) return { id: q, ...RULES[q] };
    for (const [id, r] of Object.entries(RULES)) {
      if ((r.nameEn && r.nameEn.toLowerCase() === q) ||
          (r.nameZh && r.nameZh.toLowerCase() === q) ||
          (r.aliases && r.aliases.some(a => a.toLowerCase() === q))) {
        return { id, ...r };
      }
    }
    return null;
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
      if (!hero.crafted || !hero.crafted.includes(r.id)) {
        floater(hero.x, hero.y - 24, 'NOT OWNED', PAL.hp);
        return false;
      }
      hero.crafted = hero.crafted.filter(id => id !== r.id);
      if (hero.gear) {
        for (const slot of Object.keys(hero.gear)) {
          if (hero.gear[slot] === r.id) hero.gear[slot] = null;
        }
      }
      batches = 1;
      consumed = 1;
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
      for (const out of (r.outputs || [])) {
        if (Math.random() > (out.chance ?? 1)) continue;
        const q = randInt(out.qty[0], out.qty[1]);
        gained[out.id] = (gained[out.id] || 0) + q;
        hero.inv[out.id] = (hero.inv[out.id] || 0) + q;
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
    return { consumed, gained };
  }

  function command(hero, cmd, arg) {
    if (cmd === 'dismantle' || cmd === 'salvage') {
      if (!arg.length) {
        floater(hero.x, hero.y - 24, 'USE !DISMANTLE <ITEM>', PAL.parch2);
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
