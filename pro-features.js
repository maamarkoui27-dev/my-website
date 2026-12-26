// ECLIPSE EC — Pro Features: Ctrl+K Command Palette, Live Kick Status & Power Shortcuts
(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const guildId = cfg.guildId || "1348700932367454249";
  const ch = cfg.guildChannels || {};
  const p = cfg.personalSocials || {};
  const kickUrl = p.kick?.url || "https://kick.com/steexff";
  const ttUrl = p.tiktok?.url || "https://www.tiktok.com/@steexb1?_r=1&_t=ZS-9CNHwlargii";
  const igUrl = p.instagram?.url || "https://www.instagram.com/stee_x?fqnt=N3BnNG56ZW54aWNn";
  const dcUrl = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";

  const isEn = () => document.documentElement.lang === "en";
  const toast = (m) => window.__eclipseToast ? window.__eclipseToast(m) : null;

  async function copyText(t) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(t);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return true;
  }

  // ---- 0. Shared Zero-429 Live Voice Provider (local live-state.json + optional GitHub Gist Cloud + Discord widget+invite fallback) ----
  const WD_CACHE_KEY = "eclipse_widget_cache_v2";
  const WD_BACKOFF_KEY = "eclipse_widget_backoff_until";
  const GIST_CACHE_KEY = "eclipse_gist_live_v1";
  const INV_CACHE_KEY = "eclipse_invite_cache_v1";
  let _inflightVoice = null;

  function _readJsonLS(k) {
    try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (_) { return null; }
  }
  function _writeJsonLS(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  async function _fetchTimeout(url, opts = {}, ms = 5000) {
    const ctrl = new AbortController();
    const tm = setTimeout(() => ctrl.abort(), ms);
    try {
      return await fetch(url, { ...opts, signal: ctrl.signal });
    } finally {
      clearTimeout(tm);
    }
  }

  function _applyCloudGuildMeta(meta) {
    if (!meta || typeof meta !== "object") return;
    const prev = window.ECLIPSE_GUILD_DATA || {};
    window.ECLIPSE_GUILD_DATA = {
      ...prev,
      ...meta,
      voiceSnapshot: prev.voiceSnapshot,
    };
    window.dispatchEvent(new CustomEvent("eclipse:guildmeta", { detail: window.ECLIPSE_GUILD_DATA }));
  }

  window.__eclipseGetLiveVoice = async function (forceWidget = false) {
    if (_inflightVoice) return _inflightVoice;
    _inflightVoice = (async () => {
      const fallback = window.ECLIPSE_GUILD_DATA?.voiceSnapshot || null;
      const isLocalOrigin = location.hostname === "127.0.0.1" || location.hostname === "localhost";
      let botSnap = null;

      // 1. Try same-origin live-state.json (written within ~150ms on event & every 2s by cogs/web_sync.py)
      if (location.protocol.startsWith("http")) {
        try {
          const t0 = performance.now();
          const r = await _fetchTimeout(`./live-state.json?t=${Date.now()}`, { cache: "no-store" }, 3000);
          if (r.ok) {
            const j = await r.json();
            if (j && Array.isArray(j.channels)) {
              j._fetchMs = Math.max(1, Math.round(performance.now() - t0));
              botSnap = j;
            }
          }
        } catch (_) {}
      }

      const effectiveBot = (botSnap && (!fallback || (botSnap.generatedAt || 0) >= (fallback.generatedAt || 0))) ? botSnap : fallback;
      const botAgeMs = effectiveBot?.generatedAt ? (Date.now() - effectiveBot.generatedAt) : Infinity;
      const gistId = String(cfg.cloudGistId || "").trim();

      // Use local bot snapshot directly when running locally & fresh (< 3 min), or when fresh without Cloud Gist configured
      if (effectiveBot && botAgeMs < 180000 && (isLocalOrigin || !gistId)) {
        return { ...effectiveBot, _fetchMs: botSnap?._fetchMs ?? 1, _mode: "bot-live" };
      }

      // 2. Optional Free Real-Time Cloud Sync via GitHub Gist API (ETag 304 = 0 rate limit cost, syncs Invisible VC + Bots live on Netlify!)
      if (gistId) {
        const gCached = _readJsonLS(GIST_CACHE_KEY);
        const gistWait = forceWidget ? 2500 : 8000;
        const gistBackoff = Number(gCached?.id === gistId ? (gCached?.backoffUntil || 0) : 0);
        const canPollGist = Date.now() > gistBackoff && (!gCached || gCached.id !== gistId || (Date.now() - (gCached.ts || 0)) > gistWait);
        let cloudSnap = gCached?.id === gistId ? gCached.data : null;
        if (gCached?.id === gistId && gCached.guildMeta) {
          _applyCloudGuildMeta(gCached.guildMeta);
        }

        if (canPollGist) {
          try {
            const t0 = performance.now();
            const hdrs = gCached?.id === gistId && gCached.etag ? { "If-None-Match": gCached.etag } : {};
            const r = await _fetchTimeout(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, { headers: hdrs, cache: "no-store" }, 4500);
            if (r.status === 304 && cloudSnap) {
              _writeJsonLS(GIST_CACHE_KEY, { ...gCached, ts: Date.now(), backoffUntil: 0 });
              cloudSnap._fetchMs = Math.max(1, Math.round(performance.now() - t0));
            } else if (r.status === 403 || r.status === 429) {
              const resetSec = Number(r.headers.get("X-RateLimit-Reset") || 0);
              const until = resetSec > 1e9 ? Math.min(Date.now() + 900000, resetSec * 1000) : (Date.now() + 180000);
              _writeJsonLS(GIST_CACHE_KEY, { ...(gCached || {}), id: gistId, ts: Date.now(), backoffUntil: until });
            } else if (r.ok) {
              const gj = await r.json();
              const nextEtag = r.headers.get("ETag") || gCached?.etag || "";
              const rawMeta = gj?.files?.["guild-meta.json"]?.content;
              let nextMeta = gCached?.guildMeta || null;
              if (rawMeta) {
                try {
                  nextMeta = JSON.parse(rawMeta);
                  _applyCloudGuildMeta(nextMeta);
                } catch (_) {}
              }
              const rawLive = gj?.files?.["live-state.json"]?.content;
              if (rawLive) {
                const parsed = JSON.parse(rawLive);
                if (parsed && Array.isArray(parsed.channels)) {
                  parsed._fetchMs = Math.max(1, Math.round(performance.now() - t0));
                  cloudSnap = parsed;
                }
              }
              if (cloudSnap) {
                _writeJsonLS(GIST_CACHE_KEY, { id: gistId, ts: Date.now(), etag: nextEtag, data: cloudSnap, guildMeta: nextMeta, backoffUntil: 0 });
              }
            }
          } catch (_) {}
        }

        const cloudAgeMs = cloudSnap?.generatedAt ? (Date.now() - cloudSnap.generatedAt) : Infinity;
        if (cloudSnap && cloudAgeMs < 300000) {
          return { ...cloudSnap, _mode: "cloud-gist-live" };
        }
      }

      if (effectiveBot && botAgeMs < 180000) {
        return { ...effectiveBot, _fetchMs: botSnap?._fetchMs ?? 1, _mode: "bot-live" };
      }

      // 3. Smart Hybrid Discord API Fallback on Netlify (widget.json + invites/?with_counts=true merged every 15s, keeping Bot roster intact)
      const invCode = String(cfg.inviteCode || "Xsfa9tuRNf").trim();
      const cached = _readJsonLS(WD_CACHE_KEY);
      const invCached = _readJsonLS(INV_CACHE_KEY);
      const backoffUntil = Number(localStorage.getItem(WD_BACKOFF_KEY) || 0);
      const canFetchDiscord = Date.now() > backoffUntil && (!cached || (Date.now() - cached.ts) > (forceWidget ? 5000 : 15000));
      const canFetchInvite = !invCached || (Date.now() - invCached.ts) > (forceWidget ? 5000 : 20000);

      let widget = cached?.data || null;
      let invData = invCached?.data || null;

      await Promise.all([
        (async () => {
          if (!canFetchDiscord) return;
          try {
            const r = await _fetchTimeout(`https://discord.com/api/guilds/${guildId}/widget.json`, {}, 5500);
            if (r.status === 429) {
              const raSec = Number(r.headers.get("Retry-After") || 600);
              const waitMs = Math.min(3600000, Math.max(60000, raSec * 1000));
              _writeJsonLS(WD_BACKOFF_KEY, Date.now() + waitMs);
            } else if (r.ok) {
              widget = await r.json();
              _writeJsonLS(WD_CACHE_KEY, { ts: Date.now(), data: widget });
            }
          } catch (_) {}
        })(),
        (async () => {
          if (!canFetchInvite || !invCode) return;
          try {
            const r = await _fetchTimeout(`https://discord.com/api/v10/invites/${encodeURIComponent(invCode)}?with_counts=true`, {}, 5000);
            if (r.ok) {
              const j = await r.json();
              if (j && (j.approximate_member_count || j.approximate_presence_count)) {
                invData = j;
                _writeJsonLS(INV_CACHE_KEY, { ts: Date.now(), data: j });
              }
            }
          } catch (_) {}
        })(),
      ]);

      const realPresence = Math.max(
        Number(widget?.presence_count || 0),
        Number(invData?.approximate_presence_count || 0),
      );
      const realMembersTotal = Number(invData?.approximate_member_count || 0)
        || effectiveBot?.members_total
        || window.ECLIPSE_GUILD_DATA?.membersTotal
        || 0;

      if (widget && Array.isArray(widget.channels)) {
        if (effectiveBot) {
          const chMap = new Map(widget.channels.map(c => [c.id, c]));
          const wInVc = new Set((widget.members || []).filter(m => m.channel_id).map(m => m.username));
          const extraMembers = (effectiveBot.members || []).filter(m => m.channel_id && !wInVc.has(m.username));
          const mergedMembers = botAgeMs < 300000 ? [...(widget.members || []), ...extraMembers] : (widget.members || []);
          const extraChs = (effectiveBot.channels || []).filter(c => !chMap.has(c.id) && mergedMembers.some(m => m.channel_id === c.id));
          const baseBots = (effectiveBot.bots && effectiveBot.bots.length)
            ? effectiveBot.bots
            : (botSnap?.bots && botSnap.bots.length)
              ? botSnap.bots
              : (effectiveBot.members || []).filter(m => m.is_bot);
          return {
            ...effectiveBot,
            ...widget,
            presence_count: realPresence || widget.presence_count || 0,
            members_total: realMembersTotal || effectiveBot.members_total,
            channels: [...widget.channels, ...extraChs],
            members: mergedMembers,
            voice_count: mergedMembers.filter(m => m.channel_id).length,
            bots: baseBots,
            bots_total_count: effectiveBot.bots_total_count || botSnap?.bots_total_count || baseBots.length,
            _mode: "hybrid-live",
          };
        }
        return {
          ...widget,
          presence_count: realPresence || widget.presence_count || 0,
          members_total: realMembersTotal || undefined,
          _mode: "discord-widget",
        };
      }

      // 3. Clean graceful fallback to bot snapshot (never leave radar blank/error!)
      if (effectiveBot) {
        return { ...effectiveBot, _mode: "snapshot" };
      }
      return { presence_count: cfg.fallbackOnline || 32, channels: [], members: [], _mode: "offline-fallback" };
    })();
    try {
      return await _inflightVoice;
    } finally {
      _inflightVoice = null;
    }
  };

  // ---- 1. Real-Time Kick Live Status (60s sessionStorage cache) ----
  const KICK_CACHE_KEY = "eclipse_kick_live_v1";
  async function fetchKickLive() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(KICK_CACHE_KEY) || "null");
      if (cached && Date.now() - cached.ts < 60000) return cached.data;
    } catch (_) {}
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch("https://kick.com/api/v2/channels/steexff", { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return null;
      const json = await res.json();
      const ls = json.livestream;
      const data = ls && ls.is_live !== false ? {
        live: true,
        title: ls.session_title || "Live on Kick!",
        viewers: ls.viewer_count || 0,
        category: ls.categories?.[0]?.name || "",
      } : { live: false };
      try { sessionStorage.setItem(KICK_CACHE_KEY, JSON.stringify({ ts: Date.now(), data })); } catch (_) {}
      return data;
    } catch (_) {
      return null;
    }
  }

  function renderKickStatus(status) {
    if (!status) return;
    // Navbar compact pill
    const actions = document.querySelector(".nav-actions");
    if (actions && !document.getElementById("kickLiveNavPill")) {
      const pill = document.createElement("a");
      pill.id = "kickLiveNavPill";
      pill.href = status.live ? kickUrl : "live.html";
      if (status.live) { pill.target = "_blank"; pill.rel = "noopener noreferrer"; }
      pill.className = status.live ? "kick-live-pill is-online" : "kick-live-pill is-offline";
      pill.innerHTML = status.live
        ? `<span class="klp-dot"></span><span>LIVE${status.viewers ? ` • ${status.viewers}` : ""}</span>`
        : `<span class="klp-dot"></span><span>${isEn() ? "OFFLINE" : "أوفلاين"}</span>`;
      pill.title = status.live
        ? `${status.title} (${status.viewers} viewers)`
        : (isEn() ? "steexff is currently offline — open Live page" : "steexff غير متصل حالياً — افتح صفحة اللايفات");
      actions.insertBefore(pill, actions.firstChild);
    }

    // Home Kick Spotlight live indicator
    const homeSpot = document.getElementById("kickSpotlight");
    if (homeSpot && status.live) {
      const badge = homeSpot.querySelector(".live-badge-mini");
      if (badge) {
        badge.textContent = isEn()
          ? `🔴 LIVE NOW • ${status.viewers || 0} Viewers`
          : `🔴 فاتح لايف الآن • ${status.viewers || 0} مشاهد`;
        badge.classList.add("is-streaming");
      }
      homeSpot.classList.add("is-streaming");
    }

    // Live page rich status banner
    const liveCard = document.querySelector(".live-spotlight-card");
    if (liveCard && !document.getElementById("kickDynamicStatus") && location.pathname.includes("live")) {
      const box = document.createElement("div");
      box.id = "kickDynamicStatus";
      box.className = status.live ? "kick-dyn-banner is-online" : "kick-dyn-banner is-offline";
      box.innerHTML = status.live
        ? `<div><strong>🔴 ${isEn() ? "steexff IS LIVE NOW!" : "steexff فاتح لايف الآن!"}</strong><div class="kdb-sub">${status.title}${status.category ? ` • ${status.category}` : ""}</div></div><div class="kdb-meta"><span>👁️ ${status.viewers}</span><a href="${kickUrl}" target="_blank" rel="noopener noreferrer" class="btn-kick-primary btn-sm-pill">${isEn() ? "Watch Now ↗" : "شاهد الآن ↗"}</a></div>`
        : `<div><strong>⚫ ${isEn() ? "steexff is currently offline on Kick" : "البث غير مفتوح حالياً على Kick"}</strong><div class="kdb-sub">${isEn() ? "Auto alerts fire in Discord the moment a stream starts." : "يُرسل إشعار تلقائي في ديسكورد فور بدء أي بث مباشر."}</div></div>`;
      liveCard.prepend(box);
    }
  }

  // ---- 2. Global Command Palette (Ctrl+K / ⌘K) ----
  const GAMES_QUICK = [
    ["Downhill Domination", "داون هيل", "downhill", "🚵"], ["Gaming VPN (Roblox)", "VPN للألعاب وروبلوكس", "gaming_vpn", "🛡️"], ["Chained Together", "تشيند توغيذر", "chained_together", "⛓️"],
    ["BeamNG.drive", "بيم إن جي", "beamng_drive", "🚙"], ["Euro Truck Simulator 2", "محاكي الشاحنات 2", "euro_truck_sim_2", "🚛"],
    ["Brawlhalla", "براولهالا", "brawlhalla", "🥊"], ["Deep Rock Galactic", "ديب روك", "deep_rock_galactic", "⛏️"],
    ["Unturned", "أنتيرند", "unturned", "🧟"], ["Garry's Mod", "غاريز مود", "garrys_mod", "🔧"],
    ["Free Fire", "فري فاير", "free_fire", "🔥"], ["Blood Strike", "بلود سترايك", "blood_strike", "🩸"],
    ["PUBG Mobile", "ببجي", "pubg_mobile", "🪂"], ["COD Mobile", "كول أوف ديوتي", "cod_mobile", "🎖️"],
    ["Brawl Stars", "براول ستارز", "brawl_stars", "⭐"], ["Stumble Guys", "ستمبل غايز", "stumble_guys", "👑"],
    ["eFootball", "بيس", "efootball", "🏟️"], ["Mobile Legends", "موبايل ليجندز", "mobile_legends", "⚡"],
    ["Arena Breakout", "أرينا بريك أوت", "arena_breakout", "🪖"], ["Car Parking", "كار باركينغ", "car_parking", "🚘"],
    ["Valorant", "فالورانت", "valorant", "🎯"], ["Minecraft", "ماينكرافت", "minecraft", "⛏️"],
    ["GTA V", "قراند 5", "gta_v", "🌴"], ["Fortnite", "فورتنايت", "fortnite", "🏗️"],
    ["Roblox", "روبلوكس", "roblox", "🧱"], ["CS2", "كاونتر سترايك", "cs2", "💣"],
    ["Rocket League", "روكيت ليغ", "rocket_league", "🚀"], ["Apex Legends", "أبيكس", "apex_legends", "🦅"],
    ["League of Legends", "ليغ أوف ليجندز", "league_of_legends", "🧙"], ["Dota 2", "دوتا", "dota2", "🛡️"],
    ["Overwatch 2", "أوفرواتش", "overwatch2", "🦾"], ["Phasmophobia", "فازمو فوبيا", "phasmophobia", "👻"],
    ["R.E.P.O.", "ريبو", "repo", "🤖"], ["Elden Ring", "إلدن رينغ", "elden_ring", "💍"],
    ["Left 4 Dead 2", "ليفت فور ديد", "l4d2", "🧟"], ["Forza Horizon", "فورزا", "forza_horizon", "🏎️"],
    ["EA FC / FIFA", "فيفا", "fifa", "⚽"], ["Among Us", "أمونغ أس", "among_us", "🔪"],
    ["Delta Force", "دلتا فورس", "delta_force", "🪖"], ["Wuthering Waves", "وذرينغ ويفز", "wuthering_waves", "🌊"],
    ["Goose Goose Duck", "غوس غوس داك", "goose_goose_duck", "🦆"], ["CarX Street", "كار إكس ستريت", "carx_street", "🚘"],
    ["PUBG: BATTLEGROUNDS", "ببجي ستيم", "pubg_pc", "🪖"], ["THE FINALS", "ذا فاينلز", "the_finals", "💥"],
    ["Schedule I", "سكيجول 1", "schedule_i", "💼"], ["Liar's Bar", "حانة الكذابين", "liars_bar", "🎲"],
    ["LOCKDOWN Protocol", "لوكداون بروتوكول", "lockdown_protocol", "🚨"], ["Content Warning", "كونتنت وورنينغ", "content_warning", "📹"],
    ["DEVOUR", "ديفور", "devour", "🕯️"], ["Escape the Backrooms", "الباكرومز", "escape_the_backrooms", "🚪"],
    ["Buckshot Roulette", "باكشوت روليت", "buckshot_roulette", "🔫"], ["Pummel Party", "بامل بارتي", "pummel_party", "🏆"],
    ["Human Fall Flat", "هيومان فول فلات", "human_fall_flat", "🤸"], ["GTA: San Andreas", "قراند سان أندرياس", "gta_sa", "🌴"],
    ["Subnautica", "سابنوتيكا", "subnautica", "🌊"], ["Dead Cells", "ديد سيلز", "dead_cells", "⚔️"],
    ["The Forest", "ذا فورست", "the_forest", "🌲"], ["Sons Of The Forest", "أبناء الغابة", "sons_of_the_forest", "🪓"],
    ["Raft", "رافت", "raft", "🛟"], ["Ranch Simulator", "محاكي المزرعة", "ranch_simulator", "🚜"],
    ["Supermarket Simulator", "محاكي السوبرماركت", "supermarket_sim", "🛒"], ["Project Zomboid", "بروجكت زومبويد", "project_zomboid", "🧠"],
    ["It Takes Two", "إت تيكس تو", "it_takes_two", "💞"], ["A Way Out", "أ واي أوت", "a_way_out", "🚔"],
    ["Assetto Corsa", "أسيتو كورسا", "assetto_corsa", "🏁"], ["Need for Speed Heat", "نيد فور سبيد هيت", "nfs_heat", "🔥"],
    ["Portal 2", "بورتال 2", "portal_2", "🌀"], ["Dying Light", "داينغ لايت", "dying_light", "🔦"],
    ["PAYDAY 2", "باي داي 2", "payday_2", "🎭"], ["ARK: Survival Evolved", "آرك سرفايفل", "ark_survival", "🦖"],
    ["The Witcher 3", "ذا ويتشر 3", "witcher_3", "🐺"], ["God of War", "غود أوف وور", "god_of_war", "🪓"],
    ["Resident Evil 4", "ريزدنت إيفل 4", "re4_remake", "🧟"],
    ["PEAK", "بيك تسلق كواب", "peak", "⛰️"], ["Carry The Glass", "احمل الزجاج كواب", "carry_the_glass", "🪟"],
    ["Bread & Fred", "بريد وفريد حبل", "bread_and_fred", "🐧"], ["Only Climb", "أونلي كلايمب", "only_climb", "🧗"],
    ["Difficult Climbing", "التسلق الصعب", "difficult_climbing", "🪨"], ["Getting Over It", "تسلّق القدر", "getting_over_it", "🔨"],
    ["ALTF4", "تحدي الفارس والفخاخ", "altf4", "🛡️"], ["Heave Ho", "تشابك الأيدي", "heave_ho", "🙌"],
    ["Gang Beasts", "جانج بيستس", "gang_beasts", "🥊"], ["Party Animals", "بارتي أنيمالز", "party_animals", "🐶"],
    ["PICO PARK", "بيكو بارك", "pico_park", "🐈"], ["Super Bunny Man", "سوبر باني مان", "super_bunny_man", "🐰"],
    ["Overcooked! 2", "أوفركوكد 2", "overcooked_2", "🍳"], ["Stick Fight", "ستيك فايت", "stick_fight", "🤺"],
    ["Asphalt Legends Unite", "أسفلت ليجندز سيارات", "asphalt_legends", "🏎️"], ["CarX Drift Racing 2", "كار إكس درفت 2", "carx_drift_2", "💨"],
    ["Car Parking Multiplayer 2", "كار باركينغ 2", "car_parking_2", "🚕"], ["FR Legends", "إف آر ليجندز درفت", "fr_legends", "🏁"],
    ["CarX Drift Racing Online", "كار إكس درفت أونلاين PC", "carx_drift_online", "🛞"], ["Assetto Corsa Competizione", "أسيتو كورسا GT3", "assetto_corsa_comp", "🏎️"],
    ["Need for Speed Unbound", "نيد فور سبيد أنباوند", "nfs_unbound", "⚡"], ["Need for Speed Payback", "نيد فور سبيد بايباك", "nfs_payback", "🏜️"],
    ["The Crew Motorfest", "ذا كرو موتورفيست", "the_crew_motorfest", "🌴"], ["Forza Motorsport", "فورزا موتورسبورت", "forza_motorsport", "🏆"],
    ["DiRT Rally 2.0", "ديرت رالي", "dirt_rally_2", "🌪️"], ["EA SPORTS F1 24", "فورمولا 1 24", "f1_24", "🏎️"],
    ["Wreckfest", "تحطيم السيارات", "wreckfest", "💥"], ["My Summer Car", "ماي سامر كار", "my_summer_car", "🔧"],
    ["SnowRunner", "سنو رانر شاحنات", "snowrunner", "🏔️"], ["American Truck Simulator", "محاكي الشاحنات الأمريكي", "american_truck_sim", "🛣️"],
    ["PICO PARK 2", "بيكو بارك 2 كواب", "pico_park_2", "🐈"], ["Unravel Two", "أنرافل 2 الخيط المترابط", "unravel_two", "🧶"],
    ["Biped", "بايبيد ثنائي", "biped", "🤖"], ["ALTF4 2", "ألت إف 4 2", "altf42", "⚔️"],
    ["Chained Parkour Together", "باركور السلاسل الجماعي", "chained_parkour", "⛓️"], ["Split Fiction", "سبليت فيكشن كواب", "split_fiction", "✨"],
    ["PlateUp!", "بليت أب مطبخ", "plateup", "🍽️"], ["Moving Out 2", "موفينغ أوت 2", "moving_out_2", "📦"],
    ["Overcooked! All You Can Eat", "أوفركوكد الكاملة", "overcooked_ayce", "👨‍🍳"], ["We Were Here Forever", "كنا هنا للأبد", "we_were_here_forever", "🕯️"],
    ["Keep Talking & Nobody Explodes", "فك القنبلة كواب", "keep_talking", "💣"], ["Mount Your Friends", "تسلق أصدقائك", "mount_your_friends", "🧗"],
    ["Pogostuck", "بوغوستك التسلق", "pogostuck", "⛰️"], ["Octodad", "أوكتوداد فيزياء", "octodad", "🐙"],
    ["Lovers in a Dangerous Spacetime", "سفينة الفضاء كواب", "lovers_spacetime", "🛸"], ["Tools Up!", "تولز أب ترميم", "tools_up", "🔨"],
    ["EA SPORTS WRC", "بطولة الرالي WRC", "ea_sports_wrc", "🏁"], ["MudRunner", "ماد رانر طين", "mudrunner", "🚛"],
    ["Pacific Drive", "باسيفيك درايف سيارة", "pacific_drive", "🚙"], ["Burnout Paradise Remastered", "بيرن أوت بارادايس", "burnout_paradise", "🔥"],
    ["Need for Speed Most Wanted", "نيد فور سبيد موست وانتد", "nfs_most_wanted", "🚓"], ["Need for Speed Hot Pursuit", "نيد فور سبيد هوت بيرسوت", "nfs_hot_pursuit", "🚨"],
    ["Need for Speed Rivals", "نيد فور سبيد رايفلز", "nfs_rivals", "🏎️"], ["GRID Legends", "غريد ليجندز", "grid_legends", "🏆"],
    ["The Crew 2", "ذا كرو 2", "the_crew_2", "🗺️"], ["art of rally", "فن الرالي", "art_of_rally", "🎨"],
    ["Automobilista 2", "أوتوموبيليستا 2", "automobilista_2", "⚙️"], ["JDM: Japanese Drift Master", "درفت اليابان JDM", "jdm_drift", "💨"],
    ["Inertial Drift", "إنيرشال درفت", "inertial_drift", "🌅"], ["MotoGP 24", "موتو جي بي 24", "motogp_24", "🏍️"],
    ["HELLDIVERS 2", "هيل دايفرز 2", "helldivers_2", "🪖"], ["Black Myth: Wukong", "بلاك ميث ووكونغ", "black_myth_wukong", "🐒"],
    ["Space Marine 2", "سبيس مارين 2", "space_marine_2", "🛡️"], ["Satisfactory", "ساتيسفاكتوري", "satisfactory", "🏭"],
    ["No Man's Sky", "نو مانز سكاي", "no_mans_sky", "🚀"], ["Grounded", "غراوندد", "grounded", "🐜"],
    ["Valheim", "فالهايم", "valheim", "🪓"], ["DayZ", "داي زي", "dayz", "🧭"],
    ["V Rising", "في رايزنغ", "v_rising", "🦇"], ["Cuphead", "كاب هيد", "cuphead", "☕"],
    ["Risk of Rain 2", "ريسك أوف رين 2", "risk_of_rain_2", "⛈️"], ["Once Human", "وانس هيومان مجانية", "once_human", "🧬"],
    ["The First Descendant", "ذا فيرست ديسندنت", "the_first_descendant", "⚡"], ["Halo Infinite", "هيلو إنفينيت مجانية", "halo_infinite", "🟢"],
  ];

  const WEB_TOOLS_QUICK = [
    ["Hatch Triage (tria.ge)", "فحص الملفات والروابط بالذكاء والـ Sandbox", "https://tria.ge/", "🧪"],
    ["VirusTotal", "فحص الملفات والروابط عبر 70+ مضاد فيروسات", "https://www.virustotal.com/", "🔍"],
    ["Have I Been Pwned", "فحص هل تسرّب إيميلك في أي اختراق", "https://haveibeenpwned.com/", "🔐"],
    ["Portmap.io", "فتح البورتات للسيرفرات عبر VPN مجاناً", "https://portmap.io/register", "🔌"],
    ["Cloudflare WARP (1.1.1.1)", "تأمين الاتصال وتسريع DNS وتثبيت البينغ", "https://one.one.one.one/", "⚡"],
    ["Speedtest by Ookla", "قياس سرعة التحميل والرفع والبينغ", "https://www.speedtest.net/", "📶"],
    ["Google Antigravity IDE", "بيئة التطوير بالوكلاء الأذكياء من Google", "https://antigravity.google/product/antigravity-ide/", "🚀"],
    ["Qoder Docs", "توثيق منصة Qoder البرمجية الذكية", "https://qoder.mintlify.app/", "📘"],
    ["HackerAI", "مساعد ذكاء اصطناعي للأمن السيبراني وPentesting", "https://hackerai.co/", "🕵️"],
    ["ChatGPT", "مساعد AI شامل للبرمجة والكتابة والترجمة", "https://chatgpt.com/", "💬"],
    ["Claude AI", "نموذج AI متقدم لكتابة الأكواد والتحليل", "https://claude.ai/", "🧠"],
    ["Google Gemini", "ذكاء Google المتصل بالبحث والملفات", "https://gemini.google.com/", "✨"],
    ["roadmap.sh", "خرائط تعلّم البرمجة والسايبر والـ AI", "https://roadmap.sh/", "🗺️"],
    ["DroosOnline Touch Typing", "تعلّم الكتابة السريعة دون النظر للكيبورد", "https://droosonline.com/%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8%D8%A9-%D8%A7%D9%84%D8%B3%D8%B1%D9%8A%D8%B9%D8%A9-%D8%AF%D9%88%D9%86-%D8%A7%D9%84%D9%86%D8%B8%D8%B1-%D9%84%D9%84%D9%83%D9%8A%D8%A8%D9%88%D8%B1%D8%AF-%D9%88%D8%A3/", "⌨️"],
    ["Monkeytype", "اختبار وتطوير سرعة الكتابة بالـ WPM", "https://monkeytype.com/", "⚡"],
    ["TryHackMe", "مختبرات تطبيقية لتعلّم الأمن السيبراني", "https://tryhackme.com/", "🏴‍☠️"],
    ["freeCodeCamp", "كورسات برمجة وشهادات مجانية 100%", "https://www.freecodecamp.org/", "💻"],
    ["MDN Web Docs", "المرجع الرسمي لمطوري HTML/CSS/JS", "https://developer.mozilla.org/", "📖"],
    ["TikFinity Overlays", "مؤثرات وإضافات بثوث TikTok Live على OBS", "https://tikfinity.com/app/overlays", "🎥"],
    ["MyInstants DZ", "أصوات وميمز جزائرية فورية للبثوث والديسكورد", "https://www.myinstants.com/en/index/dz/", "🔊"],
    ["ElevenLabs", "توليد واستنساخ الأصوات بالذكاء الاصطناعي", "https://elevenlabs.io/app/sign-in", "🎙️"],
    ["OBS Studio", "برنامج البث المباشر والتسجيل الاحترافي المجاني", "https://obsproject.com/", "🎥"],
    ["Photopea", "بديل Photoshop مجاني في المتصفح", "https://www.photopea.com/", "🎨"],
    ["Remove.bg", "إزالة خلفية أي صورة تلقائياً بالذكاء", "https://www.remove.bg/", "✂️"],
    ["Can You Run It", "فحص هل جهازك يشغّل أي لعبة PC قبل التحميل", "https://www.systemrequirementslab.com/cyri", "🖥️"],
    ["PCGamingWiki", "إصلاح مشاكل الكراش والفريمات في ألعاب الكمبيوتر", "https://www.pcgamingwiki.com/", "🔧"],
    ["GG.deals", "عروض Steam وEpic والألعاب المجانية الرسمية", "https://gg.deals/", "💸"],
    ["ProtonDB", "توافق الألعاب وإعدادات Linux / Steam Deck", "https://www.protondb.com/", "🐧"],
    ["Tracker Network (TRN)", "إحصائيات الرانك والـ K/D في الألعاب التنافسية", "https://tracker.gg/", "📊"],
    ["Ninite", "تثبيت برامج الويندوز بعد الفورمات دفعة واحدة", "https://ninite.com/", "🧩"],
    ["Gofile", "رفع ومشاركة الملفات الكبيرة مجاناً", "https://gofile.io/", "☁️"],
    ["noTube", "تحميل وتحويل فيديوهات MP3 و MP4", "https://notube.net/ar/youtube-app-486", "🎬"],
    ["FileCR", "مكتبة البرامج والتطبيقات الكاملة مجاناً", "https://filecr.com/home/", "💽"],
    ["Cobalt Tools", "تحميل الفيديوهات من TikTok/YT بدون إعلانات", "https://cobalt.tools/", "⚡"],
    ["uBlock Origin Lite", "إضافة Chrome لحظر الإعلانات والتتبع", "https://chromewebstore.google.com/detail/ddkjiahejlhfcafbddmgiahcphecmpfh?utm_source=item-share-cb", "🛑"],
    ["Volume Master", "إضافة Chrome لرفع صوت التبويب حتى 600%", "https://chromewebstore.google.com/detail/jghecgabfgfdldnmbfkhmffcabddioke?utm_source=item-share-cb", "📣"],
    ["Rufus", "حرق ISO Windows/Linux على فلاش USB", "https://rufus.ie/", "💾"],
    ["Ventoy", "تشغيل عدة ملفات ISO من فلاش USB واحد", "https://www.ventoy.net/", "🔌"],
    ["WinGet / UniGetUI", "تثبيت وتحديث برامج الويندوز دفعة واحدة", "https://github.com/marticliment/UniGetUI", "📦"],
    ["NVIDIA / AMD / Intel Drivers", "التعريفات الرسمية لكروت الشاشة", "https://www.nvidia.com/Download/index.aspx", "🟢"],
    ["CPU-Z & GPU-Z", "معلومات المعالج واللوحة وكرت الشاشة", "https://www.cpuid.com/softwares/cpu-z.html", "🧠"],
    ["HWiNFO64 & MSI Afterburner", "مراقبة حرارة القطع والـ FPS والمراوح", "https://www.hwinfo.com/", "🌡️"],
    ["CrystalDiskInfo & WizTree", "فحص صحة الـ SSD ومساحة الهارد في ثانيتين", "https://crystalmark.info/en/software/crystaldiskinfo/", "🩺"],
    ["Everything Search & 7-Zip", "بحث فوري في الملفات وضغط أرشيف", "https://www.voidtools.com/", "🔎"],
    ["ShareX & PowerToys", "تصوير الشاشة وأدوات مايكروسوفت الذكية", "https://getsharex.com/", "📸"],
    ["Windhawk & Lively Wallpaper", "تخصيص Windows والخلفيات المتحركة مجاناً", "https://windhawk.net/", "🦅"],
    ["DaVinci Resolve & Blender", "مونتاج وتصميم ثلاثي الأبعاد مجاني بالكامل", "https://www.blackmagicdesign.com/products/davinciresolve", "🎬"],
    ["Audacity & Equalizer APO", "تسجيل الصوت ومعادل السماعات والمايك", "https://www.audacityteam.org/", "🎧"],
    ["Malwarebytes & Wireshark", "فحص البرمجيات الضارة وتحليل الشبكة", "https://www.malwarebytes.com/", "🛡️"],
    ["Tailscale & RustDesk", "شبكة LAN خاصة والتحكم عن بُعد مفتوح المصدر", "https://tailscale.com/", "🕸️"],
    ["VS Code & Python & Git", "أهم بيئات ولغات البرمجة والبوتات", "https://code.visualstudio.com/", "💻"],
    ["VirtualBox & BlueStacks", "أنظمة Linux وهمية ومحاكي Android", "https://www.virtualbox.org/", "🐧"],
    ["LibreOffice & Obsidian", "بديل Office مجاني وتدوين الملاحظات", "https://www.libreoffice.org/", "📄"],
    ["Brave Browser & FDM", "متصفح مانع إعلانات ومسرّع تحميل مجاني", "https://brave.com/", "🦁"],
    ["AlternativeTo", "إيجاد بديل مجاني مفتوح لأي برنامج مدفوع", "https://alternativeto.net/", "🔀"],
    ["LocalSend & KDE Connect & scrcpy", "نقل ملفات محلي فوري وعرض شاشة الهاتف على PC", "https://localsend.org/", "📲"],
    ["Ollama & LM Studio & ComfyUI", "تشغيل نماذج الذكاء وتوليد الصور محلياً أوفلاين", "https://ollama.com/", "🦙"],
    ["Bitwarden & KeePassXC & 2FA Aegis", "حفظ كلمات المرور المشفرة ومصادقة 2FA", "https://bitwarden.com/", "🔐"],
    ["Godot & Unreal Engine & Unity & Poly Haven", "محركات تطوير الألعاب وخامات 3D المجانية CC0", "https://godotengine.org/", "👾"],
    ["Excalidraw & CyberChef & Regex101", "رسم المخططات وفك التشفير وفحص Regex في المتصفح", "https://excalidraw.com/", "⚡"],
    ["CS50 Harvard & Exercism & Learn Git", "دورات علوم الحاسوب وتمارين البرمجة التفاعلية", "https://cs50.harvard.edu/", "🎓"],
    ["Fan Control & RTINGS & DisplaySpecs", "ضبط سرعة المراوح وقياسات الشاشات الحقيقية", "https://github.com/Rem0o/FanControl.Releases", "💨"],
    ["uBlock Origin & Dark Reader & SponsorBlock", "حجب الإعلانات، الوضع الليلي، وتخطي الرعايات", "https://ublockorigin.com/", "🛡️"],
    ["Chris Titus WinUtil & Winaero", "تجهيز وإصلاح وتخصيص Windows الشامل", "https://christitus.com/windows-tool/", "🛠️"],
    ["Pi-hole & AdGuard Home & WireGuard", "حجب الإعلانات على الشبكة وVPN منزلي فائق السرعة", "https://pi-hole.net/", "🖥️"],
    ["DBeaver & Hoppscotch & PostgreSQL", "إدارة قواعد البيانات واختبار واجهات API المجاني", "https://dbeaver.io/", "🗄️"],
    ["Logseq & Zotero & Paperless-ngx", "ملاحظات المعرفة المحلية وإدارة المراجع والأرشفة", "https://logseq.com/", "📓"],
  ];

  function buildItems() {
    const items = [
      // Pages
      { ico: "🏠", g: "Pages", t: isEn() ? "Home Page" : "الصفحة الرئيسية", s: "index.html • Alt+1", href: "index.html" },
      { ico: "🕌", g: "Pages", t: isEn() ? "Holy Quran Magazine (29 Reciters)" : "مجلة القرآن الكريم (29 قارئاً و114 سورة)", s: "quran.html • Alt+7", href: "quran.html" },
      { ico: "⬇️", g: "Pages", t: isEn() ? "Game Downloads (174)" : "تحميل الألعاب (174 لعبة وأداة)", s: "downloads.html • Alt+2", href: "downloads.html" },
      { ico: "🎬", g: "Pages", t: isEn() ? "Anime, Manhwa & Watch Party" : "الأنمي والمانهوا والمشاهدة", s: "media.html • Alt+3", href: "media.html" },
      { ico: "🖥️", g: "Pages", t: isEn() ? "PC Builds, Setups & Pro Tips" : "التجميعات، السيت أب والنصائح", s: "setups.html • Alt+4", href: "setups.html" },
      { ico: "🌐", g: "Pages", t: isEn() ? "PC Master Directory & Websites (1075)" : "دليل مواقع وبرامج الـ PC (1075)", s: "tools.html • Alt+5", href: "tools.html" },
      { ico: "🔴", g: "Pages", t: isEn() ? "Live Streams & Socials" : "اللايفات والحسابات", s: "live.html • Alt+6", href: "live.html" },
      // Owner Personal Links FIRST
      { ico: "🟢", g: "Owner", t: "Kick — steexff (Live)", s: "kick.com/steexff", href: kickUrl, ext: true },
      { ico: "🔴", g: "Owner", t: "TikTok — @steexb1 (Live)", s: "Personal live account", href: ttUrl, ext: true },
      { ico: "📸", g: "Owner", t: "Instagram — @stee_x", s: "Owner personal IG", href: igUrl, ext: true },
      { ico: "📋", g: "Actions", t: isEn() ? "Copy All Owner Live Links" : "نسخ جميع روابط لايفات الأونر", s: "Kick + TikTok + IG", act: async () => { await copyText(`🔴 steex.b1\n🟢 Kick: ${kickUrl}\n🔴 TikTok: ${ttUrl}\n📸 IG: ${igUrl}`); toast(isEn() ? "✅ Copied live links!" : "✅ تم نسخ روابط الأونر!"); } },
      { ico: "💬", g: "Server", t: isEn() ? "Join ECLIPSE EC Discord" : "دخول سيرفر ديسكورد ECLIPSE EC", s: "discord.gg/Xsfa9tuRNf", href: dcUrl, ext: true },
      // Discord Rooms
      { ico: "📢", g: "Rooms", t: "Event-Hall | الفعاليات", s: "Discord Voice", href: `https://discord.com/channels/${guildId}/${ch.eventHall || "1584732698788765696"}`, ext: true },
      { ico: "🔴", g: "Rooms", t: "Rani-Live | راني لايف", s: "Discord Voice", href: `https://discord.com/channels/${guildId}/${ch.liveVoice || "1583858648600412191"}`, ext: true },
      { ico: "🖼️", g: "Rooms", t: "photos-wallpapers", s: "Media Hub", href: `https://discord.com/channels/${guildId}/${ch.photos || "1584232644319641702"}`, ext: true },
      { ico: "🌸", g: "Rooms", t: "anime-chat", s: "Media Hub", href: `https://discord.com/channels/${guildId}/${ch.anime || "1584232646584701051"}`, ext: true },
      { ico: "📖", g: "Rooms", t: "manhwa-manga", s: "Media Hub", href: `https://discord.com/channels/${guildId}/${ch.manhwa || "1584232648107098132"}`, ext: true },
      { ico: "🍿", g: "Rooms", t: "Watch Party VC", s: "96kbps Stream", href: `https://discord.com/channels/${guildId}/${ch.watchVoice || "1584232651617992817"}`, ext: true },
      { ico: "🎫", g: "Rooms", t: "eclipse-tickets", s: "Support", href: `https://discord.com/channels/${guildId}/${ch.tickets || "1580979629924159508"}`, ext: true },
      // Themes & Language
      { ico: "🌈", g: "Theme", t: isEn() ? "Toggle Auto Color Cycling (ON/OFF)" : "تشغيل/إيقاف تغيير الألوان التلقائي", s: "Full-site RGB aura", act: () => window.__eclipseToggleAutoTheme?.() },
      { ico: "⚡", g: "Theme", t: isEn() ? "Theme Speed: Turbo (0.85s)" : "سرعة الألوان: تيربو (0.85ث)", s: "Ultra fast cycle", act: () => window.__eclipseSetThemeSpeed?.("turbo") },
      { ico: "⚡", g: "Theme", t: isEn() ? "Theme Speed: Fast Default (1.4s)" : "سرعة الألوان: سريعة (1.4ث)", s: "Default fast cycle", act: () => window.__eclipseSetThemeSpeed?.("fast") },
      { ico: "⚡", g: "Theme", t: isEn() ? "Theme Speed: Balanced (2.6s)" : "سرعة الألوان: متوسطة (2.6ث)", s: "Balanced speed", act: () => window.__eclipseSetThemeSpeed?.("normal") },
      { ico: "⚡", g: "Theme", t: isEn() ? "Theme Speed: Calm (5s)" : "سرعة الألوان: هادئة (5ث)", s: "Relaxed glow", act: () => window.__eclipseSetThemeSpeed?.("slow") },
      { ico: "🟣", g: "Theme", t: isEn() ? "Theme: Eclipse Purple" : "ثيم: إكليبس البنفسجي", s: "Switch accent", act: () => window.__eclipseApplyTheme?.("purple") },
      { ico: "🟢", g: "Theme", t: isEn() ? "Theme: Kick Neon" : "ثيم: كيك الأخضر", s: "Switch accent", act: () => window.__eclipseApplyTheme?.("kick") },
      { ico: "🔵", g: "Theme", t: isEn() ? "Theme: Cosmic Cyan" : "ثيم: سيان الفضائي", s: "Switch accent", act: () => window.__eclipseApplyTheme?.("cyan") },
      { ico: "🟡", g: "Theme", t: isEn() ? "Theme: Royal Gold" : "ثيم: الذهبي الملكي", s: "Switch accent", act: () => window.__eclipseApplyTheme?.("gold") },
      { ico: "🔴", g: "Theme", t: isEn() ? "Theme: Crimson Red" : "ثيم: القرمزي الأحمر", s: "Switch accent", act: () => window.__eclipseApplyTheme?.("crimson") },
      { ico: "🌸", g: "Theme", t: isEn() ? "Theme: Sakura Pink" : "ثيم: ساكورا الوردي", s: "Switch accent", act: () => window.__eclipseApplyTheme?.("sakura") },
      { ico: "💎", g: "Theme", t: isEn() ? "Theme: Emerald Green" : "ثيم: الزمردي الأخضر", s: "Switch accent", act: () => window.__eclipseApplyTheme?.("emerald") },
      { ico: "🌐", g: "Actions", t: isEn() ? "Switch Language (AR / EN)" : "تبديل اللغة (عربي / EN)", s: "Toggle lang", act: () => document.getElementById("langBtn")?.click() },
      { ico: "📱", g: "Actions", t: isEn() ? "Show QR Code (Scan Me)" : "عرض QR Code للموبايل", s: "Scan instantly", act: () => window.__openEclipseQr?.() },
      { ico: "🕌", g: "Quran", t: isEn() ? "Quran Karim Theater (7 Reciters • ~7h)" : "القرآن الكريم — مسرح التلاوات (7 قراء)", s: "index.html#quran-studio • Sadaqah Jariyah", href: "index.html#quran-studio" },
      { ico: "🌙", g: "Quran", t: isEn() ? "Mohammed Al-Luhaidan — Peaceful Sleep Quran (4h)" : "الشيخ محمد اللحيدان — قرآن هادئ لنوم مطمئن (4 ساعات)", s: "3:59:07 • Deep Sleep Recitation", href: "index.html#quran-luhaidan_sleep" },
      { ico: "📖", g: "Quran", t: isEn() ? "Surah Yusuf Complete — Omar Diaa Al-Din" : "سورة يوسف كاملة — عمر ضياء الدين", s: "44:27 • No Effects", href: "index.html#quran-omar_yusuf" },
      { ico: "🕌", g: "Quran", t: isEn() ? "Al-An'am & Al-Waqiah — Mohammed Ayyub" : "الأنعام والواقعة — الشيخ محمد أيوب", s: "36:37 • Pure Voice", href: "index.html#quran-ayyub_anam" },
      { ico: "🌙", g: "Quran", t: isEn() ? "Wa An Laysa Lil-Insan (Extended)" : "وأن ليس للإنسان إلا ما سعى (ساعة+)", s: "1:04:09 • Humble Recitation", href: "index.html#quran-waysa" },
      { ico: "🎧", g: "Quran", t: isEn() ? "Sheikh Badr Al-Turki — Moving Recitation" : "الشيخ بدر التركي — تلاوة مؤثرة جداً", s: "35:09 • Calm Voice", href: "index.html#quran-badr_turki" },
      { ico: "🎧", g: "Rooms", t: isEn() ? "Live Voice Radar (Who's in VC)" : "رادار الفويس المباشر (شكون في الفويس؟)", s: "Live Discord widget", href: "index.html#live-discord" },
      { ico: "🎁", g: "Server", t: isEn() ? "Giveaways & Drops Hub" : "ركن القيفواي والسحوبات", s: "Discord Nitro & VIP prizes", href: "index.html#giveaways" },
      { ico: "🛡️", g: "Server", t: isEn() ? "Anti-Nuke & Bot Security Shield" : "منظومة الحماية والـ Anti-Nuke", s: "Bot & staff limits telemetry", href: "index.html#security-shield" },
      { ico: "🏆", g: "Server", t: isEn() ? "Hall of Fame Leaderboard (Lurkr)" : "لوحة الشرف واللفلات (Lurkr)", s: "Top XP & Voice Hours", href: "index.html#hall-of-fame" },
      { ico: "👑", g: "Server", t: isEn() ? "Meet The Staff Team" : "فريق القيادة والإدارة", s: "Owners & Admins", href: "index.html#staff-team" },
    ];
    for (const [en, ar, slug, ico] of GAMES_QUICK) {
      items.push({ ico, g: "Games", t: `${en} — ${ar}`, s: isEn() ? "Official download" : "رابط التحميل الرسمي", href: `downloads.html#${slug}` });
    }
    for (const [nm, desc, url, ico] of WEB_TOOLS_QUICK) {
      items.push({ ico, g: "WebTools", t: nm, s: desc, href: url, ext: true });
    }
    return items;
  }

  let modal = null, input = null, listEl = null, activeIdx = 0, filtered = [];

  function ensureModal() {
    if (modal) return;
    modal = document.createElement("div");
    modal.id = "cmdPalette";
    modal.className = "cmdk-backdrop";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="Quick Search">
        <div class="cmdk-head">
          <span class="cmdk-ico">🔍</span>
          <input id="cmdkInput" type="search" autocomplete="off" spellcheck="false" />
          <kbd class="cmdk-kbd">Esc</kbd>
        </div>
        <div id="cmdkList" class="cmdk-list"></div>
        <div class="cmdk-foot">
          <span>↑↓ ${isEn() ? "Navigate" : "تنقل"}</span>
          <span>↵ ${isEn() ? "Open" : "فتح"}</span>
          <span>Alt+1..6 ${isEn() ? "Pages" : "الصفحات"}</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    input = modal.querySelector("#cmdkInput");
    listEl = modal.querySelector("#cmdkList");

    modal.addEventListener("click", (e) => { if (e.target === modal) closePalette(); });
    input.addEventListener("input", () => { activeIdx = 0; renderList(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); activeIdx = Math.min(filtered.length - 1, activeIdx + 1); paintActive(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx = Math.max(0, activeIdx - 1); paintActive(); }
      else if (e.key === "Enter" && filtered[activeIdx]) { e.preventDefault(); runItem(filtered[activeIdx]); }
      else if (e.key === "Escape") { closePalette(); }
    });
  }

  function renderList() {
    const q = (input.value || "").trim().toLowerCase();
    const all = buildItems();
    filtered = q ? all.filter(it => (it.t + " " + it.s + " " + it.g).toLowerCase().includes(q)) : all.slice(0, 14);
    listEl.innerHTML = "";
    if (!filtered.length) {
      listEl.innerHTML = `<div class="cmdk-empty">${isEn() ? "No matching result." : "لا توجد نتيجة مطابقة."}</div>`;
      return;
    }
    filtered.forEach((it, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmdk-item" + (idx === activeIdx ? " active" : "");
      btn.innerHTML = `<span class="cmdk-it-ico">${it.ico}</span><span class="cmdk-it-main"><strong>${it.t}</strong><small>${it.s}</small></span><span class="cmdk-it-tag">${it.g}</span>`;
      btn.addEventListener("click", () => runItem(it));
      btn.addEventListener("mouseenter", () => { activeIdx = idx; paintActive(); });
      listEl.appendChild(btn);
    });
  }

  function paintActive() {
    const btns = listEl.querySelectorAll(".cmdk-item");
    btns.forEach((b, i) => b.classList.toggle("active", i === activeIdx));
    btns[activeIdx]?.scrollIntoView({ block: "nearest" });
  }

  function runItem(it) {
    closePalette();
    if (it.act) { it.act(); return; }
    if (it.href) {
      if (it.ext) window.open(it.href, "_blank", "noopener,noreferrer");
      else window.location.href = it.href;
    }
  }

  function openPalette() {
    ensureModal();
    input.placeholder = isEn() ? "Search pages, 174 games & VPN, 36 tools, rooms..." : "ابحث في الصفحات، الـ 174 لعبة، 36 موقعاً، الرومات، الثيمات...";
    input.value = "";
    activeIdx = 0;
    modal.hidden = false;
    document.body.classList.add("cmdk-open");
    renderList();
    setTimeout(() => input.focus(), 10);
  }

  function closePalette() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("cmdk-open");
  }

  function injectSearchTrigger() {
    const actions = document.querySelector(".nav-actions");
    if (!actions || document.getElementById("cmdkTriggerBtn")) return;
    const btn = document.createElement("button");
    btn.id = "cmdkTriggerBtn";
    btn.type = "button";
    btn.className = "cmdk-trigger";
    btn.title = "Quick Search (Ctrl+K)";
    btn.setAttribute("aria-label", "Quick Search");
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="15" height="15" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><kbd dir="ltr">Ctrl+K</kbd>`;
    btn.addEventListener("click", openPalette);
    const langBtn = document.getElementById("langBtn");
    if (langBtn) actions.insertBefore(btn, langBtn);
    else actions.appendChild(btn);
  }

  // Global keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal && !modal.hidden) closePalette();
      else openPalette();
      return;
    }
    if (e.key === "Escape" && modal && !modal.hidden) {
      closePalette();
      return;
    }
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      const map = { "1": "index.html", "2": "downloads.html", "3": "media.html", "4": "setups.html", "5": "tools.html", "6": "live.html", "7": "quran.html" };
      if (map[e.key]) {
        e.preventDefault();
        window.location.href = map[e.key];
      }
    }
  });

  // ---- 3. Live Algeria (DZ / UTC+1) Clock in Footer + Share Site Button ----
  function initFooterExtras() {
    const fBrand = document.querySelector(".footer-brand");
    if (fBrand && !document.getElementById("dzClockPill")) {
      const pill = document.createElement("span");
      pill.id = "dzClockPill";
      pill.className = "dz-clock-pill";
      fBrand.appendChild(pill);
      const upd = () => {
        try {
          const t = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Algiers", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
          pill.textContent = `🇩🇿 ${t} DZ`;
        } catch (_) {}
      };
      upd();
      setInterval(upd, 30000);
    }

    const actions = document.querySelector(".nav-actions");
    if (actions && !document.getElementById("shareSiteBtn")) {
      const sb = document.createElement("button");
      sb.id = "shareSiteBtn";
      sb.type = "button";
      sb.className = "share-nav-btn";
      sb.title = "مشاركة الموقع";
      sb.setAttribute("aria-label", "Share website");
      sb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" width="15" height="15" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>`;
      sb.addEventListener("click", async () => {
        const shareData = { title: "ECLIPSE EC 🌑", text: "مجتمع ECLIPSE EC — الألعاب، الأنمي، واللايفات", url: location.href };
        if (navigator.share) {
          try { await navigator.share(shareData); return; } catch (_) {}
        }
        await copyText(location.href);
        toast(isEn() ? "🔗 Page link copied!" : "🔗 تم نسخ رابط الصفحة!");
      });
      const langBtn = document.getElementById("langBtn");
      if (langBtn) actions.insertBefore(sb, langBtn);
      else actions.appendChild(sb);
    }
  }

  // ---- 4. Subtle Cursor Spotlight Glow on Interactive Cards (Desktop) ----
  function initCardSpotlight() {
    if (window.matchMedia?.("(pointer: coarse)").matches) return;
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest?.(".feature-card, .social-card, .lab-card, .dl-card, .media-pick-card, .page-switch-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  // Re-sync live Kick pill label & share tooltip on language switch
  window.addEventListener("eclipse:langchange", () => {
    const pill = document.getElementById("kickLiveNavPill");
    if (pill && pill.classList.contains("is-offline")) {
      const sp = pill.querySelector("span:last-child");
      if (sp) sp.textContent = isEn() ? "OFFLINE" : "أوفلاين";
    }
    const sb = document.getElementById("shareSiteBtn");
    if (sb) sb.title = isEn() ? "Share website" : "مشاركة الموقع";
  });

  function wireGlobalSocialIcons() {
    const map = [
      [["topKickIcon", "drawerKick"], kickUrl],
      [["topTiktokIcon", "drawerTiktok"], ttUrl],
      [["topInstagramIcon", "drawerInstagram"], igUrl],
      [["navDiscordBtn", "drawerDiscordBtn"], dcUrl],
    ];
    for (const [ids, url] of map) {
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && url) el.href = url;
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireGlobalSocialIcons();
    injectSearchTrigger();
    initFooterExtras();
    initCardSpotlight();
    fetchKickLive().then(renderKickStatus);
  });
})();
