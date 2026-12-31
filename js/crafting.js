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
  const WEAPON_ITEMS = {
    // Starter basic items (always available without needing inv copies)
    sword:      { nameZh: '劍',     nameEn: 'SWORD',      aliases: ['劍', '單手劍', '1hsword'],     baseType: 'sword',   stat: 'str', base: 3,  mult: 1.0, spd: 1.0,  range: 12, def: 0,    free: true, dualOk: true,  twoHandOk: true, icon: 'assets/weapons/1h/1h_sword_iron.png' },
    shield:     { nameZh: '盾',     nameEn: 'SHIELD',     aliases: ['盾', '盾牌'],                  baseType: 'sword',   stat: 'str', base: 2,  mult: 0.6, spd: 1.1,  range: 10, def: 0.20, free: true, dualOk: true,  twoHandOk: true, isShield: true, icon: 'assets/weapons/shield/shield_iron.png' },
    staff:      { nameZh: '法杖',   nameEn: 'STAFF',      aliases: ['杖', '法杖', 'wand'],          baseType: 'staff',   stat: 'mag', base: 3,  mult: 1.1, spd: 1.4,  range: 62, def: 0,    free: true, dualOk: true,  twoHandOk: true, icon: 'assets/weapons/staff/staff_wood.png' },
    bow:        { nameZh: '弓',     nameEn: 'BOW',        aliases: ['弓'],                          baseType: 'bow',     stat: 'dex', base: 3,  mult: 1.0, spd: 1.15, range: 72, def: 0,    free: true, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_wood.png' },
    twohand:    { nameZh: '雙手劍', nameEn: 'TWO-HAND',   aliases: ['雙手劍', '大劍', '2h', 'two-hand', 'greatsword'], baseType: 'twohand', stat: 'str', base: 5, mult: 1.6, spd: 1.7, range: 14, def: 0, free: true, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_iron.png' },

    // Dropped & Crafted Weapons
    wood_club:  { nameZh: '木棍',   nameEn: 'WOOD CLUB',  aliases: ['木棍', 'woodclub', 'club'],    baseType: 'sword',   stat: 'str', base: 6,  mult: 1.0, spd: 1.0,  range: 12, def: 0,    free: false, dualOk: true, twoHandOk: true, icon: 'assets/materials/wood_club.png' },
    bone_hand:  { nameZh: '骨手',   nameEn: 'BONE HAND',  aliases: ['骨手', 'bonehand'],            baseType: 'sword',   stat: 'str', base: 15, mult: 1.1, spd: 0.7,  range: 15, def: 0,    free: false, dualOk: true, twoHandOk: true, icon: 'assets/materials/bone_hand.png' },
    tooth_club: { nameZh: '牙棒',   nameEn: 'TOOTH CLUB', aliases: ['牙棒', 'toothclub', 'fangclub'], baseType: 'sword', stat: 'str', base: 20, mult: 1.2, spd: 0.8,  range: 12, def: 0,    free: false, dualOk: true, twoHandOk: true, twoHandDef: 0.05, icon: 'assets/materials/tooth_club.png' },
    // Lv.15 Crafted Bone Weapons
    bone_bow: {
      nameZh: '骨弓', nameEn: 'BONE BOW',
      aliases: ['骨弓', 'bone bow', 'bonebow', 'lv15骨弓'],
      baseType: 'bow', stat: 'dex', reqLvl: 15, base: 16, mult: 1.05, spd: 1.08, range: 50, def: 0,
      free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_bone.png',
      every3rdKnockback: { dist: 10, cd: 10.0 }, // Every 3rd attack knocks enemy back 10px (10s CD)!
    },
    bone_sword: {
      nameZh: '骨劍', nameEn: 'BONE SWORD',
      aliases: ['骨劍', 'bone sword', 'bonesword', 'lv15骨劍'],
      baseType: 'sword', stat: 'str', reqLvl: 15, base: 17, mult: 1.15, spd: 0.90, range: 13, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/1h/1h_sword_bone.png',
      bleedOnHit: { chance: 0.05, dur: 3.0, pctMaxHp: 0.01 }, // 5% on hit -> Bleed 3s (extendable), -1% Max HP/s!
    },
    bone_shield: {
      nameZh: '骨盾', nameEn: 'BONE SHIELD',
      aliases: ['骨盾', 'bone shield', 'boneshield', 'lv15骨盾'],
      baseType: 'sword', stat: 'str', reqLvl: 15, base: 11, mult: 0.75, spd: 1.05, range: 11, def: 0.15,
      free: false, dualOk: true, twoHandOk: true, isShield: true, icon: 'assets/weapons/shield/shield_bone.png',
    },
    bone_staff: {
      nameZh: '骨頭杖', nameEn: 'BONE STAFF',
      aliases: ['骨頭杖', '骨杖', 'bone staff', 'bonestaff', 'lv15骨頭杖'],
      baseType: 'staff', stat: 'mag', reqLvl: 15, base: 16, mult: 1.15, spd: 1.30, range: 64, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/staff/staff_bone.png',
      periodicSummon: { interval: 10.0, kind: 'skeleton', maxAlive: 3 }, // Every 10s summons 1 normal skeleton (lv = equipping player's level, max 3)!
    },
    // Boss Drop Weapons
    skeleton_king_staff: {
      nameZh: '骷髏王法杖', nameEn: 'SKELETON KING STAFF',
      aliases: ['骷髏王法杖', 'skeleton king staff', 'skeleton staff', 'skel staff'],
      baseType: 'staff', stat: 'mag', reqLvl: 20, base: 28, mult: 1.50, spd: 1.25, range: 68, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/staff/staff_skeleton_king.png',
      summonEffect: { chance: 0.05, race: 'skeleton' },
    },
    // Goblin Forest Exclusive Dropped Weapons
    lv20_bow: {
      nameZh: '20級弓', nameEn: 'LV20 BOW',
      aliases: ['20級弓', 'lv20 bow', 'lv20_bow'],
      baseType: 'bow', stat: 'dex', reqLvl: 20, base: 22, mult: 1.1, spd: 1.05, range: 78, def: 0,
      free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_lv20.png',
    },
    goblin_shortbow: {
      nameZh: '哥布林短弓', nameEn: 'GOBLIN SHORTBOW',
      aliases: ['哥布林短弓', 'goblin shortbow', 'shortbow'],
      baseType: 'bow', stat: 'dex', reqLvl: 25, base: 26, mult: 1.1, spd: 0.78, range: 64, def: 0,
      free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_goblin_short.png',
      every3rdDouble: { cd: 3.0 }, // Every 3rd attack counts as 2 attacks (3s CD)!
    },
    goblin_staff: {
      nameZh: '哥布林法杖', nameEn: 'GOBLIN STAFF',
      aliases: ['哥布林法杖', 'goblin staff'],
      baseType: 'staff', stat: 'mag', reqLvl: 22, base: 24, mult: 1.25, spd: 1.30, range: 66, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/staff/staff_goblin.png',
    },
    goblin_guard_shield: {
      nameZh: '哥布林盾衛盾', nameEn: 'GUARD SHIELD',
      aliases: ['哥布林盾衛盾', 'guard shield', 'goblin shield'],
      baseType: 'sword', stat: 'str', reqLvl: 25, base: 14, mult: 0.9, spd: 1.05, range: 11, def: 0.28,
      free: false, dualOk: true, twoHandOk: true, isShield: true, icon: 'assets/weapons/shield/shield_goblin_guard.png',
    },
    goblin_captain_greatsword: {
      nameZh: '哥布林隊長長劍', nameEn: 'CAPTAIN SWORD',
      aliases: ['哥布林隊長長劍', '隊長長劍', 'captain sword', 'captain greatsword'],
      baseType: 'twohand', stat: 'str', reqLvl: 35, base: 46, mult: 1.85, spd: 1.50, range: 17, def: 0,
      free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_goblin_captain.png',
    },
    goblin_daggers: {
      nameZh: '哥布林雙刀', nameEn: 'GOBLIN DAGGERS',
      aliases: ['哥布林雙刀', '雙刀', 'goblin daggers', 'daggers', 'goblin_daggers'],
      baseType: 'sword', stat: 'dex', reqLvl: 25, base: 20, mult: 1.05, spd: 0.90, range: 13, def: 0,
      free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/1h/1h_goblin_daggers.png',
      alwaysDoubleHit: true, // Every basic attack counts as 2 hits! (stats placeholder — ready to tune)
    },
    goblin_holy_staff: {
      nameZh: '哥布林聖杖', nameEn: 'GOBLIN HOLY STAFF',
      aliases: ['哥布林聖杖', '聖杖', 'goblin holy staff', 'holy staff', 'goblin_holy_staff'],
      baseType: 'staff', stat: 'fth', reqLvl: 25, base: 22, mult: 1.20, spd: 1.30, range: 64, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/staff/staff_goblin_holy.png',
      skillHealBonus: 0.05, // Skill HP healing +5%
      cdrBonus: 0.05,       // Skill CD -5% (stats placeholder — ready to tune)
    },
    // Ironpeak Mine Mountain Dropped Weapons
    miner_pickaxe: {
      nameZh: '礦工十字鎬', nameEn: 'MINER PICKAXE',
      aliases: ['礦工十字鎬', '十字鎬', 'miner pickaxe', 'pickaxe'],
      baseType: 'sword', stat: 'str', reqLvl: 22, base: 24, mult: 1.20, spd: 0.95, range: 13, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/1h/1h_miner_pickaxe.png',
    },
    // Ironpeak Cavern 3-Boss Raid Weapons
    dreadbore_axe: {
      nameZh: '噬岩戰斧', nameEn: 'DREADBORE AXE',
      aliases: ['噬岩戰斧', 'dreadbore axe', 'dreadbore_axe'],
      baseType: 'sword', stat: 'str', reqLvl: 35, base: 38, mult: 1.35, spd: 1.05, range: 14, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/1h/1h_dreadbore_axe.png',
      armorBreakOnHit: { chance: 0.10, dur: 5.0 }, // 10% on-hit: enemy DEF -15% (5s)!
    },
    amethyst_conductor_staff: {
      nameZh: '紫晶雷核法杖', nameEn: 'AMETHYST CONDUCTOR STAFF',
      aliases: ['紫晶雷核法杖', '雷核法杖', 'amethyst conductor staff', 'amethyst_conductor_staff'],
      baseType: 'staff', stat: 'mag', reqLvl: 38, base: 42, mult: 1.35, spd: 1.25, range: 70, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/staff/staff_amethyst_conductor.png',
      magSkillBonus: 0.20, // +20% bonus arcane lightning damage on MAG skills!
    },
    mithril_staff: {
      nameZh: '秘銀杖', nameEn: 'MITHRIL STAFF',
      aliases: ['秘銀杖', '秘銀法杖', 'mithril staff', 'mithrilstaff'],
      baseType: 'staff', stat: 'fth', reqLvl: 32, base: 34, mult: 1.30, spd: 1.25, range: 68, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/staff/staff_mithril.png',
    },
    carapace_shield: {
      nameZh: '甲殼盾', nameEn: 'CARAPACE SHIELD',
      aliases: ['甲殼盾', '蜘蛛甲殼盾', 'carapace shield', 'carapaceshield'],
      baseType: 'sword', stat: 'str', reqLvl: 29, base: 26, mult: 1.0, spd: 1.15, range: 12, def: 0.25,
      free: false, dualOk: true, twoHandOk: true, isShield: true, icon: 'assets/weapons/shield/shield_carapace.png',
      perfectParryChance: 0.12, perfectParryStun: 1.0, // 12% Perfect Parry -> negate hit + 1s stun!
    },
    spider_fang_dagger: {
      nameZh: '蜘蛛牙飛刀', nameEn: 'SPIDER FANG DAGGER',
      aliases: ['蜘蛛牙飛刀', '蜘蛛飛刀', 'spider fang dagger', 'fang dagger'],
      baseType: 'sword', stat: 'dex', reqLvl: 33, base: 32, mult: 1.25, spd: 0.50, range: 48, def: 0,
      free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/1h/1h_spider_fang_dagger.png',
      dexSkillMultBonus: 1.50, // DEX active skill damage x1.5!
    },
    spider_fang_bow: {
      nameZh: '蜘蛛牙弓', nameEn: 'SPIDER FANG BOW',
      aliases: ['蜘蛛牙弓', '蜘蛛弓', 'spider fang bow', 'fang bow'],
      baseType: 'bow', stat: 'dex', reqLvl: 33, base: 36, mult: 1.30, spd: 0.98, range: 78, def: 0,
      free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_spider_fang.png',
      dexSkillMultBonus: 1.50, // DEX active skill damage x1.5!
    },
    // ---- Registered Weapon Assets (No Crafting Recipes Opened Yet) ----
    wood_sword:        { nameZh: '木劍',         nameEn: 'WOOD SWORD',        aliases: ['木劍', 'wood sword'],        baseType: 'sword',   stat: 'str', reqLvl: 5,  base: 8,  mult: 1.00, spd: 1.00, range: 12, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_wood.png' },
    stone_sword:       { nameZh: '石劍',         nameEn: 'STONE SWORD',       aliases: ['石劍', 'stone sword'],       baseType: 'sword',   stat: 'str', reqLvl: 10, base: 12, mult: 1.05, spd: 1.00, range: 12, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_stone.png' },
    iron_sword:        { nameZh: '鐵劍',         nameEn: 'IRON SWORD',        aliases: ['鐵劍', 'iron sword'],        baseType: 'sword',   stat: 'str', reqLvl: 15, base: 18, mult: 1.12, spd: 0.96, range: 13, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_iron.png' },
    diamond_sword:     { nameZh: '鑽石劍',       nameEn: 'DIAMOND SWORD',     aliases: ['鑽石劍', 'diamond sword'],   baseType: 'sword',   stat: 'str', reqLvl: 35, base: 36, mult: 1.32, spd: 0.92, range: 14, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_diamond.png' },
    wood_2h:           { nameZh: '木大劍',       nameEn: 'WOOD GREATSWORD',   aliases: ['木大劍'],                    baseType: 'twohand', stat: 'str', reqLvl: 5,  base: 12, mult: 1.55, spd: 1.65, range: 15, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_wood.png' },
    stone_2h:          { nameZh: '石大劍',       nameEn: 'STONE GREATSWORD',  aliases: ['石大劍'],                    baseType: 'twohand', stat: 'str', reqLvl: 10, base: 18, mult: 1.60, spd: 1.65, range: 15, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_stone.png' },
    iron_2h:           { nameZh: '鐵大劍',       nameEn: 'IRON GREATSWORD',   aliases: ['鐵大劍'],                    baseType: 'twohand', stat: 'str', reqLvl: 15, base: 26, mult: 1.68, spd: 1.60, range: 16, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_iron.png' },
    diamond_2h:        { nameZh: '鑽石大劍',     nameEn: 'DIAMOND GREATSWORD',aliases: ['鑽石大劍'],                  baseType: 'twohand', stat: 'str', reqLvl: 35, base: 48, mult: 1.85, spd: 1.52, range: 17, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_diamond.png' },
    stone_bow:         { nameZh: '石弓',         nameEn: 'STONE BOW',         aliases: ['石弓'],                      baseType: 'bow',     stat: 'dex', reqLvl: 10, base: 12, mult: 1.02, spd: 1.12, range: 72, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_stone.png' },
    iron_bow:          { nameZh: '鐵弓',         nameEn: 'IRON BOW',          aliases: ['鐵弓'],                      baseType: 'bow',     stat: 'dex', reqLvl: 15, base: 18, mult: 1.08, spd: 1.08, range: 74, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_iron.png' },
    diamond_bow:       { nameZh: '鑽石弓',       nameEn: 'DIAMOND BOW',       aliases: ['鑽石弓'],                    baseType: 'bow',     stat: 'dex', reqLvl: 35, base: 40, mult: 1.30, spd: 1.00, range: 80, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_diamond.png' },
    stone_staff:       { nameZh: '石杖',         nameEn: 'STONE STAFF',       aliases: ['石杖'],                      baseType: 'staff',   stat: 'mag', reqLvl: 10, base: 12, mult: 1.12, spd: 1.35, range: 64, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_stone.png' },
    iron_staff:        { nameZh: '鐵法杖',       nameEn: 'IRON STAFF',        aliases: ['鐵法杖'],                    baseType: 'staff',   stat: 'mag', reqLvl: 15, base: 18, mult: 1.18, spd: 1.32, range: 66, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_iron.png' },
    diamond_staff:     { nameZh: '鑽石法杖',     nameEn: 'DIAMOND STAFF',     aliases: ['鑽石法杖'],                  baseType: 'staff',   stat: 'mag', reqLvl: 35, base: 38, mult: 1.35, spd: 1.25, range: 70, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_diamond.png' },
    wood_shield:       { nameZh: '木盾',         nameEn: 'WOOD SHIELD',       aliases: ['木盾'],                      baseType: 'sword',   stat: 'str', reqLvl: 5,  base: 6,  mult: 0.65, spd: 1.10, range: 10, def: 0.14, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_wood.png' },
    stone_shield:      { nameZh: '石盾',         nameEn: 'STONE SHIELD',      aliases: ['石盾'],                      baseType: 'sword',   stat: 'str', reqLvl: 10, base: 9,  mult: 0.70, spd: 1.10, range: 10, def: 0.18, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_stone.png' },
    iron_shield:       { nameZh: '鐵盾',         nameEn: 'IRON SHIELD',       aliases: ['鐵盾'],                      baseType: 'sword',   stat: 'str', reqLvl: 15, base: 14, mult: 0.80, spd: 1.08, range: 11, def: 0.22, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_iron.png' },
    diamond_shield:    { nameZh: '鑽石盾',       nameEn: 'DIAMOND SHIELD',    aliases: ['鑽石盾'],                    baseType: 'sword',   stat: 'str', reqLvl: 35, base: 28, mult: 1.00, spd: 1.05, range: 12, def: 0.30, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_diamond.png' },
    // Wood Bow / Staff + Fish Bone / Sea Ore / Reinforced Leather / Elite Bone / Elite Fang Weapon Series (No Recipes Opened Yet)
    wood_bow:             { nameZh: '木弓',           nameEn: 'WOOD BOW',             aliases: ['木弓', 'wood bow'],             baseType: 'bow',     stat: 'dex', reqLvl: 5,  base: 8,  mult: 1.00, spd: 1.14, range: 70, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_wood.png' },
    wood_staff:           { nameZh: '木杖',           nameEn: 'WOOD STAFF',           aliases: ['木杖', 'wood staff'],           baseType: 'staff',   stat: 'mag', reqLvl: 5,  base: 8,  mult: 1.08, spd: 1.38, range: 62, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_wood.png' },
    fish_bone_sword:      { nameZh: '魚骨劍',         nameEn: 'FISH BONE SWORD',      aliases: ['魚骨劍', 'fish bone sword'],    baseType: 'sword',   stat: 'str', reqLvl: 12, base: 14, mult: 1.08, spd: 0.92, range: 13, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_fish_bone.png', bleedOnHit: { chance: 0.30, dur: 2.0, flatDps: 8 } },
    fish_bone_2h:         { nameZh: '魚骨大劍',       nameEn: 'FISH BONE GREATSWORD', aliases: ['魚骨大劍'],                     baseType: 'twohand', stat: 'str', reqLvl: 12, base: 21, mult: 1.62, spd: 1.56, range: 15, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_fish_bone.png', bleedOnHit: { chance: 0.30, dur: 2.0, flatDps: 8 } },
    fish_bone_bow:        { nameZh: '魚骨弓',         nameEn: 'FISH BONE BOW',        aliases: ['魚骨弓'],                       baseType: 'bow',     stat: 'dex', reqLvl: 12, base: 14, mult: 1.05, spd: 1.06, range: 72, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_fish_bone.png',          bleedOnHit: { chance: 0.30, dur: 2.0, flatDps: 8 } },
    fish_bone_staff:      { nameZh: '魚骨法杖',       nameEn: 'FISH BONE STAFF',      aliases: ['魚骨法杖', '魚骨杖'],           baseType: 'staff',   stat: 'mag', reqLvl: 12, base: 14, mult: 1.14, spd: 1.30, range: 64, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_fish_bone.png',        bleedOnHit: { chance: 0.30, dur: 2.0, flatDps: 8 } },
    fish_bone_shield:     { nameZh: '魚骨盾',         nameEn: 'FISH BONE SHIELD',     aliases: ['魚骨盾'],                       baseType: 'sword',   stat: 'str', reqLvl: 12, base: 10, mult: 0.72, spd: 1.05, range: 11, def: 0.19, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_fish_bone.png', bleedOnHit: { chance: 0.30, dur: 2.0, flatDps: 8 } },
    sea_ore_sword:        { nameZh: '海礦劍',         nameEn: 'SEA ORE SWORD',        aliases: ['海礦劍', 'sea ore sword'],      baseType: 'sword',   stat: 'str', reqLvl: 50, gearTier: 'T2', base: 50, mult: 1.50, spd: 0.90, range: 14, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_sea_ore.png' },
    sea_ore_2h:           { nameZh: '海礦大劍',       nameEn: 'SEA ORE GREATSWORD',   aliases: ['海礦大劍'],                     baseType: 'twohand', stat: 'str', reqLvl: 50, gearTier: 'T2', base: 69, mult: 2.10, spd: 1.48, range: 18, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_sea_ore.png' },
    sea_ore_bow:          { nameZh: '海礦弓',         nameEn: 'SEA ORE BOW',          aliases: ['海礦弓'],                       baseType: 'bow',     stat: 'dex', reqLvl: 50, gearTier: 'T2', base: 51, mult: 1.30, spd: 0.60, range: 80, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_sea_ore.png' },
    sea_ore_staff:        { nameZh: '海礦法杖',       nameEn: 'SEA ORE STAFF',        aliases: ['海礦法杖', '海礦杖'],           baseType: 'staff',   stat: 'mag', reqLvl: 50, gearTier: 'T2', base: 50, mult: 1.30, spd: 1.00, range: 70, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_sea_ore.png' },
    sea_ore_shield:       { nameZh: '海礦盾',         nameEn: 'SEA ORE SHIELD',       aliases: ['海礦盾'],                       baseType: 'sword',   stat: 'str', reqLvl: 50, gearTier: 'T2', base: 42, mult: 1.20, spd: 1.02, range: 12, def: 0.35, flatDef: 25, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_sea_ore.png' },
    enemy_leather_bow:    { nameZh: '強化皮革弓',     nameEn: 'REINFORCED LEATHER BOW',    aliases: ['強化皮革弓', '皮革弓'],     baseType: 'bow',     stat: 'dex', reqLvl: 24, base: 25, mult: 1.15, spd: 0.98, range: 76, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_enemy_leather.png' },
    enemy_leather_staff:  { nameZh: '強化皮革法杖',   nameEn: 'REINFORCED LEATHER STAFF',  aliases: ['強化皮革法杖', '皮革杖'],   baseType: 'staff',   stat: 'mag', reqLvl: 24, base: 25, mult: 1.22, spd: 1.26, range: 66, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_enemy_leather.png' },
    enemy_leather_shield: { nameZh: '強化皮革盾',     nameEn: 'REINFORCED LEATHER SHIELD', aliases: ['強化皮革盾', '皮革盾'],     baseType: 'sword',   stat: 'str', reqLvl: 24, base: 19, mult: 0.88, spd: 1.04, range: 11, def: 0.26, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_enemy_leather.png' },
    enemy_bone_sword:     { nameZh: '精英哥布林硬骨劍',     nameEn: 'ELITE GOBLIN BONE SWORD',      aliases: ['精英哥布林硬骨劍', '精英硬骨劍', '硬骨劍'],     baseType: 'sword',   stat: 'str', reqLvl: 38, base: 40, mult: 1.38, spd: 0.92, range: 14, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_enemy_bone.png' },
    enemy_bone_2h:        { nameZh: '精英哥布林硬骨大劍',   nameEn: 'ELITE GOBLIN BONE GREATSWORD', aliases: ['精英哥布林硬骨大劍', '精英硬骨大劍', '硬骨大劍'], baseType: 'twohand', stat: 'str', reqLvl: 38, base: 54, mult: 1.92, spd: 1.52, range: 17, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_enemy_bone.png' },
    enemy_bone_bow:       { nameZh: '精英哥布林硬骨弓',     nameEn: 'ELITE GOBLIN BONE BOW',        aliases: ['精英哥布林硬骨弓', '精英硬骨弓', '硬骨弓'],     baseType: 'bow',     stat: 'dex', reqLvl: 38, base: 45, mult: 1.35, spd: 0.66, range: 80, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_enemy_bone.png' },
    enemy_bone_staff:     { nameZh: '精英哥布林硬骨法杖',   nameEn: 'ELITE GOBLIN BONE STAFF',      aliases: ['精英哥布林硬骨法杖', '精英硬骨法杖', '硬骨法杖'], baseType: 'staff',   stat: 'mag', reqLvl: 38, base: 42, mult: 1.40, spd: 1.24, range: 70, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_enemy_bone.png' },
    enemy_bone_shield:    { nameZh: '精英哥布林硬骨盾',     nameEn: 'ELITE GOBLIN BONE SHIELD',     aliases: ['精英哥布林硬骨盾', '精英硬骨盾', '硬骨盾'],     baseType: 'sword',   stat: 'str', reqLvl: 38, base: 31, mult: 1.05, spd: 1.04, range: 12, def: 0.31, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_enemy_bone.png', shieldReflectChance: 0.25 },
    enemy_tooth_sword:    { nameZh: '精英哥布林利齒劍',     nameEn: 'ELITE GOBLIN FANG SWORD',      aliases: ['精英哥布林利齒劍', '精英利齒劍', '利齒劍'],     baseType: 'sword',   stat: 'str', reqLvl: 38, base: 42, mult: 1.40, spd: 0.88, range: 14, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_enemy_tooth.png' },
    enemy_tooth_2h:       { nameZh: '精英哥布林利齒大劍',   nameEn: 'ELITE GOBLIN FANG GREATSWORD', aliases: ['精英哥布林利齒大劍', '精英利齒大劍', '利齒大劍'], baseType: 'twohand', stat: 'str', reqLvl: 38, base: 56, mult: 1.95, spd: 1.48, range: 17, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_enemy_tooth.png' },
    enemy_tooth_bow:      { nameZh: '精英哥布林利齒弓',     nameEn: 'ELITE GOBLIN FANG BOW',        aliases: ['精英哥布林利齒弓', '精英利齒弓', '利齒弓'],     baseType: 'bow',     stat: 'dex', reqLvl: 38, base: 48, mult: 1.36, spd: 0.56, range: 80, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_enemy_tooth.png' },
    enemy_tooth_staff:    { nameZh: '精英哥布林利齒法杖',   nameEn: 'ELITE GOBLIN FANG STAFF',      aliases: ['精英哥布林利齒法杖', '精英利齒法杖', '利齒法杖'], baseType: 'staff',   stat: 'mag', reqLvl: 38, base: 43, mult: 1.42, spd: 1.22, range: 70, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_enemy_tooth.png' },
    enemy_tooth_shield:   { nameZh: '精英哥布林利齒盾',     nameEn: 'ELITE GOBLIN FANG SHIELD',     aliases: ['精英哥布林利齒盾', '精英利齒盾', '利齒盾'],     baseType: 'sword',   stat: 'str', reqLvl: 38, base: 32, mult: 1.08, spd: 1.02, range: 12, def: 0.32, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_enemy_tooth.png', shieldBleedChance: 0.25, shieldBleedDur: 3.0 },
    // ---- Corrupted Forest (Grove Raid Lv.46) Weapons ----
    corrupted_branch_sword: { nameZh: '腐化樹枝單手劍', nameEn: 'CORRUPTED BRANCH SWORD',      aliases: ['腐化樹枝單手劍', '腐化單手劍'], baseType: 'sword',   stat: 'str', reqLvl: 46, base: 52, mult: 1.48, spd: 0.88, range: 14, def: 0, free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_corrupted_branch.png', corruptMagConvert: 0.10 },
    corrupted_treant_2h:    { nameZh: '腐化古樹大劍',   nameEn: 'CORRUPTED TREANT GREATSWORD', aliases: ['腐化古樹大劍', '腐化大劍'],     baseType: 'twohand', stat: 'str', reqLvl: 46, base: 72, mult: 2.30, spd: 1.60, range: 18, def: 0, free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_corrupted_treant.png', corruptMagConvert: 0.10 },
    corrupted_thorn_dagger: { nameZh: '腐化花刺飛刀',   nameEn: 'CORRUPTED THORN DAGGER',      aliases: ['腐化花刺飛刀', '腐化飛刀'],     baseType: 'sword',   stat: 'dex', reqLvl: 46, base: 46, mult: 1.60, spd: 0.65, range: 52, def: 0, free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_corrupted_thorn_dagger.png', corruptMagConvert: 0.10 },
    corrupted_thorn_bow:    { nameZh: '腐化花刺長弓',   nameEn: 'CORRUPTED THORN BOW',         aliases: ['腐化花刺長弓', '腐化長弓'],     baseType: 'bow',     stat: 'dex', reqLvl: 46, base: 54, mult: 1.46, spd: 0.75, range: 82, def: 0, free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_corrupted_thorn.png', corruptRangeRoot: { cd: 10.0, dur: 2.0 }, skillSlowPct: 0.05 },
    corrupted_heart_staff:  { nameZh: '腐化心木法杖',   nameEn: 'CORRUPTED HEART STAFF',       aliases: ['腐化心木法杖', '腐化法杖'],     baseType: 'staff',   stat: 'mag', reqLvl: 46, base: 54, mult: 1.52, spd: 1.20, range: 74, def: 0, free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_corrupted_heart.png', corruptRangeRoot: { cd: 10.0, dur: 2.0 }, skillSlowPct: 0.05 },
    // ---- Goblin Warlord Fang Weapons (Lv.40-42 — Berserk: 15/25 hits -> +5%/+15% ATK 5s, 3s decay) ----
    warlord_fang_sword:     { nameZh: '酋長之牙短劍',   nameEn: 'WARLORD FANG SWORD',          aliases: ['酋長之牙短劍', '酋長短劍'],     baseType: 'sword',   stat: 'str', reqLvl: 40, base: 43, mult: 1.42, spd: 0.85, range: 14, def: 0, free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_warlord_fang.png', berserkEffect: true },
    warlord_fang_daggers:   { nameZh: '酋長之牙雙匕首', nameEn: 'WARLORD FANG DAGGERS',        aliases: ['酋長之牙雙匕首', '酋長雙匕首', '酋長匕首'], baseType: 'sword', stat: 'dex', reqLvl: 40, base: 36, mult: 1.30, spd: 0.81, range: 13, def: 0, free: false, dualOk: false, twoHandOk: false, alwaysDoubleHit: true, icon: 'assets/weapons/1h/1h_warlord_fang_daggers.png', berserkEffect: true },
    warlord_fang_2h:        { nameZh: '酋長之牙雙手劍', nameEn: 'WARLORD FANG GREATSWORD',     aliases: ['酋長之牙雙手劍', '酋長雙手劍'], baseType: 'twohand', stat: 'str', reqLvl: 42, base: 64, mult: 2.00, spd: 1.46, range: 25, def: 0, free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_warlord_fang.png', berserkEffect: true },
    // ---- Obsidian Volcanic Rift (Lv.50-52) Weapons ----
    lava_fang_sword:    { nameZh: '熔岩犬牙劍',   nameEn: 'LAVA FANG SWORD',           aliases: ['熔岩犬牙劍', '犬牙劍', 'lava fang sword'],        baseType: 'sword',   stat: 'str', reqLvl: 50, gearTier: 'T2', base: 57, mult: 1.52, spd: 0.88, range: 14, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_lava_fang.png',     bleedOnHit: { chance: 0.25, dur: 3.0, maxHpPct: 0.015 } },
    obsidian_flame_2h:  { nameZh: '烈焰黑曜大劍', nameEn: 'OBSIDIAN FLAME GREATSWORD', aliases: ['烈焰黑曜大劍', '黑曜大劍', 'obsidian flame 2h'],  baseType: 'twohand', stat: 'str', reqLvl: 52, gearTier: 'T4', base: 78, mult: 2.25, spd: 1.55, range: 19, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_obsidian_flame.png', burnOnHit: { chance: 0.35, dur: 3.0, flatDps: 120 }, bonusVsBurn: 0.12 },
    flame_core_bow:     { nameZh: '火核長弓',     nameEn: 'FLAME CORE LONGBOW',        aliases: ['火核長弓', '火核弓', 'flame core bow'],           baseType: 'bow',     stat: 'dex', reqLvl: 50, gearTier: 'T2', base: 59, mult: 1.50, spd: 0.92, range: 85, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_flame_core.png',        fireSplashOnHit: { chance: 0.25, r: 20, pct: 0.40 } },
    blazing_holy_staff: { nameZh: '熾焰聖杖',     nameEn: 'BLAZING HOLY STAFF',        aliases: ['熾焰聖杖', '熾焰杖', 'blazing holy staff'],       baseType: 'staff',   stat: 'fth', reqLvl: 52, gearTier: 'T2', base: 45, mult: 1.20, spd: 1.30, range: 45, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_blazing_holy.png',    blazingHolyEffect: true },
    magma_scale_shield: { nameZh: '熔岩鱗盾',     nameEn: 'MAGMA SCALE SHIELD',        aliases: ['熔岩鱗盾', '熔岩盾', 'magma scale shield'],       baseType: 'sword',   stat: 'str', reqLvl: 50, gearTier: 'T2', base: 44, mult: 1.15, spd: 1.02, range: 12, def: 0.25, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_magma_scale.png', blockFireReflect: 80 },
    infernal_bow:       { nameZh: '煉獄弓',       nameEn: 'INFERNAL BOW',              aliases: ['煉獄弓', 'infernal bow', 'infernal_bow'],         baseType: 'bow',     stat: 'dex', reqLvl: 55, gearTier: 'T4', base: 65, mult: 1.58, spd: 0.75, range: 90, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_infernal.png', infernalBowRamp: true },
    // ---- Abyssal Sea (Lv.52-58) Drop Weapons ----
    tattered_trident:    { nameZh: '破爛三叉戟',   nameEn: 'TATTERED TRIDENT',          aliases: ['破爛三叉戟', 'tattered trident'],                 baseType: 'sword',   stat: 'str', reqLvl: 52, gearTier: 'T2', base: 45, mult: 1.35, spd: 0.85, range: 21, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_tattered_trident.png' },
    murloc_shield:       { nameZh: '魚人盾牌',     nameEn: 'MURLOC SHIELD',             aliases: ['魚人盾牌', '魚人盾', 'murloc shield'],            baseType: 'sword',   stat: 'str', reqLvl: 53, gearTier: 'T2', base: 36, mult: 1.05, spd: 1.04, range: 12, def: 0.28, flatDef: 15, free: false, dualOk: true, twoHandOk: true, isShield: true, icon: 'assets/weapons/shield/shield_murloc.png' },
    tattered_greatsword: { nameZh: '破爛巨劍',     nameEn: 'TATTERED GREATSWORD',       aliases: ['破爛巨劍', 'tattered greatsword'],                baseType: 'twohand', stat: 'str', reqLvl: 54, gearTier: 'T2', base: 64, mult: 2.00, spd: 1.50, range: 18, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_tattered_greatsword.png' },
    shell_dagger:        { nameZh: '貝殼小刀',     nameEn: 'SHELL DAGGER',              aliases: ['貝殼小刀', '貝殼飛刀', 'shell dagger'],           baseType: 'sword',   stat: 'dex', reqLvl: 45, gearTier: 'T2', base: 39,  mult: 1.30, spd: 0.62, range: 13, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_shell_dagger.png' },
    rune_dagger:         { nameZh: '符文小刀',     nameEn: 'RUNE DAGGER',               aliases: ['符文小刀', '符文飛刀', '符文匕首', 'rune dagger'], baseType: 'sword',   stat: 'dex', reqLvl: 55, gearTier: 'T4', base: 1000, mult: 5.00, magMult: 5.00, bonusMag: 8, spd: 5.00, range: 9,  def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_rune_dagger.png', runeBlinkBackstabCd: 10.0, runeAssimilation: true },
    murloc_bow:          { nameZh: '魚人骨弓',     nameEn: 'MURLOC BONE BOW',           aliases: ['魚人骨弓', 'murloc bow'],                         baseType: 'bow',     stat: 'dex', reqLvl: 53, gearTier: 'T2', base: 50, mult: 1.20, spd: 0.80, range: 80, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_sea_ore.png' },
    murloc_holy_staff:   { nameZh: '潮汐祭師聖杖', nameEn: 'TIDE PRIEST HOLY STAFF',    aliases: ['潮汐祭師聖杖', '魚人聖杖', 'murloc holy staff'],  baseType: 'staff',   stat: 'fth', reqLvl: 54, gearTier: 'T2', base: 42, mult: 1.20, spd: 1.00, range: 48, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_sea_ore.png', skillHealBonus: 0.15 },
    abyssal_faith_staff: { nameZh: '深海信仰杖',   nameEn: 'ABYSSAL FAITH STAFF',       aliases: ['深海信仰杖', '深海聖杖', 'abyssal faith staff'],  baseType: 'staff',   stat: 'fth', reqLvl: 56, gearTier: 'T4', base: 48, mult: 1.28, spd: 1.05, range: 54, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_abyssal_faith.png', skillHealBonus: 0.15, abyssalTentacleSummon: 0.05 },
    sea_king_trident:    { nameZh: '海王三叉戟',   nameEn: 'SEA KING TRIDENT',          aliases: ['海王三叉戟', '海王戟', 'sea king trident'],       baseType: 'twohand', stat: 'str', reqLvl: 57, gearTier: 'T4', base: 76, mult: 1.75, magMult: 1.50, spd: 1.22, range: 24, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sea_king_trident.png', seaKingPullCd: 10.0, armorBreakOnHit: { chance: 1.0, dur: 5.0, pct: 0.30 }, corruptMagConvert: 0.30 },
  };

  // ---------- Accessories (飾品 — 無等級、無品質分類) ----------
  const ACCESSORY_ITEMS = {
    slime_king_necklace: {
      nameZh: '史萊姆王項鍊', nameEn: 'SLIME KING NECKLACE',
      aliases: ['slime king necklace', 'slime necklace', '史萊姆王項鍊', '史萊姆項鍊', 'slime_king_necklace'],
      slot: 'accessory', icon: 'assets/accessories/slime_king_necklace.png',
      dr: 0.01,        // +1% damage reduction
      healMult: 1.05,  // ALL healing x1.05 (independent of FTH scaling!)
      dropLocation: '沼澤遺跡副本通關寶箱 (!raid swamp / !solo swamp) — 1% 獨立稀有掉落',
    },
    obsidian_venom_charm: {
      nameZh: '黑曜毒尾護符', nameEn: 'OBSIDIAN VENOM CHARM',
      aliases: ['黑曜毒尾護符', '毒尾護符', 'obsidian venom charm', 'obsidian_venom_charm'],
      slot: 'accessory', icon: 'assets/materials/obsidian_venom_charm.png',
      thornReflect: 0.08, // Reflect 8% damage taken
      poisonOnHit: 0.05,  // 5% on-hit poison (3s, 2% Max HP or 20/s)
      dropLocation: '礦石山三王洞窟副本通關寶箱 (!raid mine / !solo mine) — 1% 獨立稀有掉落',
    },
    thunder_core_necklace: {
      nameZh: '雷核之心項鍊', nameEn: 'THUNDER CORE NECKLACE',
      aliases: ['雷核之心項鍊', '雷核項鍊', 'thunder core necklace', 'thunder_core_necklace'],
      slot: 'accessory', icon: 'assets/materials/thunder_core_necklace.png',
      cdrBonus: 0.08,  // -8% all skill cooldowns
      dr: 0.05,        // +5% damage reduction
      dropLocation: '礦石山三王洞窟副本通關寶箱 (!raid mine / !solo mine) — 1% 獨立稀有掉落',
    },
    goblin_cloak: {
      nameZh: '哥布林斗篷', nameEn: 'GOBLIN CLOAK',
      aliases: ['哥布林斗篷', '斗篷', 'goblin cloak', 'cloak', 'goblin_cloak'],
      slot: 'accessory', icon: 'assets/materials/goblin_cloak.png',
      firstStrikeMult: 1.50, // First attack against each enemy deals 150% damage!
      dropLocation: '迴響溪谷密林「哥布林刺客 (goblin_assassin)」— 3% 掉落',
    },
    treant_king_dewdrop: {
      nameZh: '樹王的水滴', nameEn: 'TREANT KING DEWDROP',
      aliases: ['樹王的水滴', '樹王水滴', 'treant king dewdrop', 'dewdrop', 'treant_king_dewdrop'],
      slot: 'accessory', icon: 'assets/accessories/treant_king_dewdrop.png',
      regenPct: 0.02,         // Regenerate 2% Max HP per second!
      lowHpShieldPct: 0.05,   // Below 50% HP: grant 5% Max HP shield
      lowHpShieldCd: 60.0,    // 60s cooldown
      dropLocation: '腐化森林副本「枯灰之心樹王」擊殺直接掉落 — 2% 稀有掉落',
    },
    flamebringer_charm: {
      nameZh: '烈焰使者護符', nameEn: 'FLAMEBRINGER CHARM',
      aliases: ['烈焰使者護符', '烈焰護符', 'flamebringer charm', 'flamebringer_charm'],
      slot: 'accessory', icon: 'assets/accessories/flamebringer_charm.png',
      fireTerrainImmune: true,
      scorchMarkOnHit: true,
      dropLocation: '火山裂谷合成（烈焰馬蹄鐵×8 + 熔岩鰻心臟×2 + 酋長徽章×2 + 25,000G）',
    },
    seraph_cloak: {
      nameZh: '熾天使斗篷', nameEn: 'SERAPH CLOAK',
      aliases: ['熾天使斗篷', '煉天使斗篷', 'seraph cloak', 'seraph_cloak'],
      slot: 'accessory', icon: 'assets/accessories/seraph_cloak.png',
      dr: 0.08,
      fireTerrainImmune: true,
      retaliateBurnVuln: { dur: 3.0, burnDps: 85, vulnPct: 0.15 },
      dropLocation: '火山副本合成（煉天使羽毛×10 + 淨化火種×3 + 酋長徽章×3 + 元素火核×30 + 45,000G）',
    },
    tidal_pearl_necklace: {
      nameZh: '潮汐珍珠項鍊', nameEn: 'TIDAL PEARL NECKLACE',
      aliases: ['潮汐珍珠項鍊', '潮汐項鍊', '珍珠項鍊', 'tidal pearl necklace', 'tidal_pearl_necklace'],
      slot: 'accessory', icon: 'assets/accessories/tidal_pearl_necklace.png',
      bonus: { fth: 5 },
      healMult: 1.12,
      healGrantDrPct: 0.30,
      debuffCleanseExceed2Cd: 45,
      dropLocation: '深淵海域合成（淨化石×1 + 酋長徽章×2 + 秘銀線×4 + 黑曜珍珠×1 + 樹精長老的樹枝×2 + 50,000G）',
    },
    heart_emblem: {
      nameZh: '心臟徽章', nameEn: 'HEART EMBLEM',
      aliases: ['心臟徽章', 'heart emblem', 'heart_emblem'],
      slot: 'accessory', gearTier: 'T4', icon: 'assets/accessories/heart_emblem.png',
      onHitHealPct: 0.01,
      dropLocation: '深淵海域合成（屬性水晶×20 + 深淵海怪之心×1 + 雷核×1 + 黑曜神核×2 + 熔岩鰻心臟×1 + 酋長徽章×2 + 75,000G）',
    },
    grove_luck_charm: {
      nameZh: '森靈四葉草護符', nameEn: 'GROVE LUCK CHARM',
      aliases: ['森靈四葉草護符', '四葉草護符', '森靈護符', 'grove luck charm', 'grove_luck_charm'],
      slot: 'accessory', gearTier: 'T4', icon: 'assets/accessories/treant_king_dewdrop.png',
      bonus: { str: 2, dex: 2, mag: 2, fth: 2 },
      luckDropChance: 0.03,
      dropLocation: '古樹樹精林野外 Boss「遠古森靈巨樹 (Lv.56)」— 0.05% 極稀有掉落',
    },
    murloc_cloak: {
      nameZh: '魚人斗篷', nameEn: 'MURLOC CLOAK',
      aliases: ['魚人斗篷', 'murloc cloak', 'murloc_cloak'],
      slot: 'accessory', gearTier: 'T3', icon: 'assets/materials/goblin_cloak.png',
      bonus: { dex: 5 },
      murlocDmgRed: 0.25,
      dropLocation: '深淵海域合成（迷彩布料×5 + 深海鱗片×45 + 海礦石×5 + 潮汐珍珠粉末×5 + 18,000G）',
    },
  };

  // ---------- Shop / Non-Crafted Armor Items ----------
  const ARMOR_ITEMS = {
    leather_helm: {
      nameZh: '普通皮革頭盔', nameEn: 'LEATHER HELM',
      slot: 'head', set: 'leather', tier: 1, icon: 'assets/armors/head/head_leather.png',
      bonus: { hp: 10, def: 4 },
    },
    leather_body: {
      nameZh: '普通皮革上衣', nameEn: 'LEATHER BODY',
      slot: 'body', set: 'leather', tier: 1, icon: 'assets/armors/body/body_leather.png',
      bonus: { hp: 18, def: 8 },
    },
    leather_legs: {
      nameZh: '普通皮革下衣', nameEn: 'LEATHER LEGS',
      slot: 'legs', set: 'leather', tier: 1, icon: 'assets/armors/legs/legs_leather.png',
      bonus: { hp: 12, def: 5 },
    },
    // ---- Swamp Ruins Dual-Boss Helmets (Lv.17 Tier) ----
    // Boss-race helmets grant +15% damage against enemies of that boss's race (preserved in Lv-synced dungeons!)
    slime_king_helm: {
      nameZh: '史萊姆王頭盔', nameEn: 'SLIME KING HELM',
      slot: 'head', set: 'slime_king', tier: 3, reqLvl: 17, icon: 'assets/armors/head/head_slime_king.png',
      bonus: { hp: 45, def: 16 },
      raceBonus: { race: 'slime', pct: 0.15 },
    },
    skeleton_king_helm: {
      nameZh: '骷髏王頭盔', nameEn: 'SKELETON KING HELM',
      slot: 'head', set: 'skeleton_king', tier: 3, reqLvl: 17, icon: 'assets/armors/head/head_skeleton_king.png',
      bonus: { hp: 35, def: 18, atk: 6 },
      raceBonus: { race: 'skeleton', pct: 0.15 },
    },
    obsidian_scorpion_helm: {
      nameZh: '黑曜金蠍頭盔', nameEn: 'OBSIDIAN SCORPION HELM',
      slot: 'head', set: 'obsidian_scorpion', tier: 4, reqLvl: 36, icon: 'assets/armors/head/head_obsidian_scorpion.png',
      bonus: { hp: 85, def: 34, atk: 12 },
      raceBonus: { race: 'mine', pct: 0.15 },
    },
    // ---- Goblin Forest Exclusive Dropped Armors (all share setGroup: 'goblin' for 2pc +15% Main Stat!) ----
    goblin_archer_hat: {
      nameZh: '哥布林弓手帽', nameEn: 'ARCHER HAT',
      slot: 'head', set: 'goblin_archer', setGroup: 'goblin', tier: 4, reqLvl: 34, icon: 'assets/armors/head/head_goblin_archer.png',
      bonus: { hp: 25, def: 30, dex: 7 },
    },
    goblin_wizard_robe: {
      nameZh: '哥布林巫師長袍', nameEn: 'WIZARD ROBE',
      slot: 'body', set: 'goblin_wizard', setGroup: 'goblin', tier: 4, reqLvl: 32, icon: 'assets/armors/body/body_goblin_wizard.png',
      bonus: { hp: 45, def: 25, mag: 5 },
    },
    goblin_guard_armor: {
      nameZh: '哥布林盾衛重甲', nameEn: 'GUARD ARMOR',
      slot: 'body', set: 'goblin_guard', setGroup: 'goblin', tier: 5, reqLvl: 36, icon: 'assets/armors/body/body_goblin_guard.png',
      bonus: { hp: 100, def: 45, str: 5 },
    },
    goblin_captain_helm: {
      nameZh: '哥布林隊長頭盔', nameEn: 'CAPTAIN HELM',
      slot: 'head', set: 'goblin_captain', setGroup: 'goblin', tier: 6, reqLvl: 42, icon: 'assets/armors/head/head_goblin_captain.png',
      bonus: { hp: 130, def: 48, atk: 12 },
    },
    goblin_captain_body: {
      nameZh: '哥布林隊長裝甲', nameEn: 'CAPTAIN ARMOR',
      slot: 'body', set: 'goblin_captain', setGroup: 'goblin', tier: 6, reqLvl: 42, icon: 'assets/armors/body/body_goblin_captain.png',
      bonus: { hp: 215, def: 80, atk: 20 },
    },
    goblin_captain_legs: {
      nameZh: '哥布林隊長下甲', nameEn: 'CAPTAIN LEGS',
      slot: 'legs', set: 'goblin_captain', setGroup: 'goblin', tier: 6, reqLvl: 42, icon: 'assets/armors/legs/legs_goblin_captain.png',
      bonus: { hp: 155, def: 58, atk: 12 },
    },
    // ---- Ironpeak Mine Mountain Dropped Armor ----
    miner_helm: {
      nameZh: '礦工安全帽', nameEn: 'MINER HELM',
      slot: 'head', set: 'miner', tier: 3, reqLvl: 22, icon: 'assets/armors/head/head_miner_helm.png',
      bonus: { hp: 55, def: 22 },
    },
    murloc_chainmail: {
      nameZh: '魚人鎖子甲', nameEn: 'MURLOC CHAINMAIL',
      aliases: ['魚人鎖子甲', '魚人甲', 'murloc chainmail'],
      slot: 'body', set: 'murloc', tier: 7, gearTier: 'T2', reqLvl: 52, icon: 'assets/armors/body/body_murloc_chainmail.png',
      bonus: { hp: 175, def: 84 },
    },
    murloc_heavy_armor: {
      nameZh: '魚人重甲', nameEn: 'MURLOC HEAVY ARMOR',
      aliases: ['魚人重甲', 'murloc heavy armor'],
      slot: 'body', set: 'murloc_heavy', tier: 7, gearTier: 'T2', reqLvl: 53, icon: 'assets/armors/body/body_murloc_heavy.png',
      bonus: { hp: 195, def: 94 },
    },
    priest_cloak: {
      nameZh: '祭師披風', nameEn: 'PRIEST CLOAK',
      aliases: ['祭師披風', 'priest cloak'],
      slot: 'body', set: 'priest_cloak', tier: 7, gearTier: 'T2', reqLvl: 54, icon: 'assets/armors/body/body_priest_cloak.png',
      bonus: { hp: 150, def: 68, fth: 10 }, healMult: 1.08,
    },
    abyssal_robe: {
      nameZh: '深海長袍', nameEn: 'ABYSSAL ROBE',
      aliases: ['深海長袍', 'abyssal robe'],
      slot: 'body', set: 'abyssal_robe', tier: 8, gearTier: 'T4', reqLvl: 55, icon: 'assets/armors/body/body_abyssal_robe.png',
      bonus: { hp: 165, def: 74, mag: 12 }, magDefShredOnHit: 0.10,
    },
    sea_lord_helm: {
      nameZh: '深海領主頭盔', nameEn: 'SEA LORD HELM',
      aliases: ['深海領主頭盔', '領主頭盔', 'sea lord helm'],
      slot: 'head', set: 'sea_lord', tier: 8, gearTier: 'T4', reqLvl: 57, icon: 'assets/armors/head/head_sea_lord.png',
      bonus: { hp: 150, def: 80 },
    },
    sea_lord_body: {
      nameZh: '深海領主胸甲', nameEn: 'SEA LORD CHEST',
      aliases: ['深海領主胸甲', '海魔領主重甲', '海魔重甲', 'sea lord body', 'sea lord chest', 'sea baron armor'],
      slot: 'body', set: 'sea_lord', tier: 8, gearTier: 'T4', reqLvl: 57, icon: 'assets/armors/body/body_sea_lord.png',
      bonus: { hp: 230, def: 112, dr: 0.06 },
    },
    spirit_treant_helm: {
      nameZh: '靈樹冠冕', nameEn: 'SPIRIT TREANT HELM',
      aliases: ['靈樹冠冕', '靈樹頭盔', 'spirit treant helm'],
      slot: 'head', set: 'spirit_treant', tier: 9, gearTier: 'T4', reqLvl: 58, icon: 'assets/armors/head/head_corrupted_treant.png',
      bonus: { hp: 145, def: 76, fth: 6 }, autoCleanseCd: 10,
    },
    spirit_treant_body: {
      nameZh: '靈樹聖甲', nameEn: 'SPIRIT TREANT CHEST',
      aliases: ['靈樹聖甲', '靈樹胸甲', 'spirit treant body', 'spirit treant chest'],
      slot: 'body', set: 'spirit_treant', tier: 9, gearTier: 'T4', reqLvl: 58, icon: 'assets/armors/body/body_corrupted_treant.png',
      bonus: { hp: 225, def: 110, dr: 0.05 }, hitRootChance: 0.20, hitRootDur: 1.5,
    },
    spirit_treant_legs: {
      nameZh: '靈樹護腿', nameEn: 'SPIRIT TREANT LEGS',
      aliases: ['靈樹護腿', 'spirit treant legs'],
      slot: 'legs', set: 'spirit_treant', tier: 9, gearTier: 'T4', reqLvl: 58, icon: 'assets/armors/legs/legs_corrupted_treant.png',
      bonus: { hp: 165, def: 82 }, moveSpdMult: 1.10, lowHpHealPct: 0.15, lowHpHealCd: 45,
    },
  };

  // ---------- Armor Set Definitions ----------
  // Bone 2pc: THORN (reflect 10% enemy damage)
  // Goblin 2pc (any 2 goblin pieces): Main Stat x1.15
  // Goblin Captain 3pc: DEF +100 + Team Aura (+5% ATK & +5% DEF to entire team until disband!)
  const SET_BONUSES = {
    bone:             { reqPieces: 2, thornReflect: 0.10, name: 'BONE 2PC: THORN (10%)' },
    iron:             { reqPieces: 2, flatDef: 25, name: 'IRON 2PC: WALL (+25 DEF)' },
    enemy_leather:    { reqPieces: 2, dr: 0.05, skillDmgBonus: 0.20, name: 'REINFORCED LEATHER 2PC (+5% DR & +20% SKILL DMG)' },
    carapace:         { reqPieces: 2, meleeRootChance: 0.15, meleeRootDur: 1.0, rangedBlockChance: 0.30, name: 'CARAPACE 2PC (15% ROOT / 30% RANGED BLOCK)' },
    diamond:          { reqPieces: 2, flatDef: 60, dr: 0.08, name: 'DIAMOND 2PC (+60 DEF & +8% DR)' },
    crystal:          { reqPieces: 3, crystalOverload: true, name: 'CRYSTAL 3PC (50% HP -> BOOM / 10S STUN)' },
    goblin:           { reqPieces: 2, mainStatMult: 1.15, hitDashPx: 5, name: 'GOBLIN 2PC (MAIN STAT x1.15 & 5PX DASH ON HIT)' },
    goblin_captain:   { reqPieces: 3, flatDef: 100, teamAuraAtkDef: 0.05, name: 'CAPTAIN 3PC (+100 DEF & TEAM +5%)' },
    corrupted_treant: { reqPieces: 2, saplingAuraSet: true, onHitFlatHeal: 10, regenPct: 0.01, name: 'CORRUPTED TREANT 2PC (SAPLING +3% AURA / +10 HP ON HIT / +1% HP/S)' },
    magma_scale:      { reqPieces: 2, burnRes: 0.40, magmaPrimeHits: 5, name: 'MAGMA SCALE 2PC (-40% BURN DMG & 5TH HIT PRIMES 3S BURN+6S WOUND)' },
    sea_ore:          { reqPieces: 2, seaOreMissChance: 0.075, debuffDurMult: 0.55, name: 'SEA ORE 2PC (7.5% ENEMY MISS & -45% DEBUFF TIMER)' },
    sea_lord:         { reqPieces: 2, seaLordAuraStack: true, name: 'SEA LORD 2PC (STACKING -5% ATK/DEF/ASPD AURA; -1% ON BOSS)' },
  };

  // ---------- Crafting Recipes (loaded from dedicated js/recipes.js) ----------
  const RECIPES = (typeof CRAFT_RECIPES !== 'undefined') ? CRAFT_RECIPES : {};

  function findWeaponItem(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return null;
    if (WEAPON_ITEMS[q]) return { id: q, ...WEAPON_ITEMS[q] };
    for (const [id, w] of Object.entries(WEAPON_ITEMS)) {
      if (w.nameEn.toLowerCase() === q || w.nameZh.toLowerCase() === q ||
          (w.aliases && w.aliases.some(a => a.toLowerCase() === q))) {
        return { id, ...w };
      }
    }
    return null;
  }

  function findRecipe(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return null;
    if (RECIPES[q]) return { id: q, ...RECIPES[q] };
    for (const [id, r] of Object.entries(RECIPES)) {
      if ((r.nameEn && r.nameEn.toLowerCase() === q) ||
          (r.nameZh && r.nameZh.toLowerCase() === q) ||
          (r.aliases && r.aliases.some(a => a.toLowerCase() === q))) {
        return { id, ...r };
      }
    }
    return null;
  }

  function maxCraftable(hero, recipeId) {
    const r = RECIPES[recipeId];
    if (!r || !hero) return 0;
    let lim = Infinity;
    for (const [mat, need] of Object.entries(r.cost || {})) {
      if (need <= 0) continue;
      lim = Math.min(lim, Math.floor((hero.inv[mat] || 0) / need));
    }
    return lim === Infinity ? 0 : lim;
  }

  function canCraft(hero, recipeId, qty = 1) {
    const r = RECIPES[recipeId];
    if (!r || !hero) return { ok: false, missing: ['NO RECIPE'] };
    const missing = [];
    for (const [mat, need] of Object.entries(r.cost || {})) {
      const totalNeed = need * qty;
      const have = hero.inv[mat] || 0;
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
    const actual = (r.kind === 'potion' || r.kind === 'item' || r.kind === 'weapon') ? Math.min(want, maxCan) : (maxCan >= 1 ? 1 : 0);

    if (actual <= 0) {
      const check = canCraft(hero, r.id, 1);
      floater(hero.x, hero.y - 24, 'NEED ' + (check.missing[0] || 'MATS').toUpperCase(), PAL.hp);
      return false;
    }

    for (const [mat, need] of Object.entries(r.cost || {})) {
      hero.inv[mat] = (hero.inv[mat] || 0) - need * actual;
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
      if (!hero.crafted.includes(r.id)) hero.crafted.push(r.id);
      hero.gear[r.slot] = r.id;
    } else if (r.kind === 'accessory') {
      if (!hero.crafted.includes(r.id)) hero.crafted.push(r.id);
      hero.gear.accessory = r.id;
    } else {
      hero.inv[r.id] = (hero.inv[r.id] || 0) + actual;
    }

    const label = (r.nameEn || r.nameZh || r.id).toUpperCase();
    floater(hero.x, hero.y - 24, 'CRAFTED ' + actual + 'X ' + label, PAL.fire1);
    log((typeof shortName === 'function' ? shortName(hero.name) : hero.name).toUpperCase() + ' CRAFTED ' + actual + 'X ' + label, PAL.fire2);
    processAutoGear(hero);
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

    // 1) Auto-Upgrade Set (!auto_upgrade_set): ARMOR SETS ONLY (head/body/legs) — never auto-swaps player's weapon!
    if (hero.autoUpgradeSet) {
      for (const slot of ['head', 'body', 'legs']) {
        let bestId = hero.gear[slot] || null;
        let bestSc = armorScore(bestId);
        for (const cid of hero.crafted) {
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

    // 2) Auto-Sell Lower-Tier Set (!autosell_lowertier_set): ARMOR SETS ONLY — never auto-sells player's weapons!
    if (hero.autoSellLowerTier && typeof TRADER !== 'undefined' && TRADER.SELL_PRICES) {
      const keepCrafted = [];
      for (const cid of hero.crafted) {
        const r = armorDef(cid);
        if (r && r.slot && hero.gear[r.slot] && hero.gear[r.slot] !== cid && armorScore(cid) < armorScore(hero.gear[r.slot])) {
          const sp = TRADER.SELL_PRICES[cid];
          if (sp && sp.price > 0) {
            goldEarned += sp.price;
            soldCount++;
            continue; // sold!
          }
        }
        keepCrafted.push(cid);
      }
      hero.crafted = keepCrafted;
      if (goldEarned > 0) hero.inv.gold = (hero.inv.gold || 0) + goldEarned;
    }

    if (!quiet) {
      if (upgraded > 0) floater(hero.x, hero.y - 24, 'AUTO UPGRADE x' + upgraded, PAL.fire1);
      if (soldCount > 0) floater(hero.x, hero.y - 32, 'AUTOSELL +' + goldEarned + 'G', PAL.fth);
    }
    return { upgraded, soldCount, goldEarned };
  }

  /**
   * Equip weapon with grip mode:
   * - '!equip 牙棒'          -> 1h equip
   * - '!equip 2 牙棒'        -> dual-wield (x2 weapon ATK; blocked for bow & twohand!)
   * - '!equip 2h 牙棒' / '!two-hand 牙棒' -> two-hand (x1.5 weapon ATK; +5% DR for 牙棒!)
   */
  function findAccessoryItem(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return null;
    if (ACCESSORY_ITEMS[q]) return { id: q, ...ACCESSORY_ITEMS[q] };
    for (const [id, a] of Object.entries(ACCESSORY_ITEMS)) {
      if (a.nameEn.toLowerCase() === q || a.nameZh.toLowerCase() === q ||
          (a.aliases && a.aliases.some(al => al.toLowerCase() === q))) {
        return { id, ...a };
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
          hero.gear.weapon = w1.id; hero.gear.offhand = null; hero.gear.grip = 'dual';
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
        return true;
      }
      return false;
    }
    if (!w) return false;

    if (grip === 'dual' && !w.dualOk) {
      floater(hero.x, hero.y - 24, 'CANNOT DUAL WIELD ' + w.nameEn, PAL.hp);
      return true;
    }
    if (grip === '2h' && !w.twoHandOk && w.id !== 'twohand') {
      floater(hero.x, hero.y - 24, 'CANNOT 2H ' + w.nameEn, PAL.hp);
      return true;
    }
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
    hero.gear.offhand = null;
    hero.gear.grip = grip;
    if (w.baseType && WEAPONS[w.baseType] && hero.weapon !== w.baseType) {
      hero.weapon = w.baseType;
      if (!hero.customSlots && (hero.lvl || 1) >= 15) hero.slots = WEAPONS[w.baseType].slots.slice();
      hero.cds = [0, 0, 0, 0, 0, 0];
    }
    const tag = grip === 'dual' ? '2X ' + w.nameEn : grip === '2h' ? '2H ' + w.nameEn : w.nameEn;
    floater(hero.x, hero.y - 24, tag, PAL.parch1);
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
      effects: sealed ? null : (item.effects || null),
    };
  }

  /** Total armor/gear/accessory stat bonuses + active set bonuses + boss-race damage bonuses (effects never scale down in Lv-sync!). */
  function gearBonus(hero) {
    const out = { atk: 0, def: 0, hp: 0, str: 0, dex: 0, mag: 0, fth: 0, dr: 0, cdrBonus: 0, skillDmgBonus: 0, hitDashPx: 0, poisonOnHit: 0, firstStrikeMult: 1.0, healMult: 1.0, regenPct: 0, lowHpShieldPct: 0, lowHpShieldCd: 60, mainStatMult: 1.0, captainTeamAura: false, saplingAuraSet: false, thornReflect: 0, meleeRootChance: 0, meleeRootDur: 0, rangedBlockChance: 0, crystalOverload: false, raceDmg: {} };
    if (!hero || !hero.gear) return out;
    const setCounts = {};
    const cap = hero.inst && hero.inst.d && hero.inst.d.lvlCap;
    for (const slot of ['head', 'body', 'legs', 'accessory']) {
      const id = hero.gear[slot];
      const r = id && (RECIPES[id] || ARMOR_ITEMS[id] || ACCESSORY_ITEMS[id]);
      if (!r) continue;
      if (r.bonus) {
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
      if (r.dr) out.dr += r.dr;
      if (r.cdrBonus) out.cdrBonus += r.cdrBonus;
      if (r.skillDmgBonus) out.skillDmgBonus += r.skillDmgBonus;
      if (r.thornReflect) out.thornReflect = Math.max(out.thornReflect, r.thornReflect);
      if (r.poisonOnHit) out.poisonOnHit = Math.max(out.poisonOnHit, r.poisonOnHit);
      if (r.firstStrikeMult) out.firstStrikeMult = Math.max(out.firstStrikeMult, r.firstStrikeMult);
      if (r.healMult) out.healMult *= r.healMult;
      if (r.regenPct) out.regenPct += r.regenPct;
      if (r.lowHpShieldPct) { out.lowHpShieldPct = Math.max(out.lowHpShieldPct, r.lowHpShieldPct); out.lowHpShieldCd = r.lowHpShieldCd || 60; }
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
      const last = arg[arg.length - 1].toLowerCase();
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
    armorScore, weaponScore, processAutoGear,
    tickPotion, tryUsePotion, listRecipes, command,
  };
})();
