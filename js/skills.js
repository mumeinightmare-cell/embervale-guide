// ===== Embervale — Skill Logic & Mastery System (data loaded from assets/skills/skills_data.js) =====
'use strict';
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
    { id: 'str_dex_60', stats: ['str', 'dex'], req: 60, n: 'OVERPOWERED COMBO', zh: '雙修：力敏蓄勢', icon: 'assets/skills/dual_str_dex_60.png', desc: '每 5 次攻擊後，下一次攻擊或主動技能傷害提升至 250%（觸發後 7 秒 CD）', descEn: 'Every 5th hit empowers your next basic attack or active skill to 250% DMG (7s CD after proc).', implemented: true },
    { id: 'str_mag_60', stats: ['str', 'mag'], req: 60, n: 'SPELLBLADE INFUSION', zh: '雙修：魔武轉化', icon: 'assets/skills/dual_str_mag_60.png', desc: '普攻與非 MAG 主動技自動轉化為 70% 物理 ＋ 30% 魔法傷害（總面板不變，30% 走魔抗）', descEn: 'Basic attacks & non-MAG skills convert to 70% Physical + 30% Magic damage (30% scales vs Magic DEF).', implemented: true },
    { id: 'str_fth_60', stats: ['str', 'fth'], req: 60, n: 'AEGIS GUARDIAN', zh: '雙修：聖盾護佑', icon: 'assets/skills/dual_str_fth_60.png', desc: '為血量最低隊友吸收最多 300 HP 傷害並嘲諷攻擊者到自己（副本 2 次／Boss 戰限 1 次；主世界 60 秒 CD）', descEn: 'Absorbs up to 300 HP for the lowest-HP ally and taunts the attacker (2x per Raid / 1x per Boss; 60s CD in Overworld).', implemented: true },
    { id: 'dex_mag_60', stats: ['dex', 'mag'], req: 60, n: 'PHASE BLINK', zh: '雙修：奧術閃步', icon: 'assets/skills/dual_dex_mag_60.png', desc: '受擊後自動閃現離開目標 30–50px（絕不穿牆或回前區），5 秒內延長攻擊距離仍可命中原目標 ＋ 50% 閃避（20 秒 CD）', descEn: 'On taking damage, blink 30-50px away safely (never clips walls), extending attack range to hit original target + 50% Dodge for 5s (20s CD).', implemented: true },
    { id: 'dex_fth_60', stats: ['dex', 'fth'], req: 60, n: 'BLESSED RUSH', zh: '雙修：聖光疾行', icon: 'assets/skills/dual_dex_fth_60.png', desc: '進入戰鬥首 20 秒獲得 +75% 閃避與 +50% 攻速並隨時間遞減（副本 Boss 戰前必定刷新）', descEn: 'On entering combat, gain +75% Dodge & +50% Attack Speed decaying over 20s (always refreshes before Raid Bosses).', implemented: true },
    { id: 'mag_fth_60', stats: ['mag', 'fth'], req: 60, n: 'ARCANE BARRIER', zh: '雙修：神聖奧盾', icon: 'assets/skills/dual_mag_fth_60.png', desc: '戰鬥期間每 10 秒刷新 1 層可完全抵擋 1 次敵人攻擊的護盾', descEn: 'During combat, refreshes 1 barrier stack every 10s that fully blocks 1 incoming enemy hit.', implemented: true },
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