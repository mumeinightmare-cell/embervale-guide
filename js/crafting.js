// ===== Embervale — Equipment, Dual-Wield, Two-Hand, Armor Sets & Potion Crafting =====
'use strict';

const CRAFTING = (() => {
  const POTION_SHARED_CD = 10.0;
  // Default priority: drink basic Healing Potion first; player can switch via !pot <name> (h.potPref)
  const POTION_ORDER = ['healing_potion', 'greater_healing_potion', 'superior_healing_potion'];
  // Non-craftable / special potion definitions (no crafting recipe opened yet)
  const POTION_ITEMS = {
    superior_healing_potion: {
      nameZh: '特級回復藥水', nameEn: 'SUPERIOR HEALING POTION',
      aliases: ['superior healing potion', 'superior potion', 'superior pot', 'superior', '特級回復藥水', '特級回復藥', '特級紅水', '特紅水'],
      kind: 'potion', icon: 'assets/materials/superior_healing_potion.png',
      instantHealPct: 0.25, healPct: 0.10, durationSec: 10.0,
    },
  };

  // ---------- Special Dropped / Crafted Weapons & Basic Shield ----------
  // Rule: ALL weapons can be dual-wielded (!equip 2 <weapon>) EXCEPT 'bow' and 'twohand'.
  // Rule: Two-handing ANY weapon multiplies weapon attack x1.5.
  // Rule: Dual-wielding 2 of the same weapon multiplies weapon attack x2.0.
  // Rule: All shields give basic 20% damage reduction (unless overridden by specific shield).
  // Modular gear data loaded from assets/武器/weapons_data.js, assets/accessories/accessories_data.js, assets/防具/armor_data.js
  const WEAPON_ITEMS    = (typeof GAME_WEAPON_ITEMS    !== 'undefined') ? GAME_WEAPON_ITEMS    : {};
  const ACCESSORY_ITEMS = (typeof GAME_ACCESSORY_ITEMS !== 'undefined') ? GAME_ACCESSORY_ITEMS : {};
  const ARMOR_ITEMS     = (typeof GAME_ARMOR_ITEMS     !== 'undefined') ? GAME_ARMOR_ITEMS     : {};
  const SET_BONUSES     = (typeof GAME_SET_BONUSES     !== 'undefined') ? GAME_SET_BONUSES     : {};
  const RECIPES = (typeof CRAFT_RECIPES !== 'undefined') ? CRAFT_RECIPES : {};

  function findWeaponItem(query) {
    const q = String(query || '').trim().toLowerCase();
    const qFlat = q.replace(/[\s_-]+/g, '');
    if (!q) return null;
    if (WEAPON_ITEMS[q]) return { id: q, ...WEAPON_ITEMS[q] };
    for (const [id, w] of Object.entries(WEAPON_ITEMS)) {
      const idFlat = id.toLowerCase().replace(/[\s_-]+/g, '');
      const en = (w.nameEn || '').toLowerCase();
      const zh = (w.nameZh || '').toLowerCase();
      if (idFlat === qFlat || en === q || en.replace(/[\s_-]+/g, '') === qFlat || zh === q ||
          (w.aliases && w.aliases.some(a => a.toLowerCase() === q || a.toLowerCase().replace(/[\s_-]+/g, '') === qFlat))) {
        return { id, ...w };
      }
    }
    return null;
  }

  function findRecipe(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return null;
    const qNorm = q.replace(/[\s_-]+/g, '');
    if (RECIPES[q] && !RECIPES[q].hidden) return { id: q, ...RECIPES[q] };
    // Pass 1: Exact ID or exact nameEn / nameZh match (prevents any alias on an earlier recipe from hijacking an exact name!)
    for (const [id, r] of Object.entries(RECIPES)) {
      if (r.hidden) continue;
      if (id.replace(/[\s_-]+/g, '') === qNorm ||
          (r.nameEn && (r.nameEn.toLowerCase() === q || r.nameEn.toLowerCase().replace(/[\s_-]+/g, '') === qNorm)) ||
          (r.nameZh && (r.nameZh.toLowerCase() === q || r.nameZh.toLowerCase().replace(/[\s_-]+/g, '') === qNorm))) {
        return { id, ...r };
      }
    }
    // Pass 2: Alias match
    for (const [id, r] of Object.entries(RECIPES)) {
      if (r.hidden) continue;
      if (r.aliases && r.aliases.some(a => a.toLowerCase() === q || a.toLowerCase().replace(/[\s_-]+/g, '') === qNorm)) {
        return { id, ...r };
      }
    }
    return null;
  }

  function ownedMatCount(hero, mat) {
    if (!hero) return 0;
    let have = (hero.inv && hero.inv[mat]) || 0;
    if (have <= 0 && hero.gear && Object.values(hero.gear).includes(mat)) have = 1;
    else if (have <= 0 && Array.isArray(hero.crafted) && hero.crafted.includes(mat)) have = 1;
    return have;
  }

  function maxCraftable(hero, recipeId) {
    const r = RECIPES[recipeId];
    if (!r || !hero) return 0;
    let lim = Infinity;
    for (const [mat, need] of Object.entries(r.cost || {})) {
      if (need <= 0) continue;
      lim = Math.min(lim, Math.floor(ownedMatCount(hero, mat) / need));
    }
    return lim === Infinity ? 0 : lim;
  }

  function canCraft(hero, recipeId, qty = 1) {
    const r = RECIPES[recipeId];
    if (!r || !hero || r.hidden) return { ok: false, missing: ['NO RECIPE'] };
    const missing = [];
    for (const [mat, need] of Object.entries(r.cost || {})) {
      const totalNeed = need * qty;
      const have = ownedMatCount(hero, mat);
      if (have < totalNeed) missing.push(`${mat}:${have}/${totalNeed}`);
    }
    return { ok: missing.length === 0, missing };
  }

  function potionDef(id) {
    if (!id) return null;
    if (RECIPES[id] && RECIPES[id].kind === 'potion') return RECIPES[id];
    if (POTION_ITEMS[id]) return POTION_ITEMS[id];
    return null;
  }

  function autoEquipPotion(hero) {
    if (!hero) return null;
    if (!hero.gear) hero.gear = { weapon: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
    const pref = (hero.potPref && potionDef(hero.potPref)) ? hero.potPref : 'healing_potion';
    const order = [pref, ...POTION_ORDER.filter(id => id !== pref)];
    for (const pid of order) {
      if ((hero.inv[pid] || 0) > 0) { hero.gear.potion = pid; return pid; }
    }
    hero.gear.potion = null;
    return null;
  }

  function setPotionPref(hero, query) {
    if (!hero) return false;
    const q = String(query || '').trim().toLowerCase();
    if (!q) {
      const cur = potionDef(hero.potPref || 'healing_potion') || RECIPES.healing_potion;
      const lbl = cur.instantHealPct
        ? `${Math.round(cur.instantHealPct * 100)}%+${Math.round((cur.healPct || 0) * 100)}%`
        : `${Math.round((cur.healPct || 0.10) * 100)}%`;
      floater(hero.x, hero.y - 24, 'POT 1ST: ' + (cur.nameZh || cur.nameEn) + ' (' + lbl + ')', '#66f0a8');
      return true;
    }
    let chosen = null;
    if (['basic', 'low', '1', 'small', '初級', '普通', '小紅水', '初級回復藥'].includes(q)) chosen = 'healing_potion';
    else if (['greater', 'high', '2', 'big', '高級', '大紅水', '高級回復藥'].includes(q)) chosen = 'greater_healing_potion';
    else if (['superior', 'max', '3', 'super', '特級', '特紅水', '特級回復藥', '特級回復藥水'].includes(q)) chosen = 'superior_healing_potion';
    else {
      const r = findRecipe(q);
      if (r && r.kind === 'potion') chosen = r.id;
      else {
        for (const [pid, p] of Object.entries(POTION_ITEMS)) {
          if (pid === q || p.nameEn.toLowerCase() === q || p.nameZh.toLowerCase() === q || (p.aliases && p.aliases.some(a => a.toLowerCase() === q))) {
            chosen = pid; break;
          }
        }
      }
    }
    if (!chosen || !potionDef(chosen)) {
      floater(hero.x, hero.y - 24, 'USE: !POT BASIC | GREATER | SUPERIOR', PAL.parch3);
      return false;
    }
    hero.potPref = chosen;
    autoEquipPotion(hero);
    const r = potionDef(chosen);
    const lbl = r.instantHealPct
      ? `${Math.round(r.instantHealPct * 100)}%+${Math.round((r.healPct || 0) * 100)}%`
      : `${Math.round((r.healPct || 0.10) * 100)}%`;
    floater(hero.x, hero.y - 24, 'POT 1ST: ' + (r.nameZh || r.nameEn) + ' (' + lbl + ')', '#66f0a8');
    log(shortName(hero.name).toUpperCase() + ' POTION PRIORITY -> ' + (r.nameEn || chosen), '#66f0a8');
    if (typeof save === 'function') save();
    return true;
  }

  function craft(hero, query, qtyArg = 1) {
    const r = findRecipe(query);
    if (!r) { floater(hero.x, hero.y - 24, 'NO SUCH RECIPE', PAL.parch3); return false; }
    const maxCan = maxCraftable(hero, r.id);
    const want = String(qtyArg).toLowerCase() === 'all' ? maxCan : Math.max(1, parseInt(qtyArg, 10) || 1);
    const actual = (r.kind === 'potion' || r.kind === 'item' || r.kind === 'material' || r.kind === 'weapon') ? Math.min(want, maxCan) : (maxCan >= 1 ? 1 : 0);

    if (actual <= 0) {
      const check = canCraft(hero, r.id, 1);
      floater(hero.x, hero.y - 24, 'NEED ' + (check.missing[0] || 'MATS').toUpperCase(), PAL.hp);
      return false;
    }

    for (const [mat, need] of Object.entries(r.cost || {})) {
      const totalCost = need * actual;
      hero.inv[mat] = Math.max(0, (hero.inv[mat] || 0) - totalCost);
      if (hero.inv[mat] <= 0) {
        if (Array.isArray(hero.crafted)) hero.crafted = hero.crafted.filter(x => x !== mat);
        if (hero.gear) {
          for (const sl of ['head', 'body', 'legs', 'accessory', 'offhand']) {
            if (hero.gear[sl] === mat) hero.gear[sl] = null;
          }
          if (hero.gear.weapon === mat) { hero.gear.weapon = null; hero.gear.grip = '1h'; }
        }
      }
    }
    if (!hero.gear) hero.gear = { weapon: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
    if (!hero.crafted) hero.crafted = [];

    if (r.kind === 'potion') {
      hero.inv[r.id] = (hero.inv[r.id] || 0) + actual;
      autoEquipPotion(hero);
    } else if (r.kind === 'weapon') {
      // Stack crafted weapons in inv so player can own 2 copies and dual-wield!
      hero.inv[r.id] = (hero.inv[r.id] || 0) + actual;
      if (!hero.crafted.includes(r.id)) hero.crafted.push(r.id);
      hero.gear.weapon = r.weaponId || r.id;
      hero.gear.grip = '1h';
    } else if (r.kind === 'armor' && r.slot) {
      hero.inv[r.id] = (hero.inv[r.id] || 0) + actual;
      hero.gear[r.slot] = r.id;
    } else if (r.kind === 'accessory') {
      hero.inv[r.id] = (hero.inv[r.id] || 0) + actual;
      hero.gear.accessory = r.id;
    } else {
      hero.inv[r.id] = (hero.inv[r.id] || 0) + actual;
    }

    const label = (r.nameEn || r.nameZh || r.id).toUpperCase();
    floater(hero.x, hero.y - 24, 'CRAFTED ' + actual + 'X ' + label, PAL.fire1);
    log((typeof shortName === 'function' ? shortName(hero.name) : hero.name).toUpperCase() + ' CRAFTED ' + actual + 'X ' + label, PAL.fire2);
    processAutoGear(hero);
    if (typeof save === 'function') save();
    return true;
  }

  function armorDef(id) { return (id && (RECIPES[id] || ARMOR_ITEMS[id])) || null; }
  function armorScore(id) {
    const r = armorDef(id);
    if (!r || !r.slot) return 0;
    return (r.tier || 0) * 1000 + ((r.bonus && r.bonus.def) || 0) * 3 + ((r.bonus && r.bonus.hp) || 0);
  }
  function weaponScore(id) {
    const w = id && WEAPON_ITEMS[id];
    if (!w) return 0;
    return (w.free ? 0 : 100) + (w.base || 0) * (w.mult || 1) * 10;
  }

  /**
   * Auto-upgrade equipped gear & auto-sell lower-tier owned gear sets/weapons.
   */
  function processAutoGear(hero, quiet = false) {
    if (!hero) return { upgraded: 0, soldCount: 0, goldEarned: 0 };
    if (!hero.gear) hero.gear = { weapon: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
    if (!Array.isArray(hero.crafted)) hero.crafted = [];
    let upgraded = 0, soldCount = 0, goldEarned = 0;

    // 1) Auto-Upgrade Set (!auto_upgrade_set): ARMOR SETS ONLY (head/body/legs) — reads directly from hero.inv!
    const ownedIds = new Set(Object.keys(hero.inv || {}).filter(k => (hero.inv[k] || 0) > 0));
    for (const cid of hero.crafted) ownedIds.add(cid);
    if (hero.autoUpgradeSet) {
      for (const slot of ['head', 'body', 'legs']) {
        let bestId = hero.gear[slot] || null;
        let bestSc = armorScore(bestId);
        for (const cid of ownedIds) {
          const r = armorDef(cid);
          if (!r || r.slot !== slot) continue;
          const sc = armorScore(cid);
          if (sc > bestSc) { bestSc = sc; bestId = cid; }
        }
        if (bestId && bestId !== hero.gear[slot]) {
          hero.gear[slot] = bestId;
          upgraded++;
        }
      }
      if (upgraded > 0 && typeof maxHp === 'function') hero.hp = Math.min(maxHp(hero), hero.hp + upgraded * 10);
    }

    // 2) Auto-Sell Lower-Tier Set (!autosell_lowertier_set): ARMOR SETS ONLY — sells lower-tier armors from hero.inv!
    if (hero.autoSellLowerTier && typeof TRADER !== 'undefined' && TRADER.SELL_PRICES) {
      for (const cid of [...ownedIds]) {
        const r = armorDef(cid);
        if (r && r.slot && hero.gear[r.slot] && hero.gear[r.slot] !== cid && armorScore(cid) < armorScore(hero.gear[r.slot])) {
          const sp = TRADER.SELL_PRICES[cid];
          const qty = Math.max(1, hero.inv[cid] || 0);
          if (sp && sp.price > 0) {
            goldEarned += sp.price * qty;
            soldCount += qty;
            delete hero.inv[cid];
            hero.crafted = hero.crafted.filter(x => x !== cid);
          }
        }
      }
      if (goldEarned > 0) hero.inv.gold = (hero.inv.gold || 0) + goldEarned;
    }

    if (!quiet) {
      if (upgraded > 0) floater(hero.x, hero.y - 24, 'AUTO UPGRADE x' + upgraded, PAL.fire1);
      if (soldCount > 0) floater(hero.x, hero.y - 32, 'AUTOSELL +' + goldEarned + 'G', PAL.fth);
    }
    return { upgraded, soldCount, goldEarned };
  }

  /**
   * Casual / Newbie Auto-Pilot (!auto):
   * Automatically crafts potions/refined mats/better armor & same-class weapons, and equips the strongest owned gear.
   * NEVER crafts accessories (protects rare boss/raid mats) and NEVER enters raids/dungeons.
   */
  function autoCraftAndEquip(hero) {
    if (!hero || hero.inst || !alive(hero)) return false;
    if (!hero.gear) hero.gear = { weapon: null, offhand: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
    if (!Array.isArray(hero.crafted)) hero.crafted = [];
    const lvl = (hero._preSync ? hero._preSync.lvl : hero.lvl) || 1;
    let didAnything = false;

    // 1) Keep up to 5 basic / greater healing potions stocked when mats are available
    for (const pid of ['greater_healing_potion', 'healing_potion']) {
      const have = hero.inv[pid] || 0;
      if (have < 5 && maxCraftable(hero, pid) > 0) {
        if (craft(hero, pid, Math.min(5 - have, maxCraftable(hero, pid)))) didAnything = true;
      }
    }

    // 2) Auto-refine basic ingots/sea ore when player has enough raw ores
    for (const mid of ['iron', 'mithril_ingot', 'sea_ore']) {
      const mc = maxCraftable(hero, mid);
      if (mc > 0 && craft(hero, mid, Math.min(mc, 5))) didAnything = true;
    }

    // 3) Auto-craft strictly better armor pieces for head/body/legs (within hero level, never wastes rare raid mats blindly)
    for (const slot of ['head', 'body', 'legs']) {
      const curSc = armorScore(hero.gear[slot]);
      let bestCand = null, bestSc = curSc;
      for (const [id, r] of Object.entries(RECIPES)) {
        if (r.hidden || r.kind !== 'armor' || r.slot !== slot) continue;
        if ((r.reqLvl || 1) > lvl) continue;
        const sc = armorScore(id);
        if (sc > bestSc && canCraft(hero, id, 1).ok) { bestSc = sc; bestCand = id; }
      }
      if (bestCand && craft(hero, bestCand, 1)) didAnything = true;
    }

    // 4) Auto-craft strictly better weapon matching hero's current weapon class (sword/bow/staff/twohand)
    const curWpnId = hero.gear.weapon;
    const curWpnSc = curWpnId ? weaponScore(curWpnId) : 0;
    let bestCraftWpn = null, bestCraftWpnSc = curWpnSc;
    for (const [id, r] of Object.entries(RECIPES)) {
      if (r.hidden || r.kind !== 'weapon') continue;
      const wid = r.weaponId || id;
      const wd = WEAPON_ITEMS[wid];
      if (!wd || wd.baseType !== hero.weapon) continue;
      if ((r.reqLvl || wd.reqLvl || 1) > lvl) continue;
      const sc = weaponScore(wid);
      if (sc > bestCraftWpnSc && canCraft(hero, id, 1).ok) { bestCraftWpnSc = sc; bestCraftWpn = id; }
    }
    if (bestCraftWpn && craft(hero, bestCraftWpn, 1)) didAnything = true;

    // 5) Auto-equip best owned weapon of matching class from inventory
    let bestOwnedWpn = hero.gear.weapon, bestOwnedSc = bestOwnedWpn ? weaponScore(bestOwnedWpn) : 0;
    for (const [id, qty] of Object.entries(hero.inv || {})) {
      if (!(qty > 0)) continue;
      const wd = WEAPON_ITEMS[id];
      if (!wd || wd.free || wd.baseType !== hero.weapon) continue;
      if ((wd.reqLvl || 1) > lvl) continue;
      const sc = weaponScore(id);
      if (sc > bestOwnedSc) { bestOwnedSc = sc; bestOwnedWpn = id; }
    }
    if (bestOwnedWpn && bestOwnedWpn !== hero.gear.weapon) {
      hero.gear.weapon = bestOwnedWpn;
      hero.gear.offhand = null;
      hero.gear.grip = '1h';
      floater(hero.x, hero.y - 24, 'AUTO EQUIP: ' + (WEAPON_ITEMS[bestOwnedWpn].nameEn || bestOwnedWpn), '#66f0a8');
      didAnything = true;
    }

    // 6) Auto-equip best owned armor set pieces
    const prevAutoUp = hero.autoUpgradeSet;
    hero.autoUpgradeSet = true;
    const pg = processAutoGear(hero, true);
    hero.autoUpgradeSet = prevAutoUp;
    if (pg.upgraded > 0) didAnything = true;
    if (didAnything && typeof save === 'function') save();
    return didAnything;
  }

  /**
   * Equip weapon with grip mode:
   * - '!equip 牙棒'          -> 1h equip
   * - '!equip 2 牙棒'        -> dual-wield (x2 weapon ATK; blocked for bow & twohand!)
   * - '!equip 2h 牙棒' / '!two-hand 牙棒' -> two-hand (x1.5 weapon ATK; +5% DR for 牙棒!)
   */
  function findAccessoryItem(query) {
    const q = String(query || '').trim().toLowerCase();
    const qFlat = q.replace(/[\s_-]+/g, '');
    if (!q) return null;
    if (ACCESSORY_ITEMS[q]) return { id: q, ...(RECIPES[q] || {}), ...ACCESSORY_ITEMS[q] };
    for (const [id, a] of Object.entries(ACCESSORY_ITEMS)) {
      const idFlat = id.toLowerCase().replace(/[\s_-]+/g, '');
      const en = (a.nameEn || '').toLowerCase();
      const zh = (a.nameZh || '').toLowerCase();
      if (idFlat === qFlat || en === q || en.replace(/[\s_-]+/g, '') === qFlat || zh === q ||
          (a.aliases && a.aliases.some(al => al.toLowerCase() === q || al.toLowerCase().replace(/[\s_-]+/g, '') === qFlat))) {
        return { id, ...(RECIPES[id] || {}), ...a };
      }
    }
    for (const [id, r] of Object.entries(RECIPES)) {
      if (r.kind !== 'accessory') continue;
      const aid = r.accessoryId || id;
      const idFlat = aid.toLowerCase().replace(/[\s_-]+/g, '');
      const en = (r.nameEn || '').toLowerCase();
      const zh = (r.nameZh || '').toLowerCase();
      if (aid.toLowerCase() === q || idFlat === qFlat || en === q || en.replace(/[\s_-]+/g, '') === qFlat || zh === q ||
          (r.aliases && r.aliases.some(al => al.toLowerCase() === q || al.toLowerCase().replace(/[\s_-]+/g, '') === qFlat))) {
        return { id: aid, ...r, ...(ACCESSORY_ITEMS[aid] || {}) };
      }
    }
    return null;
  }

  function findArmorItem(query) {
    const q = String(query || '').trim().toLowerCase();
    const qFlat = q.replace(/[\s_-]+/g, '');
    if (!q) return null;
    if (ARMOR_ITEMS[q]) return { id: q, ...(RECIPES[q] || {}), ...ARMOR_ITEMS[q] };
    if (RECIPES[q] && RECIPES[q].kind === 'armor' && RECIPES[q].slot) {
      return { id: q, ...RECIPES[q], ...(ARMOR_ITEMS[q] || {}) };
    }
    for (const [id, a] of Object.entries(ARMOR_ITEMS)) {
      const idFlat = id.toLowerCase().replace(/[\s_-]+/g, '');
      const en = (a.nameEn || '').toLowerCase();
      const zh = (a.nameZh || '').toLowerCase();
      if (idFlat === qFlat || en === q || en.replace(/[\s_-]+/g, '') === qFlat || zh === q ||
          (a.aliases && a.aliases.some(al => al.toLowerCase() === q || al.toLowerCase().replace(/[\s_-]+/g, '') === qFlat))) {
        return { id, ...(RECIPES[id] || {}), ...a };
      }
    }
    for (const [id, r] of Object.entries(RECIPES)) {
      if (r.kind !== 'armor' || !r.slot) continue;
      const idFlat = id.toLowerCase().replace(/[\s_-]+/g, '');
      const en = (r.nameEn || '').toLowerCase();
      const zh = (r.nameZh || '').toLowerCase();
      if (idFlat === qFlat || en === q || en.replace(/[\s_-]+/g, '') === qFlat || zh === q ||
          (r.aliases && r.aliases.some(al => al.toLowerCase() === q || al.toLowerCase().replace(/[\s_-]+/g, '') === qFlat))) {
        return { id, ...r, ...(ARMOR_ITEMS[id] || {}) };
      }
    }
    return null;
  }

  function parseTwoWeapons(rest) {
    const joined = rest.join(' ').trim();
    // 1) Explicit separators: comma, '+', '&', '/', 'and', 'with', '跟', '和', '與', '加'
    const sepRe = /(?:\s*[,+，&/]\s*|\s+(?:and|with)\s+|\s*[跟和與加]\s*)/i;
    if (sepRe.test(joined)) {
      const parts = joined.split(sepRe).map(s => s.trim()).filter(Boolean);
      if (parts.length === 2) {
        const w1 = findWeaponItem(parts[0]), w2 = findWeaponItem(parts[1]);
        if (w1 && w2) return [w1, w2];
      }
    }
    // 2) Whitespace split: try every partition point so multi-word names ("bone sword bone shield", "staff shield") work!
    if (rest.length >= 2) {
      for (let i = 1; i < rest.length; i++) {
        const w1 = findWeaponItem(rest.slice(0, i).join(' '));
        const w2 = findWeaponItem(rest.slice(i).join(' '));
        if (w1 && w2) return [w1, w2];
      }
    }
    // 3) No-space fallback (e.g. "!equip 法杖盾", "!equip 骨劍骨盾", "!equip staffshield")
    if (rest.length === 1 && joined.length >= 2) {
      for (let i = 1; i < joined.length; i++) {
        const w1 = findWeaponItem(joined.slice(0, i));
        const w2 = findWeaponItem(joined.slice(i));
        if (w1 && w2) return [w1, w2];
      }
    }
    return null;
  }

  function equipCommand(hero, args, forceGrip = null) {
    if (!args.length) return false;
    // Check if player is equipping an Accessory (e.g. "!equip 史萊姆王項鍊")
    if (!forceGrip) {
      const acc = findAccessoryItem(args.join(' '));
      if (acc) {
        const owned = (hero.crafted && hero.crafted.includes(acc.id)) || (hero.inv && (hero.inv[acc.id] || 0) > 0);
        if (!owned) { floater(hero.x, hero.y - 24, 'NOT OWNED: ' + acc.nameEn, PAL.hp); return true; }
        if (!hero.gear) hero.gear = { weapon: null, offhand: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
        hero.gear.accessory = acc.id;
        floater(hero.x, hero.y - 24, 'EQUIPPED ' + acc.nameEn, '#52cce0');
        if (typeof save === 'function') save();
        return true;
      }
      // Check if player is equipping an Armor piece (head / body / legs, e.g. "!equip goblin_captain_body" or "!equip 哥布林隊長胸甲")
      const arm = findArmorItem(args.join(' '));
      if (arm && arm.slot) {
        const owned = (hero.inv && (hero.inv[arm.id] || 0) > 0) || (hero.crafted && hero.crafted.includes(arm.id));
        if (!owned) { floater(hero.x, hero.y - 24, 'NOT OWNED: ' + arm.nameEn, PAL.hp); return true; }
        if (!hero.gear) hero.gear = { weapon: null, offhand: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
        hero.gear[arm.slot] = arm.id;
        floater(hero.x, hero.y - 24, 'EQUIPPED ' + arm.nameEn, '#66f0a8');
        if (typeof save === 'function') save();
        return true;
      }
    }
    let grip = forceGrip || '1h';
    let rest = args.slice();
    const first = rest[0].toLowerCase();
    if (!forceGrip) {
      if (first === '2' || first === 'dual') { grip = 'dual'; rest.shift(); }
      else if (first === '2h' || first === 'twohand' || first === 'two-hand') { grip = '2h'; rest.shift(); }
    }
    const q = rest.join(' ');
    const w = findWeaponItem(q);

    // If NOT a single weapon name, check "!equip {weapon1} {weapon2}" OR "!equip 2 {weapon1} {weapon2}" (two different weapons!)
    if (!w && !forceGrip && (grip === '1h' || grip === 'dual')) {
      const pair = parseTwoWeapons(rest);
      if (pair) {
        const [w1, w2] = pair;
        if (!w1.dualOk) { floater(hero.x, hero.y - 24, 'CANNOT DUAL WIELD ' + w1.nameEn, PAL.hp); return true; }
        if (!w2.dualOk) { floater(hero.x, hero.y - 24, 'CANNOT DUAL WIELD ' + w2.nameEn, PAL.hp); return true; }
        if (w1.id === w2.id) {
          if (!w1.free) {
            const have = Math.max(hero.inv[w1.id] || 0, (hero.crafted && hero.crafted.includes(w1.id)) ? 1 : 0);
            if (have < 2) { floater(hero.x, hero.y - 24, 'NEED 2X ' + w1.nameEn + ' (' + have + ')', PAL.hp); return true; }
          }
          if (!hero.gear) hero.gear = { weapon: null, offhand: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
          hero.gear.weapon = w1.id; hero.gear.offhand = w1.id; hero.gear.grip = 'dual';
        } else {
          for (const wi of [w1, w2]) {
            if (!wi.free) {
              const have = Math.max(hero.inv[wi.id] || 0, (hero.crafted && hero.crafted.includes(wi.id)) ? 1 : 0);
              if (have < 1) { floater(hero.x, hero.y - 24, 'NOT OWNED: ' + wi.nameEn, PAL.hp); return true; }
            }
          }
          if (!hero.gear) hero.gear = { weapon: null, offhand: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
          hero.gear.weapon = w1.id;
          hero.gear.offhand = w2.id;
          hero.gear.grip = 'dual';
        }
        if (w1.baseType && WEAPONS[w1.baseType] && hero.weapon !== w1.baseType) {
          hero.weapon = w1.baseType;
          if (!hero.customSlots && (hero.lvl || 1) >= 15) hero.slots = WEAPONS[w1.baseType].slots.slice();
          hero.cds = [0, 0, 0, 0, 0, 0];
        }
        const tag = w1.id === w2.id ? ('2X ' + w1.nameEn) : (w1.nameEn + ' + ' + w2.nameEn);
        floater(hero.x, hero.y - 24, tag, PAL.parch1);
        if (typeof save === 'function') save();
        return true;
      }
      return false;
    }
    if (!w) return false;

    if (grip === 'dual' && !w.dualOk) {
      floater(hero.x, hero.y - 24, 'CANNOT DUAL WIELD ' + w.nameEn, PAL.hp);
      return true;
    }
    const isNativeTwoHand = (w.baseType === 'twohand' || w.baseType === 'bow' || (!w.dualOk && !w.twoHandOk));
    if (grip === '2h' && !w.twoHandOk && !isNativeTwoHand && w.id !== 'twohand') {
      floater(hero.x, hero.y - 24, 'CANNOT 2H ' + w.nameEn, PAL.hp);
      return true;
    }
    if (isNativeTwoHand && grip === '1h') grip = '2h';
    if (!w.free) {
      const needQty = grip === 'dual' ? 2 : 1;
      const have = Math.max(hero.inv[w.id] || 0, (hero.crafted && hero.crafted.includes(w.id)) ? 1 : 0);
      if (have < needQty) {
        floater(hero.x, hero.y - 24, 'NEED ' + needQty + 'X ' + w.nameEn + ' (' + have + ')', PAL.hp);
        return true;
      }
    }

    if (!hero.gear) hero.gear = { weapon: null, offhand: null, grip: '1h', head: null, body: null, legs: null, accessory: null, potion: null };
    hero.gear.weapon = w.id;
    hero.gear.offhand = (grip === 'dual') ? w.id : null;
    hero.gear.grip = grip;
    if (w.baseType && WEAPONS[w.baseType] && hero.weapon !== w.baseType) {
      hero.weapon = w.baseType;
      if (!hero.customSlots && (hero.lvl || 1) >= 15) hero.slots = WEAPONS[w.baseType].slots.slice();
      hero.cds = [0, 0, 0, 0, 0, 0];
    }
    const tag = grip === 'dual' ? '2X ' + w.nameEn : (grip === '2h' && !isNativeTwoHand) ? '2H ' + w.nameEn : w.nameEn;
    floater(hero.x, hero.y - 24, tag, PAL.parch1);
    if (typeof save === 'function') save();
    return true;
  }

  /**
   * Compute effective Weapon stats (handling dropped/crafted weapons, Dual-Wield same x2, Mixed Dual-Wield w1+w2, Two-Hand x1.5, & Shields DR).
   */
  function getWeaponProfile(hero) {
    const baseW = WEAPONS[hero.weapon] || WEAPONS.sword;
    const gid = hero.gear && hero.gear.weapon;
    const offId = hero.gear && hero.gear.offhand;
    const grip = (hero.gear && hero.gear.grip) || '1h';
    const item = gid ? WEAPON_ITEMS[gid] : null;
    if (!item) {
      return { ...baseW, atkGripMult: 1.0, defDr: baseW.def || 0 };
    }
    const cap = hero.inst && hero.inst.d && hero.inst.d.lvlCap;
    const scaleBase = wItem => {
      let b = wItem.base;
      if (cap) {
        const reqL = wItem.reqLvl || 0;
        if (reqL > cap) b = Math.max(4, Math.round(b * (cap / reqL) * 0.4));
        else if (b > cap * 1.4) b = Math.round(cap * 1.4);
      }
      return b;
    };

    // Mixed Dual-Wield: "!equip {weapon1} {weapon2}" (two different weapons in main-hand & off-hand!)
    const off = (grip === 'dual' && offId && offId !== gid) ? WEAPON_ITEMS[offId] : null;
    if (off) {
      const baseAtk = scaleBase(item) + scaleBase(off);
      const bothShields = !!(item.isShield && off.isShield);
      // Dual Shields: 1st shield gives 100% DR, 2nd shield gives x0.25 DR!
      const defDr = bothShields
        ? Math.min(0.60, (item.def || 0) + (off.def || 0) * 0.25)
        : Math.min(0.60, (item.def || 0) + (off.def || 0));
      const sealed = !!(hero && (hero._wpnSealT || 0) > 0);
      return {
        n: item.nameEn + '+' + off.nameEn,
        stat: item.stat,
        base: baseAtk,
        mult: item.mult,
      magMult: Math.max(item.magMult || 0, off.magMult || 0),
        spd: Math.round(((item.spd + off.spd) * 0.5) * 100) / 100,
        range: item.range,
        defDr,
        atkGripMult: bothShields ? 0.3 : 1.0,
        isDualShield: bothShields,
        isTwoHandShield: false,
        every3rdDouble: sealed ? null : (item.every3rdDouble || off.every3rdDouble || null),
        alwaysDoubleHit: sealed ? false : !!(item.alwaysDoubleHit || off.alwaysDoubleHit),
        every3rdKnockback: sealed ? null : (item.every3rdKnockback || off.every3rdKnockback || null),
        bleedOnHit: sealed ? null : (item.bleedOnHit || off.bleedOnHit || null),
        armorBreakOnHit: sealed ? null : (item.armorBreakOnHit || off.armorBreakOnHit || null),
        magSkillBonus: sealed ? 0 : ((item.magSkillBonus || 0) + (off.magSkillBonus || 0)),
        dexSkillMultBonus: sealed ? 1.0 : Math.max(item.dexSkillMultBonus || 1.0, off.dexSkillMultBonus || 1.0),
        perfectParryChance: sealed ? 0 : Math.max(item.perfectParryChance || 0, off.perfectParryChance || 0),
        perfectParryStun: sealed ? 0 : Math.max(item.perfectParryStun || 0, off.perfectParryStun || 0),
        skillHealBonus: sealed ? 0 : ((item.skillHealBonus || 0) + (off.skillHealBonus || 0)),
        cdrBonus: sealed ? 0 : ((item.cdrBonus || 0) + (off.cdrBonus || 0)),
        burnOnHit: sealed ? null : (item.burnOnHit || off.burnOnHit || null),
        bonusVsBurn: sealed ? 0 : Math.max(item.bonusVsBurn || 0, off.bonusVsBurn || 0),
        fireSplashOnHit: sealed ? null : (item.fireSplashOnHit || off.fireSplashOnHit || null),
        blazingHolyEffect: sealed ? false : !!(item.blazingHolyEffect || off.blazingHolyEffect),
        blockFireReflect: sealed ? 0 : Math.max(item.blockFireReflect || 0, off.blockFireReflect || 0),
        shieldReflectChance: sealed ? 0 : Math.max(item.shieldReflectChance || 0, off.shieldReflectChance || 0),
        shieldBleedChance: sealed ? 0 : Math.max(item.shieldBleedChance || 0, off.shieldBleedChance || 0),
        shieldBleedDur: sealed ? 0 : Math.max(item.shieldBleedDur || 0, off.shieldBleedDur || 0),
        abyssalTentacleSummon: sealed ? 0 : Math.max(item.abyssalTentacleSummon || 0, off.abyssalTentacleSummon || 0),
        seaKingPullCd: sealed ? 0 : Math.max(item.seaKingPullCd || 0, off.seaKingPullCd || 0),
        runeBlinkBackstabCd: sealed ? 0 : Math.max(item.runeBlinkBackstabCd || 0, off.runeBlinkBackstabCd || 0),
        runeAssimilation: sealed ? false : !!(item.runeAssimilation || off.runeAssimilation),
        infernalBowRamp: sealed ? false : !!(item.infernalBowRamp || off.infernalBowRamp),
        effects: sealed ? null : (item.effects || off.effects || null),
      };
    }

    const isDualShield = (grip === 'dual' && !!item.isShield);
    const isTwoHandShield = (grip === '2h' && !!item.isShield);
    const atkGripMult = isDualShield ? 0.3 : isTwoHandShield ? (item.twoHandAtkMult || 0.5) : (grip === 'dual' ? 2.0 : (grip === '2h' && item.twoHandOk) ? 1.5 : 1.0);
    let defDr = item.def || 0;
    if (isDualShield) defDr = Math.min(0.60, (item.def || 0.20) * 1.25); // Dual Shields: 1st shield 100% + 2nd shield x0.25!
    else if (grip === '1h' && item.id === 'sword') defDr = 0.20; // default sword+shield
    else if (grip === '2h' && item.twoHandDef) defDr += item.twoHandDef; // e.g. 2H 牙棒 -> +5% DR!

    const sealed = !!(hero && (hero._wpnSealT || 0) > 0);
    // Dungeon Gear Sync: scale raw weapon base ATK down to dungeon lvlCap, preserving ALL special effects (unless Weapon Sealed by Boss)!
    const baseAtk = scaleBase(item);
    return {
      n: item.nameEn,
      stat: item.stat,
      base: baseAtk,
      mult: item.mult,
      dexMult: item.dexMult || 0,
      magMult: item.magMult || 0,
      allStatMult: item.allStatMult || 0,
      armorPen: sealed ? 0 : (item.armorPen || 0),
      weaponClass: item.weaponClass || item.baseType,
      ghostCutlass5thShot: sealed ? false : !!item.ghostCutlass5thShot,
      fullSalvoCd: sealed ? 0 : (item.fullSalvoCd || 0),
      soulLanternEffect: sealed ? false : !!item.soulLanternEffect,
      plagueVenomChance: sealed ? 0 : (item.plagueVenomChance || 0),
      plagueWeakenChance: sealed ? 0 : (item.plagueWeakenChance || 0),
      bansheeSummonSilenceChance: sealed ? 0 : (item.bansheeSummonSilenceChance || 0),
      executeThreshold: sealed ? 0 : (item.executeThreshold || 0),
      executeBonus: sealed ? 0 : (item.executeBonus || 0),
      lowHpBoneShield: sealed ? false : !!item.lowHpBoneShield,
      spd: item.spd,
      range: item.range,
      defDr,
      atkGripMult,
      isDualShield,
      isTwoHandShield,
      every3rdDouble: sealed ? null : (item.every3rdDouble || null),
      alwaysDoubleHit: sealed ? false : !!item.alwaysDoubleHit,
      every3rdKnockback: sealed ? null : (item.every3rdKnockback || null),
      bleedOnHit: sealed ? null : (item.bleedOnHit || null),
      armorBreakOnHit: sealed ? null : (item.armorBreakOnHit || null),
      magSkillBonus: sealed ? 0 : (item.magSkillBonus || 0),
      dexSkillMultBonus: sealed ? 1.0 : (item.dexSkillMultBonus || 1.0),
      perfectParryChance: sealed ? 0 : (item.perfectParryChance || 0),
      perfectParryStun: sealed ? 0 : (item.perfectParryStun || 0),
      skillHealBonus: sealed ? 0 : (item.skillHealBonus || 0),
      cdrBonus: sealed ? 0 : (item.cdrBonus || 0),
      corruptMagConvert: sealed ? 0 : (item.corruptMagConvert || 0),
      corruptRangeRoot: sealed ? null : (item.corruptRangeRoot || null),
      skillSlowPct: sealed ? 0 : (item.skillSlowPct || 0),
      berserkEffect: sealed ? false : !!item.berserkEffect,
      burnOnHit: sealed ? null : (item.burnOnHit || null),
      bonusVsBurn: sealed ? 0 : (item.bonusVsBurn || 0),
      fireSplashOnHit: sealed ? null : (item.fireSplashOnHit || null),
      blazingHolyEffect: sealed ? false : !!item.blazingHolyEffect,
      blockFireReflect: sealed ? 0 : (item.blockFireReflect || 0),
      shieldReflectChance: sealed ? 0 : (item.shieldReflectChance || 0),
      shieldBleedChance: sealed ? 0 : (item.shieldBleedChance || 0),
      shieldBleedDur: sealed ? 0 : (item.shieldBleedDur || 0),
      abyssalTentacleSummon: sealed ? 0 : (item.abyssalTentacleSummon || 0),
      seaKingPullCd: sealed ? 0 : (item.seaKingPullCd || 0),
      runeBlinkBackstabCd: sealed ? 0 : (item.runeBlinkBackstabCd || 0),
      runeAssimilation: sealed ? false : !!item.runeAssimilation,
      infernalBowRamp: sealed ? false : !!item.infernalBowRamp,
      effects: sealed ? null : (item.effects || null),
    };
  }

  /** Total armor/gear/accessory stat bonuses + active set bonuses + boss-race damage bonuses (effects never scale down in Lv-sync!). */
  function gearBonus(hero) {
    const out = { atk: 0, def: 0, hp: 0, str: 0, dex: 0, mag: 0, fth: 0, dr: 0, cdrBonus: 0, skillDmgBonus: 0, hitDashPx: 0, poisonOnHit: 0, firstStrikeMult: 1.0, healMult: 1.0, regenPct: 0, onHitFlatHeal: 0, onHitHealPct: 0, healGrantDrPct: 0, debuffCleanseExceed2Cd: 0, citrusCleanseCd: 0, citrusHealPct: 0, lowHpShieldPct: 0, lowHpShieldCd: 60, mainStatMult: 1.0, captainTeamAura: false, saplingAuraSet: false, thornReflect: 0, meleeRootChance: 0, meleeRootDur: 0, rangedBlockChance: 0, crystalOverload: false, burnRes: 0, magmaPrimeHits: 0, seaOreMissChance: 0, debuffDurMult: 1.0, magDefShredOnHit: 0, seaLordAuraStack: false, moveSpeedBonus: 0, hastePct: 0, basicAtkBonus: 0, dotDmgRed: 0, pirateFrenzySet: false, phantomShroudSet: false, bossBasicBonus: 0, fireTerrainImmune: false, scorchMarkOnHit: false, retaliateBurnVuln: null, raceDmg: {} };
    if (!hero || !hero.gear) return out;
    if ((hero.coolingTonicT || 0) > 0) out.def += 25;
    // Flat DEF & stat bonuses from equipped weapon / shield (e.g. Sea Ore Shield +25 DEF, Rune Dagger +8 MAG)
    for (const wk of [hero.gear.weapon, hero.gear.offhand]) {
      const wd = wk && WEAPON_ITEMS[wk];
      if (wd && wd.flatDef) out.def += wd.flatDef;
      if (wd && wd.bonusMag) out.mag += wd.bonusMag;
    }
    const setCounts = {};
    const cap = hero.inst && hero.inst.d && hero.inst.d.lvlCap;
    for (const slot of ['head', 'body', 'legs', 'accessory']) {
      const id = hero.gear[slot];
      if (!id) continue;
      const recDef = RECIPES[id] || null;
      const itemDef = (slot === 'accessory') ? (ACCESSORY_ITEMS[id] || null) : (ARMOR_ITEMS[id] || null);
      if (!recDef && !itemDef) continue;
      const r = {
        ...(recDef || {}),
        ...(itemDef || {}),
        bonus: { ...((recDef && recDef.bonus) || {}), ...((itemDef && itemDef.bonus) || {}) },
      };
      if (r.bonus && Object.keys(r.bonus).length) {
        const sc = (cap && r.reqLvl && r.reqLvl > cap) ? (cap / r.reqLvl) : 1.0;
        out.atk += Math.round((r.bonus.atk || 0) * sc);
        out.def += Math.round((r.bonus.def || 0) * sc);
        out.hp += Math.round((r.bonus.hp || 0) * sc);
        // Stat bonuses (e.g. +3 DEX on Goblin Archer Hat, +3 MAG on Wizard Robe) preserved as item perks!
        out.str += r.bonus.str || 0;
        out.dex += r.bonus.dex || 0;
        out.mag += r.bonus.mag || 0;
        out.fth += r.bonus.fth || 0;
      }
      if (r.adaptiveTopStats && hero && hero.stats) {
        // Spectral Captain Tricorne: Main Stat + Sub Stat +2; if top 3 stats have equal points, all 3 stats +1!
        const bs = (hero._preSync && hero._preSync.stats) ? hero._preSync.stats : hero.stats;
        const ranked = ['str', 'dex', 'mag', 'fth'].map(k => ({ k, v: bs[k] || 5 })).sort((a, b) => b.v - a.v);
        if (ranked[0].v === ranked[1].v && ranked[1].v === ranked[2].v) {
          out[ranked[0].k] += 1; out[ranked[1].k] += 1; out[ranked[2].k] += 1;
        } else {
          out[ranked[0].k] += 2; out[ranked[1].k] += 2;
        }
      }
      if (r.hastePct) out.hastePct += r.hastePct;
      if (r.basicAtkBonus) out.basicAtkBonus += r.basicAtkBonus;
      if (r.dotDmgRed) out.dotDmgRed = Math.max(out.dotDmgRed, r.dotDmgRed);
      if (r.citrusCleanseCd) { out.citrusCleanseCd = out.citrusCleanseCd > 0 ? Math.min(out.citrusCleanseCd, r.citrusCleanseCd) : r.citrusCleanseCd; out.citrusHealPct = Math.max(out.citrusHealPct, r.citrusHealPct || 0.08); }
      if (r.dr) out.dr += r.dr;
      if (r.cdrBonus) out.cdrBonus += r.cdrBonus;
      if (r.skillDmgBonus) out.skillDmgBonus += r.skillDmgBonus;
      if (r.thornReflect) out.thornReflect = Math.max(out.thornReflect, r.thornReflect);
      if (r.poisonOnHit) out.poisonOnHit = Math.max(out.poisonOnHit, r.poisonOnHit);
      if (r.firstStrikeMult) out.firstStrikeMult = Math.max(out.firstStrikeMult, r.firstStrikeMult);
      if (r.healMult) out.healMult *= r.healMult;
      if (r.regenPct) out.regenPct += r.regenPct;
      if (r.onHitHealPct) out.onHitHealPct += r.onHitHealPct;
      if (r.healGrantDrPct) out.healGrantDrPct = Math.max(out.healGrantDrPct, r.healGrantDrPct);
      if (r.debuffCleanseExceed2Cd) out.debuffCleanseExceed2Cd = out.debuffCleanseExceed2Cd > 0 ? Math.min(out.debuffCleanseExceed2Cd, r.debuffCleanseExceed2Cd) : r.debuffCleanseExceed2Cd;
      if (r.lowHpShieldPct) { out.lowHpShieldPct = Math.max(out.lowHpShieldPct, r.lowHpShieldPct); out.lowHpShieldCd = r.lowHpShieldCd || 60; }
      if (r.fireTerrainImmune) out.fireTerrainImmune = true;
      if (r.toxicTerrainImmune) out.toxicPoolImmune = true;
      if (r.plagueDebuffDurMult) out.plagueDebuffDurMult = Math.min(out.plagueDebuffDurMult || 1.0, r.plagueDebuffDurMult);
      if (r.executeThresholdRed) out.executeThresholdRed = Math.max(out.executeThresholdRed || 0, r.executeThresholdRed);
      if (r.soulDevourRing) out.soulDevourRing = true;
      if (r.blackKnightSummon) out.blackKnightSummon = true;
      if (r.scorchMarkOnHit) out.scorchMarkOnHit = true;
      if (r.retaliateBurnVuln) out.retaliateBurnVuln = r.retaliateBurnVuln;
      if (r.magDefShredOnHit) out.magDefShredOnHit = Math.max(out.magDefShredOnHit, r.magDefShredOnHit);
      if (r.moveSpeedBonus) out.moveSpeedBonus += r.moveSpeedBonus;
      if (r.luckDropChance) out.luckDropChance = (out.luckDropChance || 0) + r.luckDropChance;
      if (r.murlocDmgRed) out.murlocDmgRed = Math.max(out.murlocDmgRed || 0, r.murlocDmgRed);
      if (r.autoCleanseCd) out.autoCleanseCd = Math.min(out.autoCleanseCd || 999, r.autoCleanseCd);
      if (r.hitRootChance) { out.hitRootChance = Math.max(out.hitRootChance || 0, r.hitRootChance); out.hitRootDur = Math.max(out.hitRootDur || 0, r.hitRootDur || 1.5); }
      if (r.lowHpHealPct) { out.lowHpHealPct = Math.max(out.lowHpHealPct || 0, r.lowHpHealPct); out.lowHpHealCd = r.lowHpHealCd || 45; }
      if (r.raceBonus && r.raceBonus.race && r.raceBonus.pct) {
        out.raceDmg[r.raceBonus.race] = (out.raceDmg[r.raceBonus.race] || 0) + r.raceBonus.pct;
      }
      if (r.set) setCounts[r.set] = (setCounts[r.set] || 0) + 1;
      if (r.setGroup && r.setGroup !== r.set) setCounts[r.setGroup] = (setCounts[r.setGroup] || 0) + 1;
    }
    for (const [setId, cnt] of Object.entries(setCounts)) {
      const sb = SET_BONUSES[setId];
      if (sb && cnt >= sb.reqPieces) {
        if (sb.thornReflect) out.thornReflect = Math.max(out.thornReflect, sb.thornReflect);
        if (sb.mainStatMult) out.mainStatMult = Math.max(out.mainStatMult, sb.mainStatMult);
        if (sb.flatDef) out.def += sb.flatDef;
        if (sb.dr) out.dr += sb.dr;
        if (sb.skillDmgBonus) out.skillDmgBonus += sb.skillDmgBonus;
        if (sb.hitDashPx) out.hitDashPx = Math.max(out.hitDashPx, sb.hitDashPx);
        if (sb.teamAuraAtkDef) out.captainTeamAura = true;
        if (sb.meleeRootChance) { out.meleeRootChance = Math.max(out.meleeRootChance, sb.meleeRootChance); out.meleeRootDur = Math.max(out.meleeRootDur, sb.meleeRootDur || 1.0); }
        if (sb.rangedBlockChance) out.rangedBlockChance = Math.max(out.rangedBlockChance, sb.rangedBlockChance);
        if (sb.crystalOverload) out.crystalOverload = true;
        if (sb.saplingAuraSet) out.saplingAuraSet = true;
        if (sb.onHitFlatHeal) out.onHitFlatHeal += sb.onHitFlatHeal;
        if (sb.regenPct) out.regenPct += sb.regenPct;
        if (sb.burnRes) out.burnRes = Math.max(out.burnRes, sb.burnRes);
        if (sb.magmaPrimeHits) out.magmaPrimeHits = sb.magmaPrimeHits;
        if (sb.seaOreMissChance) out.seaOreMissChance = Math.max(out.seaOreMissChance, sb.seaOreMissChance);
        if (sb.debuffDurMult) out.debuffDurMult = Math.min(out.debuffDurMult, sb.debuffDurMult);
        if (sb.seaLordAuraStack) out.seaLordAuraStack = true;
        if (sb.skillReflectPct) out.skillReflectPct = Math.max(out.skillReflectPct || 0, sb.skillReflectPct);
        if (sb.purifiedSaplingAura) { out.saplingAuraSet = true; out.purifiedSaplingAura = Math.max(out.purifiedSaplingAura || 0, sb.purifiedSaplingAura); }
        if (sb.defShredRes) out.defShredRes = Math.max(out.defShredRes || 0, sb.defShredRes);
        if (sb.pirateFrenzySet) out.pirateFrenzySet = true;
        if (sb.phantomShroudSet) out.phantomShroudSet = true;
        if (sb.bossBasicBonus) out.bossBasicBonus += sb.bossBasicBonus;
        if (sb.bonusVsPoisonBleed) out.bonusVsPoisonBleed = (out.bonusVsPoisonBleed || 0) + sb.bonusVsPoisonBleed;
        if (sb.toxicTerrainImmune) out.toxicPoolImmune = true;
        if (sb.onHitHealCut) out.onHitHealCut = Math.max(out.onHitHealCut || 0, sb.onHitHealCut);
      }
    }
    return out;
  }

  function tickPotion(hero, dt) {
    if (!hero) return;
    hero.potionCd = Math.max(0, (hero.potionCd || 0) - dt);
    if (!alive(hero)) { hero.potHotT = 0; return; }
    if (hero.potHotT > 0) {
      const mhp = maxHp(hero);
      const step = Math.min(dt, hero.potHotT);
      hero.potHotT -= step;
      const hm = gearBonus(hero).healMult || 1.0; // Independent x1.05 from Slime King Necklace!
      hero.potHotAcc = (hero.potHotAcc || 0) + (mhp * (hero.potHotPct || 0.10) * hm / (hero.potHotDur || 10.0)) * step;
      if (hero.potHotAcc >= 1) {
        const amt = Math.floor(hero.potHotAcc);
        hero.potHotAcc -= amt;
        hero.hp = Math.min(mhp, hero.hp + amt);
      }
    }
  }

  function tryUsePotion(hero) {
    if (!hero || !alive(hero) || (hero.potionCd || 0) > 0) return false;
    const pid = autoEquipPotion(hero);
    if (!pid || (hero.inv[pid] || 0) <= 0) return false;
    const pot = potionDef(pid);
    if (!pot) return false;

    const hi = hero.slots.findIndex(id => SKILLS[id] && SKILLS[id].kind === 'heal');
    if (hi >= 0 && hero.cds[hi] <= 0 && hero.stats[SKILLS[hero.slots[hi]].stat] >= SKILLS[hero.slots[hi]].req) {
      return false;
    }

    let target = null;
    if (hero.throwPotToParty && hero.group && hero.group.members.length >= 2) {
      const pct = U.clamp(hero.teamHealPct ?? 50, 1, 99) / 100;
      const mates = hero.group.members.map(k => S.heroes.get(k))
        .filter(o => o && o !== hero && o.active && alive(o) && sameZone(hero, o) && U.dist(hero.x, hero.y, o.x, o.y) <= 95 && (o.potHotT || 0) <= 0 && o.hp < maxHp(o) * pct)
        .sort((a, b) => a.hp / maxHp(a) - b.hp / maxHp(b));
      target = mates[0] || null;
      // Allied summons can also be healed by potions!
      if (!target && typeof SUMMONS !== 'undefined') {
        const hurtS = SUMMONS.alliesFor(hero).filter(s => U.dist(hero.x, hero.y, s.x, s.y) <= 95 && (s.potHotT || 0) <= 0 && s.hp < s.max * pct)
          .sort((a, b) => a.hp / a.max - b.hp / b.max);
        target = hurtS[0] || null;
      }
      if (!target && (hero.potHotT || 0) <= 0 && hero.hp < maxHp(hero) * pct) target = hero;
    } else {
      // Drink potion when HP drops below 50% (default basic potion first, or player's !pot preference)
      if ((hero.potHotT || 0) <= 0 && hero.hp < maxHp(hero) * 0.50) target = hero;
      else if (typeof SUMMONS !== 'undefined') {
        const hurtS = SUMMONS.ownedBy(hero).filter(s => U.dist(hero.x, hero.y, s.x, s.y) <= 95 && (s.potHotT || 0) <= 0 && s.hp < s.max * 0.50);
        target = hurtS[0] || null;
      }
    }

    if (!target) return false;
    hero.inv[pid] -= 1;
    hero.potionCd = POTION_SHARED_CD;
    autoEquipPotion(hero);
    // Optional instant heal burst (e.g., Superior Healing Potion: instant +25% Max HP + 10% over 10s!)
    if (pot.instantHealPct > 0) {
      const tMax = (typeof maxHp === 'function' && target.stats) ? maxHp(target) : (target.max || target.maxHp || 100);
      const hm = (target.stats && typeof gearBonus === 'function') ? (gearBonus(target).healMult || 1.0) : 1.0;
      const instAmt = Math.max(1, Math.round(tMax * pot.instantHealPct * hm));
      target.hp = Math.min(tMax, target.hp + instAmt);
    }
    if (target.stats && typeof gearBonus === 'function') {
      const tGb = gearBonus(target);
      if (tGb.healGrantDrPct > 0) target._tidalDrReady = Math.max(target._tidalDrReady || 0, tGb.healGrantDrPct);
    }
    target.potHotT = pot.durationSec;
    target.potHotDur = pot.durationSec;
    target.potHotPct = pot.healPct;
    target.potHotAcc = 0;

    S.curZone = target.inst || null;
    const pctNum = Math.round((pot.healPct || 0.10) * 100);
    const durNum = Math.round(pot.durationSec || 10);
    const instNum = pot.instantHealPct ? Math.round(pot.instantHealPct * 100) : 0;
    const tag = instNum ? `+${instNum}% & +${pctNum}%/${durNum}S` : `+${pctNum}%/${durNum}S`;
    floater(target.x, target.y - 22, target === hero ? `POTION (${tag})` : `THROW POT (${tag})!`, '#66f0a8');
    S.curZone = null;
    return true;
  }

  function listRecipes() { return Object.entries(RECIPES).map(([id, r]) => ({ id, ...r })); }

  function command(hero, cmd, arg) {
    if (cmd === 'craft') {
      if (!arg.length) {
        const names = Object.values(RECIPES).map(r => r.nameEn).join(', ');
        floater(hero.x, hero.y - 24, names || 'NO RECIPES', PAL.parch2);
        return true;
      }
      const last = arg[arg.length - 1].toLowerCase().replace(/^[x×*]/, '');
      const hasQty = arg.length > 1 && (last === 'all' || /^\d+$/.test(last));
      const qtyArg = hasQty ? last : 1;
      const itemQuery = (hasQty ? arg.slice(0, -1) : arg).join(' ');
      craft(hero, itemQuery, qtyArg);
      return true;
    }
    if (cmd === 'pot' || cmd === 'potion' || cmd === '藥水') {
      return setPotionPref(hero, arg.join(' '));
    }
    if (cmd === 'recipes') {
      const names = Object.values(RECIPES).slice(0, 5).map(r => r.nameEn || r.nameZh).join(', ');
      floater(hero.x, hero.y - 24, names || 'NO RECIPES YET', PAL.parch2);
      return true;
    }
    return false;
  }

  return {
    POTION_SHARED_CD, POTION_ITEMS, WEAPON_ITEMS, ARMOR_ITEMS, ACCESSORY_ITEMS, SET_BONUSES, RECIPES,
    findWeaponItem, findAccessoryItem, findRecipe, maxCraftable, canCraft,
    autoEquipPotion, setPotionPref, craft, equipCommand, getWeaponProfile, gearBonus,
    armorScore, weaponScore, processAutoGear, autoCraftAndEquip,
    tickPotion, tryUsePotion, listRecipes, command,
  };
})();