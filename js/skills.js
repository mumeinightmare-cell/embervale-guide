// ===== Embervale — Player Active Skills (10/20/40/50/70/80/100) & Auto-Active Passives (30/60/90) =====
// Milestones 10, 20, 40, 50, 70, 80, 100 unlock Active Skills (7 per stat = 28 total).
// Milestones 30, 60, 90 unlock Auto-Active Passives (3 per stat = 12 total) — NO skill bar slot required!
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
  { id: 'str_30', stat: 'str', req: 30, n: 'TOUGHNESS',      zh: '堅韌體魄', icon: 'assets/skills/passive_str_30.png', desc: '最大 HP 永久 +15%、普攻傷害 +25%、5% 格擋（完全擋下該次攻擊）', descEn: 'Permanent +15% Max HP, +25% Basic Attack DMG, and 5% Block (completely negates an incoming hit).' },
  { id: 'str_60', stat: 'str', req: 60, n: 'BLOODLUST',      zh: '吸血戰意', icon: 'assets/skills/passive_str_60.png', desc: '近戰／STR 攻擊自動吸血 6%；受到敵人攻擊時觸發嘲諷（Taunt）、怪物傷害 -10% 與自身 DEF +40（3 秒內未再受擊則結束；與 STR 20/40 只取最高 DEF）', descEn: 'Melee / STR attacks heal for 6% of damage dealt; when hit, Taunt enemies, reduce enemy DMG by -10%, and gain +40 DEF (lasts until 3s without being hit; takes highest DEF with STR 20/40).' },
  { id: 'str_90', stat: 'str', req: 90, n: 'UNBREAKABLE',    zh: '不屈戰神', icon: 'assets/skills/passive_str_90.png', desc: 'HP 低於 35% 時額外獲得 +15% 減傷與 +20% 攻擊力；HP 低於 1% 時觸發鎖血 5 秒（60 秒 CD）', descEn: 'Below 35% HP: gain +15% Damage Reduction & +20% ATK; dropping below 1% HP triggers 5s Undying (60s CD).' },
  // DEX Passives
  { id: 'dex_30', stat: 'dex', req: 30, n: 'SWIFTFOOT',      zh: '疾風步伐', icon: 'assets/skills/passive_dex_30.png', desc: '移動速度 +15%、攻擊速度加快 10%、閃避率 +10%', descEn: '+15% Move Speed, +10% Attack Speed, and +10% Dodge Chance.' },
  { id: 'dex_60', stat: 'dex', req: 60, n: 'CRITICAL EYE',   zh: '致命暴擊', icon: 'assets/skills/passive_dex_60.png', desc: '所有攻擊獲得 20% 暴擊率（1.6× 傷害）；受到敵人攻擊時自動向後閃退 15px 並閃避下一次敵人攻擊（7 秒 CD）', descEn: '20% Crit Chance (1.6× DMG) on all attacks; when hit, automatically dash back 15px and Dodge the next enemy attack (7s CD).' },
  { id: 'dex_90', stat: 'dex', req: 90, n: 'PHANTOM REFLEX', zh: '幻影殘影', icon: 'assets/skills/passive_dex_90.png', desc: '閃避敵方攻擊成功時，立即反擊造成 100% 傷害', descEn: 'Whenever you Dodge an enemy attack, immediately counter-strike for 100% ATK damage.' },
  // MAG Passives
  { id: 'mag_30', stat: 'mag', req: 30, n: 'ELEMENTAL FLOW', zh: '元素共鳴', icon: 'assets/skills/passive_mag_30.png', desc: '所有技能冷卻時間額外 -10%；每次技能命中均有獨立 10% 機率施加燃燒（2 秒）與 10% 機率施加冰凍（1 秒）', descEn: '-10% Cooldown on all skills; every skill hit has an independent 10% chance to Burn (2s) and 10% chance to Freeze (1s).' },
  { id: 'mag_60', stat: 'mag', req: 60, n: 'ARCANE SURGE',   zh: '魔力湧動', icon: 'assets/skills/passive_mag_60.png', desc: '每次施放技能自動回復自身 4% 最大 HP', descEn: 'Automatically heal yourself for 4% Max HP every time you cast a skill.' },
  { id: 'mag_90', stat: 'mag', req: 90, n: 'ARCHMAGE',       zh: '大魔導師', icon: 'assets/skills/passive_mag_90.png', desc: '所有 MAG 技能傷害額外 +25%', descEn: '+25% bonus damage on all MAG skills.' },
  // FTH Passives
  { id: 'fth_30', stat: 'fth', req: 30, n: 'MERCY',          zh: '慈悲之心', icon: 'assets/skills/passive_fth_30.png', desc: '所有治療技能回復量額外 +20%', descEn: '+20% bonus healing on all healing skills.' },
  { id: 'fth_60', stat: 'fth', req: 60, n: 'HOLY PULSE',     zh: '聖光脈衝', icon: 'assets/skills/passive_fth_60.png', desc: '每施放 1 次技能累積 1 層，滿 5 層清零並爆發：回復全體友方單位 FTH×2.0 血量，同時對附近敵人造成 FTH×3 魔法傷害', descEn: 'Gain 1 stack per skill cast; at 5 stacks, unleash a Holy Pulse healing all allies for FTH×2.0 HP and dealing FTH×3 Magic DMG to nearby foes.' },
  { id: 'fth_90', stat: 'fth', req: 90, n: 'DIVINE GRACE',   zh: '神恩庇佑', icon: 'assets/skills/passive_fth_90.png', desc: '自己與同隊隊友所受傷害額外 -10% 減傷', descEn: 'You and all teammates in your party receive -10% Damage Reduction.' },
];

// ===== Bonus Extra Skills (do NOT take a 6-slot skill bar slot; tiny icon shown under EXP bar!) =====
const EXTRA_SKILLS = {
  revive: {
    id: 'revive', stat: 'fth', req: 60, n: 'REVIVE', zh: '復活術（額外技能）', cd: 45,
    icon: 'assets/skills/skill_revive.png',
    desc: 'FTH 達 60 點額外解鎖！唔佔 6 格技能欄（經驗條下方顯示細圖示）；自動或輸入 !revive @玩家名 復活同區倒地隊友（50% HP，45s CD）',
    descEn: 'Bonus unlock at 60 FTH! Takes 0 skill slots (shown under EXP bar); auto-revives or use !revive @player to revive a downed teammate in the same zone at 50% HP (45s CD).',
  },
};

const SKILL_SYS = (() => {
  function statOf(hero, st) {
    if (!hero || !hero.stats) return 5;
    if (typeof realEffStatVal === 'function') return realEffStatVal(hero, st);
    if (typeof effStatVal === 'function') return effStatVal(hero, st);
    return (hero._preSync && hero._preSync.stats ? hero._preSync.stats[st] : hero.stats[st]) || 5;
  }
  function hasPassive(hero, id) {
    const p = PASSIVES.find(x => x.id === id);
    if (!p || !hero) return false;
    return statOf(hero, p.stat) >= p.req;
  }
  function unlockedPassives(hero) {
    if (!hero) return [];
    return PASSIVES.filter(p => statOf(hero, p.stat) >= p.req);
  }
  function canUseSkill(hero, sk) {
    if (!hero || !sk) return false;
    const realLvl = (hero._preSync ? hero._preSync.lvl : hero.lvl) || 1;
    // New Player Trial (< Lv.15): ALL active skills with req < 40 (10pt & 20pt across all 4 stats) are unlocked!
    // (30/60/90 Auto-Passives are NOT included and still require real stat points.)
    if (realLvl < 15 && sk.req < 40) return true;
    return statOf(hero, sk.stat) >= sk.req;
  }
  function unlockedSkills(hero) {
    if (!hero) return [];
    return Object.entries(SKILLS).filter(([, sk]) => canUseSkill(hero, sk)).map(([id, sk]) => ({ id, ...sk }));
  }
  function hasTeamDivineGrace(hero) {
    if (!hero) return false;
    if (hasPassive(hero, 'fth_90')) return true;
    if (!hero.group || !hero.group.members || typeof S === 'undefined') return false;
    return hero.group.members.some(k => {
      const m = S.heroes.get(k);
      return m && m.active && (m.inst || null) === (hero.inst || null) && hasPassive(m, 'fth_90');
    });
  }
  // Auto-upgrade player's 6 skill slots with highest unlocked skills if they haven't manually customized via !cast
  function autoFillUnlockedSlots(hero) {
    if (!hero || hero.customSlots) return;
    const unlocked = unlockedSkills(hero);
    if (!unlocked.length) return;
    const primary = (typeof CRAFTING !== 'undefined' && CRAFTING.getWeaponProfile(hero).stat) || (WEAPONS[hero.weapon] && WEAPONS[hero.weapon].stat) || 'str';
    // Prioritize primary stat's highest-tier unlocked skills, then other unlocked skills
    const sorted = unlocked.slice().sort((a, b) => {
      const pa = a.stat === primary ? 1 : 0, pb = b.stat === primary ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return b.req - a.req;
    });
    hero.slots = Array.from({ length: 6 }, (_, i) => sorted[i] ? sorted[i].id : (hero.slots && hero.slots[i]) || null);
  }
  function findByStatReq(stat, req) {
    const st = String(stat || '').toLowerCase();
    const rq = parseInt(req, 10);
    for (const [id, sk] of Object.entries(SKILLS)) {
      if (sk.stat === st && sk.req === rq) return { id, ...sk };
    }
    return null;
  }
  function hasReviveSkill(hero) {
    return !!hero && statOf(hero, 'fth') >= 60;
  }

  // ---------- Dual-Stat 60 Extra Passives (4C2 = 6 Combinations — ALL LIVE!) ----------
  // Unlocked automatically whenever BOTH listed stats reach >= 60!
  const DUAL_PASSIVES = [
    { id: 'str_dex_60', stats: ['str', 'dex'], req: 60, n: 'OVERPOWERED COMBO', zh: '雙修：力敏蓄勢', icon: 'assets/skills/dual_str_dex_60.png', desc: '每 5 次攻擊後，下一次攻擊或主動技能傷害提升至 250%（觸發後 7 秒 CD）', descEn: 'Every 5 hits empowers your next basic attack or active skill to 250% DMG (7s CD).', implemented: true },
    { id: 'str_mag_60', stats: ['str', 'mag'], req: 60, n: 'SPELLBLADE INFUSION', zh: '雙修：魔武轉化', icon: 'assets/skills/dual_str_mag_60.png', desc: '普攻與非 MAG 主動技自動轉化為 70% 物理 ＋ 30% 魔法傷害（總面板不變，30% 走魔抗）', descEn: 'Basic attacks & non-MAG skills convert to 70% Physical + 30% Magic damage.', implemented: true },
    { id: 'str_fth_60', stats: ['str', 'fth'], req: 60, n: 'AEGIS GUARDIAN', zh: '雙修：聖盾護佑', icon: 'assets/skills/dual_str_fth_60.png', desc: '為血量最低隊友吸收最多 300 HP 傷害並嘲諷攻擊者到自己（副本 2 次／Boss 戰限 1 次；主世界 60 秒 CD）', descEn: 'Absorb up to 300 HP damage for your lowest-HP ally and Taunt the attacker (2× per Raid / 1× per Boss; 60s Overworld CD).', implemented: true },
    { id: 'dex_mag_60', stats: ['dex', 'mag'], req: 60, n: 'PHASE BLINK', zh: '雙修：奧術閃步', icon: 'assets/skills/dual_dex_mag_60.png', desc: '受擊後自動閃現離開目標 30–50px（絕不穿牆或回前區），5 秒內延長攻擊距離仍可命中原目標 ＋ 50% 閃避（20 秒 CD）', descEn: 'When hit, auto-blink 30–50px away (never through walls), gain extended attack range + 50% Dodge for 5s (20s CD).', implemented: true },
    { id: 'dex_fth_60', stats: ['dex', 'fth'], req: 60, n: 'BLESSED RUSH', zh: '雙修：聖光疾行', icon: 'assets/skills/dual_dex_fth_60.png', desc: '進入戰鬥首 20 秒獲得 +75% 閃避與 +50% 攻速並隨時間遞減（副本 Boss 戰前必定刷新）', descEn: 'For the first 20s of combat, gain up to +75% Dodge & +50% Attack Speed decaying over time (resets before Raid Bosses).', implemented: true },
    { id: 'mag_fth_60', stats: ['mag', 'fth'], req: 60, n: 'ARCANE BARRIER', zh: '雙修：神聖奧盾', icon: 'assets/skills/dual_mag_fth_60.png', desc: '戰鬥期間每 10 秒刷新 1 層可完全抵擋 1 次敵人攻擊的護盾', descEn: 'Refresh 1 barrier stack every 10s in combat that completely blocks 1 incoming enemy attack.', implemented: true },
  ];
  function hasDualPassive(hero, id) {
    const dp = DUAL_PASSIVES.find(x => x.id === id);
    if (!dp || !hero) return false;
    return dp.stats.every(st => statOf(hero, st) >= dp.req);
  }
  function unlockedDualPassives(hero) {
    if (!hero) return [];
    return DUAL_PASSIVES.filter(dp => dp.stats.every(st => statOf(hero, st) >= dp.req));
  }

  // ---------- Player Skill Mastery System (UNRELEASED / HIDDEN — public: false) ----------
  // Silently tracks skill casts, mastery XP, and mastery level (Lv.1..10) per active skill.
  const SKILL_MASTERY = {
    public: false,
    maxLvl: 10,
    xpNeed: lvl => Math.round(25 * lvl * lvl),
  };
  function getSkillMastery(hero, skillId) {
    if (!hero || !skillId) return { lvl: 1, xp: 0, uses: 0 };
    if (!hero.skillMastery || typeof hero.skillMastery !== 'object') hero.skillMastery = {};
    if (!hero.skillMastery[skillId]) hero.skillMastery[skillId] = { lvl: 1, xp: 0, uses: 0 };
    return hero.skillMastery[skillId];
  }
  function recordSkillUse(hero, skillId) {
    if (!hero || !skillId || !SKILLS[skillId]) return null;
    const m = getSkillMastery(hero, skillId);
    m.uses = (m.uses || 0) + 1;
    if (m.lvl < SKILL_MASTERY.maxLvl) {
      m.xp = (m.xp || 0) + 1;
      const need = SKILL_MASTERY.xpNeed(m.lvl);
      if (m.xp >= need) {
        m.xp -= need;
        m.lvl++;
      }
    }
    return m;
  }

  return {
    SKILLS, PASSIVES, EXTRA_SKILLS, DUAL_PASSIVES, SKILL_MASTERY,
    canUseSkill, hasPassive, hasReviveSkill, unlockedPassives, unlockedSkills,
    hasDualPassive, unlockedDualPassives, getSkillMastery, recordSkillUse,
    hasTeamDivineGrace, autoFillUnlockedSlots, findByStatReq,
  };
})();
