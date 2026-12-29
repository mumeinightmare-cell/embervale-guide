// ===== Embervale — 16-bit Enemy & VFX Loader + Goblin Full AI Rules =====
'use strict';

const ENEMIES_ART = (() => {
  const CELL = 24;
  const VFX_CELL = 16;

  // Global rule for ALL enemy categories: 7.5s receive-heal cooldown
  const GLOBAL_RULES = {
    enemyHealReceiveCooldownSec: 7.5,
  };

  const REGIONS = {
    forest: { zh: '森林', categories: ['goblin'] },
  };

  const RANGED_KITE_AI = {
    attackType: 'ranged',
    attackIntervalSec: 1.0,
    searchRangePx: 100,
    attackRangePx: 100,
    retreatThresholds: [0.75, 0.50, 0.25, 0.10],
    retreatDistancePx: 50,
    retreatActionCount: 1,
    refreshRetreatOnHeal: true,
  };

  const CAPTAIN_AI = {
    attackType: 'melee',
    elite: true,
    searchRangePx: 30,
    assistNearbyGoblinOnAttack: true,
    assistRangePx: 75,
    aura: {
      targetCategory: 'goblin',
      radiusPx: 30,
      atkBonusPerCaptain: 0.05,
      defBonusPerCaptain: 0.05,
      maxStacks: 3, // max +15% ATK, +15% DEF (requires 3 distinct Captains within 30px)
    },
  };

  const ASSASSIN_AI = {
    attackType: 'melee',
    searchRangeMinPx: 45,
    searchRangeMaxPx: 70,
    leapBehindTarget: true,
    firstStrikeDmgMult: 3.0,
    firstStrikeOneTime: true,
    evadeChance: 0.05,
    evadePityMinMisses: 3,
    evadePityMaxMisses: 5,
  };

  const HEALER_AI = {
    attackType: 'support',
    heal: {
      targetCategory: 'goblin',
      cooldownSec: 5.0,
      rangePx: 75,
      healMaxHpPercent: 0.10,
      priority: 'lowest_hp',
      respectTargetHealReceiveCooldown: true,
      refreshAllyRetreatThresholds: true,
    },
    retreatThresholds: [0.75, 0.50, 0.25, 0.10],
    retreatDistancePx: 50,
    retreatActionCount: 1,
    refreshRetreatOnHeal: true,
  };

  const SHIELD_AI = {
    attackType: 'melee',
    tauntMeleePlayers: true,
    overworldBelowLv30Def: 100,
    dungeonGoblinTownMaxDefCap: 200, // Hard cap <= 200 even after 3 Captains (+15%)!
  };

  const CATEGORIES = [
    {
      id: 'goblin', zh: '哥布林', file: 'goblin.png', vfxFile: 'goblin_vfx.png',
      regions: ['forest'],
      drops: ['enemy_leather', 'enemy_tooth', 'enemy_bone', 'iron', 'wood'],
      // [id, zh, lvl, hpRange, def, dmgRange, role, element, vfx, ai]
      list: [
        ['goblin_peon',         '哥布林',         20, [300, 300],   75,  [75, 75],   'melee',    null,    null,        { attackType: 'melee' }],
        ['goblin_wizard_fire',  '哥布林巫師(火)', 24, [300, 500],   100, [75, 200],  'mage',     'fire',  'vfx_fire',  RANGED_KITE_AI],
        ['goblin_wizard_water', '哥布林巫師(水)', 24, [300, 500],   100, [75, 200],  'mage',     'water', 'vfx_water', RANGED_KITE_AI],
        ['goblin_wizard_ice',   '哥布林巫師(冰)', 24, [300, 500],   100, [75, 200],  'mage',     'ice',   'vfx_ice',   RANGED_KITE_AI],
        ['goblin_wizard_wind',  '哥布林巫師(風)', 24, [300, 500],   100, [75, 200],  'mage',     'wind',  'vfx_wind',  RANGED_KITE_AI],
        ['goblin_archer',       '哥布林弓手',     22, [300, 500],   100, [75, 200],  'ranged',   null,    'vfx_arrow', RANGED_KITE_AI],
        ['goblin_captain',      '哥布林隊長',     32, [1000, 3000], 300, [300, 750], 'elite',    null,    null,        CAPTAIN_AI],
        ['goblin_assassin',     '哥布林刺客',     25, [180, 300],   50,  [100, 100], 'assassin', null,    null,        ASSASSIN_AI],
        ['goblin_healer',       '哥布林補師',     25, [300, 750],   100, [75, 75],   'healer',   null,    'vfx_heal',  HEALER_AI],
        ['goblin_shield',       '哥布林盾衛',     26, [350, 450],   100, [75, 75],   'tank',     null,    null,        SHIELD_AI],
      ],
    },
  ];

  const VFX_LIST = [
    ['vfx_fire',  '火系紅色攻擊特效',   'fire',  'goblin'],
    ['vfx_water', '水系藍色攻擊特效',   'water', 'goblin'],
    ['vfx_ice',   '冰系白淺藍攻擊特效', 'ice',   'goblin'],
    ['vfx_wind',  '風系綠色攻擊特效',   'wind',  'goblin'],
    ['vfx_arrow', '哥布林箭矢特效',     'phys',  'goblin'],
    ['vfx_heal',  '哥布林補師治癒特效', 'heal',  'goblin'],
  ];

  const INDEX = {};
  CATEGORIES.forEach(cat => {
    cat.list.forEach(([id, zh, lvl, hpRange, def, dmgRange, role, element, vfx, ai], i) => {
      INDEX[id] = {
        id, nameZh: zh, lvl,
        hp: hpRange[1], hpRange, def,
        dmg: dmgRange[1], dmgRange,
        role, element, vfx, ai,
        category: cat.id, categoryZh: cat.zh, file: cat.file,
        regions: cat.regions, drops: cat.drops,
        sx: i * CELL, sy: 0, w: CELL, h: CELL, pivotX: 11, pivotY: 22,
      };
    });
  });

  const VFX_INDEX = {};
  VFX_LIST.forEach(([id, zh, element, catId], i) => {
    VFX_INDEX[id] = {
      id, nameZh: zh, element, category: catId,
      sx: i * VFX_CELL, sy: 0, w: VFX_CELL, h: VFX_CELL, pivotX: 8, pivotY: 8,
    };
  });

  const images = {};
  const vfxImages = {};
  let ready = false;

  function loadImg(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function load(basePath = 'assets/敵人/') {
    const prefix = basePath.replace(/\/?$/, '/');
    const tasks = [];
    CATEGORIES.forEach(cat => {
      tasks.push(loadImg(prefix + cat.file).then(img => { images[cat.id] = img; }));
      if (cat.vfxFile) {
        tasks.push(loadImg(prefix + cat.vfxFile).then(img => { vfxImages[cat.id] = img; }));
      }
    });
    return Promise.all(tasks).then(() => { ready = true; });
  }

  function getByRegion(regionId) {
    return Object.values(INDEX).filter(e => e.regions.includes(regionId));
  }

  function draw(ctx, enemyId, x, y, opts = {}) {
    if (!ready) return false;
    const meta = INDEX[enemyId];
    if (!meta || !images[meta.category]) return false;
    const scale = opts.scale ?? 1;
    const flipX = !!opts.flipX;
    const anchor = opts.anchorPivot !== false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(Math.round(x), Math.round(y));
    if (flipX) ctx.scale(-1, 1);
    const dx = anchor ? -meta.pivotX * scale : 0;
    const dy = anchor ? -meta.pivotY * scale : 0;
    ctx.drawImage(images[meta.category], meta.sx, meta.sy, meta.w, meta.h, dx, dy, meta.w * scale, meta.h * scale);
    ctx.restore();
    return true;
  }

  function drawVfx(ctx, vfxId, x, y, opts = {}) {
    if (!ready) return false;
    const meta = VFX_INDEX[vfxId];
    if (!meta || !vfxImages[meta.category]) return false;
    const scale = opts.scale ?? 1;
    const flipX = !!opts.flipX;
    const rot = opts.rotation ?? 0;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(Math.round(x), Math.round(y));
    if (flipX) ctx.scale(-1, 1);
    if (rot) ctx.rotate(rot);
    ctx.drawImage(
      vfxImages[meta.category],
      meta.sx, meta.sy, meta.w, meta.h,
      -meta.pivotX * scale, -meta.pivotY * scale, meta.w * scale, meta.h * scale
    );
    ctx.restore();
    return true;
  }

  // =========================================================================
  // Goblin & Global Enemy AI Helpers (drop-in for js/game.js)
  // =========================================================================
  const dist = (a, b) => Math.hypot((a.x || 0) - (b.x || 0), (a.y || 0) - (b.y || 0));

  /** Initialize per-instance AI state on any spawned enemy. */
  function createEnemyAIState(enemyId) {
    const ai = INDEX[enemyId]?.ai || {};
    return {
      enemyId,
      healReceiveReadyAt: 0, // global 7.5s heal-receive lock timestamp (seconds)
      // Retreat (Wizard / Archer / Healer)
      retreatThresholds: ai.retreatThresholds ? ai.retreatThresholds.slice() : [],
      retreatDistancePx: ai.retreatDistancePx || 50,
      retreatTriggered: new Set(),
      pendingRetreat: false,
      // Healer cast CD
      healCastReadyAt: 0,
      // Assassin ambush + evade pity
      firstStrikeUsed: false,
      evadeStreaks: {}, // attackerId -> { misses: 0, pityLimit: 3..5 }
      // Captain aggro
      aggroTargetId: null,
    };
  }

  /**
   * 1) 哥布林隊長 Aura:
   * Each distinct living Captain within 30px of a goblin grants +5% ATK & +5% DEF,
   * up to max 3 stacks (+15% ATK & +15% DEF).
   */
  function calcCaptainAura(unit, allEnemies) {
    if (!unit || unit.category !== 'goblin') return { stacks: 0, atkMult: 1, defMult: 1 };
    const seenCaptains = new Set();
    for (const other of allEnemies) {
      if (!other || other.dead || other.hp <= 0) continue;
      if (other.enemyId !== 'goblin_captain') continue;
      if (dist(unit, other) <= CAPTAIN_AI.aura.radiusPx) {
        seenCaptains.add(other.uid ?? other);
        if (seenCaptains.size >= CAPTAIN_AI.aura.maxStacks) break;
      }
    }
    const stacks = Math.min(CAPTAIN_AI.aura.maxStacks, seenCaptains.size);
    return {
      stacks,
      atkMult: 1 + stacks * CAPTAIN_AI.aura.atkBonusPerCaptain,
      defMult: 1 + stacks * CAPTAIN_AI.aura.defBonusPerCaptain,
    };
  }

  /**
   * 2) 哥布林隊長 Aggro:
   * Only searches within 30px, OR aggros the player who attacked a nearby goblin.
   */
  function findCaptainTarget(captain, players, attackedAllyEvent) {
    if (attackedAllyEvent && attackedAllyEvent.ally?.category === 'goblin') {
      if (dist(captain, attackedAllyEvent.ally) <= CAPTAIN_AI.assistRangePx) {
        captain.aiState.aggroTargetId = attackedAllyEvent.attackerId;
        return attackedAllyEvent.attacker;
      }
    }
    if (captain.aiState?.aggroTargetId) {
      const existing = players.find(p => !p.dead && p.id === captain.aiState.aggroTargetId);
      if (existing) return existing;
    }
    let best = null, bestD = Infinity;
    for (const p of players) {
      if (p.dead) continue;
      const d = dist(captain, p);
      if (d <= CAPTAIN_AI.searchRangePx && d < bestD) { best = p; bestD = d; }
    }
    if (best && captain.aiState) captain.aiState.aggroTargetId = best.id;
    return best;
  }

  /**
   * 3) 哥布林刺客 Ambush (45-70px leap behind + 1-time 300% first strike):
   * Returns { triggered, leapX, leapY, dmgMult }.
   */
  function tryAssassinAmbush(assassin, target) {
    const st = assassin.aiState;
    if (!st || st.firstStrikeUsed || !target) return { triggered: false, dmgMult: 1.0 };
    const d = dist(assassin, target);
    if (d >= ASSASSIN_AI.searchRangeMinPx && d <= ASSASSIN_AI.searchRangeMaxPx) {
      const behindOffset = (target.dir || 1) > 0 ? -12 : 12;
      st.firstStrikeUsed = true;
      return {
        triggered: true,
        leapX: target.x + behindOffset,
        leapY: target.y,
        dmgMult: ASSASSIN_AI.firstStrikeDmgMult,
      };
    }
    return { triggered: false, dmgMult: 1.0 };
  }

  /**
   * 4) 哥布林刺客 Evasion (5% miss chance per attack + 3..5 consecutive miss pity guarantee):
   * Returns { hit: boolean, evaded: boolean, pityTriggered: boolean }.
   */
  function rollAssassinHit(assassinState, attackerId, rng = Math.random) {
    if (!assassinState) return { hit: true, evaded: false, pityTriggered: false };
    let rec = assassinState.evadeStreaks[attackerId];
    if (!rec) {
      const span = ASSASSIN_AI.evadePityMaxMisses - ASSASSIN_AI.evadePityMinMisses + 1;
      rec = { misses: 0, pityLimit: ASSASSIN_AI.evadePityMinMisses + Math.floor(rng() * span) };
      assassinState.evadeStreaks[attackerId] = rec;
    }
    if (rec.misses >= rec.pityLimit) {
      rec.misses = 0;
      const span = ASSASSIN_AI.evadePityMaxMisses - ASSASSIN_AI.evadePityMinMisses + 1;
      rec.pityLimit = ASSASSIN_AI.evadePityMinMisses + Math.floor(rng() * span);
      return { hit: true, evaded: false, pityTriggered: true };
    }
    if (rng() < ASSASSIN_AI.evadeChance) {
      rec.misses += 1;
      return { hit: false, evaded: true, pityTriggered: false };
    }
    rec.misses = 0;
    return { hit: true, evaded: false, pityTriggered: false };
  }

  /**
   * 5) 遠程／補師拉開距離 (75% / 50% / 25% / 10% -> retreat 50px):
   */
  function checkRetreat(aiState, hp, maxHp) {
    if (!aiState || !aiState.retreatThresholds.length || maxHp <= 0) return false;
    const ratio = hp / maxHp;
    let newlyCrossed = false;
    for (const th of aiState.retreatThresholds) {
      if (ratio < th && !aiState.retreatTriggered.has(th)) {
        aiState.retreatTriggered.add(th);
        newlyCrossed = true;
      }
    }
    if (newlyCrossed) aiState.pendingRetreat = true;
    return aiState.pendingRetreat;
  }

  function consumeRetreat(aiState) {
    if (aiState) aiState.pendingRetreat = false;
  }

  function onHealedByGoblinHealer(aiState, newHp, maxHp) {
    if (!aiState || !aiState.retreatThresholds.length || maxHp <= 0) return;
    const ratio = newHp / maxHp;
    for (const th of [...aiState.retreatTriggered]) {
      if (ratio >= th) aiState.retreatTriggered.delete(th);
    }
  }

  /**
   * 6) 哥布林補師 Heal + Global 7.5s Enemy Heal-Receive Cooldown:
   * - Runs every 5.0s; targets lowest-HP goblin within 75px that is NOT on 7.5s heal-receive CD.
   * - Heals 10% maxHp, locks target for 7.5s, activates ONLY this healer's 5.0s CD,
   *   and refreshes target's retreat thresholds.
   * - Other healers in the same frame automatically skip the locked target and heal other goblins!
   */
  function tryGoblinHeal(healer, allEnemies, nowSec) {
    const hst = healer.aiState;
    if (!hst || nowSec < hst.healCastReadyAt) return null;

    let target = null;
    let lowestHp = Infinity;
    for (const ally of allEnemies) {
      if (!ally || ally.dead || ally.hp <= 0 || ally.hp >= ally.maxHp) continue;
      if (ally.category !== HEALER_AI.heal.targetCategory) continue;
      if (dist(healer, ally) > HEALER_AI.heal.rangePx) continue;
      const ast = ally.aiState;
      if (ast && nowSec < ast.healReceiveReadyAt) continue; // already healed within 7.5s!
      if (ally.hp < lowestHp) { lowestHp = ally.hp; target = ally; }
    }
    if (!target) return null; // no eligible target -> do NOT activate healer cooldown

    const healAmt = Math.max(1, Math.round(target.maxHp * HEALER_AI.heal.healMaxHpPercent));
    target.hp = Math.min(target.maxHp, target.hp + healAmt);
    if (target.aiState) {
      target.aiState.healReceiveReadyAt = nowSec + GLOBAL_RULES.enemyHealReceiveCooldownSec;
      onHealedByGoblinHealer(target.aiState, target.hp, target.maxHp);
    }
    hst.healCastReadyAt = nowSec + HEALER_AI.heal.cooldownSec;
    return { target, healAmt };
  }

  /**
   * 7) 哥布林盾衛 — Effective DEF & Melee Taunt:
   * - Overworld (< Lv.30): base DEF = 100
   * - Goblin Town Dungeon: final DEF (even after 3 Captains' +15%) is hard-capped at <= 200!
   */
  function calcEffectiveStats(unit, allEnemies, ctx = {}) {
    const aura = calcCaptainAura(unit, allEnemies);
    let baseDef = unit.def ?? INDEX[unit.enemyId]?.def ?? 0;
    if (unit.enemyId === 'goblin_shield') {
      if (!ctx.isGoblinTownDungeon && (ctx.zoneLevel ?? 1) < 30) {
        baseDef = SHIELD_AI.overworldBelowLv30Def; // 100
      }
    }
    let effDef = Math.round(baseDef * aura.defMult);
    if (unit.enemyId === 'goblin_shield' && ctx.isGoblinTownDungeon) {
      effDef = Math.min(SHIELD_AI.dungeonGoblinTownMaxDefCap, effDef); // hard cap <= 200
    }
    const effAtk = Math.round((unit.dmg ?? INDEX[unit.enemyId]?.dmg ?? 1) * aura.atkMult);
    return { atk: effAtk, def: effDef, auraStacks: aura.stacks };
  }

  /**
   * Melee player target picker: prioritizes any living 哥布林盾衛 (taunt) in range!
   */
  function pickMeleeTarget(player, enemiesInRange) {
    const alive = enemiesInRange.filter(e => e && !e.dead && e.hp > 0);
    if (!alive.length) return null;
    const taunters = alive.filter(e => INDEX[e.enemyId]?.ai?.tauntMeleePlayers);
    const pool = taunters.length ? taunters : alive;
    pool.sort((a, b) => dist(player, a) - dist(player, b));
    return pool[0];
  }

  /**
   * 8) Dungeon Spawn Helpers:
   * - Patrol 5-squad: 1刺客, 1補師, 1弓手, 1巫師(random element), 1盾衛
   * - Captain 30px retinue (5 units): max 2補師, 1弓手/刺客, 2巫師, 1盾衛; fill shortfall with goblin_peon.
   */
  const WIZARD_IDS = ['goblin_wizard_fire', 'goblin_wizard_water', 'goblin_wizard_ice', 'goblin_wizard_wind'];
  const pickRand = (arr, rng = Math.random) => arr[Math.floor(rng() * arr.length)];

  function getDungeonPatrolSquad(rng = Math.random) {
    return ['goblin_assassin', 'goblin_healer', 'goblin_archer', pickRand(WIZARD_IDS, rng), 'goblin_shield'];
  }

  function rollDungeonCaptainRetinue(rng = Math.random) {
    const out = [];
    const counts = { healer: 0, archerOrAssassin: 0, wizard: 0, shield: 0 };
    const candidates = ['healer', 'archer', 'assassin', 'wizard', 'shield', 'peon'];
    for (let i = 0; i < 5; i++) {
      const pick = pickRand(candidates, rng);
      if (pick === 'healer' && counts.healer < 2) {
        counts.healer++; out.push('goblin_healer');
      } else if ((pick === 'archer' || pick === 'assassin') && counts.archerOrAssassin < 1) {
        counts.archerOrAssassin++; out.push(pick === 'archer' ? 'goblin_archer' : 'goblin_assassin');
      } else if (pick === 'wizard' && counts.wizard < 2) {
        counts.wizard++; out.push(pickRand(WIZARD_IDS, rng));
      } else if (pick === 'shield' && counts.shield < 1) {
        counts.shield++; out.push('goblin_shield');
      } else {
        out.push('goblin_peon');
      }
    }
    return out;
  }

  return {
    CELL, VFX_CELL, GLOBAL_RULES, REGIONS, CATEGORIES, INDEX, VFX_INDEX,
    load, getByRegion, draw, drawVfx,
    createEnemyAIState, calcCaptainAura, calcEffectiveStats, findCaptainTarget,
    tryAssassinAmbush, rollAssassinHit, pickMeleeTarget,
    checkRetreat, consumeRetreat, onHealedByGoblinHealer, tryGoblinHeal,
    getDungeonPatrolSquad, rollDungeonCaptainRetinue,
    isReady: () => ready,
  };
})();
