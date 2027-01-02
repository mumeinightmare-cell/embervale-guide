// ===== Embervale — Dedicated !craft Recipes Registry =====
// All "!craft <name> [qty|all]" recipes live in this single file!
// Add new potions, weapons, armor sets, or accessories here — crafting.js, !craftlist, and materials.html auto-sync.
'use strict';

const CRAFT_RECIPES = {
  // ---- Potions (藥水，共用 10s CD) ----
  healing_potion: {
    nameZh: '回復藥水', nameEn: 'HEALING POTION',
    aliases: ['healing potion', 'heal potion', 'potion', 'pot', '回復藥水', '回復藥', '紅水'],
    kind: 'potion', icon: 'assets/materials/healing_potion.png',
    healPct: 0.10, durationSec: 10.0,
    cost: { slime_gel: 3, fish: 3 },
  },
  greater_healing_potion: {
    nameZh: '高級回復藥', nameEn: 'GREATER HEALING POTION',
    aliases: ['greater healing potion', 'greater potion', 'greater pot', '高級回復藥', '高級回復藥水', '高級紅水', '大紅水'],
    kind: 'potion', icon: 'assets/materials/greater_healing_potion.png',
    healPct: 0.25, durationSec: 10.0,
    cost: { treant_sap: 3, flower_nectar: 3 },
  },

  // ---- Refined Materials (精煉素材) ----
  iron: {
    nameZh: '鐵錠', nameEn: 'IRON INGOT',
    aliases: ['鐵錠', 'iron ingot', 'ironingot', 'iron'],
    kind: 'item', icon: 'assets/materials/iron.png',
    cost: { ore: 20, stone: 10, bone_essence: 4 },
  },
  mithril_ingot: {
    nameZh: '秘銀錠', nameEn: 'MITHRIL INGOT',
    aliases: ['秘銀錠', 'mithril ingot', 'mithrilingot'],
    kind: 'item', icon: 'assets/materials/mithril_ingot.png',
    cost: { mithril_ore: 10 },
  },

  // ---- Weapons (武器 — 合成需消耗 Gold) ----
  tooth_club: {
    nameZh: '牙棒', nameEn: 'TOOTH CLUB',
    aliases: ['牙棒', 'tooth club', 'toothclub', 'fangclub'],
    kind: 'weapon', weaponId: 'tooth_club', icon: 'assets/materials/tooth_club.png',
    cost: { goblin_tooth: 20, wood_club: 1, gold: 250 },
  },
  bone_bow: {
    nameZh: '骨弓', nameEn: 'BONE BOW',
    aliases: ['骨弓', 'bone bow', 'bonebow', 'lv15骨弓'],
    kind: 'weapon', weaponId: 'bone_bow', reqLvl: 15, icon: 'assets/weapons/bow/bow_bone.png',
    cost: { fine_bone: 10, slime_gel: 30, gold: 550 },
  },
  bone_sword: {
    nameZh: '骨劍', nameEn: 'BONE SWORD',
    aliases: ['骨劍', 'bone sword', 'bonesword', 'lv15骨劍'],
    kind: 'weapon', weaponId: 'bone_sword', reqLvl: 15, icon: 'assets/weapons/1h/1h_sword_bone.png',
    cost: { bone: 45, fine_bone: 10, gold: 550 },
  },
  bone_shield: {
    nameZh: '骨盾', nameEn: 'BONE SHIELD',
    aliases: ['骨盾', 'bone shield', 'boneshield', 'lv15骨盾'],
    kind: 'weapon', weaponId: 'bone_shield', reqLvl: 15, icon: 'assets/weapons/shield/shield_bone.png',
    cost: { fine_bone: 15, bone: 50, gold: 550 },
  },
  bone_staff: {
    nameZh: '骨頭杖', nameEn: 'BONE STAFF',
    aliases: ['骨頭杖', '骨杖', 'bone staff', 'bonestaff', 'lv15骨頭杖'],
    kind: 'weapon', weaponId: 'bone_staff', reqLvl: 15, icon: 'assets/weapons/staff/staff_bone.png',
    cost: { fine_bone: 40, bone: 25, gold: 550 },
  },
  mithril_staff: {
    nameZh: '秘銀杖', nameEn: 'MITHRIL STAFF',
    aliases: ['秘銀杖', '秘銀法杖', 'mithril staff', 'mithrilstaff'],
    kind: 'weapon', weaponId: 'mithril_staff', reqLvl: 32, icon: 'assets/weapons/staff/staff_mithril.png',
    cost: { mithril_ingot: 5, treant_elder_branch: 1, gold: 6000 },
  },
  carapace_shield: {
    nameZh: '甲殼盾', nameEn: 'CARAPACE SHIELD',
    aliases: ['甲殼盾', '蜘蛛甲殼盾', 'carapace shield', 'carapaceshield'],
    kind: 'weapon', weaponId: 'carapace_shield', reqLvl: 29, icon: 'assets/weapons/shield/shield_carapace.png',
    cost: { spider_carapace: 15, spider_silk: 8, gold: 5000 },
  },
  spider_fang_dagger: {
    nameZh: '蜘蛛牙飛刀', nameEn: 'SPIDER FANG DAGGER',
    aliases: ['蜘蛛牙飛刀', '蜘蛛飛刀', 'spider fang dagger', 'fang dagger'],
    kind: 'weapon', weaponId: 'spider_fang_dagger', reqLvl: 33, icon: 'assets/weapons/1h/1h_spider_fang_dagger.png',
    cost: { spider_fang: 8, spider_silk: 15, gold: 6000 },
  },
  spider_fang_bow: {
    nameZh: '蜘蛛牙弓', nameEn: 'SPIDER FANG BOW',
    aliases: ['蜘蛛牙弓', '蜘蛛弓', 'spider fang bow', 'fang bow'],
    kind: 'weapon', weaponId: 'spider_fang_bow', reqLvl: 33, icon: 'assets/weapons/bow/bow_spider_fang.png',
    cost: { spider_fang: 10, spider_silk: 20, spider_carapace: 5, gold: 6000 },
  },

  // ---- Armor Sets (防具 — 合成需消耗 Gold) ----
  // Bone Armor Set (Lv.10-20, 2pc Set Bonus: THORN 10% reflect)
  bone_helm: {
    nameZh: '骨頭頭盔', nameEn: 'BONE HELM',
    aliases: ['骨頭頭盔', 'bone helm', 'bonehelm'],
    kind: 'armor', slot: 'head', set: 'bone', tier: 2, reqLvl: 10, icon: 'assets/armors/head/head_enemy_bone.png',
    bonus: { hp: 25, def: 10 },
    cost: { bone: 20, fine_bone: 1, gold: 350 },
  },
  bone_body: {
    nameZh: '骨頭上衣', nameEn: 'BONE CHEST',
    aliases: ['骨頭上衣', 'bone body', 'bone chest', 'bonebody'],
    kind: 'armor', slot: 'body', set: 'bone', tier: 2, reqLvl: 10, icon: 'assets/armors/body/body_enemy_bone.png',
    bonus: { hp: 45, def: 18 },
    cost: { bone: 30, fine_bone: 3, gold: 450 },
  },
  bone_legs: {
    nameZh: '骨頭下衣', nameEn: 'BONE LEGS',
    aliases: ['骨頭下衣', 'bone legs', 'bonelegs'],
    kind: 'armor', slot: 'legs', set: 'bone', tier: 2, reqLvl: 10, icon: 'assets/armors/legs/legs_enemy_bone.png',
    bonus: { hp: 30, def: 12 },
    cost: { bone: 25, fine_bone: 2, gold: 400 },
  },

  // Iron Armor Set (Tier 2, Lv.15, 2pc Set Bonus: +25 DEF)
  iron_helm: {
    nameZh: '鐵頭盔', nameEn: 'IRON HELM',
    aliases: ['鐵頭盔', '鐵防具頭', 'iron helm', 'ironhelm'],
    kind: 'armor', slot: 'head', set: 'iron', tier: 2, reqLvl: 15, icon: 'assets/armors/head/head_iron.png',
    bonus: { hp: 40, def: 16 },
    cost: { ore: 20, stone: 10, gold: 500 },
  },
  iron_body: {
    nameZh: '鐵上衣', nameEn: 'IRON CHEST',
    aliases: ['鐵上衣', '鐵甲', '鐵防具上身', 'iron body', 'iron chest', 'ironbody'],
    kind: 'armor', slot: 'body', set: 'iron', tier: 2, reqLvl: 15, icon: 'assets/armors/body/body_iron.png',
    bonus: { hp: 70, def: 28 },
    cost: { ore: 35, stone: 15, gold: 650 },
  },
  iron_legs: {
    nameZh: '鐵下衣', nameEn: 'IRON LEGS',
    aliases: ['鐵下衣', '鐵護腿', '鐵防具下身', 'iron legs', 'ironlegs'],
    kind: 'armor', slot: 'legs', set: 'iron', tier: 2, reqLvl: 15, icon: 'assets/armors/legs/legs_iron.png',
    bonus: { hp: 50, def: 20 },
    cost: { ore: 25, stone: 12, gold: 550 },
  },

  // Reinforced / Enemy Leather Armor Set (Tier 3, Lv.25, 2pc Set Bonus: +5% DR)
  enemy_leather_helm: {
    nameZh: '強化皮革頭盔', nameEn: 'REINFORCED LEATHER HELM',
    aliases: ['強化皮革頭盔', '敵人皮革頭盔', 'enemy leather helm', 'reinforced leather helm'],
    kind: 'armor', slot: 'head', set: 'enemy_leather', tier: 3, reqLvl: 25, icon: 'assets/armors/head/head_enemy_leather.png',
    bonus: { hp: 55, def: 18, dex: 2 },
    cost: { enemy_leather: 8, enemy_tooth: 6, gold: 2000 },
  },
  enemy_leather_body: {
    nameZh: '強化皮革上衣', nameEn: 'REINFORCED LEATHER CHEST',
    aliases: ['強化皮革上衣', '敵人皮革上衣', 'enemy leather body', 'reinforced leather chest'],
    kind: 'armor', slot: 'body', set: 'enemy_leather', tier: 3, reqLvl: 25, icon: 'assets/armors/body/body_enemy_leather.png',
    bonus: { hp: 95, def: 30, dex: 3 },
    cost: { enemy_leather: 14, enemy_tooth: 10, gold: 2800 },
  },
  enemy_leather_legs: {
    nameZh: '強化皮革下衣', nameEn: 'REINFORCED LEATHER LEGS',
    aliases: ['強化皮革下衣', '敵人皮革下衣', 'enemy leather legs', 'reinforced leather legs'],
    kind: 'armor', slot: 'legs', set: 'enemy_leather', tier: 3, reqLvl: 25, icon: 'assets/armors/legs/legs_enemy_leather.png',
    bonus: { hp: 65, def: 22, dex: 2 },
    cost: { enemy_leather: 10, enemy_tooth: 8, gold: 2400 },
  },

  // Diamond Armor Set (Tier 4, Lv.35, 3pc Set Bonus: +60 DEF & +8% DR)
  diamond_helm: {
    nameZh: '鑽石頭盔', nameEn: 'DIAMOND HELM',
    aliases: ['鑽石頭盔', '鑽石裝頭', 'diamond helm', 'diamondhelm'],
    kind: 'armor', slot: 'head', set: 'diamond', tier: 4, reqLvl: 35, icon: 'assets/armors/head/head_diamond.png',
    bonus: { hp: 90, def: 34, atk: 6 },
    cost: { mithril_ore: 12, crystal_core: 2, scorpion_shell: 2, gold: 7500 },
  },
  diamond_body: {
    nameZh: '鑽石上衣', nameEn: 'DIAMOND CHEST',
    aliases: ['鑽石上衣', '鑽石甲', '鑽石裝上身', 'diamond body', 'diamond chest', 'diamondbody'],
    kind: 'armor', slot: 'body', set: 'diamond', tier: 4, reqLvl: 35, icon: 'assets/armors/body/body_diamond.png',
    bonus: { hp: 150, def: 56, atk: 10 },
    cost: { mithril_ore: 20, crystal_core: 3, scorpion_shell: 3, gold: 9500 },
  },
  diamond_legs: {
    nameZh: '鑽石下衣', nameEn: 'DIAMOND LEGS',
    aliases: ['鑽石下衣', '鑽石護腿', '鑽石裝下身', 'diamond legs', 'diamondlegs'],
    kind: 'armor', slot: 'legs', set: 'diamond', tier: 4, reqLvl: 35, icon: 'assets/armors/legs/legs_diamond.png',
    bonus: { hp: 110, def: 40, atk: 6 },
    cost: { mithril_ore: 15, crystal_core: 2, scorpion_shell: 2, gold: 8000 },
  },

  // Carapace Armor Set (Lv.33, 3pc Set Bonus: 15% melee attacker root 1s + 30% ranged attack BLOCK!)
  carapace_helm: {
    nameZh: '甲殼頭盔', nameEn: 'CARAPACE HELM',
    aliases: ['甲殼頭盔', '蜘蛛甲殼頭盔', 'carapace helm', 'carapacehelm'],
    kind: 'armor', slot: 'head', set: 'carapace', tier: 4, reqLvl: 33, icon: 'assets/armors/head/head_carapace.png',
    bonus: { hp: 72, def: 30 },
    cost: { spider_carapace: 10, spider_silk: 5, gold: 5500 },
  },
  carapace_body: {
    nameZh: '甲殼裝甲', nameEn: 'CARAPACE ARMOR',
    aliases: ['甲殼裝甲', '甲殼上衣', '蜘蛛甲殼裝甲', 'carapace armor', 'carapace body'],
    kind: 'armor', slot: 'body', set: 'carapace', tier: 4, reqLvl: 33, icon: 'assets/armors/body/body_carapace.png',
    bonus: { hp: 128, def: 50 },
    cost: { spider_carapace: 20, spider_silk: 15, gold: 7000 },
  },
  carapace_legs: {
    nameZh: '甲殼下身', nameEn: 'CARAPACE LEGS',
    aliases: ['甲殼下身', '甲殼下衣', '蜘蛛甲殼下身', 'carapace legs', 'carapacelegs'],
    kind: 'armor', slot: 'legs', set: 'carapace', tier: 4, reqLvl: 33, icon: 'assets/armors/legs/legs_carapace.png',
    bonus: { hp: 90, def: 36 },
    cost: { spider_carapace: 15, spider_silk: 10, gold: 6000 },
  },

  // Crystal Armor Set (Lv.40, 3pc Set Bonus: absorb 50% Max HP -> random Explosion 300% main stat vs foes+summons OR 10s Stun ALL units incl. allies! Once per dungeon / 3m OW CD)
  crystal_helm: {
    nameZh: '水晶頭盔', nameEn: 'CRYSTAL HELM',
    aliases: ['水晶頭盔', 'crystal helm', 'crystalhelm'],
    kind: 'armor', slot: 'head', set: 'crystal', tier: 5, reqLvl: 40, icon: 'assets/armors/head/head_crystal.png',
    bonus: { hp: 115, def: 44, atk: 10 },
    cost: { scorpion_shell: 5, crystal_core: 15, gold: 10000 },
  },
  crystal_body: {
    nameZh: '水晶裝甲', nameEn: 'CRYSTAL ARMOR',
    aliases: ['水晶裝甲', '水晶上衣', 'crystal armor', 'crystal body'],
    kind: 'armor', slot: 'body', set: 'crystal', tier: 5, reqLvl: 40, icon: 'assets/armors/body/body_crystal.png',
    bonus: { hp: 195, def: 72, atk: 18 },
    cost: { scorpion_shell: 10, crystal_core: 30, gold: 14000 },
  },
  crystal_legs: {
    nameZh: '水晶下身', nameEn: 'CRYSTAL LEGS',
    aliases: ['水晶下身', '水晶下衣', 'crystal legs', 'crystallegs'],
    kind: 'armor', slot: 'legs', set: 'crystal', tier: 5, reqLvl: 40, icon: 'assets/armors/legs/legs_crystal.png',
    bonus: { hp: 140, def: 52, atk: 10 },
    cost: { scorpion_shell: 7, crystal_core: 25, gold: 11500 },
  },

  // ---- Newly Opened Weapon Series Recipes (Wood/Stone 0G, Fish Bone ~150G, Sea Ore Lv.50 [no shield], Elite Bone/Fang Lv.38; Diamond CLOSED) ----
  // Wood Series (Lv.5 — 0 Gold)
  wood_sword:  { nameZh: '木劍',   nameEn: 'WOOD SWORD',      aliases: ['木劍', 'wood sword'],   kind: 'weapon', icon: 'assets/weapons/1h/1h_sword_wood.png', cost: { wood: 8 } },
  wood_2h:     { nameZh: '木大劍', nameEn: 'WOOD GREATSWORD', aliases: ['木大劍'],               kind: 'weapon', icon: 'assets/weapons/2h/2h_sword_wood.png', cost: { wood: 14 } },
  wood_bow:    { nameZh: '木弓',   nameEn: 'WOOD BOW',        aliases: ['木弓', 'wood bow'],     kind: 'weapon', icon: 'assets/weapons/bow/bow_wood.png',          cost: { wood: 10 } },
  wood_staff:  { nameZh: '木杖',   nameEn: 'WOOD STAFF',      aliases: ['木杖', 'wood staff'],   kind: 'weapon', icon: 'assets/weapons/staff/staff_wood.png',        cost: { wood: 10 } },
  wood_shield: { nameZh: '木盾',   nameEn: 'WOOD SHIELD',     aliases: ['木盾', 'wood shield'],  kind: 'weapon', icon: 'assets/weapons/shield/shield_wood.png',       cost: { wood: 12 } },
  // Stone Series (Lv.10 — 0 Gold)
  stone_sword:  { nameZh: '石劍',   nameEn: 'STONE SWORD',      aliases: ['石劍', 'stone sword'],  kind: 'weapon', icon: 'assets/weapons/1h/1h_sword_stone.png', cost: { stone: 8, wood: 4 } },
  stone_2h:     { nameZh: '石大劍', nameEn: 'STONE GREATSWORD', aliases: ['石大劍'],               kind: 'weapon', icon: 'assets/weapons/2h/2h_sword_stone.png', cost: { stone: 14, wood: 6 } },
  stone_bow:    { nameZh: '石弓',   nameEn: 'STONE BOW',        aliases: ['石弓'],                 kind: 'weapon', icon: 'assets/weapons/bow/bow_stone.png',          cost: { stone: 8, wood: 6 } },
  stone_staff:  { nameZh: '石杖',   nameEn: 'STONE STAFF',      aliases: ['石杖'],                 kind: 'weapon', icon: 'assets/weapons/staff/staff_stone.png',        cost: { stone: 10, wood: 5 } },
  stone_shield: { nameZh: '石盾',   nameEn: 'STONE SHIELD',     aliases: ['石盾'],                 kind: 'weapon', icon: 'assets/weapons/shield/shield_stone.png',       cost: { stone: 12, wood: 4 } },
  // Fish Bone Series (Lv.12 — ~150G; 30% bleed 2s @ 8 HP/s!)
  fish_bone_sword:  { nameZh: '魚骨劍',   nameEn: 'FISH BONE SWORD',      aliases: ['魚骨劍', 'fish bone sword'], kind: 'weapon', icon: 'assets/weapons/1h/1h_sword_fish_bone.png', cost: { fish_bone: 8, wood: 4, gold: 150 } },
  fish_bone_2h:     { nameZh: '魚骨大劍', nameEn: 'FISH BONE GREATSWORD', aliases: ['魚骨大劍'],                  kind: 'weapon', icon: 'assets/weapons/2h/2h_sword_fish_bone.png', cost: { fish_bone: 14, wood: 6, gold: 170 } },
  fish_bone_bow:    { nameZh: '魚骨弓',   nameEn: 'FISH BONE BOW',        aliases: ['魚骨弓'],                    kind: 'weapon', icon: 'assets/weapons/bow/bow_fish_bone.png',          cost: { fish_bone: 10, wood: 6, gold: 150 } },
  fish_bone_staff:  { nameZh: '魚骨法杖', nameEn: 'FISH BONE STAFF',      aliases: ['魚骨法杖', '魚骨杖'],        kind: 'weapon', icon: 'assets/weapons/staff/staff_fish_bone.png',        cost: { fish_bone: 10, wood: 5, gold: 150 } },
  fish_bone_shield: { nameZh: '魚骨盾',   nameEn: 'FISH BONE SHIELD',     aliases: ['魚骨盾'],                    kind: 'weapon', icon: 'assets/weapons/shield/shield_fish_bone.png',       cost: { fish_bone: 12, wood: 4, gold: 150 } },
  // Iron Series (Lv.15)
  iron_sword:  { nameZh: '鐵劍',   nameEn: 'IRON SWORD',      aliases: ['鐵劍', 'iron sword'],   kind: 'weapon', icon: 'assets/weapons/1h/1h_sword_iron.png', cost: { iron: 8, wood: 4, gold: 500 } },
  iron_2h:     { nameZh: '鐵大劍', nameEn: 'IRON GREATSWORD', aliases: ['鐵大劍'],               kind: 'weapon', icon: 'assets/weapons/2h/2h_sword_iron.png', cost: { iron: 14, wood: 6, gold: 700 } },
  iron_bow:    { nameZh: '鐵弓',   nameEn: 'IRON BOW',        aliases: ['鐵弓'],                 kind: 'weapon', icon: 'assets/weapons/bow/bow_iron.png',          cost: { iron: 8, wood: 6, gold: 550 } },
  iron_staff:  { nameZh: '鐵法杖', nameEn: 'IRON STAFF',      aliases: ['鐵法杖'],               kind: 'weapon', icon: 'assets/weapons/staff/staff_iron.png',        cost: { iron: 10, wood: 5, gold: 550 } },
  iron_shield: { nameZh: '鐵盾',   nameEn: 'IRON SHIELD',     aliases: ['鐵盾'],                 kind: 'weapon', icon: 'assets/weapons/shield/shield_iron.png',       cost: { iron: 12, wood: 4, gold: 600 } },
  // [HIDDEN] Sea Ore Series (Lv.50) — 暫不公開合成與圖鑑！
  // Reinforced Leather Series (Lv.24)
  enemy_leather_bow:    { nameZh: '強化皮革弓',   nameEn: 'REINFORCED LEATHER BOW',    aliases: ['強化皮革弓', '皮革弓'],   kind: 'weapon', icon: 'assets/weapons/bow/bow_enemy_leather.png',    cost: { enemy_leather: 10, wood: 6, gold: 1900 } },
  enemy_leather_staff:  { nameZh: '強化皮革法杖', nameEn: 'REINFORCED LEATHER STAFF',  aliases: ['強化皮革法杖', '皮革杖'], kind: 'weapon', icon: 'assets/weapons/staff/staff_enemy_leather.png',  cost: { enemy_leather: 10, wood: 6, gold: 2000 } },
  enemy_leather_shield: { nameZh: '強化皮革盾',   nameEn: 'REINFORCED LEATHER SHIELD', aliases: ['強化皮革盾', '皮革盾'],   kind: 'weapon', icon: 'assets/weapons/shield/shield_enemy_leather.png', cost: { enemy_leather: 14, wood: 4, gold: 2200 } },
  // Elite Goblin Bone Series (Lv.38 — 精英哥布林硬骨 + 鐵錠 + 強化皮革 + 魔法水晶 / 秘銀礦石)
  enemy_bone_sword:  { nameZh: '精英哥布林硬骨劍',   nameEn: 'ELITE GOBLIN BONE SWORD',      aliases: ['精英哥布林硬骨劍', '精英硬骨劍', '硬骨劍'],     kind: 'weapon', icon: 'assets/weapons/1h/1h_sword_enemy_bone.png', cost: { enemy_bone: 18, iron: 12, enemy_leather: 10, mithril_ore: 12, gold: 8500 } },
  enemy_bone_2h:     { nameZh: '精英哥布林硬骨大劍', nameEn: 'ELITE GOBLIN BONE GREATSWORD', aliases: ['精英哥布林硬骨大劍', '精英硬骨大劍', '硬骨大劍'], kind: 'weapon', icon: 'assets/weapons/2h/2h_sword_enemy_bone.png', cost: { enemy_bone: 26, iron: 16, enemy_leather: 14, mithril_ore: 18, gold: 10500 } },
  enemy_bone_bow:    { nameZh: '精英哥布林硬骨弓',   nameEn: 'ELITE GOBLIN BONE BOW',        aliases: ['精英哥布林硬骨弓', '精英硬骨弓', '硬骨弓'],     kind: 'weapon', icon: 'assets/weapons/bow/bow_enemy_bone.png',          cost: { enemy_bone: 18, iron: 10, enemy_leather: 14, magic_crystal: 8, gold: 9000 } },
  enemy_bone_staff:  { nameZh: '精英哥布林硬骨法杖', nameEn: 'ELITE GOBLIN BONE STAFF',      aliases: ['精英哥布林硬骨法杖', '精英硬骨法杖', '硬骨法杖'], kind: 'weapon', icon: 'assets/weapons/staff/staff_enemy_bone.png',        cost: { enemy_bone: 18, iron: 10, enemy_leather: 10, magic_crystal: 10, gold: 9200 } },
  enemy_bone_shield: { nameZh: '精英哥布林硬骨盾',   nameEn: 'ELITE GOBLIN BONE SHIELD',     aliases: ['精英哥布林硬骨盾', '精英硬骨盾', '硬骨盾'],     kind: 'weapon', icon: 'assets/weapons/shield/shield_enemy_bone.png',       cost: { enemy_bone: 20, iron: 14, enemy_leather: 12, mithril_ore: 14, gold: 9200 } },
  // Elite Goblin Fang Series (Lv.38 — 精英哥布林利齒 + 鐵錠 + 強化皮革 + 魔法水晶 / 秘銀礦石)
  enemy_tooth_sword:  { nameZh: '精英哥布林利齒劍',   nameEn: 'ELITE GOBLIN FANG SWORD',      aliases: ['精英哥布林利齒劍', '精英利齒劍', '利齒劍'],     kind: 'weapon', icon: 'assets/weapons/1h/1h_sword_enemy_tooth.png', cost: { enemy_tooth: 18, iron: 12, enemy_leather: 10, mithril_ore: 12, gold: 8500 } },
  enemy_tooth_2h:     { nameZh: '精英哥布林利齒大劍', nameEn: 'ELITE GOBLIN FANG GREATSWORD', aliases: ['精英哥布林利齒大劍', '精英利齒大劍', '利齒大劍'], kind: 'weapon', icon: 'assets/weapons/2h/2h_sword_enemy_tooth.png', cost: { enemy_tooth: 26, iron: 16, enemy_leather: 14, mithril_ore: 18, gold: 10500 } },
  enemy_tooth_bow:    { nameZh: '精英哥布林利齒弓',   nameEn: 'ELITE GOBLIN FANG BOW',        aliases: ['精英哥布林利齒弓', '精英利齒弓', '利齒弓'],     kind: 'weapon', icon: 'assets/weapons/bow/bow_enemy_tooth.png',          cost: { enemy_tooth: 18, iron: 10, enemy_leather: 14, magic_crystal: 8, gold: 9000 } },
  enemy_tooth_staff:  { nameZh: '精英哥布林利齒法杖', nameEn: 'ELITE GOBLIN FANG STAFF',      aliases: ['精英哥布林利齒法杖', '精英利齒法杖', '利齒法杖'], kind: 'weapon', icon: 'assets/weapons/staff/staff_enemy_tooth.png',        cost: { enemy_tooth: 18, iron: 10, enemy_leather: 10, magic_crystal: 10, gold: 9200 } },
  enemy_tooth_shield: { nameZh: '精英哥布林利齒盾',   nameEn: 'ELITE GOBLIN FANG SHIELD',     aliases: ['精英哥布林利齒盾', '精英利齒盾', '利齒盾'],     kind: 'weapon', icon: 'assets/weapons/shield/shield_enemy_tooth.png',       cost: { enemy_tooth: 20, iron: 14, enemy_leather: 12, mithril_ore: 14, gold: 9200 } },
  // [CLOSED] Diamond Weapon Series (diamond_sword / diamond_2h / diamond_bow / diamond_staff / diamond_shield) — 暫不開放合成！

  // ---- Corrupted Forest (Grove Raid Lv.46) Armor Set — 素材×2, 30,000G each ----
  // 3pc Set Bonus: Skill cast summons 1 Sapling (max 1/player, no attack, 15px non-stackable +3% ATK & +3% DEF aura!)
  corrupted_treant_helm: {
    nameZh: '腐化古樹頭盔', nameEn: 'CORRUPTED TREANT HELM',
    aliases: ['腐化古樹頭盔', '腐化頭盔', 'corrupted treant helm'],
    kind: 'armor', slot: 'head', set: 'corrupted_treant', tier: 6, reqLvl: 46, icon: 'assets/armors/head/head_corrupted_treant.png',
    bonus: { hp: 95, def: 55 }, skillDmgBonus: 0.02, cdrBonus: 0.01,
    cost: { corrupted_wood: 12, corrupted_flower_petal: 8, magic_crystal: 8, enemy_leather: 8, gold: 30000 },
  },
  corrupted_treant_body: {
    nameZh: '腐化古樹胸甲', nameEn: 'CORRUPTED TREANT CHEST',
    aliases: ['腐化古樹胸甲', '腐化胸甲', 'corrupted treant body', 'corrupted treant chest'],
    kind: 'armor', slot: 'body', set: 'corrupted_treant', tier: 6, reqLvl: 46, icon: 'assets/armors/body/body_corrupted_treant.png',
    bonus: { hp: 145, def: 75 }, skillDmgBonus: 0.02, cdrBonus: 0.01,
    cost: { corrupted_wood: 20, corrupted_flower_petal: 12, magic_crystal: 12, enemy_leather: 12, gold: 30000 },
  },
  corrupted_treant_legs: {
    nameZh: '腐化古樹護腿', nameEn: 'CORRUPTED TREANT LEGS',
    aliases: ['腐化古樹護腿', '腐化護腿', 'corrupted treant legs'],
    kind: 'armor', slot: 'legs', set: 'corrupted_treant', tier: 6, reqLvl: 46, icon: 'assets/armors/legs/legs_corrupted_treant.png',
    bonus: { hp: 115, def: 62 }, skillDmgBonus: 0.02, cdrBonus: 0.01,
    cost: { corrupted_wood: 16, corrupted_flower_petal: 10, magic_crystal: 10, enemy_leather: 10, gold: 30000 },
  },

  // ---- Corrupted Forest (Grove Raid Lv.46) Weapons — 素材×2, 45,000G each ----
  corrupted_branch_sword: { nameZh: '腐化樹枝單手劍', nameEn: 'CORRUPTED BRANCH SWORD',     aliases: ['腐化樹枝單手劍', '腐化單手劍'], kind: 'weapon', icon: 'assets/weapons/1h/1h_corrupted_branch.png', cost: { corrupted_branch: 12, corrupted_thorn: 12, mithril_ore: 12, magic_crystal: 8, gold: 45000 } },
  corrupted_treant_2h:    { nameZh: '腐化古樹大劍',   nameEn: 'CORRUPTED TREANT GREATSWORD', aliases: ['腐化古樹大劍', '腐化大劍'],   kind: 'weapon', icon: 'assets/weapons/2h/2h_corrupted_treant.png', cost: { corrupted_branch: 20, corrupted_thorn: 16, mithril_ore: 16, magic_crystal: 12, gold: 45000 } },
  corrupted_thorn_dagger: { nameZh: '腐化花刺飛刀',   nameEn: 'CORRUPTED THORN DAGGER',     aliases: ['腐化花刺飛刀', '腐化飛刀'],   kind: 'weapon', icon: 'assets/weapons/1h/1h_corrupted_thorn_dagger.png', cost: { corrupted_branch: 10, corrupted_thorn: 16, spider_silk: 12, magic_crystal: 8, gold: 45000 } },
  corrupted_thorn_bow:    { nameZh: '腐化花刺長弓',   nameEn: 'CORRUPTED THORN BOW',        aliases: ['腐化花刺長弓', '腐化長弓'],   kind: 'weapon', icon: 'assets/weapons/bow/bow_corrupted_thorn.png', cost: { corrupted_branch: 12, corrupted_thorn: 16, spider_silk: 16, magic_crystal: 8, gold: 45000 } },
  corrupted_heart_staff:  { nameZh: '腐化心木法杖',   nameEn: 'CORRUPTED HEART STAFF',      aliases: ['腐化心木法杖', '腐化法杖'],   kind: 'weapon', icon: 'assets/weapons/staff/staff_corrupted_heart.png', cost: { corrupted_branch: 16, corrupted_thorn: 12, magic_crystal: 16, treant_elder_branch: 2, gold: 45000 } },

  // ---- Goblin Warlord Fang Weapons (Lv.40-42 — Berserk: 15/25 hits -> +5%/+15% ATK 5s, 3s decay) ----
  warlord_fang_sword:   { nameZh: '酋長之牙短劍',   nameEn: 'WARLORD FANG SWORD',      aliases: ['酋長之牙短劍', '酋長短劍'],     kind: 'weapon', icon: 'assets/weapons/1h/1h_warlord_fang.png', cost: { goblin_blade: 2, enemy_bone: 6, enemy_leather: 4, iron: 6, gold: 3500 } },
  warlord_fang_daggers: { nameZh: '酋長之牙雙匕首', nameEn: 'WARLORD FANG DAGGERS',    aliases: ['酋長之牙雙匕首', '酋長雙匕首', '酋長匕首'], kind: 'weapon', icon: 'assets/weapons/1h/1h_warlord_fang_daggers.png', cost: { goblin_blade: 2, enemy_tooth: 6, enemy_leather: 4, iron: 4, gold: 3500 } },
  warlord_fang_2h:      { nameZh: '酋長之牙雙手劍', nameEn: 'WARLORD FANG GREATSWORD', aliases: ['酋長之牙雙手劍', '酋長雙手劍'], kind: 'weapon', icon: 'assets/weapons/2h/2h_warlord_fang.png', cost: { goblin_blade: 4, enemy_bone: 8, warlord_crest: 1, mithril_ore: 6, gold: 5000 } },

  // ---- Obsidian Volcanic Rift (Lv.48-54) Consumables, Magma Scale Set (T2), 5 Weapons & Flamebringer Charm ----
  cooling_tonic: {
    nameZh: '清涼秘藥', nameEn: 'COOLING TONIC',
    aliases: ['清涼秘藥', '清涼藥水', 'cooling tonic', 'cooling_tonic', 'tonic'],
    kind: 'item', icon: 'assets/materials/cooling_tonic.png',
    cost: { fire_lizard_tongue: 15, fish: 15, worm_meat: 15, treant_sap: 15, flower_nectar: 15, gold: 2000 },
  },
  lava_eel_bait: {
    nameZh: '熔岩鰻誘餌', nameEn: 'LAVA EEL BAIT',
    aliases: ['熔岩鰻誘餌', '誘餌', 'lava eel bait', 'lava_eel_bait', 'bait'],
    kind: 'item', icon: 'assets/materials/lava_eel_bait.png',
    cost: { fire_lizard_tongue: 10, flame_core: 8, fish: 20, mithril_ore: 10, gold: 8000 },
  },
  magma_helm: {
    nameZh: '熔岩鱗甲頭盔', nameEn: 'MAGMA SCALE HELM',
    aliases: ['熔岩鱗甲頭盔', '熔岩頭盔', 'magma helm', 'magma scale helm'],
    kind: 'armor', slot: 'head', set: 'magma_scale', tier: 7, reqLvl: 53, icon: 'assets/armors/head/head_magma_scale.png',
    bonus: { hp: 120, def: 68 },
    cost: { magma_scale: 20, flame_core: 5, flame_horseshoe: 1, gold: 22000 },
  },
  magma_body: {
    nameZh: '熔岩鱗甲胸甲', nameEn: 'MAGMA SCALE CHEST',
    aliases: ['熔岩鱗甲胸甲', '熔岩胸甲', 'magma body', 'magma chest', 'magma scale chest'],
    kind: 'armor', slot: 'body', set: 'magma_scale', tier: 7, reqLvl: 53, icon: 'assets/armors/body/body_magma_scale.png',
    bonus: { hp: 185, def: 92 },
    cost: { magma_scale: 35, flame_core: 15, lava_eel_heart: 1, lava_fang: 10, gold: 32000 },
  },
  magma_legs: {
    nameZh: '熔岩鱗甲護腿', nameEn: 'MAGMA SCALE LEGS',
    aliases: ['熔岩鱗甲護腿', '熔岩護腿', 'magma legs', 'magma scale legs'],
    kind: 'armor', slot: 'legs', set: 'magma_scale', tier: 7, reqLvl: 53, icon: 'assets/armors/legs/legs_magma_scale.png',
    bonus: { hp: 145, def: 76 },
    cost: { magma_scale: 27, flame_core: 10, flame_horseshoe: 2, gold: 26000 },
  },
  lava_fang_sword:    { nameZh: '熔岩犬牙劍',   nameEn: 'LAVA FANG SWORD',           aliases: ['熔岩犬牙劍', '犬牙劍', 'lava fang sword'],        kind: 'weapon', gearTier: 'T2', icon: 'assets/weapons/1h/1h_lava_fang.png',     cost: { lava_fang: 14, flame_core: 6, mithril_ingot: 4, gold: 28000 } },
  obsidian_flame_2h:  { nameZh: '烈焰黑曜大劍', nameEn: 'OBSIDIAN FLAME GREATSWORD', aliases: ['烈焰黑曜大劍', '黑曜大劍', 'obsidian flame 2h'],  kind: 'weapon', gearTier: 'T4', icon: 'assets/weapons/2h/2h_obsidian_flame.png', cost: { magma_scale: 16, scorpion_shell: 8, flame_core: 8, goblin_blade: 2, gold: 38000 } },
  flame_core_bow:     { nameZh: '火核長弓',     nameEn: 'FLAME CORE LONGBOW',        aliases: ['火核長弓', '火核弓', 'flame core bow'],           kind: 'weapon', gearTier: 'T2', icon: 'assets/weapons/bow/bow_flame_core.png',        cost: { flame_core: 10, lava_fang: 10, spider_silk: 16, corrupted_wood: 8, gold: 30000 } },
  blazing_holy_staff: { nameZh: '熾焰聖杖',     nameEn: 'BLAZING HOLY STAFF',        aliases: ['熾焰聖杖', '熾焰杖', 'blazing holy staff'],       kind: 'weapon', gearTier: 'T2', icon: 'assets/weapons/staff/staff_blazing_holy.png',    cost: { flame_core: 12, flame_horseshoe: 4, magic_crystal: 16, gold: 35000 } },
  magma_scale_shield: { nameZh: '熔岩鱗盾',     nameEn: 'MAGMA SCALE SHIELD',        aliases: ['熔岩鱗盾', '熔岩盾', 'magma scale shield'],       kind: 'weapon', gearTier: 'T2', icon: 'assets/weapons/shield/shield_magma_scale.png',    cost: { lava_fang: 6, magma_scale: 16, flame_horseshoe: 3, iron: 12, mithril_ingot: 4, gold: 30000 } },
  // ---- Craftable Accessories (設計規則：日後大部份可合成飾品配方一律預設納入 warlord_crest 酋長徽章作為核心素材) ----
  flamebringer_charm: { nameZh: '烈焰使者護符', nameEn: 'FLAMEBRINGER CHARM',        aliases: ['烈焰使者護符', '烈焰護符', 'flamebringer charm'], kind: 'accessory', icon: 'assets/accessories/flamebringer_charm.png',    cost: { flame_horseshoe: 8, lava_eel_heart: 2, warlord_crest: 2, gold: 25000 } },
  seraph_cloak:       { nameZh: '熾天使斗篷',   nameEn: 'SERAPH CLOAK',              aliases: ['熾天使斗篷', '煉天使斗篷', 'seraph cloak'],       kind: 'accessory', icon: 'assets/accessories/seraph_cloak.png',          cost: { seraph_feather: 10, purifying_ember: 3, warlord_crest: 3, flame_core: 30, gold: 45000 } },
  tidal_pearl_necklace: { nameZh: '潮汐珍珠項鍊', nameEn: 'TIDAL PEARL NECKLACE',      aliases: ['潮汐珍珠項鍊', '潮汐項鍊', 'tidal pearl necklace'], kind: 'accessory', icon: 'assets/accessories/tidal_pearl_necklace.png', cost: { purifying_stone: 1, warlord_crest: 2, mithril_thread: 4, obsidian_pearl: 1, treant_elder_branch: 2, gold: 50000 } },
  heart_emblem:       { nameZh: '心臟徽章',     nameEn: 'HEART EMBLEM',              aliases: ['心臟徽章', 'heart emblem'],                       kind: 'accessory', icon: 'assets/accessories/heart_emblem.png',         cost: { elemental_crystal: 20, kraken_heart_charm: 1, thunder_core: 1, obsidian_god_core: 2, lava_eel_heart: 1, warlord_crest: 2, gold: 75000 } },
  // ---- New Refined Materials (Open) ----
  mithril_thread:     { nameZh: '秘銀線',       nameEn: 'MITHRIL THREAD',            aliases: ['秘銀線', 'mithril thread', 'mithril_thread'],    kind: 'item', icon: 'assets/materials/spider_silk.png',  cost: { mithril_dust: 15, spider_silk: 10, gold: 100 } },
  elemental_crystal:  { nameZh: '屬性水晶',     nameEn: 'ELEMENTAL CRYSTAL',         aliases: ['屬性水晶', 'elemental crystal', 'elemental_crystal'], kind: 'item', icon: 'assets/materials/elemental_crystal.png', cost: { crystal_core: 3, iron: 30, flame_core: 10, gold: 300 } },
  // ---- Abyssal Sea Refining & Sea Ore Gear (OPEN!) ----
  sea_ore:            { nameZh: '海礦石',       nameEn: 'SEA ORE',                   aliases: ['海礦石', 'sea ore', 'sea_ore'],                  kind: 'item',      icon: 'assets/materials/sea_ore.png',                cost: { sea_ore_raw: 5, gold: 0 } },
  sea_ore_sword:      { nameZh: '海礦劍',       nameEn: 'SEA ORE SWORD',             aliases: ['海礦劍', 'sea ore sword'],                       kind: 'weapon',    gearTier: 'T2', icon: 'assets/weapons/1h/1h_sword_sea_ore.png', cost: { sea_ore: 8, abyssal_scale: 15, sea_demon_core: 2, gold: 28000 } },
  sea_ore_2h:         { nameZh: '海礦大劍',     nameEn: 'SEA ORE GREATSWORD',        aliases: ['海礦大劍', 'sea ore 2h'],                        kind: 'weapon',    gearTier: 'T2', icon: 'assets/weapons/2h/2h_sword_sea_ore.png', cost: { sea_ore: 12, abyssal_scale: 20, sea_demon_core: 2, gold: 34000 } },
  sea_ore_bow:        { nameZh: '海礦弓',       nameEn: 'SEA ORE BOW',               aliases: ['海礦弓', 'sea ore bow'],                         kind: 'weapon',    gearTier: 'T2', icon: 'assets/weapons/bow/bow_sea_ore.png',         cost: { sea_ore: 8, abyssal_scale: 10, mithril_thread: 5, gold: 28000 } },
  sea_ore_staff:      { nameZh: '海礦法杖',     nameEn: 'SEA ORE STAFF',             aliases: ['海礦法杖', '海礦杖', 'sea ore staff'],           kind: 'weapon',    gearTier: 'T2', icon: 'assets/weapons/staff/staff_sea_ore.png',       cost: { sea_ore: 12, crystal_core: 15, elemental_crystal: 2, gold: 30000 } },
  sea_ore_shield:     { nameZh: '海礦盾',       nameEn: 'SEA ORE SHIELD',            aliases: ['海礦盾', 'sea ore shield'],                      kind: 'weapon',    gearTier: 'T2', icon: 'assets/weapons/shield/shield_sea_ore.png',      cost: { sea_ore: 10, abyssal_scale: 12, iron: 12, gold: 30000 } },
  sea_ore_helm:       { nameZh: '海礦頭盔',     nameEn: 'SEA ORE HELM',              aliases: ['海礦頭盔', 'sea ore helm'],                      kind: 'armor',     slot: 'head', set: 'sea_ore', tier: 7, gearTier: 'T2', reqLvl: 54, icon: 'assets/armors/head/head_sea_ore.png',     bonus: { hp: 135, def: 74 }, cost: { sea_ore: 10, abyssal_scale: 20, magma_scale: 20, gold: 24000 } },
  sea_ore_body:       { nameZh: '海礦胸甲',     nameEn: 'SEA ORE CHEST',             aliases: ['海礦胸甲', 'sea ore body', 'sea ore chest'],     kind: 'armor',     slot: 'body', set: 'sea_ore', tier: 7, gearTier: 'T2', reqLvl: 54, icon: 'assets/armors/body/body_sea_ore.png',    bonus: { hp: 205, def: 98 }, cost: { sea_ore: 20, tidal_pearl: 4, sea_demon_core: 1, gold: 34000 } },
  sea_ore_legs:       { nameZh: '海礦護腿',     nameEn: 'SEA ORE LEGS',              aliases: ['海礦護腿', 'sea ore legs'],                      kind: 'armor',     slot: 'legs', set: 'sea_ore', tier: 7, gearTier: 'T2', reqLvl: 54, icon: 'assets/armors/legs/legs_sea_ore.png',    bonus: { hp: 160, def: 82 }, moveSpeedBonus: 0.15, cost: { sea_ore: 14, abyssal_scale: 15, flame_horseshoe: 2, golem_core: 2, gold: 28000 } },

  // ---- Leather Set (Craftable from Dismantled Leather in addition to Shop!) ----
  leather_helm: {
    kind: 'armor', slot: 'head', set: 'leather', tier: 1, gearTier: 'T1', reqLvl: 1,
    nameZh: '普通皮革頭盔', nameEn: 'LEATHER HELM',
    aliases: ['普通皮革頭盔', '皮革頭盔', 'leather helm'],
    cost: { leather: 3, gold: 100 },
    bonus: { hp: 10, def: 4 },
    icon: 'assets/armors/head/head_leather.png',
  },
  leather_body: {
    kind: 'armor', slot: 'body', set: 'leather', tier: 1, gearTier: 'T1', reqLvl: 1,
    nameZh: '普通皮革上衣', nameEn: 'LEATHER BODY',
    aliases: ['普通皮革上衣', '皮革上衣', 'leather body'],
    cost: { leather: 5, gold: 150 },
    bonus: { hp: 18, def: 8 },
    icon: 'assets/armors/body/body_leather.png',
  },
  leather_legs: {
    kind: 'armor', slot: 'legs', set: 'leather', tier: 1, gearTier: 'T1', reqLvl: 1,
    nameZh: '普通皮革下衣', nameEn: 'LEATHER LEGS',
    aliases: ['普通皮革下衣', '皮革下衣', 'leather legs'],
    cost: { leather: 4, gold: 120 },
    bonus: { hp: 12, def: 5 },
    icon: 'assets/armors/legs/legs_leather.png',
  },

  // ---- Purified Ancient Treant Set (腐化古樹任一件 + 淨化石 = 古樹套, Lv.50, T3) ----
  ancient_treant_helm: {
    kind: 'armor', slot: 'head', set: 'ancient_treant', tier: 7, gearTier: 'T3', reqLvl: 50,
    nameZh: '古樹頭盔', nameEn: 'ANCIENT TREANT HELM',
    aliases: ['古樹頭盔', '淨化古樹頭盔', 'ancient treant helm'],
    cost: { corrupted_treant_helm: 1, purifying_stone: 1, gold: 8000 },
    bonus: { hp: 135, def: 62 },
    icon: 'assets/armors/head/head_ancient_treant.png',
  },
  ancient_treant_body: {
    kind: 'armor', slot: 'body', set: 'ancient_treant', tier: 7, gearTier: 'T3', reqLvl: 50,
    nameZh: '古樹胸甲', nameEn: 'ANCIENT TREANT CHEST',
    aliases: ['古樹胸甲', '淨化古樹胸甲', 'ancient treant body', 'ancient treant chest'],
    cost: { corrupted_treant_body: 1, purifying_stone: 1, gold: 12000 },
    bonus: { hp: 205, def: 98 },
    icon: 'assets/armors/body/body_ancient_treant.png',
  },
  ancient_treant_legs: {
    kind: 'armor', slot: 'legs', set: 'ancient_treant', tier: 7, gearTier: 'T3', reqLvl: 50,
    nameZh: '古樹護腿', nameEn: 'ANCIENT TREANT LEGS',
    aliases: ['古樹護腿', '淨化古樹護腿', 'ancient treant legs'],
    cost: { corrupted_treant_legs: 1, purifying_stone: 1, gold: 10000 },
    bonus: { hp: 150, def: 68 },
    icon: 'assets/armors/legs/legs_ancient_treant.png',
  },

  // ---- New Refined Materials, Utility Items (Saved Only) & Accessories ----
  power_core: {
    kind: 'material', tier: 6, gearTier: 'T3',
    nameZh: '動力核心', nameEn: 'POWER CORE',
    aliases: ['動力核心', 'power core', 'power_core'],
    cost: { golem_core: 3, scorpion_shell: 5, crystal_core: 2, flame_core: 10, mithril_dust: 3, gold: 5000 },
    outQty: 1,
    icon: 'assets/materials/power_core.png',
  },
  crystal_bomb: {
    kind: 'material', tier: 6, gearTier: 'T3',
    nameZh: '水晶炸彈', nameEn: 'CRYSTAL BOMB',
    aliases: ['水晶炸彈', 'crystal bomb', 'crystal_bomb'],
    cost: { golem_core: 20, crystal_powder: 50, gold: 3000 },
    outQty: 1,
    icon: 'assets/materials/crystal_bomb.png',
  },
  sea_ore_solution: {
    kind: 'material', tier: 7, gearTier: 'T3',
    nameZh: '海礦石溶液', nameEn: 'SEA ORE SOLUTION',
    aliases: ['海礦石溶液', 'sea ore solution', 'sea_ore_solution'],
    cost: { sea_ore: 10, purifying_ember: 1, gold: 2500 },
    outQty: 1,
    icon: 'assets/materials/sea_ore_solution.png',
  },
  sea_silver_thread: {
    kind: 'material', tier: 7, gearTier: 'T3',
    nameZh: '海銀線', nameEn: 'SEA SILVER THREAD',
    aliases: ['海銀線', 'sea silver thread', 'sea_silver_thread'],
    cost: { sea_ore_solution: 3, mithril_thread: 10, tidal_pearl_powder: 5, gold: 4000 },
    outQty: 1,
    icon: 'assets/materials/sea_silver_thread.png',
  },
  murloc_cloak: {
    kind: 'accessory', accessoryId: 'murloc_cloak', tier: 7,
    nameZh: '魚人斗篷', nameEn: 'MURLOC CLOAK',
    aliases: ['魚人斗篷', 'murloc cloak', 'murloc_cloak'],
    cost: { camo_cloth: 5, abyssal_scale: 45, sea_ore: 5, tidal_pearl_powder: 5, gold: 18000 },
    icon: 'assets/accessories/murloc_cloak.png',
  },

  // ---- Ghost Captain Raid Refined Materials & Gear (Lv.60) ----
  eternal_north_compass: {
    kind: 'material', tier: 8, gearTier: 'T4',
    nameZh: '永北羅盤', nameEn: 'ETERNAL NORTH COMPASS',
    aliases: ['永北羅盤', 'eternal north compass', 'eternal_north_compass'],
    cost: { cursed_compass: 5, purifying_ember: 1, tidal_pearl_powder: 15 },
    outQty: 1,
    icon: 'assets/materials/eternal_north_compass.png',
  },
  mechanical_part: {
    kind: 'material', tier: 8, gearTier: 'T4',
    nameZh: '機械部份', nameEn: 'MECHANICAL PART',
    aliases: ['機械部份', '機械零件', 'mechanical part', 'mechanical_part'],
    cost: { golem_core: 20, thunder_core: 1, sea_ore: 30 },
    outQty: 1,
    icon: 'assets/materials/mechanical_part.png',
  },
  premium_tech_leather: {
    kind: 'material', tier: 8, gearTier: 'T4',
    nameZh: '優質科技皮', nameEn: 'PREMIUM TECH LEATHER',
    aliases: ['優質科技皮', '科技皮', 'premium tech leather', 'premium_tech_leather'],
    cost: { magic_cloth: 2, camo_cloth: 1, enemy_leather: 10 },
    outQty: 1,
    icon: 'assets/materials/premium_tech_leather.png',
  },
  cursed_flintlock: {
    kind: 'weapon', weaponId: 'cursed_flintlock', tier: 10, gearTier: 'T4', reqLvl: 60,
    nameZh: '詛咒火槍', nameEn: 'CURSED FLINTLOCK',
    aliases: ['詛咒火槍', '火槍', 'cursed flintlock', 'cursed_flintlock'],
    cost: { ghost_coin: 20, eternal_north_compass: 2, power_core: 2, mechanical_part: 1, gold: 85000 },
    icon: 'assets/weapons/1h/1h_cursed_flintlock.png',
  },
  soul_lantern_staff: {
    kind: 'weapon', weaponId: 'soul_lantern_staff', tier: 10, gearTier: 'T4', reqLvl: 60,
    nameZh: '索魂提燈', nameEn: 'SOUL LANTERN STAFF',
    aliases: ['索魂提燈', '索魂提燈法杖', 'soul lantern', 'soul lantern staff', 'soul_lantern_staff'],
    cost: { ghost_coin: 20, soul_lantern_core: 4, sea_silver_thread: 6, gold: 100000 },
    icon: 'assets/weapons/staff/staff_soul_lantern.png',
  },
  spectral_captain_helm: {
    kind: 'armor', slot: 'head', set: 'spectral_captain', setGroup: 'spectral_captain_3pc', tier: 10, gearTier: 'T4', reqLvl: 60,
    nameZh: '冥艦船長三角帽', nameEn: 'SPECTRAL CAPTAIN TRICORNE',
    aliases: ['冥艦船長三角帽', '船長三角帽', '三角帽', 'spectral captain helm'],
    cost: { ghost_coin: 15, sea_silver_thread: 4, infernal_ash: 10, gold: 60000 },
    bonus: { hp: 210, def: 75 },
    icon: 'assets/armors/head/head_spectral_captain.png',
  },
  spectral_captain_coat: {
    kind: 'armor', slot: 'body', set: 'spectral_captain', setGroup: 'spectral_captain_3pc', tier: 10, gearTier: 'T4', reqLvl: 60,
    nameZh: '冥艦船長大衣', nameEn: 'SPECTRAL CAPTAIN COAT',
    aliases: ['冥艦船長大衣', '船長大衣', '大衣', 'spectral captain coat'],
    cost: { ghost_coin: 25, ancient_spirit_soul: 1, kraken_heart_charm: 2, gold: 85000 },
    bonus: { hp: 310, def: 113 },
    icon: 'assets/armors/body/body_spectral_captain.png',
  },
  spectral_captain_legs: {
    kind: 'armor', slot: 'legs', set: 'spectral_captain', setGroup: 'spectral_captain_3pc', tier: 10, gearTier: 'T4', reqLvl: 60,
    nameZh: '冥艦船長長靴', nameEn: 'SPECTRAL CAPTAIN BOOTS',
    aliases: ['冥艦船長長靴', '船長長靴', '長靴', 'spectral captain legs', 'spectral captain boots'],
    cost: { ghost_coin: 15, premium_tech_leather: 2, ancient_spirit_wood: 5, gold: 65000 },
    bonus: { hp: 230, def: 80 },
    icon: 'assets/armors/legs/legs_spectral_captain.png',
  },
  cursed_compass_charm: {
    kind: 'accessory', accessoryId: 'cursed_compass_charm', tier: 10,
    nameZh: '指向未知大陸的羅盤', nameEn: 'COMPASS TO UNCHARTED LANDS',
    aliases: ['指向未知大陸的羅盤', '未知大陸羅盤', '黑鬍子的詛咒羅盤', '詛咒羅盤飾品', 'compass to uncharted lands', 'cursed compass charm', 'cursed_compass_charm'],
    cost: { eternal_north_compass: 2, mechanical_part: 1, warlord_crest: 2, ghost_coin: 10, gold: 90000 },
    icon: 'assets/accessories/cursed_compass_charm.png',
  },

  // ---- Plague Mire (毒霧遺址, Lv.54-60 — LIVE!) ----
  plague_undead_helm: {
    kind: 'armor', slot: 'head', set: 'plague_undead', setGroup: 'plague_undead_3pc', tier: 9, gearTier: 'T3', reqLvl: 58,
    nameZh: '毒霧亡靈頭盔', nameEn: 'PLAGUE UNDEAD HELM',
    aliases: ['毒霧亡靈頭盔', 'plague undead helm'],
    cost: { necrotic_black_iron: 12, toxic_mist_essence: 15, shadow_cloth: 8, gold: 45000 },
    bonus: { hp: 190, def: 76 },
    icon: 'assets/armors/head/head_plague_undead.png',
  },
  plague_undead_body: {
    kind: 'armor', slot: 'body', set: 'plague_undead', setGroup: 'plague_undead_3pc', tier: 9, gearTier: 'T3', reqLvl: 58,
    nameZh: '毒霧亡靈胸甲', nameEn: 'PLAGUE UNDEAD CHEST',
    aliases: ['毒霧亡靈胸甲', 'plague undead body', 'plague undead chest'],
    cost: { necrotic_black_iron: 20, toxic_mist_essence: 25, shadow_cloth: 12, gold: 60000 },
    bonus: { hp: 280, def: 116 },
    icon: 'assets/armors/body/body_plague_undead.png',
  },
  plague_undead_legs: {
    kind: 'armor', slot: 'legs', set: 'plague_undead', setGroup: 'plague_undead_3pc', tier: 9, gearTier: 'T3', reqLvl: 58,
    nameZh: '毒霧亡靈護腿', nameEn: 'PLAGUE UNDEAD LEGS',
    aliases: ['毒霧亡靈護腿', 'plague undead legs'],
    cost: { necrotic_black_iron: 16, toxic_mist_essence: 18, shadow_cloth: 10, gold: 50000 },
    bonus: { hp: 210, def: 80 },
    icon: 'assets/armors/legs/legs_plague_undead.png',
  },
  black_swordsman_earring: {
    kind: 'accessory', accessoryId: 'black_swordsman_earring', tier: 10,
    nameZh: '黑劍士耳環', nameEn: 'BLACK SWORDSMAN EARRING',
    aliases: ['黑劍士耳環', 'black swordsman earring', 'black_swordsman_earring'],
    cost: { headless_soul_shard: 50, necrotic_black_iron: 20, shadow_cloth: 15, toxic_mist_essence: 20, gold: 100000 },
    icon: 'assets/accessories/black_swordsman_earring.png',
  },
};
