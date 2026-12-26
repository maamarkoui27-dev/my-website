// ECLIPSE EC — Dedicated PC Master Directory (18 Sections, 61 Chapters, 1075 Tools, License Tiers, Starter Bundles & Safety Shield)
(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const DATA = window.ECLIPSE_PC_TOOLS || { SECTIONS: [], TOOLS: [], BUNDLES: [], SAFETY_NOTES: [] };
  const SECTIONS = DATA.SECTIONS || [];
  const TOOLS = DATA.TOOLS || [];
  const BUNDLES = DATA.BUNDLES || [];
  const SAFETY_NOTES = DATA.SAFETY_NOTES || [];

  const I18N = {
    ar: {
      pageTitle: "PC Master Directory — دليل مواقع وبرامج الكمبيوتر | ECLIPSE EC 🌑",
      brandSub: "دليل مواقع وبرامج الـ PC",
      navHome: "🏠 الرئيسية",
      navDl: "⬇️ التحميلات",
      navMedia: "🎬 الميديا",
      navSetups: "🖥️ التجميعات",
      navTools: "🌐 المواقع",
      navLive: "🔴 اللايفات",
      navJoin: "دخول الديسكورد",
      ctaJoin: "انضم للسيرفر الآن",
      heroTag: "🌐 18 قسماً رئيسياً (الأبواب 01–61) • PC MASTER DIRECTORY",
      heroTitle: "دليل المواقع وبرامج الكمبيوتر الإسطوري",
      heroSub: "أشمل دليل تقني بالصور والأيقونات: نسخ Windows، السيرفرات المنزلية Homelab، قواعد البيانات والـ API، نقل الملفات، التعريفات، الذكاء المحلي، الملاحظات، تطوير الألعاب والحماية!",
      statSites: "موقع وبرنامج",
      statSecs: "أقسام منظّمة",
      statSafe: "🛡️ روابط رسمية + تحذيرات أمان",
      fAll: "الكل",
      fWin: "🪟 Windows & ISO",
      fHw: "⚙️ التعريفات والمراجعات",
      fStor: "💾 الأقراص والباك أب",
      fTrans: "📲 النقل والهاتف",
      fSoft: "🧰 برامج والطرفية",
      fGaming: "🎮 الألعاب والمودات",
      fStream: "🎥 البث والصوتيات",
      fEdit: "🎬 المونتاج والألوان",
      fGameDev: "👾 تطوير الألعاب 3D",
      fSec: "🛡️ الحماية و2FA",
      fHomelab: "🖥️ السيرفرات والشبكات",
      fAi: "🤖 الذكاء المحلي والـ ML",
      fDevDb: "🗄️ قواعد البيانات والـ API",
      fOnline: "⚡ أدوات الويب",
      fLearn: "📚 التعلّم والعلوم",
      fVm: "🐧 Linux والحاويات",
      fNotes: "📓 الملاحظات والمشاريع",
      fFiles: "📦 الإضافات وAwesome",
      fFav: "⭐ مفضلتي",
      tAll: "كل التراخيص",
      tFree: "🆓 مجاني بالكامل",
      tFreemium: "✨ Freemium",
      tPaid: "💳 مدفوع",
      expandAll: "👁️ عرض الكل",
      collapseAll: "🔼 العرض السريع (6/قسم)",
      searchPh: "ابحث في 1075 برنامج وموقع... (مثال: DBeaver، Pi-hole، Logseq، Rufus، Figma)",
      openBtn: "🔗 فتح الموقع ↗",
      copyBtn: "📋 نسخ الرابط",
      useLabel: "💡 الفائدة:",
      emptyMsg: "🔍 لا توجد برامج أو مواقع مطابقة لبحثك أو هذا التصنيف.",
      goHomeTitle: "العودة للرئيسية",
      goHomeSub: "خريطة السيرفر، اللفلات ورادار الفويس",
      goDlTitle: "تحميل الألعاب والـ VPN",
      goDlSub: "174 لعبة رسمية ومباشرة للـ PC والموبايل",
      goSetupsTitle: "التجميعات ونصائح FPS",
      goSetupsSub: "شارك تجميعتك واحسب التوافق وإعدادات OBS",
      dockHome: "الرئيسية",
      dockDl: "الألعاب",
      dockMedia: "الميديا",
      dockSetups: "التجميعات",
      dockTools: "المواقع",
      dockLive: "اللايفات",
      footerCopy: "— دليل مواقع وبرامج الكمبيوتر",
    },
    en: {
      pageTitle: "PC Master Directory — Essential Software & Websites | ECLIPSE EC 🌑",
      brandSub: "PC Master Directory",
      navHome: "🏠 Home",
      navDl: "⬇️ Downloads",
      navMedia: "🎬 Media",
      navSetups: "🖥️ Setups",
      navTools: "🌐 Websites",
      navLive: "🔴 Live",
      navJoin: "Join Discord",
      ctaJoin: "Join Discord Server",
      heroTag: "🌐 18 Organized Sections (Chapters 01–61) • PC MASTER DIRECTORY",
      heroTitle: "The Ultimate PC Software & Websites Directory",
      heroSub: "Every verified Windows tool, Homelab/WireGuard server, SQL/API client, LocalSend phone bridge, OEM driver, local AI studio, 3D game engine, note vault & security tool — organized cleanly!",
      statSites: "Websites & Apps",
      statSecs: "Sections",
      statSafe: "🛡️ Official Sources + Safety Rules",
      fAll: "All",
      fWin: "🪟 Windows & ISO",
      fHw: "⚙️ Drivers & Reviews",
      fStor: "💾 Storage & Cloning",
      fTrans: "📲 Sync & Phone",
      fSoft: "🧰 Apps & Terminal",
      fGaming: "🎮 Games & Mods",
      fStream: "🎥 Stream & Audio",
      fEdit: "🎬 Edit, Colors & Art",
      fGameDev: "👾 GameDev & 3D",
      fSec: "🛡️ Security & 2FA",
      fHomelab: "🖥️ Homelab & Mesh",
      fAi: "🤖 Local AI & ML",
      fDevDb: "🗄️ Databases & APIs",
      fOnline: "⚡ Online Utils",
      fLearn: "📚 Learning & STEM",
      fVm: "🐧 Linux & Containers",
      fNotes: "📓 Notes & Docs",
      fFiles: "📦 Browsers & Catalogs",
      fFav: "⭐ Favorites",
      tAll: "All Licenses",
      tFree: "🆓 Free / Open",
      tFreemium: "✨ Freemium",
      tPaid: "💳 Paid",
      expandAll: "👁️ Show All",
      collapseAll: "🔼 Quick Preview (6/sec)",
      searchPh: "Search 1075 apps, drivers & sites... (e.g. DBeaver, Pi-hole, Logseq, Rufus)",
      openBtn: "🔗 Open Official Site ↗",
      copyBtn: "📋 Copy URL",
      useLabel: "💡 Best For:",
      emptyMsg: "🔍 No matching websites, programs or drivers found.",
      goHomeTitle: "Back to Home",
      goHomeSub: "Server map, Lurkr ranks & Live Voice Radar",
      goDlTitle: "Games & VPN Downloads",
      goDlSub: "174 free & paid PC/Mobile games & direct links",
      goSetupsTitle: "Builds & Pro Tips",
      goSetupsSub: "Share your PC/Mobile setup & OBS calculator",
      dockHome: "Home",
      dockDl: "Games",
      dockMedia: "Media",
      dockSetups: "Setups",
      dockTools: "Websites",
      dockLive: "Live",
      footerCopy: "— PC Master Directory",
    }
  };

  let lang = (() => { try { return localStorage.getItem("eclipse_lang") === "en" ? "en" : "ar"; } catch (_) { return "ar"; } })();
  let curCat = "all";
  let curTier = "all";
  let showAllCards = false;
  const expandedSecs = new Set();
  let favTools = new Set((() => { try { return JSON.parse(localStorage.getItem("eclipse_fav_tools") || "[]"); } catch (_) { return []; } })());

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toast = (m) => window.__eclipseToast?.(m);

  async function copyTxt(t) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(t);
        return;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
  }

  function wireSocials() {
    const p = cfg.personalSocials || {};
    const kick = p.kick?.url || "https://kick.com/steexff";
    const tt = p.tiktok?.url || "https://www.tiktok.com/@steexb1?_r=1&_t=ZS-9CNHwlargii";
    const ig = p.instagram?.url || "https://www.instagram.com/stee_x?fqnt=N3BnNG56ZW54aWNn";
    const dc = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";
    ["topKickIcon", "drawerKick"].forEach(id => { const el = document.getElementById(id); if (el) el.href = kick; });
    ["topTiktokIcon", "drawerTiktok"].forEach(id => { const el = document.getElementById(id); if (el) el.href = tt; });
    ["topInstagramIcon", "drawerInstagram"].forEach(id => { const el = document.getElementById(id); if (el) el.href = ig; });
    ["navDiscordBtn", "drawerDiscordBtn"].forEach(id => { const el = document.getElementById(id); if (el) el.href = dc; });
  }

  function tierLabel(tier) {
    const en = lang === "en";
    if (tier === "free") return en ? "🆓 Free / FOSS" : "🆓 مجاني";
    if (tier === "paid") return en ? "💳 Paid" : "💳 مدفوع";
    return "✨ Freemium";
  }

  function renderCard(w, d) {
    const host = (() => { try { return new URL(w.url).hostname.replace(/^www\./, ""); } catch (_) { return ""; } })();
    const tag = lang === "ar" ? w.tagAr : w.tagEn;
    const desc = lang === "ar" ? w.descAr : w.descEn;
    const useTxt = lang === "ar" ? w.useAr : w.useEn;
    const chap = lang === "ar" ? w.chapAr : w.chapEn;
    const tier = w.tier === "paid" ? "paid" : w.tier === "freemium" ? "freemium" : "free";
    const isFav = favTools.has(w.id);

    return `<article class="webtool-card" id="tool-${esc(w.id)}" style="--wt-col:${esc(w.col)}">
      <div class="wt-head">
        <div class="wt-ico">
          <img src="assets/tools/${esc(w.imgKey || w.id)}.webp" alt="${esc(w.name)}" class="wt-ico-img" width="32" height="32" loading="lazy" />
        </div>
        <div class="wt-title-col">
          <h3 dir="auto">${esc(w.name)}</h3>
          <div class="wt-subline">
            <span class="wt-host">${esc(host)}</span>
            <span class="wt-tag">${esc(tag)}</span>
          </div>
          <div class="wt-meta-badges">
            <span class="wt-tier-pill is-${tier}">${tierLabel(tier)}</span>
            ${chap ? `<span class="wt-chap-pill">${esc(chap)}</span>` : ""}
          </div>
        </div>
        <button type="button" class="wt-fav-btn${isFav ? " active" : ""}" data-wt-fav="${esc(w.id)}" aria-label="Favorite">${isFav ? "★" : "☆"}</button>
      </div>
      <p class="wt-desc">${esc(desc)}</p>
      <div class="wt-usecase"><strong>${d.useLabel}</strong> <span>${esc(useTxt)}</span></div>
      <div class="wt-actions">
        <a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer" class="btn-kick-primary btn-sm-pill">${d.openBtn}</a>
        <button type="button" class="mp-btn" data-wt-copy="${esc(w.url)}" data-wt-name="${esc(w.name)}">${d.copyBtn}</button>
      </div>
    </article>`;
  }

  function renderBundlesBar() {
    const bar = document.getElementById("toolsBundlesBar");
    if (!bar) return;
    const prefix = lang === "ar" ? "🎁 نسخ حزمة جاهزة لديسكورد:" : "🎁 Copy Ready Discord Bundles:";
    bar.innerHTML = `<span class="packs-label">${prefix}</span>` + BUNDLES.map(b =>
      `<button type="button" class="pack-pill" data-wt-bundle="${esc(b.id)}">${esc(lang === "ar" ? b.lblAr : b.lblEn)} <span>${b.ids.length}</span></button>`
    ).join("");
    bar.querySelectorAll("[data-wt-bundle]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const b = BUNDLES.find(x => x.id === btn.dataset.wtBundle);
        if (!b) return;
        const lines = [
          `🌐 **${lang === "ar" ? b.lblAr : b.lblEn} — ECLIPSE EC**`,
          ...b.ids.map(id => {
            const t = TOOLS.find(x => x.id === id);
            return t ? `• **${t.name}** — ${lang === "ar" ? t.tagAr : t.tagEn}: <${t.url}>` : "";
          }).filter(Boolean),
        ];
        await copyTxt(lines.join("\n"));
        toast(lang === "ar" ? "✅ تم نسخ روابط الحزمة كاملة لديسكورد!" : "✅ Bundle links copied for Discord!");
      });
    });
  }

  function renderSafetyNotes() {
    const host = document.getElementById("pcSafetyHost");
    if (!host || !SAFETY_NOTES.length) return;
    const en = lang === "en";
    host.innerHTML = `<section id="pcSafetyShield" class="pc-safety-section">
      <div class="pc-safety-head">
        <div>
          <span class="tools-sec-badge" style="--sec-col:#f59e0b">${en ? "⚠️ CHAPTER 22 • IMPORTANT SAFETY NOTES" : "⚠️ الباب 22 • ملاحظات الأمان الذهبية (مهم جداً)"}</span>
          <h2>${en ? "10 Golden Rules Before Formatting, Installing Drivers or Scanning Files" : "10 قواعد أمان أساسية قبل الفورمات، تثبيت التعريفات أو فحص الملفات"}</h2>
        </div>
        <button type="button" id="copySafetyNotesBtn" class="sec-copy-btn">${en ? "📋 Copy Safety Rules" : "📋 نسخ قواعد الأمان"}</button>
      </div>
      <div class="pc-safety-grid">
        ${SAFETY_NOTES.map(([title, arTxt, enTxt], idx) => `<article class="pc-safety-card">
          <strong>${idx + 1}. ${esc(title)}</strong>
          <p>${esc(en ? enTxt : arTxt)}</p>
        </article>`).join("")}
      </div>
    </section>`;

    document.getElementById("copySafetyNotesBtn")?.addEventListener("click", async () => {
      const txt = [
        en ? "🛡️ **PC Master Directory — 10 Golden Safety Notes**" : "🛡️ **ملاحظات الأمان الذهبية للكمبيوتر — ECLIPSE EC**",
        ...SAFETY_NOTES.map(([title, arTxt, enTxt], i) => `${i + 1}. **${title}**: ${en ? enTxt : arTxt}`),
      ].join("\n");
      await copyTxt(txt);
      toast(en ? "✅ Safety rules copied!" : "✅ تم نسخ قواعد الأمان الـ 10!");
    });
  }

  function updateCategoryCounts() {
    const totalEl = document.getElementById("wtTotalStat");
    if (totalEl) totalEl.textContent = String(TOOLS.length);
    const allPill = document.querySelector('[data-wt-cat="all"]');
    if (allPill) allPill.textContent = `${lang === "ar" ? "الكل" : "All"} (${TOOLS.length})`;
    const expBtn = document.getElementById("wtExpandAllBtn");
    if (expBtn) {
      const d = I18N[lang];
      expBtn.classList.toggle("active", showAllCards);
      expBtn.setAttribute("aria-pressed", String(showAllCards));
      expBtn.textContent = showAllCards ? d.collapseAll : `${d.expandAll} (${TOOLS.length})`;
    }
  }

  function renderToolsSections() {
    const host = document.getElementById("toolsSectionsHost");
    const cnt = document.getElementById("toolsCountTxt");
    const srch = document.getElementById("toolsSearch");
    if (!host) return;
    const d = I18N[lang];
    const q = (srch?.value || "").trim().toLowerCase();
    renderBundlesBar();
    updateCategoryCounts();

    const matches = (w) => {
      const catOk = curCat === "all"
        || (curCat === "fav" ? favTools.has(w.id) : w.cat === curCat);
      const tierOk = curTier === "all" || w.tier === curTier;
      const qOk = !q
        || w.name.toLowerCase().includes(q)
        || (w.chapAr || "").toLowerCase().includes(q)
        || (w.chapEn || "").toLowerCase().includes(q)
        || w.tagAr.toLowerCase().includes(q)
        || w.tagEn.toLowerCase().includes(q)
        || w.descAr.toLowerCase().includes(q)
        || w.descEn.toLowerCase().includes(q)
        || w.useAr.toLowerCase().includes(q)
        || w.useEn.toLowerCase().includes(q)
        || w.url.toLowerCase().includes(q);
      return catOk && tierOk && qOk;
    };

    const filteredAll = TOOLS.filter(matches);
    if (cnt) cnt.textContent = lang === "ar" ? `عرض ${filteredAll.length} / ${TOOLS.length} برنامج وموقع` : `Showing ${filteredAll.length} / ${TOOLS.length} tools`;

    if (!filteredAll.length) {
      host.innerHTML = `<div class="games-empty">${d.emptyMsg}</div>`;
      return;
    }

    const canCollapse = curCat === "all" && !q && curTier === "all" && !showAllCards;

    const html = SECTIONS.map(sec => {
      const items = TOOLS.filter(w => w.cat === sec.id && matches(w));
      if (!items.length) return "";
      const badge = lang === "ar" ? sec.badgeAr : sec.badgeEn;
      const title = lang === "ar" ? sec.titleAr : sec.titleEn;
      const sub = lang === "ar" ? sec.subAr : sec.subEn;
      const copySecTxt = lang === "ar" ? "📋 نسخ القسم" : "📋 Copy Section";
      const isCollapsed = canCollapse && !expandedSecs.has(sec.id) && items.length > 6;
      const visibleItems = isCollapsed ? items.slice(0, 6) : items;
      const moreCount = items.length - visibleItems.length;
      const moreTxt = lang === "ar"
        ? `📂 عرض كل أدوات القسم (${items.length} — +${moreCount} أخرى)`
        : `📂 Show all ${items.length} tools in section (+${moreCount} more)`;
      return `<section class="tools-section-block" id="sec-${sec.id}" style="--sec-col:${esc(sec.col)}">
        <div class="tools-section-head has-art">
          <img src="assets/tools/sec-${esc(sec.id)}.webp" alt="${esc(title)}" class="tools-sec-art" loading="lazy" decoding="async" data-lightbox-src="assets/tools/sec-${esc(sec.id)}.webp" data-lightbox-title="${esc(title)}" />
          <div class="tools-sec-scrim"></div>
          <div class="tools-sec-copy-row">
            <div>
              <span class="tools-sec-badge">${esc(badge)} • ${items.length}</span>
              <h2>${esc(title)}</h2>
              <p>${esc(sub)}</p>
            </div>
            <button type="button" class="sec-copy-btn" data-sec-copy="${esc(sec.id)}">${copySecTxt}</button>
          </div>
        </div>
        <div class="webtools-grid">${visibleItems.map(w => renderCard(w, d)).join("")}</div>
        ${isCollapsed ? `<div class="tools-sec-more-wrap"><button type="button" class="sec-expand-btn" data-sec-expand="${esc(sec.id)}">${moreTxt}</button></div>` : ""}
      </section>`;
    }).join("");

    host.innerHTML = html;

    host.querySelectorAll("[data-sec-expand]").forEach(btn => {
      btn.addEventListener("click", () => {
        const secId = btn.getAttribute("data-sec-expand");
        if (secId) expandedSecs.add(secId);
        renderToolsSections();
      });
    });

    host.querySelectorAll("[data-sec-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const secId = btn.getAttribute("data-sec-copy");
        const sec = SECTIONS.find(s => s.id === secId);
        const items = TOOLS.filter(w => w.cat === secId);
        if (!sec || !items.length) return;
        const heading = lang === "ar" ? `${sec.badgeAr} — ${sec.titleAr}` : `${sec.badgeEn} — ${sec.titleEn}`;
        const txt = [
          `**${heading}**`,
          ...items.map(t => `• **${t.name}** [${tierLabel(t.tier)}]: ${lang === "ar" ? t.descAr : t.descEn}\n  <${t.url}>`),
        ].join("\n");
        await copyTxt(txt);
        toast(lang === "ar" ? "✅ تم نسخ جميع مواقع وبرامج هذا القسم!" : "✅ Section tools copied!");
      });
    });

    host.querySelectorAll("[data-wt-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        await copyTxt(btn.getAttribute("data-wt-copy"));
        toast(lang === "ar" ? `✅ تم نسخ رابط: ${btn.getAttribute("data-wt-name")}` : `✅ Copied link: ${btn.getAttribute("data-wt-name")}`);
      });
    });
    host.querySelectorAll("[data-wt-fav]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-wt-fav");
        if (favTools.has(id)) favTools.delete(id); else favTools.add(id);
        try { localStorage.setItem("eclipse_fav_tools", JSON.stringify([...favTools])); } catch (_) {}
        renderToolsSections();
      });
    });
  }

  function applyLang() {
    const d = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = d.pageTitle;
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "AR";
    const srch = document.getElementById("toolsSearch");
    if (srch && d.searchPh) srch.placeholder = d.searchPh;
    document.querySelectorAll("[data-wt-i18n]").forEach(el => {
      const k = el.getAttribute("data-wt-i18n");
      if (d[k]) el.textContent = d[k];
    });
    renderToolsSections();
    renderSafetyNotes();
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireSocials();
    const h = window.location.hash || "";
    if (h.startsWith("#tool-")) {
      const tid = h.slice(6);
      const found = TOOLS.find(w => w.id === tid);
      if (found) expandedSecs.add(found.cat);
    }
    applyLang();
    if (h && document.querySelector(h)) {
      setTimeout(() => document.querySelector(h)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    }

    document.getElementById("wtExpandAllBtn")?.addEventListener("click", () => {
      showAllCards = !showAllCards;
      if (!showAllCards) expandedSecs.clear();
      renderToolsSections();
    });

    document.getElementById("langBtn")?.addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("eclipse_lang", lang); } catch (_) {}
      applyLang();
      window.dispatchEvent(new CustomEvent("eclipse:langchange", { detail: lang }));
    });
    document.querySelectorAll("[data-wt-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-wt-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        curCat = btn.getAttribute("data-wt-cat") || "all";
        renderToolsSections();
      });
    });
    document.querySelectorAll("[data-wt-tier]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-wt-tier]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        curTier = btn.getAttribute("data-wt-tier") || "all";
        renderToolsSections();
      });
    });
    document.getElementById("toolsSearch")?.addEventListener("input", renderToolsSections);

    const menuBtn = document.getElementById("menuToggleBtn");
    const drawer = document.getElementById("mobileDrawer");
    menuBtn?.addEventListener("click", () => {
      const open = drawer.hasAttribute("hidden");
      if (open) drawer.removeAttribute("hidden"); else drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    const backTop = document.getElementById("backTop");
    const prog = document.getElementById("scrollProgress");
    window.addEventListener("scroll", () => {
      const st = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.width = dh > 0 ? `${Math.min(100, (st / dh) * 100)}%` : "0%";
      backTop?.classList.toggle("visible", st > 320);
    }, { passive: true });
    backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  });
})();
