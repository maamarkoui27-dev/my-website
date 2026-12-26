// ECLIPSE EC — Interactive Complete Quran Magazine Controller (`quran.html` & Home Preview Strip)
(function () {
  const DATA = window.ECLIPSE_QURAN_DATA || {
    LOCAL_TRACKS: [],
    RECITERS: [],
    SUWAR: [],
    RADIOS: [],
    ARTICLES: [],
    ADHKAR_GROUPS: [],
    OFFLINE_SURAHS: {},
  };

  function getLang() {
    if (document.documentElement.lang === "en") return "en";
    try { return localStorage.getItem("eclipse_lang") === "en" ? "en" : "ar"; } catch (_) { return "ar"; }
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function toast(m) {
    if (window.__eclipseToast) window.__eclipseToast(m);
  }

  async function copyTxt(txt) {
    try { await navigator.clipboard.writeText(txt); } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      ta.remove();
    }
  }

  // Fallback approximate prayer times (Algeria baseline) when offline
  const FALLBACK_TIMINGS = { Fajr: "05:35", Sunrise: "07:05", Dhuhr: "12:52", Asr: "15:56", Maghrib: "18:28", Isha: "19:52" };
  const PRAY_META = [
    { key: "Fajr", ar: "الفجر", en: "Fajr", ico: "🌙" },
    { key: "Sunrise", ar: "الشروق", en: "Sunrise", ico: "🌅" },
    { key: "Dhuhr", ar: "الظهر", en: "Dhuhr", ico: "☀️" },
    { key: "Asr", ar: "العصر", en: "Asr", ico: "🌤️" },
    { key: "Maghrib", ar: "المغرب", en: "Maghrib", ico: "🌆" },
    { key: "Isha", ar: "العشاء", en: "Isha", ico: "🌌" },
  ];

  let curSchool = "all";
  let curReciterId = (window.ECLIPSE_QURAN?.getState?.().reciterId) || DATA.RECITERS[0]?.id || "";
  let curSurahNum = Number(window.ECLIPSE_QURAN?.getState?.().surahNum || 1);
  let mushafSurahNum = 1;
  let mushafFontPx = 22;
  let showTafsir = true;
  let showEnTrans = false;
  let curAdhkarTab = DATA.ADHKAR_GROUPS[0]?.id || "morning";
  let expandedArticleId = null;

  // Daily saved Tasbeeh counts
  const todayKey = new Date().toISOString().slice(0, 10);
  let dhikrProgress = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem("eclipse_dhikr_counts") || "{}");
      return raw.date === todayKey ? (raw.counts || {}) : {};
    } catch (_) { return {}; }
  })();
  let tasbeehTotal = (() => {
    try { return Number(localStorage.getItem("eclipse_tasbeeh_total") || "0") || 0; } catch (_) { return 0; }
  })();

  function saveDhikr() {
    try { localStorage.setItem("eclipse_dhikr_counts", JSON.stringify({ date: todayKey, counts: dhikrProgress })); } catch (_) {}
  }

  // ---- Render Top 29 Reciters Directory ----
  function renderReciters() {
    const grid = document.getElementById("qmRecitersGrid");
    if (!grid) return;
    const en = getLang() === "en";
    const q = (document.getElementById("qmReciterSearch")?.value || "").trim().toLowerCase();
    const qState = window.ECLIPSE_QURAN?.getState?.() || {};
    const playing = Boolean(window.ECLIPSE_QURAN?.isPlaying?.());

    const list = DATA.RECITERS.filter(r => {
      const scOk = curSchool === "all" || r.school === curSchool;
      const qOk = !q || r.ar.toLowerCase().includes(q) || r.en.toLowerCase().includes(q) || r.riwayah.toLowerCase().includes(q);
      return scOk && qOk;
    });

    const cntEl = document.getElementById("qmRecitersCount");
    if (cntEl) cntEl.textContent = en ? `${list.length} / ${DATA.RECITERS.length} Reciters` : `${list.length} / ${DATA.RECITERS.length} قارئاً`;

    if (!list.length) {
      grid.innerHTML = `<div class="games-empty">${en ? "No matching reciters found." : "لا يوجد قارئ مطابق لبحثك."}</div>`;
      return;
    }

    const schoolNames = {
      maghreb: en ? "🇩🇿🇲🇦 Warsh / Maghreb" : "🇩🇿🇲🇦 رواية ورش / مغاربي",
      haramain: en ? "🕋 Haramain Imams" : "🕋 أئمة الحرمين",
      khashia: en ? "🕊️ Humble / Calm" : "🕊️ تلاوات خاشعة",
      classics: en ? "📻 Golden Classics" : "📻 كبار القراء القدامى",
    };

    grid.innerHTML = list.map(r => {
      const selected = r.id === curReciterId;
      const isLiveNow = playing && qState.kind === "surah" && qState.reciterId === r.id;
      const sObj = DATA.SUWAR.find(s => s.n === curSurahNum) || { ar: "الفاتحة", en: "Al-Fatihah" };
      return `<article class="qm-reciter-card${selected ? " is-selected" : ""}${isLiveNow ? " is-live" : ""}">
        <div class="qm-rec-top">
          <img src="${esc(r.thumb)}" alt="${esc(en ? r.en : r.ar)}" width="64" height="36" loading="lazy" />
          <div class="qm-rec-head">
            <h3>${esc(en ? r.en : r.ar)}</h3>
            <span class="qm-rec-badge">${esc(schoolNames[r.school] || "")}</span>
          </div>
          <span class="qm-rec-total">${r.total} ${en ? "Surahs" : "سورة"}</span>
        </div>
        <p class="qm-rec-bio">${esc(en ? r.bioEn : r.bioAr)}</p>
        <div class="qm-rec-riwayah">📜 ${esc(r.riwayah)}</div>
        <div class="qm-rec-actions">
          <button type="button" class="btn-kick-primary btn-sm-pill" data-qm-play-reciter="${esc(r.id)}">
            ${isLiveNow ? (en ? "🔊 Reciting..." : "🔊 يُتلى الآن...") : (en ? `▶ Play ${sObj.en}` : `▶ تشغيل سورة ${sObj.ar}`)}
          </button>
          <button type="button" class="mp-btn" data-qm-select-reciter="${esc(r.id)}">${en ? "Pick Surah 1–114" : "اختر السورة ↓"}</button>
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("[data-qm-play-reciter]").forEach(btn => {
      btn.addEventListener("click", () => {
        curReciterId = btn.dataset.qmPlayReciter;
        const rec = DATA.RECITERS.find(x => x.id === curReciterId);
        let sn = curSurahNum;
        if (rec && rec.surahs?.length && !rec.surahs.includes(sn)) sn = rec.surahs[0];
        curSurahNum = sn;
        window.ECLIPSE_QURAN?.playSurah(curReciterId, sn);
        renderReciters();
        renderSuwarGrid();
        document.getElementById("quran-studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    grid.querySelectorAll("[data-qm-select-reciter]").forEach(btn => {
      btn.addEventListener("click", () => {
        curReciterId = btn.dataset.qmSelectReciter;
        renderReciters();
        renderSuwarGrid();
        document.getElementById("qmSuwarSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // ---- Render 114 Surahs Browser ----
  function renderSuwarGrid() {
    const host = document.getElementById("qmSuwarGrid");
    if (!host) return;
    const en = getLang() === "en";
    const q = (document.getElementById("qmSurahSearch")?.value || "").trim().toLowerCase();
    const rec = DATA.RECITERS.find(r => r.id === curReciterId) || DATA.RECITERS[0];
    const lbl = document.getElementById("qmActiveReciterChip");
    if (lbl && rec) {
      lbl.textContent = en ? `🎙️ Active Reciter: ${rec.en} (${rec.riwayah})` : `🎙️ القارئ المحدّد حالياً: ${rec.ar} — ${rec.riwayah}`;
    }

    const availSet = rec && rec.surahs?.length ? new Set(rec.surahs) : null;
    const list = DATA.SUWAR.filter(s => {
      const okAvail = !availSet || availSet.has(s.n);
      const okQ = !q || s.ar.toLowerCase().includes(q) || s.en.toLowerCase().includes(q) || String(s.n) === q || s.mean.toLowerCase().includes(q);
      return okAvail && okQ;
    });

    host.innerHTML = list.map(s => {
      const active = s.n === curSurahNum;
      return `<div class="qm-surah-card${active ? " active" : ""}">
        <div class="qm-surah-num">${s.n}</div>
        <div class="qm-surah-info">
          <strong>${esc(s.ar)}</strong>
          <span>${esc(s.en)} • ${s.ayahs} ${en ? "v." : "آية"} • ${s.makki ? (en ? "Makki" : "مكية") : (en ? "Madani" : "مدنية")}</span>
        </div>
        <div class="qm-surah-btns">
          <button type="button" class="qm-s-play" data-surah-play="${s.n}" title="${en ? "Listen" : "استماع"}">▶</button>
          <button type="button" class="qm-s-read" data-surah-read="${s.n}" title="${en ? "Read Mushaf" : "قراءة وتفسير"}">📖</button>
        </div>
      </div>`;
    }).join("");

    host.querySelectorAll("[data-surah-play]").forEach(btn => {
      btn.addEventListener("click", () => {
        curSurahNum = Number(btn.dataset.surahPlay);
        window.ECLIPSE_QURAN?.playSurah(curReciterId, curSurahNum);
        renderReciters();
        renderSuwarGrid();
      });
    });

    host.querySelectorAll("[data-surah-read]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sn = Number(btn.dataset.surahRead);
        loadMushafSurah(sn);
        document.getElementById("qmMushafSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // ---- Interactive Digital Mushaf + Tafsir Muyassar ----
  async function loadMushafSurah(num) {
    mushafSurahNum = Math.max(1, Math.min(114, Number(num) || 1));
    const sel = document.getElementById("qmMushafSelect");
    if (sel) sel.value = String(mushafSurahNum);
    const body = document.getElementById("qmMushafBody");
    const hdr = document.getElementById("qmMushafHeader");
    if (!body) return;

    const sMeta = DATA.SUWAR.find(s => s.n === mushafSurahNum) || { n: mushafSurahNum, ar: `سورة ${mushafSurahNum}`, en: `Surah ${mushafSurahNum}`, ayahs: 0, makki: true };
    const en = getLang() === "en";
    if (hdr) {
      hdr.innerHTML = `<strong>📖 ${esc(sMeta.ar)} — ${esc(sMeta.en)}</strong><span>${sMeta.ayahs} ${en ? "Ayahs" : "آية"} • ${sMeta.makki ? (en ? "Meccan" : "مكية") : (en ? "Medinan" : "مدنية")}</span>`;
    }

    const cacheKey = `eclipse_mushaf_s_${mushafSurahNum}`;
    let ayahs = null;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) ayahs = JSON.parse(cached);
    } catch (_) {}

    if (!ayahs && DATA.OFFLINE_SURAHS?.[String(mushafSurahNum)]) {
      ayahs = DATA.OFFLINE_SURAHS[String(mushafSurahNum)];
    }

    if (!ayahs) {
      body.innerHTML = `<div class="qm-mushaf-loading">⏳ ${en ? "Loading Uthmani script & Tafsir..." : "جاري تحميل الآيات والتفسير الميسّر..."}</div>`;
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${mushafSurahNum}/editions/quran-uthmani,ar.muyassar,en.sahih`);
        const json = await res.json();
        const eds = json?.data || [];
        if (eds.length >= 3) {
          ayahs = eds[0].ayahs.map((a, i) => ({
            n: a.numberInSurah,
            ar: a.text,
            tafsir: eds[1].ayahs[i]?.text || "",
            en: eds[2].ayahs[i]?.text || "",
          }));
          try { localStorage.setItem(cacheKey, JSON.stringify(ayahs)); } catch (_) {}
        }
      } catch (_) {}
    }

    if (!ayahs || !ayahs.length) {
      body.innerHTML = `<div class="games-empty">${en ? "Connect to internet to fetch this Surah text (Surahs 1, 67, 112–114 work offline!)." : "تعذّر تحميل نص السورة الآن — تأكد من الاتصال (السور 1 و67 و112–114 متوفرة أوفلاين!)."}</div>`;
      return;
    }

    const bismillah = (mushafSurahNum !== 1 && mushafSurahNum !== 9)
      ? `<div class="qm-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>`
      : "";

    body.innerHTML = bismillah + ayahs.map(a => `
      <div class="qm-ayah-card">
        <div class="qm-ayah-top">
          <span class="qm-ayah-num">${esc(sMeta.ar)} : ${a.n}</span>
          <button type="button" class="qm-ayah-copy" data-copy-ayah="${esc(a.ar)} (${esc(sMeta.ar)}: ${a.n})">📋 ${en ? "Copy" : "نسخ الآية"}</button>
        </div>
        <p class="qm-ayah-ar" dir="rtl" style="font-size:${mushafFontPx}px">${esc(a.ar)} <span class="qm-ayah-end">﴿${a.n}﴾</span></p>
        ${showTafsir && a.tafsir ? `<p class="qm-ayah-tafsir" dir="rtl"><strong>التفسير الميسّر:</strong> ${esc(a.tafsir)}</p>` : ""}
        ${showEnTrans && a.en ? `<p class="qm-ayah-en" dir="ltr">${esc(a.en)}</p>` : ""}
      </div>
    `).join("");

    body.querySelectorAll("[data-copy-ayah]").forEach(btn => {
      btn.addEventListener("click", async () => {
        await copyTxt(btn.dataset.copyAyah);
        toast(en ? "✅ Ayah copied!" : "✅ تم نسخ الآية بنية الأجر!");
      });
    });
  }

  // ---- 15 Live 24/7 Radios ----
  function renderRadios() {
    const grid = document.getElementById("qmRadiosGrid");
    if (!grid) return;
    const en = getLang() === "en";
    const st = window.ECLIPSE_QURAN?.getState?.() || {};
    const playing = Boolean(window.ECLIPSE_QURAN?.isPlaying?.());

    grid.innerHTML = DATA.RADIOS.map(rd => {
      const isLive = playing && st.kind === "radio" && st.radioId === rd.id;
      return `<button type="button" class="qm-radio-card${isLive ? " is-live" : ""}" data-qm-radio="${esc(rd.id)}">
        <span class="qm-rad-dot">${isLive ? "🔊 LIVE" : "📻"}</span>
        <strong>${esc(en ? rd.en : rd.ar)}</strong>
        <small>${isLive ? (en ? "Streaming across site" : "يبث الآن في كل الصفحات") : (en ? "Click to listen 24/7" : "اضغط للاستماع المتواصل")}</small>
      </button>`;
    }).join("");

    grid.querySelectorAll("[data-qm-radio]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.ECLIPSE_QURAN?.playRadio(btn.dataset.qmRadio);
        renderRadios();
        renderReciters();
      });
    });
  }

  // ---- Prayer Times & Hijri Date ----
  async function loadPrayerTimes(cityVal) {
    const host = document.getElementById("qmPrayerGrid");
    const hEl = document.getElementById("qmHijriDate");
    if (!host) return;
    const en = getLang() === "en";
    const [city, country] = (cityVal || "Algiers,Algeria").split(",");

    const renderTimes = (t, hijriTxt) => {
      if (hEl && hijriTxt) hEl.textContent = hijriTxt;
      const now = new Date();
      const curMin = now.getHours() * 60 + now.getMinutes();
      let nextKey = "Fajr";
      for (const pm of PRAY_META) {
        const clean = String(t[pm.key] || "00:00").slice(0, 5);
        const [hh, mm] = clean.split(":").map(Number);
        if (hh * 60 + mm > curMin) { nextKey = pm.key; break; }
      }
      host.innerHTML = PRAY_META.map(pm => {
        const val = String(t[pm.key] || "--:--").slice(0, 5);
        const isNext = pm.key === nextKey;
        return `<div class="qm-pray-card${isNext ? " is-next" : ""}">
          <span class="qm-pray-ico">${pm.ico}</span>
          <strong>${en ? pm.en : pm.ar}</strong>
          <span class="qm-pray-time mono-num">${esc(val)}</span>
          ${isNext ? `<small>${en ? "Up Next" : "الصلاة القادمة"}</small>` : ""}
        </div>`;
      }).join("");
    };

    try {
      const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=19`);
      const json = await res.json();
      const d = json?.data;
      if (d?.timings) {
        const hij = d.date?.hijri;
        const hTxt = hij
          ? (en ? `🌙 ${hij.day} ${hij.month?.en} ${hij.year} AH` : `🌙 ${hij.day} ${hij.month?.ar} ${hij.year} هـ`)
          : "";
        renderTimes(d.timings, hTxt);
        return;
      }
    } catch (_) {}
    renderTimes(FALLBACK_TIMINGS, en ? "🌙 Hijri Calendar (Offline Baseline)" : "🌙 مواقيت تقريبية (أوفلاين)");
  }

  // ---- Interactive Adhkar & Digital Tasbeeh ----
  function renderAdhkar() {
    const tabsHost = document.getElementById("qmAdhkarTabs");
    const listHost = document.getElementById("qmAdhkarGrid");
    if (!tabsHost || !listHost) return;
    const en = getLang() === "en";

    tabsHost.innerHTML = DATA.ADHKAR_GROUPS.map(g => `
      <button type="button" class="pill-btn${g.id === curAdhkarTab ? " active" : ""}" data-adhkar-tab="${esc(g.id)}">${en ? g.tabEn : g.tabAr}</button>
    `).join("");
    tabsHost.querySelectorAll("[data-adhkar-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        curAdhkarTab = btn.dataset.adhkarTab;
        renderAdhkar();
      });
    });

    const grp = DATA.ADHKAR_GROUPS.find(g => g.id === curAdhkarTab) || DATA.ADHKAR_GROUPS[0];
    if (!grp) return;
    listHost.innerHTML = grp.items.map((it, idx) => {
      const k = `${grp.id}_${idx}`;
      const done = Number(dhikrProgress[k] || 0);
      const complete = done >= it.target;
      return `<div class="qm-dhikr-card${complete ? " is-done" : ""}" data-dhikr-key="${k}" data-dhikr-target="${it.target}">
        <div class="qm-dh-head">
          <strong>${esc(it.title)}</strong>
          <span class="qm-dh-badge">${done} / ${it.target} ${complete ? "✅" : ""}</span>
        </div>
        <p dir="rtl">${esc(it.text)}</p>
        <div class="qm-dh-foot">
          <span>${en ? "Tap card to count" : "اضغط على البطاقة للعدّ"}</span>
          <button type="button" class="qm-dh-reset" data-dhikr-reset="${k}" title="${en ? "Reset" : "تصفير"}">↻</button>
        </div>
      </div>`;
    }).join("");

    listHost.querySelectorAll(".qm-dhikr-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-dhikr-reset]")) return;
        const k = card.dataset.dhikrKey;
        const tgt = Number(card.dataset.dhikrTarget || 1);
        dhikrProgress[k] = Math.min(tgt, (dhikrProgress[k] || 0) + 1);
        tasbeehTotal += 1;
        saveDhikr();
        try { localStorage.setItem("eclipse_tasbeeh_total", String(tasbeehTotal)); } catch (_) {}
        paintTasbeehCounter();
        renderAdhkar();
      });
    });
    listHost.querySelectorAll("[data-dhikr-reset]").forEach(btn => {
      btn.addEventListener("click", () => {
        delete dhikrProgress[btn.dataset.dhikrReset];
        saveDhikr();
        renderAdhkar();
      });
    });
  }

  function paintTasbeehCounter() {
    const el = document.getElementById("qmTasbeehCount");
    if (el) el.textContent = String(tasbeehTotal);
  }

  // ---- Magazine Reflection Articles ----
  function renderArticles() {
    const grid = document.getElementById("qmArticlesGrid");
    if (!grid) return;
    const en = getLang() === "en";
    grid.innerHTML = DATA.ARTICLES.map(a => {
      const open = expandedArticleId === a.id;
      return `<article class="qm-article-card${open ? " is-open" : ""}">
        <span class="qm-art-tag">${esc(en ? a.tagEn : a.tagAr)}</span>
        <h3>${esc(en ? a.titleEn : a.titleAr)}</h3>
        <p class="qm-art-sum">${esc(en ? a.sumEn : a.sumAr)}</p>
        ${open ? `<p class="qm-art-body">${esc(en ? a.bodyEn : a.bodyAr)}</p>` : ""}
        <div class="qm-art-actions">
          <button type="button" class="mp-btn" data-art-toggle="${esc(a.id)}">${open ? (en ? "🔼 Collapse" : "🔼 إغلاق") : (en ? "📖 Read Full" : "📖 قراءة المقال")}</button>
          <button type="button" class="btn-kick-primary btn-sm-pill" data-art-play="${a.playIdx}">▶ ${en ? "Listen" : "استمع للتلاوة"}</button>
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("[data-art-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.artToggle;
        expandedArticleId = expandedArticleId === id ? null : id;
        renderArticles();
      });
    });
    grid.querySelectorAll("[data-art-play]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.ECLIPSE_QURAN?.playLocal(Number(btn.dataset.artPlay || 0));
        document.getElementById("quran-studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // ---- Home Page Quick Preview Strip (Inside index.html #quran-studio!) ----
  function renderHomeRecitersQuickStrip() {
    const host = document.getElementById("homeWorldRecitersStrip");
    if (!host) return;
    const en = getLang() === "en";
    const featuredIds = DATA.RECITERS.slice(0, 12);
    host.innerHTML = featuredIds.map(r => `
      <button type="button" class="home-qari-pill" data-home-qari="${esc(r.id)}" title="${esc(r.riwayah)}">
        <span>🎙️</span>
        <strong>${esc(en ? r.en : r.ar)}</strong>
        <small>${esc(r.riwayah.split("-")[0].trim())}</small>
      </button>
    `).join("");
    host.querySelectorAll("[data-home-qari]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.ECLIPSE_QURAN?.playSurah(btn.dataset.homeQari, 18); // Starts Surah Al-Kahf or plays immediately!
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHomeRecitersQuickStrip();

    // Only run full magazine widgets on quran.html
    if (!document.getElementById("qmRecitersGrid")) return;

    // Populate Mushaf surah select
    const msel = document.getElementById("qmMushafSelect");
    if (msel && DATA.SUWAR.length) {
      msel.innerHTML = DATA.SUWAR.map(s => `<option value="${s.n}">${s.n}. ${s.ar} — ${s.en} (${s.ayahs})</option>`).join("");
      msel.addEventListener("change", () => loadMushafSurah(Number(msel.value)));
    }

    document.querySelectorAll("[data-qm-school]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-qm-school]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        curSchool = btn.dataset.qmSchool || "all";
        renderReciters();
      });
    });

    document.getElementById("qmReciterSearch")?.addEventListener("input", renderReciters);
    document.getElementById("qmSurahSearch")?.addEventListener("input", renderSuwarGrid);

    document.getElementById("qmMushafListenBtn")?.addEventListener("click", () => {
      curSurahNum = mushafSurahNum;
      window.ECLIPSE_QURAN?.playSurah(curReciterId, mushafSurahNum);
      renderReciters();
      renderSuwarGrid();
    });
    document.getElementById("qmFontPlus")?.addEventListener("click", () => {
      mushafFontPx = Math.min(34, mushafFontPx + 2);
      loadMushafSurah(mushafSurahNum);
    });
    document.getElementById("qmFontMinus")?.addEventListener("click", () => {
      mushafFontPx = Math.max(16, mushafFontPx - 2);
      loadMushafSurah(mushafSurahNum);
    });
    document.getElementById("qmToggleTafsir")?.addEventListener("click", (e) => {
      showTafsir = !showTafsir;
      e.currentTarget.classList.toggle("active", showTafsir);
      loadMushafSurah(mushafSurahNum);
    });
    document.getElementById("qmToggleEn")?.addEventListener("click", (e) => {
      showEnTrans = !showEnTrans;
      e.currentTarget.classList.toggle("active", showEnTrans);
      loadMushafSurah(mushafSurahNum);
    });

    document.getElementById("qmCitySelect")?.addEventListener("change", (e) => loadPrayerTimes(e.target.value));
    document.getElementById("qmTasbeehTap")?.addEventListener("click", () => {
      tasbeehTotal += 1;
      try { localStorage.setItem("eclipse_tasbeeh_total", String(tasbeehTotal)); } catch (_) {}
      paintTasbeehCounter();
    });
    document.getElementById("qmTasbeehReset")?.addEventListener("click", () => {
      tasbeehTotal = 0;
      try { localStorage.setItem("eclipse_tasbeeh_total", "0"); } catch (_) {}
      paintTasbeehCounter();
    });

    // Subscribe to player state updates so Live Radio / Active Qari highlights automatically
    window.ECLIPSE_QURAN?.subscribe?.(() => {
      renderReciters();
      renderRadios();
    });

    renderReciters();
    renderSuwarGrid();
    loadMushafSurah(1);
    renderRadios();
    loadPrayerTimes(document.getElementById("qmCitySelect")?.value || "Algiers,Algeria");
    renderAdhkar();
    paintTasbeehCounter();
    renderArticles();

    window.addEventListener("eclipse:langchange", () => {
      renderHomeRecitersQuickStrip();
      renderReciters();
      renderSuwarGrid();
      loadMushafSurah(mushafSurahNum);
      renderRadios();
      loadPrayerTimes(document.getElementById("qmCitySelect")?.value || "Algiers,Algeria");
      renderAdhkar();
      renderArticles();
    });
  });
})();
