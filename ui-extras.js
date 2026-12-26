// ECLIPSE EC — Shared Theme Accent & Auto-Cycle Engine, Ribbon, GPU Stars Engine & Nav Polish
(function () {
  const THEMES = ["purple", "kick", "cyan", "gold", "crimson", "sakura", "emerald"];
  const THEME_LABELS = {
    purple: "إكليبس",
    kick: "كيك",
    cyan: "سيان",
    gold: "ذهبي",
    crimson: "قرمزي",
    sakura: "ساكورا",
    emerald: "زمردي",
  };
  const THEME_LABELS_EN = {
    purple: "Eclipse Purple",
    kick: "Kick Neon",
    cyan: "Cosmic Cyan",
    gold: "Royal Gold",
    crimson: "Crimson Red",
    sakura: "Sakura Pink",
    emerald: "Emerald",
  };
  const THEME_HEX = {
    purple: "#8b5cf6",
    kick: "#53fc18",
    cyan: "#06b6d4",
    gold: "#f59e0b",
    crimson: "#f43f5e",
    sakura: "#ec4899",
    emerald: "#10b981",
  };
  const THEME_RGB = {
    purple: "196, 181, 253",
    kick: "134, 239, 172",
    cyan: "103, 232, 249",
    gold: "253, 224, 71",
    crimson: "253, 164, 175",
    sakura: "249, 168, 212",
    emerald: "110, 231, 183",
  };
  const SPEED_MS = { turbo: 850, fast: 1400, normal: 2600, slow: 5000 };
  const SPEED_ORDER = ["fast", "turbo", "normal", "slow"];
  const SPEED_TEXT = { turbo: "3x", fast: "2x", normal: "1x", slow: "0.5x" };

  let currentTheme = "purple";
  let autoEnabled = true;
  let speedKey = "fast";
  let autoTimer = 0;

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function syncThemeControls() {
    const en = document.documentElement.lang === "en";
    document.documentElement.setAttribute("data-theme-auto", autoEnabled ? "on" : "off");

    document.querySelectorAll(".theme-dot").forEach(btn => {
      const active = btn.getAttribute("data-theme-btn") === currentTheme;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-theme-auto-btn]").forEach(btn => {
      btn.classList.toggle("is-on", autoEnabled);
      btn.setAttribute("aria-pressed", String(autoEnabled));
      btn.title = en
        ? (autoEnabled ? "Auto Color Cycle: ON (Click to pause)" : "Auto Color Cycle: OFF (Click to enable)")
        : (autoEnabled ? "التبديل التلقائي للألوان: شغال (اضغط للإيقاف)" : "التبديل التلقائي للألوان: متوقف (اضغط للتشغيل)");
      const lbl = btn.querySelector(".tab-auto-lbl");
      if (lbl) lbl.textContent = en ? (autoEnabled ? "Auto" : "Fixed") : (autoEnabled ? "تلقائي" : "ثابت");
    });

    document.querySelectorAll("[data-theme-speed-btn]").forEach(btn => {
      btn.textContent = `⚡${SPEED_TEXT[speedKey] || "2x"}`;
      btn.title = en
        ? `Color Cycle Speed: ${speedKey.toUpperCase()} (${(SPEED_MS[speedKey] / 1000).toFixed(1)}s) — Click to change`
        : `سرعة تبديل الألوان: ${speedKey === "turbo" ? "تيربو (0.85ث)" : speedKey === "fast" ? "سريعة (1.4ث)" : speedKey === "slow" ? "هادئة (5ث)" : "متوسطة (2.6ث)"} — اضغط للتغيير`;
    });
  }

  function restartAutoTimer() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = 0;
    }
    if (!autoEnabled || document.hidden || prefersReducedMotion()) return;
    const ms = SPEED_MS[speedKey] || SPEED_MS.normal;
    autoTimer = setInterval(() => {
      const idx = THEMES.indexOf(currentTheme);
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next, { persistTheme: true });
    }, ms);
  }

  function applyTheme(name, opts = {}) {
    const t = THEMES.includes(name) ? name : "purple";
    currentTheme = t;
    document.documentElement.setAttribute("data-theme", t);
    if (opts.persistTheme !== false) {
      try { localStorage.setItem("eclipse_theme", t); } catch (_) {}
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", THEME_HEX[t] || "#8b5cf6");

    if (opts.pauseAuto) {
      autoEnabled = false;
      try { localStorage.setItem("eclipse_theme_auto", "0"); } catch (_) {}
      restartAutoTimer();
    }
    syncThemeControls();
  }

  function setAutoTheme(on, notify = false) {
    autoEnabled = Boolean(on);
    try { localStorage.setItem("eclipse_theme_auto", autoEnabled ? "1" : "0"); } catch (_) {}
    restartAutoTimer();
    syncThemeControls();
    if (notify) {
      const en = document.documentElement.lang === "en";
      window.__eclipseToast?.(
        autoEnabled
          ? (en ? "🌈 Auto Color Cycle: ON across entire site!" : "🌈 تم تشغيل تبديل الألوان التلقائي للموقع بالكامل!")
          : (en ? "🎨 Auto Cycle Paused — Theme locked" : "🎨 تم إيقاف التبديل التلقائي وتثبيت اللون الحالي")
      );
    }
  }

  function setThemeSpeed(nextSpeed, notify = true) {
    speedKey = SPEED_MS[nextSpeed] ? nextSpeed : "fast";
    try { localStorage.setItem("eclipse_theme_speed_v2", speedKey); } catch (_) {}
    if (!autoEnabled) setAutoTheme(true, false);
    else restartAutoTimer();
    syncThemeControls();
    if (notify) {
      const en = document.documentElement.lang === "en";
      const spLabelsAr = { turbo: "تيربو سريع جداً (0.85ث)", fast: "سريعة (1.4ث)", normal: "متوسطة (2.6ث)", slow: "هادئة (5ث)" };
      const spLabelsEn = { turbo: "Turbo (0.85s)", fast: "Fast (1.4s)", normal: "Balanced (2.6s)", slow: "Calm (5s)" };
      window.__eclipseToast?.(en ? `⚡ Theme Cycle Speed: ${spLabelsEn[speedKey]}` : `⚡ سرعة تبديل الألوان: ${spLabelsAr[speedKey]}`);
    }
  }

  window.__eclipseApplyTheme = (name, keepAuto = false) => applyTheme(name, { pauseAuto: !keepAuto });
  window.__eclipseSetAutoTheme = setAutoTheme;
  window.__eclipseToggleAutoTheme = () => setAutoTheme(!autoEnabled, true);
  window.__eclipseSetThemeSpeed = setThemeSpeed;
  window.__eclipseGetThemeState = () => ({ theme: currentTheme, auto: autoEnabled, speed: speedKey });

  function injectAutoControls(switcherEl) {
    if (!switcherEl || switcherEl.querySelector("[data-theme-auto-btn]")) return;
    const autoBtn = document.createElement("button");
    autoBtn.type = "button";
    autoBtn.className = "theme-auto-btn";
    autoBtn.setAttribute("data-theme-auto-btn", "1");
    autoBtn.innerHTML = '🌈 <span class="tab-auto-lbl">تلقائي</span>';

    const speedBtn = document.createElement("button");
    speedBtn.type = "button";
    speedBtn.className = "theme-speed-btn";
    speedBtn.setAttribute("data-theme-speed-btn", "1");
    speedBtn.textContent = "⚡2x";

    switcherEl.appendChild(autoBtn);
    switcherEl.appendChild(speedBtn);
  }

  function injectMobileDrawerThemes() {
    const drawer = document.getElementById("mobileDrawer");
    if (!drawer || drawer.querySelector(".drawer-themes-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "drawer-themes-wrap";
    wrap.innerHTML = `
      <span class="drawer-lbl" style="font-size:0.78rem;font-weight:800;color:var(--text-muted)">🎨 المظهر والألوان</span>
      <div class="theme-switcher drawer-themes" aria-label="ألوان المظهر">
        ${THEMES.map(t => `<button type="button" class="theme-dot dot-${t}" data-theme-btn="${t}" aria-label="${t} theme"></button>`).join("")}
      </div>
    `;
    drawer.appendChild(wrap);
  }

  function initTheme() {
    let saved = "purple";
    let savedAuto = null;
    let savedSpeed = "fast";
    try {
      saved = localStorage.getItem("eclipse_theme") || "purple";
      savedAuto = localStorage.getItem("eclipse_theme_auto");
      savedSpeed = localStorage.getItem("eclipse_theme_speed_v2") || "fast";
    } catch (_) {}

    autoEnabled = savedAuto === null ? !prefersReducedMotion() : savedAuto === "1";
    speedKey = SPEED_MS[savedSpeed] ? savedSpeed : "fast";

    injectMobileDrawerThemes();
    document.querySelectorAll(".theme-switcher").forEach(injectAutoControls);
    applyTheme(saved, { persistTheme: false });

    // Defer smooth transition class 1 tick so page first-paint never animates unnecessarily
    setTimeout(() => document.documentElement.classList.add("theme-smooth"), 80);
    restartAutoTimer();

    document.addEventListener("click", (e) => {
      const dot = e.target.closest?.(".theme-dot");
      if (dot) {
        const next = dot.getAttribute("data-theme-btn");
        applyTheme(next, { pauseAuto: true });
        const en = document.documentElement.lang === "en";
        window.__eclipseToast?.(
          en
            ? `🎨 Locked Theme: ${THEME_LABELS_EN[next] || next} (tap 🌈 for Auto)`
            : `🎨 تم تثبيت المظهر: ${THEME_LABELS[next] || next} (اضغط 🌈 للتلقائي)`
        );
        return;
      }
      if (e.target.closest?.("[data-theme-auto-btn]")) {
        setAutoTheme(!autoEnabled, true);
        return;
      }
      if (e.target.closest?.("[data-theme-speed-btn]")) {
        const idx = SPEED_ORDER.indexOf(speedKey);
        setThemeSpeed(SPEED_ORDER[(idx + 1) % SPEED_ORDER.length], true);
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && autoTimer) {
        clearInterval(autoTimer);
        autoTimer = 0;
      } else if (!document.hidden && autoEnabled) {
        restartAutoTimer();
      }
    });

    window.addEventListener("eclipse:langchange", syncThemeControls);
  }

  window.__eclipseToast = function (msg, ms = 2400) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._tGlobal);
    toast._tGlobal = setTimeout(() => toast.classList.remove("show"), ms);
  };

  function initRibbon() {
    const ribbon = document.getElementById("topRibbon");
    const closeBtn = document.getElementById("closeRibbonBtn");
    const syncOffset = () => {
      if (!ribbon || ribbon.hidden) {
        document.documentElement.style.setProperty("--ribbon-h", "0px");
        return;
      }
      document.documentElement.style.setProperty("--ribbon-h", `${ribbon.offsetHeight}px`);
    };
    if (!ribbon) {
      document.documentElement.style.setProperty("--ribbon-h", "0px");
      return;
    }
    try {
      if (sessionStorage.getItem("eclipse_ribbon_closed") === "1") {
        ribbon.hidden = true;
        document.body.classList.remove("has-ribbon");
        syncOffset();
        return;
      }
    } catch (_) {}
    document.body.classList.add("has-ribbon");
    syncOffset();
    if ("ResizeObserver" in window) {
      new ResizeObserver(syncOffset).observe(ribbon);
    }
    window.addEventListener("resize", syncOffset, { passive: true });
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        ribbon.hidden = true;
        document.body.classList.remove("has-ribbon");
        syncOffset();
        try { sessionStorage.setItem("eclipse_ribbon_closed", "1"); } catch (_) {}
      });
    }
  }

  // Single centralized, battery-friendly Stars renderer (all pages)
  function initStars() {
    const canvas = document.getElementById("starsCanvas");
    if (!canvas || canvas.dataset.init === "1") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.style.display = "none";
      return;
    }
    canvas.dataset.init = "1";
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0, h = 0, stars = [], rafId = 0, running = true;
    const isMobile = () => window.innerWidth < 768;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = isMobile() ? 28 : 55;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.35,
        vy: Math.random() * 0.14 + 0.04,
        a: Math.random() * 0.55 + 0.2,
      }));
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const starRgb = THEME_RGB[currentTheme] || "196, 181, 253";
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y -= s.vy;
        if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
        ctx.fillStyle = `rgba(${starRgb}, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    });

    let resizeT;
    window.addEventListener("resize", () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(resize, 150);
    }, { passive: true });

    resize();
    rafId = requestAnimationFrame(tick);
  }

  // Smooth navbar glass shrink on scroll
  function initNavScroll() {
    const nav = document.querySelector(".navbar");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Register lightweight PWA service worker
  function initSW() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  // Global passive scroll fade-in for lazy images
  function initImgFade() {
    document.addEventListener("load", (e) => {
      if (e.target && e.target.tagName === "IMG") e.target.classList.add("img-ready");
    }, true);
  }

  // Global Iconic Image Lightbox Viewer (works on all pages via [data-lightbox-src] or __openEclipseLightbox)
  let lbModal = null;
  let lbItems = [];
  let lbIdx = 0;

  function renderLightboxItem() {
    if (!lbModal || !lbItems.length) return;
    const cur = lbItems[lbIdx] || lbItems[0];
    const img = lbModal.querySelector("#eclipseLbImg");
    const cap = lbModal.querySelector("#eclipseLbCap");
    const cnt = lbModal.querySelector("#eclipseLbCount");
    const dl = lbModal.querySelector("#eclipseLbDl");
    const prevBtn = lbModal.querySelector("#eclipseLbPrev");
    const nextBtn = lbModal.querySelector("#eclipseLbNext");
    if (img) {
      img.src = cur.src;
      img.alt = cur.title || "ECLIPSE EC Showcase";
    }
    if (cap) cap.textContent = cur.title || "ECLIPSE EC 🌑";
    if (cnt) cnt.textContent = lbItems.length > 1 ? `${lbIdx + 1} / ${lbItems.length}` : "";
    if (dl) {
      dl.href = cur.src;
      dl.download = (cur.src.split("/").pop() || "eclipse-art.webp").split("?")[0];
    }
    const multi = lbItems.length > 1;
    if (prevBtn) prevBtn.hidden = !multi;
    if (nextBtn) nextBtn.hidden = !multi;
  }

  function closeLightbox() {
    if (!lbModal) return;
    lbModal.hidden = true;
    document.body.classList.remove("cmdk-open");
  }

  function ensureLightbox() {
    if (lbModal) return;
    const isEn = () => document.documentElement.lang === "en";
    lbModal = document.createElement("div");
    lbModal.id = "eclipseLightbox";
    lbModal.className = "cmdk-backdrop";
    lbModal.hidden = true;
    lbModal.innerHTML = `
      <div class="lb-dialog" role="dialog" aria-modal="true" aria-label="Image Preview">
        <button type="button" id="eclipseLbClose" class="qr-close" aria-label="Close">×</button>
        <div class="lb-stage">
          <button type="button" id="eclipseLbPrev" class="lb-nav prev" aria-label="Previous">‹</button>
          <img id="eclipseLbImg" src="" alt="" />
          <button type="button" id="eclipseLbNext" class="lb-nav next" aria-label="Next">›</button>
        </div>
        <div class="lb-bar">
          <div class="lb-meta">
            <strong id="eclipseLbCap"></strong>
            <span id="eclipseLbCount" class="mono-num"></span>
          </div>
          <a id="eclipseLbDl" href="#" download class="btn-kick-primary btn-sm-pill">⬇️ ${isEn() ? "Save HD" : "تحميل الصورة"}</a>
        </div>
      </div>
    `;
    document.body.appendChild(lbModal);
    lbModal.addEventListener("click", (e) => { if (e.target === lbModal) closeLightbox(); });
    lbModal.querySelector("#eclipseLbClose")?.addEventListener("click", closeLightbox);
    lbModal.querySelector("#eclipseLbPrev")?.addEventListener("click", () => {
      if (lbItems.length < 2) return;
      lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
      renderLightboxItem();
    });
    lbModal.querySelector("#eclipseLbNext")?.addEventListener("click", () => {
      if (lbItems.length < 2) return;
      lbIdx = (lbIdx + 1) % lbItems.length;
      renderLightboxItem();
    });
    document.addEventListener("keydown", (e) => {
      if (!lbModal || lbModal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft" && lbItems.length > 1) {
        lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
        renderLightboxItem();
      } else if (e.key === "ArrowRight" && lbItems.length > 1) {
        lbIdx = (lbIdx + 1) % lbItems.length;
        renderLightboxItem();
      }
    });
  }

  window.__openEclipseLightbox = function (srcOrItems, startIdxOrCaption = 0) {
    ensureLightbox();
    if (Array.isArray(srcOrItems)) {
      lbItems = srcOrItems.filter(x => x && x.src);
      lbIdx = Math.max(0, Math.min(lbItems.length - 1, Number(startIdxOrCaption) || 0));
    } else if (srcOrItems) {
      lbItems = [{ src: String(srcOrItems), title: typeof startIdxOrCaption === "string" ? startIdxOrCaption : "" }];
      lbIdx = 0;
    }
    if (!lbItems.length) return;
    renderLightboxItem();
    lbModal.hidden = false;
    document.body.classList.add("cmdk-open");
  };

  function initLightboxTriggers() {
    document.addEventListener("click", (e) => {
      const trig = e.target.closest?.("[data-lightbox-src]");
      if (!trig) return;
      const src = trig.getAttribute("data-lightbox-src");
      const title = trig.getAttribute("data-lightbox-title") || trig.getAttribute("alt") || "";
      const groupName = trig.getAttribute("data-lightbox-group");
      if (groupName) {
        const els = [...document.querySelectorAll(`[data-lightbox-group="${CSS.escape(groupName)}"]`)];
        const items = els.map(el => ({
          src: el.getAttribute("data-lightbox-src"),
          title: el.getAttribute("data-lightbox-title") || el.getAttribute("alt") || "",
        }));
        const idx = Math.max(0, els.indexOf(trig));
        window.__openEclipseLightbox(items, idx);
      } else if (src) {
        window.__openEclipseLightbox(src, title);
      }
    });
  }

  function syncEntryGateLang() {
    const gate = document.getElementById("eclipseEntryGate");
    if (!gate) return;
    const en = document.documentElement.lang === "en";
    const kicker = document.getElementById("egKicker");
    const desc = document.getElementById("egDesc");
    const badges = document.getElementById("egBadges");
    const enterLbl = document.getElementById("egEnterLabel");
    const hint = document.getElementById("egHint");
    const egLang = document.getElementById("egLangBtn");

    if (kicker) kicker.textContent = en ? "🌑 #1 LATE-NIGHT GAMING & STREAMING PORTAL" : "🌑 بوابة مجتمع الألعاب والسهرات رقم #1";
    if (desc) {
      desc.innerHTML = en
        ? "Your complete gaming universe: <strong>7 Humble Quran Recitations (Sadqah Jariyah)</strong>, <strong>174 Official &amp; Direct Games</strong>, <strong>1075 PC Apps &amp; Websites</strong>, <strong>Real-World Wallpapers &amp; PC Setups</strong>, unified <strong>Lurkr Ranks</strong> &amp; <strong>Strict Anti-Nuke</strong>!"
        : "عالمك الليلي المتكامل: <strong>القرآن الكريم وتلاوات خاشعة بصوت 7 قراء</strong>، <strong>174 لعبة بروابط رسمية ومباشرة</strong>، <strong>1075 برنامجاً وموقعاً للـ PC</strong>، <strong>صور من الواقع وتجميعات</strong>، لفلات <strong>Lurkr</strong>، وحماية <strong>Anti-Nuke</strong>!";
    }
    if (badges) {
      badges.innerHTML = en
        ? `<span class="eg-badge">🕌 7 Quran Recitations</span><span class="eg-badge">📸 Real HD Photos</span><span class="eg-badge">🎁 Live Giveaways</span><span class="eg-badge">🛡️ Strict Anti-Nuke</span><span class="eg-badge">🏆 Lurkr Ranks</span>`
        : `<span class="eg-badge">🕌 7 تلاوات قرآنية خاشعة</span><span class="eg-badge">📸 صور من الواقع</span><span class="eg-badge">🎁 قيفاوايات وجوائز</span><span class="eg-badge">🛡️ حماية شاملة للإدارة</span><span class="eg-badge">🏆 لفلات Lurkr</span>`;
    }
    window.__syncEntryGateQuran?.();
    if (enterLbl) enterLbl.textContent = en ? "🚀 Click to Enter ECLIPSE EC" : "🚀 اضغط للدخول إلى ECLIPSE EC";
    if (hint) hint.textContent = en ? "Press Enter or click above to unlock • Ultra-fast cosmic experience ⚡" : "اضغط Enter أو الزر للدخول فوراً • جميع الصفحات مفتوحة وسريعة ⚡";
    if (egLang) egLang.textContent = en ? "AR" : "EN";
  }

  function updateEntryGateTelemetry(data) {
    const el = document.getElementById("egLiveStats");
    if (!el) return;
    const g = window.ECLIPSE_GUILD_DATA || {};
    const snap = data || g.voiceSnapshot || {};
    const mems = snap.members_total || g.membersTotal || 373;
    const on = snap.presence_count ?? 0;
    const vc = snap.voice_count ?? 0;
    const tier = snap.boost_tier ?? g.boostTier ?? 3;
    const en = document.documentElement.lang === "en";
    el.textContent = en
      ? `🟢 ${on ? `${on} Online • ` : ""}${mems} Members • 🎧 ${vc} in VC • LV.${tier}`
      : `🟢 ${on ? `${on} متصل • ` : ""}${mems} عضو • 🎧 ${vc} بالفويس • LV.${tier}`;
  }

  function initEntryGate() {
    const gate = document.getElementById("eclipseEntryGate");
    if (!gate) return;
    const enterBtn = document.getElementById("eclipseEnterBtn");
    const replayBtn = document.getElementById("replayEntryGateBtn");
    const egLangBtn = document.getElementById("egLangBtn");

    let alreadyEntered = false;
    try { alreadyEntered = sessionStorage.getItem("eclipse_entered_v1") === "1"; } catch (_) {}
    const hasDeepHash = Boolean(location.hash && location.hash !== "#top");

    const openGate = () => {
      syncEntryGateLang();
      updateEntryGateTelemetry();
      gate.classList.remove("is-exiting");
      gate.hidden = false;
      document.body.classList.add("entry-gate-open");
      setTimeout(() => enterBtn?.focus({ preventScroll: true }), 40);
    };

    const closeGate = () => {
      if (gate.hidden) return;
      try { sessionStorage.setItem("eclipse_entered_v1", "1"); } catch (_) {}
      gate.classList.add("is-exiting");
      document.body.classList.remove("entry-gate-open");
      setTimeout(() => {
        gate.hidden = true;
        gate.classList.remove("is-exiting");
      }, 360);
    };

    if (alreadyEntered || hasDeepHash) {
      gate.hidden = true;
      document.body.classList.remove("entry-gate-open");
    } else {
      openGate();
    }

    document.getElementById("egQuranOpenTheater")?.addEventListener("click", () => {
      closeGate();
      setTimeout(() => document.getElementById("quran-studio")?.scrollIntoView({ behavior: "smooth", block: "start" }), 380);
    });

    enterBtn?.addEventListener("click", closeGate);
    replayBtn?.addEventListener("click", openGate);
    egLangBtn?.addEventListener("click", () => {
      document.getElementById("langBtn")?.click();
      syncEntryGateLang();
      updateEntryGateTelemetry();
    });

    document.addEventListener("keydown", (e) => {
      if (gate.hidden) return;
      if (e.key === "Enter" || e.key === "Escape") {
        e.preventDefault();
        closeGate();
      }
    });

    window.addEventListener("eclipse:widget", (ev) => updateEntryGateTelemetry(ev.detail));
    window.addEventListener("eclipse:guildmeta", () => updateEntryGateTelemetry());
    window.__syncEntryGateLang = () => {
      syncEntryGateLang();
      updateEntryGateTelemetry();
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initRibbon();
    initStars();
    initEntryGate();
    initNavScroll();
    initImgFade();
    initLightboxTriggers();
    initSW();
  });
})();
