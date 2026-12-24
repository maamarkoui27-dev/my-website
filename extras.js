// ECLIPSE EC — Interactive Home Extras: Server Map, /setbio Card Builder & Spin Wheel
(function () {
  const SERVER_MAP = {
    top: {
      labelAr: "👑 الرومات الفوق", labelEn: "👑 Top Rooms",
      catName: "أعلى السيرفر • Live, Events & Announcements",
      channels: [
        { type: "voice", name: "👑・𝑬𝒄𝒍𝒊𝒑𝒔𝒆 𝑬𝒄", noteAr: "غرفة الإدارة الرسمية (مرئية للجميع)", noteEn: "Official staff room (visible to all)" },
        { type: "voice", name: "📢・𝑬𝒗𝒆𝒏𝒕-𝑯𝒂𝒍𝒍 | الفعاليات", noteAr: "تجمّع الأعضاء للبطولات والإعلانات", noteEn: "All-hands hall for events & tournaments" },
        { type: "voice", name: "🔴・𝑹𝒂𝒏𝒊-𝑳𝒊𝒗𝒆 | راني لايف", noteAr: "روم البثوث — استماع للجميع والكلام بالإذن", noteEn: "Live hangout — listen-only default, Staff & invited mics" },
        { type: "voice", name: "🔄・𝑴𝒐𝒗𝒊𝒏𝒈 | انتظار ⏳", noteAr: "نقل تلقائي بعد ثانية واحدة", noteEn: "Auto-move waiting room (1s)" },
        { type: "news", name: "📢・𝐬𝐞𝐫𝐯𝐞𝐫-𝐧𝐞𝐰𝐬", noteAr: "الأخبار وإعلانات اللايف اليدوية من البانل", noteEn: "News & panel-triggered live alerts" },
      ]
    },
    welcome: {
      labelAr: "🌑 الترحيب والدعم", labelEn: "🌑 Welcome & Support",
      catName: "ECLIPSE WELCOME • INFO • SUPPORT",
      channels: [
        { type: "text", name: "✨・eclipse-welcome", noteAr: "ترحيب بالأعضاء الجدد", noteEn: "Welcome new members" },
        { type: "text", name: "🌐・official-socials", noteAr: "حسابات الأونر والسيرفر (Kick • TT • IG)", noteEn: "Owner & server socials" },
        { type: "text", name: "💎・eclipse-boosts", noteAr: "شكر الداعمين (LV.3 • 24 بوست!)", noteEn: "Boosters hall (LV.3 • 24 Boosts!)" },
        { type: "text", name: "💡・eclipse-suggestions", noteAr: "اقتراحات بتصويت 👍/👎 تلقائي", noteEn: "Ideas with auto voting & threads" },
        { type: "text", name: "📜・eclipse-rules", noteAr: "دستور وقوانين السيرفر", noteEn: "Server charter & rules" },
        { type: "text", name: "🎫・eclipse-tickets", noteAr: "نظام التذاكر الفوري 24/7", noteEn: "24/7 private ticket system" },
        { type: "text", name: "🤖・eclipse-commands", noteAr: "أوامر الرانك والاقتصاد", noteEn: "Rank & economy commands" },
      ]
    },
    media: {
      labelAr: "🎬 الأنمي والمانهوا", labelEn: "🎬 Anime & Media",
      catName: "━━━ 🎬 ANIME & MEDIA ━━━",
      channels: [
        { type: "text", name: "🖼️・photos-wallpapers", noteAr: "صور وخلفيات + تفاعل ❤️/🔥 تلقائي", noteEn: "Wallpapers with auto reactions" },
        { type: "text", name: "🌸・anime-chat", noteAr: "نقاشات وترشيحات الأنمي", noteEn: "Anime talks & recommendations" },
        { type: "text", name: "📖・manhwa-manga", noteAr: "المانهوا والمانغا (بدون حرق)", noteEn: "Manhwa & manga (spoiler-safe)" },
        { type: "text", name: "🎬・watch-chat", noteAr: "ترتيب سهرات المشاهدة والتصويت", noteEn: "Watch party polls & planning" },
        { type: "voice", name: "🍿・Watch Party", noteAr: "غرفة مشاهدة جماعية (96kbps)", noteEn: "Group watch voice room (96kbps)" },
      ]
    },
    gaming: {
      labelAr: "🎮 الألعاب والفويس المؤقت", labelEn: "🎮 Gaming & TempVoice",
      catName: "THE GAMING HUB • TEMP VOICE • ROOMS 1–4",
      channels: [
        { type: "voice", name: "➕ Creator Channel", noteAr: "ادخل لتُنشئ غرفتك الصوتية الخاصة تلقائياً", noteEn: "Join to auto-create your custom temporary voice room" },
        { type: "text", name: "🎮・gaming-chat", noteAr: "دردشة الجيمرز العامة", noteEn: "General gaming lounge" },
        { type: "text", name: "🔎・find-your-team", noteAr: "ابحث عن سكواد سريع", noteEn: "Find teammates fast" },
        { type: "voice", name: "🔊・Gaming Voice 1 → 4", noteAr: "4 غرف صوتية + 4 شاتات ألعاب منظّمة", noteEn: "4 dedicated squad voice & text rooms" },
      ]
    },
    languages: {
      labelAr: "📚 الدراسة واللغات", labelEn: "📚 Study & Langs",
      catName: "STUDY • ENGLISH • FRANÇAIS",
      channels: [
        { type: "text", name: "📚・study-chat", noteAr: "مراجعة، نصائح وتحفيز يومي", noteEn: "Study tips & daily motivation" },
        { type: "voice", name: "🔊・Study Voice", noteAr: "غرفة تركيز ومذاكرة هادئة", noteEn: "Quiet focus & study VC" },
        { type: "text", name: "🇬🇧・english-chat", noteAr: "مساحة الإنجليزية + مواضيع تلقائية", noteEn: "English lounge + daily topics" },
        { type: "voice", name: "🔊・English Voice", noteAr: "ممارسة اللغة الإنجليزية", noteEn: "English voice practice" },
        { type: "text", name: "🇫🇷・french-chat", noteAr: "مساحة الفرنسية + مواضيع تلقائية", noteEn: "French lounge + daily topics" },
        { type: "voice", name: "🔊・French Voice", noteAr: "ممارسة اللغة الفرنسية", noteEn: "French voice practice" },
      ]
    },
    staff: {
      labelAr: "🛡️ الإدارة والاجتماعات", labelEn: "🛡️ Staff & Security",
      catName: "OWNERSHIP • HIGH STAFF • ADMIN • LOGS",
      channels: [
        { type: "voice", name: "👑・𝐎𝐖𝐍𝐄𝐑", noteAr: "غرفة قيادة السيرفر العليا", noteEn: "Owner executive suite" },
        { type: "voice", name: "👑・𝐡𝐢𝐠𝐡-𝐬𝐭𝐚𝐟𝐟-𝐦𝐞𝐞𝐭𝐢𝐧𝐠", noteAr: "اجتماعات الإدارة العليا والقرارات", noteEn: "High-Staff & Leadership meetings" },
        { type: "voice", name: "📞・ انتضار ادارة", noteAr: "غرفة انتظار مقابلات الإدارة والدعم", noteEn: "Staff support & admin waiting room" },
        { type: "cat", name: "⚙️・DISCORD DEV & LOGS", noteAr: "تطوير البوت وسجلات الرولات والحماية 24/7", noteEn: "Bot dev & 24/7 security logs" },
      ]
    },
  };

  const WHEEL_ITEMS = {
    ar: [
      { emoji: "🎯", title: "Valorant Customs", sub: "5v5 بين أعضاء السيرفر بدون توكسيك!" },
      { emoji: "🔪", title: "سهرة Among Us", sub: "أحسن كذّاب وممثّل في السيرفر يربح!" },
      { emoji: "🔥", title: "بطولة Free Fire", sub: "روم كاستم سكوادات أو سولو" },
      { emoji: "🍿", title: "Watch Party", sub: "فيلم أو حلقة أنمي في غرفة المشاهدة" },
      { emoji: "⛏️", title: "تحدي Minecraft", sub: "سبيد رن أو بناء جماعي!" },
      { emoji: "🤖", title: "سهرة R.E.P.O. / Phasmophobia", sub: "رعب وضحك في الفويس الليلة" },
      { emoji: "⚽", title: "دوري FIFA / eFootball", sub: "مباريات خروج المغلوب!" },
      { emoji: "🎤", title: "سوالف وQuiz", sub: "تحدي أسئلة عامة وأنمي في قاعة الفعاليات" },
      { emoji: "🔴", title: "لايف تفاعلي مع steex.b1", sub: "Kick & TikTok + دخول الأعضاء" },
      { emoji: "🧱", title: "ألعاب Roblox جماعية", sub: "مابات رعب وباركور مع السكواد" },
    ],
    en: [
      { emoji: "🎯", title: "Valorant Customs", sub: "Chill 5v5 custom lobby!" },
      { emoji: "🔪", title: "Among Us Night", sub: "Find the best imposter in ECLIPSE!" },
      { emoji: "🔥", title: "Free Fire Room", sub: "Custom squad or solo showdown" },
      { emoji: "🍿", title: "Watch Party", sub: "Movie or anime night in Watch Party VC" },
      { emoji: "⛏️", title: "Minecraft Challenge", sub: "Speedrun or group build night!" },
      { emoji: "🤖", title: "R.E.P.O. / Phasmophobia", sub: "Co-op horror & laughs in voice" },
      { emoji: "⚽", title: "FIFA / eFootball Cup", sub: "Quick knockout bracket!" },
      { emoji: "🎤", title: "Trivia & Chill", sub: "Anime & gaming quiz in Event Hall" },
      { emoji: "🔴", title: "Live with steex.b1", sub: "Kick & TikTok stream hangout!" },
      { emoji: "🧱", title: "Roblox Party Maps", sub: "Obby & horror maps with the squad" },
    ],
  };

  function getLang() {
    return document.documentElement.lang === "en" ? "en" : "ar";
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._exTimer);
    t._exTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function renderServerMap(activeKey) {
    const tabsEl = document.getElementById("serverMapTabs");
    const bodyEl = document.getElementById("serverMapBody");
    if (!tabsEl || !bodyEl) return;
    const lang = getLang();
    const key = activeKey || tabsEl.dataset.active || "top";
    tabsEl.dataset.active = key;

    tabsEl.innerHTML = "";
    Object.entries(SERVER_MAP).forEach(([k, info]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (k === key ? " active" : "");
      btn.textContent = lang === "ar" ? info.labelAr : info.labelEn;
      btn.addEventListener("click", () => renderServerMap(k));
      tabsEl.appendChild(btn);
    });

    const cur = SERVER_MAP[key];
    const typeIcon = { text: "#", voice: "🔊", news: "📢", cat: "📁" };
    const gd = window.ECLIPSE_GUILD_DATA || {};
    const cfg = window.ECLIPSE_CONFIG || {};
    const tier = gd.boostTier ?? cfg.boostTier ?? 3;
    const chCnt = gd.channelsTotal ?? cfg.channelCount ?? 129;
    bodyEl.innerHTML = `
      <div class="smap-header">
        <span class="smap-cat-name">${cur.catName}</span>
        <span class="smap-badge">LV.${tier} • ${chCnt} CH</span>
      </div>
      <div class="smap-list">
        ${cur.channels.map(ch => `
          <div class="smap-row">
            <span class="smap-type">${typeIcon[ch.type] || "#"}</span>
            <strong class="smap-ch-name">${ch.name}</strong>
            <span class="smap-note">${lang === "ar" ? ch.noteAr : ch.noteEn}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function initBioBuilder() {
    const form = document.getElementById("bioBuilderForm");
    if (!form) return;
    const fName = document.getElementById("bbName");
    const fBio = document.getElementById("bbBio");
    const fSteam = document.getElementById("bbSteam");
    const fRiot = document.getElementById("bbRiot");
    const fMobile = document.getElementById("bbMobile");
    const fGames = document.getElementById("bbGames");
    const preview = document.getElementById("bioCardPreview");
    const copyBtn = document.getElementById("copyBioBtn");

    function update() {
      const lang = getLang();
      const name = (fName.value || "").trim() || (lang === "ar" ? "اسمك هنا" : "Your Name");
      const bio = (fBio.value || "").trim() || (lang === "ar" ? "لاعب FPS من الجزائر، نحب التيم بلاي والسهرات!" : "Competitive gamer looking for chill late-night squads!");
      const steam = (fSteam.value || "").trim() || "—";
      const riot = (fRiot.value || "").trim() || "—";
      const mobile = (fMobile.value || "").trim() || "—";
      const games = (fGames.value || "").trim() || "Valorant, Free Fire, Among Us";

      preview.innerHTML = `
        <div class="dc-embed">
          <div class="dc-embed-title">🪪 ${lang === "ar" ? "بطاقة اللاعب" : "Player Card"}: ${name}</div>
          <div class="dc-embed-desc">${bio}</div>
          <div class="dc-embed-fields">
            <div class="dc-field full"><strong>🖥️ Steam</strong><span>${steam}</span></div>
            <div class="dc-field"><strong>🎯 Riot / Epic / PSN</strong><span>${riot}</span></div>
            <div class="dc-field"><strong>📱 Mobile IDs</strong><span>${mobile}</span></div>
            <div class="dc-field full"><strong>🎮 ${lang === "ar" ? "الألعاب المفضلة" : "Favorite Games"}</strong><span>${games}</span></div>
          </div>
          <div class="dc-embed-foot">ECLIPSE EC • /setbio Preview</div>
        </div>
      `;
    }

    [fName, fBio, fSteam, fRiot, fMobile, fGames].forEach(el => el.addEventListener("input", update));
    copyBtn.addEventListener("click", async () => {
      const lang = getLang();
      const txt = [
        `🪪 ${fName.value.trim() || "Player"}`,
        fBio.value.trim() ? `📝 Bio: ${fBio.value.trim()}` : "",
        fSteam.value.trim() ? `🖥️ Steam: ${fSteam.value.trim()}` : "",
        fRiot.value.trim() ? `🎯 Riot/Epic: ${fRiot.value.trim()}` : "",
        fMobile.value.trim() ? `📱 Mobile: ${fMobile.value.trim()}` : "",
        fGames.value.trim() ? `🎮 Games: ${fGames.value.trim()}` : "",
      ].filter(Boolean).join("\n");
      try { await navigator.clipboard.writeText(txt); } catch (_) {}
      showToast(lang === "ar" ? "✅ تم نسخ بطاقتك! استعمل /setbio في ديسكورد أو الصقها في #introductions" : "✅ Card copied! Use /setbio in Discord or paste in #introductions");
    });

    window.__updateBioPreview = update;
    update();
  }

  function initChallengeWheel() {
    const btn = document.getElementById("spinWheelBtn");
    const out = document.getElementById("wheelResultBox");
    if (!btn || !out) return;
    let spinning = false;
    btn.addEventListener("click", () => {
      if (spinning) return;
      spinning = true;
      const lang = getLang();
      const items = WHEEL_ITEMS[lang];
      let ticks = 0;
      const maxTicks = 12;
      out.classList.add("is-spinning");
      const iv = setInterval(() => {
        const tmp = items[Math.floor(Math.random() * items.length)];
        out.innerHTML = `<span class="wr-emoji">${tmp.emoji}</span><div><strong>${tmp.title}</strong><span>${tmp.sub}</span></div>`;
        ticks++;
        if (ticks >= maxTicks) {
          clearInterval(iv);
          const finalPick = items[Math.floor(Math.random() * items.length)];
          out.innerHTML = `<span class="wr-emoji">${finalPick.emoji}</span><div><strong>${finalPick.title}</strong><span>${finalPick.sub}</span></div>`;
          out.classList.remove("is-spinning");
          spinning = false;
        }
      }, 75);
    });
  }

  window.__refreshHomeExtras = () => {
    renderServerMap();
    if (window.__updateBioPreview) window.__updateBioPreview();
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderServerMap("top");
    initBioBuilder();
    initChallengeWheel();
  });
})();
