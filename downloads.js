(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const GAMES = window.ECLIPSE_GAMES_DOWNLOADS || [];

  const STORE_META = {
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
      heroSubtitle: "جمعنا لك جميع الـ 56 لعبة مع روابط التحميل الرسمية لكل منصة (Steam • Epic Games • Riot • Google Play • App Store).",
      statGames: "لعبة",
      statFree: "مجانية",
      statPaid: "مدفوعة",
      statSafe: "🛡️ متاجر رسمية فقط",
      filterAll: "الكل",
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
      heroSubtitle: "All 56 curated games with direct official store links (Steam • Epic Games • Riot • Google Play • App Store).",
      statGames: "Games",
      statFree: "Free",
      statPaid: "Paid",
      statSafe: "🛡️ Official Stores Only",
      filterAll: "All",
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

  function renderTrackerAndStores() {
    const txt = document.getElementById("installedProgressText");
    const bar = document.getElementById("installedProgressBar");
    const pct = GAMES.length ? Math.round((installedGames.size / GAMES.length) * 100) : 0;
    if (txt) txt.textContent = `${installedGames.size} / ${GAMES.length} (${pct}%)`;
    if (bar) bar.style.width = `${pct}%`;

    const quick = document.getElementById("storeQuickBar");
    if (!quick) return;
    const storeDefs = [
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

  const LIGHT_SLUGS = new Set(["free_fire","blood_strike","pubg_mobile","cod_mobile","brawl_stars","stumble_guys","efootball","mobile_legends","arena_breakout","car_parking","valorant","minecraft","roblox","rocket_league","league_of_legends","among_us","terraria","stardew_valley","hollow_knight","hades","lethal_company","geometry_dash","clash_royale","clash_of_clans","wild_rift","trackmania","fall_guys"]);
  const HEAVY_SLUGS = new Set(["cyberpunk_2077","rdr2","baldurs_gate_3","warzone","elden_ring","forza_horizon","gta_v","destiny_2","rust"]);
  const SPEC_EST = {
    cyberpunk_2077: "70 GB", rdr2: "120 GB", baldurs_gate_3: "130 GB", warzone: "95 GB",
    elden_ring: "60 GB", forza_horizon: "110 GB", gta_v: "115 GB", destiny_2: "105 GB",
    genshin_impact: "75 GB", rainbow_six: "60 GB", valorant: "32 GB", cs2: "35 GB",
    fortnite: "45 GB", apex_legends: "65 GB", overwatch2: "50 GB", minecraft: "2 GB",
    roblox: "1 GB", among_us: "500 MB", terraria: "600 MB", stardew_valley: "1 GB", hollow_knight: "9 GB",
  };

  function renderDownloads() {
    const grid = document.getElementById("downloadsGrid");
    const countEl = document.getElementById("dlResultCount");
    const query = (document.getElementById("dlSearch")?.value || "").trim().toLowerCase();
    const dict = I18N[lang];

    const filtered = GAMES.filter(g => {
      const catOk = currentCat === "all"
        || (currentCat === "free" || currentCat === "paid"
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

      const btnsHtml = g.links.map(l => {
        const meta = STORE_META[l.type] || STORE_META.official;
        const lbl = lang === "ar" ? l.labelAr : l.labelEn;
        return `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="dl-store-btn ${meta.cls}">
          <span class="dl-store-ico">${meta.icon}</span>
          <span>${lbl}</span>
          <span class="dl-ext">↗</span>
        </a>`;
      }).join("");

      const isFav = favGames.has(g.slug);
      const isInst = installedGames.has(g.slug);
      if (isInst) card.classList.add("is-installed");

      const bannerInner = g.noBanner
        ? `<div class="dl-banner-fallback" style="--game-col:${g.col || "#8b5cf6"}"><span>${g.emoji}</span><strong>${g.name}</strong></div>`
        : `<img src="assets/games/${g.slug}.webp" alt="${g.name}" class="game-banner-img" loading="lazy" decoding="async" />`;

      card.innerHTML = `
        <div class="dl-banner-wrap">
          ${bannerInner}
          <div class="dl-badges-overlay">
            <span class="dl-price-pill ${priceCls}">${priceTxt}</span>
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
            <button type="button" class="dl-copy-btn" data-url="${g.links[0]?.url || ""}" data-name="${g.name}">${dict.copyBtn}</button>
          </div>
        </div>
      `;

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
          const url = copyBtn.getAttribute("data-url");
          const nm = copyBtn.getAttribute("data-name");
          if (url) {
            await safeCopy(url);
            showToast(dict.copiedGame + nm);
          }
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

    document.querySelectorAll("[data-dl-i18n]").forEach(el => {
      const k = el.getAttribute("data-dl-i18n");
      if (!dict[k]) return;
      if (k === "filterAll") el.textContent = `${dict[k]} (${GAMES.length})`;
      else if (k === "filterMobile") el.textContent = `${dict[k]} (${mobileCount})`;
      else if (k === "filterPc") el.textContent = `${dict[k]} (${pcCount})`;
      else el.textContent = dict[k];
    });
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
