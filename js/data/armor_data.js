// ===== Modular Armor & Set Bonuses Data (assets/防具/armor_data.js) =====
'use strict';
const GAME_ARMOR_ITEMS = {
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
    // Abyssal Sea Dropped Armors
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
    // ---- Ancient World Treant (Lv.56) Dropped Armor: Spirit Treant Set (Lv.58, T4) ----
    spirit_treant_helm: {
      nameZh: '靈樹冠冕', nameEn: 'SPIRIT TREANT HELM',
      aliases: ['靈樹冠冕', '靈樹頭盔', 'spirit treant helm'],
      slot: 'head', set: 'spirit_treant', tier: 9, gearTier: 'T4', reqLvl: 58, icon: 'assets/armors/head/head_spirit_treant.png',
      bonus: { hp: 145, def: 76, fth: 6 }, autoCleanseCd: 10,
    },
    spirit_treant_body: {
      nameZh: '靈樹聖甲', nameEn: 'SPIRIT TREANT CHEST',
      aliases: ['靈樹聖甲', '靈樹胸甲', 'spirit treant body', 'spirit treant chest'],
      slot: 'body', set: 'spirit_treant', tier: 9, gearTier: 'T4', reqLvl: 58, icon: 'assets/armors/body/body_spirit_treant.png',
      bonus: { hp: 225, def: 110, dr: 0.05 }, hitRootChance: 0.20, hitRootDur: 1.5,
    },
    spirit_treant_legs: {
      nameZh: '靈樹護腿', nameEn: 'SPIRIT TREANT LEGS',
      aliases: ['靈樹護腿', 'spirit treant legs'],
      slot: 'legs', set: 'spirit_treant', tier: 9, gearTier: 'T4', reqLvl: 58, icon: 'assets/armors/legs/legs_spirit_treant.png',
      bonus: { hp: 165, def: 82 }, moveSpdMult: 1.10, lowHpHealPct: 0.15, lowHpHealCd: 45,
    },
    // ---- Ghost Captain Raid (Lv.60, 2-6P) Armor Set: Spectral Captain (T4) ----
    spectral_captain_helm: {
      nameZh: '冥艦船長三角帽', nameEn: 'SPECTRAL CAPTAIN TRICORNE',
      aliases: ['冥艦船長三角帽', '船長三角帽', '三角帽', 'spectral captain helm', 'spectral_captain_helm'],
      slot: 'head', set: 'spectral_captain', tier: 10, gearTier: 'T4', reqLvl: 60, icon: 'assets/armors/head/head_spectral_captain.png',
      bonus: { hp: 210, def: 75 }, adaptiveTopStats: true, // Main+Sub +2 (or top-3 tie +1 each)
    },
    spectral_captain_coat: {
      nameZh: '冥艦船長大衣', nameEn: 'SPECTRAL CAPTAIN COAT',
      aliases: ['冥艦船長大衣', '船長大衣', '大衣', 'spectral captain coat', 'spectral_captain_coat'],
      slot: 'body', set: 'spectral_captain', tier: 10, gearTier: 'T4', reqLvl: 60, icon: 'assets/armors/body/body_spectral_captain.png',
      bonus: { hp: 310, def: 113 }, hastePct: 0.05, basicAtkBonus: 0.15,
    },
    spectral_captain_legs: {
      nameZh: '冥艦船長長靴', nameEn: 'SPECTRAL CAPTAIN BOOTS',
      aliases: ['冥艦船長長靴', '船長長靴', '長靴', 'spectral captain legs', 'spectral captain boots', 'spectral_captain_legs'],
      slot: 'legs', set: 'spectral_captain', tier: 10, gearTier: 'T4', reqLvl: 60, icon: 'assets/armors/legs/legs_spectral_captain.png',
      bonus: { hp: 230, def: 80 }, moveSpeedBonus: 0.20, dotDmgRed: 0.30,
    },
    // ---- Plague Mire (毒霧遺址, Lv.58-60 — LIVE!) ----
    plague_undead_helm: {
      nameZh: '毒霧亡靈頭盔', nameEn: 'PLAGUE UNDEAD HELM',
      aliases: ['毒霧亡靈頭盔', 'plague undead helm', 'plague_undead_helm'],
      slot: 'head', set: 'plague_undead', setGroup: 'plague_undead_3pc', tier: 9, gearTier: 'T3', reqLvl: 58, icon: 'assets/armors/head/head_plague_undead.png',
      bonus: { hp: 190, def: 76 },
    },
    plague_undead_body: {
      nameZh: '毒霧亡靈胸甲', nameEn: 'PLAGUE UNDEAD CHEST',
      aliases: ['毒霧亡靈胸甲', '死靈重甲', 'plague undead body', 'plague undead chest', 'plague_undead_body'],
      slot: 'body', set: 'plague_undead', setGroup: 'plague_undead_3pc', tier: 9, gearTier: 'T3', reqLvl: 58, icon: 'assets/armors/body/body_plague_undead.png',
      bonus: { hp: 280, def: 116 },
    },
    plague_undead_legs: {
      nameZh: '毒霧亡靈護腿', nameEn: 'PLAGUE UNDEAD LEGS',
      aliases: ['毒霧亡靈護腿', 'plague undead legs', 'plague_undead_legs'],
      slot: 'legs', set: 'plague_undead', setGroup: 'plague_undead_3pc', tier: 9, gearTier: 'T3', reqLvl: 58, icon: 'assets/armors/legs/legs_plague_undead.png',
      bonus: { hp: 210, def: 80 },
    },
    headless_knight_helm: {
      nameZh: '無頭騎士頭盔', nameEn: 'HEADLESS KNIGHT HELM',
      aliases: ['無頭騎士頭盔', 'headless knight helm', 'headless_knight_helm'],
      slot: 'head', set: 'headless_knight', tier: 10, gearTier: 'T4', reqLvl: 60, icon: 'assets/armors/head/head_headless_knight.png',
      bonus: { hp: 240, def: 84, str: 5 },
    },
  };

  // ---------- Armor Set Definitions ----------

const GAME_SET_BONUSES = {
    bone:             { reqPieces: 2, thornReflect: 0.10, name: 'BONE 2PC: THORN (10%)' },
    iron:             { reqPieces: 2, flatDef: 25, name: 'IRON 2PC: WALL (+25 DEF)' },
    enemy_leather:    { reqPieces: 2, dr: 0.05, skillDmgBonus: 0.20, name: 'REINFORCED LEATHER 2PC (+5% DR & +20% SKILL DMG)' },
    carapace:         { reqPieces: 2, meleeRootChance: 0.15, meleeRootDur: 1.0, rangedBlockChance: 0.30, name: 'CARAPACE 2PC (15% ROOT / 30% RANGED BLOCK)' },
    diamond:          { reqPieces: 2, flatDef: 60, dr: 0.08, name: 'DIAMOND 2PC (+60 DEF & +8% DR)' },
    crystal:          { reqPieces: 3, crystalOverload: true, name: 'CRYSTAL 3PC (50% HP -> BOOM / 10S STUN)' },
    goblin:           { reqPieces: 2, mainStatMult: 1.15, hitDashPx: 5, name: 'GOBLIN 2PC (MAIN STAT x1.15 & 5PX DASH ON HIT)' },
    goblin_captain:   { reqPieces: 3, flatDef: 100, teamAuraAtkDef: 0.05, name: 'CAPTAIN 3PC (+100 DEF & TEAM +5%)' },
    corrupted_treant: { reqPieces: 2, saplingAuraSet: true, onHitFlatHeal: 10, regenPct: 0.01, name: 'CORRUPTED TREANT 2PC (SAPLING +3% AURA / +10 HP ON HIT / +1% HP/S)' },
    ancient_treant:   { reqPieces: 2, purifiedSaplingAura: 0.05, defShredRes: 0.45, name: 'ANCIENT TREANT 2PC (PURIFIED SAPLING +5% TEAM ATK/DEF & -45% DEF SHRED)' },
    spirit_treant:    { reqPieces: 2, skillReflectPct: 0.30, name: 'SPIRIT TREANT 2PC (30% SKILL REFLECT — NO TRUE/FIXED DMG)' },
    magma_scale:      { reqPieces: 2, burnRes: 0.40, magmaPrimeHits: 5, name: 'MAGMA SCALE 2PC (-40% BURN DMG & 5TH HIT PRIMES 3S BURN+6S WOUND)' },
    sea_ore:          { reqPieces: 2, seaOreMissChance: 0.075, debuffDurMult: 0.55, name: 'SEA ORE 2PC (7.5% ENEMY MISS & -45% DEBUFF TIMER)' },
    sea_lord:         { reqPieces: 2, seaLordAuraStack: true, name: 'SEA LORD 2PC (STACKING -5% ATK/DEF/ASPD AURA; -1% ON BOSS)' },
    spectral_captain: { reqPieces: 2, pirateFrenzySet: true, name: 'SPECTRAL CAPTAIN 2PC (PIRATE FRENZY +3% ASPD/HIT UP TO +15%)' },
    spectral_captain_3pc: { reqPieces: 3, phantomShroudSet: true, bossBasicBonus: 0.12, name: 'SPECTRAL CAPTAIN 3PC (PHANTOM SHROUD CC BLOCK 20S CD & +12% BOSS BASIC DMG)' },
    plague_undead:        { reqPieces: 2, bonusVsPoisonBleed: 0.12, name: 'PLAGUE UNDEAD 2PC (+12% DMG VS POISONED/BLEEDING)' },
    plague_undead_3pc:    { reqPieces: 3, toxicTerrainImmune: true, onHitHealCut: 0.10, name: 'PLAGUE UNDEAD 3PC (TOXIC TERRAIN IMMUNE & -10% ENEMY HEAL ON HIT)' },
  };

  // ---------- Crafting Recipes (loaded from dedicated js/recipes.js) ----------