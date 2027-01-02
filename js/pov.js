// Embervale Live Panel — Personal POV 60fps Interpolated Canvas Viewer (4Hz Supabase Realtime Broadcast)
window.POV_VIEW = (() => {
  let cfg = {
    supabaseUrl: '',
    supabaseKey: '',
    lang: 'zh',
    getChannel: () => 'main',
    getSelectedHero: () => null,
    sendCmd: () => {},
  };

  const POV_MAPS = {
    overworld: { src: 'assets/maps/expanded_world_live.jpg?v=20270102v4', x: -710, y: -785, w: 3955, h: 1395, zh: '擴展大世界', en: 'Overworld' },
    blood_cult: { src: 'assets/maps/blood_cult_map.jpg', x: 5000, y: -300, w: 720, h: 480, zh: '鮮血教團領地', en: 'Blood Cult Sanctum' },
    sea_realm: { src: 'assets/maps/sea_realm_map.jpg', x: 6200, y: -300, w: 1080, h: 600, zh: '深淵海域', en: 'Abyssal Sea' },
    'raid:swamp_ruins': { src: 'assets/dungeon/swamp_ruins/starter_dungeon_map.png', x: 0, y: 0, w: 512, h: 320, zh: '沼澤遺跡副本', en: 'Swamp Ruins Raid' },
    'raid:mine_cavern': { src: 'assets/dungeon/mine_cavern/mine_dungeon_map.png', x: 0, y: 0, w: 768, h: 432, zh: '鐵峰礦洞副本', en: 'Ironpeak Cavern Raid' },
    'raid:goblin_town': { src: 'assets/dungeon/goblin_town/goblin_town_custom.png', x: 0, y: 0, w: 768, h: 384, zh: '哥布林城鎮副本', en: 'Goblin Town Raid' },
    'raid:treant_sanctum': { src: 'assets/dungeon/corrupted_forest/treant_dungeon_map.png', x: 0, y: 0, w: 768, h: 432, zh: '枯萎樹聖殿副本', en: 'Withered Sanctum Raid' },
    'raid:volcano_raid': { src: 'assets/dungeon/volcano_raid/volcano_raid_map.jpg', x: 0, y: 0, w: 720, h: 480, zh: '煉獄火山口副本', en: 'Infernal Caldera Raid', fullFit: true },
    'raid:ghost_captain_f1': { src: 'assets/dungeon/ghost_captain/ghost_ship_floor1_storm.jpg', x: 0, y: 0, w: 440, h: 660, zh: '幽靈船長・第一層甲板', en: 'Ghost Ship F1: Storm Deck', fullFit: true },
    'raid:ghost_captain_f2': { src: 'assets/dungeon/ghost_captain/ghost_ship_floor2_hold.jpg', x: 0, y: 0, w: 440, h: 660, zh: '幽靈船長・第二層船艙', en: 'Ghost Ship F2: Lantern Hold', fullFit: true },
    'raid:ghost_captain_f3': { src: 'assets/dungeon/ghost_captain/ghost_ship_floor3_captain.jpg', x: 0, y: 0, w: 440, h: 660, zh: '幽靈船長・第三層船長室', en: "Ghost Ship F3: Captain's Chamber", fullFit: true },
  };

  // World Boss location markers shown on every big map in My POV
  const WORLD_BOSS_MARKERS = {
    overworld: [
      { x: -465, y: -589, zh: '👑 遠古森靈巨樹 Lv.56', en: '👑 Ancient World Treant Lv.56', col: '#4ade80' },
      { x: 825,  y: -210, zh: '👑 礦石蠍王 Lv.26',     en: '👑 Ore Scorpion Lv.26',         col: '#f59e0b' },
      { x: 1113, y: -480, zh: '👑 熔岩鰻 (!summon)',    en: '👑 Lava Eel (!summon)',         col: '#fb923c' },
      { x: 3006, y: -167, zh: '👑 無頭劍士 Lv.60',     en: '👑 Headless Swordsman Lv.60',   col: '#10b981' },
    ],
    blood_cult: [
      { x: 5634, y: -60,  zh: '👑 鮮血大惡魔 Lv.62',    en: '👑 Arch Blood Demon Lv.62',     col: '#f87171' },
    ],
    sea_realm: [
      { x: 6372, y: 32,   zh: '👑 克拉肯 Kraken Lv.58', en: '👑 Kraken Lv.58',               col: '#38bdf8' },
    ],
  };

  const MOB_SPRITES = {
    // Plague Mire (Lv.54-60)
    wraith: 'assets/maps/plague_mire/wraith.png',
    banshee: 'assets/maps/plague_mire/banshee.png',
    specter: 'assets/maps/plague_mire/specter.png',
    death_knight: 'assets/maps/plague_mire/death_knight.png',
    headless_swordsman: 'assets/maps/plague_mire/headless_swordsman.png',
    // Starter / Swamp
    slime: 'assets/enemies/starter/slime.png',
    skeleton: 'assets/enemies/starter/skeleton.png',
    goblin: 'assets/enemies/starter/goblin.png',
    golem: 'assets/enemies/starter/golem.png',
    slime_king: 'assets/dungeon/swamp_ruins/slime_king.png',
    skeleton_king: 'assets/dungeon/swamp_ruins/skeleton_king.png',
    // Ironpeak Mine & Mine Cavern Raid
    acid_slime: 'assets/enemies/mine/acid_slime.png',
    ore_slime: 'assets/enemies/mine/ore_slime.png',
    cave_spider: 'assets/enemies/mine/cave_spider.png',
    cave_bat: 'assets/enemies/mine/cave_bat.png',
    iron_golem: 'assets/enemies/mine/iron_golem.png',
    crystal_golem: 'assets/enemies/mine/crystal_golem.png',
    rock_worm: 'assets/enemies/mine/rock_worm.png',
    undead_miner: 'assets/enemies/mine/undead_miner.png',
    ore_scorpion: 'assets/enemies/mine/ore_scorpion.png',
    mine_boss_1: 'assets/dungeon/mine_cavern/boss_dreadbore_worm.png',
    mine_boss_2: 'assets/dungeon/mine_cavern/boss_obsidian_scorpion.png',
    mine_boss_3: 'assets/dungeon/mine_cavern/boss_amethyst_conductor.png',
    // Goblin Forest & Goblin Town Raid
    dgob: 'assets/enemies/starter/goblin.png',
    goblin_archer: 'assets/enemies/starter/goblin.png',
    goblin_mage: 'assets/enemies/starter/goblin.png',
    goblin_shield: 'assets/enemies/starter/goblin.png',
    goblin_priest: 'assets/enemies/starter/goblin.png',
    goblin_assassin: 'assets/enemies/starter/goblin.png',
    goblin_captain: 'assets/enemies/starter/goblin.png',
    goblin_warlord: 'assets/dungeon/goblin_town/boss_goblin_warlord.png',
    // Ancient Grove & Withered Sanctum Raid
    treant: 'assets/enemies/treant_forest/treant.png',
    treant_elder: 'assets/enemies/treant_forest/treant_elder.png',
    corrupted_treant: 'assets/enemies/treant_forest/corrupted_treant.png',
    flower_sprite: 'assets/enemies/treant_forest/flower_sprite.png',
    corrupted_flower_sprite: 'assets/enemies/treant_forest/corrupted_flower_sprite.png',
    ancient_world_treant: 'assets/enemies/treant_forest/ancient_world_treant.png',
    grove_blossom: 'assets/enemies/treant_forest/grove_blossom.png',
    withered_heart_treant: 'assets/dungeon/corrupted_forest/boss_ash_heart_treant.png',
    ash_heart_treant: 'assets/dungeon/corrupted_forest/boss_ash_heart_treant.png',
    treant_root: 'assets/dungeon/corrupted_forest/pillars/pillar_02_floating_obelisk.png',
    pillar: 'assets/dungeon/corrupted_forest/pillars/pillar_02_floating_obelisk.png',
    // Obsidian Rift Volcano & Infernal Caldera Raid
    fire_lizard: 'assets/enemies/volcano/fire_lizard.png',
    fire_elemental: 'assets/enemies/volcano/fire_elemental.png',
    flame_steed: 'assets/enemies/volcano/flame_steed.png',
    lava_hound: 'assets/enemies/volcano/lava_hound.png',
    lava_pup: 'assets/enemies/volcano/lava_pup.png',
    lava_eel: 'assets/enemies/volcano/boss_lava_eel.png',
    infernal_seraph: 'assets/dungeon/volcano_raid/boss_infernal_seraph.png',
    infernal_bat: 'assets/dungeon/volcano_raid/infernal_bat.png',
    obsidian_pillar: 'assets/dungeon/volcano_raid/obsidian_pillar.png',
    infernal_pillar: 'assets/dungeon/volcano_raid/obsidian_pillar.png',
    // Blood Cult Sanctum
    blood_cultist_melee: 'assets/enemies/blood_cult/blood_cultist_melee.png',
    blood_cultist_aoe: 'assets/enemies/blood_cult/blood_cultist_aoe.png',
    blood_thrall: 'assets/enemies/blood_cult/blood_thrall.png',
    blood_imp: 'assets/enemies/blood_cult/blood_imp.png',
    blood_bishop: 'assets/enemies/blood_cult/blood_bishop.png',
    blood_demon: 'assets/enemies/blood_cult/blood_demon.png',
    arch_blood_demon: 'assets/enemies/blood_cult/arch_blood_demon.png',
    // Abyssal Sea
    tidehunter: 'assets/enemies/sea/tidehunter.png',
    sahuagin_guard: 'assets/enemies/sea/sahuagin_guard.png',
    murloc_berserker: 'assets/enemies/sea/murloc_berserker.png',
    murloc_slinger: 'assets/enemies/sea/murloc_slinger.png',
    murloc_archer: 'assets/enemies/sea/murloc_archer.png',
    murloc_priest: 'assets/enemies/sea/murloc_priest.png',
    deep_summoner: 'assets/enemies/sea/deep_summoner.png',
    sea_tentacle: 'assets/enemies/sea/sea_tentacle.png',
    sahuagin_baron: 'assets/enemies/sea/sahuagin_baron.png',
    kraken: 'assets/enemies/sea/kraken.png',
    // Ghost Captain 3-Floor Raid
    ghost_quartermaster: 'assets/dungeon/ghost_captain/boss_ghost_quartermaster.png',
    ghost_first_mate: 'assets/dungeon/ghost_captain/boss_ghost_first_mate.png',
    ghost_captain_mord: 'assets/dungeon/ghost_captain/boss_ghost_captain.png',
    cursed_sailor: 'assets/dungeon/ghost_captain/cursed_sailor.png',
    ghost_clone: 'assets/dungeon/ghost_captain/cursed_sailor.png',
  };

  // Exact 24x24 spritesheet cell index matching in-game assets/敵人/哥布林.png (ENEMIES_ART)
  const GOBLIN_SHEET_CELLS = {
    goblin_peon: 0,
    goblin_wizard_fire: 1,
    goblin_mage: 1,
    goblin_wizard_water: 2,
    goblin_wizard_ice: 3,
    goblin_wizard_wind: 4,
    goblin_archer: 5,
    goblin_captain: 6,
    goblin_assassin: 7,
    goblin_healer: 8,
    goblin_priest: 8,
    goblin_shield: 9,
  };

  const imgCache = new Map();
  function getImg(src) {
    if (!src) return null;
    let im = imgCache.get(src);
    if (!im) {
      im = new Image();
      im.src = src;
      imgCache.set(src, im);
    }
    return (im.complete && im.naturalWidth > 0) ? im : null;
  }

  function getGearIcon(id) {
    if (!id) return '';
    if (typeof CRAFTING !== 'undefined') {
      const src = (CRAFTING.WEAPON_ITEMS && CRAFTING.WEAPON_ITEMS[id])
        || (CRAFTING.ARMOR_ITEMS && CRAFTING.ARMOR_ITEMS[id])
        || (CRAFTING.ACCESSORY_ITEMS && CRAFTING.ACCESSORY_ITEMS[id])
        || (CRAFTING.RECIPES && CRAFTING.RECIPES[id]);
      if (src && src.icon) return src.icon;
    }
    if (typeof CRAFT_RECIPES !== 'undefined' && CRAFT_RECIPES[id] && CRAFT_RECIPES[id].icon) {
      return CRAFT_RECIPES[id].icon;
    }
    if (typeof MATERIALS !== 'undefined' && MATERIALS.LIST && MATERIALS.LIST[id] && MATERIALS.LIST[id].icon) {
      return MATERIALS.LIST[id].icon;
    }
    return '';
  }

  let active = false;
  let ws = null;
  let wsChannel = '';
  let wsStatus = 'idle'; // idle | connecting | live | offline
  let wsRef = 1;
  let hbTimer = null;
  let reconnTimer = null;
  let rafId = null;
  let lastFrameTs = 0;

  let zoom = 2.2; // 1.5 | 2.2 | 3.0 | 0 (fit)
  let showOtherNames = true;
  let overrideKey = ''; // optional spectate override when user clicks an online hero pill
  let lastOnlineBarSig = '';

  const cleanName = s => String(s || '').trim().replace(/^@/, '').toLowerCase();

  const interpHeroes = new Map();
  const interpMobs = new Map();
  let camX = 0, camY = 0, camReady = false, lastPlane = '';

  function mapKeyForPlane(plane) {
    if (!plane) return 'overworld';
    if (plane.startsWith('raid:')) {
      const parts = plane.split(':');
      return 'raid:' + (parts[1] || '');
    }
    return POV_MAPS[plane] ? plane : 'overworld';
  }

  function disconnectWs() {
    clearTimeout(reconnTimer);
    clearInterval(hbTimer);
    hbTimer = null;
    if (ws) {
      try { ws.onclose = null; ws.close(); } catch (_) {}
      ws = null;
    }
    wsStatus = 'idle';
  }

  function connectWs() {
    if (!active) return;
    const ch = (cfg.getChannel() || 'main').trim().toLowerCase() || 'main';
    if (ws && wsChannel === ch && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;
    disconnectWs();
    wsChannel = ch;
    wsStatus = 'connecting';
    updateStatusBadge();

    try {
      const wsUrl = cfg.supabaseUrl.replace(/^https:/, 'wss:') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(cfg.supabaseKey) + '&vsn=1.0.0';
      ws = new WebSocket(wsUrl);
      ws.onopen = () => {
        try {
          ws.send(JSON.stringify({
            topic: 'realtime:pov_' + ch,
            event: 'phx_join',
            payload: { config: { broadcast: { self: false, ack: false } } },
            ref: String(wsRef++),
          }));
        } catch (_) {}
      };
      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg.event === 'phx_reply' && msg.topic === 'realtime:pov_' + ch && msg.payload && msg.payload.status === 'ok') {
            wsStatus = 'live';
            updateStatusBadge();
          } else if (msg.event === 'broadcast' && msg.payload && msg.payload.event === 'pov' && msg.payload.payload) {
            ingestFrame(msg.payload.payload);
          }
        } catch (_) {}
      };
      ws.onclose = () => {
        ws = null;
        wsStatus = 'offline';
        updateStatusBadge();
        if (active) {
          clearTimeout(reconnTimer);
          reconnTimer = setTimeout(connectWs, 3500);
        }
      };
      ws.onerror = () => {
        try { ws && ws.close(); } catch (_) {}
      };
      hbTimer = setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          try { ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(wsRef++) })); } catch (_) {}
        }
      }, 25000);
    } catch (_) {
      wsStatus = 'offline';
      updateStatusBadge();
    }
  }

  function ingestFrame(frame) {
    lastFrameTs = Date.now();
    const seenH = new Set();
    if (Array.isArray(frame.h)) {
      for (const h of frame.h) {
        seenH.add(h.k);
        const cur = interpHeroes.get(h.k);
        if (!cur || cur.p !== h.p || Math.hypot(h.x - cur.x, h.y - cur.y) > 130) {
          interpHeroes.set(h.k, { ...h, tx: h.x, ty: h.y });
        } else {
          cur.tx = h.x; cur.ty = h.y;
          cur.hp = h.hp; cur.mhp = h.mhp; cur.d = h.d; cur.f = h.f;
          cur.p = h.p; cur.c = h.c; cur.lvl = h.lvl; cur.t = h.t; cur.n = h.n; cur.a = h.a;
          if (Array.isArray(h.g)) cur.g = h.g;
        }
      }
    }
    for (const k of interpHeroes.keys()) {
      if (!seenH.has(k)) interpHeroes.delete(k);
    }

    const seenM = new Set();
    if (Array.isArray(frame.m)) {
      for (const m of frame.m) {
        seenM.add(m.id);
        const cur = interpMobs.get(m.id);
        if (!cur || cur.p !== m.p || Math.hypot(m.x - cur.x, m.y - cur.y) > 130) {
          interpMobs.set(m.id, { ...m, tx: m.x, ty: m.y });
        } else {
          cur.tx = m.x; cur.ty = m.y;
          cur.hp = m.hp; cur.mhp = m.mhp; cur.p = m.p; cur.b = m.b; cur.s = m.s; cur.t = m.t; cur.n = m.n;
        }
      }
    }
    for (const id of interpMobs.keys()) {
      if (!seenM.has(id)) interpMobs.delete(id);
    }
  }

  function updateStatusBadge() {
    const el = document.getElementById('povStatusBadge');
    if (!el) return;
    const isEn = cfg.lang === 'en';
    const fresh = (Date.now() - lastFrameTs) < 3500;
    if (wsStatus === 'live' && fresh) {
      el.style.color = '#4ade80';
      el.textContent = isEn ? '🟢 Live 4Hz POV' : '🟢 4Hz 實時視角連線中';
    } else if (wsStatus === 'live') {
      el.style.color = '#fde047';
      el.textContent = isEn ? '🟡 Connected (waiting for host stream...)' : '🟡 已連線（等待主機廣播畫面…）';
    } else if (wsStatus === 'connecting') {
      el.style.color = '#fde047';
      el.textContent = isEn ? '🟡 Connecting...' : '🟡 連線中…';
    } else {
      el.style.color = '#f87171';
      el.textContent = isEn ? '🔴 Disconnected — reconnecting...' : '🔴 未連線 — 自動重連中…';
    }
  }

  function setZoom(z) {
    zoom = z;
    document.querySelectorAll('.pov-zoom-btn').forEach(b => {
      const bz = Number(b.dataset.zoom);
      b.style.borderColor = (bz === zoom) ? '#4ade80' : '';
      b.style.color = (bz === zoom) ? '#4ade80' : '';
    });
  }

  function toggleNames() {
    showOtherNames = !showOtherNames;
    const b = document.getElementById('povNamesBtn');
    if (b) {
      const isEn = cfg.lang === 'en';
      b.textContent = showOtherNames ? (isEn ? '🏷️ Names: ON' : '🏷️ 顯示其他玩家名：開') : (isEn ? '🏷️ Names: OFF' : '🏷️ 顯示其他玩家名：關');
    }
  }

  function renderContainer(el) {
    if (!el) return;
    const isEn = cfg.lang === 'en';
    el.innerHTML = `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;">🎥 ${isEn ? 'My Personal POV (Live Camera)' : '個人視角（My POV 即時鏡頭）'}</h2>
            <div style="font-size:12px;color:var(--muted);margin-top:2px;">
              <span id="povStatusBadge">🟡 ${isEn ? 'Connecting...' : '連線中…'}</span>
              <span id="povMetaInfo" style="margin-left:10px;color:#cbd5e1;"></span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;">
            <button class="cmd-pill pov-zoom-btn" data-zoom="1.5" onclick="POV_VIEW.setZoom(1.5)">1.5×</button>
            <button class="cmd-pill pov-zoom-btn" data-zoom="2.2" style="border-color:#4ade80;color:#4ade80;" onclick="POV_VIEW.setZoom(2.2)">2.2×</button>
            <button class="cmd-pill pov-zoom-btn" data-zoom="3" onclick="POV_VIEW.setZoom(3)">3×</button>
            <button class="cmd-pill pov-zoom-btn" data-zoom="0" onclick="POV_VIEW.setZoom(0)">🗺️ ${isEn ? 'Fit Map' : '全圖'}</button>
            <button class="cmd-pill" id="povNamesBtn" onclick="POV_VIEW.toggleNames()">🏷️ ${isEn ? 'Names: ON' : '顯示其他玩家名：開'}</button>
          </div>
        </div>
        <div id="povOnlineBar" style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-bottom:8px;font-size:12px;color:var(--muted);"></div>
        <div style="position:relative;width:100%;background:#090d16;border:1px solid var(--border);border-radius:10px;overflow:hidden;">
          <canvas id="povCanvas" width="760" height="440" style="width:100%;height:auto;display:block;image-rendering:pixelated;"></canvas>
          <div id="povOfflineCta" style="display:none;position:absolute;left:50%;bottom:26%;transform:translateX(-50%);z-index:5;text-align:center;">
            <button class="btn btn-primary" onclick="POV_VIEW.cmd('!camp')" style="font-size:13px;padding:8px 16px;">⚡ ${isEn ? 'Spawn / Come Online (!camp)' : '立即上線到營地 (!camp)'}</button>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center;">
          <span style="font-size:12px;color:var(--muted);margin-right:4px;">🎮 ${isEn ? 'Quick Move:' : '快速移動：'}</span>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!camp')">🏕️ ${isEn ? 'Camp' : '營地'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!fight')">🌿 ${isEn ? 'Swamp' : '沼澤'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!mountain')">⛰️ ${isEn ? 'Mine' : '礦山'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!forest')">🌲 ${isEn ? 'Goblin' : '哥布林'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!grove')">🌳 ${isEn ? 'Grove' : '古樹林'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!lava')">🌋 ${isEn ? 'Volcano' : '火山'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!blood')">🩸 ${isEn ? 'Blood' : '鮮血'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!sea')">🌊 ${isEn ? 'Sea' : '深海'}</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!auto')">🤖 !auto</button>
          <button class="cmd-pill" onclick="POV_VIEW.cmd('!autorespawn')">🔄 !autorespawn</button>
        </div>
      </div>
    `;
    updateStatusBadge();
  }

  function drawFrame() {
    if (!active) return;
    rafId = requestAnimationFrame(drawFrame);

    const canvas = document.getElementById('povCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const isEn = cfg.lang === 'en';

    // Smooth 60fps lerp
    for (const h of interpHeroes.values()) {
      h.x += (h.tx - h.x) * 0.25;
      h.y += (h.ty - h.y) * 0.25;
    }
    for (const m of interpMobs.values()) {
      m.x += (m.tx - m.x) * 0.25;
      m.y += (m.ty - m.y) * 0.25;
    }

    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, W, H);

    const sel = cfg.getSelectedHero();
    if (!sel) {
      drawCenterNotice(ctx, W, H, isEn ? 'Select your character in the search bar above to lock POV camera.' : '請先喺上方搜尋欄選擇你的角色，以鎖定個人視角鏡頭。');
      return;
    }

    const fresh = (Date.now() - lastFrameTs) < 5000;
    if (!fresh) {
      const cta0 = document.getElementById('povOfflineCta');
      if (cta0) cta0.style.display = 'none';
      updateStatusBadge();
      drawCenterNotice(ctx, W, H, isEn ? 'Waiting for live game broadcast...\n(Make sure the streamer game is running & refreshed)' : '等待主機即時畫面廣播中…\n（請確認直播遊戲已開啟並重新整理 OBS）');
      return;
    }
    updateStatusBadge();

    // Refresh online hero pills bar only when roster changes
    const bar = document.getElementById('povOnlineBar');
    const cta = document.getElementById('povOfflineCta');
    if (bar) {
      const liveList = [...interpHeroes.values()].sort((a, b) => (b.lvl || 0) - (a.lvl || 0));
      const sig = overrideKey + '|' + liveList.map(x => x.k).join(',');
      if (sig !== lastOnlineBarSig) {
        lastOnlineBarSig = sig;
        if (liveList.length) {
          const pills = liveList.slice(0, 18).map(x => {
            const on = overrideKey === x.k;
            const safeK = String(x.k).replace(/'/g, "\\'");
            return `<button class="cmd-pill" style="padding:2px 8px;font-size:11px;${on ? 'border-color:#fde047;color:#fde047;' : ''}" onclick="POV_VIEW.watchKey('${safeK}')">${x.n} (Lv.${x.lvl || 1})</button>`;
          }).join('');
          const backBtn = overrideKey ? `<button class="cmd-pill" style="padding:2px 8px;font-size:11px;border-color:#4ade80;color:#4ade80;" onclick="POV_VIEW.watchKey('')">🔄 ${isEn ? 'Back to My Hero' : '回到自己角色'}</button>` : '';
          bar.innerHTML = `<span style="color:#4ade80;font-weight:700;">🟢 ${isEn ? 'Online' : '線上即時'} (${liveList.length}):</span> ${backBtn}${pills}`;
        } else {
          bar.innerHTML = '';
        }
      }
    }

    // Find viewer's hero in live broadcast (or clicked override pill)
    let me = overrideKey ? interpHeroes.get(overrideKey) : null;
    if (!me && sel) {
      me = interpHeroes.get(sel.key) || null;
      if (!me) {
        const low = cleanName(sel.name || sel.key);
        for (const h of interpHeroes.values()) {
          if (cleanName(h.n) === low || (h.a && cleanName(h.a) === low) || cleanName(h.k) === low) { me = h; break; }
        }
      }
    }

    if (!me) {
      if (cta) cta.style.display = '';
      const onlineCnt = interpHeroes.size;
      const hint = onlineCnt > 0
        ? (isEn ? `\n(${onlineCnt} players online — click a name above to preview, or click below to spawn!)` : `\n（目前遊戲內有 ${onlineCnt} 位玩家在線 — 可點上方名字預覽，或點下方立即上線！）`)
        : '';
      drawCenterNotice(ctx, W, H, (isEn ? `${sel.name} is currently Offline.` : `「${sel.name}」目前離線中。`) + hint);
      return;
    }
    if (cta) cta.style.display = 'none';

    const plane = me.p || 'overworld';
    const mk = mapKeyForPlane(plane);
    const mapCfg = POV_MAPS[mk] || POV_MAPS.overworld;
    const mapImg = getImg(mapCfg.src);

    // Update top meta info
    const metaEl = document.getElementById('povMetaInfo');
    if (metaEl) {
      const zName = isEn ? mapCfg.en : mapCfg.zh;
      metaEl.textContent = `📍 ${zName} · Lv.${me.lvl || 1} · HP ${me.hp}/${me.mhp} · (${Math.round(me.x)}, ${Math.round(me.y)})`;
    }

    // Camera zoom & center
    let sc = zoom;
    let cx = me.x, cy = me.y;
    if (sc === 0 || (mapCfg.fullFit && sc === 0)) {
      sc = Math.min(W / mapCfg.w, H / mapCfg.h);
      cx = mapCfg.x + mapCfg.w * 0.5;
      cy = mapCfg.y + mapCfg.h * 0.5;
    } else {
      if (!camReady || lastPlane !== plane) {
        camX = me.x; camY = me.y; camReady = true; lastPlane = plane;
      } else {
        camX += (me.x - camX) * 0.18;
        camY += (me.y - camY) * 0.18;
      }
      // Clamp camera inside map bounds when map is larger than viewport
      const halfW = (W / sc) * 0.5;
      const halfH = (H / sc) * 0.5;
      if (mapCfg.w > W / sc) {
        cx = Math.max(mapCfg.x + halfW, Math.min(mapCfg.x + mapCfg.w - halfW, camX));
      } else {
        cx = mapCfg.x + mapCfg.w * 0.5;
      }
      if (mapCfg.h > H / sc) {
        cy = Math.max(mapCfg.y + halfH, Math.min(mapCfg.y + mapCfg.h - halfH, camY));
      } else {
        cy = mapCfg.y + mapCfg.h * 0.5;
      }
    }

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(sc, sc);
    ctx.translate(-cx, -cy);

    // 1) Map background (viewport-cropped 9-arg drawImage to prevent >8192px GPU stalls on 3955px world map!)
    if (mapImg && mapImg.naturalWidth > 0) {
      const halfW = (W * 0.5) / sc + 24, halfH = (H * 0.5) / sc + 24;
      const vx0 = Math.max(mapCfg.x, cx - halfW), vy0 = Math.max(mapCfg.y, cy - halfH);
      const vx1 = Math.min(mapCfg.x + mapCfg.w, cx + halfW), vy1 = Math.min(mapCfg.y + mapCfg.h, cy + halfH);
      if (vx1 > vx0 && vy1 > vy0) {
        const sx = ((vx0 - mapCfg.x) / mapCfg.w) * mapImg.naturalWidth;
        const sy = ((vy0 - mapCfg.y) / mapCfg.h) * mapImg.naturalHeight;
        const sw = ((vx1 - vx0) / mapCfg.w) * mapImg.naturalWidth;
        const sh = ((vy1 - vy0) / mapCfg.h) * mapImg.naturalHeight;
        ctx.drawImage(mapImg, sx, sy, sw, sh, vx0, vy0, vx1 - vx0, vy1 - vy0);
      }
    } else {
      ctx.fillStyle = '#111827';
      ctx.fillRect(mapCfg.x, mapCfg.y, mapCfg.w, mapCfg.h);
    }

    // 1b) World Boss Location Markers on big maps
    const wbList = WORLD_BOSS_MARKERS[mk] || [];
    const wbPulse = 0.55 + 0.35 * Math.sin(Date.now() * 0.004);
    for (const wb of wbList) {
      ctx.save();
      ctx.strokeStyle = wb.col;
      ctx.globalAlpha = wbPulse * 0.85;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(wb.x, wb.y + 2, 24, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.95;
      ctx.font = 'bold 7px sans-serif';
      ctx.textAlign = 'center';
      const lbl = isEn ? wb.en : wb.zh;
      ctx.fillStyle = 'rgba(0,0,0,0.85)';
      ctx.fillText(lbl, wb.x + 0.6, wb.y + 18.6);
      ctx.fillStyle = wb.col;
      ctx.fillText(lbl, wb.x, wb.y + 18);
      ctx.restore();
    }

    // 2) Enemies on the same plane (sorted by Y)
    const planeMobs = [];
    for (const m of interpMobs.values()) {
      if (m.p === plane) planeMobs.push(m);
    }
    planeMobs.sort((a, b) => a.y - b.y);

    for (const m of planeMobs) {
      const sz = Math.max(12, Math.min(120, m.s || (m.b ? 38 : 16)));
      const gobCell = GOBLIN_SHEET_CELLS[m.t];
      const gobSheet = (gobCell != null) ? getImg('assets/enemies/goblin.png') : null;
      const sprKey = MOB_SPRITES[m.t] || (String(m.t || '').startsWith('pillar') ? MOB_SPRITES.pillar : '');
      const spr = gobSheet ? null : getImg(sprKey);
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath();
      ctx.ellipse(m.x, m.y + 2, sz * 0.42, sz * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();

      if (gobSheet) {
        const dh = sz * 1.2;
        ctx.drawImage(gobSheet, gobCell * 24, 0, 24, 24, m.x - dh * 0.5, m.y - dh + 3, dh, dh);
      } else if (spr) {
        const aspect = spr.naturalWidth / Math.max(1, spr.naturalHeight);
        const dh = sz * 1.15;
        const dw = dh * aspect;
        ctx.drawImage(spr, m.x - dw * 0.5, m.y - dh + 3, dw, dh);
      } else {
        ctx.fillStyle = m.b ? '#ef4444' : '#f97316';
        ctx.beginPath();
        ctx.arc(m.x, m.y - sz * 0.35, sz * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Enemy HP bar
      const pct = Math.max(0, Math.min(1, (m.hp || 0) / Math.max(1, m.mhp || 1)));
      const bw = m.b ? Math.max(30, sz * 0.7) : 16;
      const bh = m.b ? 3.5 : 2.2;
      const bx = m.x - bw * 0.5;
      const by = m.y - sz * 1.18 - 4;
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillRect(bx - 0.5, by - 0.5, bw + 1, bh + 1);
      ctx.fillStyle = m.b ? '#f59e0b' : '#ef4444';
      ctx.fillRect(bx, by, bw * pct, bh);

      if (m.b && m.n) {
        ctx.font = 'bold 6px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#000';
        ctx.fillText('👑 ' + m.n, m.x + 0.6, by - 2.4);
        ctx.fillStyle = '#fde047';
        ctx.fillText('👑 ' + m.n, m.x, by - 3);
      }
    }

    // 3) Heroes on the same plane (sorted by Y, own hero drawn last on top)
    const planeHeroes = [];
    for (const h of interpHeroes.values()) {
      if (h.p === plane) planeHeroes.push(h);
    }
    planeHeroes.sort((a, b) => (a.k === me.k ? 1 : b.k === me.k ? -1 : a.y - b.y));

    const pulse = 0.55 + 0.45 * Math.sin(Date.now() * 0.007);
    for (const h of planeHeroes) {
      const isMe = (h.k === me.k);
      // Highlight ring for own hero
      if (isMe) {
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.5 + 0.45 * pulse})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(h.x, h.y + 1, 10 + pulse * 1.5, 4.5 + pulse * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.ellipse(h.x, h.y + 1.5, 5.5, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pixel chibi hero + live equipped armor/helmet/weapons!
      ctx.save();
      if (h.d) ctx.globalAlpha = 0.45;
      const g = Array.isArray(h.g) ? h.g : [];
      const [gWpn, gOff, gHead, gBody, gLegs] = g;
      const facing = (h.f || 1) < 0 ? -1 : 1;

      // Off-hand weapon / shield (drawn behind/side)
      const offImg = getImg(getGearIcon(gOff));
      if (offImg) {
        ctx.save();
        ctx.translate(h.x - facing * 6.5, h.y - 5.5);
        if (facing < 0) ctx.scale(-1, 1);
        ctx.drawImage(offImg, -5, -5, 10, 10);
        ctx.restore();
      }

      // Legs / Body
      const legsImg = getImg(getGearIcon(gLegs));
      if (legsImg) {
        ctx.drawImage(legsImg, h.x - 4, h.y - 4.5, 8, 5.5);
      }
      const bodyImg = getImg(getGearIcon(gBody));
      if (bodyImg) {
        ctx.drawImage(bodyImg, h.x - 5, h.y - 10, 10, 9);
      } else {
        ctx.fillStyle = h.c || (isMe ? '#f5c26b' : '#38bdf8');
        ctx.fillRect(h.x - 3.5, h.y - 8, 7, 7);
        ctx.strokeStyle = isMe ? '#fef08a' : '#0f172a';
        ctx.lineWidth = 0.9;
        ctx.strokeRect(h.x - 3.5, h.y - 8, 7, 7);
      }

      // Head + equipped Helmet overlay
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(h.x - 3, h.y - 13, 6, 5);
      ctx.strokeStyle = isMe ? '#fef08a' : '#0f172a';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(h.x - 3, h.y - 13, 6, 5);
      const headImg = getImg(getGearIcon(gHead));
      if (headImg) {
        ctx.drawImage(headImg, h.x - 4.5, h.y - 16.5, 9, 8.5);
      }

      // Main-hand weapon (drawn in front hand, oriented by facing)
      const wpnImg = getImg(getGearIcon(gWpn));
      if (wpnImg) {
        ctx.save();
        ctx.translate(h.x + facing * 6.5, h.y - 6);
        if (facing < 0) ctx.scale(-1, 1);
        ctx.drawImage(wpnImg, -5.5, -6.5, 11, 11);
        ctx.restore();
      }
      ctx.restore();

      // HP bar
      const pct = Math.max(0, Math.min(1, (h.hp || 0) / Math.max(1, h.mhp || 1)));
      const bw = isMe ? 20 : 14;
      const by = h.y - 17;
      ctx.fillStyle = 'rgba(0,0,0,0.78)';
      ctx.fillRect(h.x - bw * 0.5 - 0.5, by - 0.5, bw + 1, 3);
      ctx.fillStyle = h.d ? '#94a3b8' : (isMe ? '#4ade80' : '#38bdf8');
      ctx.fillRect(h.x - bw * 0.5, by, bw * pct, 2);

      // Nameplate
      if (isMe || showOtherNames) {
        ctx.font = isMe ? 'bold 6.5px sans-serif' : '5.5px sans-serif';
        ctx.textAlign = 'center';
        const label = isMe ? ('▼ ' + h.n) : h.n;
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillText(label, h.x + 0.5, by - 2.2);
        ctx.fillStyle = isMe ? '#fde047' : '#e2e8f0';
        ctx.fillText(label, h.x, by - 2.8);
      }
    }

    ctx.restore();

    // Corner mini HUD overlay (player HP bar + live 6-slot equipped gear strip)
    const hpPct = Math.max(0, Math.min(1, (me.hp || 0) / Math.max(1, me.mhp || 1)));
    const myGear = Array.isArray(me.g) ? me.g : [
      (sel && sel.gear && sel.gear.weapon) || (sel && sel.weapon) || '',
      (sel && sel.gear && sel.gear.offhand) || '',
      (sel && sel.gear && sel.gear.head) || '',
      (sel && sel.gear && sel.gear.body) || '',
      (sel && sel.gear && sel.gear.legs) || '',
      (sel && sel.gear && sel.gear.accessory) || '',
    ];
    ctx.fillStyle = 'rgba(11, 16, 32, 0.82)';
    ctx.fillRect(10, 10, 214, 78);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, 214, 78);
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fde047';
    ctx.fillText(`${me.n}  Lv.${me.lvl || 1}`, 18, 26);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(18, 32, 198, 11);
    ctx.fillStyle = me.d ? '#ef4444' : '#22c55e';
    ctx.fillRect(18, 32, 198 * hpPct, 11);
    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(me.d ? (isEn ? 'DOWN' : '倒地') : `HP ${me.hp} / ${me.mhp}`, 117, 41);

    // 6-slot equipped gear strip (Main | Off | Head | Body | Legs | Acc)
    const slotLabels = isEn ? ['W1', 'W2', 'HD', 'BD', 'LG', 'AC'] : ['主', '副', '頭', '身', '腿', '飾'];
    ctx.imageSmoothingEnabled = false;
    for (let i = 0; i < 6; i++) {
      const sx = 18 + i * 33;
      const sy = 49;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.fillRect(sx, sy, 29, 29);
      ctx.strokeStyle = myGear[i] ? 'rgba(250, 204, 21, 0.55)' : 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx, sy, 29, 29);
      const gi = getImg(getGearIcon(myGear[i]));
      if (gi) {
        ctx.drawImage(gi, sx + 2, sy + 2, 25, 25);
      } else {
        ctx.font = 'bold 9px sans-serif';
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'center';
        ctx.fillText(slotLabels[i], sx + 14.5, sy + 18);
      }
    }
  }

  function drawCenterNotice(ctx, W, H, text) {
    ctx.fillStyle = '#0d1324';
    ctx.fillRect(0, 0, W, H);
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#cbd5e1';
    const lines = String(text).split('\n');
    const y0 = H * 0.5 - (lines.length - 1) * 12;
    lines.forEach((ln, i) => ctx.fillText(ln, W * 0.5, y0 + i * 24));
  }

  return {
    init(options) {
      cfg = Object.assign(cfg, options || {});
    },
    onTabActive(isActive) {
      active = !!isActive;
      if (active) {
        connectWs();
        if (!rafId) rafId = requestAnimationFrame(drawFrame);
      } else {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        disconnectWs();
      }
    },
    onChannelChanged() {
      camReady = false;
      interpHeroes.clear();
      interpMobs.clear();
      if (active) connectWs();
    },
    renderContainer,
    setZoom,
    toggleNames,
    watchKey(k) { overrideKey = k || ''; camReady = false; lastOnlineBarSig = ''; },
    cmd(c) { cfg.sendCmd(c); },
  };
})();
