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

  // Real Discord Server Membership Gate (Discord OAuth2 + In-Server Bot /unlock link)
  const OAUTH_STORAGE_KEY = "eclipse_dl_oauth_v3";
  const OAUTH_STATE_KEY = "eclipse_dl_oauth_state_v1";
  const OAUTH_TTL_MS = 7 * 24 * 60 * 60 * 1000;
  // Internal decode cipher (only used after verified server membership via Discord OAuth2 or Bot /unlock)
  const _k = [69,67,76,73,80,83,69,45,50,52,57,45,86,73,80].map(c => String.fromCharCode(c)).join("");

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fnv1a32(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, "0");
  }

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

  let verifiedMember = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(OAUTH_STORAGE_KEY) || "null");
      if (raw && raw.guildOk === true && (Date.now() - (raw.ts || 0)) < OAUTH_TTL_MS) {
        return raw;
      }
      if (raw) localStorage.removeItem(OAUTH_STORAGE_KEY);
    } catch (_) {}
    return null;
  })();

  let unlockedFromUrl = false;
  let pendingOAuthToken = "";
  let oauthErrorPending = "";
  let autoStartOAuth = false;

  try {
    if (window.location.hostname === "localhost" && window.location.port === "8080") {
      window.location.replace(`http://127.0.0.1:8080/downloads.html${window.location.search}${window.location.hash}`);
      return;
    }
    const searchParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams((window.location.hash || "").replace(/^#/, ""));
    let urlChanged = false;

    if (searchParams.has("autooauth")) {
      autoStartOAuth = searchParams.get("autooauth") === "1";
      searchParams.delete("autooauth");
      urlChanged = true;
    }

    const botCode = searchParams.get("unlock");
    if (searchParams.has("unlock")) {
      searchParams.delete("unlock");
      urlChanged = true;
      const cleanCode = String(botCode || "").trim().toUpperCase();
      if (/^[\x20-\x7e]+$/.test(cleanCode) && fnv1a32(cleanCode) === "d4cdf068") {
        verifiedMember = {
          uid: "bot-dm",
          username: "ECLIPSE Member (Bot)",
          guildOk: true,
          method: "bot",
          ts: Date.now(),
        };
        try { localStorage.setItem(OAUTH_STORAGE_KEY, JSON.stringify(verifiedMember)); } catch (_) {}
        unlockedFromUrl = true;
      }
    }

    if (searchParams.has("joined")) {
      searchParams.delete("joined");
      urlChanged = true;
    }

    const oauthErr = hashParams.get("error") || searchParams.get("error");
    if (oauthErr) {
      oauthErrorPending = String(oauthErr);
      searchParams.delete("error");
      searchParams.delete("error_description");
      hashParams.delete("error");
      hashParams.delete("error_description");
      hashParams.delete("state");
      urlChanged = true;
    }

    const tok = hashParams.get("access_token");
    if (tok) {
      const returnedState = hashParams.get("state") || "";
      let expectedState = "";
      try {
        expectedState = sessionStorage.getItem(OAUTH_STATE_KEY) || "";
        sessionStorage.removeItem(OAUTH_STATE_KEY);
      } catch (_) {}
      ["access_token", "token_type", "expires_in", "scope", "state"].forEach(k => hashParams.delete(k));
      urlChanged = true;
      if (!returnedState || !expectedState || returnedState !== expectedState) {
        oauthErrorPending = "state_mismatch";
      } else {
        pendingOAuthToken = tok;
      }
    }

    if (urlChanged) {
      const cleanQs = searchParams.toString();
      const cleanHash = hashParams.toString();
      const cleanUrl = `${window.location.pathname}${cleanQs ? "?" + cleanQs : ""}${cleanHash ? "#" + cleanHash : ""}`;
      window.history.replaceState(null, "", cleanUrl);
    }
  } catch (_) {}

  const isDirectType = (t) => t === "direct_game" || t === "direct_launcher";
  const isDirectUnlocked = () => Boolean(verifiedMember && verifiedMember.guildOk === true);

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
      navWebTools: "🌐 المواقع",
      navLive: "🔴 اللايفات",
      goHomeTitle: "العودة للرئيسية",
      goHomeSub: "خريطة السيرفر، الرتب، الألعاب وأدوات السكواد",
      goMediaTitle: "الأنمي والمانهوا والمشاهدة",
      goMediaSub: "ترشيحات + مفضلتك + Watch Party",
      goLiveTitle: "صفحة اللايفات والحسابات",
      goLiveSub: "مشغّل Kick المباشر وحسابات steex.b1",
      dockHome: "الرئيسية",
      dockDl: "الألعاب",
      dockMedia: "الميديا",
      dockSetups: "التجميعات",
      dockTools: "المواقع",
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
      heroSubtitle: "جمعنا لك 174 لعبة وأداة VPN (مجانية ومدفوعة لـ PC والموبايل) تشمل السيارات والتفحيط وألعاب السلسلة والتسلق Co-op مع روابط المتاجر الرسمية!",
      statGames: "لعبة",
      statFree: "مجانية",
      statPaid: "مدفوعة",
      statSafe: "🛡️ متاجر رسمية + روابط Gofile موثوقة",
      filterAll: "الكل",
      filterDirect: "🚀 تحميل مباشر",
      filterMobile: "موبايل",
      filterPc: "كمبيوتر / Crossplay",
      filterCars: "🏎️ سيارات وسباقات",
      filterCoop: "⛓️ سلسلة وتسلق",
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
      ulBadge: "🛡️ ECLIPSE EC MEMBERS ONLY",
      ulTitle: "تحقق من عضويتك لفتح التحميل المباشر",
      ulDesc: "المتاجر الرسمية مفتوحة للجميع مجاناً. أما التحميلات المباشرة الحصرية (Downhill و R.E.P.O. و VPN و Among Us PC) فتفتح فقط لأعضاء سيرفر ECLIPSE EC بعد التحقق الفعلي عبر Discord!",
      ulStep1: "إذا لم تنضم بعد، ادخل سيرفر ECLIPSE EC من الزر الأول.",
      ulStep2: "اضغط «تحقق عبر Discord» للسماح بفحص عضويتك وفتح الروابط فوراً!",
      ulJoinBtn: "🚀 1. دخول سيرفر ECLIPSE EC ↗",
      ulThen: "ثم للتحقق الفعلي",
      ulVerifyBtn: "🛡️ 2. تحقق عبر Discord OAuth2 وافتح التحميل",
      ulChecking: "⏳ جاري التحقق عبر Discord API من عضويتك في السيرفر...",
      ulBotTip: "💡 أو اكتب <code>/downloads</code> داخل سيرفر الديسكورد للحصول على رابط دخول مباشر لحسابك.",
      ulSuccess: "🔓 تم التحقق من عضويتك في ECLIPSE EC! جميع التحميلات المباشرة مفتوحة الآن.",
      ulLockBtn: "🔒 تحقق من عضوية السيرفر لفتح التحميل",
      ulNeedCopy: "🔒 يجب التحقق من عضويتك في سيرفر ECLIPSE EC لفتح هذا الرابط!",
      ulAuthCancelled: "❌ تم إلغاء التحقق عبر Discord. اضغط زر التحقق مجدداً عند الجاهزية.",
      ulStateMismatch: "❌ انتهت صلاحية جلسة التحقق أو حدث عدم تطابق أمني. أعد المحاولة الآن.",
      ulHttpOnly: "⚠️ التحقق التلقائي عبر Discord OAuth2 يعمل عند فتح الموقع على Netlify أو http://127.0.0.1:8080 (وليس file://). ويمكنك أيضاً كتابة /downloads داخل سيرفر الديسكورد!",
      ulFileProtoHint: "⚠️ أنت فاتح الملف مباشرة من الجهاز (file://). افتح الموقع عبر أحد الرابطين بالأسفل ليشتغل Discord OAuth2:",
      ulOpenNetlify: "🌐 فتح على Netlify ↗",
      ulOpenLocal: "🖥️ السيرفر المحلي (8080) ↗",
      ulApiErr: "⚠️ تعذّر الاتصال بـ Discord API للتحقق الآن. تأكد من الإنترنت أو جرّب /downloads داخل الديسكورد.",
      ulNotInServer: (u) => `❌ الحساب @${u} غير موجود في سيرفر ECLIPSE EC! ادخل السيرفر من الخطوة 1 ثم أعد التحقق.`,
      ulVerifiedUser: (u) => `✅ تم توثيق العضو: @${u}`,
    },
    en: {
      pageTitle: "Official Game Downloads — ECLIPSE EC 🌑",
      brandSub: "Game Downloads Hub",
      navHome: "🏠 Home",
      navDownloads: "⬇️ Downloads",
      navMedia: "🎬 Media",
      navSetups: "🖥️ Setups",
      navWebTools: "🌐 Websites",
      navLive: "🔴 Live",
      goHomeTitle: "Back to Home",
      goHomeSub: "Features, ranks, arenas & squad tools",
      goMediaTitle: "Anime, Manhwa & Watch Party",
      goMediaSub: "Curated picks, Watchlist & Watch Party",
      goLiveTitle: "Live & Socials Page",
      goLiveSub: "Embedded Kick player & steex.b1 links",
      dockHome: "Home",
      dockDl: "Games",
      dockMedia: "Media",
      dockSetups: "Setups",
      dockTools: "Websites",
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
      heroSubtitle: "174 curated free & paid PC and mobile games — racing, drifting, co-op climbing & Gaming VPN with official stores + direct downloads.",
      statGames: "Games",
      statFree: "Free",
      statPaid: "Paid",
      statSafe: "🛡️ Official Stores & Trusted Gofile",
      filterAll: "All",
      filterDirect: "🚀 Direct Links",
      filterMobile: "Mobile",
      filterPc: "PC / Crossplay",
      filterCars: "🏎️ Cars & Racing",
      filterCoop: "⛓️ Climbing & Co-op",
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
      ulBadge: "🛡️ ECLIPSE EC MEMBERS ONLY",
      ulTitle: "Verify Server Membership to Unlock",
      ulDesc: "Official stores stay open for everyone. Exclusive server direct downloads (Downhill, R.E.P.O., VPN & Among Us PC) unlock only after real Discord membership verification!",
      ulStep1: "Not in the server yet? Join ECLIPSE EC using button 1 first.",
      ulStep2: "Click 'Verify with Discord OAuth2' to check your guild list and unlock instantly!",
      ulJoinBtn: "🚀 1. Join ECLIPSE EC Server ↗",
      ulThen: "Then verify membership",
      ulVerifyBtn: "🛡️ 2. Verify with Discord OAuth2 & Unlock",
      ulChecking: "⏳ Checking your Discord server membership via API...",
      ulBotTip: "💡 Or run <code>/downloads</code> inside the Discord server to get your personal unlock link.",
      ulSuccess: "🔓 Membership verified! All direct server downloads are now unlocked.",
      ulLockBtn: "🔒 Verify Discord Membership to Unlock",
      ulNeedCopy: "🔒 Verify your ECLIPSE EC membership via Discord to unlock this link!",
      ulAuthCancelled: "❌ Discord authorization was cancelled. Click Verify again when ready.",
      ulStateMismatch: "❌ Verification state mismatch or expired session. Please click Verify again.",
      ulHttpOnly: "⚠️ Discord OAuth2 works on HTTPS (Netlify) or http://127.0.0.1:8080 (not raw file://). Or run /downloads in Discord!",
      ulFileProtoHint: "⚠️ You opened the local file directly (file://). Open one of these links so Discord OAuth2 works:",
      ulOpenNetlify: "🌐 Open on Netlify ↗",
      ulOpenLocal: "🖥️ Local Server (8080) ↗",
      ulApiErr: "⚠️ Could not reach Discord API to verify membership. Try again or use /downloads inside Discord.",
      ulNotInServer: (u) => `❌ Account @${u} is NOT a member of ECLIPSE EC! Join the server in Step 1 then click Verify again.`,
      ulVerifiedUser: (u) => `✅ Verified member: @${u}`,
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
    { id: "mobile_squad", lblAr: "📱 سكواد الموبايل", lblEn: "📱 Mobile Squad", slugs: ["free_fire", "pubg_mobile", "cod_mobile", "blood_strike", "mobile_legends", "delta_force", "carx_street", "wuthering_waves"] },
    { id: "free_comp", lblAr: "🏆 مجانية تنافسية", lblEn: "🏆 Free Competitive", slugs: ["valorant", "cs2", "league_of_legends", "dota2", "apex_legends", "overwatch2", "rocket_league", "delta_force", "pubg_pc", "the_finals"] },
    { id: "cars_racing", lblAr: "🏎️ سيارات وتفحيط", lblEn: "🏎️ Cars & Drifting", slugs: ["forza_horizon", "forza_motorsport", "assetto_corsa", "assetto_corsa_comp", "carx_drift_online", "carx_drift_2", "carx_street", "car_parking", "car_parking_2", "fr_legends", "asphalt_legends", "nfs_heat", "nfs_unbound", "nfs_payback", "nfs_most_wanted", "nfs_hot_pursuit", "nfs_rivals", "burnout_paradise", "the_crew_motorfest", "the_crew_2", "beamng_drive", "trackmania", "dirt_rally_2", "ea_sports_wrc", "art_of_rally", "automobilista_2", "grid_legends", "f1_24", "jdm_drift", "inertial_drift", "motogp_24", "wreckfest", "my_summer_car", "euro_truck_sim_2", "american_truck_sim", "snowrunner", "mudrunner", "pacific_drive"] },
    { id: "coop_climb", lblAr: "⛓️ سلسلة وتسلق Co-op", lblEn: "⛓️ Climbing & Co-op", slugs: ["chained_together", "chained_parkour", "peak", "carry_the_glass", "bread_and_fred", "unravel_two", "biped", "split_fiction", "only_climb", "difficult_climbing", "getting_over_it", "altf4", "altf42", "heave_ho", "human_fall_flat", "pico_park", "pico_park_2", "party_animals", "gang_beasts", "super_bunny_man", "overcooked_2", "overcooked_ayce", "plateup", "moving_out_2", "stick_fight", "we_were_here_forever", "keep_talking", "mount_your_friends", "pogostuck", "octodad", "lovers_spacetime", "tools_up"] },
    { id: "horror", lblAr: "👻 سهرة رعب وضحك", lblEn: "👻 Horror & Chaos", slugs: ["phasmophobia", "repo", "l4d2", "among_us", "liars_bar", "lockdown_protocol", "content_warning", "devour", "escape_the_backrooms", "buckshot_roulette", "goose_goose_duck", "pummel_party"] },
    { id: "chill", lblAr: "✨ لعب هادئ / مفتوح", lblEn: "✨ Chill & Sandbox", slugs: ["minecraft", "roblox", "gta_v", "gta_sa", "forza_horizon", "stumble_guys", "schedule_i", "the_forest", "raft", "human_fall_flat", "it_takes_two", "assetto_corsa"] },
  ];
  const CARS_SLUGS = new Set(STARTER_PACKS[2].slugs);
  const COOP_SLUGS = new Set(STARTER_PACKS[3].slugs);

  let lastModalErr = null;

  function renderUnlockModalState({ checking = false, errSpec = null } = {}) {
    const dict = I18N[lang];
    const spinEl = document.getElementById("dlUnlockSpinner");
    const errEl = document.getElementById("dlUnlockError");
    const fileBox = document.getElementById("dlFileProtoBox");
    const userEl = document.getElementById("dlUnlockUserBox");
    const verifyBtn = document.getElementById("dlOauthVerifyBtn");
    if (spinEl) spinEl.hidden = !checking;
    if (verifyBtn) verifyBtn.disabled = checking;
    if (fileBox) fileBox.hidden = location.protocol !== "file:";

    if (errSpec !== undefined) lastModalErr = errSpec;
    if (errEl) {
      if (lastModalErr) {
        const msg = typeof dict[lastModalErr.key] === "function"
          ? dict[lastModalErr.key](lastModalErr.arg || "")
          : (dict[lastModalErr.key] || lastModalErr.raw || "");
        errEl.textContent = msg;
        errEl.hidden = !msg;
      } else {
        errEl.textContent = "";
        errEl.hidden = true;
      }
    }
    if (userEl) {
      if (isDirectUnlocked() && verifiedMember?.username) {
        userEl.textContent = dict.ulVerifiedUser(verifiedMember.username);
        userEl.hidden = false;
      } else {
        userEl.textContent = "";
        userEl.hidden = true;
      }
    }
  }

  function openUnlockModal(errSpec = null) {
    const modal = document.getElementById("dlUnlockModal");
    if (!modal) return;
    renderUnlockModalState({ checking: false, errSpec });
    modal.hidden = false;
    document.body.classList.add("cmdk-open");
  }

  function closeUnlockModal() {
    const modal = document.getElementById("dlUnlockModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("cmdk-open");
  }

  function lockDirectSession() {
    verifiedMember = null;
    try { localStorage.removeItem(OAUTH_STORAGE_KEY); } catch (_) {}
    renderDownloads();
    showToast(lang === "ar" ? "🔒 تم قفل التحميلات المباشرة." : "🔒 Direct downloads locked.");
  }

  function getOAuthRedirectUri() {
    const rawSite = String(cfg.siteUrl || "https://eclipse-ec.netlify.app/").trim().replace(/\/+$/, "");
    let prodOrigin = "https://eclipse-ec.netlify.app";
    let prodHost = "eclipse-ec.netlify.app";
    try {
      const u = new URL(rawSite);
      prodOrigin = u.origin;
      prodHost = u.hostname;
    } catch (_) {}

    const loc = window.location;
    // Production Netlify (fixes Netlify Pretty URLs /downloads or /downloads/ -> /downloads.html)
    if (loc.hostname === prodHost || loc.hostname === "eclipse-ec.netlify.app") {
      return `${prodOrigin}/downloads.html`;
    }
    // Local preview server on port 8080 (both 127.0.0.1 and localhost, with or without .html)
    if ((loc.hostname === "127.0.0.1" || loc.hostname === "localhost") && loc.port === "8080") {
      return "http://127.0.0.1:8080/downloads.html";
    }
    // Local ephemeral/dev HTTP server
    if (loc.hostname === "127.0.0.1" || loc.hostname === "localhost") {
      return `${loc.origin}/downloads.html`;
    }
    // Deploy preview or alternate mirror -> route through registered production Netlify URL
    return `${prodOrigin}/downloads.html`;
  }

  function startDiscordOAuth() {
    if (!location.protocol.startsWith("http")) {
      openUnlockModal({ key: "ulHttpOnly" });
      showToast(I18N[lang].ulHttpOnly);
      return;
    }
    const redirectUri = getOAuthRedirectUri();
    let expectedOrigin = window.location.origin;
    try { expectedOrigin = new URL(redirectUri).origin; } catch (_) {}
    if (window.location.origin !== expectedOrigin) {
      window.location.assign(`${redirectUri}?autooauth=1`);
      return;
    }

    const clientId = String(cfg.clientId || "1504946038656467014").trim();
    const state = `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
    try { sessionStorage.setItem(OAUTH_STATE_KEY, state); } catch (_) {}
    openUnlockModal(null);
    renderUnlockModalState({ checking: true, errSpec: null });

    const authUrl = "https://discord.com/oauth2/authorize"
      + `?client_id=${encodeURIComponent(clientId)}`
      + "&response_type=token"
      + `&scope=${encodeURIComponent("identify guilds")}`
      + `&redirect_uri=${encodeURIComponent(redirectUri)}`
      + `&state=${encodeURIComponent(state)}`;
    window.location.assign(authUrl);
  }

  async function verifyDiscordOAuthToken(accessToken) {
    openUnlockModal(null);
    renderUnlockModalState({ checking: true, errSpec: null });
    const targetGuildId = String(cfg.guildId || "1348700932367454249").trim();
    const hdrs = { Authorization: `Bearer ${accessToken}` };

    const fetchWithAbort = async (url) => {
      const ctrl = new AbortController();
      const tm = setTimeout(() => ctrl.abort(), 10000);
      try {
        return await fetch(url, { headers: hdrs, cache: "no-store", signal: ctrl.signal });
      } finally {
        clearTimeout(tm);
      }
    };

    try {
      const [uRes, gRes] = await Promise.all([
        fetchWithAbort("https://discord.com/api/v10/users/@me"),
        fetchWithAbort("https://discord.com/api/v10/users/@me/guilds"),
      ]);
      if (!uRes.ok || !gRes.ok) {
        throw new Error(`HTTP_${uRes.status}_${gRes.status}`);
      }
      const [user, guilds] = await Promise.all([uRes.json(), gRes.json()]);
      const uname = String(user?.username || user?.global_name || "Discord User");
      const inGuild = Array.isArray(guilds) && guilds.some(g => String(g.id) === targetGuildId);

      if (!inGuild) {
        verifiedMember = null;
        try { localStorage.removeItem(OAUTH_STORAGE_KEY); } catch (_) {}
        renderDownloads();
        renderUnlockModalState({ checking: false, errSpec: { key: "ulNotInServer", arg: uname } });
        return;
      }

      verifiedMember = {
        uid: String(user?.id || ""),
        username: uname,
        displayName: String(user?.global_name || uname),
        guildOk: true,
        method: "oauth2",
        ts: Date.now(),
      };
      try { localStorage.setItem(OAUTH_STORAGE_KEY, JSON.stringify(verifiedMember)); } catch (_) {}
      renderUnlockModalState({ checking: false, errSpec: null });
      closeUnlockModal();
      renderDownloads();
      showToast(I18N[lang].ulSuccess);
      document.getElementById("directSpotlightBar")?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (_) {
      verifiedMember = null;
      try { localStorage.removeItem(OAUTH_STORAGE_KEY); } catch (_) {}
      renderDownloads();
      renderUnlockModalState({ checking: false, errSpec: { key: "ulApiErr" } });
    }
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
        ? "المتاجر الرسمية مفتوحة للجميع. أما روابط Gofile المباشرة فتفتح فقط بعد التحقق الفعلي من عضويتك في ECLIPSE EC عبر Discord OAuth2!"
        : "Official stores stay open for everyone. Verify your ECLIPSE EC membership via Discord OAuth2 to unlock direct Gofile links!");

    const verifiedLabel = verifiedMember?.username
      ? `✅ @${escHtml(verifiedMember.username)}`
      : (lang === "ar" ? "✅ عضو ECLIPSE EC" : "✅ ECLIPSE Member");

    const gateActions = unlocked
      ? `<div class="dds-gate-actions">
          <span class="dds-verified-pill">${verifiedLabel}</span>
          <button type="button" class="dds-lock-session" data-lock-direct>${lang === "ar" ? "🔒 إقفال" : "🔒 Lock"}</button>
          <button type="button" class="dds-filter-jump" data-jump-direct>${lang === "ar" ? "عرض في القائمة ↓" : "Filter List ↓"}</button>
        </div>`
      : `<div class="dds-gate-actions">
          <button type="button" class="btn-kick-primary btn-sm-pill" data-open-unlock="1">${lang === "ar" ? "🔓 تحقق لفتح التحميل" : "🔓 Verify to Unlock"}</button>
          <button type="button" class="dds-verify-inline" data-start-oauth="1">${lang === "ar" ? "🛡️ Discord OAuth2" : "🛡️ Discord OAuth2"}</button>
          <button type="button" class="dds-filter-jump" data-jump-direct>${lang === "ar" ? "عرض ↓" : "Filter ↓"}</button>
        </div>`;

    const cards = directs.map(g => {
      const note = lang === "ar" ? (g.guideAr || g.noteAr) : (g.guideEn || g.noteEn);
      const hasLauncher = (g.links || []).some(l => l.type === "direct_launcher");
      const hasMobile = (g.links || []).some(l => l.type === "google_play" || l.type === "app_store");
      const badgeTxt = !unlocked
        ? (lang === "ar" ? "🔒 حصري للسيرفر" : "🔒 Members Only")
        : hasLauncher
          ? (lang === "ar" ? "⚡ لعبة + مشغّل" : "⚡ Game + Launcher")
          : hasMobile
            ? (lang === "ar" ? "⚡ مباشر PC + موبايل" : "⚡ PC Direct + Mobile")
            : (lang === "ar" ? "⚡ مباشر PC (Gofile)" : "⚡ Direct PC (Gofile)");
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
    host.querySelector("[data-lock-direct]")?.addEventListener("click", lockDirectSession);
    host.querySelectorAll("[data-open-unlock]").forEach(b => b.addEventListener("click", () => openUnlockModal(null)));
    host.querySelectorAll("[data-start-oauth]").forEach(b => b.addEventListener("click", startDiscordOAuth));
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

  const LIGHT_SLUGS = new Set([
    "downhill","gaming_vpn","free_fire","blood_strike","pubg_mobile","cod_mobile","brawl_stars","stumble_guys","efootball","mobile_legends","arena_breakout","car_parking","car_parking_2","carx_drift_2","fr_legends",
    "valorant","minecraft","roblox","rocket_league","league_of_legends","among_us","repo","terraria","stardew_valley","hollow_knight","hades","lethal_company",
    "geometry_dash","clash_royale","clash_of_clans","wild_rift","trackmania","fall_guys","brawlhalla","unturned","garrys_mod","deep_rock_galactic",
    "goose_goose_duck","liars_bar","lockdown_protocol","content_warning","devour","escape_the_backrooms","buckshot_roulette","pummel_party","human_fall_flat",
    "gta_sa","dead_cells","the_forest","raft","supermarket_sim","project_zomboid","portal_2","payday_2",
    "peak","carry_the_glass","bread_and_fred","only_climb","difficult_climbing","getting_over_it","altf4","altf42","chained_parkour","heave_ho","gang_beasts","pico_park","pico_park_2","super_bunny_man","overcooked_2","stick_fight","my_summer_car","asphalt_legends",
    "unravel_two","biped","plateup","moving_out_2","keep_talking","mount_your_friends","pogostuck","octodad","lovers_spacetime","tools_up","art_of_rally","mudrunner","burnout_paradise","nfs_most_wanted","valheim","cuphead"
  ]);
  const HEAVY_SLUGS = new Set([
    "cyberpunk_2077","rdr2","baldurs_gate_3","warzone","elden_ring","forza_horizon","forza_motorsport","gta_v","destiny_2","rust",
    "delta_force","wuthering_waves","sons_of_the_forest","it_takes_two","split_fiction","witcher_3","god_of_war","re4_remake","ark_survival","nfs_unbound","the_crew_motorfest","f1_24","snowrunner",
    "helldivers_2","black_myth_wukong","space_marine_2","ea_sports_wrc","pacific_drive","the_first_descendant"
  ]);
  const SPEC_EST = {
    downhill: "2.56 GB", repo: "1 GB (PC)", brawlhalla: "2 GB", unturned: "4 GB", garrys_mod: "5 GB",
    chained_together: "6 GB", deep_rock_galactic: "3 GB", euro_truck_sim_2: "25 GB", beamng_drive: "45 GB",
    cyberpunk_2077: "70 GB", rdr2: "120 GB", baldurs_gate_3: "130 GB", warzone: "95 GB",
    elden_ring: "60 GB", forza_horizon: "110 GB", gta_v: "115 GB", destiny_2: "105 GB",
    genshin_impact: "75 GB", rainbow_six: "60 GB", valorant: "32 GB", cs2: "35 GB",
    fortnite: "45 GB", apex_legends: "65 GB", overwatch2: "50 GB", minecraft: "2 GB",
    roblox: "1 GB", among_us: "618 MB (PC)", terraria: "600 MB", stardew_valley: "1 GB", hollow_knight: "9 GB",
    delta_force: "55 GB", wuthering_waves: "30 GB", goose_goose_duck: "1 GB", carx_street: "4 GB",
    pubg_pc: "40 GB", the_finals: "35 GB", schedule_i: "8 GB", liars_bar: "4 GB",
    lockdown_protocol: "4 GB", content_warning: "4 GB", devour: "5 GB", escape_the_backrooms: "12 GB",
    buckshot_roulette: "500 MB", pummel_party: "2 GB", human_fall_flat: "1.5 GB", gta_sa: "18 GB",
    subnautica: "20 GB", dead_cells: "1 GB", the_forest: "5 GB", sons_of_the_forest: "20 GB",
    raft: "10 GB", ranch_simulator: "15 GB", supermarket_sim: "5 GB", project_zomboid: "5 GB",
    it_takes_two: "50 GB", a_way_out: "25 GB", assetto_corsa: "30 GB", nfs_heat: "50 GB",
    portal_2: "8 GB", dying_light: "40 GB", payday_2: "45 GB", ark_survival: "60 GB",
    witcher_3: "50 GB", god_of_war: "70 GB", re4_remake: "67 GB",
    peak: "3 GB", carry_the_glass: "2 GB", bread_and_fred: "1.5 GB", only_climb: "5 GB",
    difficult_climbing: "2 GB", getting_over_it: "2 GB", altf4: "4 GB", heave_ho: "1 GB",
    gang_beasts: "2 GB", party_animals: "12 GB", pico_park: "200 MB", super_bunny_man: "1 GB",
    overcooked_2: "8 GB", stick_fight: "400 MB", asphalt_legends: "6 GB", carx_drift_2: "2.5 GB",
    car_parking_2: "1.8 GB", fr_legends: "350 MB", carx_drift_online: "8 GB", assetto_corsa_comp: "50 GB",
    nfs_unbound: "50 GB", nfs_payback: "30 GB", the_crew_motorfest: "45 GB", forza_motorsport: "130 GB",
    dirt_rally_2: "100 GB", f1_24: "100 GB", wreckfest: "32 GB", my_summer_car: "1 GB",
    snowrunner: "45 GB", american_truck_sim: "25 GB",
    pico_park_2: "300 MB", unravel_two: "8 GB", biped: "8 GB", altf42: "5 GB",
    chained_parkour: "3 GB", split_fiction: "85 GB", plateup: "2 GB", moving_out_2: "4 GB",
    overcooked_ayce: "8 GB", we_were_here_forever: "25 GB", keep_talking: "1 GB", mount_your_friends: "500 MB",
    pogostuck: "1 GB", octodad: "3 GB", lovers_spacetime: "1.5 GB", tools_up: "3 GB",
    ea_sports_wrc: "80 GB", mudrunner: "2 GB", pacific_drive: "25 GB", burnout_paradise: "8 GB",
    nfs_most_wanted: "20 GB", nfs_hot_pursuit: "45 GB", nfs_rivals: "30 GB", grid_legends: "50 GB",
    the_crew_2: "60 GB", art_of_rally: "8 GB", automobilista_2: "60 GB", jdm_drift: "20 GB",
    inertial_drift: "2 GB", motogp_24: "26 GB", helldivers_2: "100 GB", black_myth_wukong: "130 GB",
    space_marine_2: "75 GB", satisfactory: "20 GB", no_mans_sky: "15 GB", grounded: "8 GB",
    valheim: "1.5 GB", dayz: "25 GB", v_rising: "12 GB", cuphead: "4 GB",
    risk_of_rain_2: "4 GB", once_human: "55 GB", the_first_descendant: "50 GB", halo_infinite: "48 GB",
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
            : currentCat === "cars"
              ? CARS_SLUGS.has(g.slug)
              : currentCat === "coop"
                ? COOP_SLUGS.has(g.slug)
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
        || (g.noteAr && g.noteAr.toLowerCase().includes(query))
        || (g.noteEn && g.noteEn.toLowerCase().includes(query))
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

      const guideTxt = (g.direct || g.guideAr || g.guideEn) ? (lang === "ar" ? g.guideAr : g.guideEn) : "";
      const directBadgeTxt = g.direct
        ? ((g.links || []).some(l => l.type === "direct_launcher")
          ? (lang === "ar" ? "⚡ مباشر (لعبة + مشغّل)" : "⚡ Direct + Launcher")
          : (g.links || []).some(l => l.type === "google_play" || l.type === "app_store")
            ? (lang === "ar" ? "⚡ مباشر PC + موبايل" : "⚡ PC Direct + Mobile")
            : (lang === "ar" ? "⚡ مباشر PC (Gofile)" : "⚡ Direct PC (Gofile)"))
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
      else if (k === "ulBotTip") el.innerHTML = dict[k];
      else el.textContent = dict[k];
    });
    const ulJoin = document.getElementById("dlUnlockJoinBtn");
    if (ulJoin) ulJoin.href = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";
    if (lastModalErr) renderUnlockModalState({ checking: false, errSpec: lastModalErr });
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
    document.getElementById("dlOauthVerifyBtn")?.addEventListener("click", startDiscordOAuth);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && ulModal && !ulModal.hidden) closeUnlockModal();
    });

    if (pendingOAuthToken) {
      const tok = pendingOAuthToken;
      pendingOAuthToken = "";
      verifyDiscordOAuthToken(tok);
    } else if (oauthErrorPending) {
      const key = oauthErrorPending === "state_mismatch" ? "ulStateMismatch" : "ulAuthCancelled";
      oauthErrorPending = "";
      openUnlockModal({ key });
    } else if (autoStartOAuth && !isDirectUnlocked()) {
      startDiscordOAuth();
    }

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
