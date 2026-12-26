// ECLIPSE EC — Continuous Cross-Page Quran Engine & 29-Reciter Streamer
// Runs on every page so Quran stays continuous across Entry Gate, Home, Magazine, Downloads, Media, Setups, Tools & Live!
(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const QDATA = window.ECLIPSE_QURAN_DATA || {};
  const FALLBACK_LOCAL = [
    {
      id: "waysa",
      src: "assets/audio/wa-an-laysa-lil-insan.mp3",
      thumb: "assets/audio/thumb_makkah.webp",
      durText: "1:04:09",
      cat: "long",
      noEcho: true,
      surahNum: 53,
      shortPillAr: "﴿ما سعى﴾",
      shortPillEn: "An-Najm 1h+",
      badgeAr: "ساعة+ • تلاوة خاشعة",
      badgeEn: "1h+ • Humble",
      verseAr: "﴿وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَى﴾",
      verseEn: "And that man shall have only what he strives for (53:39)",
      titleAr: "﴿وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَى﴾ — تلاوة خاشعة مطوّلة",
      titleEn: "Wa An Laysa Lil-Insan Illa Ma Sa'a — Extended Humble Recitation",
      reciterAr: "تلاوات مختارة خاشعة",
      reciterEn: "Selected Humble Recitation",
      subAr: "تلاوة صافية ومؤثرة لسور إبراهيم والنجم • صدقة جارية",
      subEn: "Extended serene recitation (Surah Ibrahim & An-Najm) • 1h 04m",
      descAr: "تلاوة مطوّلة هادئة تبعث الطمأنينة والسكينة، وتبدأ بآيات التوكل والصبر من سورة إبراهيم وسورة النجم.",
      descEn: "Extended calm Quran recitation beginning with verses of trust in Allah from Surah Ibrahim and Surah An-Najm.",
      ar: "﴿وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَى﴾ — ساعة و4 دقائق",
      en: "Wa An Laysa Lil-Insan — 1h 04m Serene Recitation",
    },
  ];

  const LOCAL_TRACKS = QDATA.LOCAL_TRACKS || FALLBACK_LOCAL;
  const RECITERS = QDATA.RECITERS || [];
  const SUWAR = QDATA.SUWAR || [];
  const RADIOS = QDATA.RADIOS || [];

  const STATE_KEY = "eclipse_quran_state_v2";
  const FAV_KEY = "eclipse_quran_favs";
  const QT_SPEEDS = [1, 1.25, 1.5, 0.75];
  const QT_AZKAR = [
    "سبحان الله وبحمده، سبحان الله العظيم 🤍",
    "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه 🌙",
    "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير ✨",
    "اللهم صلّ وسلّم وبارك على نبينا محمد ﷺ 🌿",
    "ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار 🤲",
    "حافظ على صلاتك قبل أي قيم — الفلاح كله في طاعة الله 🕌",
  ];

  function getLang() {
    if (document.documentElement.lang === "en") return "en";
    try { return localStorage.getItem("eclipse_lang") === "en" ? "en" : "ar"; } catch (_) { return "ar"; }
  }

  function loadState() {
    const def = {
      kind: "local",
      trackIdx: 0,
      reciterId: RECITERS[0]?.id || "14_1",
      surahNum: 1,
      radioId: RADIOS[0]?.id || "",
      time: 0,
      wantPlay: true,
      pausedByUser: false,
      vol: 0.75,
      muted: false,
      speed: 1,
      loop: false,
      autoNext: true,
      miniHidden: false,
      ts: Date.now(),
    };
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return { ...def, ...(parsed && typeof parsed === "object" ? parsed : {}) };
    } catch (_) {
      return def;
    }
  }

  let st = loadState();
  let favSet = new Set((() => { try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (_) { return []; } })());
  let qtFilter = "all";
  let qtZikrIdx = 0;
  let qtStageVisible = false;
  let pendingSeekTime = null;
  let lastSavedSec = -1;
  let awaitingGestureUnlock = false;
  const listeners = new Set();

  function saveState() {
    st.ts = Date.now();
    try { localStorage.setItem(STATE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const total = Math.floor(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `${h}:${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function getSurah(num) {
    const n = Number(num) || 1;
    return SUWAR.find(s => s.n === n) || { n, code: String(n).padStart(3, "0"), ar: `سورة ${n}`, en: `Surah ${n}`, ayahs: 7, makki: true };
  }

  function getReciter(rid) {
    return RECITERS.find(r => r.id === rid) || RECITERS[0] || null;
  }

  function getRadio(radId) {
    return RADIOS.find(r => r.id === radId) || RADIOS[0] || null;
  }

  function getCurrentMeta() {
    const lang = getLang();
    const en = lang === "en";
    if (st.kind === "surah") {
      const rec = getReciter(st.reciterId);
      const sur = getSurah(st.surahNum);
      if (rec) {
        const src = `${rec.server.replace(/\/$/, "")}/${sur.code}.mp3`;
        return {
          key: `surah_${rec.id}_${sur.n}`,
          kind: "surah",
          src,
          thumb: rec.thumb || "assets/audio/thumb_makkah.webp",
          durText: "114",
          surahNum: sur.n,
          reciterId: rec.id,
          badgeAr: `${rec.riwayah} • مصحف مرتل`,
          badgeEn: `${rec.riwayah} • Recitation`,
          verseAr: `﴿سورة ${sur.ar} • ${sur.ayahs} آية﴾`,
          verseEn: `Surah ${sur.en} • ${sur.ayahs} Ayahs`,
          titleAr: `سورة ${sur.ar} — بصوت ${rec.ar}`,
          titleEn: `Surah ${sur.en} — ${rec.en}`,
          reciterAr: rec.ar,
          reciterEn: rec.en,
          subAr: `${rec.riwayah} • ${rec.bioAr || ""}`,
          subEn: `${rec.riwayah} • ${rec.bioEn || ""}`,
          descAr: `تلاوة كاملة لسورة ${sur.ar} (${sur.makki ? "مكية" : "مدنية"} — ${sur.ayahs} آية) برواية ${rec.riwayah} بصوت القارئ ${rec.ar}. استمع باستمرار عبر كل صفحات الموقع أو حملها بنية الأجر.`,
          descEn: `Complete recitation of Surah ${sur.en} (${sur.ayahs} Ayahs) by ${rec.en}. Continuous cross-page playback active.`,
          shortLabel: en ? `${sur.en} • ${rec.en}` : `سورة ${sur.ar} — ${rec.ar}`,
          downloadName: `Surah-${sur.code}-${rec.id}.mp3`,
        };
      }
    }
    if (st.kind === "radio") {
      const rad = getRadio(st.radioId);
      if (rad) {
        return {
          key: rad.id,
          kind: "radio",
          src: rad.url,
          thumb: "assets/banner-quran.webp",
          durText: "LIVE 24/7",
          surahNum: 1,
          badgeAr: "📻 بث إذاعي قرآني مباشر 24/7",
          badgeEn: "📻 24/7 Live Quran Radio",
          verseAr: "﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ — بث متواصل",
          verseEn: "Continuous 24/7 Quran Broadcast",
          titleAr: rad.ar,
          titleEn: rad.en,
          reciterAr: "إذاعة القرآن الكريم المباشرة",
          reciterEn: "mp3quran Live Radio",
          subAr: "بث إذاعي متواصل عبر جميع صفحات ECLIPSE EC 24/7",
          subEn: "Live 24/7 Islamic Quran Radio streaming across pages",
          descAr: "بث صوتي مباشر ومتواصل طوال اليوم للقرآن الكريم، تستطيع التنقل بين صفحات الموقع مع استمرار التلاوة في الخلفية.",
          descEn: "24/7 live Quran radio stream continuing seamlessly as you browse across the website.",
          shortLabel: en ? rad.en : rad.ar,
          downloadName: "",
        };
      }
    }
    const idx = ((st.trackIdx || 0) % LOCAL_TRACKS.length + LOCAL_TRACKS.length) % LOCAL_TRACKS.length;
    const t = LOCAL_TRACKS[idx] || LOCAL_TRACKS[0];
    return {
      key: t.id,
      kind: "local",
      src: t.src,
      thumb: t.thumb,
      durText: t.durText,
      surahNum: t.surahNum || 1,
      badgeAr: t.badgeAr,
      badgeEn: t.badgeEn,
      verseAr: t.verseAr,
      verseEn: t.verseEn,
      titleAr: t.titleAr,
      titleEn: t.titleEn,
      reciterAr: t.reciterAr,
      reciterEn: t.reciterEn,
      subAr: t.subAr,
      subEn: t.subEn,
      descAr: t.descAr,
      descEn: t.descEn,
      shortLabel: en ? t.en : t.ar,
      downloadName: `${t.id}-quran.mp3`,
    };
  }

  let audioEl = null;

  function ensureAudioElement() {
    if (audioEl) return audioEl;
    audioEl = document.getElementById("quranAudio");
    if (!audioEl) {
      audioEl = document.createElement("audio");
      audioEl.id = "quranAudio";
      audioEl.preload = "metadata";
      audioEl.style.display = "none";
      document.body.appendChild(audioEl);
    }
    return audioEl;
  }

  function ensureMiniFloatDOM() {
    let el = document.getElementById("qtMiniFloat");
    if (!el) {
      el = document.createElement("div");
      el.id = "qtMiniFloat";
      el.className = "qt-mini-float";
      el.hidden = true;
      el.setAttribute("role", "region");
      el.setAttribute("aria-label", "مشغل القرآن المتواصل");
      el.innerHTML = `
        <img id="qtMiniThumb" src="assets/audio/thumb_makkah.webp" alt="القرآن الكريم" width="44" height="26" />
        <div class="qt-mini-info">
          <strong id="qtMiniTitle">القرآن الكريم</strong>
          <span id="qtMiniReciter">التلاوة مستمرة</span>
        </div>
        <button type="button" id="qtMiniPlayBtn" class="qt-mini-btn" data-quran-ctrl="1" aria-label="تشغيل / إيقاف">▶</button>
        <button type="button" id="qtMiniNextBtn" class="qt-mini-btn" data-quran-ctrl="1" aria-label="التالي">⏭</button>
        <a href="quran.html" class="qt-mini-btn" title="مجلة القرآن الكاملة" aria-label="مجلة القرآن">🕌</a>
        <button type="button" id="qtMiniCloseBtn" class="qt-mini-btn is-close" data-quran-ctrl="1" title="إخفاء" aria-label="إغلاق">✕</button>
      `;
      document.body.appendChild(el);
    }
    return el;
  }

  function toast(m) {
    if (window.__eclipseToast) {
      window.__eclipseToast(m);
      return;
    }
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = m;
    t.classList.add("show");
    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.classList.remove("show"), 2600);
  }

  async function safeCopy(text) {
    try { await navigator.clipboard.writeText(text); } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      ta.remove();
    }
  }

  function notifyListeners() {
    const info = getCurrentMeta();
    const playing = Boolean(audioEl && !audioEl.paused);
    listeners.forEach(fn => {
      try { fn({ state: { ...st }, info, playing }); } catch (_) {}
    });
  }

  function updateMiniVisibility() {
    const mini = document.getElementById("qtMiniFloat");
    if (!mini || !audioEl) return;
    const gate = document.getElementById("eclipseEntryGate");
    const gateOpen = Boolean(gate && !gate.hidden);
    if (gateOpen || st.miniHidden) {
      mini.hidden = true;
      return;
    }
    const playing = !audioEl.paused;
    const awaitingStart = awaitingGestureUnlock && st.wantPlay && !st.pausedByUser;
    const shouldShow = (playing && !qtStageVisible) || awaitingStart;
    mini.hidden = !shouldShow;
    mini.classList.toggle("is-awaiting", awaitingStart && !playing);
  }

  function syncMetaUI() {
    const m = getCurrentMeta();
    const lang = getLang();
    const en = lang === "en";

    const qNow = document.getElementById("quranNowPlaying");
    if (qNow) qNow.textContent = m.shortLabel;

    const qtStageImg = document.getElementById("qtStageImg");
    if (qtStageImg) {
      qtStageImg.src = m.thumb;
      qtStageImg.alt = en ? m.titleEn : m.titleAr;
    }
    const qtStageBadge = document.getElementById("qtStageBadge");
    if (qtStageBadge) qtStageBadge.textContent = en ? m.badgeEn : m.badgeAr;
    const qtVerseBanner = document.getElementById("qtVerseBanner");
    if (qtVerseBanner) qtVerseBanner.textContent = en ? m.verseEn : m.verseAr;
    const qtTitle = document.getElementById("qtTitle");
    if (qtTitle) qtTitle.textContent = en ? m.titleEn : m.titleAr;
    const qtReciterName = document.getElementById("qtReciterName");
    if (qtReciterName) qtReciterName.textContent = en ? m.reciterEn : m.reciterAr;
    const qtReciterSub = document.getElementById("qtReciterSub");
    if (qtReciterSub) qtReciterSub.textContent = en ? m.subEn : m.subAr;
    const qtDurationTag = document.getElementById("qtDurationTag");
    if (qtDurationTag) qtDurationTag.textContent = en ? `⏱️ Duration: ${m.durText}` : `⏱️ المدة: ${m.durText}`;
    const qtDescText = document.getElementById("qtDescText");
    if (qtDescText) qtDescText.textContent = en ? m.descEn : m.descAr;

    const qtDownloadLink = document.getElementById("qtDownloadLink");
    if (qtDownloadLink) {
      if (m.downloadName) {
        qtDownloadLink.hidden = false;
        qtDownloadLink.href = m.src;
        qtDownloadLink.setAttribute("download", m.downloadName);
      } else {
        qtDownloadLink.hidden = true;
      }
    }

    const qtFavBtn = document.getElementById("qtFavBtn");
    if (qtFavBtn) {
      const isFav = favSet.has(m.key);
      qtFavBtn.classList.toggle("is-on", isFav);
      qtFavBtn.innerHTML = `${isFav ? "❤️" : "🤍"} <span>${en ? "Favorite" : "تفضيل"}</span>`;
    }

    const qtAutoBtn = document.getElementById("qtAutoBtn");
    if (qtAutoBtn) {
      qtAutoBtn.classList.toggle("is-on", st.autoNext);
      qtAutoBtn.setAttribute("aria-pressed", String(st.autoNext));
      qtAutoBtn.innerHTML = `♾️ <span>${st.autoNext ? (en ? "Auto-Next: ON" : "تلقائي: مفعّل") : (en ? "Auto-Next: OFF" : "تلقائي: متوقف")}</span>`;
    }

    const qtLoopBtn = document.getElementById("qtLoopBtn");
    const qtLoopTxt = document.getElementById("qtLoopTxt");
    if (qtLoopBtn && qtLoopTxt) {
      qtLoopBtn.classList.toggle("is-on", st.loop);
      qtLoopTxt.textContent = st.loop ? (en ? "Repeat 1" : "تكرار") : (en ? "Normal" : "عادي");
    }

    const qtSpeedBtn = document.getElementById("qtSpeedBtn");
    if (qtSpeedBtn) qtSpeedBtn.textContent = `${st.speed || 1}×`;

    // Entry gate
    const egThumb = document.getElementById("egQThumb");
    if (egThumb) egThumb.src = m.thumb;
    const egTitle = document.getElementById("egQTitle");
    if (egTitle) egTitle.textContent = en ? m.titleEn : m.titleAr;
    const egBadge = document.getElementById("egQBadge");
    if (egBadge) {
      egBadge.textContent = en
        ? "🕌 Holy Quran • Auto-Plays Across Site (+29 Reciters)"
        : "🕌 القرآن الكريم • يشتغل تلقائياً معك في كل الصفحات (+29 قارئاً)";
    }
    const egTheaterLbl = document.getElementById("egQTheaterLbl");
    if (egTheaterLbl) {
      egTheaterLbl.textContent = en
        ? "📚 Open Full Quran Magazine (29 Reciters • Mushaf • Radios) →"
        : "📚 افتح مجلة القرآن الكاملة (29 قارئاً • المصحف • الإذاعات • الأذكار) ←";
    }

    // Mini Float
    const miniTitle = document.getElementById("qtMiniTitle");
    const miniReciter = document.getElementById("qtMiniReciter");
    const miniThumb = document.getElementById("qtMiniThumb");
    if (miniThumb) miniThumb.src = m.thumb;
    if (miniTitle) miniTitle.textContent = en ? m.verseEn : m.verseAr;
    if (miniReciter) {
      const playing = Boolean(audioEl && !audioEl.paused);
      const hint = awaitingGestureUnlock && !playing
        ? (en ? "Tap Play to resume 🔊" : "اضغط ▶ للاستماع • متواصل")
        : `${en ? m.reciterEn : m.reciterAr} • ${m.durText}`;
      miniReciter.textContent = hint;
    }

    // Durations fallback
    const curD = audioEl && Number.isFinite(audioEl.duration) ? formatTime(audioEl.duration) : m.durText;
    const d1 = document.getElementById("quranTimeDur");
    const d2 = document.getElementById("qtTimeDur");
    if (d1 && (!audioEl || !Number.isFinite(audioEl.duration))) d1.textContent = curD;
    if (d2 && (!audioEl || !Number.isFinite(audioEl.duration))) d2.textContent = curD;
  }

  function renderLists() {
    const lang = getLang();
    const en = lang === "en";
    const playing = Boolean(audioEl && !audioEl.paused);
    const activeIdx = st.kind === "local" ? ((st.trackIdx || 0) % LOCAL_TRACKS.length + LOCAL_TRACKS.length) % LOCAL_TRACKS.length : -1;

    const heroHost = document.getElementById("heroQuranReciters");
    if (heroHost) {
      heroHost.innerHTML = LOCAL_TRACKS.map((t, i) => `
        <button type="button" class="quran-reciter-pill${i === activeIdx ? " active" : ""}" data-quran-ctrl="1" data-track="${i}">
          <span class="reciter-num">${i + 1}</span>
          <span class="reciter-label">${en ? t.shortPillEn : t.shortPillAr} • <small>${t.durText}</small></span>
        </button>
      `).join("");
      heroHost.querySelectorAll("[data-track]").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.track || 0);
          if (st.kind === "local" && st.trackIdx === i && !audioEl.paused) pauseByUser();
          else playLocal(i);
        });
      });
    }

    const egHost = document.getElementById("egQuranChips");
    if (egHost) {
      egHost.innerHTML = LOCAL_TRACKS.map((t, i) => `
        <button type="button" class="eg-q-chip${i === activeIdx ? " active" : ""}" data-quran-ctrl="1" data-eg-track="${i}">
          ${en ? t.shortPillEn : t.shortPillAr} (${t.durText})
        </button>
      `).join("");
      egHost.querySelectorAll("[data-eg-track]").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.egTrack || 0);
          if (st.kind === "local" && st.trackIdx === i && !audioEl.paused) pauseByUser();
          else playLocal(i);
        });
      });
    }

    const plHost = document.getElementById("qtPlaylistHost");
    if (plHost) {
      const list = LOCAL_TRACKS.map((t, i) => ({ t, i })).filter(({ t }) => {
        if (qtFilter === "long") return t.cat === "long";
        if (qtFilter === "short") return t.cat === "short";
        if (qtFilter === "pure") return t.noEcho;
        return true;
      });
      plHost.innerHTML = list.map(({ t, i }) => {
        const active = st.kind === "local" && i === activeIdx;
        const favMark = favSet.has(t.id) ? "❤️" : "";
        return `<button type="button" class="qt-pl-item${active ? " active" : ""}${active && playing ? " is-playing" : ""}" data-quran-ctrl="1" data-pl-track="${i}">
          <div class="qt-pl-thumb-wrap">
            <img src="${t.thumb}" alt="${en ? t.reciterEn : t.reciterAr}" width="132" height="74" loading="lazy" />
            <span class="qt-pl-dur">${t.durText}</span>
            ${active ? `<span class="qt-pl-eq">${playing ? "🔊" : "▶"}</span>` : ""}
          </div>
          <div class="qt-pl-meta">
            <strong class="qt-pl-title">${en ? t.titleEn : t.titleAr}</strong>
            <span class="qt-pl-reciter">${en ? t.reciterEn : t.reciterAr} ${favMark}</span>
            <span class="qt-pl-badge">${en ? t.badgeEn : t.badgeAr}</span>
          </div>
        </button>`;
      }).join("");
      plHost.querySelectorAll("[data-pl-track]").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.plTrack || 0);
          if (st.kind === "local" && st.trackIdx === i && !audioEl.paused) pauseByUser();
          else playLocal(i);
        });
      });
    }
  }

  function syncPlayUI() {
    if (!audioEl) return;
    const playing = !audioEl.paused;
    const sym = playing ? "⏸" : "▶";
    ["quranPlayBtn", "qtPlayBtn", "qtBigPlayBtn", "egQuranPlayBtn", "qtMiniPlayBtn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = sym;
    });
    const navBtn = document.getElementById("quranNavBtn");
    const navLbl = document.getElementById("quranNavLabel");
    const en = getLang() === "en";
    if (navBtn) navBtn.classList.toggle("playing", playing);
    if (navLbl) navLbl.textContent = playing ? (en ? "Playing Quran" : "إيقاف التلاوة") : (en ? "Quran Audio" : "تلاوات قرآنية");

    const statusPill = document.getElementById("quranStatusPill");
    if (statusPill) {
      statusPill.textContent = playing ? (en ? "Reciting Now" : "يُتلى الآن") : (en ? "Ready to Play" : "اضغط للاستماع");
      statusPill.classList.toggle("live", playing);
    }
    const qtLivePill = document.getElementById("qtStageLivePill");
    if (qtLivePill) {
      qtLivePill.textContent = playing ? (en ? "🟢 RECITING LIVE" : "🕌 تُتلى الآن") : (en ? "📖 READY" : "📖 جاهز للاستماع");
      qtLivePill.classList.toggle("is-live", playing);
    }
    document.getElementById("qtStageBox")?.classList.toggle("is-playing", playing);
    document.getElementById("egQuranDock")?.classList.toggle("is-playing", playing);

    syncMetaUI();
    renderLists();
    updateMiniVisibility();
    notifyListeners();
  }

  function syncVolumeUI() {
    if (!audioEl) return;
    const v = audioEl.muted ? 0 : audioEl.volume;
    ["quranVol", "qtVol"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = String(v);
    });
    const icon = audioEl.muted || v === 0 ? "🔇" : "🔊";
    ["quranMuteBtn", "qtMuteBtn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = icon;
    });
  }

  function attemptPlay(isFromUserGesture) {
    ensureAudioElement();
    const p = audioEl.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        awaitingGestureUnlock = false;
        syncPlayUI();
      }).catch(() => {
        // Browsers often pause audio on unclicked load; queue instant unlock on first user tap/key without throwing errors!
        awaitingGestureUnlock = st.wantPlay && !st.pausedByUser;
        if (isFromUserGesture && st.pausedByUser === false) {
          toast(getLang() === "en" ? "⚠️ Press Play again to start audio" : "⚠️ اضغط ▶ لتشغيل التلاوة");
        }
        syncPlayUI();
      });
    }
  }

  function loadCurrentSource(autoPlay, resumeSec) {
    ensureAudioElement();
    const m = getCurrentMeta();
    const curAttr = audioEl.getAttribute("src") || "";
    if (curAttr !== m.src) {
      audioEl.src = m.src;
    }
    audioEl.volume = Number.isFinite(st.vol) ? st.vol : 0.75;
    audioEl.muted = Boolean(st.muted);
    audioEl.playbackRate = st.kind === "radio" ? 1 : (st.speed || 1);
    audioEl.loop = Boolean(st.loop && st.kind !== "radio");
    pendingSeekTime = st.kind !== "radio" && resumeSec > 1 ? resumeSec : null;

    if (!resumeSec) {
      ["quranSeek", "qtSeek"].forEach(id => { const el = document.getElementById(id); if (el) el.value = "0"; });
      ["quranTimeCur", "qtTimeCur"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = "0:00"; });
    }
    syncMetaUI();
    renderLists();
    syncVolumeUI();
    if (autoPlay) attemptPlay(false);
  }

  function playLocal(idx) {
    st.kind = "local";
    st.trackIdx = ((Number(idx) || 0) % LOCAL_TRACKS.length + LOCAL_TRACKS.length) % LOCAL_TRACKS.length;
    st.time = 0;
    st.wantPlay = true;
    st.pausedByUser = false;
    st.miniHidden = false;
    saveState();
    loadCurrentSource(false, 0);
    attemptPlay(true);
  }

  function playSurah(reciterId, surahNum) {
    st.kind = "surah";
    st.reciterId = reciterId || st.reciterId;
    st.surahNum = Math.max(1, Math.min(114, Number(surahNum) || 1));
    st.time = 0;
    st.wantPlay = true;
    st.pausedByUser = false;
    st.miniHidden = false;
    saveState();
    loadCurrentSource(false, 0);
    attemptPlay(true);
  }

  function playRadio(radioId) {
    st.kind = "radio";
    st.radioId = radioId || st.radioId;
    st.time = 0;
    st.wantPlay = true;
    st.pausedByUser = false;
    st.miniHidden = false;
    saveState();
    loadCurrentSource(false, 0);
    attemptPlay(true);
  }

  function pauseByUser() {
    ensureAudioElement();
    st.wantPlay = false;
    st.pausedByUser = true;
    st.time = audioEl.currentTime || 0;
    awaitingGestureUnlock = false;
    saveState();
    audioEl.pause();
    syncPlayUI();
  }

  function togglePlay() {
    ensureAudioElement();
    if (!audioEl.getAttribute("src")) loadCurrentSource(false, st.time || 0);
    if (audioEl.paused) {
      st.wantPlay = true;
      st.pausedByUser = false;
      st.miniHidden = false;
      saveState();
      attemptPlay(true);
    } else {
      pauseByUser();
    }
  }

  function nextTrack() {
    if (st.kind === "surah") {
      const nextS = st.surahNum >= 114 ? 1 : st.surahNum + 1;
      playSurah(st.reciterId, nextS);
    } else if (st.kind === "radio") {
      const idx = Math.max(0, RADIOS.findIndex(r => r.id === st.radioId));
      const nextR = RADIOS[(idx + 1) % Math.max(1, RADIOS.length)];
      if (nextR) playRadio(nextR.id);
    } else {
      playLocal((st.trackIdx || 0) + 1);
    }
  }

  function prevTrack() {
    if (st.kind === "surah") {
      const prevS = st.surahNum <= 1 ? 114 : st.surahNum - 1;
      playSurah(st.reciterId, prevS);
    } else if (st.kind === "radio") {
      const idx = Math.max(0, RADIOS.findIndex(r => r.id === st.radioId));
      const prevR = RADIOS[(idx - 1 + RADIOS.length) % Math.max(1, RADIOS.length)];
      if (prevR) playRadio(prevR.id);
    } else {
      playLocal((st.trackIdx || 0) - 1);
    }
  }

  function handleFirstGestureUnlock(e) {
    if (!awaitingGestureUnlock || !st.wantPlay || st.pausedByUser) return;
    if (e.target && e.target.closest?.("[data-quran-ctrl]")) return;
    // Do NOT hijack click if user is clicking pause/mute/another video player (like Kick iframe)
    if (!audioEl || !audioEl.paused) return;
    awaitingGestureUnlock = false;
    attemptPlay(false);
  }

  function initEngine() {
    ensureAudioElement();
    ensureMiniFloatDOM();

    // Parse URL deep hash (#quran-<id> or #reciter-<id>-<surah>)
    const h = location.hash || "";
    let hashOverride = false;
    if (h.startsWith("#quran-")) {
      const slug = h.slice(7);
      const idx = LOCAL_TRACKS.findIndex(t => t.id === slug);
      if (idx >= 0) {
        st.kind = "local";
        st.trackIdx = idx;
        st.time = 0;
        hashOverride = true;
      }
    }

    // Load initial track & auto-resume if wantPlay && !pausedByUser
    const startSec = hashOverride ? 0 : (st.time || 0);
    loadCurrentSource(Boolean(st.wantPlay && !st.pausedByUser), startSec);

    // Wire audio lifecycle
    audioEl.addEventListener("loadedmetadata", () => {
      if (pendingSeekTime !== null && Number.isFinite(audioEl.duration) && st.kind !== "radio") {
        audioEl.currentTime = Math.min(Math.max(0, audioEl.duration - 1.5), pendingSeekTime);
        pendingSeekTime = null;
      }
      const dTxt = st.kind === "radio" ? "LIVE" : formatTime(audioEl.duration);
      ["quranTimeDur", "qtTimeDur"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = dTxt; });
    });

    audioEl.addEventListener("timeupdate", () => {
      if (st.kind !== "radio" && audioEl.duration) {
        const pct = String((audioEl.currentTime / audioEl.duration) * 100);
        const curTxt = formatTime(audioEl.currentTime);
        const durTxt = formatTime(audioEl.duration);
        ["quranSeek", "qtSeek"].forEach(id => { const el = document.getElementById(id); if (el) el.value = pct; });
        ["quranTimeCur", "qtTimeCur"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = curTxt; });
        ["quranTimeDur", "qtTimeDur"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = durTxt; });
        const secInt = Math.floor(audioEl.currentTime);
        if (secInt !== lastSavedSec) {
          lastSavedSec = secInt;
          st.time = audioEl.currentTime;
          saveState();
        }
      }
    });

    audioEl.addEventListener("play", syncPlayUI);
    audioEl.addEventListener("pause", () => {
      st.time = audioEl.currentTime || st.time;
      saveState();
      syncPlayUI();
    });
    audioEl.addEventListener("ended", () => {
      st.time = 0;
      if (st.loop) return;
      if (st.autoNext) nextTrack();
      else {
        st.wantPlay = false;
        saveState();
        syncPlayUI();
      }
    });
    audioEl.addEventListener("error", () => {
      // Quietly avoid uncaught stream errors if offline/unreachable CDN
      syncPlayUI();
    });

    // Save exact playback position right before navigating to any other page
    const persistNow = () => {
      if (audioEl) {
        st.time = st.kind === "radio" ? 0 : (audioEl.currentTime || st.time || 0);
        saveState();
      }
    };
    window.addEventListener("pagehide", persistNow);
    window.addEventListener("beforeunload", persistNow);

    // Wire all Player Controls cleanly (Home Hero, Entry Gate, Theater, Mini Float, Navbar)
    document.getElementById("quranPlayBtn")?.addEventListener("click", togglePlay);
    document.getElementById("quranNavBtn")?.addEventListener("click", togglePlay);
    document.getElementById("qtPlayBtn")?.addEventListener("click", togglePlay);
    document.getElementById("qtBigPlayBtn")?.addEventListener("click", togglePlay);
    document.getElementById("egQuranPlayBtn")?.addEventListener("click", togglePlay);
    document.getElementById("qtMiniPlayBtn")?.addEventListener("click", togglePlay);
    document.getElementById("qtStageCenterClick")?.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      togglePlay();
    });

    document.getElementById("qtPrevBtn")?.addEventListener("click", prevTrack);
    document.getElementById("qtNextBtn")?.addEventListener("click", nextTrack);
    document.getElementById("egQuranNextBtn")?.addEventListener("click", nextTrack);
    document.getElementById("qtMiniNextBtn")?.addEventListener("click", nextTrack);

    document.getElementById("qtMiniCloseBtn")?.addEventListener("click", () => {
      st.miniHidden = true;
      saveState();
      updateMiniVisibility();
    });

    document.getElementById("qtRewBtn")?.addEventListener("click", () => {
      if (audioEl.duration) audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
    });
    document.getElementById("qtFwdBtn")?.addEventListener("click", () => {
      if (audioEl.duration) audioEl.currentTime = Math.min(audioEl.duration, audioEl.currentTime + 10);
    });

    ["quranSeek", "qtSeek"].forEach(id => {
      document.getElementById(id)?.addEventListener("input", (e) => {
        if (audioEl.duration) audioEl.currentTime = (parseFloat(e.target.value) / 100) * audioEl.duration;
      });
    });

    ["quranVol", "qtVol"].forEach(id => {
      document.getElementById(id)?.addEventListener("input", (e) => {
        st.vol = parseFloat(e.target.value);
        st.muted = st.vol === 0;
        audioEl.volume = st.vol;
        audioEl.muted = st.muted;
        saveState();
        syncVolumeUI();
      });
    });

    ["quranMuteBtn", "qtMuteBtn"].forEach(id => {
      document.getElementById(id)?.addEventListener("click", () => {
        st.muted = !audioEl.muted;
        audioEl.muted = st.muted;
        saveState();
        syncVolumeUI();
      });
    });

    document.getElementById("qtLoopBtn")?.addEventListener("click", () => {
      st.loop = !st.loop;
      audioEl.loop = st.loop;
      saveState();
      syncMetaUI();
    });

    document.getElementById("qtSpeedBtn")?.addEventListener("click", () => {
      const i = QT_SPEEDS.indexOf(st.speed);
      st.speed = QT_SPEEDS[(i + 1) % QT_SPEEDS.length];
      if (st.kind !== "radio") audioEl.playbackRate = st.speed;
      saveState();
      syncMetaUI();
    });

    document.getElementById("qtAutoBtn")?.addEventListener("click", () => {
      st.autoNext = !st.autoNext;
      saveState();
      syncMetaUI();
    });

    document.getElementById("qtFavBtn")?.addEventListener("click", () => {
      const m = getCurrentMeta();
      if (favSet.has(m.key)) favSet.delete(m.key); else favSet.add(m.key);
      try { localStorage.setItem(FAV_KEY, JSON.stringify([...favSet])); } catch (_) {}
      syncMetaUI();
      renderLists();
    });

    document.getElementById("qtShareBtn")?.addEventListener("click", async () => {
      const m = getCurrentMeta();
      const url = `${location.origin}/quran.html`;
      await safeCopy(`🕌 ${getLang() === "en" ? m.titleEn : m.titleAr}\n📖 ${url}`);
      toast(getLang() === "en" ? "✅ Shareable Quran Magazine link copied!" : "✅ تم نسخ رابط القرآن الكريم — الدال على الخير كفاعله 🤍");
    });

    document.getElementById("qtZikrNextBtn")?.addEventListener("click", () => {
      qtZikrIdx = (qtZikrIdx + 1) % QT_AZKAR.length;
      const el = document.getElementById("qtZikrInlineText");
      if (el) el.textContent = QT_AZKAR[qtZikrIdx];
    });

    document.querySelectorAll("#qtPlFilters [data-qcat]").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#qtPlFilters [data-qcat]").forEach(x => x.classList.remove("active"));
        tab.classList.add("active");
        qtFilter = tab.getAttribute("data-qcat") || "all";
        renderLists();
      });
    });

    // When clicking "Enter ECLIPSE EC" gate button, ensure Quran keeps playing!
    document.getElementById("eclipseEnterBtn")?.addEventListener("click", () => {
      setTimeout(updateMiniVisibility, 420);
      if (st.wantPlay && !st.pausedByUser && audioEl.paused) {
        attemptPlay(false);
      }
    });

    document.addEventListener("pointerdown", handleFirstGestureUnlock, { passive: true });
    document.addEventListener("keydown", handleFirstGestureUnlock, { passive: true });

    const qtStage = document.getElementById("qtStageBox");
    if (qtStage && "IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        qtStageVisible = entries.some(en => en.isIntersecting);
        updateMiniVisibility();
      }, { threshold: 0.12 }).observe(qtStage);
    }

    const syncAllLang = () => {
      const fTabs = document.querySelectorAll("#qtPlFilters [data-qcat]");
      const tabLabels = getLang() === "en"
        ? { all: `All (${LOCAL_TRACKS.length})`, long: "Long (+30m)", pure: "No Echo/Effects", short: "Short" }
        : { all: `الكل (${LOCAL_TRACKS.length})`, long: "طويلة (+30د)", pure: "بدون صدى/مؤثرات", short: "مختصرة" };
      fTabs.forEach(tb => {
        const k = tb.getAttribute("data-qcat");
        if (tabLabels[k]) tb.textContent = tabLabels[k];
      });
      syncPlayUI();
    };

    window.addEventListener("eclipse:langchange", syncAllLang);
    window.__syncQuranLang = syncAllLang;
    window.__syncEntryGateQuran = syncMetaUI;
    syncAllLang();
  }

  window.ECLIPSE_QURAN = {
    playLocal,
    playSurah,
    playRadio,
    togglePlay,
    pause: pauseByUser,
    next: nextTrack,
    prev: prevTrack,
    getState: () => ({ ...st }),
    getMeta: getCurrentMeta,
    isPlaying: () => Boolean(audioEl && !audioEl.paused),
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    refreshUI: () => syncPlayUI(),
  };

  document.addEventListener("DOMContentLoaded", initEngine);
})();
