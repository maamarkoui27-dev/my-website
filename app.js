(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const GAMES = [
    { name: "Free Fire", emoji: "🔥", cat: "mobile", ch: "#free-fire-chat", col: "#FF5722" },
    { name: "Blood Strike", emoji: "🩸", cat: "mobile", ch: "#blood-strike-chat", col: "#06B6D4" },
    { name: "PUBG Mobile", emoji: "🪂", cat: "mobile", ch: "#pubg-mobile-chat", col: "#F59E0B" },
    { name: "Call of Duty Mobile", emoji: "🎖️", cat: "mobile", ch: "#call-of-duty-mobile-chat", col: "#E5E7EB" },
    { name: "Brawl Stars", emoji: "⭐", cat: "mobile", ch: "#brawl-stars-chat", col: "#FACC15" },
    { name: "Stumble Guys", emoji: "👑", cat: "mobile", ch: "#stumble-guys-chat", col: "#EC4899" },
    { name: "eFootball (PES)", emoji: "🏟️", cat: "mobile", ch: "#efootball-chat", col: "#2563EB" },
    { name: "Mobile Legends", emoji: "⚡", cat: "mobile", ch: "#mobile-legends-chat", col: "#D4843D" },
    { name: "Arena Breakout", emoji: "🪖", cat: "mobile", ch: "#arena-breakout-chat", col: "#0EA5E9" },
    { name: "Car Parking Multiplayer", emoji: "🚘", cat: "mobile", ch: "#car-parking-multiplayer", col: "#94A3B8" },
    { name: "Valorant", emoji: "🎯", cat: "pc", ch: "#valorant-chat", col: "#F43F5E" },
    { name: "Minecraft", emoji: "⛏️", cat: "pc", ch: "#minecraft-chat", col: "#22C55E" },
    { name: "GTA V (RP)", emoji: "🌴", cat: "pc", ch: "#grand-theft-auto-v-chat", col: "#10B981" },
    { name: "Fortnite", emoji: "🏗️", cat: "pc", ch: "#fortnite-chat", col: "#38BDF8" },
    { name: "Roblox", emoji: "🧱", cat: "pc", ch: "#roblox-chat", col: "#EF4444" },
    { name: "Counter-Strike 2", emoji: "💣", cat: "pc", ch: "#counter-strike-2-chat", col: "#FACC15" },
    { name: "Rocket League", emoji: "🚀", cat: "pc", ch: "#rocket-league-chat", col: "#3B82F6" },
    { name: "Apex Legends", emoji: "🦊", cat: "pc", ch: "#apex-legends-chat", col: "#DC2626" },
    { name: "League of Legends", emoji: "🧙", cat: "pc", ch: "#league-of-legends-chat", col: "#C29A45" },
    { name: "Dota 2", emoji: "🛡️", cat: "pc", ch: "#dota-2-chat", col: "#E11D48" },
    { name: "Overwatch 2", emoji: "🦾", cat: "pc", ch: "#overwatch-2-chat", col: "#F97316" },
    { name: "Phasmophobia", emoji: "👻", cat: "pc", ch: "#phasmophobia-chat", col: "#4CADD0" },
    { name: "R.E.P.O.", emoji: "🤖", cat: "pc", ch: "#repo-chat", col: "#22D3EE" },
    { name: "Elden Ring", emoji: "💍", cat: "pc", ch: "#elden-ring-chat", col: "#E6D7D7" },
    { name: "Left 4 Dead 2", emoji: "🧟", cat: "pc", ch: "#left-4-dead-2-chat", col: "#D4843D" },
    { name: "Forza Horizon", emoji: "🏎️", cat: "pc", ch: "#forza-horizon-chat", col: "#A855F7" },
    { name: "FIFA / EA FC", emoji: "⚽", cat: "pc", ch: "#fifa-chat", col: "#16A34A" },
    { name: "Among Us", emoji: "🔪", cat: "pc", ch: "#among-us-chat", col: "#EF4444" },
  ];

  const RANKS = [
    {
      nameAr: "عضو جديد", nameEn: "Member", emoji: "👋", reqAr: "عند الانضمام", reqEn: "On Join", col: "#94A3B8",
      descAr: "👋 بداية رحلتك في السيرفر — تتيح لك دخول الشاتات العامة والغرف الصوتية وساحات الـ 28 لعبة.",
      descEn: "👋 Starting rank on join — unlocks all public lounges, voice rooms & 28 game arenas."
    },
    {
      nameAr: "نشيط", nameEn: "Active", emoji: "🟢", reqAr: "المستوى 5", reqEn: "Level 5", col: "#22C55E",
      descAr: "🟢 رتبة تُمنح تلقائياً بمجرد الوصول إلى المستوى الخامس عبر التفاعل الطبيعي في الدردشة.",
      descEn: "🟢 Unlocked automatically at Level 5 through normal chat activity."
    },
    {
      nameAr: "مجتمع إكليبس", nameEn: "Community", emoji: "🔵", reqAr: "المستوى 15", reqEn: "Level 15", col: "#3B82F6",
      descAr: "🔵 رتبة الأعضاء الدائمين والحاضرين باستمرار في نقاشات وسهرات السيرفر.",
      descEn: "🔵 Unlocked automatically at Level 15 for consistent community presence."
    },
    {
      nameAr: "إكليبس", nameEn: "ECLIPSE", emoji: "🌑", reqAr: "المستوى 30", reqEn: "Level 30", col: "#818CF8",
      descAr: "🌑 الرتبة المميزة الحاملة لاسم السيرفر — تصل إليها مجاناً بالتفاعل عند المستوى 30.",
      descEn: "🌑 Signature server milestone earned automatically at Level 30."
    },
    {
      nameAr: "النخبة", nameEn: "ELITE", emoji: "🏆", reqAr: "المستوى 50", reqEn: "Level 50", col: "#F43F5E",
      descAr: "🏆 قمة التفاعل — أعلى رتبة مجانية بمزايا كاملة في الميديا والفعاليات والبطولات.",
      descEn: "🏆 Top milestone rank at Level 50 with full media & event prestige."
    },
    {
      nameAr: "القدامى", nameEn: "OG", emoji: "🔥", reqAr: "180 يوماً", reqEn: "180 Days", col: "#FB923C",
      descAr: "🔥 شارة الوفاء التي تُمنح تلقائياً للأعضاء الذين قضوا ستة أشهر معنا داخل السيرفر.",
      descEn: "🔥 Loyalty badge awarded automatically after 180 days in the server."
    }
  ];

  const COMMANDS = [
    { cmd: "/lfg", ar: "إرسال دعوة سكواد ومنشن لاعبي اللعبة مع زر دخول الصوت", en: "Send a squad invite & game role ping with voice button" },
    { cmd: "/setbio", ar: "حفظ نبذتك وربط حساب Steam ومعرفات ألعابك", en: "Save your Bio, Steam profile, Riot & mobile IDs" },
    { cmd: "/profile", ar: "عرض حسابات Steam ومعرفات اللعب لأي عضو", en: "View any member's Steam & game IDs" },
    { cmd: "/rank", ar: "عرض مستواك الحالي ونقاط التفاعل في قناة الأوامر", en: "Check your current level & XP inside bot commands" },
    { cmd: "/topic", ar: "اقتراح موضوع نقاش جديد لإحياء المحادثة", en: "Drop a fresh conversation topic in chat" },
    { cmd: "/help", ar: "فتح مركز مساعدة الأوامر التفاعلي", en: "Open the interactive bot command center" },
  ];

  const FAQS = [
    {
      qAr: "كيف أحصل على رتبة لعبتي إذا لم تظهر لي عند الدخول؟",
      aAr: "ادخل مباشرة إلى شات لعبتك داخل قسم الألعاب واضغط زر «أخذ / إزالة رتبة اللعبة» المثبت أعلى الشات، أو اخترها من قائمة القنوات والرتب في ديسكورد.",
      qEn: "How do I pick or remove my game roles?",
      aEn: "Head into any game's text chat and click the pinned 'Take / Remove Game Role' button, or open Channels & Roles."
    },
    {
      qAr: "أين أضع رابط حسابي في Steam ومعرفات ألعابي؟",
      aAr: "استعمل أمر /setbio في أي شات أو اضغط الزر الموجود في غرفة التعارف، وسيقوم البوت بنشر بطاقة مرتبة لك تلقائياً داخل سجل اللاعبين.",
      qEn: "Where can I share my Steam, Riot & Game IDs?",
      aEn: "Use /setbio anywhere or click the button in Meet The Crew to publish your tagged profile card inside #player-profiles."
    },
    {
      qAr: "كيف تعمل الغرف الصوتية الخاصة والمؤقتة؟",
      aAr: "نوفر رومات سهرة هادئة وغرف كاميرا وغرفة انتظار تلقائية، بالإضافة إلى بوت مخصص داخل السيرفر يتيح لك إنشاء غرفتك الصوتية والتحكم فيها بسهولة.",
      qEn: "How do voice lounges and temporary rooms work?",
      aEn: "Enjoy night lounges, Cam Only, automated Moving room, plus custom temporary voice rooms powered by a dedicated voice bot."
    },
    {
      qAr: "كيف أفتح تذكرة مساعدة أو بلاغ أو طلب شراكة؟",
      aAr: "توجه إلى قناة التذاكر العامة #open-ticket واختر القسم المناسب من القائمة (دعم عام، بلاغ، التماس، تقديم، أو شراكة) وستُفتح لك تذكرة خاصة.",
      qEn: "How do I open a Support Ticket or Partnership request?",
      aEn: "Go to #open-ticket and choose a category from the dropdown menu to open a private ticket with our team."
    }
  ];

  const I18N = {
    ar: {
      brandSub: "مجتمع السهرات والألعاب",
      navSocials: "مواقعنا",
      navFeatures: "المميزات",
      navLevels: "الرتب",
      navGames: "الألعاب",
      navTools: "أدوات السكواد",
      navFaq: "الأسئلة",
      navJoinBtn: "دخول الديسكورد",
      ambientOff: "أجواء هادئة",
      ambientOn: "قيد التشغيل",
      heroSubtitle: "عالمك الليلي الهادئ للعب والسهرات وتكوين الفرق — 28 لعبة متخصصة، رتب تفاعل مجانية، سجل حسابات اللاعبين، وبطولات أسبوعية في مكان واحد.",
      ctaJoin: "انضم للسيرفر الآن",
      ctaCopy: "نسخ رابط الدعوة",
      statGames: "لعبة متخصصة",
      statChannels: "قناة وغرفة صوتية",
      statProtect: "حماية ودعم فني",
      socialsTag: "مواقع السيرفر الرسمية",
      socialsTitle: "تواصل معنا في كل المنصات",
      socialsDesc: "تابع آخر اللقطات والبطولات والسهرات اليومية عبر الحسابات الرسمية للمجتمع",
      pillDiscord: "المجتمع الرئيسي على مدار الساعة",
      pillIg: "يوميات وأقوى اللقطات",
      pillTt: "مقاطع يومية ومونتاج",
      pillYtSoon: "قريباً — القناة الرسمية",
      pillYtLive: "شاهد مقاطعنا الرسمية",
      featTag: "أنظمة السيرفر",
      featTitle: "كل شيء مجهز لتجربة لعب مريحة",
      featDesc: "تنظيم احترافي، حماية مستمرة، وأنظمة ذكية داخل ديسكورد تجعل البحث عن فريق أسهل من أي وقت",
      f1Title: "سجل اللاعبين وحسابات Steam",
      f1Desc: "احفظ نبذتك ورابط حسابك على Steam أو Riot وألعاب الموبايل عبر أمر /setbio وتعرّف على لاعبين يشاركونك نفس الاهتمامات.",
      f2Title: "بحث عن فريق وأزرار فورية",
      f2Desc: "داخل كل غرفة لعبة تجد أزراراً مباشرة لأخذ الرتبة، معرفة المتواجدين في الصوت، وإرسال دعوة فورية لطلب السكواد.",
      f3Title: "غرف صوتية متخصصة وموسيقى",
      f3Desc: "غرف سهرة هادئة، غرف كاميرا مخصصة، وغرف خاصة يديرها بوت فويس مخصص مع بوتات أغاني متعددة للاستمتاع باللعب.",
      f4Title: "رتب تفاعل مجانية وبطولات",
      f4Desc: "ارتقِ بمستواك مجاناً لتحصل على رتب التفاعل والقدامى تلقائياً، وشارك في البطولات الأسبوعية وسهرات الألعاب الجماعية.",
      f5Title: "أمان متواصل ونظام تذاكر منظم",
      f5Desc: "حماية قوية على مدار الساعة ونظام تذاكر خاص وسريع للرد على الاستفسارات والبلاغات وطلبات الشراكة.",
      f6Title: "مجتمع عربي وعالمي هادئ",
      f6Desc: "غرف دردشة مخصصة للعربية والإنجليزية والعالمية، نادي سينما للأفلام والأنمي، ومواضيع نقاش متجددة كل يوم.",
      lvlTag: "مسار الترقية المجاني",
      lvlTitle: "رتب التفاعل والمكانة في السيرفر",
      lvlDesc: "اضغط على أي رتبة لمعرفة شروط الحصول عليها ومزاياها",
      gamesTag: "ساحات الألعاب الـ 28",
      gamesTitle: "اختر لعبتك وانطلق مع السكواد",
      gamesDesc: "كل لعبة تملك رتبة خاصة للإشعارات وغرفة دردشة وغرفاً صوتية مخصصة للموبايل والكمبيوتر",
      filterAll: "الكل (28)",
      filterMobile: "ألعاب الموبايل (10)",
      filterPc: "الكمبيوتر والمنصات المشتركة (18)",
      toolsTag: "أدوات السكواد والأوامر",
      toolsTitle: "جهّز طلب سكواد أو انسخ أهم أوامر البوت",
      toolsDesc: "انسخ دعوة سكواد منسّقة للصقها مباشرة في السيرفر أو تعرّف على أشهر الأوامر السريعة",
      lfgBoxTitle: "🔥 صانع رسالة طلب السكواد",
      lblGame: "اللعبة",
      lblNeed: "العدد المطلوب",
      lblMode: "نمط اللعب",
      copyLfgBtn: "📋 نسخ رسالة السكواد",
      cmdsBoxTitle: "⚡ دليل الأوامر السريعة (اضغط للنسخ)",
      faqTag: "الأسئلة الشائعة",
      faqTitle: "كل ما تحتاج معرفته قبل الدخول",
      finalTitle: "مكانك محجوز تحت ضوء الخسوف 🌑",
      finalDesc: "ادخل للسيرفر الآن، اختر ألعابك المفضلة، أضف حسابك وشاركنا السهرة!",
      footerCopy: "— جميع الحقوق محفوظة لمجتمع Eclipse",
      copiedMsg: "✅ تم نسخ رابط الدعوة: " + (cfg.socials?.discord?.handle || "discord.gg/Xsfa9tuRNf"),
      copiedLfg: "✅ تم نسخ رسالة السكواد بنجاح! الصقها في السيرفر 🔥",
      copiedCmd: "✅ تم نسخ الأمر: ",
      ytSoonToast: "🎥 أضف رابط اليوتيوب داخل ملف site-config.js لتفعيله مباشرة!",
      searchPh: "ابحث عن لعبة... (مثال: Valorant, Free Fire, Among Us)",
    },
    en: {
      brandSub: "Gaming & Night Chill Hub",
      navSocials: "Socials",
      navFeatures: "Features",
      navLevels: "Ranks",
      navGames: "Games",
      navTools: "Squad Tools",
      navFaq: "FAQ",
      navJoinBtn: "Join Discord",
      ambientOff: "Chill Audio",
      ambientOn: "Playing",
      heroSubtitle: "Your late-night sanctuary for chill vibes, squads, and gaming — 28 dedicated arenas, free XP roles, Steam profiles, and weekly tournaments.",
      ctaJoin: "Join Discord Server",
      ctaCopy: "Copy Invite Link",
      statGames: "Dedicated Games",
      statChannels: "Channels & VCs",
      statProtect: "Security & Support",
      socialsTag: "OFFICIAL LINKS",
      socialsTitle: "Connect Across All Platforms",
      socialsDesc: "Catch our latest highlights, tournaments, and community moments across ECLIPSE EC socials",
      pillDiscord: "Main Community • 24/7",
      pillIg: "Stories & Highlights",
      pillTt: "Daily Clips & Edits",
      pillYtSoon: "Coming Soon • Official",
      pillYtLive: "Watch Official Videos",
      featTag: "SERVER SYSTEMS",
      featTitle: "Crafted for a Seamless Chill Experience",
      featDesc: "Clean structure, automated protection, and instant squad tools right inside Discord",
      f1Title: "Player Bios & Steam Directory",
      f1Desc: "Share your Bio, Steam profile, Riot ID & mobile IDs via /setbio and browse squadmates inside #player-profiles.",
      f2Title: "Instant Squad & Role Buttons",
      f2Desc: "Every game chat has one-click buttons to grab roles, check who's in voice, or send an instant /lfg invite.",
      f3Title: "Chill Voice, Cam & Music Lounges",
      f3Desc: "Night lounges, Cam Only, automated Moving room, plus custom temporary voice rooms powered by a dedicated voice bot.",
      f4Title: "Free Level Roles & Tournaments",
      f4Desc: "Unlock Active, Community, ECLIPSE, ELITE & OG roles automatically, plus weekly challenges & Among Us nights.",
      f5Title: "24/7 Protection & Organized Tickets",
      f5Desc: "Always-on moderation protection and fast multi-category support tickets inside #open-ticket.",
      f6Title: "Global & Arabic Chill Community",
      f6Desc: "Dedicated Arabic, English & Global lounges, Cinema Club watch parties, and daily discussion prompts.",
      lvlTag: "FREE XP ROADMAP",
      lvlTitle: "Activity & Prestige Ranks in ECLIPSE",
      lvlDesc: "Click any rank card to see how to unlock it inside the server",
      gamesTag: "28 GAME ARENAS",
      gamesTitle: "Pick Your Game & Squad Up",
      gamesDesc: "Every game features its own pingable role, text arena, and dedicated voice lounges",
      filterAll: "All (28)",
      filterMobile: "Mobile Arena (10)",
      filterPc: "PC & Crossplay (18)",
      toolsTag: "SQUAD TOOLS & COMMANDS",
      toolsTitle: "Build an LFG Invite or Copy Bot Commands",
      toolsDesc: "Copy a ready-made squad request for #find-your-team or check key slash commands",
      lfgBoxTitle: "🔥 Squad Invitation Builder (LFG)",
      lblGame: "Game",
      lblNeed: "Players Needed",
      lblMode: "Game Mode",
      copyLfgBtn: "📋 Copy Squad Invite",
      cmdsBoxTitle: "⚡ Quick Commands Cheatsheet (Click to Copy)",
      faqTag: "FAQ & CHARTER",
      faqTitle: "Everything to Know Before Joining",
      finalTitle: "Your Seat Under the Eclipse Awaits 🌑",
      finalDesc: "Hop into Discord now, pick your roles, drop your Steam bio, and squad up!",
      footerCopy: "— Eclipse Community EC",
      copiedMsg: "✅ Copied Discord invite: " + (cfg.socials?.discord?.handle || "discord.gg/Xsfa9tuRNf"),
      copiedLfg: "✅ Copied squad message! Paste it in #find-your-team 🔥",
      copiedCmd: "✅ Copied command: ",
      ytSoonToast: "🎥 Add your YouTube URL inside site-config.js to activate this card!",
      searchPh: "Search a game... (e.g. Valorant, Free Fire, Among Us)",
    }
  };

  let lang = "ar";
  let currentFilter = "all";
  let selectedRankIdx = 0;

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 3000);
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

  function wireSocialLinks() {
    const s = cfg.socials || {};
    const discUrl = s.discord?.url || "https://discord.gg/Xsfa9tuRNf";
    const igUrl = s.instagram?.url || "#socials";
    const ttUrl = s.tiktok?.url || "#socials";
    const ytUrl = (s.youtube?.url || "").trim();

    ["navDiscordBtn", "heroDiscordBtn", "bottomDiscordBtn", "cardDiscord", "footDiscord", "drawerDiscordBtn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = discUrl;
    });
    ["cardInstagram", "footInstagram"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = igUrl;
    });
    ["cardTiktok", "footTiktok"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = ttUrl;
    });

    const ytCard = document.getElementById("cardYoutube");
    const ytFoot = document.getElementById("footYoutube");
    const ytPill = document.getElementById("pillYoutube");
    if (ytUrl) {
      ytCard.href = ytUrl;
      ytCard.target = "_blank";
      ytCard.rel = "noopener noreferrer";
      if (ytFoot) {
        ytFoot.href = ytUrl;
        ytFoot.target = "_blank";
        ytFoot.rel = "noopener noreferrer";
      }
      if (ytPill) ytPill.setAttribute("data-i18n", "pillYtLive");
    } else {
      [ytCard, ytFoot].forEach(el => {
        if (!el) return;
        el.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(I18N[lang].ytSoonToast);
        });
      });
    }

    if (s.discord?.handle) document.getElementById("handleDiscord").textContent = s.discord.handle;
    if (s.instagram?.handle) document.getElementById("handleInstagram").textContent = s.instagram.handle;
    if (s.tiktok?.handle) document.getElementById("handleTiktok").textContent = s.tiktok.handle;
    if (s.youtube?.handle) document.getElementById("handleYoutube").textContent = s.youtube.handle;
  }

  function renderRanks() {
    const grid = document.getElementById("ranksGrid");
    const detail = document.getElementById("rankDetailBox");
    grid.innerHTML = "";
    RANKS.forEach((rk, i) => {
      const el = document.createElement("div");
      el.className = "rank-card" + (i === selectedRankIdx ? " active" : "");
      el.style.setProperty("--rank-col", rk.col);
      el.innerHTML = `
        <div class="rank-badge">${rk.emoji}</div>
        <div class="rank-name">${lang === "ar" ? rk.nameAr : rk.nameEn}</div>
        <div class="rank-req">${lang === "ar" ? rk.reqAr : rk.reqEn}</div>
      `;
      el.addEventListener("click", () => {
        selectedRankIdx = i;
        renderRanks();
      });
      grid.appendChild(el);
    });
    const cur = RANKS[selectedRankIdx];
    detail.textContent = lang === "ar" ? cur.descAr : cur.descEn;
  }

  function renderGames() {
    const grid = document.getElementById("gamesGrid");
    const query = (document.getElementById("gameSearch").value || "").trim().toLowerCase();
    const list = GAMES.filter(g => {
      const matchCat = currentFilter === "all" || g.cat === currentFilter;
      const matchText = !query || g.name.toLowerCase().includes(query) || g.ch.includes(query);
      return matchCat && matchText;
    });

    grid.innerHTML = "";
    list.forEach(g => {
      const card = document.createElement("div");
      card.className = "game-card";
      card.style.setProperty("--game-col", g.col);
      const platLabel = lang === "ar"
        ? (g.cat === "mobile" ? "موبايل" : "كمبيوتر")
        : (g.cat === "mobile" ? "MOBILE" : "PC / CROSSPLAY");
      card.innerHTML = `
        <div class="game-top">
          <span class="game-emoji">${g.emoji}</span>
          <span class="game-plat">${platLabel}</span>
        </div>
        <div class="game-name">${g.name}</div>
        <div class="game-chan">${g.ch}</div>
      `;
      grid.appendChild(card);
    });
  }

  function initSquadBuilder() {
    const sel = document.getElementById("lfgGameSelect");
    GAMES.forEach(g => {
      const opt = document.createElement("option");
      opt.value = g.name;
      opt.textContent = `${g.emoji} ${g.name}`;
      sel.appendChild(opt);
    });
    sel.value = "Valorant";

    function updatePreview() {
      const game = sel.value;
      const gObj = GAMES.find(x => x.name === game) || GAMES[0];
      const needSel = document.getElementById("lfgNeedSelect");
      const modeSel = document.getElementById("lfgModeSelect");
      const needVal = needSel.value === "Full Squad" && lang === "ar" ? "سكواد كامل" : needSel.value;
      const modeMapEn = {
        "تحدي وتصنيف": "Ranked Competitive",
        "لعب ممتع وهادئ": "Chill / Casual",
        "غرفة مخصصة": "Custom Room"
      };
      const modeVal = lang === "ar" ? modeSel.value : (modeMapEn[modeSel.value] || modeSel.value);

      const txt = lang === "ar"
        ? `🔥 مطلوب سكواد: ${gObj.emoji} ${game}\n👥 العدد المطلوب: ${needVal}\n🎮 النمط: ${modeVal}\n🔊 الغرفة الصوتية: فويس ${game} (في ${gObj.ch})`
        : `🔥 LFG Squad: ${gObj.emoji} ${game}\n👥 Need: ${needVal}\n🎮 Mode: ${modeVal}\n🔊 Voice: ${game} VC (via ${gObj.ch})`;
      document.getElementById("lfgPreview").textContent = txt;
      return txt;
    }

    ["lfgGameSelect", "lfgNeedSelect", "lfgModeSelect"].forEach(id => {
      document.getElementById(id).addEventListener("change", updatePreview);
    });
    document.getElementById("copyLfgBtn").addEventListener("click", async () => {
      const txt = updatePreview();
      await safeCopy(txt);
      showToast(I18N[lang].copiedLfg);
    });
    window.__updateLfgPreview = updatePreview;
    updatePreview();
  }

  function renderCommands() {
    const list = document.getElementById("cmdList");
    list.innerHTML = "";
    COMMANDS.forEach(c => {
      const row = document.createElement("div");
      row.className = "cmd-item";
      row.innerHTML = `
        <span class="cmd-desc">${lang === "ar" ? c.ar : c.en}</span>
        <span class="cmd-code">${c.cmd}</span>
      `;
      row.addEventListener("click", async () => {
        await safeCopy(c.cmd);
        showToast(I18N[lang].copiedCmd + c.cmd);
      });
      list.appendChild(row);
    });
  }

  function renderFaq() {
    const wrap = document.getElementById("faqList");
    wrap.innerHTML = "";
    FAQS.forEach((f, idx) => {
      const d = document.createElement("details");
      d.className = "faq-item";
      if (idx === 0) d.open = true;
      d.innerHTML = `
        <summary>${lang === "ar" ? f.qAr : f.qEn}</summary>
        <p>${lang === "ar" ? f.aAr : f.aEn}</p>
      `;
      wrap.appendChild(d);
    });
  }

  let liveMembers = cfg.fallbackMembers || 290;
  let liveOnline = cfg.fallbackOnline || 46;

  function updateLiveStats(members, online) {
    liveMembers = members;
    liveOnline = online;
    const el = document.getElementById("liveStatsText");
    if (!el) return;
    el.textContent = lang === "ar"
      ? `${online}+ متصل الآن • ${members}+ عضو في السيرفر`
      : `${online}+ Online Now • ${members}+ Members`;
  }

  function applyLang() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "AR";
    document.getElementById("gameSearch").placeholder = dict.searchPh;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    updateLiveStats(liveMembers, liveOnline);
    renderRanks();
    renderGames();
    renderCommands();
    renderFaq();
    if (window.__updateLfgPreview) window.__updateLfgPreview();
  }

  async function fetchDiscordCounts() {
    const code = cfg.inviteCode || "Xsfa9tuRNf";
    try {
      const res = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.approximate_member_count) {
        updateLiveStats(data.approximate_member_count, data.approximate_presence_count || liveOnline);
      }
    } catch (_) {}
  }

  let audioCtx = null;
  let isPlaying = false;
  let padNodes = [];

  function toggleAmbient() {
    const btn = document.getElementById("ambientBtn");
    const lbl = document.getElementById("ambientLabel");
    if (!isPlaying) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") audioCtx.resume();

        const master = audioCtx.createGain();
        master.gain.setValueAtTime(0.001, audioCtx.currentTime);
        master.gain.exponentialRampToValueAtTime(0.055, audioCtx.currentTime + 1.4);

        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 420;
        filter.connect(master);
        master.connect(audioCtx.destination);

        [146.83, 220.0, 261.63, 329.63].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          osc.type = i % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = freq;
          osc.detune.value = (i - 1.5) * 4;
          osc.connect(filter);
          osc.start();
          padNodes.push({ osc, master });
        });

        isPlaying = true;
        btn.classList.add("playing");
        lbl.textContent = I18N[lang].ambientOn;
      } catch (_) {}
    } else {
      padNodes.forEach(({ osc }) => { try { osc.stop(); } catch (_) {} });
      padNodes = [];
      isPlaying = false;
      btn.classList.remove("playing");
      lbl.textContent = I18N[lang].ambientOff;
    }
  }

  function initStars() {
    const canvas = document.getElementById("starsCanvas");
    const ctx = canvas.getContext("2d");
    let w, h, stars;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      stars = Array.from({ length: 70 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vy: Math.random() * 0.2 + 0.05,
        a: Math.random() * 0.7 + 0.2,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.y -= s.vy;
        if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
        ctx.fillStyle = `rgba(196, 181, 253, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireSocialLinks();
    initSquadBuilder();
    applyLang();
    fetchDiscordCounts();
    initStars();

    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      applyLang();
    });

    document.getElementById("ambientBtn").addEventListener("click", toggleAmbient);

    document.getElementById("copyInviteBtn").addEventListener("click", async () => {
      const url = cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf";
      await safeCopy(url);
      showToast(I18N[lang].copiedMsg);
    });

    // Mobile drawer menu toggle
    const menuBtn = document.getElementById("menuToggleBtn");
    const drawer = document.getElementById("mobileDrawer");
    menuBtn.addEventListener("click", () => {
      const open = drawer.hasAttribute("hidden");
      if (open) drawer.removeAttribute("hidden");
      else drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.querySelectorAll(".pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.getAttribute("data-filter");
        renderGames();
      });
    });

    document.getElementById("gameSearch").addEventListener("input", renderGames);

    const backTop = document.getElementById("backTop");
    const prog = document.getElementById("scrollProgress");
    window.addEventListener("scroll", () => {
      const st = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = dh > 0 ? `${Math.min(100, (st / dh) * 100)}%` : "0%";
      backTop.classList.toggle("visible", st > 400);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  });
})();
