// ===== Modular Accessories Data (assets/accessories/accessories_data.js) =====
'use strict';
const GAME_ACCESSORY_ITEMS = {
    slime_king_necklace: {
      nameZh: '史萊姆王項鍊', nameEn: 'SLIME KING NECKLACE',
      aliases: ['slime king necklace', 'slime necklace', '史萊姆王項鍊', '史萊姆項鍊', 'slime_king_necklace'],
      slot: 'accessory', icon: 'assets/accessories/slime_king_necklace.png',
      dr: 0.01,        // +1% damage reduction
      healMult: 1.05,  // ALL healing x1.05 (independent of FTH scaling!)
      dropLocation: '沼澤遺跡副本通關寶箱 (!raid swamp / !solo swamp) — 1% 獨立稀有掉落',
      dropLocationEn: 'Swamp Ruins Raid Clear Chest (!raid swamp / !solo swamp) — 1% independent rare drop',
    },
    obsidian_venom_charm: {
      nameZh: '黑曜毒尾護符', nameEn: 'OBSIDIAN VENOM CHARM',
      aliases: ['黑曜毒尾護符', '毒尾護符', 'obsidian venom charm', 'obsidian_venom_charm'],
      slot: 'accessory', icon: 'assets/materials/obsidian_venom_charm.png',
      thornReflect: 0.08, // Reflect 8% damage taken
      poisonOnHit: 0.05,  // 5% on-hit poison (3s, 2% Max HP or 20/s)
      dropLocation: '礦石山三王洞窟副本通關寶箱 (!raid mine / !solo mine) — 1% 獨立稀有掉落',
      dropLocationEn: 'Ironpeak Mine Raid Clear Chest (!raid mine / !solo mine) — 1% independent rare drop',
    },
    thunder_core_necklace: {
      nameZh: '雷核之心項鍊', nameEn: 'THUNDER CORE NECKLACE',
      aliases: ['雷核之心項鍊', '雷核項鍊', 'thunder core necklace', 'thunder_core_necklace'],
      slot: 'accessory', icon: 'assets/materials/thunder_core_necklace.png',
      cdrBonus: 0.08,  // -8% all skill cooldowns
      dr: 0.05,        // +5% damage reduction
      dropLocation: '礦石山三王洞窟副本通關寶箱 (!raid mine / !solo mine) — 1% 獨立稀有掉落',
      dropLocationEn: 'Ironpeak Mine Raid Clear Chest (!raid mine / !solo mine) — 1% independent rare drop',
    },
    goblin_cloak: {
      nameZh: '哥布林斗篷', nameEn: 'GOBLIN CLOAK',
      aliases: ['哥布林斗篷', '斗篷', 'goblin cloak', 'cloak', 'goblin_cloak'],
      slot: 'accessory', icon: 'assets/materials/goblin_cloak.png',
      firstStrikeMult: 1.50, // First attack against each enemy deals 150% damage!
      dropLocation: '迴響溪谷密林「哥布林刺客 (goblin_assassin)」— 3% 掉落',
      dropLocationEn: 'Echoing Creek Forest — Goblin Assassin (3% drop)',
    },
    treant_king_dewdrop: {
      nameZh: '樹王的水滴', nameEn: 'TREANT KING DEWDROP',
      aliases: ['樹王的水滴', '樹王水滴', 'treant king dewdrop', 'dewdrop', 'treant_king_dewdrop'],
      slot: 'accessory', icon: 'assets/accessories/treant_king_dewdrop.png',
      regenPct: 0.02,         // Regenerate 2% Max HP per second!
      lowHpShieldPct: 0.05,   // Below 50% HP: grant 5% Max HP shield
      lowHpShieldCd: 60.0,    // 60s cooldown
      dropLocation: '腐化森林副本「枯灰之心樹王」擊殺直接掉落 — 2% 稀有掉落',
      dropLocationEn: 'Corrupted Forest Raid — Blightheart Treant King (2% direct drop)',
    },
    flamebringer_charm: {
      nameZh: '烈焰使者護符', nameEn: 'FLAMEBRINGER CHARM',
      aliases: ['烈焰使者護符', '烈焰護符', 'flamebringer charm', 'flamebringer_charm'],
      slot: 'accessory', icon: 'assets/accessories/flamebringer_charm.png',
      fireTerrainImmune: true, // Immune to fire terrain damage (Volcano x3 burn / Flame Steed trail / Lava Hound blast)
      scorchMarkOnHit: true,   // Attacks apply Scorch Mark (counts as burning; hits trigger +50% extra DMG)
      dropLocation: '火山裂谷合成（烈焰馬蹄鐵×8 + 熔岩鰻心臟×2 + 酋長徽章×2 + 25,000G）',
      dropLocationEn: 'Volcano Craft (Flame Horseshoe ×8 + Lava Eel Heart ×2 + Warlord Crest ×2 + 25,000G)',
    },
    seraph_cloak: {
      nameZh: '熾天使斗篷', nameEn: 'SERAPH CLOAK',
      aliases: ['熾天使斗篷', '煉天使斗篷', 'seraph cloak', 'seraph_cloak'],
      slot: 'accessory', icon: 'assets/accessories/seraph_cloak.png',
      dr: 0.08,
      fireTerrainImmune: true,
      retaliateBurnVuln: { dur: 3.0, burnDps: 85, vulnPct: 0.15 },
      dropLocation: '火山副本合成（煉天使羽毛×10 + 淨化火種×3 + 酋長徽章×3 + 元素火核×30 + 45,000G）',
      dropLocationEn: 'Volcano Raid Craft (Seraph Feather ×10 + Purifying Ember ×3 + Warlord Crest ×3 + Fire Core ×30 + 45,000G)',
    },
    tidal_pearl_necklace: {
      nameZh: '潮汐珍珠項鍊', nameEn: 'TIDAL PEARL NECKLACE',
      aliases: ['潮汐珍珠項鍊', '潮汐項鍊', '珍珠項鍊', 'tidal pearl necklace', 'tidal_pearl_necklace'],
      slot: 'accessory', icon: 'assets/accessories/tidal_pearl_necklace.png',
      bonus: { fth: 5 },
      healMult: 1.12,             // All healing x1.12
      healGrantDrPct: 0.30,       // Receiving healing grants 1 stack of 30% DR (consumed on next enemy hit)
      debuffCleanseExceed2Cd: 45, // When active debuffs > 2, cleanse all except the first 2 (45s CD)
      dropLocation: '深淵海域合成（淨化石×1 + 酋長徽章×2 + 秘銀線×4 + 黑曜珍珠×1 + 樹精長老的樹枝×2 + 50,000G）',
      dropLocationEn: 'Abyssal Sea Craft (Purifying Stone ×1 + Warlord Crest ×2 + Mithril Thread ×4 + Obsidian Pearl ×1 + Elder Branch ×2 + 50,000G)',
    },
    heart_emblem: {
      nameZh: '心臟徽章', nameEn: 'HEART EMBLEM',
      aliases: ['心臟徽章', 'heart emblem', 'heart_emblem'],
      slot: 'accessory', icon: 'assets/accessories/heart_emblem.png',
      onHitHealPct: 0.01,
      dropLocation: '深淵海域合成（屬性水晶×20 + 深淵海怪之心×1 + 雷核×1 + 黑曜神核×2 + 熔岩鰻心臟×1 + 酋長徽章×2 + 75,000G）',
      dropLocationEn: 'Abyssal Sea Craft (Elemental Crystal ×20 + Abyssal Heart ×1 + Thunder Core ×1 + Obsidian Core ×2 + Lava Eel Heart ×1 + Warlord Crest ×2 + 75,000G)',
    },
    grove_luck_charm: {
      nameZh: '森靈四葉草護符', nameEn: 'GROVE LUCK CHARM',
      aliases: ['森靈四葉草護符', '四葉草護符', '森靈護符', 'grove luck charm', 'grove_luck_charm'],
      slot: 'accessory', icon: 'assets/accessories/grove_luck_charm.png',
      bonus: { str: 2, dex: 2, mag: 2, fth: 2 },
      luckDropChance: 0.03, // +3% Luck: multiplicative drop chance & 3% independent +1 drop qty!
      dropLocation: '古樹樹精林野外 Boss「遠古森靈巨樹 (Lv.56)」— 0.05% 極稀有掉落',
      dropLocationEn: 'North Ancient Grove World Boss — Ancient World Treant Lv.56 (0.05% ultra-rare drop)',
    },
    murloc_cloak: {
      nameZh: '魚人斗篷', nameEn: 'MURLOC CLOAK',
      aliases: ['魚人斗篷', 'murloc cloak', 'murloc_cloak'],
      slot: 'accessory', icon: 'assets/accessories/murloc_cloak.png',
      bonus: { dex: 5 },
      murlocDmgRed: 0.25, // -25% damage taken from Murloc / Sea enemies
      dropLocation: '深淵海域合成（迷彩布料×5 + 深海鱗片×45 + 海礦石×5 + 潮汐珍珠粉末×5 + 18,000G）',
      dropLocationEn: 'Abyssal Sea Craft (Camo Cloth ×5 + Abyssal Scale ×45 + Sea Ore ×5 + Tidal Pearl Powder ×5 + 18,000G)',
    },
    cursed_compass_charm: {
      nameZh: '指向未知大陸的羅盤', nameEn: 'COMPASS TO UNCHARTED LANDS',
      aliases: ['指向未知大陸的羅盤', '未知大陸羅盤', '黑鬍子的詛咒羅盤', '詛咒羅盤飾品', 'compass to uncharted lands', 'cursed compass charm', 'cursed_compass_charm'],
      slot: 'accessory', icon: 'assets/accessories/cursed_compass_charm.png',
      bonus: { str: 2, dex: 2, mag: 2, fth: 2 },
      citrusCleanseCd: 45, // When active debuffs >= 2: heal 8% Max HP + cleanse ALL debuffs (45s CD)
      citrusHealPct: 0.08,
      dropLocation: '幽靈船長莫德直掉 0.25% / 合成（永北羅盤×2 + 機械部份×1 + 酋長徽章×2 + 冥界金幣×10 + 90,000G）',
      dropLocationEn: 'Ghost Captain Mord 0.25% drop / Craft (Eternal North Compass ×2 + Mechanical Part ×1 + Warlord Crest ×2 + Ghost Coin ×10 + 90,000G)',
    },
    plague_ward_charm: {
      nameZh: '毒霧抗體護符', nameEn: 'PLAGUE WARD CHARM',
      aliases: ['毒霧抗體護符', 'plague ward charm', 'plague_ward_charm'],
      slot: 'accessory', icon: 'assets/accessories/plague_ward_charm.png',
      bonus: { mag: 3, dex: 3 },
      plagueDebuffDurMult: 0.50, // -50% poison / bleed / heal-cut duration
      toxicTerrainImmune: true,  // Immune to toxic pool damage
      executeThresholdRed: 0.10, // Reduces enemy execute threshold by 10% (e.g. 30% -> 20%)
      desc: 'MAG +3｜DEX +3｜中毒／流血／減療時間 -50%，免疫毒池扣血，處決門檻 -10%（30%→20%）',
      descEn: 'MAG +3 | DEX +3 | -50% Poison/Bleed/Heal-Cut duration, immune to toxic pools, -10% enemy execute threshold (30%→20%)',
      dropLocation: '毒霧遺址野外 Boss「無頭劍士 (Lv.60)」— 0.3% 掉落',
      dropLocationEn: 'Plague Mire World Boss — Headless Swordsman Lv.60 (0.3% drop)',
    },
    soul_devour_ring: {
      nameZh: '噬魂指環', nameEn: 'SOUL DEVOURER RING',
      aliases: ['噬魂指環', 'soul devourer ring', 'soul_devour_ring'],
      slot: 'accessory', icon: 'assets/accessories/soul_devour_ring.png',
      soulDevourRing: true,
      desc: '擊殺同區敵人疊層（普通+1／精英+2／野王與副本王+10，上限1000層，換裝保留層數）；攻擊其他地區敵人時下一次主動技能傷害 +100%，並對命中目標施加 50% 易傷 30 秒（Boss 為 30% 易傷 10 秒）',
      descEn: 'Gain stacks killing enemies in a region (+1 normal / +2 elite / +10 boss, max 1000, persisted across swaps). Attacking an enemy from another region empowers your next active skill +100% DMG and inflicts +50% Vulnerability for 30s (Boss: +30% for 10s).',
      dropLocation: '毒霧遺址「噬魂幽魂 (wraith)」— 0.09% 極稀有掉落',
      dropLocationEn: 'Plague Mire — Soul Wraith (0.09% ultra-rare drop)',
    },
    black_swordsman_earring: {
      nameZh: '黑劍士耳環', nameEn: 'BLACK SWORDSMAN EARRING',
      aliases: ['黑劍士耳環', 'black swordsman earring', 'black_swordsman_earring'],
      slot: 'accessory', icon: 'assets/accessories/black_swordsman_earring.png',
      blackKnightSummon: true,
      desc: '常駐召喚「黑騎士」：單人時優先嘲諷吸怪；組隊時仇恨順位為「主點 STR 隊友 > 黑騎士 > 召喚者」；若召喚者自身主點 STR，黑騎士自動切換為雙手劍狂戰士 DPS 形態！',
      descEn: 'Summons a Black Knight: Solo taunts enemies over you; Party aggro priority: STR ally > Black Knight > Summoner; if Summoner main stat is STR, switches to 2H Berserker DPS form!',
      dropLocation: '毒霧遺址合成（無頭劍士靈魂碑片×50 + 死靈黑鐵×20 + 暗影布片×15 + 毒霧精華×20 + 100,000G）',
      dropLocationEn: 'Plague Mire Craft (Headless Soul Shard ×50 + Necrotic Black Iron ×20 + Shadow Cloth ×15 + Toxic Mist Essence ×20 + 100,000G)',
    },
  };
