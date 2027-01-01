// ===== Modular Player Skills & Passives Data (assets/skills/skills_data.js) =====
'use strict';
const SKILLS = {
  // ===== STR Active Skills (10 / 20[AoE] / 40 / 50[AoE] / 70 / 80 / 100) =====
  slash:        { n: 'SLASH',        zh: '重斬',       stat: 'str', req: 10,  cd: 4,  kind: 'dmg',    pow: 1.6, armorBreakPct: 0.30, armorBreakDur: 2.0, icon: 'assets/skills/skill_slash.png' },
  cleave:       { n: 'CLEAVE',       zh: '順劈斬',     stat: 'str', req: 20,  cd: 7,  kind: 'aoe',    pow: 1.3, aoeR: 24, tauntDur: 5.0, mobDmgDown: 0.10, defBuff: 100, icon: 'assets/skills/skill_cleave.png' },
  bash:         { n: 'BASH',         zh: '盾擊破甲',   stat: 'str', req: 40,  cd: 8,  kind: 'dmg',    pow: 1.9, kb: 12, tauntDur: 6.0, mobDmgDown: 0.10, defBuff: 100, icon: 'assets/skills/skill_bash.png' },
  whirlwind:    { n: 'WHIRLWIND',    zh: '旋風斬',     stat: 'str', req: 50,  cd: 10, kind: 'aoe',    pow: 0.6, aoeR: 28, channelDur: 5.0, icon: 'assets/skills/skill_whirlwind.png' },
  ironwall:     { n: 'IRONWALL',     zh: '鋼鐵壁壘',   stat: 'str', req: 70,  cd: 18, kind: 'shield', pow: 3.2, icon: 'assets/skills/skill_ironwall.png' },
  earthshatter: { n: 'EARTHSHATTER', zh: '裂地重擊',   stat: 'str', req: 80,  cd: 12, kind: 'aoe',    pow: 2.3, aoeR: 32, kb: 16, icon: 'assets/skills/skill_earthshatter.png' },
  titanslam:    { n: 'TITANSLAM',    zh: '泰坦滅殺',   stat: 'str', req: 100, cd: 15, kind: 'aoe',    pow: 3.2, aoeR: 36, kb: 20, icon: 'assets/skills/skill_titanslam.png' },

  // ===== DEX Active Skills (10 / 20[AoE] / 40 / 50[AoE] / 70 / 80 / 100) =====
  aimed:          { n: 'AIMED',         zh: '精準射擊',   stat: 'dex', req: 10,  cd: 5,  kind: 'dmg',    pow: 1.9, ranged: true, icon: 'assets/skills/skill_aimed.png' },
  volley:         { n: 'VOLLEY',        zh: '箭雨',       stat: 'dex', req: 20,  cd: 8,  kind: 'aoe',    pow: 1.1, ranged: true, aoeR: 24, icon: 'assets/skills/skill_volley.png' },
  bleedshot:      { n: 'BLEEDSHOT',     zh: '撕裂箭',     stat: 'dex', req: 40,  cd: 9,  kind: 'dmg',    pow: 2.0, ranged: true, bleed: 3.0, icon: 'assets/skills/skill_bleedshot.png' },
  multishot:      { n: 'MULTISHOT',     zh: '散射連箭',   stat: 'dex', req: 50,  cd: 9,  kind: 'aoe',    pow: 1.6, ranged: true, aoeR: 28, kb: 14, stunDur: 1.0, icon: 'assets/skills/skill_multishot.png' },
  shadowstep:     { n: 'SHADOWSTEP',    zh: '影步連擊',   stat: 'dex', req: 70,  cd: 12, kind: 'dmg',    pow: 2.2, dashBack: 15, aspdBonus: 0.30, aspdDur: 3.0, icon: 'assets/skills/skill_shadowstep.png' },
  stormvolley:    { n: 'STORMVOLLEY',   zh: '風暴箭雨',   stat: 'dex', req: 80,  cd: 11, kind: 'aoe',    pow: 2.2, ranged: true, aoeR: 34, icon: 'assets/skills/skill_stormvolley.png' },
  phantombarrage: { n: 'PHANTOM',       zh: '幻影連射',   stat: 'dex', req: 100, cd: 14, kind: 'dmg',    pow: 3.3, ranged: true, threatDown: 1, cloneDist: 20, cloneDur: 2.0, icon: 'assets/skills/skill_phantombarrage.png' },

  // ===== MAG Active Skills (10 / 20[AoE] / 40 / 50[AoE] / 70 / 80 / 100) =====
  fire:       { n: 'FIRE',       zh: '火球術',     stat: 'mag', req: 10,  cd: 5,  kind: 'dmg',    pow: 2.0, ranged: true, burnDur: 2.0, burnMagMult: 0.25, icon: 'assets/skills/skill_fire.png' },
  frost:      { n: 'FROST',      zh: '冰霜新星',   stat: 'mag', req: 20,  cd: 8,  kind: 'aoe',    pow: 1.3, ranged: true, aoeR: 24, icon: 'assets/skills/skill_frost.png' },
  lightning:  { n: 'LIGHTNING',  zh: '落雷術',     stat: 'mag', req: 40,  cd: 7,  kind: 'dmg',    pow: 2.5, ranged: true, stunChance: 0.20, stunDur: 1.0, icon: 'assets/skills/skill_lightning.png' },
  blizzard:   { n: 'BLIZZARD',   zh: '暴風雪',     stat: 'mag', req: 50,  cd: 10, kind: 'aoe',    pow: 1.8, ranged: true, aoeR: 30, freezeDur: 1.0, icon: 'assets/skills/skill_blizzard.png' },
  manashield: { n: 'MANASHIELD', zh: '大魔導結界', stat: 'mag', req: 70,  cd: 18, kind: 'shield', pow: 3.8, icon: 'assets/skills/skill_manashield.png' },
  meteor:     { n: 'METEOR',     zh: '隕石術',     stat: 'mag', req: 80,  cd: 12, kind: 'aoe',    pow: 2.6, ranged: true, aoeR: 36, icon: 'assets/skills/skill_meteor.png' },
  supernova:  { n: 'SUPERNOVA',  zh: '超新星爆發', stat: 'mag', req: 100, cd: 15, kind: 'aoe',    pow: 3.4, ranged: true, aoeR: 42, icon: 'assets/skills/skill_supernova.png' },

  // ===== FTH Active Skills (10 / 20[AoE] / 40 / 50[AoE] / 70 / 80 / 100) =====
  heal:        { n: 'HEAL',        zh: '治癒術',     stat: 'fth', req: 10,  cd: 6,  kind: 'heal',      pow: 1.5, icon: 'assets/skills/skill_heal.png' },
  smite:       { n: 'SMITE',       zh: '聖光懲擊',   stat: 'fth', req: 20,  cd: 7,  kind: 'aoe',       pow: 1.4, ranged: true, aoeR: 26, teamHotPct: 0.01, teamHotDur: 5.0, icon: 'assets/skills/skill_smite.png' },
  groupheal:   { n: 'GROUPHEAL',   zh: '群體治癒',   stat: 'fth', req: 40,  cd: 10, kind: 'groupheal', pow: 1.25, icon: 'assets/skills/skill_groupheal.png' },
  holynova:    { n: 'HOLYNOVA',    zh: '神聖新星',   stat: 'fth', req: 50,  cd: 10, kind: 'aoe',       pow: 1.6, aoeR: 30, healPulse: 0.75, mobDmgDown: 0.25, slowPct: 0.20, debuffDur: 5.0, icon: 'assets/skills/skill_holynova.png' },
  judgment:    { n: 'JUDGMENT',    zh: '神聖審判',   stat: 'fth', req: 70,  cd: 9,  kind: 'dmg',       pow: 2.7, ranged: true, vulnPct: 0.35, vulnDur: 5.0, icon: 'assets/skills/skill_judgment.png' },
  divineheal:  { n: 'DIVINEHEAL',  zh: '大聖光治癒', stat: 'fth', req: 80,  cd: 11, kind: 'heal',      pow: 2.75, icon: 'assets/skills/skill_divineheal.png' },
  divinewrath: { n: 'DIVINEWRATH', zh: '神罰降臨',   stat: 'fth', req: 100, cd: 16, kind: 'aoe',       pow: 3.0, aoeR: 38, healPulse: 1.5, selfInvulnDur: 1.0, icon: 'assets/skills/skill_divinewrath.png' },
};

// ===== Auto-Active Passives (Unlocked automatically at 30 / 60 / 90 per stat — NO skill bar needed!) =====
const PASSIVES = [
  // STR Passives
  { id: 'str_30', stat: 'str', req: 30, n: 'TOUGHNESS',      zh: '堅韌體魄', icon: 'assets/skills/passive_str_30.png', desc: '最大 HP 永久 +15%、普攻傷害 +25%、5% 格擋（完全擋下該次攻擊）', descEn: 'Permanent +15% Max HP, +25% Basic Attack DMG, and 5% Block (fully negates incoming hit).' },
  { id: 'str_60', stat: 'str', req: 60, n: 'BLOODLUST',      zh: '吸血戰意', icon: 'assets/skills/passive_str_60.png', desc: '近戰／STR 攻擊自動吸血 6%；受到敵人攻擊時觸發嘲諷（Taunt）、怪物傷害 -10% 與自身 DEF +40（3 秒內未再受擊則結束；與 STR 20/40 只取最高 DEF）', descEn: 'Melee/STR hits leech 6% HP; taking enemy hits triggers Taunt, -10% enemy DMG, and +40 DEF (ends after 3s without being hit; takes highest DEF with STR 20/40).' },
  { id: 'str_90', stat: 'str', req: 90, n: 'UNBREAKABLE',    zh: '不屈戰神', icon: 'assets/skills/passive_str_90.png', desc: 'HP 低於 35% 時額外獲得 +15% 減傷與 +20% 攻擊力；HP 低於 1% 時觸發鎖血 5 秒（60 秒 CD）', descEn: 'Below 35% HP: +15% Damage Reduction & +20% ATK; below 1% HP: cheat death (HP lock) for 5s (60s CD).' },
  // DEX Passives
  { id: 'dex_30', stat: 'dex', req: 30, n: 'SWIFTFOOT',      zh: '疾風步伐', icon: 'assets/skills/passive_dex_30.png', desc: '移動速度 +15%、攻擊速度加快 10%、閃避率 +10%', descEn: 'Move Speed +15%, Attack Speed +10%, Dodge Chance +10%.' },
  { id: 'dex_60', stat: 'dex', req: 60, n: 'CRITICAL EYE',   zh: '致命暴擊', icon: 'assets/skills/passive_dex_60.png', desc: '所有攻擊獲得 20% 暴擊率（1.6× 傷害）；受到敵人攻擊時自動向後閃退 15px 並閃避下一次敵人攻擊（7 秒 CD）', descEn: 'All attacks gain +20% Crit Rate (1.6x DMG); taking a hit auto-dashes back 15px and dodges the next enemy hit (7s CD).' },
  { id: 'dex_90', stat: 'dex', req: 90, n: 'PHANTOM REFLEX', zh: '幻影殘影', icon: 'assets/skills/passive_dex_90.png', desc: '閃避敵方攻擊成功時，立即反擊造成 100% 傷害', descEn: 'On successful Dodge, immediately counter-attack for 100% weapon damage.' },
  // MAG Passives
  { id: 'mag_30', stat: 'mag', req: 30, n: 'ELEMENTAL FLOW', zh: '元素共鳴', icon: 'assets/skills/passive_mag_30.png', desc: '所有技能冷卻時間額外 -10%；每次技能命中均有獨立 10% 機率施加燃燒（2 秒）與 10% 機率施加冰凍（1 秒）', descEn: 'All skill cooldowns -10%; each skill hit has independent 10% chance to inflict Burn (2s) and 10% chance to Freeze (1s).' },
  { id: 'mag_60', stat: 'mag', req: 60, n: 'ARCANE SURGE',   zh: '魔力湧動', icon: 'assets/skills/passive_mag_60.png', desc: '每次施放技能自動回復自身 4% 最大 HP', descEn: 'Every skill cast automatically heals self for 4% Max HP.' },
  { id: 'mag_90', stat: 'mag', req: 90, n: 'ARCHMAGE',       zh: '大魔導師', icon: 'assets/skills/passive_mag_90.png', desc: '所有 MAG 技能傷害額外 +25%', descEn: 'All MAG skill damage permanently +25%.' },
  // FTH Passives
  { id: 'fth_30', stat: 'fth', req: 30, n: 'MERCY',          zh: '慈悲之心', icon: 'assets/skills/passive_fth_30.png', desc: '所有治療技能回復量額外 +20%', descEn: 'All healing skills restore +20% more HP.' },
  { id: 'fth_60', stat: 'fth', req: 60, n: 'HOLY PULSE',     zh: '聖光脈衝', icon: 'assets/skills/passive_fth_60.png', desc: '每施放 1 次技能累積 1 層，滿 5 層清零並爆發：回復全體友方單位 FTH×2.0 血量，同時對附近敵人造成 FTH×3 魔法傷害', descEn: 'Gain 1 stack per skill cast; at 5 stacks, burst to heal all allies for FTH×2.0 HP and deal FTH×3 magic DMG to nearby enemies.' },
  { id: 'fth_90', stat: 'fth', req: 90, n: 'DIVINE GRACE',   zh: '神恩庇佑', icon: 'assets/skills/passive_fth_90.png', desc: '自己與同隊隊友所受傷害額外 -10% 減傷', descEn: 'You and all party teammates take -10% reduced damage.' },
];

// ===== Bonus Extra Skills (do NOT take a 6-slot skill bar slot; tiny icon shown under EXP bar!) =====
const EXTRA_SKILLS = {
  revive: {
    id: 'revive', stat: 'fth', req: 60, n: 'REVIVE', zh: '復活術（額外技能）', cd: 45,
    icon: 'assets/skills/skill_revive.png',
    desc: 'FTH 達 60 點額外解鎖！唔佔 6 格技能欄（經驗條下方顯示細圖示）；自動或輸入 !revive @玩家名 復活同區倒地隊友（50% HP，45s CD）',
    descEn: 'Bonus unlock at 60 FTH! Does not occupy a 6-slot skill bar; auto-casts or use !revive @player to revive a downed ally in the same zone (50% HP, 45s CD).',
  },
};
