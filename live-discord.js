// ECLIPSE EC — Live Discord Server Radar (Zero-truncation Voice Channels, ALL Member Levels Leaderboard & Staff Team)
(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const gData = window.ECLIPSE_GUILD_DATA || { staff: [], topXp: [], allLevels: [] };
  const guildId = cfg.guildId || "1348700932367454249";
  const inviteUrl = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";
  const WIDGET_URL = `https://discord.com/api/v10/guilds/${guildId}/widget.json`;

  const isEn = () => document.documentElement.lang === "en";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lastWidget = null;
  let refreshTimer = 0;
  let prevVcUsers = null; // tracks who was already in VC to highlight instant joins!

  function statusClass(st) {
    if (st === "online") return "st-online";
    if (st === "idle") return "st-idle";
    if (st === "dnd") return "st-dnd";
    return "st-offline";
  }

  function renderWidget(data) {
    const activeWrap = document.getElementById("dcActiveVcs");
    const emptyWrap = document.getElementById("dcEmptyVcs");
    const onlineStrip = document.getElementById("dcOnlineStrip");
    const onlineEl = document.getElementById("dcStatOnline");
    const inVcEl = document.getElementById("dcStatInVc");
    const vcCntEl = document.getElementById("dcStatVcs");
    const updEl = document.getElementById("dcLastUpdate");
    if (!activeWrap) return;

    const channels = Array.isArray(data?.channels) ? data.channels : [];
    const members = Array.isArray(data?.members) ? data.members : [];
    const inVcMembers = members.filter(m => m.channel_id);

    // Group EVERY member by channel_id — zero truncation!
    const byCh = new Map();
    channels.forEach(c => byCh.set(c.id, { ...c, users: [] }));
    inVcMembers.forEach(m => {
      if (!byCh.has(m.channel_id)) byCh.set(m.channel_id, { id: m.channel_id, name: "Voice Room", users: [] });
      byCh.get(m.channel_id).users.push(m);
    });

    const activeChs = [...byCh.values()].filter(c => c.users.length > 0).sort((a, b) => b.users.length - a.users.length);
    const emptyChs = [...byCh.values()].filter(c => c.users.length === 0);

    if (onlineEl) onlineEl.textContent = String(data?.presence_count ?? members.length);
    if (inVcEl) inVcEl.textContent = String(inVcMembers.length);
    if (vcCntEl) vcCntEl.textContent = String(channels.length);

    const heroInVc = document.getElementById("heroInVcCount");
    if (heroInVc) heroInVc.textContent = String(inVcMembers.length);

    // Detect newly joined VC members for instant highlighting ("لي يدخل تبان ديراكت")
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
          window.__eclipseToast?.(
            isEn() ? `🎧 ${first.username} joined ${rName}!` : `🎧 ${first.username} دخل الآن إلى ${rName}!`,
            3000
          );
        }
      }
    }
    prevVcUsers = curIds;

    if (updEl) {
      const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      updEl.textContent = isEn() ? `Live • ${nowStr}` : `مباشر • ${nowStr}`;
    }

    // Active Voice Rooms — shows 100% of everyone inside every room!
    if (activeChs.length) {
      activeWrap.innerHTML = activeChs.map(ch => {
        const usersHtml = ch.users.map(u => {
          const av = esc(u.avatar_url || "https://cdn.discordapp.com/embed/avatars/0.png");
          const nm = esc(u.username || "Member");
          const isNew = newlyJoined.has(u.id || u.username);
          const flagsRaw = (u.self_stream ? "📺" : "") + (u.self_video ? "📷" : "") + (u.self_mute || u.mute ? "🔇" : "") + (u.self_deaf || u.deaf ? "🔕" : "");
          const flagsHtml = flagsRaw ? '<span class="dc-flags">' + flagsRaw + "</span>" : "";
          const newHtml = isNew ? '<span class="new-vc-tag">NEW</span>' : "";
          const game = u.game?.name ? '<small class="dc-user-game">🎮 ' + esc(u.game.name) + "</small>" : "";
          return `<div class="dc-vc-user${isNew ? " is-new" : ""}">
            <div class="dc-av-wrap">
              <img src="${av}" alt="${nm}" loading="lazy" width="34" height="34" />
              <span class="dc-st-dot ${statusClass(u.status)}"></span>
            </div>
            <div class="dc-user-info">
              <span class="dc-user-name">${nm} ${newHtml}${flagsHtml}</span>
              ${game}
            </div>
          </div>`;
        }).join("");

        const lockBadge = ch.locked ? `<span class="dc-lock-tag" title="${isEn() ? "Broadcast / Staff room" : "روم بث / إدارة"}">🔒</span>` : "";
        return `<article class="dc-vc-card is-active">
          <div class="dc-vc-head">
            <div class="dc-vc-title">
              <span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
              <strong>${lockBadge}${esc(ch.name)}</strong>
            </div>
            <span class="dc-vc-count">${ch.users.length} 🎧</span>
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

    if (emptyWrap) {
      emptyWrap.innerHTML = emptyChs.map(ch =>
        `<a href="https://discord.com/channels/${guildId}/${esc(ch.id)}" target="_blank" rel="noopener noreferrer" class="dc-empty-chip">${esc(ch.name)}</a>`
      ).join("");
    }

    // Online members strip — shows ALL online members (no .slice(0, 24) cutoff!)
    if (onlineStrip) {
      const sorted = [...members].sort((a, b) => (b.channel_id ? 2 : 0) - (a.channel_id ? 2 : 0) || (b.game ? 1 : 0) - (a.game ? 1 : 0));
      onlineStrip.innerHTML = sorted.map(u => {
        const av = esc(u.avatar_url || "https://cdn.discordapp.com/embed/avatars/0.png");
        const nm = esc(u.username || "Member");
        const tag = u.channel_id ? (isEn() ? "🎧 In Voice" : "🎧 في فويس") : (u.game?.name ? `🎮 ${esc(u.game.name)}` : "");
        return `<div class="dc-online-chip" title="${nm}${tag ? " • " + tag : ""}">
          <div class="dc-av-wrap sm">
            <img src="${av}" alt="${nm}" loading="lazy" width="28" height="28" />
            <span class="dc-st-dot ${statusClass(u.status)}"></span>
          </div>
          <div class="dc-oc-txt">
            <strong>${nm}</strong>
            ${tag ? `<span>${tag}</span>` : ""}
          </div>
        </div>`;
      }).join("");
    }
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
      if (refreshBtn) setTimeout(() => refreshBtn.classList.remove("spinning"), 350);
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

  // Full Members Levels Leaderboard (ALL leveled members + Podium + Search!)
  function renderHallOfFame(filterQuery = "") {
    const podium = document.getElementById("hofPodium");
    const list = document.getElementById("hofList");
    const metaEl = document.getElementById("hofMeta");
    const levels = (gData.allLevels && gData.allLevels.length) ? gData.allLevels : (gData.topXp || []);
    if (!podium || !levels.length) return;

    const top = levels.slice(0, 3);
    const order = [top[1], top[0], top[2]].filter(Boolean);
    const ranks = top.length >= 3 ? [2, 1, 3] : [1, 2, 3];

    podium.innerHTML = order.map((m, idx) => {
      const rk = ranks[idx];
      const crown = rk === 1 ? "👑" : rk === 2 ? "🥈" : "🥉";
      const nextXp = m.nextXp || Math.max(100, m.level * 100);
      const pct = typeof m.pct === "number" ? m.pct : Math.min(100, Math.round((m.xp / nextXp) * 100));
      return `<div class="hof-spot place-${rk}">
        <div class="hof-crown">${crown}</div>
        <div class="hof-av"><img src="${esc(m.avatar)}" alt="${esc(m.name)}" loading="lazy" width="76" height="76" /></div>
        <strong>${esc(m.name)}</strong>
        ${m.role ? `<span class="hof-role" style="--rc:${esc(m.roleCol || "#a78bfa")}">${esc(m.role)}</span>` : ""}
        <span class="hof-lvl">Lv.${m.level} • ${m.xp}/${nextXp} XP</span>
        <div class="hof-xp-track"><div class="hof-xp-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join("");

    if (metaEl) {
      metaEl.textContent = isEn()
        ? `${levels.length} Ranked Members • Updated ${gData.updatedAt || "recently"}`
        : `${levels.length} عضو مصنّف • آخر تحديث: ${gData.updatedAt || "حديثاً"}`;
    }

    if (list) {
      const q = filterQuery.trim().toLowerCase();
      const rows = levels.map((m, i) => ({ m, rank: i + 1 })).filter(({ m }) =>
        !q || (m.name || "").toLowerCase().includes(q) || (m.username || "").toLowerCase().includes(q) || (m.role || "").toLowerCase().includes(q)
      );
      if (!rows.length) {
        list.innerHTML = `<div class="games-empty">${isEn() ? "No matching member found." : "لا يوجد عضو مطابق للبحث."}</div>`;
        return;
      }
      list.innerHTML = rows.map(({ m, rank }) => {
        const nextXp = m.nextXp || Math.max(100, m.level * 100);
        const pct = typeof m.pct === "number" ? m.pct : Math.min(100, Math.round((m.xp / nextXp) * 100));
        const badge = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;
        return `<div class="hof-row${rank <= 3 ? " is-top3" : ""}">
          <span class="hof-num">${badge}</span>
          <img src="${esc(m.avatar)}" alt="${esc(m.name)}" loading="lazy" width="38" height="38" />
          <div class="hof-user-col">
            <div class="hof-user-line">
              <strong>${esc(m.name)}</strong>
              ${m.role ? `<span class="hof-role sm" style="--rc:${esc(m.roleCol || "#a78bfa")}">${esc(m.role)}</span>` : ""}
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

  document.addEventListener("DOMContentLoaded", () => {
    renderStaffTeam();
    renderHallOfFame("");
    document.getElementById("hofSearch")?.addEventListener("input", (e) => renderHallOfFame(e.target.value));
    fetchLiveWidget(false);
    document.getElementById("dcRefreshBtn")?.addEventListener("click", () => fetchLiveWidget(true));
    window.__syncLiveDiscordLang = () => {
      if (lastWidget) renderWidget(lastWidget);
      renderHallOfFame(document.getElementById("hofSearch")?.value || "");
    };
    // Fast 5s polling on HTTP (reads local bot live-state.json at zero API cost) or 30s fallback
    const pollMs = location.protocol.startsWith("http") ? 5000 : 30000;
    refreshTimer = setInterval(() => {
      if (!document.hidden) fetchLiveWidget(false);
    }, pollMs);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) fetchLiveWidget();
    });
    window.addEventListener("beforeunload", () => clearInterval(refreshTimer));
  });
})();
