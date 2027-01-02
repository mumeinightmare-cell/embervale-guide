// ===== Modular Weapons Data (assets/武器/weapons_data.js) =====
'use strict';
const GAME_WEAPON_ITEMS = {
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
    sea_ore_sword:        { nameZh: '海礦劍',         nameEn: 'SEA ORE SWORD',        aliases: ['海礦劍', 'sea ore sword'],      baseType: 'sword',   stat: 'str', reqLvl: 50, base: 50, mult: 1.50, spd: 0.90, range: 14, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_sword_sea_ore.png' },
    sea_ore_2h:           { nameZh: '海礦大劍',       nameEn: 'SEA ORE GREATSWORD',   aliases: ['海礦大劍'],                     baseType: 'twohand', stat: 'str', reqLvl: 50, base: 69, mult: 2.10, spd: 1.48, range: 18, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_sword_sea_ore.png' },
    sea_ore_bow:          { nameZh: '海礦弓',         nameEn: 'SEA ORE BOW',          aliases: ['海礦弓'],                       baseType: 'bow',     stat: 'dex', reqLvl: 50, base: 51, mult: 1.30, spd: 0.60, range: 80, def: 0,    free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/bow/bow_sea_ore.png' },
    sea_ore_staff:        { nameZh: '海礦法杖',       nameEn: 'SEA ORE STAFF',        aliases: ['海礦法杖', '海礦杖'],           baseType: 'staff',   stat: 'mag', reqLvl: 50, base: 50, mult: 1.30, spd: 1.00, range: 70, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_sea_ore.png' },
    sea_ore_shield:       { nameZh: '海礦盾',         nameEn: 'SEA ORE SHIELD',       aliases: ['海礦盾'],                       baseType: 'sword',   stat: 'str', reqLvl: 50, base: 42, mult: 1.20, spd: 1.02, range: 12, def: 0.35, flatDef: 25, free: false, dualOk: true,  twoHandOk: true,  isShield: true, icon: 'assets/weapons/shield/shield_sea_ore.png' },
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
    // ---- Volcano Raid (Infernal Caldera, Lv.55) Boss Drop Weapon ----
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
    // ---- Ghost Captain Raid (Lv.60, 2-6P) Weapons ----
    ghost_captain_cutlass: { nameZh: '幽靈船長彎刀', nameEn: 'GHOST CAPTAIN CUTLASS', aliases: ['幽靈船長彎刀', '船長彎刀', 'ghost captain cutlass', 'ghost_captain_cutlass'], baseType: 'sword', stat: 'str', reqLvl: 60, gearTier: 'T4', base: 54, mult: 1.60, dexMult: 1.20, magMult: 1.30, spd: 0.60, range: 16, def: 0, free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/1h/1h_ghost_captain_cutlass.png', corruptMagConvert: 0.40, ghostCutlass5thShot: true },
    cursed_flintlock:      { nameZh: '詛咒火槍',     nameEn: 'CURSED FLINTLOCK',      aliases: ['詛咒火槍', '火槍', 'cursed flintlock', 'cursed_flintlock'],                  baseType: 'sword', weaponClass: 'gun', stat: 'dex', reqLvl: 60, gearTier: 'T4', base: 60, mult: 1.00, allStatMult: 1.00, spd: 0.40, range: 55, def: 0, free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/1h/1h_cursed_flintlock.png', armorPen: 0.20, bonusVsBurn: 0.25, fullSalvoCd: 30.0 },
    soul_lantern_staff:    { nameZh: '索魂提燈',     nameEn: 'SOUL LANTERN STAFF',    aliases: ['索魂提燈', '索魂提燈法杖', 'soul lantern', 'soul lantern staff', 'soul_lantern_staff'], baseType: 'staff', stat: 'fth', reqLvl: 60, gearTier: 'T4', base: 52, mult: 1.35, magMult: 1.35, spd: 0.95, range: 60, def: 0, free: false, dualOk: true, twoHandOk: true, icon: 'assets/weapons/staff/staff_soul_lantern.png', soulLanternEffect: true },
    // ---- Plague Mire (毒霧遺址, Lv.54-60 — LIVE!) ----
    plague_shadow_dagger:  { nameZh: '劇毒影刃',     nameEn: 'PLAGUE SHADOW DAGGER',  aliases: ['劇毒影刃', 'plague shadow dagger', 'plague_shadow_dagger'], baseType: 'sword', weaponClass: 'dagger', stat: 'dex', reqLvl: 56, gearTier: 'T3', base: 51, mult: 1.35, spd: 0.58, range: 13, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/1h/1h_plague_shadow_dagger.png', plagueVenomChance: 0.50, plagueWeakenChance: 0.10 },
    banshee_staff:         { nameZh: '女妖魔導杖',   nameEn: 'BANSHEE MAGE STAFF',    aliases: ['女妖魔導杖', '女妖法杖', 'banshee staff', 'banshee_staff'], baseType: 'staff', stat: 'mag', reqLvl: 57, gearTier: 'T4', base: 52, mult: 1.35, spd: 1.05, range: 72, def: 0,    free: false, dualOk: true,  twoHandOk: true,  icon: 'assets/weapons/staff/staff_banshee.png', magSkillBonus: 0.08, bansheeSummonSilenceChance: 0.15 },
    headless_greatsword:   { nameZh: '斬首幽魂巨劍', nameEn: 'HEADLESS GREATSWORD',   aliases: ['斬首幽魂巨劍', '斬首巨劍', 'headless greatsword', 'headless_greatsword'], baseType: 'twohand', stat: 'str', reqLvl: 60, gearTier: 'T4', base: 82, mult: 2.20, spd: 1.55, range: 25, def: 0, free: false, dualOk: false, twoHandOk: false, icon: 'assets/weapons/2h/2h_headless_greatsword.png', executeThreshold: 0.35, executeBonus: 0.35 },
    death_knight_shield:   { nameZh: '死靈騎士骨盾', nameEn: 'DEATH KNIGHT BONE SHIELD', aliases: ['死靈騎士骨盾', '死靈骨盾', 'death knight shield', 'death_knight_shield'], baseType: 'sword', stat: 'str', reqLvl: 58, gearTier: 'T3', base: 26, mult: 1.00, spd: 1.05, range: 12, def: 0.32, flatDef: 32, free: false, dualOk: true, twoHandOk: true, isShield: true, icon: 'assets/weapons/shield/shield_death_knight.png', lowHpBoneShield: true },
  };
