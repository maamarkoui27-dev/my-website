(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const GAMES = window.ECLIPSE_GAMES_DOWNLOADS || [];

  const STORE_META = {
    direct_game: { icon: "📦", cls: "store-direct-game" },
    direct_launcher: { icon: "🚀", cls: "store-direct-launcher" },
    steam: { icon: "🎮", cls: "store-steam" },
    epic: { icon: "⚡", cls: "store-epic" },
    google_play: { icon: "▶", cls: "store-gplay" },
    app_store: { icon: "", cls: "store-appstore" },
    riot: { icon: "🎯", cls: "store-riot" },
    official: { icon: "🌐", cls: "store-official" },
    battlenet: { icon: "❄️", cls: "store-bnet" },
    ea: { icon: "🔷", cls: "store-ea" },
    xbox: { icon: "❎", cls: "store-xbox" },
    rockstar: { icon: "⭐", cls: "store-rockstar" }
  };

  // Zero-Code Discord Auto-Join Gate for Exclusive Direct Downloads (Gofile links)
  const UNLOCK_STORAGE_KEY = "eclipse_dl_joined_v2";
  // Internal decode cipher (only used once visitor finishes Discord join flow or arrives from Discord)
  const _k = [69,67,76,73,80,83,69,45,50,52,57,45,86,73,80].map(c => String.fromCharCode(c)).join("");

  function decryptDirectUrl(encToken) {
    try {
      const bin = atob(encToken);
      let out = "";
      for (let i = 0; i < bin.length; i++) {
        out += String.fromCharCode(bin.charCodeAt(i) ^ _k.charCodeAt(i % _k.length));
      }
      return out.startsWith("OK|https://") ? out.slice(3) : "";
    } catch (_) {
      return "";
    }
  }

  let hasJoinedServer = (() => {
    try {
      return localStorage.getItem(UNLOCK_STORAGE_KEY) === "1" || Boolean(localStorage.getItem("eclipse_dl_unlock_v1"));
    } catch (_) {
      return false;
    }
  })();

  let unlockedFromUrl = false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("joined") === "1" || params.has("unlock")) {
      hasJoinedServer = true;
      localStorage.setItem(UNLOCK_STORAGE_KEY, "1");
      unlockedFromUrl = true;
      params.delete("joined");
      params.delete("unlock");
      const cleanQs = params.toString();
      const cleanUrl = `${window.location.pathname}${cleanQs ? "?" + cleanQs : ""}${window.location.hash}`;
      window.history.replaceState(null, "", cleanUrl);
    }
  } catch (_) {}

  const isDirectType = (t) => t === "direct_game" || t === "direct_launcher";
  const isDirectUnlocked = () => Boolean(hasJoinedServer);

  function resolveLinkUrl(linkObj) {
    if (!linkObj) return "";
    if (!isDirectType(linkObj.type)) return linkObj.url || "";
    if (!isDirectUnlocked()) return "";
    if (linkObj.url) return linkObj.url;
    if (linkObj.enc) return decryptDirectUrl(linkObj.enc);
    return "";
  }

  const I18N = {
    ar: {
      pageTitle: "تحميل الألعاب الرسمية — ECLIPSE EC 🌑",
      brandSub: "مركز تحميل الألعاب",
      navHome: "🏠 الرئيسية",
      navDownloads: "⬇️ التحميلات",
      navMedia: "🎬 الميديا",
      navSetups: "🖥️ التجميعات",
      navLive: "🔴 اللايفات",
      goHomeTitle: "العودة للرئيسية",
      goHomeSub: "المميزات، الرتب، الألعاب وأدوات السكواد",
      goMediaTitle: "الأنمي والمانهوا والمشاهدة",
      goMediaSub: "ترشيحات + مفضلتك + Watch Party",
      goLiveTitle: "صفحة اللايفات والحسابات",
      goLiveSub: "مشغّل Kick المباشر وحسابات steex.b1",
      dockHome: "الرئيسية",
      dockDl: "التحميلات",
      dockMedia: "الميديا",
      dockSetups: "التجميعات",
      dockLive: "اللايفات",
      trackerTitle: "🎮 متتبّع ألعابك المثبّتة",
      filterFav: "⭐ المفضلة",
      filterInstalled: "✓ مثبّتة",
      markInstalled: "مثبّتة",
      markTodo: "عندي؟",
      navArenas: "ساحات الألعاب",
      navTools: "أدوات السكواد",
      navSocials: "الحسابات",
      navJoinBtn: "دخول الديسكورد",
      ctaJoin: "انضم للسيرفر الآن",
      heroTag: "⬇️ روابط رسمية وآمنة 100%",
      heroTitle: "من وين تحمّل كل لعبة؟",
      heroSubtitle: "جمعنا لك 64 لعبة مع روابط التحميل الرسمية لكل متجر + قسم تحميل مباشر (ملف اللعبة + المشغّل) بكل وضوح.",
      statGames: "لعبة",
      statFree: "مجانية",
      statPaid: "مدفوعة",
      statSafe: "🛡️ متاجر رسمية + روابط Gofile موثوقة",
      filterAll: "الكل",
      filterDirect: "🚀 تحميل مباشر",
      filterMobile: "موبايل",
      filterPc: "كمبيوتر / Crossplay",
      filterFree: "مجانية",
      filterPaid: "مدفوعة",
      filterLight: "🟢 خفيفة للـ PC",
      sortDef: "الترتيب الافتراضي",
      sortAz: "أبجدي A–Z",
      sortFree: "المجانية أولاً",
      sortFav: "المفضلة أولاً",
      shareGamesBtn: "📋 شارك ألعابي لديسكورد",
      storeAll: "كل المتاجر",
      searchPh: "ابحث عن لعبة... (مثال: Valorant, ببجي, GTA)",
      safeTitle: "ملاحظة أمان مهمة",
      safeDesc: "جميع الروابط أعلاه موجّهة مباشرة إلى المتاجر والمواقع الرسمية للشركات المالكة (بدون روابط مختصرة أو ملفات غير آمنة). لتعديل أو إضافة روابط جديدة عدّل ملف downloads-data.js بسهولة.",
      backHomeBtn: "← العودة للرئيسية",
      footerCopy: "— دليل التحميل الرسمي لمجتمع Eclipse",
      freeBadge: "مجانية",
      paidBadge: "مدفوعة",
      platMobile: "موبايل",
      platPc: "كمبيوتر",
      copyBtn: "📋 نسخ الرابط",
      copiedGame: "✅ تم نسخ رابط تحميل: ",
      emptyMsg: "🔍 لا توجد لعبة مطابقة للبحث أو المتجر المختار.",
      resultTxt: (n) => `عرض ${n} لعبة`,
      ulBadge: "🔒 ECLIPSE EC MEMBERS ONLY",
      ulTitle: "ادخل السيرفر لفتح التحميل تلقائياً",
      ulDesc: "المتاجر الرسمية مفتوحة للجميع مجاناً. أما التحميلات المباشرة الحصرية (Downhill و Among Us PC وغيرها) فتُفتح تلقائياً بدون أي كود بمجرد دخولك لسيرفر ECLIPSE EC!",
      ulStep1: "اضغط زر «دخول سيرفر ECLIPSE EC» بالأسفل وانضم للسيرفر",
      ulStep2: "بمجرد عودتك لهذه الصفحة سيُفتح التحميل المباشر تلقائياً بدون أي كود!",
      ulJoinBtn: "💬 دخول سيرفر ECLIPSE EC لفتح التحميل ↗",
      ulChecking: "⏳ تم فتح دعوة السيرفر — جاري الفتح التلقائي للتحميلات...",
      ulSuccess: "🔓 أهلاً بك في ECLIPSE EC! تم فتح جميع التحميلات المباشرة تلقائياً.",
      ulLockBtn: "🔒 ادخل السيرفر لفتح التحميل تلقائياً",
      ulNeedCopy: "🔒 هذا الرابط يفتح تلقائياً بعد دخول السيرفر!",
    },
    en: {
      pageTitle: "Official Game Downloads — ECLIPSE EC 🌑",
      brandSub: "Game Downloads Hub",
      navHome: "🏠 Home",
      navDownloads: "⬇️ Downloads",
      navMedia: "🎬 Media",
      navSetups: "🖥️ Setups",
      navLive: "🔴 Live",
      goHomeTitle: "Back to Home",
      goHomeSub: "Features, ranks, arenas & squad tools",
      goMediaTitle: "Anime, Manhwa & Watch Party",
      goMediaSub: "Curated picks, Watchlist & Watch Party",
      goLiveTitle: "Live & Socials Page",
      goLiveSub: "Embedded Kick player & steex.b1 links",
      dockHome: "Home",
      dockDl: "Downloads",
      dockMedia: "Media",
      dockSetups: "Setups",
      dockLive: "Live",
      trackerTitle: "🎮 My Installed Games Tracker",
      filterFav: "⭐ Favorites",
      filterInstalled: "✓ Installed",
      markInstalled: "Installed",
      markTodo: "Have it?",
      navArenas: "Game Arenas",
      navTools: "Squad Tools",
      navSocials: "Socials",
      navJoinBtn: "Join Discord",
      ctaJoin: "Join Discord Server",
      heroTag: "⬇️ 100% Official & Safe Links",
      heroTitle: "Where to Download Every Game",
      heroSubtitle: "64 curated games with direct official store links plus dedicated Server Direct Downloads (Game + Launcher).",
      statGames: "Games",
      statFree: "Free",
      statPaid: "Paid",
      statSafe: "🛡️ Official Stores & Trusted Gofile",
      filterAll: "All",
      filterDirect: "🚀 Direct Links",
      filterMobile: "Mobile",
      filterPc: "PC / Crossplay",
      filterFree: "Free",
      filterPaid: "Paid",
      filterLight: "🟢 Low-End PC",
      sortDef: "Default Order",
      sortAz: "Alphabetical A–Z",
      sortFree: "Free First",
      sortFav: "Favorites First",
      shareGamesBtn: "📋 Share My Games",
      storeAll: "All Stores",
      searchPh: "Search a game... (e.g. Valorant, PUBG, GTA)",
      safeTitle: "Safety Notice",
      safeDesc: "Every link goes straight to the official publisher or store (zero shorteners or untrusted files). Edit downloads-data.js anytime to add or update games.",
      backHomeBtn: "← Back to Home",
      footerCopy: "— Eclipse Community Official Downloads",
      freeBadge: "FREE",
      paidBadge: "PAID",
      platMobile: "MOBILE",
      platPc: "PC",
      copyBtn: "📋 Copy Link",
      copiedGame: "✅ Copied download link for: ",
      emptyMsg: "🔍 No matching game found for your filters.",
      resultTxt: (n) => `Showing ${n} game${n === 1 ? "" : "s"}`,
      ulBadge: "🔒 ECLIPSE EC MEMBERS ONLY",
      ulTitle: "Join Discord to Unlock Direct Downloads",
      ulDesc: "Official stores stay open to everyone. Direct server files (Downhill, Among Us PC, etc.) unlock automatically with zero codes once you join ECLIPSE EC!",
      ulStep1: "Click 'Join ECLIPSE EC Discord' below and join the server",
      ulStep2: "As soon as you return here, all direct downloads unlock automatically!",
      ulJoinBtn: "💬 Join ECLIPSE EC Discord to Unlock ↗",
      ulChecking: "⏳ Discord invite opened — unlocking direct downloads automatically...",
      ulSuccess: "🔓 Welcome to ECLIPSE EC! All direct downloads are now unlocked.",
      ulLockBtn: "🔒 Join Server to Auto-Unlock",
      ulNeedCopy: "🔒 Auto-unlocks right after joining the Discord server!",
    }
  };

  let lang = (() => {
    try {
      const saved = localStorage.getItem("eclipse_lang");
      return saved === "en" ? "en" : "ar";
    } catch (_) {
      return "ar";
    }
  })();
  let currentCat = "all";
  let currentStore = "all";

  function loadSet(k) {
    try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); } catch (_) { return new Set(); }
  }
  function saveSet(k, s) {
    try { localStorage.setItem(k, JSON.stringify([...s])); } catch (_) {}
  }
  const favGames = loadSet("eclipse_fav_games");
  const installedGames = loadSet("eclipse_installed_games");
  let activePack = null;

  const STARTER_PACKS = [
    { id: "mobile_squad", lblAr: "📱 سكواد الموبايل", lblEn: "📱 Mobile Squad", slugs: ["free_fire", "pubg_mobile", "cod_mobile", "blood_strike", "mobile_legends"] },
    { id: "free_comp", lblAr: "🏆 مجانية تنافسية", lblEn: "🏆 Free Competitive", slugs: ["valorant", "cs2", "league_of_legends", "dota2", "apex_legends", "overwatch2", "rocket_league"] },
    { id: "horror", lblAr: "👻 سهرة رعب وضحك", lblEn: "👻 Horror & Chaos", slugs: ["phasmophobia", "repo", "l4d2", "among_us"] },
    { id: "chill", lblAr: "✨ لعب هادئ / مفتوح", lblEn: "✨ Chill & Sandbox", slugs: ["minecraft", "roblox", "gta_v", "forza_horizon", "stumble_guys"] },
  ];

  let autoJoinTimer = 0;
  let autoJoinFillTimer = 0;
  let joinStartedAt = 0;

  function openUnlockModal(autoStarted = false) {
    const modal = document.getElementById("dlUnlockModal");
    if (!modal) return;
    const prog = document.getElementById("dlGateProgress");
    const fill = document.getElementById("dlGateBarFill");
    if (prog && !autoStarted) {
      prog.hidden = true;
      if (fill) fill.style.width = "0%";
    }
    modal.hidden = false;
    document.body.classList.add("cmdk-open");
  }

  function closeUnlockModal() {
    const modal = document.getElementById("dlUnlockModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("cmdk-open");
  }

  function completeJoinUnlock() {
    clearTimeout(autoJoinTimer);
    clearInterval(autoJoinFillTimer);
    joinStartedAt = 0;
    hasJoinedServer = true;
    try { localStorage.setItem(UNLOCK_STORAGE_KEY, "1"); } catch (_) {}
    closeUnlockModal();
    renderDownloads();
    showToast(I18N[lang].ulSuccess);
  }

  function startAutoJoinVerification() {
    if (isDirectUnlocked()) return;
    openUnlockModal(true);
    const prog = document.getElementById("dlGateProgress");
    const fill = document.getElementById("dlGateBarFill");
    if (prog) prog.hidden = false;
    joinStartedAt = Date.now();
    clearTimeout(autoJoinTimer);
    clearInterval(autoJoinFillTimer);

    const totalMs = 3600;
    autoJoinFillTimer = setInterval(() => {
      if (!joinStartedAt) return;
      const pct = Math.min(100, Math.round(((Date.now() - joinStartedAt) / totalMs) * 100));
      if (fill) fill.style.width = `${pct}%`;
    }, 80);

    autoJoinTimer = setTimeout(() => {
      if (fill) fill.style.width = "100%";
      completeJoinUnlock();
    }, totalMs);
  }

  function renderDirectButtonsHtml(links) {
    const dict = I18N[lang];
    return (links || []).map(l => {
      const meta = STORE_META[l.type] || STORE_META.official;
      const lbl = lang === "ar" ? l.labelAr : l.labelEn;
      if (isDirectType(l.type) && !isDirectUnlocked()) {
        return `<button type="button" class="dl-store-btn is-direct-locked" data-open-unlock="1" title="${dict.ulLockBtn}">
          <span class="dl-store-ico">🔒</span>
          <span>${lbl}</span>
          <span class="dl-lock-chip">${lang === "ar" ? "للسيرفر فقط" : "Members"}</span>
        </button>`;
      }
      const href = resolveLinkUrl(l);
      return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="dl-store-btn ${meta.cls}">
        <span class="dl-store-ico">${meta.icon}</span>
        <span>${lbl}</span>
        <span class="dl-ext">↗</span>
      </a>`;
    }).join("");
  }

  function renderDirectSpotlight() {
    const host = document.getElementById("directSpotlightBar");
    if (!host) return;
    const directs = GAMES.filter(g => g.direct);
    if (!directs.length) {
      host.style.display = "none";
      return;
    }
    host.style.display = "";
    const unlocked = isDirectUnlocked();
    const dcUrl = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";

    const headTitle = unlocked
      ? (lang === "ar"
        ? `🔓 تحمّيلات السيرفر المباشرة (${directs.length}) — مفتوحة لعضو ECLIPSE EC`
        : `🔓 Direct Server Releases (${directs.length}) — Unlocked for ECLIPSE Member`)
      : (lang === "ar"
        ? `🔒 تحمّيلات السيرفر المباشرة (${directs.length}) — حصرية لأعضاء ECLIPSE EC`
        : `🔒 Direct Server Releases (${directs.length}) — ECLIPSE EC Members Only`);
    const headSub = unlocked
      ? (lang === "ar"
        ? "جميع روابط Gofile مفعّلة! الزر البنفسجي للعبة، الزر الأخضر للمشغّل، وأزرار الهاتف مجاناً للجميع."
        : "Unlocked! Purple = game file, green/cyan = launcher, plus official mobile stores.")
      : (lang === "ar"
        ? "المتاجر الرسمية مفتوحة للجميع. أما روابط Gofile المباشرة فتتفتح تلقائياً فور دخولك لسيرفر ECLIPSE EC بدون أي كود!"
        : "Official stores stay open for everyone. Join ECLIPSE EC on Discord and direct Gofile links unlock automatically!");

    const gateActions = unlocked
      ? `<div class="dds-gate-actions">
          <span class="dds-verified-pill">${lang === "ar" ? "✅ عضو ECLIPSE EC" : "✅ Server Joined"}</span>
          <button type="button" class="dds-lock-session" data-lock-direct>${lang === "ar" ? "🔒 إقفال" : "🔒 Lock"}</button>
          <button type="button" class="dds-filter-jump" data-jump-direct>${lang === "ar" ? "عرض في القائمة ↓" : "Filter List ↓"}</button>
        </div>`
      : `<div class="dds-gate-actions">
          <a href="${dcUrl}" target="_blank" rel="noopener noreferrer" class="btn-kick-primary btn-sm-pill" data-auto-join-link>${lang === "ar" ? "💬 دخول السيرفر لفتح التحميل ↗" : "💬 Join Discord to Unlock ↗"}</a>
          <button type="button" class="dds-filter-jump" data-jump-direct>${lang === "ar" ? "عرض ↓" : "Filter ↓"}</button>
        </div>`;

    const cards = directs.map(g => {
      const note = lang === "ar" ? (g.guideAr || g.noteAr) : (g.guideEn || g.noteEn);
      const hasLauncher = (g.links || []).some(l => l.type === "direct_launcher");
      const badgeTxt = !unlocked
        ? (lang === "ar" ? "🔒 حصري للسيرفر" : "🔒 Members Only")
        : hasLauncher
          ? (lang === "ar" ? "⚡ لعبة + مشغّل" : "⚡ Game + Launcher")
          : (lang === "ar" ? "⚡ مباشر PC + موبايل" : "⚡ PC Direct + Mobile");
      const btns = renderDirectButtonsHtml(g.links);
      return `<div class="dds-item${unlocked ? "" : " is-locked"}">
        <img src="assets/games/${g.slug}.webp" alt="${g.name}" class="dds-thumb" loading="lazy" decoding="async" />
        <div class="dds-info">
          <div class="dds-title-row">
            <strong>${g.emoji} ${g.name}</strong>
            ${lang === "ar" && g.ar ? `<span class="dds-ar">${g.ar}</span>` : ""}
            <span class="dds-badge${unlocked ? "" : " is-locked"}">${badgeTxt}</span>
          </div>
          <p class="dds-guide">${note || ""}</p>
          <div class="dds-btns">${btns}</div>
        </div>
      </div>`;
    }).join("");

    host.classList.toggle("is-unlocked", unlocked);
    host.classList.toggle("is-locked", !unlocked);
    host.innerHTML = `<div class="dds-head"><div><h3>${headTitle}</h3><p>${headSub}</p></div>${gateActions}</div><div class="dds-list">${cards}</div>`;
    host.querySelector("[data-jump-direct]")?.addEventListener("click", () => {
      currentCat = "direct";
      document.querySelectorAll("[data-dl-cat]").forEach(b => b.classList.toggle("active", b.getAttribute("data-dl-cat") === "direct"));
      renderDownloads();
      document.getElementById("downloadsGrid")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    host.querySelector("[data-lock-direct]")?.addEventListener("click", () => {
      hasJoinedServer = false;
      try {
        localStorage.removeItem(UNLOCK_STORAGE_KEY);
        localStorage.removeItem("eclipse_dl_unlock_v1");
      } catch (_) {}
      renderDownloads();
      showToast(lang === "ar" ? "🔒 تم قفل التحميلات المباشرة." : "🔒 Direct downloads locked.");
    });
    host.querySelectorAll("[data-open-unlock]").forEach(b => b.addEventListener("click", () => openUnlockModal()));
    host.querySelectorAll("[data-auto-join-link]").forEach(a => a.addEventListener("click", startAutoJoinVerification));
  }

  function renderTrackerAndStores() {
    renderDirectSpotlight();
    const txt = document.getElementById("installedProgressText");
    const bar = document.getElementById("installedProgressBar");
    const pct = GAMES.length ? Math.round((installedGames.size / GAMES.length) * 100) : 0;
    if (txt) txt.textContent = `${installedGames.size} / ${GAMES.length} (${pct}%)`;
    if (bar) bar.style.width = `${pct}%`;

    const quick = document.getElementById("storeQuickBar");
    if (!quick) return;
    const storeDefs = [
      ["direct_game", lang === "ar" ? "📦 مباشر (Gofile)" : "📦 Gofile Direct"],
      ["steam", "🎮 Steam"],
      ["epic", "⚡ Epic"],
      ["google_play", "▶ Play Store"],
      ["app_store", " App Store"],
      ["riot", "🎯 Riot"],
      ["official", "🌐 Official"],
    ];
    quick.innerHTML = storeDefs.map(([key, label]) => {
      const cnt = GAMES.filter(g => g.links.some(l => l.type === key)).length;
      const active = currentStore === key ? " active" : "";
      return `<button type="button" class="store-quick-pill${active}" data-quick-store="${key}">${label} <span>${cnt}</span></button>`;
    }).join("");
    quick.querySelectorAll("[data-quick-store]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-quick-store");
        currentStore = currentStore === key ? "all" : key;
        const sel = document.getElementById("storeFilter");
        if (sel) sel.value = currentStore;
        renderDownloads();
      });
    });

    const packsBar = document.getElementById("packsQuickBar");
    if (packsBar) {
      packsBar.innerHTML = `<span class="packs-label">${lang === "ar" ? "🎁 باقات سريعة:" : "🎁 Quick Packs:"}</span>` +
        STARTER_PACKS.map(pk => `<button type="button" class="pack-pill${activePack === pk.id ? " active" : ""}" data-pack-id="${pk.id}">${lang === "ar" ? pk.lblAr : pk.lblEn} <span>${pk.slugs.length}</span></button>`).join("");
      packsBar.querySelectorAll("[data-pack-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-pack-id");
          activePack = activePack === id ? null : id;
          renderDownloads();
        });
      });
    }
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2800);
  }

  async function safeCopy(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
  }

  function wireTopLinks() {
    const p = cfg.personalSocials || {};
    const kick = p.kick?.url || "https://kick.com/steexff";
    const tt = p.tiktok?.url || "https://www.tiktok.com/@steexb1?_r=1&_t=ZS-9CNHwlargii";
    const ig = p.instagram?.url || "https://www.instagram.com/stee_x?fqnt=N3BnNG56ZW54aWNn";
    const dc = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";

    ["topKickIcon", "drawerKick"].forEach(id => { const el = document.getElementById(id); if (el) el.href = kick; });
    ["topTiktokIcon", "drawerTiktok"].forEach(id => { const el = document.getElementById(id); if (el) el.href = tt; });
    ["topInstagramIcon", "drawerInstagram"].forEach(id => { const el = document.getElementById(id); if (el) el.href = ig; });
    ["navDiscordBtn", "drawerDiscordBtn", "footDiscord"].forEach(id => { const el = document.getElementById(id); if (el) el.href = dc; });
  }

  function updateStats() {
    const freeCount = GAMES.filter(g => g.price === "free").length;
    const paidCount = GAMES.filter(g => g.price === "paid").length;
    const totEl = document.getElementById("statTotal");
    const freeEl = document.getElementById("statFree");
    const paidEl = document.getElementById("statPaid");
    if (totEl) totEl.textContent = String(GAMES.length);
    if (freeEl) freeEl.textContent = String(freeCount);
    if (paidEl) paidEl.textContent = String(paidCount);
  }

  const LIGHT_SLUGS = new Set(["downhill","free_fire","blood_strike","pubg_mobile","cod_mobile","brawl_stars","stumble_guys","efootball","mobile_legends","arena_breakout","car_parking","valorant","minecraft","roblox","rocket_league","league_of_legends","among_us","terraria","stardew_valley","hollow_knight","hades","lethal_company","geometry_dash","clash_royale","clash_of_clans","wild_rift","trackmania","fall_guys","brawlhalla","unturned","garrys_mod","deep_rock_galactic"]);
  const HEAVY_SLUGS = new Set(["cyberpunk_2077","rdr2","baldurs_gate_3","warzone","elden_ring","forza_horizon","gta_v","destiny_2","rust"]);
  const SPEC_EST = {
    downhill: "2.56 GB", brawlhalla: "2 GB", unturned: "4 GB", garrys_mod: "5 GB",
    chained_together: "6 GB", deep_rock_galactic: "3 GB", euro_truck_sim_2: "25 GB", beamng_drive: "45 GB",
    cyberpunk_2077: "70 GB", rdr2: "120 GB", baldurs_gate_3: "130 GB", warzone: "95 GB",
    elden_ring: "60 GB", forza_horizon: "110 GB", gta_v: "115 GB", destiny_2: "105 GB",
    genshin_impact: "75 GB", rainbow_six: "60 GB", valorant: "32 GB", cs2: "35 GB",
    fortnite: "45 GB", apex_legends: "65 GB", overwatch2: "50 GB", minecraft: "2 GB",
    roblox: "1 GB", among_us: "618 MB (PC)", terraria: "600 MB", stardew_valley: "1 GB", hollow_knight: "9 GB",
  };

  function renderDownloads() {
    const grid = document.getElementById("downloadsGrid");
    const countEl = document.getElementById("dlResultCount");
    const query = (document.getElementById("dlSearch")?.value || "").trim().toLowerCase();
    const dict = I18N[lang];

    const filtered = GAMES.filter(g => {
      const catOk = currentCat === "all"
        || (currentCat === "direct"
          ? Boolean(g.direct)
          : (currentCat === "free" || currentCat === "paid")
            ? g.price === currentCat
            : currentCat === "light"
              ? LIGHT_SLUGS.has(g.slug)
              : currentCat === "fav"
                ? favGames.has(g.slug)
                : currentCat === "installed"
                  ? installedGames.has(g.slug)
                  : g.cat === currentCat);
      const storeOk = currentStore === "all" || g.links.some(l => l.type === currentStore);
      const packObj = activePack ? STARTER_PACKS.find(p => p.id === activePack) : null;
      const packOk = !packObj || packObj.slugs.includes(g.slug);
      const textOk = !query
        || g.name.toLowerCase().includes(query)
        || (g.ar && g.ar.toLowerCase().includes(query))
        || g.links.some(l => l.type.includes(query) || l.labelEn.toLowerCase().includes(query));
      return catOk && storeOk && packOk && textOk;
    });

    const sortMode = document.getElementById("dlSort")?.value || "default";
    if (sortMode === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortMode === "free") filtered.sort((a, b) => (a.price === "free" ? 0 : 1) - (b.price === "free" ? 0 : 1));
    else if (sortMode === "fav") filtered.sort((a, b) => (favGames.has(b.slug) ? 1 : 0) - (favGames.has(a.slug) ? 1 : 0));

    renderTrackerAndStores();
    if (countEl) countEl.textContent = dict.resultTxt(filtered.length);
    grid.innerHTML = "";

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "games-empty";
      empty.textContent = dict.emptyMsg;
      grid.appendChild(empty);
      return;
    }

    filtered.forEach(g => {
      const card = document.createElement("article");
      card.className = "dl-card";
      card.id = g.slug;
      card.style.setProperty("--game-col", g.col || "#8b5cf6");

      const priceCls = g.price === "free" ? "is-free" : "is-paid";
      const priceTxt = g.price === "free" ? dict.freeBadge : dict.paidBadge;
      const platTxt = g.cat === "mobile" ? dict.platMobile : dict.platPc;
      const note = lang === "ar" ? g.noteAr : g.noteEn;

      const btnsHtml = renderDirectButtonsHtml(g.links);

      const isFav = favGames.has(g.slug);
      const isInst = installedGames.has(g.slug);
      if (isInst) card.classList.add("is-installed");
      if (g.direct) card.classList.add("is-direct-card");

      const bannerInner = g.noBanner
        ? `<div class="dl-banner-fallback" style="--game-col:${g.col || "#8b5cf6"}"><span>${g.emoji}</span><strong>${g.name}</strong></div>`
        : `<img src="assets/games/${g.slug}.webp" alt="${g.name}" class="game-banner-img" loading="lazy" decoding="async" />`;

      const guideTxt = g.direct ? (lang === "ar" ? g.guideAr : g.guideEn) : "";
      const directBadgeTxt = g.direct
        ? ((g.links || []).some(l => l.type === "direct_launcher")
          ? (lang === "ar" ? "⚡ مباشر (لعبة + مشغّل)" : "⚡ Direct + Launcher")
          : (lang === "ar" ? "⚡ مباشر PC + موبايل" : "⚡ PC Direct + Mobile"))
        : "";

      card.innerHTML = `
        <div class="dl-banner-wrap">
          ${bannerInner}
          <div class="dl-badges-overlay">
            <span class="dl-price-pill ${priceCls}">${priceTxt}</span>
            ${g.direct ? `<span class="dl-direct-pill">${directBadgeTxt}</span>` : ""}
            <span class="dl-plat-pill">${platTxt}</span>
          </div>
        </div>
        <div class="dl-card-body">
          <div class="dl-card-title-row">
            <span class="dl-emoji">${g.emoji}</span>
            <div class="dl-titles">
              <h3>${g.name}</h3>
              ${lang === "ar" && g.ar ? `<span class="dl-ar-name">${g.ar}</span>` : ""}
            </div>
            <button type="button" class="dl-fav-btn ${isFav ? "active" : ""}" aria-label="Favorite">${isFav ? "★" : "☆"}</button>
          </div>
          <p class="dl-note">${note || ""}</p>
          ${guideTxt ? `<div class="dl-guide-box">${guideTxt}</div>` : ""}
          <div class="dl-spec-row">
            <span class="dl-spec-pill ${LIGHT_SLUGS.has(g.slug) ? "is-light" : HEAVY_SLUGS.has(g.slug) ? "is-heavy" : "is-mid"}">${
              LIGHT_SLUGS.has(g.slug)
                ? (lang === "ar" ? "🟢 يشتغل على أي جهاز" : "🟢 Low-End Friendly")
                : HEAVY_SLUGS.has(g.slug)
                  ? (lang === "ar" ? "🔴 مواصفات عالية" : "🔴 High Spec")
                  : (lang === "ar" ? "🟡 جهاز متوسط" : "🟡 Mid Spec")
            }</span>
            ${SPEC_EST[g.slug] ? `<span class="dl-size-pill">💾 ~${SPEC_EST[g.slug]}</span>` : ""}
          </div>
          <div class="dl-buttons-grid">${btnsHtml}</div>
          <div class="dl-card-footer">
            <button type="button" class="dl-inst-btn ${isInst ? "active" : ""}">${isInst ? "✓ " + dict.markInstalled : dict.markTodo}</button>
            <button type="button" class="dl-copy-btn" data-slug="${g.slug}" data-name="${g.name}">${dict.copyBtn}</button>
          </div>
        </div>
      `;

      card.querySelectorAll("[data-open-unlock]").forEach(b => b.addEventListener("click", () => openUnlockModal()));
      card.querySelector(".dl-fav-btn")?.addEventListener("click", () => {
        if (favGames.has(g.slug)) favGames.delete(g.slug);
        else favGames.add(g.slug);
        saveSet("eclipse_fav_games", favGames);
        renderDownloads();
      });
      card.querySelector(".dl-inst-btn")?.addEventListener("click", () => {
        if (installedGames.has(g.slug)) installedGames.delete(g.slug);
        else installedGames.add(g.slug);
        saveSet("eclipse_installed_games", installedGames);
        renderDownloads();
      });

      const copyBtn = card.querySelector(".dl-copy-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const publicLink = (g.links || []).find(l => !isDirectType(l.type));
          const resolvedFirst = resolveLinkUrl((g.links || [])[0]);
          const urlToCopy = resolvedFirst || (publicLink ? publicLink.url : "");
          if (!urlToCopy) {
            showToast(dict.ulNeedCopy);
            openUnlockModal();
            return;
          }
          await safeCopy(urlToCopy);
          showToast(dict.copiedGame + g.name);
        });
      }
      grid.appendChild(card);
    });
  }

  function applyLang() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "AR";
    document.getElementById("dlSearch").placeholder = dict.searchPh;

    const mobileCount = GAMES.filter(g => g.cat === "mobile").length;
    const pcCount = GAMES.filter(g => g.cat === "pc").length;
    const directCount = GAMES.filter(g => g.direct).length;

    document.querySelectorAll("[data-dl-i18n]").forEach(el => {
      const k = el.getAttribute("data-dl-i18n");
      if (!dict[k]) return;
      if (k === "filterAll") el.textContent = `${dict[k]} (${GAMES.length})`;
      else if (k === "filterDirect") el.textContent = `${dict[k]} (${directCount})`;
      else if (k === "filterMobile") el.textContent = `${dict[k]} (${mobileCount})`;
      else if (k === "filterPc") el.textContent = `${dict[k]} (${pcCount})`;
      else el.textContent = dict[k];
    });
    const ulJoin = document.getElementById("dlUnlockJoinBtn");
    if (ulJoin) ulJoin.href = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";
    renderDownloads();
  }

  function focusHashGame() {
    const slug = (window.location.hash || "").replace(/^#/, "").trim();
    if (!slug) return;
    const el = document.getElementById(slug);
    if (!el) return;
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("dl-highlight");
      setTimeout(() => el.classList.remove("dl-highlight"), 2600);
    }, 150);
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireTopLinks();
    updateStats();
    applyLang();
    focusHashGame();

    if (unlockedFromUrl) {
      showToast(I18N[lang].ulSuccess);
      document.getElementById("directSpotlightBar")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    const ulModal = document.getElementById("dlUnlockModal");
    document.getElementById("dlUnlockClose")?.addEventListener("click", closeUnlockModal);
    ulModal?.addEventListener("click", (e) => { if (e.target === ulModal) closeUnlockModal(); });
    document.getElementById("dlUnlockJoinBtn")?.addEventListener("click", startAutoJoinVerification);
    const onReturnFromDiscord = () => {
      if (joinStartedAt && !document.hidden && (Date.now() - joinStartedAt) >= 1200) {
        completeJoinUnlock();
      }
    };
    window.addEventListener("focus", onReturnFromDiscord);
    document.addEventListener("visibilitychange", onReturnFromDiscord);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && ulModal && !ulModal.hidden) closeUnlockModal();
    });

    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("eclipse_lang", lang); } catch (_) {}
      applyLang();
    });

    document.querySelectorAll("[data-dl-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-dl-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCat = btn.getAttribute("data-dl-cat");
        renderDownloads();
      });
    });

    document.getElementById("storeFilter").addEventListener("change", (e) => {
      currentStore = e.target.value;
      renderDownloads();
    });
    document.getElementById("dlSort")?.addEventListener("change", renderDownloads);
    document.getElementById("shareMyGamesBtn")?.addEventListener("click", async () => {
      const picked = GAMES.filter(g => installedGames.has(g.slug) || favGames.has(g.slug));
      if (!picked.length) {
        showToast(lang === "ar" ? "علّم على ألعابك بـ ⭐ أو ✓ مثبّتة الأول!" : "Mark your favorite or installed games first!");
        return;
      }
      const names = picked.slice(0, 15).map(g => `${g.emoji} ${g.name}`).join(" • ");
      const txt = lang === "ar"
        ? `🎮 **ألعابي في سيرفر ECLIPSE EC (${picked.length}):**\n${names}\n💬 تعالو نلعب مع بعض: https://discord.gg/Xsfa9tuRNf`
        : `🎮 **My ECLIPSE EC Games (${picked.length}):**\n${names}\n💬 Let's squad up: https://discord.gg/Xsfa9tuRNf`;
      await safeCopy(txt);
      showToast(lang === "ar" ? `✅ تم نسخ قائمة الـ ${picked.length} لعبة لديسكورد!` : `✅ Copied ${picked.length} games for Discord!`);
    });

    document.getElementById("dlSearch").addEventListener("input", renderDownloads);

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        const s = document.getElementById("dlSearch");
        if (s) { e.preventDefault(); s.focus(); }
      }
    });

    const menuBtn = document.getElementById("menuToggleBtn");
    const drawer = document.getElementById("mobileDrawer");
    menuBtn.addEventListener("click", () => {
      const open = drawer.hasAttribute("hidden");
      if (open) drawer.removeAttribute("hidden");
      else drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    const backTop = document.getElementById("backTop");
    const prog = document.getElementById("scrollProgress");
    window.addEventListener("scroll", () => {
      const st = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = dh > 0 ? `${Math.min(100, (st / dh) * 100)}%` : "0%";
      backTop.classList.toggle("visible", st > 350);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  });
})();
