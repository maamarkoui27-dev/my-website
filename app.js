(function () {
  const cfg = window.ECLIPSE_CONFIG || {};
  const GAMES = [
    { name: "Free Fire", ar: "فري فاير", slug: "free_fire", emoji: "🔥", cat: "mobile", ch: "#🔥・free-fire-chat", col: "#FF5722" },
    { name: "Blood Strike", ar: "بلود سترايك", slug: "blood_strike", emoji: "🩸", cat: "mobile", ch: "#🩸・blood-strike-chat", col: "#06B6D4" },
    { name: "PUBG Mobile", ar: "ببجي موبايل", slug: "pubg_mobile", emoji: "🪂", cat: "mobile", ch: "#🪂・pubg-mobile-chat", col: "#F59E0B" },
    { name: "Call of Duty Mobile", ar: "كول أوف ديوتي موبايل", slug: "cod_mobile", emoji: "🎖️", cat: "mobile", ch: "#🎖️・call-of-duty-mobile-chat", col: "#E5E7EB" },
    { name: "Brawl Stars", ar: "براول ستارز", slug: "brawl_stars", emoji: "⭐", cat: "mobile", ch: "#⭐・brawl-stars-chat", col: "#FACC15" },
    { name: "Stumble Guys", ar: "ستمبل غايز", slug: "stumble_guys", emoji: "👑", cat: "mobile", ch: "#👑・stumble-guys-chat", col: "#EC4899" },
    { name: "eFootball (PES)", ar: "إي فوتبول بيس", slug: "efootball", emoji: "🏟️", cat: "mobile", ch: "#🏟️・efootball-chat", col: "#2563EB" },
    { name: "Mobile Legends", ar: "موبايل ليجندز", slug: "mobile_legends", emoji: "⚡", cat: "mobile", ch: "#⚡・mobile-legends-chat", col: "#D4843D" },
    { name: "Arena Breakout", ar: "أرينا بريك أوت", slug: "arena_breakout", emoji: "🪖", cat: "mobile", ch: "#🪖・arena-breakout-chat", col: "#0EA5E9" },
    { name: "Car Parking Multiplayer", ar: "كار باركينغ", slug: "car_parking", emoji: "🚘", cat: "mobile", ch: "#🚘・car-parking-multiplayer", col: "#94A3B8" },
    { name: "Valorant", ar: "فالورانت", slug: "valorant", emoji: "🎯", cat: "pc", ch: "#🎯・valorant-chat", col: "#F43F5E" },
    { name: "Minecraft", ar: "ماينكرافت", slug: "minecraft", emoji: "⛏️", cat: "pc", ch: "#⛏️・minecraft-chat", col: "#22C55E" },
    { name: "GTA V (RP)", ar: "قراند 5", slug: "gta_v", emoji: "🌴", cat: "pc", ch: "#🌴・grand-theft-auto-v-chat", col: "#10B981" },
    { name: "Fortnite", ar: "فورتنايت", slug: "fortnite", emoji: "🏗️", cat: "pc", ch: "#🏗️・fortnite-chat", col: "#38BDF8" },
    { name: "Roblox", ar: "روبلوكس", slug: "roblox", emoji: "🧱", cat: "pc", ch: "#🧱・roblox-chat", col: "#EF4444" },
    { name: "Counter-Strike 2", ar: "كاونتر سترايك 2", slug: "cs2", emoji: "💣", cat: "pc", ch: "#💣・counter-strike-2-chat", col: "#FACC15" },
    { name: "Rocket League", ar: "روكيت ليغ", slug: "rocket_league", emoji: "🚀", cat: "pc", ch: "#🚀・rocket-league-chat", col: "#3B82F6" },
    { name: "Apex Legends", ar: "أبيكس ليجندز", slug: "apex_legends", emoji: "🦅", cat: "pc", ch: "#🦅・apex-legends-chat", col: "#DC2626" },
    { name: "League of Legends", ar: "ليغ أوف ليجندز", slug: "league_of_legends", emoji: "🧙", cat: "pc", ch: "#🧙・league-of-legends-chat", col: "#C29A45" },
    { name: "Dota 2", ar: "دوتا 2", slug: "dota2", emoji: "🛡️", cat: "pc", ch: "#🛡️・dota-2-chat", col: "#E11D48" },
    { name: "Overwatch 2", ar: "أوفرواتش 2", slug: "overwatch2", emoji: "🦾", cat: "pc", ch: "#🦾・overwatch-2-chat", col: "#F97316" },
    { name: "Phasmophobia", ar: "فازمو فوبيا", slug: "phasmophobia", emoji: "👻", cat: "pc", ch: "#👻・phasmophobia-chat", col: "#4CADD0" },
    { name: "R.E.P.O.", ar: "ريبو", slug: "repo", emoji: "🤖", cat: "pc", ch: "#🤖・repo-chat", col: "#22D3EE" },
    { name: "Elden Ring", ar: "إلدن رينغ", slug: "elden_ring", emoji: "💍", cat: "pc", ch: "#💍・elden-ring-chat", col: "#E6D7D7" },
    { name: "Left 4 Dead 2", ar: "ليفت فور ديد 2", slug: "l4d2", emoji: "🧟", cat: "pc", ch: "#🧟・left-4-dead-2-chat", col: "#D4843D" },
    { name: "Forza Horizon", ar: "فورزا هورايزن", slug: "forza_horizon", emoji: "🏎️", cat: "pc", ch: "#🏎️・forza-horizon-chat", col: "#A855F7" },
    { name: "FIFA / EA FC", ar: "فيفا", slug: "fifa", emoji: "⚽", cat: "pc", ch: "#⚽・fifa-chat", col: "#16A34A" },
    { name: "Among Us", ar: "أمونغ أس", slug: "among_us", emoji: "🔪", cat: "pc", ch: "#🔪・among-us-chat", col: "#EF4444" },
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
    { cmd: "/poll", ar: "إنشاء تصويت تفاعلي بأزرار ونسب مئوية مباشرة", en: "Launch an interactive button poll with live percentages" },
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
      aAr: "توجه إلى قناة التذاكر العامة #eclipse-tickets واختر القسم المناسب من القائمة (دعم عام، بلاغ، التماس، تقديم، أو شراكة) وستُفتح لك تذكرة خاصة.",
      qEn: "How do I open a Support Ticket or Partnership request?",
      aEn: "Go to #eclipse-tickets and choose a category from the dropdown menu to open a private ticket with our team."
    }
  ];

  const I18N = {
    ar: {
      pageTitle: "ECLIPSE EC 🌑 — مجتمع الألعاب والسهرات",
      pageDesc: "الموقع الرسمي لمجتمع ECLIPSE EC — ديسكورد، 28 لعبة، رتب تفاعل مجانية، سجل Steam، بطولات، وأداة طلب السكواد.",
      brandSub: "مجتمع السهرات والألعاب",
      navAria: "التنقل الرئيسي",
      navLogoAlt: "شعار إكليبس",
      menuAria: "فتح القائمة",
      heroBgAlt: "خلفية إكليبس الليلية",
      backTopAria: "العودة للأعلى",
      navSocials: "مواقعنا",
      navFeatures: "المميزات",
      navLevels: "الرتب",
      navGames: "الألعاب",
      navDownloads: "تحميل الألعاب",
      navHomeTab: "🏠 الرئيسية",
      navDownloadsTab: "⬇️ التحميلات",
      navMediaTab: "🎬 الميديا",
      navSetupsTab: "🖥️ التجميعات",
      navWebToolsTab: "🌐 المواقع",
      navLiveTab: "🔴 اللايفات",
      ribbonText: "🚀 وصلنا LV.3 (24 بوست) و 356 عضو! شاهد لايفات steex.b1 على Kick & TikTok",
      ribbonDl: "⬇️ التحميلات",
      ribbonMedia: "🎬 الميديا",
      ribbonTools: "🌐 المواقع",
      ribbonLive: "🔴 اللايفات",
      switchDlTitle: "صفحة تحميل الألعاب",
      switchDlSub: "روابط رسمية ومباشرة لكل الـ 100 لعبة وأداة ومن وين تحمّلها",
      switchMediaTitle: "الأنمي والمانهوا والمشاهدة",
      switchMediaSub: "ترشيحات + مفضلتك + غرف Watch Party",
      switchSetupsTitle: "التجميعات ونصائح المحترفين",
      switchSetupsSub: "شارك جهازك + توازن القطع وإعدادات البث",
      switchToolsTitle: "مكتبة المواقع والأدوات (15)",
      switchToolsSub: "5 أقسام: أمان Sandbox، بورتات، AI، بثوث وإضافات كروم",
      switchLiveTitle: "صفحة اللايفات والحسابات",
      switchLiveSub: "مشغّل Kick المباشر وحسابات steex.b1",
      dockHome: "الرئيسية",
      dockDl: "الألعاب",
      dockMedia: "الميديا",
      dockSetups: "التجميعات",
      dockTools: "المواقع",
      dockLive: "اللايفات",
      statChannels: "قناة وغرفة صوتية",
      statBoosts: "24 بوست للسيرفر",
      statRoles: "رتبة منظّمة",
      wheelTitle: "🎡 عجلة السهرة والتحدي العشوائي",
      wheelDesc: "محتارين واش تديروا الليلة في الفويس؟ دور العجلة وخلي الحظ يقرر!",
      wheelReady: "اضغط تدوير لاختيار نشاط الليلة!",
      wheelReadySub: "ألعاب، بطولات، Watch Party، أو لايف مع steex.b1",
      spinWheelBtn: "🎲 تدوير العجلة الآن",
      scheduleTitle: "🗓️ أبرز فعاليات السيرفر الأسبوعية",
      sc1t: "بثوث Kick & TikTok المباشرة",
      sc1d: "إشعار اللايف في #server-news بضغطة زر من بانل الأونر",
      sc2t: "سهرات Watch Party (أنمي & أفلام)",
      sc2d: "تصويت مسبق بـ /poll ومشاهدة جماعية بجودة 96kbps",
      sc3t: "بطولات وكاستم السكوادات",
      sc3d: "تجمّع داخل 📢・Event-Hall | الفعاليات مع تحكيم الإدارة",
      sc4t: "جلسات الدراسة والمراجعة",
      sc4d: "غرف #study-chat و Study Voice الهادئة يومياً",
      smapTag: "خريطة السيرفر الحية",
      smapTitle: "استكشف أقسام ورومات السيرفر قبل الدخول",
      smapDesc: "129 قناة وغرفة صوتية (منها 40 فويس) موزعة على 26 قسماً منظّماً — اضغط على أي تبويب لتصفّح الغرف",
      bioTag: "🪪 أداة بطاقة اللاعب",
      bioTitle: "صمّم بطاقتك الشخصية قبل /setbio",
      bioDesc: "جرّب كيف ستظهر بطاقتك داخل ديسكورد وانسخ معلوماتك جاهزة في ثانية",
      bbLblName: "اسمك / اللقب",
      bbLblGames: "ألعابك المفضلة",
      bbLblBio: "نبذة قصيرة (Bio)",
      bbLblSteam: "Steam (رابط أو Friend Code)",
      bbLblRiot: "Riot / Epic / PSN",
      bbLblMobile: "Mobile IDs (FF • PUBG • MLBB)",
      copyBioBtn: "📋 نسخ البطاقة الجاهزة",
      bioPrevHead: "👀 معاينة مباشرة داخل ديسكورد",
      navTools: "أدوات السكواد",
      navFaq: "الأسئلة",
      navJoinBtn: "دخول الديسكورد",
      quranNavOff: "تلاوات قرآنية",
      quranNavOn: "إيقاف التلاوة",
      quranNavTitle: "تلاوات قرآنية هادئة",
      quranAriaCard: "مشغل التلاوات القرآنية",
      quranAriaPlay: "تشغيل أو إيقاف",
      quranAriaSeek: "التقدم في التلاوة",
      quranAriaMute: "كتم الصوت",
      quranAriaVol: "مستوى الصوت",
      quranTitle: "تلاوات قرآنية هادئة",
      quranReady: "اضغط للاستماع",
      quranPlaying: "يُتلى الآن",
      quranPlayErr: "⚠️ تعذّر تشغيل التلاوة تلقائياً، اضغط مرة أخرى",
      reciter1: "الشيخ بندر بليلة • التائبون العابدون",
      reciter2: "الشيخ ناصر القطامي • تلاوة خاشعة",
      heroSubtitle: "عالمك الليلي الهادئ للعب والسهرات وتكوين الفرق — 28 لعبة متخصصة، رتب تفاعل مجانية، سجل حسابات اللاعبين، وبطولات أسبوعية في مكان واحد.",
      ctaJoin: "انضم للسيرفر الآن",
      ctaCopy: "نسخ رابط الدعوة",
      statGames: "لعبة في التحميلات",
      statProtect: "حماية ودعم فني",
      socialsTag: "حسابات الأونر والسيرفر",
      socialsTitle: "تواصل معنا في كل المنصات",
      socialsDesc: "ابدأ بمتابعة حسابات الأونر الشخصية للّـايفات اليومية، ثم الحسابات الرسمية لمجتمع ECLIPSE EC",
      heroStreamLabel: "📡 لايفات الأونر:",
      personalSocialsLabel: "👑 حسابات الأونر واللايفات • steex.b1",
      serverSocialsLabel: "🌐 حسابات السيرفر الرسمية • ECLIPSE EC",
      personalKickTitle: "كيك الأونر (Kick Live)",
      personalTtTitle: "تيك توك الأونر (اللايفات)",
      personalIgTitle: "إنستغرام الأونر",
      pillPersonalKick: "🟢 بثوث مباشرة بجودة عالية",
      pillPersonalTt: "🔴 الحساب الشخصي للبث المباشر",
      pillPersonalIg: "👑 الحساب الشخصي • steex.b1",
      spotlightBadge: "🟢 Kick & TikTok Hub",
      spotlightTitle: "شاهد بثوث steex.b1 مباشرة من الموقع",
      spotlightDesc: "افتح مشغّل Kick المدمج بدون مغادرة الصفحة، أو انسخ جميع روابط البث لمشاركتها مع أصدقائك.",
      openKickPlayerBtn: "▶ تشغيل بث Kick هنا",
      closeKickPlayerBtn: "✕ إخفاء مشغّل Kick",
      copyStreamsBtn: "📋 نسخ روابط البث",
      copiedStreams: "✅ تم نسخ روابط لايفات steex.b1 (Kick • TikTok • Instagram)!",
      socialDiscordTitle: "ديسكورد الرسمي",
      socialIgTitle: "إنستغرام السيرفر",
      socialTtTitle: "تيك توك السيرفر",
      socialYtTitle: "يوتيوب",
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
      f3Title: "غرف صوتية هادئة وتلاوات بالموقع",
      f3Desc: "غرف سهرة هادئة، غرف كاميرا مخصصة، وغرف خاصة يديرها بوت فويس مخصص لتجربة صوتية مريحة.",
      f4Title: "رتب تفاعل مجانية وبطولات",
      f4Desc: "ارتقِ بمستواك مجاناً لتحصل على رتب التفاعل والقدامى تلقائياً، وشارك في البطولات الأسبوعية وسهرات الألعاب الجماعية.",
      f5Title: "أمان متواصل ونظام تذاكر منظم",
      f5Desc: "حماية قوية على مدار الساعة ونظام تذاكر خاص وسريع للرد على الاستفسارات والبلاغات وطلبات الشراكة.",
      f6Title: "أنمي ومانهوا وصور ومشاهدة",
      f6Desc: "قسم مخصص للصور والخلفيات، نقاشات الأنمي والمانهوا، وغرفة Watch Party للمشاهدة الجماعية مع العربية والإنجليزية والفرنسية والدراسة.",
      lvlTag: "مسار الترقية المجاني",
      lvlTitle: "رتب التفاعل والمكانة في السيرفر",
      lvlDesc: "اضغط على أي رتبة لمعرفة شروط الحصول عليها ومزاياها",
      gamesTag: "ساحات الألعاب الـ 28",
      gamesTitle: "اختر لعبتك وانطلق مع السكواد",
      gamesDesc: "كل لعبة تملك رتبة خاصة للإشعارات وغرفة دردشة وغرفاً صوتية مخصصة للموبايل والكمبيوتر",
      filterAll: "الكل (28)",
      filterMobile: "ألعاب الموبايل (10)",
      filterPc: "الكمبيوتر والمنصات المشتركة (18)",
      openDownloadsPageBtn: "⬇️ صفحة تحميل الألعاب",
      gameDownloadMini: "تحميل ⬇",
      randomGameBtn: "🎲 واش نلعبو؟",
      randomPickLabel: "اختيار الليلة العشوائي:",
      randomUseLfgBtn: "🔥 جهّز طلب سكواد",
      randomAgainBtn: "🔄 لعبة أخرى",
      toolsTag: "أدوات السكواد والأوامر",
      toolsTitle: "جهّز طلب سكواد أو انسخ أهم أوامر البوت",
      toolsDesc: "انسخ دعوة سكواد منسّقة للصقها مباشرة في السيرفر أو تعرّف على أشهر الأوامر السريعة",
      lfgBoxTitle: "🔥 صانع رسالة طلب السكواد",
      lblGame: "اللعبة",
      lblNeed: "العدد المطلوب",
      lblMode: "نمط اللعب",
      optFullSquad: "سكواد كامل",
      optRanked: "تحدي وتصنيف",
      optChill: "لعب ممتع وهادئ",
      optCustom: "غرفة مخصصة",
      copyLfgBtn: "📋 نسخ رسالة السكواد",
      cmdsBoxTitle: "⚡ دليل الأوامر السريعة (اضغط للنسخ)",
      faqTag: "الأسئلة الشائعة",
      faqTitle: "كل ما تحتاج معرفته قبل الدخول",
      finalTitle: "مكانك محجوز تحت ضوء الخسوف 🌑",
      finalDesc: "ادخل للسيرفر الآن، اختر ألعابك المفضلة، أضف حسابك وشاركنا السهرة!",
      footerCopy: "— جميع الحقوق محفوظة لمجتمع Eclipse",
      footPersonalKick: "Kick steexff",
      footPersonalTt: "تيك توك steex.b1",
      footPersonalIg: "إنستغرام steex.b1",
      footDiscord: "ديسكورد",
      footIg: "إنستغرام السيرفر",
      footTt: "تيك توك السيرفر",
      footYt: "يوتيوب",
      noGamesMsg: "🔍 لا توجد لعبة مطابقة لبحثك، جرّب اسماً آخر.",
      copiedMsg: "✅ تم نسخ رابط الدعوة: " + (cfg.socials?.discord?.handle || "discord.gg/Xsfa9tuRNf"),
      copiedLfg: "✅ تم نسخ رسالة السكواد بنجاح! الصقها في السيرفر 🔥",
      copiedCmd: "✅ تم نسخ الأمر: ",
      ytSoonToast: "🎥 أضف رابط اليوتيوب داخل ملف site-config.js لتفعيله مباشرة!",
      searchPh: "ابحث عن لعبة... (مثال: Valorant, ببجي, فري فاير)",
    },
    en: {
      pageTitle: "ECLIPSE EC 🌑 — Gaming & Night Chill Community",
      pageDesc: "Official website of ECLIPSE EC — Discord, 28 game arenas, free XP roles, Steam directory, tournaments & squad builder.",
      brandSub: "Gaming & Night Chill Hub",
      navAria: "Main Navigation",
      navLogoAlt: "ECLIPSE EC Logo",
      menuAria: "Open Navigation Menu",
      heroBgAlt: "ECLIPSE Night Sky Backdrop",
      backTopAria: "Back to Top",
      navSocials: "Socials",
      navFeatures: "Features",
      navLevels: "Ranks",
      navGames: "Games",
      navDownloads: "Downloads",
      navHomeTab: "🏠 Home",
      navDownloadsTab: "⬇️ Downloads",
      navMediaTab: "🎬 Media",
      navSetupsTab: "🖥️ Setups",
      navWebToolsTab: "🌐 Websites",
      navLiveTab: "🔴 Live",
      ribbonText: "🚀 Now LV.3 (24 Boosts) & 356 Members! Catch steex.b1 Live on Kick & TikTok",
      ribbonDl: "⬇️ Downloads",
      ribbonMedia: "🎬 Media",
      ribbonTools: "🌐 Websites",
      ribbonLive: "🔴 Live",
      switchDlTitle: "Game Downloads Page",
      switchDlSub: "Official & direct links for all 100 games & VPN tools",
      switchMediaTitle: "Anime, Manhwa & Watch Party",
      switchMediaSub: "Curated picks, Watchlist & Watch Party rooms",
      switchSetupsTitle: "PC Builds & Pro Tips",
      switchSetupsSub: "Share your PC/Mobile setup & OBS stream calculator",
      switchToolsTitle: "Pro Websites & Tools Hub (15)",
      switchToolsSub: "5 sections: Malware Sandbox, Portmap, AI, Stream & Chrome Exts",
      switchLiveTitle: "Live & Socials Page",
      switchLiveSub: "Embedded Kick player & steex.b1 links",
      dockHome: "Home",
      dockDl: "Games",
      dockMedia: "Media",
      dockSetups: "Setups",
      dockTools: "Websites",
      dockLive: "Live",
      statChannels: "Channels & VCs",
      statBoosts: "24 Server Boosts",
      statRoles: "Organized Roles",
      wheelTitle: "🎡 Squad Night Challenge Wheel",
      wheelDesc: "Can't decide what to play tonight? Spin the wheel and let fate pick!",
      wheelReady: "Press Spin to pick tonight's activity!",
      wheelReadySub: "Games, tournaments, Watch Party or steex.b1 live",
      spinWheelBtn: "🎲 Spin the Wheel",
      scheduleTitle: "🗓️ Weekly Community Highlights",
      sc1t: "Kick & TikTok Live Streams",
      sc1d: "Broadcast in #server-news on-demand via the Owner Live Panel",
      sc2t: "Watch Party Nights (Anime & Movies)",
      sc2d: "Vote via /poll and watch together at 96kbps",
      sc3t: "Tournaments & Custom Lobbies",
      sc3d: "Gather in 📢・Event-Hall | الفعاليات with staff hosting",
      sc4t: "Daily Study & Focus Sessions",
      sc4d: "Quiet #study-chat & Study Voice lounge every day",
      smapTag: "LIVE SERVER MAP",
      smapTitle: "Explore Our Discord Rooms Before Joining",
      smapDesc: "129 channels & 40 voice rooms across 26 organized categories — tap any tab to browse",
      bioTag: "🪪 PLAYER CARD BUILDER",
      bioTitle: "Preview Your Card Before /setbio",
      bioDesc: "See how your embed looks in Discord and copy your info instantly",
      bbLblName: "Name / Nickname",
      bbLblGames: "Favorite Games",
      bbLblBio: "Short Bio",
      bbLblSteam: "Steam (URL or Friend Code)",
      bbLblRiot: "Riot / Epic / PSN",
      bbLblMobile: "Mobile IDs (FF • PUBG • MLBB)",
      copyBioBtn: "📋 Copy Ready Card",
      bioPrevHead: "👀 Live Discord Embed Preview",
      navTools: "Squad Tools",
      navFaq: "FAQ",
      navJoinBtn: "Join Discord",
      quranNavOff: "Quran Audio",
      quranNavOn: "Playing Quran",
      quranNavTitle: "Peaceful Quran Recitations",
      quranAriaCard: "Quran Recitations Player",
      quranAriaPlay: "Play or Pause",
      quranAriaSeek: "Seek Recitation",
      quranAriaMute: "Mute Audio",
      quranAriaVol: "Audio Volume",
      quranTitle: "Peaceful Quran Recitations",
      quranReady: "Ready to Play",
      quranPlaying: "Playing",
      quranPlayErr: "⚠️ Tap Play again to start the Quran recitation",
      reciter1: "Sheikh Bandar Balilah • At-Ta'ibun",
      reciter2: "Sheikh Nasser Al-Qatami • Humble Recitation",
      heroSubtitle: "Your late-night sanctuary for chill vibes, squads, and gaming — 28 dedicated arenas, free XP roles, Steam profiles, and weekly tournaments.",
      ctaJoin: "Join Discord Server",
      ctaCopy: "Copy Invite Link",
      statGames: "Games in Hub",
      statProtect: "Security & Support",
      socialsTag: "OWNER & SERVER LINKS",
      socialsTitle: "Connect Across All Platforms",
      socialsDesc: "Follow the owner's personal accounts first for daily live streams, then official ECLIPSE EC server pages",
      heroStreamLabel: "📡 Owner Live:",
      personalSocialsLabel: "👑 Owner & Live Accounts • steex.b1",
      serverSocialsLabel: "🌐 Official Server Accounts • ECLIPSE EC",
      personalKickTitle: "Owner Kick (Live)",
      personalTtTitle: "Owner TikTok (Live Streams)",
      personalIgTitle: "Owner Instagram",
      pillPersonalKick: "🟢 High-Quality Live Streams",
      pillPersonalTt: "🔴 Personal Live Stream Account",
      pillPersonalIg: "👑 Personal Account • steex.b1",
      spotlightBadge: "🟢 Kick & TikTok Hub",
      spotlightTitle: "Watch steex.b1 Live Right Here",
      spotlightDesc: "Open the embedded Kick player without leaving the page, or copy all stream links to share with friends.",
      openKickPlayerBtn: "▶ Watch Kick Player Here",
      closeKickPlayerBtn: "✕ Hide Kick Player",
      copyStreamsBtn: "📋 Copy Stream Links",
      copiedStreams: "✅ Copied steex.b1 stream links (Kick • TikTok • Instagram)!",
      socialDiscordTitle: "Official Discord",
      socialIgTitle: "Server Instagram",
      socialTtTitle: "Server TikTok",
      socialYtTitle: "YouTube",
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
      f3Title: "Chill Voice, Cam & Dedicated Lounges",
      f3Desc: "Night lounges, Cam Only, automated Moving room, plus custom temporary voice rooms powered by a dedicated voice bot.",
      f4Title: "Free Level Roles & Tournaments",
      f4Desc: "Unlock Active, Community, ECLIPSE, ELITE & OG roles automatically, plus weekly challenges & Among Us nights.",
      f5Title: "24/7 Protection & Organized Tickets",
      f5Desc: "Always-on moderation protection and fast multi-category support tickets inside #eclipse-tickets.",
      f6Title: "Anime, Manhwa, Photos & Watch",
      f6Desc: "Dedicated spaces for Wallpapers, Anime, Manhwa & Watch Party voice nights alongside Arabic, English, French & Study lounges.",
      lvlTag: "FREE XP ROADMAP",
      lvlTitle: "Activity & Prestige Ranks in ECLIPSE",
      lvlDesc: "Click any rank card to see how to unlock it inside the server",
      gamesTag: "28 GAME ARENAS",
      gamesTitle: "Pick Your Game & Squad Up",
      gamesDesc: "Every game features its own pingable role, text arena, and dedicated voice lounges",
      filterAll: "All (28)",
      filterMobile: "Mobile Arena (10)",
      filterPc: "PC & Crossplay (18)",
      openDownloadsPageBtn: "⬇️ Game Downloads Page",
      gameDownloadMini: "Download ⬇",
      randomGameBtn: "🎲 Random Pick",
      randomPickLabel: "Tonight's Random Pick:",
      randomUseLfgBtn: "🔥 Build LFG Invite",
      randomAgainBtn: "🔄 Spin Again",
      toolsTag: "SQUAD TOOLS & COMMANDS",
      toolsTitle: "Build an LFG Invite or Copy Bot Commands",
      toolsDesc: "Copy a ready-made squad request for #find-your-team or check key slash commands",
      lfgBoxTitle: "🔥 Squad Invitation Builder (LFG)",
      lblGame: "Game",
      lblNeed: "Players Needed",
      lblMode: "Game Mode",
      optFullSquad: "Full Squad",
      optRanked: "Ranked Competitive",
      optChill: "Chill / Casual",
      optCustom: "Custom Room",
      copyLfgBtn: "📋 Copy Squad Invite",
      cmdsBoxTitle: "⚡ Quick Commands Cheatsheet (Click to Copy)",
      faqTag: "FAQ & CHARTER",
      faqTitle: "Everything to Know Before Joining",
      finalTitle: "Your Seat Under the Eclipse Awaits 🌑",
      finalDesc: "Hop into Discord now, pick your roles, drop your Steam bio, and squad up!",
      footerCopy: "— Eclipse Community EC",
      footPersonalKick: "Kick steexff",
      footPersonalTt: "steex.b1 TikTok",
      footPersonalIg: "steex.b1 Instagram",
      footDiscord: "Discord",
      footIg: "Server Instagram",
      footTt: "Server TikTok",
      footYt: "YouTube",
      noGamesMsg: "🔍 No matching game found. Try another keyword.",
      copiedMsg: "✅ Copied Discord invite: " + (cfg.socials?.discord?.handle || "discord.gg/Xsfa9tuRNf"),
      copiedLfg: "✅ Copied squad message! Paste it in #find-your-team 🔥",
      copiedCmd: "✅ Copied command: ",
      ytSoonToast: "🎥 Add your YouTube URL inside site-config.js to activate this card!",
      searchPh: "Search a game... (e.g. Valorant, Free Fire, Among Us)",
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
    const p = cfg.personalSocials || {};
    const pKickUrl = p.kick?.url || "https://kick.com/steexff";
    const pKickEmbed = p.kick?.embedUrl || "https://player.kick.com/steexff";
    const pTtUrl = p.tiktok?.url || "https://www.tiktok.com/@steexb1?_r=1&_t=ZS-9CNHwlargii";
    const pIgUrl = p.instagram?.url || "https://www.instagram.com/stee_x?fqnt=N3BnNG56ZW54aWNn";

    ["cardPersonalKick", "footPersonalKick", "heroKickPill", "topKickIcon", "drawerKick"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = pKickUrl;
    });
    ["cardPersonalTiktok", "footPersonalTiktok", "heroTiktokPill", "topTiktokIcon", "drawerTiktok"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = pTtUrl;
    });
    ["cardPersonalInstagram", "footPersonalInstagram", "heroIgPill", "topInstagramIcon", "drawerInstagram"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = pIgUrl;
    });
    if (p.kick?.handle && document.getElementById("handlePersonalKick")) {
      document.getElementById("handlePersonalKick").textContent = p.kick.handle;
    }
    if (p.tiktok?.handle && document.getElementById("handlePersonalTiktok")) {
      document.getElementById("handlePersonalTiktok").textContent = p.tiktok.handle;
    }
    if (p.instagram?.handle && document.getElementById("handlePersonalInstagram")) {
      document.getElementById("handlePersonalInstagram").textContent = p.instagram.handle;
    }

    // Lazy Kick embedded live player toggle
    const toggleBtn = document.getElementById("toggleKickPlayerBtn");
    const playerWrap = document.getElementById("kickPlayerWrap");
    const playerFrame = document.getElementById("kickPlayerFrame");
    if (toggleBtn && playerWrap && playerFrame) {
      toggleBtn.addEventListener("click", () => {
        const isHidden = playerWrap.hidden;
        if (isHidden) {
          playerWrap.hidden = false;
          if (!playerFrame.getAttribute("src")) {
            playerFrame.setAttribute("src", pKickEmbed);
          }
          toggleBtn.textContent = I18N[lang].closeKickPlayerBtn;
          toggleBtn.dataset.open = "1";
        } else {
          playerWrap.hidden = true;
          playerFrame.removeAttribute("src");
          toggleBtn.textContent = I18N[lang].openKickPlayerBtn;
          toggleBtn.dataset.open = "0";
        }
      });
    }

    const copyStreamsBtn = document.getElementById("copyStreamLinksBtn");
    if (copyStreamsBtn) {
      copyStreamsBtn.addEventListener("click", async () => {
        const txt = lang === "ar"
          ? `🔴 روابط لايفات steex.b1:\n🟢 Kick: ${pKickUrl}\n🔴 TikTok: ${pTtUrl}\n📸 Instagram: ${pIgUrl}\n💬 Discord: ${cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf"}`
          : `🔴 steex.b1 Live Links:\n🟢 Kick: ${pKickUrl}\n🔴 TikTok: ${pTtUrl}\n📸 Instagram: ${pIgUrl}\n💬 Discord: ${cfg.socials?.discord?.url || "https://discord.gg/Xsfa9tuRNf"}`;
        await safeCopy(txt);
        showToast(I18N[lang].copiedStreams);
      });
    }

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
      const matchText = !query
        || g.name.toLowerCase().includes(query)
        || (g.ar && g.ar.toLowerCase().includes(query))
        || g.ch.toLowerCase().includes(query);
      return matchCat && matchText;
    });

    grid.innerHTML = "";
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "games-empty";
      empty.textContent = I18N[lang].noGamesMsg;
      grid.appendChild(empty);
      return;
    }

    list.forEach(g => {
      const card = document.createElement("div");
      card.className = "game-card";
      card.style.setProperty("--game-col", g.col);
      const platLabel = lang === "ar"
        ? (g.cat === "mobile" ? "موبايل" : "كمبيوتر")
        : (g.cat === "mobile" ? "MOBILE" : "PC / CROSSPLAY");
      card.innerHTML = `
        <div class="game-banner-wrap">
          <img src="assets/games/${g.slug}.webp" alt="${g.name}" class="game-banner-img" loading="lazy" decoding="async" />
        </div>
        <div class="game-card-body">
          <div class="game-top">
            <span class="game-emoji">${g.emoji}</span>
            <span class="game-plat">${platLabel}</span>
          </div>
          <div class="game-name">${g.name}${lang === "ar" && g.ar ? ` <span class="game-ar-sub">• ${g.ar}</span>` : ""}</div>
          <div class="game-card-foot">
            <div class="game-chan">${g.ch}</div>
            <a href="downloads.html#${g.slug}" class="game-dl-mini">${I18N[lang].gameDownloadMini}</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function initSquadBuilder() {
    const sel = document.getElementById("lfgGameSelect");
    function renderGameSelectOptions() {
      const prev = sel.value || "Valorant";
      sel.innerHTML = "";
      GAMES.forEach(g => {
        const opt = document.createElement("option");
        opt.value = g.name;
        opt.textContent = lang === "ar" && g.ar ? `${g.emoji} ${g.name} (${g.ar})` : `${g.emoji} ${g.name}`;
        sel.appendChild(opt);
      });
      sel.value = prev;
    }
    renderGameSelectOptions();

    function updatePreview() {
      const game = sel.value;
      const gObj = GAMES.find(x => x.name === game) || GAMES[0];
      const needSel = document.getElementById("lfgNeedSelect");
      const modeSel = document.getElementById("lfgModeSelect");
      const needVal = needSel.value === "Full Squad" ? I18N[lang].optFullSquad : needSel.value;
      const modeKeyMap = {
        ranked: "optRanked",
        chill: "optChill",
        custom: "optCustom",
      };
      const modeVal = I18N[lang][modeKeyMap[modeSel.value] || "optRanked"];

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
    window.__renderGameSelectOptions = renderGameSelectOptions;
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

  let liveMembers = window.ECLIPSE_GUILD_DATA?.membersTotal || cfg.fallbackMembers || 356;
  let liveOnline = window.ECLIPSE_GUILD_DATA?.voiceSnapshot?.presence_count || cfg.fallbackOnline || 55;

  function syncGuildMetaUI(guildData, liveSnap) {
    const mTotal = liveSnap?.members_total || guildData?.membersTotal || liveMembers;
    const online = liveSnap?.presence_count || guildData?.voiceSnapshot?.presence_count || liveOnline;
    const tier = liveSnap?.boost_tier ?? guildData?.boostTier ?? cfg.boostTier ?? 3;
    const boosts = liveSnap?.boost_count ?? guildData?.boostCount ?? cfg.boostCount ?? 24;
    const chTotal = liveSnap?.total_channels || guildData?.channelsTotal || cfg.channelCount || 129;
    const roleTotal = liveSnap?.roles_count || guildData?.rolesTotal || cfg.roleCount || 73;
    const vcTotal = liveSnap?.total_voice_channels || guildData?.voiceChannelsTotal || 40;
    const catsTotal = liveSnap?.total_categories || guildData?.categoriesTotal || cfg.categoryCount || 26;

    liveMembers = mTotal;
    liveOnline = online;

    const el = document.getElementById("liveStatsText");
    if (el) {
      el.textContent = lang === "ar"
        ? `${online} متصل الآن • ${mTotal} عضو في السيرفر`
        : `${online} Online Now • ${mTotal} Members`;
    }
    const chEl = document.getElementById("statChannelsVal");
    if (chEl) chEl.textContent = String(chTotal);
    const bEl = document.getElementById("statBoostsVal");
    if (bEl) bEl.textContent = `LV.${tier}`;
    const bLbl = document.getElementById("statBoostsLbl");
    if (bLbl) bLbl.textContent = lang === "ar" ? `${boosts} بوست للسيرفر` : `${boosts} Server Boosts`;
    const rEl = document.getElementById("statRolesVal");
    if (rEl) rEl.textContent = String(roleTotal);
    const gEl = document.getElementById("statGamesTotalVal");
    if (gEl) gEl.textContent = String(window.ECLIPSE_GAMES_DOWNLOADS?.length || cfg.totalGamesCount || 100);

    const hBoost = document.getElementById("hlpBoosts");
    if (hBoost) hBoost.textContent = `LV.${tier}`;
    const hBoostL = document.getElementById("hlpBoostsLbl");
    if (hBoostL) hBoostL.textContent = lang === "ar" ? `🚀 ${boosts} بوست` : `🚀 ${boosts} Boosts`;

    const ribbon = document.querySelector("[data-i18n='ribbonText']");
    if (ribbon) {
      ribbon.textContent = lang === "ar"
        ? `🚀 وصلنا LV.${tier} (${boosts} بوست) و ${mTotal} عضو! شاهد لايفات steex.b1 على Kick & TikTok`
        : `🚀 Now LV.${tier} (${boosts} Boosts) & ${mTotal} Members! Catch steex.b1 Live on Kick & TikTok`;
    }
    const smapDesc = document.querySelector("[data-i18n='smapDesc']");
    if (smapDesc) {
      smapDesc.textContent = lang === "ar"
        ? `${chTotal} قناة وغرفة صوتية (منها ${vcTotal} فويس) موزعة على ${catsTotal} قسماً منظّماً — اضغط على أي تبويب لتصفّح الغرف`
        : `${chTotal} channels & ${vcTotal} voice rooms across ${catsTotal} organized categories — tap any tab to browse`;
    }
    document.querySelectorAll("[data-live-members]").forEach(s => {
      s.textContent = lang === "ar" ? `${mTotal} عضو` : `${mTotal} Members`;
    });
    document.querySelectorAll("[data-live-boosts]").forEach(s => {
      s.textContent = `LV.${tier} • ${boosts} Boosts`;
    });
  }

  function updateLiveStats(members, online) {
    syncGuildMetaUI(window.ECLIPSE_GUILD_DATA, { members_total: members, presence_count: online });
  }

  function applyLang() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.pageDesc);
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "AR";
    document.getElementById("gameSearch").placeholder = dict.searchPh;

    const attrSet = [
      ["mainNav", "aria-label", dict.navAria],
      ["navAvatar", "alt", dict.navLogoAlt],
      ["menuToggleBtn", "aria-label", dict.menuAria],
      ["quranNavBtn", "title", dict.quranNavTitle],
      ["quranNavBtn", "aria-label", dict.quranNavTitle],
      ["quranCard", "aria-label", dict.quranAriaCard],
      ["quranPlayBtn", "aria-label", dict.quranAriaPlay],
      ["quranSeek", "aria-label", dict.quranAriaSeek],
      ["quranMuteBtn", "aria-label", dict.quranAriaMute],
      ["quranVol", "aria-label", dict.quranAriaVol],
      ["backTop", "aria-label", dict.backTopAria],
    ];
    attrSet.forEach(([id, attr, val]) => {
      const el = document.getElementById(id);
      if (el && val) el.setAttribute(attr, val);
    });
    document.querySelectorAll(".hero-gif, .cta-bg-gif").forEach(img => img.setAttribute("alt", dict.heroBgAlt));

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    updateLiveStats(liveMembers, liveOnline);
    renderRanks();
    renderGames();
    renderCommands();
    renderFaq();
    if (window.__renderGameSelectOptions) window.__renderGameSelectOptions();
    if (window.__updateLfgPreview) window.__updateLfgPreview();
    if (window.__syncQuranLang) window.__syncQuranLang();
    if (window.__refreshHomeExtras) window.__refreshHomeExtras();
    const toggleBtn = document.getElementById("toggleKickPlayerBtn");
    if (toggleBtn) {
      toggleBtn.textContent = toggleBtn.dataset.open === "1" ? dict.closeKickPlayerBtn : dict.openKickPlayerBtn;
    }
  }

  async function fetchDiscordCounts() {
    const code = cfg.inviteCode || "Xsfa9tuRNf";
    const gd = window.ECLIPSE_GUILD_DATA;
    if (gd?.membersTotal) {
      updateLiveStats(gd.membersTotal, gd.voiceSnapshot?.presence_count || liveOnline);
    }
    try {
      const cacheKey = `eclipse_inv_cnt_${code}`;
      const raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        const c = JSON.parse(raw);
        if (c && Date.now() - c.ts < 20000 && c.total) {
          updateLiveStats(c.total, c.online || liveOnline);
          return;
        }
      }
      const res = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.approximate_member_count) {
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({
            ts: Date.now(),
            total: data.approximate_member_count,
            online: data.approximate_presence_count || liveOnline,
          }));
        } catch (_) {}
        updateLiveStats(data.approximate_member_count, data.approximate_presence_count || liveOnline);
      }
    } catch (_) {}
  }

  function updateReciterDisplay() {
    const t = QURAN_TRACKS[currentTrackIdx] || QURAN_TRACKS[0];
    const nowEl = document.getElementById("quranNowPlaying");
    if (nowEl) nowEl.textContent = lang === "ar" ? t.ar : t.en;
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  const QURAN_TRACKS = [
    {
      src: "assets/audio/bandar-balilah.mp3",
      ar: "الشيخ بندر بليلة — التائبون العابدون الحامدون",
      en: "Sheikh Bandar Balilah — At-Ta'ibun Recitation"
    },
    {
      src: "assets/audio/nasser-alqatami.mp3",
      ar: "الشيخ ناصر القطامي — تلاوة هادئة وخاشعة",
      en: "Sheikh Nasser Al-Qatami — Peaceful Recitation"
    }
  ];

  let currentTrackIdx = 0;

  function initQuranPlayer() {
    const audio = document.getElementById("quranAudio");
    const navBtn = document.getElementById("quranNavBtn");
    const navLbl = document.getElementById("quranNavLabel");
    const playBtn = document.getElementById("quranPlayBtn");
    const statusPill = document.getElementById("quranStatusPill");
    const seek = document.getElementById("quranSeek");
    const curEl = document.getElementById("quranTimeCur");
    const durEl = document.getElementById("quranTimeDur");
    const muteBtn = document.getElementById("quranMuteBtn");
    const vol = document.getElementById("quranVol");
    const reciterBtns = document.querySelectorAll(".quran-reciter-pill");

    if (!audio) return;
    audio.volume = parseFloat(vol.value || "0.75");

    function loadTrack(idx, autoPlay = false) {
      currentTrackIdx = idx;
      audio.src = QURAN_TRACKS[idx].src;
      reciterBtns.forEach(b => b.classList.toggle("active", Number(b.dataset.track) === idx));
      updateReciterDisplay();
      seek.value = "0";
      curEl.textContent = "0:00";
      if (autoPlay) {
        audio.play().catch(() => showToast(I18N[lang].quranPlayErr));
      }
    }

    function syncPlayUI(playing) {
      playBtn.textContent = playing ? "⏸" : "▶";
      navBtn.classList.toggle("playing", playing);
      navLbl.textContent = playing ? I18N[lang].quranNavOn : I18N[lang].quranNavOff;
      statusPill.textContent = playing ? I18N[lang].quranPlaying : I18N[lang].quranReady;
      statusPill.classList.toggle("live", playing);
    }

    function togglePlay() {
      if (!audio.src) loadTrack(currentTrackIdx, false);
      if (audio.paused) {
        audio.play().catch(() => showToast(I18N[lang].quranPlayErr));
      } else {
        audio.pause();
      }
    }

    reciterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.track || 0);
        if (idx === currentTrackIdx && !audio.paused) {
          audio.pause();
        } else {
          loadTrack(idx, true);
        }
      });
    });

    playBtn.addEventListener("click", togglePlay);
    navBtn.addEventListener("click", togglePlay);

    audio.addEventListener("play", () => syncPlayUI(true));
    audio.addEventListener("pause", () => syncPlayUI(false));
    audio.addEventListener("loadedmetadata", () => {
      durEl.textContent = formatTime(audio.duration);
    });
    audio.addEventListener("timeupdate", () => {
      if (audio.duration) {
        seek.value = String((audio.currentTime / audio.duration) * 100);
        curEl.textContent = formatTime(audio.currentTime);
        durEl.textContent = formatTime(audio.duration);
      }
    });
    audio.addEventListener("ended", () => {
      const nextIdx = (currentTrackIdx + 1) % QURAN_TRACKS.length;
      loadTrack(nextIdx, true);
    });

    seek.addEventListener("input", () => {
      if (audio.duration) {
        audio.currentTime = (parseFloat(seek.value) / 100) * audio.duration;
      }
    });

    vol.addEventListener("input", () => {
      audio.volume = parseFloat(vol.value);
      audio.muted = audio.volume === 0;
      muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    });

    muteBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    });

    loadTrack(0, false);
    window.__syncQuranLang = () => {
      updateReciterDisplay();
      syncPlayUI(!audio.paused);
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireSocialLinks();
    initSquadBuilder();
    initQuranPlayer();
    applyLang();
    fetchDiscordCounts();
    window.addEventListener("eclipse:widget", (e) => {
      if (e.detail) syncGuildMetaUI(window.ECLIPSE_GUILD_DATA, e.detail);
    });

    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("eclipse_lang", lang); } catch (_) {}
      applyLang();
    });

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

    // Random Game Picker ("واش نلعبو؟")
    const randBtn = document.getElementById("randomGameBtn");
    const randBox = document.getElementById("randomGameResult");
    function pickRandomGame() {
      const pool = GAMES.filter(g => currentFilter === "all" || g.cat === currentFilter);
      if (!pool.length || !randBox) return;
      const g = pool[Math.floor(Math.random() * pool.length)];
      randBox.hidden = false;
      randBox.innerHTML = `
        <div class="rg-info">
          <span class="rg-emoji">${g.emoji}</span>
          <div>
            <div class="rg-label">${I18N[lang].randomPickLabel}</div>
            <div class="rg-name">${g.name}${lang === "ar" && g.ar ? ` • ${g.ar}` : ""}</div>
            <div class="rg-chan" dir="ltr">${g.ch}</div>
          </div>
        </div>
        <div class="rg-actions">
          <button type="button" class="btn-kick-primary btn-sm-pill" id="rgUseLfg">${I18N[lang].randomUseLfgBtn}</button>
          <button type="button" class="btn-hero-secondary btn-sm-pill" id="rgSpinAgain">${I18N[lang].randomAgainBtn}</button>
        </div>
      `;
      document.getElementById("rgSpinAgain").addEventListener("click", pickRandomGame);
      document.getElementById("rgUseLfg").addEventListener("click", () => {
        const sel = document.getElementById("lfgGameSelect");
        if (sel) {
          sel.value = g.name;
          if (window.__updateLfgPreview) window.__updateLfgPreview();
        }
        window.__openSuiteTab?.("tab-squad");
        document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
      });
    }
    if (randBtn) randBtn.addEventListener("click", pickRandomGame);

    // Press "/" to focus game search quickly
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        const gs = document.getElementById("gameSearch");
        if (gs) {
          e.preventDefault();
          gs.focus();
          gs.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });

    // Subtle scroll-reveal animation (respects reduced motion)
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      const revealEls = document.querySelectorAll(".feature-card, .social-card, .live-spotlight-card, .faq-item");
      revealEls.forEach(el => el.classList.add("reveal-item"));
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add("revealed");
            obs.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(el => io.observe(el));
    }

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
