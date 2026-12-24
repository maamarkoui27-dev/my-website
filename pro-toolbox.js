// ECLIPSE EC — Super Toolbox & Global Floating Live Discord Side Dock (All Pages)
(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const guildId = cfg.guildId || "1348700932367454249";
  const inviteUrl = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";
  const WIDGET_URL = `https://discord.com/api/v10/guilds/${guildId}/widget.json`;

  const isEn = () => document.documentElement.lang === "en";
  const toast = (m) => window.__eclipseToast?.(m);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  async function copyTxt(t) {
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

  // Shared Discord voice provider (uses zero-429 __eclipseGetLiveVoice + embedded snapshot)
  let cachedWidget = null;
  let lastFetchTs = 0;

  async function getWidgetData(force = false) {
    if (!force && cachedWidget && Date.now() - lastFetchTs < 1500) return cachedWidget;
    try {
      if (typeof window.__eclipseGetLiveVoice === "function") {
        const data = await window.__eclipseGetLiveVoice(force);
        if (data) {
          cachedWidget = data;
          lastFetchTs = Date.now();
          return cachedWidget;
        }
      }
      if (window.ECLIPSE_GUILD_DATA?.voiceSnapshot) {
        cachedWidget = window.ECLIPSE_GUILD_DATA.voiceSnapshot;
        lastFetchTs = Date.now();
        return cachedWidget;
      }
      return cachedWidget;
    } catch (_) {
      return cachedWidget || window.ECLIPSE_GUILD_DATA?.voiceSnapshot || null;
    }
  }

  // ---- 1. Hero Live Side Card (visible immediately for new visitors!) ----
  function renderHeroLiveCard(data) {
    const box = document.getElementById("heroLivePanel");
    if (!box || !data) return;
    const channels = data.channels || [];
    const members = data.members || [];
    const inVc = members.filter(m => m.channel_id);
    const byCh = new Map();
    channels.forEach(c => byCh.set(c.id, { ...c, users: [] }));
    inVc.forEach(m => {
      if (!byCh.has(m.channel_id)) byCh.set(m.channel_id, { id: m.channel_id, name: "Voice", users: [] });
      byCh.get(m.channel_id).users.push(m);
    });
    const active = [...byCh.values()].filter(c => c.users.length > 0).sort((a, b) => b.users.length - a.users.length);

    const onEl = box.querySelector("#hlpOnline");
    const vcEl = box.querySelector("#hlpInVc");
    const listEl = box.querySelector("#hlpRooms");
    if (onEl) onEl.textContent = String(data.presence_count ?? members.length);
    if (vcEl) vcEl.textContent = String(inVc.length);
    if (!listEl) return;

    if (!active.length) {
      listEl.innerHTML = `<div class="hlp-empty">🌙 ${isEn() ? "Quiet right now — start the first VC!" : "السيرفر هادئ الآن — ادخل وافتح أول سهرة!"}</div>`;
      return;
    }

    // Show ALL active voice rooms & ALL members inside them (Owner, Staff, Members & Bots + live duration!)
    const nowMs = Date.now();
    listEl.innerHTML = active.map(ch => {
      const avs = ch.users.map(u =>
        `<img src="${esc(u.avatar_url)}" alt="${esc(u.username)}" title="${esc(u.username)}${u.is_bot ? " 🤖 BOT" : ""}" loading="lazy" width="28" height="28" onerror="this.onerror=null;this.src='assets/owner-emblem.webp'" />`
      ).join("");
      const names = ch.users.map(u => `${u.is_owner ? "👑 " : ""}${u.is_bot ? "🤖 " : ""}${esc(u.username)}`).join("، ");
      const priv = ch.private ? "🛡️ " : ch.locked ? "🔒 " : "";
      const roomSince = Number(ch.room_started_at || ch.users[0]?.vc_joined_at || data?.generatedAt || nowMs);
      const sec = Math.max(0, Math.floor((nowMs - roomSince) / 1000));
      const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
      const tStr = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      return `<a class="hlp-room" href="https://discord.com/channels/${guildId}/${esc(ch.id)}" target="_blank" rel="noopener noreferrer">
        <div class="hlp-room-top">
          <span class="hlp-rname"><span class="eq-bars sm" aria-hidden="true"><i></i><i></i><i></i></span>${priv}${esc(ch.name)}</span>
          <span class="hlp-rcnt mono-num" title="مدة الفويس">⏱️ <i data-hlp-since="${roomSince}">${tStr}</i> • ${ch.users.length}</span>
        </div>
        <div class="hlp-avs">${avs}</div>
        <div class="hlp-names">${names}</div>
      </a>`;
    }).join("");
  }

  // ---- 2. Floating Collapsible Live Discord Side Dock (All 4 Pages!) ----
  function initFloatingDock() {
    if (document.getElementById("liveSideDock")) return;
    const dock = document.createElement("aside");
    dock.id = "liveSideDock";
    dock.className = "live-side-dock";
    dock.innerHTML = `
      <button type="button" id="lsdToggle" class="lsd-fab" aria-expanded="false" aria-label="Live Discord Status">
        <span class="pulse-dot"></span>
        <span class="lsd-fab-txt"><strong id="lsdFabOn">—</strong> 🟢 • <strong id="lsdFabVc">—</strong> 🎧</span>
      </button>
      <div id="lsdDrawer" class="lsd-drawer" hidden>
        <div class="lsd-head">
          <div>
            <strong>🌑 ${isEn() ? "Server Right Now" : "شكون راه الآن في السيرفر؟"}</strong>
            <small id="lsdSub">ECLIPSE EC • Discord</small>
          </div>
          <button type="button" id="lsdClose" class="lsd-close" aria-label="Close">×</button>
        </div>
        <div id="lsdBody" class="lsd-body">
          <div class="hlp-empty">⏳ ${isEn() ? "Loading live rooms..." : "جاري تحميل حالة السيرفر..."}</div>
        </div>
        <div class="lsd-foot">
          <a href="${inviteUrl}" target="_blank" rel="noopener noreferrer" class="btn-kick-primary btn-full">${isEn() ? "Join Discord ↗" : "دخول السيرفر الآن ↗"}</a>
        </div>
      </div>
    `;
    document.body.appendChild(dock);

    const toggle = dock.querySelector("#lsdToggle");
    const closeBtn = dock.querySelector("#lsdClose");
    const drawer = dock.querySelector("#lsdDrawer");
    const setOpen = (open) => {
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      dock.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(drawer.hidden));
    closeBtn.addEventListener("click", () => setOpen(false));
    // Re-translate when language toggles
    window.__syncFloatingDockLang = () => {
      const hTitle = document.querySelector(".lsd-head strong");
      if (hTitle) hTitle.textContent = isEn() ? "🌑 Server Right Now" : "🌑 شكون راه الآن في السيرفر؟";
      const fBtn = document.querySelector(".lsd-foot a");
      if (fBtn) fBtn.textContent = isEn() ? "Join Discord ↗" : "دخول السيرفر الآن ↗";
      if (cachedWidget) {
        renderHeroLiveCard(cachedWidget);
        renderFloatingDock(cachedWidget);
      }
    };
  }

  function renderFloatingDock(data) {
    if (!data) return;
    const onEl = document.getElementById("lsdFabOn");
    const vcEl = document.getElementById("lsdFabVc");
    const body = document.getElementById("lsdBody");
    const channels = data.channels || [];
    const members = data.members || [];
    const inVc = members.filter(m => m.channel_id);
    if (onEl) onEl.textContent = String(data.presence_count ?? members.length);
    if (vcEl) vcEl.textContent = String(inVc.length);
    if (!body) return;

    const byCh = new Map();
    channels.forEach(c => byCh.set(c.id, { ...c, users: [] }));
    inVc.forEach(m => {
      if (!byCh.has(m.channel_id)) byCh.set(m.channel_id, { id: m.channel_id, name: "Voice", users: [] });
      byCh.get(m.channel_id).users.push(m);
    });
    const active = [...byCh.values()].filter(c => c.users.length > 0).sort((a, b) => b.users.length - a.users.length);
    const playing = members.filter(m => !m.is_bot && m.game?.name);
    const activeBots = members.filter(m => m.is_bot);
    const nowMs = Date.now();

    let html = "";
    if (active.length) {
      html += active.map(ch => {
        const users = ch.users.map(u => {
          const uSince = Number(u.vc_joined_at || data?.generatedAt || nowMs);
          const uSec = Math.max(0, Math.floor((nowMs - uSince) / 1000));
          const uh = Math.floor(uSec / 3600), um = Math.floor((uSec % 3600) / 60), us = uSec % 60;
          const ut = `${String(uh).padStart(2, "0")}:${String(um).padStart(2, "0")}:${String(us).padStart(2, "0")}`;
          return `<div class="lsd-user">
            <img src="${esc(u.avatar_url)}" alt="${esc(u.username)}" width="24" height="24" loading="lazy" onerror="this.onerror=null;this.src='assets/owner-emblem.webp'" />
            <span>${u.is_owner ? "👑 " : ""}${u.is_bot ? "🤖 " : ""}${esc(u.username)}</span>
            <small class="mono-num" data-hlp-since="${uSince}">${ut}</small>
            ${u.game?.name ? `<small>🎮 ${esc(u.game.name)}</small>` : ""}
          </div>`;
        }).join("");
        const ico = ch.private ? "🛡️" : ch.locked ? "🔒" : "🔊";
        return `<div class="lsd-room">
          <div class="lsd-rhead"><span>${ico} ${esc(ch.name)}</span><a href="https://discord.com/channels/${guildId}/${esc(ch.id)}" target="_blank" rel="noopener noreferrer">${isEn() ? "Join" : "ادخل"} ↗</a></div>
          <div class="lsd-users">${users}</div>
        </div>`;
      }).join("");
    } else {
      html += `<div class="hlp-empty">🌙 ${isEn() ? "No one in VC right now." : "ما كاين حتى واحد في الفويس الآن."}</div>`;
    }

    if (activeBots.length) {
      html += `<div class="lsd-sec-lbl">🤖 ${isEn() ? "Online Bots" : "البوتات المتواجدة"} (${activeBots.length})</div>`;
      html += activeBots.map(b => `<div class="lsd-play-row"><strong>🤖 ${esc(b.username)}</strong><span>${b.channel_id ? (isEn() ? "🔊 In Voice" : "🔊 في فويس") : (b.game?.name || (isEn() ? "Online" : "متّصل"))}</span></div>`).join("");
    }

    if (playing.length) {
      html += `<div class="lsd-sec-lbl">🎮 ${isEn() ? "Playing Now" : "يلعبوا الآن"}</div>`;
      html += playing.map(m => `<div class="lsd-play-row"><strong>${esc(m.username)}</strong><span>${esc(m.game.name)}</span></div>`).join("");
    }
    body.innerHTML = html;
  }

  async function syncLiveEverywhere(force = false) {
    const data = await getWidgetData(force);
    renderHeroLiveCard(data);
    renderFloatingDock(data);
  }

  // ---- 3. Crosshair Generator (Valorant Code + CS2 Console Command) ----
  function initCrosshair() {
    const svg = document.getElementById("xhSvg");
    if (!svg) return;
    const colEl = document.getElementById("xhColor");
    const lenEl = document.getElementById("xhLen");
    const thkEl = document.getElementById("xhThick");
    const gapEl = document.getElementById("xhGap");
    const dotEl = document.getElementById("xhDot");
    const bgEl = document.getElementById("xhBg");
    const outVal = document.getElementById("xhValCode");
    const outCs = document.getElementById("xhCsCode");
    const stage = document.getElementById("xhStage");

    const COLOR_VAL = { "#00ff88": 1, "#00ffff": 5, "#ffffff": 0, "#ff2e63": 7, "#facc15": 4 };

    function update() {
      const col = colEl.value;
      const len = Number(lenEl.value);
      const thk = Number(thkEl.value);
      const gap = Number(gapEl.value);
      const dot = dotEl.checked;
      if (stage) stage.style.background = bgEl.value;

      const cx = 60, cy = 60;
      svg.innerHTML = `
        <rect x="${cx - thk / 2}" y="${cy - gap - len}" width="${thk}" height="${len}" fill="${col}" />
        <rect x="${cx - thk / 2}" y="${cy + gap}" width="${thk}" height="${len}" fill="${col}" />
        <rect x="${cx - gap - len}" y="${cy - thk / 2}" width="${len}" height="${thk}" fill="${col}" />
        <rect x="${cx + gap}" y="${cy - thk / 2}" width="${len}" height="${thk}" fill="${col}" />
        ${dot ? `<circle cx="${cx}" cy="${cy}" r="${Math.max(1.2, thk * 0.65)}" fill="${col}" />` : ""}
      `;

      const vIdx = COLOR_VAL[col] ?? 1;
      const vCode = `0;P;c;${vIdx};h;0;d;${dot ? 1 : 0};z;${thk};0t;${thk};0l;${len};0o;${gap};0a;1;0f;0;1b;0`;
      const csCode = `cl_crosshairsize ${len}; cl_crosshairthickness ${thk}; cl_crosshairgap ${gap - 4}; cl_crosshairdot ${dot ? 1 : 0}; cl_crosshaircolor 5;`;
      if (outVal) outVal.value = vCode;
      if (outCs) outCs.value = csCode;
    }

    [colEl, lenEl, thkEl, gapEl, dotEl, bgEl].forEach(el => el.addEventListener("input", update));
    update();
    document.getElementById("xhCopyVal")?.addEventListener("click", async () => { await copyTxt(outVal.value); toast("✅ Valorant Crosshair Code Copied!"); });
    document.getElementById("xhCopyCs")?.addEventListener("click", async () => { await copyTxt(outCs.value); toast("✅ CS2 Crosshair Command Copied!"); });
  }

  // ---- 4. Discord Timestamp & Message Formatter ----
  function initTimestamps() {
    const dtEl = document.getElementById("tsDateTime");
    if (!dtEl) return;
    const styleEl = document.getElementById("tsStyle");
    const outEl = document.getElementById("tsOutput");
    const prevEl = document.getElementById("tsPreview");

    // Default to +2 hours from now
    const d0 = new Date(Date.now() + 2 * 3600000);
    d0.setMinutes(0, 0, 0);
    const pad = (n) => String(n).padStart(2, "0");
    dtEl.value = `${d0.getFullYear()}-${pad(d0.getMonth() + 1)}-${pad(d0.getDate())}T${pad(d0.getHours())}:${pad(d0.getMinutes())}`;

    function update() {
      const dt = new Date(dtEl.value);
      if (isNaN(dt.getTime())) return;
      const unix = Math.floor(dt.getTime() / 1000);
      const st = styleEl.value;
      outEl.value = `<t:${unix}:${st}>`;
      prevEl.textContent = dt.toLocaleString(isEn() ? "en-GB" : "ar-DZ", { dateStyle: "medium", timeStyle: "short" });
    }
    dtEl.addEventListener("input", update);
    styleEl.addEventListener("change", update);
    update();
    document.getElementById("tsCopyBtn")?.addEventListener("click", async () => { await copyTxt(outEl.value); toast("✅ Discord Timestamp Copied!"); });

    document.querySelectorAll("[data-fmt-wrap]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const inp = document.getElementById("fmtInput");
        const val = (inp?.value || "ECLIPSE EC").trim();
        const wrap = btn.getAttribute("data-fmt-wrap");
        const out = wrap === "quote" ? `> ${val}` : wrap === "h1" ? `# ${val}` : `${wrap}${val}${wrap}`;
        await copyTxt(out);
        toast(`✅ Copied: ${out.slice(0, 32)}`);
      });
    });
  }

  // ---- 5. Fancy Nickname & Clan Tag Styler ----
  const BOLD_MAP = (ch) => {
    const c = ch.charCodeAt(0);
    if (c >= 65 && c <= 90) return String.fromCodePoint(0x1D400 + (c - 65));
    if (c >= 97 && c <= 122) return String.fromCodePoint(0x1D41A + (c - 97));
    if (c >= 48 && c <= 57) return String.fromCodePoint(0x1D7CE + (c - 48));
    return ch;
  };
  const SCRIPT_MAP = (ch) => {
    const c = ch.charCodeAt(0);
    if (c >= 65 && c <= 90) return String.fromCodePoint(0x1D4D0 + (c - 65));
    if (c >= 97 && c <= 122) return String.fromCodePoint(0x1D4EA + (c - 97));
    return ch;
  };

  function initNickStyler() {
    const inp = document.getElementById("nickInput");
    const grid = document.getElementById("nickResults");
    if (!inp || !grid) return;

    function render() {
      const base = (inp.value || "Eclipse").trim();
      const bold = [...base].map(BOLD_MAP).join("");
      const script = [...base].map(SCRIPT_MAP).join("");
      const styles = [
        `𝐄𝐂 | ${bold}`,
        `『EC』${base}`,
        `🌑・${base}`,
        `⚡ ${script} ᵃˡᵍ`,
        `【 ${bold} 】`,
        `꧁༒ ${base} ༒꧂`,
      ];
      grid.innerHTML = styles.map(s => `<button type="button" class="nick-chip">${esc(s)}</button>`).join("");
      grid.querySelectorAll(".nick-chip").forEach(b => {
        b.addEventListener("click", async () => { await copyTxt(b.textContent); toast(`✅ ${b.textContent}`); });
      });
    }
    inp.addEventListener("input", render);
    render();
  }

  // ---- 6. Study & Gaming Break Pomodoro Timer ----
  function initPomodoro() {
    const disp = document.getElementById("pomoTime");
    if (!disp) return;
    const startBtn = document.getElementById("pomoStartBtn");
    const resetBtn = document.getElementById("pomoResetBtn");
    const lbl = document.getElementById("pomoLabel");
    let total = 25 * 60, left = total, timer = 0, running = false;

    const paint = () => {
      const m = String(Math.floor(left / 60)).padStart(2, "0");
      const s = String(left % 60).padStart(2, "0");
      disp.textContent = `${m}:${s}`;
    };
    const stop = () => { running = false; clearInterval(timer); startBtn.textContent = isEn() ? "▶ Start" : "▶ ابدأ"; };

    startBtn.addEventListener("click", () => {
      if (running) { stop(); return; }
      running = true;
      startBtn.textContent = isEn() ? "⏸ Pause" : "⏸ إيقاف مؤقت";
      timer = setInterval(() => {
        left--;
        paint();
        if (left <= 0) {
          stop();
          left = total;
          paint();
          window.__eclipseConfetti?.();
          toast(isEn() ? "⏰ Time's up! Take a break!" : "⏰ انتهى الوقت! خذ استراحة!");
        }
      }, 1000);
    });
    resetBtn.addEventListener("click", () => { stop(); left = total; paint(); });
    document.querySelectorAll("[data-pomo-min]").forEach(btn => {
      btn.addEventListener("click", () => {
        stop();
        total = Number(btn.getAttribute("data-pomo-min")) * 60;
        left = total;
        if (lbl) lbl.textContent = btn.textContent;
        paint();
      });
    });
    paint();
  }

  // ---- 7. Quick Edge Ping Tester ----
  function initPingTest() {
    const btn = document.getElementById("pingTestBtn");
    if (!btn) return;
    const out = document.getElementById("pingResultVal");
    const tip = document.getElementById("pingResultTip");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      if (out) out.textContent = "...";
      const samples = [];
      for (let i = 0; i < 3; i++) {
        const t0 = performance.now();
        try {
          await fetch(`https://discord.com/api/v10/invites/Xsfa9tuRNf?v=${Date.now()}`, { cache: "no-store" });
          samples.push(Math.round(performance.now() - t0));
        } catch (_) {}
      }
      btn.disabled = false;
      if (!samples.length) {
        if (out) out.textContent = "—";
        if (tip) tip.textContent = isEn() ? "⚠️ Unreachable (check internet / CORS)." : "⚠️ تعذّر القياس (تحقق من الاتصال بالإنترنت).";
        return;
      }
      const avg = Math.round(samples.reduce((a, b) => a + b, 0) / samples.length);
      if (out) out.textContent = `${avg} ms`;
      if (tip) {
        tip.textContent = avg < 80
          ? "🟢 ممتاز جداً للرانك والبث!"
          : avg < 140
            ? "🟡 جيد ومناسب لكل الألعاب (يفضّل EU West / Paris / Madrid)"
            : "🔴 مرتفع شوية — جرب سلك LAN أو إغلاق التحميلات.";
      }
    });
  }

  // ---- 8. Keyboard Shortcuts Cheatsheet (? key) ----
  let kbModal = null;
  function toggleShortcuts() {
    if (!kbModal) {
      kbModal = document.createElement("div");
      kbModal.className = "cmdk-backdrop";
      kbModal.hidden = true;
      kbModal.innerHTML = `
        <div class="qr-dialog" role="dialog" aria-modal="true" style="max-width:420px;text-align:start;">
          <button type="button" class="qr-close" id="kbCloseBtn" aria-label="Close">×</button>
          <div class="qr-badge">⌨️ SHORTCUTS</div>
          <h3 style="margin-bottom:12px;">${isEn() ? "Keyboard Shortcuts" : "اختصارات لوحة المفاتيح"}</h3>
          <div class="kb-list">
            <div><kbd>Ctrl + K</kbd><span>${isEn() ? "Quick Search Palette" : "البحث السريع في الموقع"}</span></div>
            <div><kbd>Alt + 1..6</kbd><span>${isEn() ? "Switch Pages" : "التنقل بين الصفحات الـ 6"}</span></div>
            <div><kbd>/</kbd><span>${isEn() ? "Focus Game Search" : "التركيز على بحث الألعاب"}</span></div>
            <div><kbd>?</kbd><span>${isEn() ? "Toggle This Guide" : "إظهار/إخفاء هذه القائمة"}</span></div>
            <div><kbd>Esc</kbd><span>${isEn() ? "Close Popups" : "إغلاق أي نافذة"}</span></div>
          </div>
        </div>`;
      document.body.appendChild(kbModal);
      kbModal.addEventListener("click", (e) => { if (e.target === kbModal) kbModal.hidden = true; });
      kbModal.querySelector("#kbCloseBtn").addEventListener("click", () => kbModal.hidden = true);
    }
    kbModal.hidden = !kbModal.hidden;
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "?" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
      toggleShortcuts();
    } else if (e.key === "Escape" && kbModal && !kbModal.hidden) {
      kbModal.hidden = true;
    }
  });

  // ---- 9. Daily Aim Warmup Checklist + Discord Event Announcement Generator ----
  function initBonusTools() {
    // Warmup Checklist persistence
    const box = document.getElementById("warmupList");
    if (box) {
      let done = {};
      try { done = JSON.parse(localStorage.getItem("eclipse_warmup") || "{}"); } catch (_) {}
      const pctEl = document.getElementById("warmupPct");
      const sync = () => {
        const cbs = box.querySelectorAll('input[type="checkbox"]');
        let cnt = 0;
        cbs.forEach(c => { c.checked = !!done[c.dataset.wm]; if (c.checked) cnt++; });
        if (pctEl) pctEl.textContent = `${cnt} / ${cbs.length}`;
        if (cnt === cbs.length && cbs.length > 0 && window._wmWasFull !== true) {
          window._wmWasFull = true;
          window.__eclipseConfetti?.();
        } else if (cnt < cbs.length) window._wmWasFull = false;
      };
      box.querySelectorAll('input[type="checkbox"]').forEach(c => {
        c.addEventListener("change", () => {
          done[c.dataset.wm] = c.checked;
          try { localStorage.setItem("eclipse_warmup", JSON.stringify(done)); } catch (_) {}
          sync();
        });
      });
      sync();
    }

    // Discord Event Announcement Post Copier
    const annBtn = document.getElementById("annCopyBtn");
    if (annBtn) {
      annBtn.addEventListener("click", async () => {
        const t = (document.getElementById("annTitle")?.value || "ECLIPSE EC Cup 5v5").trim();
        const tm = (document.getElementById("annTime")?.value || "Friday 21:00 DZ").trim();
        const pr = (document.getElementById("annPrize")?.value || "Champion Role").trim();
        const msg = isEn()
          ? `📢 **${t}**\n⏰ **Time:** ${tm}\n🏆 **Prize / Details:** ${pr}\n🔊 **Room:** 📢・𝑬𝒗𝒆𝒏𝒕-𝑯𝒂𝒍𝒍 | الفعاليات\n@here — See you there! 🌑\nhttps://discord.gg/Xsfa9tuRNf`
          : `📢 **${t}**\n⏰ **الموعد:** ${tm}\n🏆 **الجائزة / التفاصيل:** ${pr}\n🔊 **الروم:** 📢・𝑬𝒗𝒆𝒏𝒕-𝑯𝒂𝒍𝒍 | الفعاليات\n@here — كونوا في الموعد! 🌑\nhttps://discord.gg/Xsfa9tuRNf`;
        await copyTxt(msg);
        toast(isEn() ? "✅ Event announcement copied!" : "✅ تم نسخ إعلان الفعالية جاهز لـ #server-news!");
      });
    }

    // Squad / Clan Name Generator
    const clanBtn = document.getElementById("genClanBtn");
    const clanGrid = document.getElementById("clanNamesGrid");
    if (clanBtn && clanGrid) {
      const A = ["Eclipse", "Shadow", "Lunar", "Nova", "Phantom", "Vortex", "Crimson", "Obsidian", "Night", "Apex", "Solaris", "Ghost", "Astral", "Velvet"];
      const B = ["Squad", "Legion", "Syndicate", "Wolves", "Raiders", "Reapers", "Vanguard", "Order", "Pulse", "Rifters", "Kings", "Force", "Crew", "Unit"];
      const P = ["『EC』", "⚡", "🌑", "👑", "🔥", "⚔️"];
      const gen = () => {
        const used = new Set();
        const items = [];
        while (items.length < 6) {
          const nm = `${P[Math.floor(Math.random() * P.length)]} ${A[Math.floor(Math.random() * A.length)]} ${B[Math.floor(Math.random() * B.length)]}`;
          if (!used.has(nm)) { used.add(nm); items.push(nm); }
        }
        clanGrid.innerHTML = items.map(x => `<button type="button" class="nick-chip">${esc(x)}</button>`).join("");
        clanGrid.querySelectorAll(".nick-chip").forEach(b => {
          b.addEventListener("click", async () => { await copyTxt(b.textContent); toast(`✅ ${b.textContent}`); });
        });
      };
      clanBtn.addEventListener("click", gen);
      gen();
    }
  }

  // ---- 10. Clean Azkar / Quiet Reflection Strip inside Quran Card ----
  function initZikrPill() {
    const qCard = document.getElementById("quranCard");
    if (!qCard || document.getElementById("zikrStrip")) return;
    const AZKAR = [
      "سبحان الله وبحمده، سبحان الله العظيم 🤍",
      "أستغفر الله العظيم وأتوب إليه 🌙",
      "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد ✨",
      "اللهم صلّ وسلّم على نبينا محمد ﷺ 🌿",
      "حافظ على صلاتك قبل أي قيم — الفلاح في طاعة الله 🕌",
      "لا حول ولا قوة إلا بالله العلي العظيم 💫",
    ];
    let idx = Math.floor(Math.random() * AZKAR.length);
    const bar = document.createElement("div");
    bar.id = "zikrStrip";
    bar.className = "zikr-strip";
    bar.innerHTML = `<span id="zikrText">${AZKAR[idx]}</span><button type="button" id="zikrNextBtn" title="ذكر آخر" aria-label="Next Zikr">↻</button>`;
    qCard.appendChild(bar);
    bar.querySelector("#zikrNextBtn").addEventListener("click", () => {
      idx = (idx + 1) % AZKAR.length;
      bar.querySelector("#zikrText").textContent = AZKAR[idx];
    });
  }

  // ---- 11. Unified Pro Suite Tabs + Auto-Hash Routing ----
  const HASH_TO_TAB = {
    "#tools": "tab-squad",
    "#bio-builder": "tab-bio",
    "#esports-lab": "tab-esports",
    "#arena-tools": "tab-esports",
    "#super-tools": "tab-aim",
  };
  function openSuiteTab(tabId) {
    const btns = document.querySelectorAll(".suite-tab");
    const panes = document.querySelectorAll(".suite-pane");
    if (!btns.length || !panes.length) return;
    btns.forEach(b => b.classList.toggle("active", b.dataset.suiteTab === tabId));
    panes.forEach(p => {
      const show = p.id === tabId;
      p.hidden = !show;
      p.classList.toggle("active", show);
    });
  }
  window.__openSuiteTab = openSuiteTab;

  function initSuiteTabs() {
    const btns = document.querySelectorAll(".suite-tab");
    if (!btns.length) return;
    btns.forEach(b => {
      b.addEventListener("click", () => openSuiteTab(b.dataset.suiteTab));
    });
    const syncFromHash = () => {
      const h = location.hash;
      if (HASH_TO_TAB[h]) {
        openSuiteTab(HASH_TO_TAB[h]);
        setTimeout(() => document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" }), 60);
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    if (HASH_TO_TAB[location.hash]) syncFromHash();
  }

  // ---- 12. Gaming DNS Copy Chips ----
  function initDnsCopy() {
    document.querySelectorAll("[data-dns]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-dns");
        await copyTxt(val);
        toast(isEn() ? `✅ Copied DNS: ${val}` : `✅ تم نسخ DNS: ${val}`);
      });
    });
  }

  // ---- 13. Interactive Visitor Achievements Tracker ----
  function initAchievements() {
    const grid = document.getElementById("achGrid");
    if (!grid) return;
    const scoreEl = document.getElementById("achScoreTxt");
    let unlocked = {};
    try { unlocked = JSON.parse(localStorage.getItem("eclipse_ach") || "{}"); } catch (_) {}

    const paint = () => {
      const items = grid.querySelectorAll(".ach-item");
      let cnt = 0;
      items.forEach(it => {
        const ok = !!unlocked[it.dataset.ach];
        it.classList.toggle("is-unlocked", ok);
        if (ok) cnt++;
      });
      if (scoreEl) scoreEl.textContent = `${cnt} / ${items.length}`;
    };

    const unlock = (key) => {
      if (unlocked[key]) return;
      unlocked[key] = 1;
      try { localStorage.setItem("eclipse_ach", JSON.stringify(unlocked)); } catch (_) {}
      paint();
      if (Object.keys(unlocked).length === 6) window.__eclipseConfetti?.();
    };

    // Wire triggers across the page
    document.getElementById("dcRefreshBtn")?.addEventListener("click", () => unlock("radar"));
    document.getElementById("reflexPad")?.addEventListener("pointerdown", () => unlock("reflex"));
    document.getElementById("xhCopyVal")?.addEventListener("click", () => unlock("xh"));
    document.getElementById("xhCopyCs")?.addEventListener("click", () => unlock("xh"));
    document.getElementById("spinWheelBtn")?.addEventListener("click", () => unlock("wheel"));
    document.getElementById("copyLfgBtn")?.addEventListener("click", () => unlock("lfg"));
    document.getElementById("copyBioBtn")?.addEventListener("click", () => unlock("lfg"));
    document.getElementById("copyInviteBtn")?.addEventListener("click", () => unlock("share"));
    document.getElementById("shareSiteBtn")?.addEventListener("click", () => unlock("share"));

    // Unlock "radar" when visitor sees Live Discord Radar or clicks refresh
    const radarEl = document.getElementById("live-discord");
    if (radarEl && "IntersectionObserver" in window) {
      const rio = new IntersectionObserver((entries, obs) => {
        if (entries.some(en => en.isIntersecting)) {
          unlock("radar");
          obs.disconnect();
        }
      }, { threshold: 0.2 });
      rio.observe(radarEl);
    }
    paint();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFloatingDock();
    if (window.__eclipseWidgetData) {
      cachedWidget = window.__eclipseWidgetData;
      lastFetchTs = Date.now();
      renderHeroLiveCard(cachedWidget);
      renderFloatingDock(cachedWidget);
    } else {
      syncLiveEverywhere(false);
    }
    window.addEventListener("eclipse:widget", (e) => {
      if (!e.detail) return;
      cachedWidget = e.detail;
      lastFetchTs = Date.now();
      renderHeroLiveCard(cachedWidget);
      renderFloatingDock(cachedWidget);
    });
    // Live 1s ticker for Hero Live Panel & Floating Side Dock timestamps
    setInterval(() => {
      if (document.hidden) return;
      const now = Date.now();
      document.querySelectorAll("[data-hlp-since]").forEach(el => {
        const s0 = Number(el.getAttribute("data-hlp-since"));
        if (!s0) return;
        const sec = Math.max(0, Math.floor((now - s0) / 1000));
        const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
        el.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      });
    }, 1000);
    // Subpages without live-discord.js refresh cleanly every 2s (no forced API burst)
    if (!document.getElementById("dcActiveVcs")) {
      setInterval(() => { if (!document.hidden) syncLiveEverywhere(false); }, 2000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) syncLiveEverywhere(false); });
    }
    initZikrPill();
    initSuiteTabs();
    initDnsCopy();
    initAchievements();
    initCrosshair();
    initTimestamps();
    initNickStyler();
    initPomodoro();
    initPingTest();
    initBonusTools();
  });
})();
