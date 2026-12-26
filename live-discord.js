// ECLIPSE EC — Live Discord Server Radar (All VCs, Bots, Millisecond Live Timers, Cumulative Voice Hours & Hall of Fame)
(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  let gData = window.ECLIPSE_GUILD_DATA || { staff: [], topXp: [], allLevels: [] };
  const guildId = cfg.guildId || "1348700932367454249";
  const inviteUrl = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";

  const isEn = () => document.documentElement.lang === "en";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lastWidget = null;
  let lastRenderSig = "";
  let refreshTimer = 0;
  let msTickerTimer = 0;
  let prevVcUsers = null;
  let hofSort = "level"; // "level" | "voice"

  function statusClass(st) {
    if (st === "online") return "st-online";
    if (st === "idle") return "st-idle";
    if (st === "dnd") return "st-dnd";
    return "st-offline";
  }

  function fmtMsHms(ms) {
    const safe = Math.max(0, ms);
    const totalSec = Math.floor(safe / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const msPart = String(safe % 1000).padStart(3, "0");
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.<span class="ms-frac">${msPart}</span>`;
  }

  function fmtHoursCompact(totalMs) {
    const safe = Math.max(0, totalMs);
    const hrs = safe / 3600000;
    if (hrs >= 10) return `${hrs.toFixed(1)}h`;
    if (hrs >= 1) return `${hrs.toFixed(2)}h`;
    const mins = Math.floor(safe / 60000);
    const secs = Math.floor((safe % 60000) / 1000);
    return mins > 0 ? `${mins}m ${String(secs).padStart(2, "0")}s` : `${secs}s`;
  }

  function fmtClockMs(tsMs) {
    const d = new Date(tsMs || Date.now());
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    const mmm = String(d.getMilliseconds()).padStart(3, "0");
    return `${hh}:${mm}:${ss}.${mmm}`;
  }

  // Smooth ~20fps millisecond live ticker (zero DOM churn when tab is hidden)
  function tickLiveClocks() {
    if (document.hidden) return;
    const now = Date.now();

    document.querySelectorAll("[data-vc-since]").forEach(el => {
      const since = Number(el.getAttribute("data-vc-since"));
      if (!since) return;
      el.innerHTML = fmtMsHms(now - since);
    });

    document.querySelectorAll("[data-total-base]").forEach(el => {
      const base = Number(el.getAttribute("data-total-base") || 0);
      const since = Number(el.getAttribute("data-vc-join") || 0);
      const curMs = base + (since ? Math.max(0, now - since) : 0);
      el.textContent = `⏳ ${fmtHoursCompact(curMs)}`;
    });

    const hoursEl = document.getElementById("dcStatHours");
    if (hoursEl && lastWidget) {
      const baseMs = Number(lastWidget.server_voice_base_ms || 0);
      const joins = Array.isArray(lastWidget.active_vc_joins) ? lastWidget.active_vc_joins : [];
      let liveMs = baseMs;
      if (joins.length) {
        for (const j of joins) liveMs += Math.max(0, now - j);
      } else {
        for (const m of (lastWidget.members || [])) {
          if (m.channel_id && m.vc_joined_at) liveMs += Math.max(0, now - m.vc_joined_at);
        }
      }
      hoursEl.textContent = `${(liveMs / 3600000).toFixed(4)}h`;
    }

    const updEl = document.getElementById("dcLastUpdate");
    if (updEl && lastWidget) {
      const ping = lastWidget._fetchMs ? ` • ${lastWidget._fetchMs}ms` : "";
      updEl.textContent = `${isEn() ? "Live" : "مباشر"} • ${fmtClockMs(now)}${ping}`;
    }
  }

  function makeSig(data) {
    const chSig = (data?.channels || []).map(c => `${c.id}:${c.private ? 1 : 0}:${c.locked ? 1 : 0}`).join(",");
    const mSig = (data?.members || []).map(m => `${m.id}:${m.channel_id || ""}:${m.status}:${m.mute ? 1 : 0}:${m.deaf ? 1 : 0}:${m.self_stream ? 1 : 0}:${m.self_video ? 1 : 0}:${m.game?.name || ""}:${m.is_bot ? 1 : 0}:${Math.floor((m.vc_total_base_ms || 0) / 10000)}`).join(",");
    const bSig = (data?.bots || []).map(b => `${b.id}:${b.status}:${b.channel_id || ""}:${b.game?.name || ""}`).join(",");
    return `${data?.presence_count}|${data?.voice_count}|${data?.bots_online_count}|${chSig}|${mSig}|${bSig}|${isEn() ? "en" : "ar"}`;
  }

  function renderWidget(data) {
    const activeWrap = document.getElementById("dcActiveVcs");
    const emptyWrap = document.getElementById("dcEmptyVcs");
    const botsWrap = document.getElementById("dcBotsStrip");
    const onlineStrip = document.getElementById("dcOnlineStrip");
    const onlineEl = document.getElementById("dcStatOnline");
    const inVcEl = document.getElementById("dcStatInVc");
    const botsEl = document.getElementById("dcStatBots");
    const vcCntEl = document.getElementById("dcStatVcs");
    if (!activeWrap) return;

    const channels = Array.isArray(data?.channels) ? data.channels : [];
    const members = Array.isArray(data?.members) ? data.members : [];
    const inVcMembers = members.filter(m => m.channel_id);

    const botVcCount = Number.isFinite(data?.bot_voice_count)
      ? data.bot_voice_count
      : inVcMembers.filter(m => m.is_bot).length;
    const humanVcCount = Math.max(0, inVcMembers.length - botVcCount);
    const botsList = Array.isArray(data?.bots) && data.bots.length
      ? data.bots
      : members.filter(m => m.is_bot);
    const botsOnlineCnt = Number.isFinite(data?.bots_online_count)
      ? data.bots_online_count
      : botsList.filter(b => b.status !== "offline" || b.channel_id).length;

    if (onlineEl) onlineEl.textContent = String(data?.presence_count ?? members.length);
    if (inVcEl) {
      inVcEl.textContent = String(inVcMembers.length);
      inVcEl.title = `${humanVcCount} 👤 + ${botVcCount} 🤖`;
    }
    if (botsEl) {
      const totB = data?.bots_total_count || botsList.length;
      botsEl.textContent = `${botsOnlineCnt}${totB ? `/${totB}` : ""}`;
      botsEl.title = isEn() ? `${botVcCount} in voice • ${botsOnlineCnt} online` : `${botVcCount} بالفويس • ${botsOnlineCnt} متّصل`;
    }
    if (vcCntEl) vcCntEl.textContent = String(data?.total_voice_channels || channels.length);

    const heroInVc = document.getElementById("heroInVcCount");
    if (heroInVc) heroInVc.textContent = String(inVcMembers.length);

    // Skip rebuilding DOM if snapshot structure hasn't changed since last 1s poll (keeps hover & timers silky smooth!)
    const sig = makeSig(data);
    if (sig === lastRenderSig) {
      tickLiveClocks();
      return;
    }
    lastRenderSig = sig;

    const byCh = new Map();
    channels.forEach(c => byCh.set(c.id, { ...c, users: [] }));
    inVcMembers.forEach(m => {
      if (!byCh.has(m.channel_id)) byCh.set(m.channel_id, { id: m.channel_id, name: "Voice Room", users: [] });
      byCh.get(m.channel_id).users.push(m);
    });

    const activeChs = [...byCh.values()].filter(c => c.users.length > 0).sort((a, b) => b.users.length - a.users.length);
    const emptyChs = [...byCh.values()].filter(c => c.users.length === 0);

    // Detect newly joined VC members/bots for instant notification
    const chNames = new Map(channels.map(c => [c.id, c.name]));
    const curIds = new Set(inVcMembers.map(m => m.id || m.username));
    const newlyJoined = new Set();
    if (prevVcUsers !== null) {
      inVcMembers.forEach(m => {
        const k = m.id || m.username;
        if (!prevVcUsers.has(k)) newlyJoined.add(k);
      });
      if (newlyJoined.size > 0 && newlyJoined.size <= 3) {
        const first = inVcMembers.find(m => newlyJoined.has(m.id || m.username));
        if (first) {
          const rName = chNames.get(first.channel_id) || "Voice";
          const ico = first.is_bot ? "🤖" : "🎧";
          window.__eclipseToast?.(
            isEn() ? `${ico} ${first.username} joined ${rName}!` : `${ico} ${first.username} دخل الآن إلى ${rName}!`,
            2600
          );
        }
      }
    }
    prevVcUsers = curIds;

    const nowMs = Date.now();

    // Active Voice Rooms — 100% of Humans, Owner, Staff, Private Rooms & Bots + Live Millisecond Session Timers + Cumulative Hours!
    if (activeChs.length) {
      activeWrap.innerHTML = activeChs.map(ch => {
        const usersHtml = ch.users.map(u => {
          const av = esc(u.avatar_url || "https://cdn.discordapp.com/embed/avatars/0.png");
          const nm = esc(u.username || "Member");
          const isNew = newlyJoined.has(u.id || u.username);
          const ownerTag = u.is_owner ? '<span class="dc-owner-tag" title="Owner">👑</span>' : "";
          const botTag = u.is_bot ? '<span class="dc-bot-tag" title="Bot">🤖 BOT</span>' : "";
          const flagsRaw = (u.self_stream ? "📺" : "") + (u.self_video ? "📷" : "") + (u.self_mute || u.mute ? "🔇" : "") + (u.self_deaf || u.deaf ? "🔕" : "");
          const flagsHtml = flagsRaw ? '<span class="dc-flags">' + flagsRaw + "</span>" : "";
          const newHtml = isNew ? '<span class="new-vc-tag">NEW</span>' : "";
          const game = u.game?.name ? '<small class="dc-user-game">🎮 ' + esc(u.game.name) + "</small>" : "";
          const joinTs = Number(u.vc_joined_at || data?.generatedAt || nowMs);
          const baseMs = Number(u.vc_total_base_ms || 0);
          return `<div class="dc-vc-user${isNew ? " is-new" : ""}${u.is_bot ? " is-bot" : ""}">
            <div class="dc-av-wrap">
              <img src="${av}" alt="${nm}" loading="lazy" width="34" height="34" onerror="this.onerror=null;this.src='assets/owner-emblem.webp'" />
              <span class="dc-st-dot ${statusClass(u.status)}"></span>
            </div>
            <div class="dc-user-info">
              <span class="dc-user-name">${ownerTag}${nm} ${botTag}${newHtml}${flagsHtml}</span>
              ${game}
              <div class="dc-time-row">
                <span class="dc-ms-timer mono-num" title="${isEn() ? "Current VC session (live ms)" : "مدة الجلسة الحالية (بالملي ثانية)"}">⏱️ <i data-vc-since="${joinTs}">${fmtMsHms(nowMs - joinTs)}</i></span>
                <span class="dc-hours-pill mono-num" data-total-base="${baseMs}" data-vc-join="${joinTs}" title="${isEn() ? "Total server voice hours" : "إجمالي ساعاتك في السيرفر"}">⏳ ${fmtHoursCompact(baseMs + Math.max(0, nowMs - joinTs))}</span>
              </div>
            </div>
          </div>`;
        }).join("");

        const lockBadge = ch.private
          ? `<span class="dc-priv-tag" title="${isEn() ? "Private / Staff Voice" : "روم إدارة / خاص"}">🛡️</span>`
          : ch.locked
            ? `<span class="dc-lock-tag" title="${isEn() ? "Broadcast / Locked room" : "روم بث / إدارة"}">🔒</span>`
            : "";
        const roomSince = Number(ch.room_started_at || ch.users[0]?.vc_joined_at || data?.generatedAt || nowMs);
        const hCnt = ch.users.filter(x => !x.is_bot).length;
        const bCnt = ch.users.length - hCnt;
        const cntLabel = bCnt > 0 ? `${hCnt} 👤 + ${bCnt} 🤖` : `${ch.users.length} 🎧`;
        return `<article class="dc-vc-card is-active${ch.private ? " is-private" : ""}">
          <div class="dc-vc-head">
            <div class="dc-vc-title">
              <span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
              <strong>${lockBadge}${esc(ch.name)}</strong>
            </div>
            <div class="dc-vc-head-meta">
              <span class="dc-room-timer mono-num" data-vc-since="${roomSince}">${fmtMsHms(nowMs - roomSince)}</span>
              <span class="dc-vc-count">${cntLabel}</span>
            </div>
          </div>
          <div class="dc-vc-users">${usersHtml}</div>
          <a href="https://discord.com/channels/${guildId}/${esc(ch.id)}" target="_blank" rel="noopener noreferrer" class="dc-vc-join">${isEn() ? "Join Voice Room ↗" : "ادخل للروم الآن ↗"}</a>
        </article>`;
      }).join("");
    } else {
      activeWrap.innerHTML = `<div class="dc-vc-empty-state">
        <span>🌙</span>
        <strong>${isEn() ? "Voice rooms are quiet right now — be the first to hop in!" : "الرومات الصوتية هادئة حالياً — كن أول واحد يفتح سهرة!"}</strong>
        <a href="${inviteUrl}" target="_blank" rel="noopener noreferrer" class="btn-kick-primary btn-sm-pill">${isEn() ? "Open Discord" : "افتح الديسكورد"}</a>
      </div>`;
    }

    // Bots Dedicated Showcase Strip (VC Bots + Online Bots + Standby Bots)
    if (botsWrap) {
      const botsHead = document.getElementById("dcBotsHead");
      if (botsList.length) {
        if (botsHead) botsHead.style.display = "";
        botsWrap.style.display = "";
        botsWrap.innerHTML = botsList.map(b => {
          const av = esc(b.avatar_url || "https://cdn.discordapp.com/embed/avatars/1.png");
          const nm = esc(b.username || "Bot");
          const inVc = Boolean(b.channel_id);
          const chName = b.channel_name || chNames.get(b.channel_id) || "Voice";
          const act = b.game?.name ? esc(b.game.name) : "";
          const joinTs = Number(b.vc_joined_at || 0);
          const baseMs = Number(b.vc_total_base_ms || 0);
          const stateBadge = inVc
            ? `<span class="dc-bot-vc-pill">🔊 ${esc(chName)}</span>`
            : b.status === "offline"
              ? `<span class="dc-bot-st-pill is-off">${isEn() ? "Standby" : "ستاندباي"}</span>`
              : `<span class="dc-bot-st-pill is-on">${isEn() ? "Online" : "متّصل"}</span>`;
          const timerHtml = inVc && joinTs
            ? `<span class="dc-ms-timer mono-num">⏱️ <i data-vc-since="${joinTs}">${fmtMsHms(nowMs - joinTs)}</i></span>`
            : (baseMs > 0 ? `<span class="dc-hours-pill mono-num">⏳ ${fmtHoursCompact(baseMs)}</span>` : "");
          return `<div class="dc-bot-card${inVc ? " in-vc" : ""}${b.status === "offline" ? " is-off" : ""}">
            <div class="dc-av-wrap sm">
              <img src="${av}" alt="${nm}" loading="lazy" width="30" height="30" onerror="this.onerror=null;this.src='assets/eclipse-crest.webp'" />
              <span class="dc-st-dot ${statusClass(b.status)}"></span>
            </div>
            <div class="dc-bot-meta">
              <div class="dc-bot-row"><strong>${nm}</strong><span class="dc-bot-tag">BOT</span></div>
              <div class="dc-bot-sub">${stateBadge}${timerHtml}${act ? ` <small class="dc-bot-act">🎵 ${act}</small>` : ""}</div>
            </div>
          </div>`;
        }).join("");
      } else {
        if (botsHead) botsHead.style.display = "none";
        botsWrap.style.display = "none";
      }
    }

    if (emptyWrap) {
      emptyWrap.innerHTML = emptyChs.map(ch =>
        `<a href="https://discord.com/channels/${guildId}/${esc(ch.id)}" target="_blank" rel="noopener noreferrer" class="dc-empty-chip">${esc(ch.name)}</a>`
      ).join("");
    }

    // Online strip — Humans + Bots + Live Voice Indicators
    if (onlineStrip) {
      const sorted = [...members].sort((a, b) =>
        (a.is_bot ? 1 : 0) - (b.is_bot ? 1 : 0) ||
        (b.channel_id ? 2 : 0) - (a.channel_id ? 2 : 0) ||
        (b.game ? 1 : 0) - (a.game ? 1 : 0)
      );
      onlineStrip.innerHTML = sorted.map(u => {
        const av = esc(u.avatar_url || "https://cdn.discordapp.com/embed/avatars/0.png");
        const nm = esc(u.username || "Member");
        const ownerPfx = u.is_owner ? "👑 " : "";
        const joinTs = Number(u.vc_joined_at || 0);
        const tag = u.channel_id
          ? (joinTs
            ? `<i class="mono-num" data-vc-since="${joinTs}">${fmtMsHms(nowMs - joinTs)}</i>`
            : (isEn() ? "🎧 In Voice" : "🎧 في فويس"))
          : (u.is_bot ? "🤖 Bot" : (u.game?.name ? `🎮 ${esc(u.game.name)}` : ""));
        return `<div class="dc-online-chip${u.is_bot ? " is-bot" : ""}" title="${nm}">
          <div class="dc-av-wrap sm">
            <img src="${av}" alt="${nm}" loading="lazy" width="28" height="28" onerror="this.onerror=null;this.src='assets/owner-emblem.webp'" />
            <span class="dc-st-dot ${statusClass(u.status)}"></span>
          </div>
          <div class="dc-oc-txt">
            <strong>${ownerPfx}${nm}</strong>
            ${tag ? `<span>${tag}</span>` : ""}
          </div>
        </div>`;
      }).join("");
    }

    tickLiveClocks();
  }

  async function fetchLiveWidget(forceWidget = false) {
    const activeWrap = document.getElementById("dcActiveVcs");
    const refreshBtn = document.getElementById("dcRefreshBtn");
    if (refreshBtn) refreshBtn.classList.add("spinning");
    try {
      const data = typeof window.__eclipseGetLiveVoice === "function"
        ? await window.__eclipseGetLiveVoice(Boolean(forceWidget))
        : (window.ECLIPSE_GUILD_DATA?.voiceSnapshot || null);
      if (!data) throw new Error("Live voice unavailable");
      lastWidget = data;
      renderWidget(lastWidget);
      window.__eclipseWidgetData = lastWidget;
      window.dispatchEvent(new CustomEvent("eclipse:widget", { detail: lastWidget }));
    } catch (_) {
      if (!lastWidget && window.ECLIPSE_GUILD_DATA?.voiceSnapshot) {
        lastWidget = window.ECLIPSE_GUILD_DATA.voiceSnapshot;
        renderWidget(lastWidget);
        window.__eclipseWidgetData = lastWidget;
      } else if (activeWrap && !lastWidget) {
        activeWrap.innerHTML = `<div class="dc-vc-empty-state">
          <span>📡</span>
          <strong>${isEn() ? "Live Voice feed temporarily unavailable — open Discord directly!" : "تعذّر تحديث رادار الفويس لحظياً — اضغط للتحقق داخل ديسكورد!"}</strong>
          <a href="${inviteUrl}" target="_blank" rel="noopener noreferrer" class="btn-kick-primary btn-sm-pill">${isEn() ? "Join Discord" : "دخول ديسكورد"}</a>
        </div>`;
      }
    } finally {
      if (refreshBtn) setTimeout(() => refreshBtn.classList.remove("spinning"), 220);
    }
  }

  function renderStaffTeam() {
    const grid = document.getElementById("staffTeamGrid");
    if (!grid || !gData.staff?.length) return;
    grid.innerHTML = gData.staff.map(s => {
      const nm = esc(s.name);
      const role = esc(s.role);
      const col = esc(s.color || "#a78bfa");
      const av = esc(s.avatar || "https://cdn.discordapp.com/embed/avatars/0.png");
      return `<article class="staff-card" style="--role-col:${col}">
        <div class="staff-av-ring">
          <img src="${av}" alt="${nm}" loading="lazy" width="68" height="68" />
        </div>
        <h3>${nm}</h3>
        <span class="staff-role-badge">${role}</span>
      </article>`;
    }).join("");
  }

  // Full Members Levels + Cumulative Voice Hours Leaderboard
  function lurkrNextXp(currentLevel) {
    const lc = gData?.lurkrConfig || {};
    const curve = Array.isArray(lc.xpCurve) && lc.xpCurve.length >= 2 ? lc.xpCurve : [150, -100, 50];
    const n = Math.max(1, Number(currentLevel || 0) + 1);
    let total = 0;
    for (let i = 0; i < curve.length; i++) {
      total += Number(curve[i] || 0) * Math.pow(n, i);
    }
    return Math.max(100, Math.round(total));
  }

  function lurkrCumulativeXp(level, currentLevelXp) {
    let sum = Math.max(0, Number(currentLevelXp || 0));
    const lvl = Math.max(0, Number(level || 0));
    for (let i = 0; i < lvl; i++) sum += lurkrNextXp(i);
    return sum;
  }

  let hofRankedSnapshot = [];
  let hofModalEl = null;

  function closeHofInspectModal() {
    if (!hofModalEl) return;
    hofModalEl.hidden = true;
    document.body.classList.remove("cmdk-open");
  }

  function ensureHofInspectModal() {
    if (hofModalEl) return hofModalEl;
    hofModalEl = document.createElement("div");
    hofModalEl.id = "hofInspectModal";
    hofModalEl.className = "cmdk-backdrop";
    hofModalEl.hidden = true;
    hofModalEl.innerHTML = `<div class="hof-inspect-dialog" role="dialog" aria-modal="true" aria-labelledby="hofModalName">
      <button type="button" id="hofModalClose" class="qr-close" aria-label="Close">×</button>
      <div id="hofModalBody"></div>
    </div>`;
    document.body.appendChild(hofModalEl);
    hofModalEl.addEventListener("click", (e) => { if (e.target === hofModalEl) closeHofInspectModal(); });
    hofModalEl.querySelector("#hofModalClose")?.addEventListener("click", closeHofInspectModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && hofModalEl && !hofModalEl.hidden) closeHofInspectModal();
    });
    return hofModalEl;
  }

  function openHofInspectModal(entry) {
    if (!entry) return;
    const { m, rank } = entry;
    const en = isEn();
    const modal = ensureHofInspectModal();
    const body = modal.querySelector("#hofModalBody");
    if (!body) return;

    const lvl = Number(m.level || 0);
    const curXp = Number(m.xp || 0);
    const nextXp = m.nextXp || lurkrNextXp(lvl);
    const pct = typeof m.pct === "number" ? m.pct : Math.min(100, Math.round((curXp / nextXp) * 100));
    const totalXp = lurkrCumulativeXp(lvl, curXp);
    const voiceHrs = fmtHoursCompact((m.voiceSeconds || 0) * 1000);
    const msgCnt = m.messageCount ? Number(m.messageCount).toLocaleString() : "—";

    const rawRewards = Array.isArray(gData?.lurkrConfig?.roleRewards) && gData.lurkrConfig.roleRewards.length
      ? gData.lurkrConfig.roleRewards
      : [
          { level: 5, roleName: "Active • نشط" },
          { level: 15, roleName: "Community • متفاعل" },
          { level: 30, roleName: "ECLIPSE • إكليبس" },
          { level: 50, roleName: "ELITE • نخبة" },
        ];

    const milestonesHtml = rawRewards.map(rw => {
      const reqLv = Number(rw.level || 0);
      const roleNm = esc(rw.roleName || rw.name || `Level ${reqLv}`);
      const unlocked = lvl >= reqLv;
      let statusTxt = en ? "✅ Unlocked" : "✅ مفتوحة";
      if (!unlocked) {
        const neededTotal = lurkrCumulativeXp(reqLv, 0);
        const remXp = Math.max(1, neededTotal - totalXp);
        const estMsgs = Math.ceil(remXp / 27.5);
        statusTxt = en
          ? `${remXp.toLocaleString()} XP left (~${estMsgs.toLocaleString()} msgs)`
          : `متبقي ${remXp.toLocaleString()} XP (~${estMsgs.toLocaleString()} رسالة)`;
      }
      return `<div class="hof-ms-row${unlocked ? " is-done" : ""}">
        <div class="hof-ms-left"><strong>Lv.${reqLv}</strong> <span>${roleNm}</span></div>
        <span class="hof-ms-stat mono-num">${statusTxt}</span>
      </div>`;
    }).join("");

    body.innerHTML = `
      <div class="hof-inspect-head">
        <img src="${esc(m.avatar)}" alt="${esc(m.name)}" width="72" height="72" onerror="this.onerror=null;this.src='assets/owner-emblem.webp'" />
        <div>
          <div class="hof-inspect-badges">
            <span class="hof-rank-tag mono-num">#${rank}</span>
            ${m.role ? `<span class="hof-role" style="--rc:${esc(m.roleCol || "#a78bfa")}">${esc(m.role)}</span>` : ""}
          </div>
          <h3 id="hofModalName">${esc(m.name)}</h3>
          <small>${en ? "Lurkr Level & Voice Telemetry" : "إحصائيات لفل Lurkr والتفاعل الصوتي"}</small>
        </div>
      </div>
      <div class="hof-inspect-progress">
        <div class="hof-ip-top">
          <strong>Lv.${lvl} → Lv.${lvl + 1}</strong>
          <span class="mono-num">${curXp.toLocaleString()} / ${nextXp.toLocaleString()} XP (${pct}%)</span>
        </div>
        <div class="hof-xp-track"><div class="hof-xp-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="hof-inspect-stats">
        <div><span>⚡ ${en ? "Total Lurkr XP" : "إجمالي نقاط XP"}</span><strong class="mono-num">${totalXp.toLocaleString()}</strong></div>
        <div><span>⏳ ${en ? "Voice Hours" : "ساعات الفويس"}</span><strong class="mono-num">${voiceHrs}</strong></div>
        <div><span>💬 ${en ? "Messages" : "الرسائل"}</span><strong class="mono-num">${msgCnt}</strong></div>
      </div>
      <div class="hof-milestones-wrap">
        <h4>🎁 ${en ? "Free Server Role Milestones" : "مسار رتب التفاعل المجانية (Lurkr)"}</h4>
        <div class="hof-milestones">${milestonesHtml}</div>
      </div>
      <div class="hof-inspect-actions">
        <button type="button" id="hofCopyRankCmd" class="btn-hero-primary btn-sm-pill">📋 ${en ? "Copy /rank" : "نسخ أمر /rank"}</button>
        <a href="#interactive" id="hofJumpCalc" class="btn-hero-secondary btn-sm-pill">🧮 ${en ? "Open XP Calculator" : "فتح حاسبة XP الكاملة"}</a>
      </div>
    `;
    body.querySelector("#hofCopyRankCmd")?.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText("/rank"); } catch (_) {}
      window.__eclipseToast?.(en ? "📋 Copied /rank command!" : "📋 تم نسخ أمر /rank للديسكورد!");
    });
    body.querySelector("#hofJumpCalc")?.addEventListener("click", closeHofInspectModal);

    modal.hidden = false;
    document.body.classList.add("cmdk-open");
  }

  function renderHallOfFame(filterQuery = "") {
    gData = window.ECLIPSE_GUILD_DATA || gData;
    const podium = document.getElementById("hofPodium");
    const list = document.getElementById("hofList");
    const metaEl = document.getElementById("hofMeta");
    const rawLevels = (gData.allLevels && gData.allLevels.length) ? gData.allLevels : (gData.topXp || []);
    if (!podium || !rawLevels.length) return;

    const sortedLevels = [...rawLevels].sort((a, b) => {
      if (hofSort === "voice") {
        return (b.voiceSeconds || 0) - (a.voiceSeconds || 0) || b.level - a.level;
      }
      return b.level - a.level || b.xp - a.xp;
    });
    hofRankedSnapshot = sortedLevels.map((m, i) => ({ m, rank: i + 1 }));

    const topIndices = [1, 0, 2].filter(idx => idx < sortedLevels.length);
    const ranks = topIndices.map(idx => idx + 1);

    podium.innerHTML = topIndices.map((sortedIdx, pos) => {
      const m = sortedLevels[sortedIdx];
      const rk = ranks[pos];
      const crown = rk === 1 ? "👑" : rk === 2 ? "🥈" : "🥉";
      const nextXp = m.nextXp || lurkrNextXp(m.level);
      const pct = typeof m.pct === "number" ? m.pct : Math.min(100, Math.round((m.xp / nextXp) * 100));
      const vHrs = m.voiceHours ? ` • ⏳ ${m.voiceHours}h` : "";
      return `<div class="hof-spot place-${rk}" data-hof-idx="${sortedIdx}" role="button" tabindex="0" title="${isEn() ? "Click to inspect Lurkr stats & next role progress" : "اضغط لعرض تفاصيل لفل Lurkr والتقدم للرتب"}">
        <div class="hof-crown">${crown}</div>
        <div class="hof-av"><img src="${esc(m.avatar)}" alt="${esc(m.name)}" loading="lazy" width="76" height="76" onerror="this.onerror=null;this.src='assets/owner-emblem.webp'" /></div>
        <strong>${esc(m.name)}</strong>
        ${m.role ? `<span class="hof-role" style="--rc:${esc(m.roleCol || "#a78bfa")}">${esc(m.role)}</span>` : ""}
        <span class="hof-lvl">Lv.${m.level} • ${m.xp}/${nextXp} XP${vHrs}</span>
        <div class="hof-xp-track"><div class="hof-xp-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join("");

    if (metaEl) {
      const isLurkrLive = gData?.lurkrConfig?.source === "lurkr-api" || sortedLevels.some(x => x.source === "lurkr");
      const modeTag = isLurkrLive
        ? (isEn() ? "🏆 Lurkr Live Sync" : "🏆 مزامنة Lurkr مباشرة")
        : (isEn() ? "📐 Lurkr XP Curve" : "📐 حساب Lurkr");
      metaEl.textContent = isEn()
        ? `${sortedLevels.length} Ranked Members • ${modeTag} • ${gData.updatedAt || "recently"}`
        : `${sortedLevels.length} عضو مصنّف • ${modeTag} • ${gData.updatedAt || "حديثاً"}`;
    }

    if (list) {
      const q = filterQuery.trim().toLowerCase();
      const rows = hofRankedSnapshot.filter(({ m }) =>
        !q || (m.name || "").toLowerCase().includes(q) || (m.username || "").toLowerCase().includes(q) || (m.role || "").toLowerCase().includes(q)
      );
      if (!rows.length) {
        list.innerHTML = `<div class="games-empty">${isEn() ? "No matching member found." : "لا يوجد عضو مطابق للبحث."}</div>`;
        return;
      }
      list.innerHTML = rows.map(({ m, rank }) => {
        const sortedIdx = rank - 1;
        const nextXp = m.nextXp || lurkrNextXp(m.level);
        const pct = typeof m.pct === "number" ? m.pct : Math.min(100, Math.round((m.xp / nextXp) * 100));
        const badge = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;
        const vhTxt = fmtHoursCompact((m.voiceSeconds || 0) * 1000);
        const msgPill = m.messageCount ? `<span class="hof-msg-pill mono-num" title="Lurkr Messages">💬 ${Number(m.messageCount).toLocaleString()}</span>` : "";
        return `<div class="hof-row${rank <= 3 ? " is-top3" : ""}" data-hof-idx="${sortedIdx}" role="button" tabindex="0" title="${isEn() ? "Click to inspect Lurkr Rank details" : "اضغط لعرض تفاصيل الرتب واللفل"}">
          <span class="hof-num">${badge}</span>
          <img src="${esc(m.avatar)}" alt="${esc(m.name)}" loading="lazy" width="38" height="38" onerror="this.onerror=null;this.src='assets/owner-emblem.webp'" />
          <div class="hof-user-col">
            <div class="hof-user-line">
              <strong>${esc(m.name)}</strong>
              ${m.role ? `<span class="hof-role sm" style="--rc:${esc(m.roleCol || "#a78bfa")}">${esc(m.role)}</span>` : ""}
              ${msgPill}
              <span class="hof-vh-pill mono-num" title="${isEn() ? "Total Voice Hours" : "ساعات التواجد بالفويس"}">⏳ ${vhTxt}</span>
            </div>
            <div class="hof-xp-track sm"><div class="hof-xp-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="hof-score-col">
            <span class="hof-lvl-pill">Lv.${m.level}</span>
            <small>${m.xp}/${nextXp} XP (${pct}%)</small>
          </div>
        </div>`;
      }).join("");
    }
  }

  // ---- Live Discord Giveaways & Zero-Bypass Security Telemetry ----
  function fmtCountdownCompact(endTsSec) {
    const rem = Math.max(0, Number(endTsSec || 0) * 1000 - Date.now());
    if (rem <= 0) return isEn() ? "Ended" : "انتهى";
    const s = Math.floor(rem / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const hms = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    return d > 0 ? `${d}d ${hms}` : hms;
  }

  function renderGiveawaysHub(liveData) {
    const grid = document.getElementById("giveawaysGrid");
    if (!grid) return;
    const gMeta = window.ECLIPSE_GUILD_DATA || gData || {};
    const list = (Array.isArray(liveData?.giveaways) && liveData.giveaways.length ? liveData.giveaways : null)
      || (Array.isArray(gMeta.giveaways) ? gMeta.giveaways : []);
    const en = isEn();

    const gwHead = document.getElementById("gwSectionTitle");
    const gwSub = document.getElementById("gwSectionDesc");
    if (gwHead) gwHead.textContent = en ? "Live Giveaways & Discord Drops" : "ركن القيفواي والسحوبات المباشرة";
    if (gwSub) {
      gwSub.textContent = en
        ? "Ongoing Nitro, VIP roles & game drops — enter with one click inside Discord #giveaways and track live countdowns right here!"
        : "سحوبات مستمرة على Nitro، رتب VIP، وهدايا ألعاب — اشترك بضغطة زر داخل غرفة القيفواي في ديسكورد وتابع العد التنازلي هنا لحظة بلحظة!";
    }

    if (!list.length) {
      grid.innerHTML = `<article class="gw-card gw-hub-standby">
        <div class="gw-card-top">
          <span class="gw-status-pill is-live">🎁 ${en ? "GIVEAWAYS HUB READY 24/7" : "غرفة القيفواي جاهزة 24/7"}</span>
          <span class="gw-host-pill">👑 steex.b1 &amp; Staff</span>
        </div>
        <h3>${en ? "🎁 Nitro Boosts, VIP Ranks &amp; Game Drops" : "🎁 سحوبات Nitro ورتب VIP وجوائز ألعاب"}</h3>
        <p>${en
          ? "Every server giveaway launched via /giveaway start appears automatically right here with real-time countdowns, participant counts, and verified winners!"
          : "أي قيفواي يُطلق داخل السيرفر بأمر /giveaway start يظهر هنا تلقائياً مع العد التنازلي المباشر، عدد المشاركين، والفائزين الموثّقين!"}</p>
        <div class="gw-req-row">
          <span class="gw-req-chip">🏆 ${en ? "Lurkr Level Filter Supported" : "يدعم شرط لفل Lurkr"}</span>
          <span class="gw-req-chip">🛡️ ${en ? "3-Day Anti-Alt Protection" : "حماية ضد الحسابات الوهمية"}</span>
          <span class="gw-req-chip">⚡ ${en ? "Instant Winner Roll" : "سحب فوري عشوائي"}</span>
        </div>
        <div class="gw-card-actions">
          <a href="${inviteUrl}" target="_blank" rel="noopener noreferrer" class="btn-kick-primary">${en ? "🎁 Join #giveaways in Discord ↗" : "🎁 ادخل لغرفة القيفواي في ديسكورد ↗"}</a>
        </div>
      </article>`;
      return;
    }

    grid.innerHTML = list.map(gw => {
      const ended = Boolean(gw.ended);
      const chLink = gw.channelId ? `https://discord.com/channels/${guildId}/${esc(gw.channelId)}` : inviteUrl;
      const winTxt = (gw.winnerNames && gw.winnerNames.length) ? gw.winnerNames.map(esc).join("، ") : (en ? "No entrants" : "لا يوجد");
      const reqs = [];
      if (gw.minLevel > 0) reqs.push(`<span class="gw-req-chip">🏆 Lurkr Lv.${gw.minLevel}+</span>`);
      if (gw.requiredRole) reqs.push(`<span class="gw-req-chip">🔒 ${esc(gw.requiredRole)}</span>`);
      return `<article class="gw-card${ended ? " is-ended" : " is-active"}">
        <div class="gw-card-top">
          <span class="gw-status-pill ${ended ? "is-ended" : "is-live"}">${ended ? (en ? "✅ ENDED" : "✅ انتهى السحب") : (en ? "🔴 LIVE GIVEAWAY" : "🔴 سحب شغّال الآن")}</span>
          <span class="gw-host-pill">👑 ${esc(gw.hostName || "ECLIPSE")}</span>
        </div>
        <h3>🎁 ${esc(gw.prize)}</h3>
        ${gw.description ? `<p class="gw-desc">${esc(gw.description)}</p>` : ""}
        <div class="gw-meta-grid">
          <div><span>${ended ? (en ? "🏆 Winner(s)" : "🏆 الفائز/ون") : (en ? "⏳ Ends In" : "⏳ ينتهي خلال")}</span><strong class="mono-num"${!ended ? ` data-gw-end="${Number(gw.endTs)}"` : ""}>${ended ? winTxt : fmtCountdownCompact(gw.endTs)}</strong></div>
          <div><span>👥 ${en ? "Entrants" : "المشاركون"}</span><strong class="mono-num">${Number(gw.entrantsCount || 0)}</strong></div>
          <div><span>🎯 ${en ? "Winners" : "الفائزون"}</span><strong class="mono-num">${Number(gw.winners || 1)}</strong></div>
        </div>
        ${reqs.length ? `<div class="gw-req-row">${reqs.join("")}</div>` : ""}
        <div class="gw-card-actions">
          <a href="${chLink}" target="_blank" rel="noopener noreferrer" class="${ended ? "btn-hero-secondary" : "btn-kick-primary"} btn-full">
            ${ended ? (en ? "View in Discord ↗" : "عرض في ديسكورد ↗") : (en ? "🎉 Enter in #giveaways ↗" : "🎉 اشترك الآن من ديسكورد ↗")}
          </a>
        </div>
      </article>`;
    }).join("");
  }

  function renderSecurityShield(liveData) {
    const grid = document.getElementById("securityShieldGrid");
    if (!grid) return;
    const gMeta = window.ECLIPSE_GUILD_DATA || gData || {};
    const sec = liveData?.security || gMeta.security || {};
    const en = isEn();
    const secHead = document.getElementById("secSectionTitle");
    const secSub = document.getElementById("secSectionDesc");
    if (secHead) secHead.textContent = en ? "Zero-Bypass Server & Bot Defense Shield" : "منظومة الحماية القصوى للسيرفر والبوت";
    if (secSub) {
      secSub.textContent = en
        ? "Strict numeric caps on all roles below the Bot, zero unauthorized bot injection or server invite ads, plus staff anti-spam & HTTPS/CSP web hardening."
        : "حدود رقمية صارمة على جميع الرتب تحت البوت، حظر تلقائي لإدخال البوتات وروابط السيرفرات الخارجية، ومقاومة السبام وهجمات الـ DDoS على مدار الساعة.";
    }

    const blockedCnt = Number(sec.incidentsBlocked || 0);
    const verLvl = esc(sec.verificationLevel || "MEDIUM");
    const cards = [
      {
        ico: "🤖",
        badge: en ? "GUILD OWNER ONLY" : "المالك الحقيقي فقط",
        title: en ? "Zero Bot Injection (Even Owner-Role!)" : "منع إدخال البوتات (حتى لحاملي رول الأونر)",
        desc: en
          ? "ONLY the true Guild Owner account can add bots. Anyone else — including holders of Owner, Founder, Managing Owner or Co-Owner roles — is immediately stripped & quarantined if they try."
          : "المعفى الوحيد هو مالك السيرفر الحقيقي فقط (Guild Owner ID) — أما أي عضو آخر ولو كان يملك رول Owner أو Founder أو Co-Owner يُمنع تماماً وتُسحب رتبه فوراً!",
        stat: "🟢 STRICT HIERARCHY • 0 BOTS",
      },
      {
        ico: "🔗",
        badge: en ? "ANTI-INVITE & WEBHOOK SHIELD" : "منع الروابط والويبهوك",
        title: en ? "Zero External Invites & Webhook Attacks" : "حظر دعوات السيرفرات وهجمات الـ Webhook",
        desc: en
          ? "Blocks external discord.gg invites (even obfuscated variants), phishing URLs, and rogue spamming Webhooks (auto-deleted immediately) for everyone below the true Guild Owner."
          : "حظر إرسال روابط سيرفرات خارجية أو مواقع ملغمة لأي عضو أو إداري غير مالك السيرفر، مع تدمير تلقائي لأي Webhook يحاول السبام أو @everyone!",
        stat: "🛡️ LOCKED • AUTO-PURGE",
      },
      {
        ico: "💣",
        badge: en ? "UPPER ADMIN RATE LIMITS" : "تشديد الإدارة العليا",
        title: en ? "Upper-Staff Anti-Nuke & Escalation Revert" : "ردع التخريب ومنع السبام عبر عدة قنوات",
        desc: en
          ? "Strict limits on channel/role deletions, bans, kicks, @everyone (max 1/10m for staff!), cross-channel bursts & automatic rollback on dangerous Admin/Role edits."
          : "حدود صارمة لحذف القنوات والرتب، البان الجماعي، @everyone (مرة واحدة/10د)، السبام عبر عدة قنوات، والتراجع التلقائي عن أي ترقية خطيرة.",
        stat: `⚡ VERIFICATION: ${verLvl}`,
      },
      {
        ico: "🛸",
        badge: en ? "PANIC SLOWMODE + BOT DDoS GUARD" : "درع السبام والديدوس",
        title: en ? "Server Panic Slowmode & Command Shield" : "درع الطوارئ التلقائي وحماية البوت والموقع",
        desc: en
          ? "Auto-enables 10s panic slowmode & HIGHEST verification during mass raids/spam so the server never collapses, guards slash commands against floods & enforces Netlify CSP/HSTS."
          : "يفعّل Slowmode طارئ وحماية HIGHEST تلقائياً عند أي هجوم سبام حتى لا يتدمر السيرفر، ويحمي أوامر البوت من السقوط والموقع بترويسات CSP & HSTS.",
        stat: en ? `🧱 LOGGED BLOCKS: ${blockedCnt}` : `🧱 تصديات مسجلة: ${blockedCnt}`,
      },
    ];

    grid.innerHTML = cards.map(c => `<article class="sec-shield-card">
      <div class="ssc-top">
        <span class="ssc-ico">${c.ico}</span>
        <span class="ssc-badge">${c.badge}</span>
      </div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="ssc-foot">${c.stat}</div>
    </article>`).join("");
  }

  function renderHomeRealPhotos() {
    const grid = document.getElementById("homeRealPhotosGrid");
    if (!grid) return;
    const en = isEn();
    const tEl = document.getElementById("realPhotosTitle");
    const sEl = document.getElementById("realPhotosSub");
    const btnEl = document.getElementById("viewAllRealPhotosBtn");
    if (tEl) tEl.textContent = en ? "Real-World Photography (Supercars, Cosmos & Esports)" : "فوطوات حقيقية من الواقع (سيارات، فضاء وبطولات)";
    if (sEl) sEl.textContent = en ? "Genuine high-resolution camera photographs — tap any photo for full-screen Lightbox or view all 34 in the Media Hub!" : "مختارات حقيقية بالكاميرا عالية الدقة — اضغط على أي صورة للتكبير في المعرض أو تصفّح الـ 34 صورة كاملة!";
    if (btnEl) btnEl.textContent = en ? "📸 Browse All 34 Real Photos & Wallpapers ↗" : "📸 استعراض كل الـ 34 صورة والخلفية HD ↗";

    const picks = [
      { src: "assets/real/porsche_gt3.webp", ar: "بورش 911 GT3 RS الحقيقية", en: "Porsche 911 GT3 RS", tag: "🏎️" },
      { src: "assets/real/nissan_gtr.webp", ar: "نيسان GT-R R35 السوداء", en: "Nissan GT-R R35", tag: "🛞" },
      { src: "assets/real/bugatti_chiron.webp", ar: "بوغاتي شيرون الخارقة", en: "Bugatti Chiron", tag: "⚡" },
      { src: "assets/real/mclaren_720s.webp", ar: "ماكلارين 720S", en: "McLaren 720S", tag: "🔥" },
      { src: "assets/real/lambo_aventador.webp", ar: "لامبورغيني أفينتادور S", en: "Lamborghini Aventador S", tag: "🐂" },
      { src: "assets/real/shibuya_night.webp", ar: "طوكيو شيبويا ليلاً (حقيقي)", en: "Tokyo Shibuya Night", tag: "🌃" },
      { src: "assets/real/aurora_alaska.webp", ar: "الشفق القطبي — ألاسكا", en: "Alaska Aurora Borealis", tag: "🌌" },
      { src: "assets/real/jwst_carina.webp", ar: "سديم كارينا — تلسكوب جيمس ويب", en: "JWST Carina Nebula", tag: "🔭" },
      { src: "assets/real/esports_arena.webp", ar: "مسرح بطولات الإيسبورتس", en: "Esports Pro Arena", tag: "🏆" },
      { src: "assets/real/eso_milkyway.webp", ar: "مجرة درب التبانة — مرصد ESO", en: "ESO Milky Way Laser", tag: "🌠" },
    ];
    grid.innerHTML = picks.map(p => {
      const ttl = en ? p.en : p.ar;
      return `<article class="real-photo-card" data-lightbox-src="${p.src}" data-lightbox-title="📸 ${ttl}" data-lightbox-group="home-real-photos">
        <img src="${p.src}" alt="${ttl}" loading="lazy" decoding="async" />
        <div class="rpc-overlay">
          <span>${p.tag} ${ttl}</span>
          <em>🔍</em>
        </div>
      </article>`;
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderStaffTeam();
    renderHallOfFame("");
    renderGiveawaysHub(null);
    renderSecurityShield(null);
    renderHomeRealPhotos();
    document.getElementById("hofSearch")?.addEventListener("input", (e) => renderHallOfFame(e.target.value));
    const handleHofInspect = (e) => {
      const card = e.target.closest?.("[data-hof-idx]");
      if (!card) return;
      const idx = Number(card.getAttribute("data-hof-idx"));
      if (hofRankedSnapshot[idx]) openHofInspectModal(hofRankedSnapshot[idx]);
    };
    document.getElementById("hofPodium")?.addEventListener("click", handleHofInspect);
    document.getElementById("hofList")?.addEventListener("click", handleHofInspect);
    const handleHofKey = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest?.("[data-hof-idx]");
        if (!card) return;
        e.preventDefault();
        const idx = Number(card.getAttribute("data-hof-idx"));
        if (hofRankedSnapshot[idx]) openHofInspectModal(hofRankedSnapshot[idx]);
      }
    };
    document.getElementById("hofPodium")?.addEventListener("keydown", handleHofKey);
    document.getElementById("hofList")?.addEventListener("keydown", handleHofKey);
    document.querySelectorAll("[data-hof-sort]").forEach(btn => {
      btn.addEventListener("click", () => {
        hofSort = btn.getAttribute("data-hof-sort") || "level";
        document.querySelectorAll("[data-hof-sort]").forEach(b => b.classList.toggle("active", b === btn));
        renderHallOfFame(document.getElementById("hofSearch")?.value || "");
      });
    });

    fetchLiveWidget(false);
    document.getElementById("dcRefreshBtn")?.addEventListener("click", () => fetchLiveWidget(true));
    window.__syncLiveDiscordLang = () => {
      lastRenderSig = "";
      if (lastWidget) renderWidget(lastWidget);
      renderHallOfFame(document.getElementById("hofSearch")?.value || "");
      renderGiveawaysHub(lastWidget);
      renderSecurityShield(lastWidget);
      renderHomeRealPhotos();
    };
    window.addEventListener("eclipse:widget", (ev) => {
      renderGiveawaysHub(ev.detail);
      renderSecurityShield(ev.detail);
    });
    window.addEventListener("eclipse:guildmeta", () => {
      renderHallOfFame(document.getElementById("hofSearch")?.value || "");
      renderGiveawaysHub(lastWidget);
      renderSecurityShield(lastWidget);
    });

    // Instant 1s polling on local bot server, 8s polling on Cloud Gist / Netlify CDN + 50ms ms-timer ticker!
    const isLocalHost = location.hostname === "127.0.0.1" || location.hostname === "localhost";
    const pollMs = isLocalHost ? 1000 : 8000;
    refreshTimer = setInterval(() => {
      if (!document.hidden) fetchLiveWidget(false);
    }, pollMs);
    msTickerTimer = setInterval(tickLiveClocks, 50);
    setInterval(() => {
      if (document.hidden) return;
      document.querySelectorAll("[data-gw-end]").forEach(el => {
        el.textContent = fmtCountdownCompact(el.getAttribute("data-gw-end"));
      });
    }, 1000);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        fetchLiveWidget(false);
        tickLiveClocks();
      }
    });
    window.addEventListener("beforeunload", () => {
      clearInterval(refreshTimer);
      clearInterval(msTickerTimer);
    });
  });
})();
