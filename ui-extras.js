// ECLIPSE EC — Shared Theme Accent Switcher, Ribbon, GPU Stars Engine & Nav Polish
(function () {
  const THEMES = ["purple", "kick", "cyan", "gold"];
  const THEME_LABELS = {
    purple: "إكليبس",
    kick: "كيك",
    cyan: "سيان",
    gold: "ذهبي",
  };
  const THEME_HEX = {
    purple: "#8b5cf6",
    kick: "#53fc18",
    cyan: "#06b6d4",
    gold: "#f59e0b",
  };

  function applyTheme(name) {
    const t = THEMES.includes(name) ? name : "purple";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("eclipse_theme", t); } catch (_) {}

    // Sync mobile browser chrome color
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", THEME_HEX[t] || "#8b5cf6");

    document.querySelectorAll(".theme-dot").forEach(btn => {
      const active = btn.getAttribute("data-theme-btn") === t;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  window.__eclipseApplyTheme = applyTheme;

  function initTheme() {
    let saved = "purple";
    try { saved = localStorage.getItem("eclipse_theme") || "purple"; } catch (_) {}
    applyTheme(saved);

    document.querySelectorAll(".theme-dot").forEach(btn => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-theme-btn");
        applyTheme(next);
        window.__eclipseToast?.(
          document.documentElement.lang === "en"
            ? `🎨 Theme switched to ${next.toUpperCase()}!`
            : `🎨 تم تغيير المظهر إلى: ${THEME_LABELS[next] || next}`
        );
      });
    });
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
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y -= s.vy;
        if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
        ctx.fillStyle = `rgba(196, 181, 253, ${s.a})`;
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

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initRibbon();
    initStars();
    initNavScroll();
    initImgFade();
    initSW();
  });
})();
