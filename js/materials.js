// ===== Embervale — Materials Registry =====
'use strict';

const MATERIALS = (() => {
  const LIST = {
    slime_gel:    { zh: '史萊姆凝膠', en: 'SLIME GEL',    category: 'monster', col: '#9fc28a', icon: 'assets/materials/slime_gel.png' },
    goblin_tooth: { zh: '哥布林牙齒', en: 'GOBLIN FANG',  category: 'monster', col: '#edd2ba', icon: 'assets/materials/goblin_tooth.png' },
    goblin_ear:   { zh: '哥布林耳',   en: 'GOBLIN EAR',   category: 'quest',   col: '#8cc253', icon: 'assets/materials/goblin_ear.png', questOnly: true },
    bone:         { zh: '骨頭',       en: 'BONE',         category: 'monster', col: '#ded0bc', icon: 'assets/materials/bone.png' },
    fine_bone:    { zh: '精品骨頭',   en: 'FINE BONE',    category: 'monster', col: '#fcf6eb', icon: 'assets/materials/fine_bone.png' },
    fish_bone:    { zh: '魚骨',       en: 'FISH BONE',    category: 'fish',    col: '#eef4f8', icon: 'assets/materials/fish_bone.png' },
    stone:        { zh: '石',         en: 'STONE',        category: 'ore',     col: '#9ea9bd', icon: 'assets/materials/stone.png' },
    golem_core:   { zh: '石魔像核心', en: 'GOLEM CORE',   category: 'boss',    col: '#f6c15b', icon: 'assets/materials/golem_core.png' },
    // Dropped & crafted weapons
    wood_club:    { zh: '木棍',       en: 'WOOD CLUB',    category: 'weapon',  col: '#bf834b', icon: 'assets/materials/wood_club.png' },
    bone_hand:    { zh: '骨手',       en: 'BONE HAND',    category: 'weapon',  col: '#ded0bc', icon: 'assets/materials/bone_hand.png' },
    tooth_club:   { zh: '牙棒',       en: 'TOOTH CLUB',   category: 'weapon',  col: '#edd2ba', icon: 'assets/materials/tooth_club.png' },
    bone_bow:     { zh: '骨弓',       en: 'BONE BOW',     category: 'weapon',  col: '#ded0bc', icon: 'assets/weapons/bow/bow_bone.png' },
    bone_sword:   { zh: '骨劍',       en: 'BONE SWORD',   category: 'weapon',  col: '#fcf6eb', icon: 'assets/weapons/1h/1h_sword_bone.png' },
    bone_shield:  { zh: '骨盾',       en: 'BONE SHIELD',  category: 'weapon',  col: '#ded0bc', icon: 'assets/weapons/shield/shield_bone.png' },
    bone_staff:   { zh: '骨頭杖',     en: 'BONE STAFF',   category: 'weapon',  col: '#fcf6eb', icon: 'assets/weapons/staff/staff_bone.png' },
    // Goblin Forest Trade Material & Drops
    magic_crystal:             { zh: '魔法水晶',       en: 'MAGIC CRYSTAL',     category: 'trade',  col: '#e580ff', icon: 'assets/materials/magic_crystal.png' },
    lv20_bow:                  { zh: '20級弓',         en: 'LV20 BOW',          category: 'weapon', col: '#b0bfd4', icon: 'assets/weapons/bow/bow_lv20.png' },
    goblin_shortbow:           { zh: '哥布林短弓',     en: 'GOBLIN SHORTBOW',   category: 'weapon', col: '#70f08c', icon: 'assets/weapons/bow/bow_goblin_short.png' },
    goblin_staff:              { zh: '哥布林法杖',     en: 'GOBLIN STAFF',      category: 'weapon', col: '#70f08c', icon: 'assets/weapons/staff/staff_goblin.png' },
    goblin_guard_shield:       { zh: '哥布林盾衛盾',   en: 'GUARD SHIELD',      category: 'weapon', col: '#b0bfd4', icon: 'assets/weapons/shield/shield_goblin_guard.png' },
    goblin_captain_greatsword: { zh: '哥布林隊長長劍', en: 'CAPTAIN SWORD',     category: 'weapon', col: '#f04a52', icon: 'assets/weapons/2h/2h_goblin_captain.png' },
    goblin_archer_hat:         { zh: '哥布林弓手帽',   en: 'ARCHER HAT',        category: 'armor',  col: '#70f08c', icon: 'assets/armors/head/head_goblin_archer.png' },
    goblin_wizard_robe:        { zh: '哥布林巫師長袍', en: 'WIZARD ROBE',       category: 'armor',  col: '#e580ff', icon: 'assets/armors/body/body_goblin_wizard.png' },
    goblin_guard_armor:        { zh: '哥布林盾衛重甲', en: 'GUARD ARMOR',       category: 'armor',  col: '#b0bfd4', icon: 'assets/armors/body/body_goblin_guard.png' },
    goblin_captain_helm:       { zh: '哥布林隊長頭盔', en: 'CAPTAIN HELM',      category: 'armor',  col: '#ffe066', icon: 'assets/armors/head/head_goblin_captain.png' },
    goblin_captain_body:       { zh: '哥布林隊長裝甲', en: 'CAPTAIN ARMOR',     category: 'armor',  col: '#ffe066', icon: 'assets/armors/body/body_goblin_captain.png' },
    goblin_captain_legs:       { zh: '哥布林隊長下甲', en: 'CAPTAIN LEGS',      category: 'armor',  col: '#ffe066', icon: 'assets/armors/legs/legs_goblin_captain.png' },
    goblin_cloak:              { zh: '哥布林斗篷',     en: 'GOBLIN CLOAK',      category: 'accessory', col: '#4a8c5c', icon: 'assets/materials/goblin_cloak.png' },
    goblin_daggers:            { zh: '哥布林雙刀',     en: 'GOBLIN DAGGERS',    category: 'weapon',    col: '#70f08c', icon: 'assets/weapons/1h/1h_goblin_daggers.png' },
    goblin_holy_staff:         { zh: '哥布林聖杖',     en: 'GOBLIN HOLY STAFF', category: 'weapon',    col: '#ffe066', icon: 'assets/weapons/staff/staff_goblin_holy.png' },
    // Ironpeak Mine Mountain Drops & Gear
    bat_wing:            { zh: '蝙蝠翅膀',       en: 'BAT WING',            category: 'alchemy', col: '#9d74b8', icon: 'assets/materials/bat_wing.png' },
    acid_fluid:          { zh: '酸液',           en: 'ACID FLUID',          category: 'alchemy', col: '#7cff4f', icon: 'assets/materials/acid_fluid.png' },
    spider_carapace:     { zh: '蜘蛛甲殼',       en: 'SPIDER CARAPACE',     category: 'monster', col: '#6f528c', icon: 'assets/materials/spider_carapace.png' },
    spider_fang:         { zh: '蜘蛛牙',         en: 'SPIDER FANG',         category: 'alchemy', col: '#d8e2ec', icon: 'assets/materials/spider_fang.png' },
    spider_silk:         { zh: '蜘蛛線',         en: 'SPIDER SILK',         category: 'monster', col: '#ffffff', icon: 'assets/materials/spider_silk.png' },
    worm_meat:           { zh: '岩蟲肉',         en: 'WORM MEAT',           category: 'alchemy', col: '#cc5a4a', icon: 'assets/materials/worm_meat.png' },
    mithril_ore:         { zh: '秘銀礦石',       en: 'MITHRIL ORE',         category: 'ore',     col: '#b8e4ff', icon: 'assets/materials/mithril_ore.png' },
    mithril_ingot:       { zh: '秘銀錠',         en: 'MITHRIL INGOT',       category: 'ore',     col: '#b8e4ff', icon: 'assets/materials/mithril_ingot.png' },
    treant_elder_branch: { zh: '樹精長老的樹枝', en: 'TREANT ELDER BRANCH', category: 'boss',    col: '#4ade80', icon: 'assets/materials/treant_elder_branch.png' },
    treant_sap:          { zh: '樹精樹液',       en: 'TREANT SAP',          category: 'monster', col: '#f5b83d', icon: 'assets/materials/treant_sap.png' },
    flower_nectar:       { zh: '花妖花蜜',       en: 'FLOWER NECTAR',       category: 'monster', col: '#ff88c2', icon: 'assets/materials/flower_nectar.png' },
    greater_healing_potion:  { zh: '高級回復藥',     en: 'GREATER HEALING POTION',  category: 'potion', col: '#ff5277', icon: 'assets/materials/greater_healing_potion.png' },
    superior_healing_potion: { zh: '特級回復藥水',   en: 'SUPERIOR HEALING POTION', category: 'potion', col: '#ff2e63', icon: 'assets/materials/superior_healing_potion.png' },
    mithril_staff:       { zh: '秘銀杖',         en: 'MITHRIL STAFF',       category: 'weapon',  col: '#b8e4ff', icon: 'assets/weapons/staff/staff_mithril.png' },
    carapace_shield:     { zh: '甲殼盾',         en: 'CARAPACE SHIELD',     category: 'weapon',  col: '#6f528c', icon: 'assets/weapons/shield/shield_carapace.png' },
    spider_fang_dagger:  { zh: '蜘蛛牙飛刀',     en: 'SPIDER FANG DAGGER',  category: 'weapon',  col: '#7cff4f', icon: 'assets/weapons/1h/1h_spider_fang_dagger.png' },
    spider_fang_bow:     { zh: '蜘蛛牙弓',       en: 'SPIDER FANG BOW',     category: 'weapon',  col: '#7cff4f', icon: 'assets/weapons/bow/bow_spider_fang.png' },
    crystal_core:        { zh: '水晶核心',       en: 'CRYSTAL CORE',        category: 'boss',    col: '#6eeaff', icon: 'assets/materials/crystal_core.png' },
    scorpion_shell:      { zh: '礦石蠍甲殼',     en: 'SCORPION SHELL',      category: 'boss',    col: '#aab6c6', icon: 'assets/materials/scorpion_shell.png' },
    miner_pickaxe:  { zh: '礦工十字鎬', en: 'MINER PICKAXE',  category: 'weapon', col: '#d0dae8', icon: 'assets/weapons/1h/1h_miner_pickaxe.png' },
    miner_helm:     { zh: '礦工安全帽', en: 'MINER HELM',     category: 'armor',  col: '#ffde5c', icon: 'assets/armors/head/head_miner_helm.png' },
    // Goblin Town Raid Chest Materials
    enemy_tooth:    { zh: '精英哥布林利齒', en: 'ELITE GOBLIN FANG',  category: 'raid', col: '#edd2ba', icon: 'assets/materials/enemy_tooth.png' },
    enemy_bone:     { zh: '精英哥布林硬骨', en: 'ELITE GOBLIN BONE',  category: 'raid', col: '#ded0bc', icon: 'assets/materials/enemy_bone.png' },
    enemy_leather:  { zh: '強化皮革',       en: 'REINFORCED LEATHER', category: 'raid', col: '#cc8460', icon: 'assets/materials/enemy_leather.png' },
    iron:           { zh: '鐵錠',           en: 'IRON INGOT',         category: 'raid', col: '#b3c2d9', icon: 'assets/materials/iron.png' },
    diamond:        { zh: '鑽石',           en: 'DIAMOND',            category: 'ore',  col: '#6eeaff', icon: 'assets/materials/diamond.png' },
    goblin_blade:   { zh: '酋長之牙（可合成短劍／匕首／雙手劍）', en: 'WARLORD FANG', category: 'raid', col: '#52c2eb', icon: 'assets/materials/goblin_blade.png' },
    warlord_crest:  { zh: '酋長徽章',       en: 'WARLORD CREST',      category: 'raid', col: '#c97ee8', icon: 'assets/materials/warlord_crest.png' },
    // Corrupted Forest Raid Materials & Boss Drops
    corrupted_heart:        { zh: '腐化之心',         en: 'CORRUPTED HEART',       category: 'alchemy',   col: '#c026d3', icon: 'assets/materials/corrupted_heart.png' },
    treant_king_dewdrop:    { zh: '樹王的水滴',       en: 'TREANT KING DEWDROP',   category: 'accessory', col: '#4ade80', icon: 'assets/accessories/treant_king_dewdrop.png' },
    corrupted_wood:         { zh: '腐化木材',         en: 'CORRUPTED WOOD',        category: 'raid',      col: '#7c3aed', icon: 'assets/materials/corrupted_wood.png' },
    corrupted_branch:       { zh: '腐化樹枝',         en: 'CORRUPTED BRANCH',      category: 'raid',      col: '#a855f7', icon: 'assets/materials/corrupted_branch.png' },
    corrupted_flower_petal: { zh: '腐化花朵',         en: 'CORRUPTED FLOWER',      category: 'raid',      col: '#f472b6', icon: 'assets/materials/corrupted_flower_petal.png' },
    corrupted_thorn:        { zh: '腐化花刺',         en: 'CORRUPTED THORN',       category: 'raid',      col: '#e11d48', icon: 'assets/materials/corrupted_thorn.png' },
    // Universal Raid Chest Ticket Drops
    extra_raid_1:           { zh: '額外副本入場次數 ×1', en: 'EXTRA RAID TICKET ×1', category: 'raid', col: '#ffe066', icon: 'assets/materials/extra_raid_1.png' },
    extra_raid_2:           { zh: '額外副本入場次數 ×2', en: 'EXTRA RAID TICKET ×2', category: 'raid', col: '#ff9d47', icon: 'assets/materials/extra_raid_2.png' },
    // Ironpeak Cavern 3-Boss Raid Drops
    dreadbore_axe:            { zh: '噬岩戰斧',     en: 'DREADBORE AXE',            category: 'weapon',    col: '#ff8a3d', icon: 'assets/weapons/1h/1h_dreadbore_axe.png' },
    obsidian_scorpion_helm:   { zh: '黑曜金蠍頭盔', en: 'OBSIDIAN SCORPION HELM',   category: 'armor',     col: '#f6c15b', icon: 'assets/armors/head/head_obsidian_scorpion.png' },
    obsidian_venom_charm:     { zh: '黑曜毒尾護符', en: 'OBSIDIAN VENOM CHARM',     category: 'accessory', col: '#f59e0b', icon: 'assets/materials/obsidian_venom_charm.png' },
    amethyst_conductor_staff: { zh: '紫晶雷核法杖', en: 'AMETHYST CONDUCTOR STAFF', category: 'weapon',    col: '#c084fc', icon: 'assets/weapons/staff/staff_amethyst_conductor.png' },
    thunder_core_necklace:    { zh: '雷核之心項鍊', en: 'THUNDER CORE NECKLACE',    category: 'accessory', col: '#6eeaff', icon: 'assets/materials/thunder_core_necklace.png' },
    purifying_stone:          { zh: '淨化石',       en: 'PURIFYING STONE',          category: 'raid',      col: '#88f3ff', icon: 'assets/materials/purifying_stone.png' },
  };

  function get(id) { return LIST[id] || null; }
  function name(id) { const m = LIST[id]; return m ? (m.en || m.zh || id) : String(id || '').toUpperCase(); }
  function all() { return Object.entries(LIST).map(([id, m]) => ({ id, ...m })); }

  return { LIST, get, name, all };
})();
