(function () {
  const cfg = window.ECLIPSE_CONFIG || {};

  const DEFAULT_ITEMS = [
    // ANIME
    { id: "aot", type: "anime", title: "Attack on Titan", ar: "هجوم العمالقة", rating: "9.1", tags: ["Action", "Drama"], descAr: "قصة أسطورية مليئة بالغموض والمعارك الملحمية.", descEn: "Iconic mystery-filled dark action masterpiece." },
    { id: "jjk", type: "anime", title: "Jujutsu Kaisen", ar: "جوجوتسو كايسن", rating: "8.7", tags: ["Action", "Supernatural"], descAr: "قتالات سريعة وأنميشن أسطوري لمحبي الأكشن.", descEn: "Blazing fights & top-tier animation." },
    { id: "solo_anime", type: "anime", title: "Solo Leveling", ar: "سولو ليفيلينغ", rating: "8.5", tags: ["Fantasy", "OP MC"], descAr: "من أضعف صياد إلى أقوى قوة في عالم البوابات.", descEn: "From weakest hunter to unstoppable shadow monarch." },
    { id: "hunter", type: "anime", title: "Hunter x Hunter", ar: "القناص", rating: "9.0", tags: ["Adventure", "Shonen"], descAr: "نظام قوى ذكي وقصص لا تُنسى مع غون وكيلوا.", descEn: "Brilliant power system & timeless adventure." },
    { id: "frieren", type: "anime", title: "Frieren", ar: "فريرين", rating: "9.3", tags: ["Fantasy", "Chill"], descAr: "رحلة هادئة ومؤثرة مثالية لسهرة آخر الليل.", descEn: "Emotional, serene fantasy perfect for late nights." },
    { id: "demon_slayer", type: "anime", title: "Demon Slayer", ar: "قاتل الشياطين", rating: "8.6", tags: ["Action", "Visuals"], descAr: "إخراج بصري سينمائي ومواجهات لا تُمل.", descEn: "Cinema-grade visuals & intense battles." },
    // MANHWA / MANGA
    { id: "orv", type: "manhwa", title: "Omniscient Reader", ar: "قارئ وجهة نظر العليم", rating: "9.4", tags: ["Survival", "Smart MC"], descAr: "قارئ وحيد يعرف كيف ينتهي العالم عندما تتحول الرواية لحقيقة.", descEn: "One reader knows the plot when a novel becomes reality." },
    { id: "sl_mh", type: "manhwa", title: "Solo Leveling (Manhwa)", ar: "مانهوا سولو ليفيلينغ", rating: "9.2", tags: ["Action", "System"], descAr: "العمل اللي عرّف الملايين على عالم المانهوا برسوم خارقة.", descEn: "The legendary manhwa that defined a generation." },
    { id: "tbate", type: "manhwa", title: "The Beginning After The End", ar: "البداية بعد النهاية", rating: "8.9", tags: ["Isekai", "Magic"], descAr: "ملك يعود للحياة في عالم سحر لبداية جديدة.", descEn: "A fallen king reborn into a world of magic." },
    { id: "lookism", type: "manhwa", title: "Lookism", ar: "لوكيزم", rating: "8.6", tags: ["Drama", "Fights"], descAr: "تطوّر مثير بين الحياة اليومية وأقوى نزالات الشوارع.", descEn: "Gripping blend of drama & high-stakes street fights." },
    { id: "nano", type: "manhwa", title: "Nano Machine", ar: "آلة النانو", rating: "8.7", tags: ["Murim", "OP MC"], descAr: "فنون قتالية مدموجة بتقنية مستقبلية رهيبة.", descEn: "Murim martial arts fused with futuristic tech." },
    { id: "berserk", type: "manhwa", title: "Berserk (Manga)", ar: "مانغا بيرسيرك", rating: "9.5", tags: ["Dark Fantasy", "Masterpiece"], descAr: "تحفة فنية في الفانتازيا المظلمة والرسم الأسطوري.", descEn: "Timeless dark fantasy manga with unmatched art." },
    // MOVIES / SERIES (WATCH PARTY)
    { id: "interstellar", type: "movie", title: "Interstellar", ar: "إنترستيلر", rating: "8.7", tags: ["Sci-Fi", "Space"], descAr: "فيلم فضاء وموسيقى خالدة مثالي للـ Watch Party.", descEn: "Unforgettable space epic for Watch Party nights." },
    { id: "yourname", type: "movie", title: "Your Name", ar: "اسمك (Kimi no Na wa)", rating: "8.9", tags: ["Anime Movie", "Drama"], descAr: "واحد من أجمل أفلام الأنمي مشاهدةً مع الأصحاب.", descEn: "Stunning emotional anime movie experience." },
    { id: "inception", type: "movie", title: "Inception", ar: "إنسبشن", rating: "8.8", tags: ["Thriller", "Mind-Bending"], descAr: "أحلام داخل أحلام ونقاش طويل بعد الفيلم!", descEn: "Dreams inside dreams — great post-watch debate!" },
    { id: "arcane", type: "movie", title: "Arcane", ar: "أركين", rating: "9.0", tags: ["Series", "Gaming"], descAr: "أفضل مسلسل مستوحى من الألعاب برسوم مبهرة.", descEn: "Best video game animated series ever made." },
    { id: "suzume", type: "movie", title: "Suzume", ar: "سوزومي", rating: "8.3", tags: ["Anime Movie", "Adventure"], descAr: "مغامرة بصرية مريحة مناسبة لسهرة نهاية الأسبوع.", descEn: "Vibrant visual adventure for weekend movie nights." },
    { id: "spiderverse", type: "movie", title: "Spider-Verse", ar: "سبايدر فيرس", rating: "8.9", tags: ["Animation", "Action"], descAr: "أسلوب فني مبتكر وطاقة عالية طوال الفيلم.", descEn: "Groundbreaking animation & non-stop energy." },

    // MORE ANIME (+10)
    { id: "one_piece", type: "anime", title: "One Piece", ar: "ون بيس", rating: "9.0", tags: ["Adventure", "Shonen"], descAr: "أعظم رحلة مغامرة وصداقة في تاريخ الأنمي.", descEn: "The greatest epic adventure in anime history." },
    { id: "naruto", type: "anime", title: "Naruto Shippuden", ar: "ناروتو شيبودن", rating: "8.7", tags: ["Shonen", "Nostalgia"], descAr: "معارك نينجا خالدة وقصص لا تُنسى.", descEn: "Iconic shinobi battles & unforgettable arcs." },
    { id: "bleach_tybw", type: "anime", title: "Bleach: TYBW", ar: "بليتش حرب الألف سنة", rating: "9.1", tags: ["Action", "Swordplay"], descAr: "عودة أسطورية بإخراج بصري وموسيقي خارق.", descEn: "Legendary comeback with jaw-dropping visuals." },
    { id: "vinland", type: "anime", title: "Vinland Saga", ar: "فينلاند ساغا", rating: "8.9", tags: ["Seinen", "Historical"], descAr: "تحفة فلسفية عن الفايكنج والانتقام والسلام.", descEn: "Deep historical Viking masterpiece." },
    { id: "death_note", type: "anime", title: "Death Note", ar: "مذكرة الموت", rating: "9.0", tags: ["Mystery", "Mind Games"], descAr: "صراع عبقري بين لايت وإل يخليك مشدود كل حلقة.", descEn: "Timeless psychological battle of geniuses." },
    { id: "fmab", type: "anime", title: "Fullmetal Alchemist: B", ar: "الخيميائي المعدني الكامل", rating: "9.1", tags: ["Adventure", "Masterpiece"], descAr: "قصة متكاملة من أول حلقة لآخر حلقة.", descEn: "Perfected storytelling from start to finale." },
    { id: "blue_lock", type: "anime", title: "Blue Lock", ar: "بلو لوك", rating: "8.4", tags: ["Sports", "Hype"], descAr: "كرة قدم بحماس غير طبيعي وتنافس ناري.", descEn: "High-octane egoist football anime." },
    { id: "dandadan", type: "anime", title: "Dan Da Dan", ar: "دان دا دان", rating: "8.6", tags: ["Comedy", "Action"], descAr: "جنون كوميدي وقتالات سريعة مذهلة.", descEn: "Wild supernatural comedy & slick action." },
    { id: "steins_gate", type: "anime", title: "Steins;Gate", ar: "شتاينز غيت", rating: "9.1", tags: ["Sci-Fi", "Time Travel"], descAr: "أفضل أنمي سفر عبر الزمن على الإطلاق.", descEn: "The pinnacle of time-travel anime." },
    { id: "code_geass", type: "anime", title: "Code Geass", ar: "كود غياس", rating: "8.9", tags: ["Mecha", "Strategy"], descAr: "ذكاء استراتيجي وأفضل نهاية في عالم الأنمي.", descEn: "Brilliant strategy & legendary ending." },

    // MORE MANHWA & MANGA (+10)
    { id: "vagabond", type: "manhwa", title: "Vagabond (Manga)", ar: "مانغا فاغابوند", rating: "9.4", tags: ["Samurai", "Art"], descAr: "قمة الرسم الفلسفي وقصة الساموراي موساشي.", descEn: "Peak samurai art & philosophy." },
    { id: "kingdom", type: "manhwa", title: "Kingdom (Manga)", ar: "مانغا كينغدوم", rating: "9.1", tags: ["War", "Strategy"], descAr: "حروب وخطط عسكرية ضخمة ترفع الأدرينالين.", descEn: "Epic large-scale warfare & tactics." },
    { id: "eleceed", type: "manhwa", title: "Eleceed", ar: "إليسيد", rating: "8.9", tags: ["Action", "Comedy"], descAr: "أكشن سريع وضحك رهيب مع قطة مش عادية!", descEn: "Wholesome comedy + explosive speed fights." },
    { id: "tb_mount", type: "manhwa", title: "Return of Mount Hua", ar: "عودة جبل هوا", rating: "9.0", tags: ["Murim", "Comedy"], descAr: "واحدة من أمتع مانهوا الموريم برسوم وكوميديا توب.", descEn: "Hilarious, hype Murim comeback story." },
    { id: "sss_revival", type: "manhwa", title: "SSS-Class Revival Hunter", ar: "صياد الإحياء", rating: "8.9", tags: ["Tower", "Emotional"], descAr: "كتابة ذكية وعاطفية تتفوق على مانهوا الأبراج.", descEn: "Surprising emotional depth inside a tower world." },
    { id: "greatest_estate", type: "manhwa", title: "The Greatest Estate Developer", ar: "أعظم مطوّر عقاري", rating: "9.3", tags: ["Comedy", "Isekai"], descAr: "أضحك مانهوا ممكن تقراها في حياتك حرفياً!", descEn: "Pure comedy gold with genius scheming." },
    { id: "tower_of_god", type: "manhwa", title: "Tower of God", ar: "برج الإله", rating: "8.5", tags: ["Fantasy", "Mystery"], descAr: "عالم ضخم وأسرار البرج مع باام ورفاقه.", descEn: "Vast iconic webtoon mystery & world-building." },
    { id: "chainsaw_m", type: "manhwa", title: "Chainsaw Man (Manga)", ar: "مانغا رجل المنشار", rating: "8.7", tags: ["Action", "Dark"], descAr: "أسلوب سينمائي سريع ومفاجآت غير متوقعة.", descEn: "Chaotic cinematic dark action manga." },
    { id: "jjk_m", type: "manhwa", title: "20th Century Boys", ar: "فتيان القرن العشرين", rating: "9.0", tags: ["Mystery", "Thriller"], descAr: "لغز عبقري ومؤامرة تحبس الأنفاس.", descEn: "Masterclass mystery thriller manga." },
    { id: "wind_breaker_mh", type: "manhwa", title: "Wind Breaker (Webtoon)", ar: "ويند بريكر", rating: "8.8", tags: ["Sports", "Drama"], descAr: "سباقات دراجات بستيل شوارع خارق وأزياء توب.", descEn: "Stylish street cycling drama & friendships." },

    // MORE MOVIES & SERIES (+4)
    { id: "dark_knight", type: "movie", title: "The Dark Knight", ar: "فارس الظلام", rating: "9.0", tags: ["Action", "Crime"], descAr: "أفضل فيلم بطل خارق وأداء الجوكر الأسطوري.", descEn: "Legendary crime-action thriller." },
    { id: "dune2", type: "movie", title: "Dune: Part Two", ar: "ديون: الجزء الثاني", rating: "8.6", tags: ["Sci-Fi", "Epic"], descAr: "ملحمة بصرية وصوتية ضخمة للـ Watch Party.", descEn: "Massive audio-visual sci-fi epic." },
    { id: "breaking_bad", type: "movie", title: "Breaking Bad", ar: "بريكنغ باد", rating: "9.5", tags: ["Series", "Drama"], descAr: "المسلسل الأعلى تقييماً في التاريخ.", descEn: "Widely hailed as the greatest TV series." },
    { id: "silent_voice", type: "movie", title: "A Silent Voice", ar: "صوت صامت", rating: "8.9", tags: ["Anime Movie", "Drama"], descAr: "فيلم أنمي مؤثر جداً عن الصداقة والتصالح.", descEn: "Deeply moving drama anime film." },

    // EVEN MORE ICONS (+12 = 54 TOTAL)
    { id: "monster", type: "anime", title: "Monster", ar: "مونستر", rating: "8.9", tags: ["Psychological", "Thriller"], descAr: "أعظم قصة إثارة نفسية ومطاردة في عالم الأنمي.", descEn: "Masterpiece psychological crime thriller." },
    { id: "haikyuu", type: "anime", title: "Haikyuu!!", ar: "هايكيو", rating: "8.8", tags: ["Sports", "Hype"], descAr: "كرة طائرة بطاقة إيجابية وحماس لا يوصف.", descEn: "Pure electric sports hype & teamwork." },
    { id: "mob_psycho", type: "anime", title: "Mob Psycho 100", ar: "موب سايكو 100", rating: "8.9", tags: ["Action", "Comedy"], descAr: "أنميشن مجنون وقصة نمو شخصية مؤثرة جداً.", descEn: "Insane animation & heartwarming story." },
    { id: "cowboy_bebop", type: "anime", title: "Cowboy Bebop", ar: "كاوبوي بيبوب", rating: "8.8", tags: ["Classic", "Sci-Fi"], descAr: "كلاسيكية خالدة بأفضل موسيقى جاز في الأنمي.", descEn: "Timeless stylish sci-fi classic." },
    { id: "edgerunners", type: "anime", title: "Cyberpunk: Edgerunners", ar: "إيدجرانرز", rating: "8.6", tags: ["Sci-Fi", "Action"], descAr: "قصير ومكثّف 10 حلقات ومناسب لسهرة واحدة!", descEn: "Explosive 10-episode sci-fi gut punch." },
    { id: "oshi_no_ko", type: "anime", title: "Oshi no Ko", ar: "أوشي نو كو", rating: "8.5", tags: ["Drama", "Mystery"], descAr: "حلقة أولى سينمائية وغموض داخل عالم الشهرة.", descEn: "Stunning premiere & dark showbiz mystery." },
    { id: "murim_login", type: "manhwa", title: "Murim Login", ar: "موريم لوغ إن", rating: "8.8", tags: ["Murim", "Comedy"], descAr: "بين عالم الصيادين وعالم الفنون القتالية مع ضحك رهيب.", descEn: "Hunter world meets Murim with top comedy." },
    { id: "doom_breaker", type: "manhwa", title: "Doom Breaker", ar: "كاسر الهلاك", rating: "8.9", tags: ["Action", "Regression"], descAr: "رسم خرافي وقتالات ملحمية بدون تمطيط.", descEn: "Gorgeous art & hype non-stop battles." },
    { id: "sl_ragnarok", type: "manhwa", title: "Solo Leveling: Ragnarok", ar: "سولو ليفيلينغ راغناروك", rating: "8.8", tags: ["Action", "Sequel"], descAr: "الجزء الجديد المكمل لملحمة سولو ليفيلينغ.", descEn: "Direct sequel expanding the Solo Leveling world." },
    { id: "peerless_dad", type: "manhwa", title: "Peerless Dad", ar: "أب لا مثيل له", rating: "8.6", tags: ["Murim", "Wholesome"], descAr: "أب مقاتل يربي أولاده وسط عالم القتال.", descEn: "Heartwarming Murim dad story with great action." },
    { id: "oppenheimer", type: "movie", title: "Oppenheimer", ar: "أوبنهايمر", rating: "8.4", tags: ["Biography", "Drama"], descAr: "إخراج نولان وأداء أسطوري لسهرة عميقة.", descEn: "Nolan's gripping historical masterpiece." },
    { id: "shutter_island", type: "movie", title: "Shutter Island", ar: "جزيرة شاتر", rating: "8.2", tags: ["Mystery", "Twist"], descAr: "من أقوى النهايات الصادمة في تاريخ السينما.", descEn: "Unforgettable mind-bending mystery twist." },
  ];

  const I18N = {
    ar: {
      pageTitle: "الأنمي والمانهوا والمشاهدة — ECLIPSE EC 🌑",
      brandSub: "الأنمي والمانهوا والمشاهدة",
      navHome: "🏠 الرئيسية",
      navDownloads: "⬇️ التحميلات",
      navMedia: "🎬 الميديا",
      navSetups: "🖥️ التجميعات",
      navLive: "🔴 اللايفات",
      navJoinBtn: "دخول الديسكورد",
      ctaJoin: "انضم للسيرفر الآن",
      heroTag: "🎬 قسم الأنمي • المانهوا • الصور • Watch Party",
      heroTitle: "ركن الأوتاكو والمشاهدة",
      heroSubtitle: "استكشف أفضل ترشيحات الأنمي والمانهوا والأفلام، احفظ قائمتك الشخصية في المتصفح، وادخل مباشرة لغرف المشاهدة في ديسكورد!",
      statWorks: "عمل مرشّح",
      statSaved: "في مفضلتك",
      statSpoilerFree: "🔒 بدون حرق",
      mrPhotos: "صور وخلفيات + تفاعلات تلقائية",
      mrAnime: "نقاشات وترشيحات الأنمي",
      mrManhwa: "أحدث الفصول والمانهوا",
      mrWatch: "غرفة المشاهدة الجماعية (96kbps)",
      wpBadge: "🍿 سهرة المشاهدة الجماعية",
      wpTitle: "رتّب تصويت فيلم أو أنمي للسهرة الجاية!",
      wpDesc: "انسخ أمر /poll جاهزاً واستعمله داخل #🎬・watch-chat باش يختاروا الأعضاء واش يتفرجوا الليلة.",
      copyPollBtn: "📋 نسخ تصويت السهرة",
      randomWatchBtn: "🎲 اختارلي عمل!",
      filterAll: "الكل",
      filterAnime: "🌸 أنمي",
      filterManhwa: "📖 مانهوا / مانغا",
      filterMovie: "🍿 أفلام ومسلسلات",
      filterSaved: "⭐ مفضلتي",
      searchPh: "ابحث عن أنمي أو مانهوا أو فيلم...",
      addCustomTitle: "➕ أضف أنمي / مانهوا / فيلم إلى قائمتك الشخصية",
      addBtn: "➕ إضافة",
      goHomeTitle: "العودة للرئيسية", goHomeSub: "خريطة السيرفر، الرتب، وأدوات السكواد",
      goDlTitle: "صفحة تحميل الألعاب", goDlSub: "روابط رسمية ومباشرة لكل الـ 174 لعبة وأداة",
      goLiveTitle: "صفحة اللايفات", goLiveSub: "مشغّل Kick وحسابات steex.b1",
      navWebTools: "🌐 المواقع",
      dockHome: "الرئيسية", dockDl: "الألعاب", dockMedia: "الميديا", dockSetups: "التجميعات", dockTools: "المواقع", dockLive: "اللايفات",
      footerCopy: "— ركن الأنمي والمانهوا والمشاهدة",
      saveLabel: "☆ حفظ", savedLabel: "★ محفوظ",
      doneLabel: "تمت المشاهدة", todoLabel: "لم يُشاهد",
      delCustom: "حذف",
      emptyMsg: "🔍 لا توجد نتائج مطابقة لبحثك أو الفلتر.",
      copiedPoll: "✅ تم نسخ أمر /poll! الصقه داخل #🎬・watch-chat",
      addedToast: "✅ تمت الإضافة إلى مفضلتك الشخصية!",
      typeLabels: { anime: "🌸 أنمي", manhwa: "📖 مانهوا/مانغا", movie: "🍿 فيلم/مسلسل" },
      randPick: "اختيار السهرة العشوائي:",
      randSpin: "🔄 غيره!",
      moodLbl: "🎭 اختار حسب مزاجك:",
      sortDef: "الترتيب الافتراضي",
      sortRate: "⭐ الأعلى تقييماً",
      sortAz: "أبجدي A–Z",
    },
    en: {
      pageTitle: "Anime, Manhwa & Watch Party — ECLIPSE EC 🌑",
      brandSub: "Anime, Manhwa & Watch Hub",
      navHome: "🏠 Home",
      navDownloads: "⬇️ Downloads",
      navMedia: "🎬 Media",
      navSetups: "🖥️ Setups",
      navLive: "🔴 Live",
      navJoinBtn: "Join Discord",
      ctaJoin: "Join Discord Server",
      heroTag: "🎬 Anime • Manhwa • Photos • Watch Party",
      heroTitle: "Otaku & Watch Party Hub",
      heroSubtitle: "Browse curated Anime, Manhwa & Movie picks, save your personal Watchlist locally, and jump straight into Discord watch rooms!",
      statWorks: "Curated Picks",
      statSaved: "In Watchlist",
      statSpoilerFree: "🔒 Spoiler-Free",
      mrPhotos: "Wallpapers + auto ❤️/🔥 reactions",
      mrAnime: "Anime talks & recommendations",
      mrManhwa: "Latest chapters & manhwa",
      mrWatch: "Watch Party VC (96kbps)",
      wpBadge: "🍿 Movie & Anime Night",
      wpTitle: "Start a Poll for Tonight's Watch Party!",
      wpDesc: "Copy a ready /poll command and paste it in #🎬・watch-chat so everyone can vote.",
      copyPollBtn: "📋 Copy Watch Poll",
      randomWatchBtn: "🎲 Pick for Me!",
      filterAll: "All",
      filterAnime: "🌸 Anime",
      filterManhwa: "📖 Manhwa / Manga",
      filterMovie: "🍿 Movies & Series",
      filterSaved: "⭐ My List",
      searchPh: "Search anime, manhwa or movie...",
      addCustomTitle: "➕ Add Your Own Pick to Personal Watchlist",
      addBtn: "➕ Add",
      goHomeTitle: "Back to Home", goHomeSub: "Server map, ranks & squad tools",
      goDlTitle: "Game Downloads", goDlSub: "Official & direct links for 174 games & tools",
      goLiveTitle: "Live & Socials", goLiveSub: "Kick player & steex.b1 links",
      navWebTools: "🌐 Websites",
      dockHome: "Home", dockDl: "Games", dockMedia: "Media", dockSetups: "Setups", dockTools: "Websites", dockLive: "Live",
      footerCopy: "— Anime, Manhwa & Watch Party Hub",
      saveLabel: "☆ Save", savedLabel: "★ Saved",
      doneLabel: "Watched", todoLabel: "Unwatched",
      delCustom: "Remove",
      emptyMsg: "🔍 No matching picks found.",
      copiedPoll: "✅ Copied /poll command! Paste it in #🎬・watch-chat",
      addedToast: "✅ Added to your personal watchlist!",
      typeLabels: { anime: "🌸 Anime", manhwa: "📖 Manhwa/Manga", movie: "🍿 Movie/Series" },
      randPick: "Tonight's Random Pick:",
      randSpin: "🔄 Spin Again",
      moodLbl: "🎭 Filter by Mood:",
      sortDef: "Default Order",
      sortRate: "⭐ Top Rated",
      sortAz: "Alphabetical A–Z",
    },
  };

  let curMood = null;

  let lang = (() => { try { return localStorage.getItem("eclipse_lang") === "en" ? "en" : "ar"; } catch (_) { return "ar"; } })();
  let curCat = "all";

  function loadJson(k, fb) { try { return JSON.parse(localStorage.getItem(k) || "null") ?? fb; } catch (_) { return fb; } }
  function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }

  let savedIds = new Set(loadJson("eclipse_watchlist", []));
  let watchedIds = new Set(loadJson("eclipse_watched", []));
  let customItems = loadJson("eclipse_custom_media", []);
  let epProgress = loadJson("eclipse_ep_progress", {});

  function toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function allItems() {
    return [...customItems, ...DEFAULT_ITEMS];
  }

  function updateCounters() {
    const tot = document.getElementById("mediaTotalCount");
    const wl = document.getElementById("watchlistCount");
    if (tot) tot.textContent = String(allItems().length);
    if (wl) wl.textContent = String(savedIds.size);
  }

  function render() {
    const grid = document.getElementById("mediaGrid");
    const q = (document.getElementById("mediaSearch")?.value || "").trim().toLowerCase();
    const d = I18N[lang];
    updateCounters();

    const list = allItems().filter(item => {
      const catOk = curCat === "all" || (curCat === "saved" ? savedIds.has(item.id) : item.type === curCat);
      const moodOk = !curMood || (
        curMood === "action" ? (item.tags || []).some(t => /Action|Shonen|Hype|OP MC|War/i.test(t))
        : curMood === "mystery" ? (item.tags || []).some(t => /Mystery|Thriller|Psychological|Mind|Strategy|Time/i.test(t))
        : curMood === "chill" ? (item.tags || []).some(t => /Chill|Drama|Adventure|Wholesome|Classic/i.test(t))
        : curMood === "comedy" ? (item.tags || []).some(t => /Comedy/i.test(t))
        : (item.tags || []).some(t => /Murim|Samurai|Swordplay|Fights/i.test(t))
      );
      const textOk = !q || item.title.toLowerCase().includes(q) || (item.ar || "").toLowerCase().includes(q) || (item.tags || []).some(t => t.toLowerCase().includes(q));
      return catOk && moodOk && textOk;
    });

    const sortMode = document.getElementById("mediaSort")?.value || "default";
    if (sortMode === "rating") list.sort((a, b) => (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0));
    else if (sortMode === "az") list.sort((a, b) => a.title.localeCompare(b.title));

    grid.innerHTML = "";
    if (!list.length) {
      const e = document.createElement("div");
      e.className = "games-empty";
      e.textContent = d.emptyMsg;
      grid.appendChild(e);
      return;
    }

    list.forEach(item => {
      const isSaved = savedIds.has(item.id);
      const isWatched = watchedIds.has(item.id);
      const card = document.createElement("article");
      card.className = `media-pick-card type-${item.type}${isWatched ? " is-watched" : ""}`;
      const tagsHtml = (item.tags || []).map(t => `<span class="mp-tag">${t}</span>`).join("");
      const desc = lang === "ar" ? (item.descAr || item.note || "") : (item.descEn || item.note || "");

      card.innerHTML = `
        <div class="mp-poster-wrap">
          <img src="assets/media/${item.id}.webp" alt="${item.title}" class="mp-poster-img" loading="lazy" decoding="async" data-lightbox-src="assets/media/${item.id}.webp" data-lightbox-title="${item.title}" data-lightbox-group="media-posters" onerror="this.parentElement.style.display='none'" />
          <span class="img-zoom-hint" aria-hidden="true">🔍</span>
        </div>
        <div class="mp-top">
          <span class="mp-type">${d.typeLabels[item.type] || item.type}</span>
          ${item.rating ? `<span class="mp-rating">⭐ ${item.rating}</span>` : ""}
        </div>
        <h3>${item.title}</h3>
        ${lang === "ar" && item.ar ? `<div class="mp-ar">${item.ar}</div>` : ""}
        <p class="mp-desc">${desc}</p>
        ${tagsHtml ? `<div class="mp-tags">${tagsHtml}</div>` : ""}
        <div class="mp-actions">
          <button type="button" class="mp-btn ${isSaved ? "active" : ""}" data-act="save">${isSaved ? d.savedLabel : d.saveLabel}</button>
          <button type="button" class="mp-btn ${isWatched ? "done" : ""}" data-act="watch">${isWatched ? "✓ " + d.doneLabel : d.todoLabel}</button>
          ${item.type !== "movie" ? `<span class="ep-tracker" title="${lang === "ar" ? "عدّاد الحلقة / الفصل" : "Episode / Chapter"}"><button type="button" class="ep-btn" data-act="ep-dec">−</button><strong class="ep-val">${item.type === "manhwa" ? "CH" : "EP"} ${epProgress[item.id] || 0}</strong><button type="button" class="ep-btn" data-act="ep-inc">+</button></span>` : ""}
          ${item.custom ? `<button type="button" class="mp-btn del" data-act="del">${d.delCustom}</button>` : ""}
        </div>
      `;

      const epDec = card.querySelector('[data-act="ep-dec"]');
      const epInc = card.querySelector('[data-act="ep-inc"]');
      if (epDec) epDec.addEventListener("click", () => {
        epProgress[item.id] = Math.max(0, (epProgress[item.id] || 0) - 1);
        saveJson("eclipse_ep_progress", epProgress);
        render();
      });
      if (epInc) epInc.addEventListener("click", () => {
        epProgress[item.id] = (epProgress[item.id] || 0) + 1;
        saveJson("eclipse_ep_progress", epProgress);
        render();
      });

      card.querySelector('[data-act="save"]').addEventListener("click", () => {
        if (savedIds.has(item.id)) savedIds.delete(item.id);
        else savedIds.add(item.id);
        saveJson("eclipse_watchlist", [...savedIds]);
        render();
      });
      card.querySelector('[data-act="watch"]').addEventListener("click", () => {
        if (watchedIds.has(item.id)) watchedIds.delete(item.id);
        else watchedIds.add(item.id);
        saveJson("eclipse_watched", [...watchedIds]);
        render();
      });
      const delBtn = card.querySelector('[data-act="del"]');
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          customItems = customItems.filter(x => x.id !== item.id);
          savedIds.delete(item.id);
          watchedIds.delete(item.id);
          saveJson("eclipse_custom_media", customItems);
          saveJson("eclipse_watchlist", [...savedIds]);
          saveJson("eclipse_watched", [...watchedIds]);
          render();
        });
      }
      grid.appendChild(card);
    });
  }

  let wpCat = "all";
  const WALLPAPERS = [
    // ---- 17 REAL-WORLD PHOTOGRAPHS (Wikimedia Commons & NASA Verified Photography) ----
    { cat: "real", src: "assets/real/porsche_gt3.webp", titleAr: "📸 بورش 911 GT3 RS الحقيقية", titleEn: "📸 Real Porsche 911 GT3 RS" },
    { cat: "real", src: "assets/real/nissan_gtr.webp", titleAr: "📸 نيسان GT-R R35 السوداء الأسطورية", titleEn: "📸 Real Nissan GT-R R35 Coupe" },
    { cat: "real", src: "assets/real/bugatti_chiron.webp", titleAr: "📸 بوغاتي شيرون الخارقة الحقيقية", titleEn: "📸 Real Bugatti Chiron Hypercar" },
    { cat: "real", src: "assets/real/lambo_aventador.webp", titleAr: "📸 لامبورغيني أفينتادور S الحقيقية", titleEn: "📸 Real Lamborghini Aventador S" },
    { cat: "real", src: "assets/real/ferrari_488.webp", titleAr: "📸 فيراري 488 سبايدر الإيطالية", titleEn: "📸 Real Ferrari 488 Supercar" },
    { cat: "real", src: "assets/real/mclaren_720s.webp", titleAr: "📸 ماكلارين 720S البرتقالية", titleEn: "📸 Real McLaren 720S Track" },
    { cat: "real", src: "assets/real/bmw_m4.webp", titleAr: "📸 بي إم دبليو M4 Competition", titleEn: "📸 Real BMW M4 Competition" },
    { cat: "real", src: "assets/real/audi_r8.webp", titleAr: "📸 أودي R8 V10 الزرقاء", titleEn: "📸 Real Audi R8 V10 Coupe" },
    { cat: "real", src: "assets/real/f1_track.webp", titleAr: "📸 انطلاقة سباق فورمولا 1 حقيقي", titleEn: "📸 Real Formula 1 Grand Prix Start" },
    { cat: "real", src: "assets/real/shibuya_night.webp", titleAr: "📸 أضواء طوكيو شيبويا ليلاً (حقيقي)", titleEn: "📸 Real Tokyo Shibuya Night Neon" },
    { cat: "real", src: "assets/real/esports_arena.webp", titleAr: "📸 مسرح بطولة الإيسبورتس المباشر", titleEn: "📸 Real Pro Esports Arena Stage" },
    { cat: "real", src: "assets/real/aurora_alaska.webp", titleAr: "📸 الشفق القطبي الحقيقي في ألاسكا", titleEn: "📸 Real Aurora Borealis Over Alaska" },
    { cat: "real", src: "assets/real/eso_milkyway.webp", titleAr: "📸 مجرة درب التبانة من مرصد ESO", titleEn: "📸 Real Milky Way ESO Observatory" },
    { cat: "real", src: "assets/real/nasa_earth_night.webp", titleAr: "📸 الأرض ليلاً من محطة الفضاء ISS", titleEn: "📸 Real Earth Night Lights (NASA ISS)" },
    { cat: "real", src: "assets/real/jwst_carina.webp", titleAr: "📸 سديم كارينا من تلسكوب جيمس ويب", titleEn: "📸 Real JWST Carina Nebula (NASA)" },
    { cat: "real", src: "assets/real/matterhorn.webp", titleAr: "📸 قمة ماترهورن الجبلية في سويسرا", titleEn: "📸 Real Matterhorn Alpine Summit" },
    { cat: "real", src: "assets/real/mount_fuji.webp", titleAr: "📸 جبل فوجي الياباني الحقيقي", titleEn: "📸 Real Mount Fuji Skyline" },

    // ---- 17 GAMING, ECLIPSE COSMOS & ARTWORKS ----
    { cat: "art", src: "assets/hero-bg.webp", titleAr: "خسوف الفضاء ومجرة درب التبانة — الخلفية الرسمية", titleEn: "Cosmic Total Eclipse & Milky Way Ridge (HD)" },
    { cat: "art", src: "assets/gallery/wp_nasa_eclipse.webp", titleAr: "الكسوف الشمسي البنفسجي الحقيقي (NASA)", titleEn: "Violet Solar Eclipse Corona (NASA HD)" },
    { cat: "art", src: "assets/gallery/wp_supercar_nfs.webp", titleAr: "بي إم دبليو الأسطورية تحت المطر الليلي (NFS)", titleEn: "Midnight Rain BMW M3 GTR Supercar" },
    { cat: "art", src: "assets/gallery/wp_carx_drift.webp", titleAr: "ثنائي الدرفت والتفحيط الاحترافي (CarX)", titleEn: "Twin Tandem Pro Drifting Showcase" },
    { cat: "art", src: "assets/gallery/wp_crew_motor.webp", titleAr: "مرسيدس AMG السريعة في طرقات الصحراء والشاطئ", titleEn: "Mercedes-AMG ONE Horizon Expedition" },
    { cat: "art", src: "assets/gallery/wp_forza_track.webp", titleAr: "سيارة السباق الليلية تحت الأمطار (Forza Motorsport)", titleEn: "Wet Night Track Prototype Endurance" },
    { cat: "art", src: "assets/gallery/wp_chained_co.webp", titleAr: "ملحمة السلسلة والتعاون (Chained Together)", titleEn: "Chained Together — Hellish Climb" },
    { cat: "art", src: "assets/gallery/wp_peak_climb.webp", titleAr: "تسلق القمم الضبابية الجماعي (PEAK)", titleEn: "PEAK — Twilight Mountain Citadel" },
    { cat: "art", src: "assets/gallery/wp_elden_moon.webp", titleAr: "شجرة إردتري الذهبية وإطلالة الفارس (Elden Ring)", titleEn: "Elden Ring — Glowing Erdtree Vista" },
    { cat: "art", src: "assets/gallery/wp_cyberpunk_sky.webp", titleAr: "جولة نايت سيتي الليلية (Cyberpunk)", titleEn: "Cyberpunk Midnight Cruise" },
    { cat: "art", src: "assets/gallery/wp_wukong_art.webp", titleAr: "الأسطورة الصينية بلاك ميث ووكونغ (Wukong)", titleEn: "Black Myth: Wukong Key Artwork" },
    { cat: "art", src: "assets/gallery/wp_expedition_art.webp", titleAr: "رحلة البعثة الأسطورية (Expedition 33)", titleEn: "Expedition 33 Surreal Vista" },
    { cat: "art", src: "assets/gallery/wp_star_wars_nebula.webp", titleAr: "معركة الفضاء والنجوم المضيئة (Sci-Fi)", titleEn: "Cosmic Vanguard Sci-Fi Vista" },
    { cat: "art", src: "assets/banner-anime.webp", titleAr: "معبد الأنمي تحت قمر الساكورا الليلي", titleEn: "Sakura Moonlight Torii Shrine" },
    { cat: "art", src: "assets/banner-setups.webp", titleAr: "غرفة الستريمر والـ PC الإحترافية", titleEn: "Flagship Esports Battlestation" },
    { cat: "art", src: "assets/owner-emblem.webp", titleAr: "شعار الأونر • steex.b1", titleEn: "steex.b1 Cyberpunk Eclipse Emblem" },
    { cat: "art", src: "assets/eclipse-crest.webp", titleAr: "وسام بطولة ECLIPSE EC الذهبي", titleEn: "ECLIPSE EC Championship Crest" },
  ];

  function renderWallpapers() {
    const grid = document.getElementById("wallpapersGrid");
    if (!grid) return;
    const list = WALLPAPERS.filter(w => wpCat === "all" || w.cat === wpCat);
    grid.innerHTML = list.map(w => {
      const title = lang === "ar" ? w.titleAr : w.titleEn;
      const fname = w.src.split("/").pop() || "eclipse.webp";
      const badge = w.cat === "real" ? (lang === "ar" ? "📸 واقع" : "📸 Real") : "🎮 HD";
      return `<article class="wp-card${w.cat === "real" ? " is-real-photo" : ""}">
        <div class="wp-img-wrap" data-lightbox-src="${w.src}" data-lightbox-title="${title}" data-lightbox-group="eclipse-wallpapers">
          <img src="${w.src}" alt="${title}" loading="lazy" decoding="async" />
          <span class="wp-zoom-pill">${badge} • 🔍</span>
        </div>
        <div class="wp-meta">
          <strong>${title}</strong>
          <a href="${w.src}" download="${fname}" class="wp-dl-btn">⬇️ HD</a>
        </div>
      </article>`;
    }).join("");
  }

  function applyLang() {
    const d = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = d.pageTitle;
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "AR";
    document.getElementById("mediaSearch").placeholder = d.searchPh;
    document.querySelectorAll("[data-md-i18n]").forEach(el => {
      const k = el.getAttribute("data-md-i18n");
      if (d[k]) el.textContent = d[k];
    });
    renderWallpapers();
    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const p = cfg.personalSocials || {};
    ["topKickIcon", "drawerKick"].forEach(id => { const el = document.getElementById(id); if (el && p.kick?.url) el.href = p.kick.url; });
    ["topTiktokIcon", "drawerTiktok"].forEach(id => { const el = document.getElementById(id); if (el && p.tiktok?.url) el.href = p.tiktok.url; });
    ["topInstagramIcon", "drawerInstagram"].forEach(id => { const el = document.getElementById(id); if (el && p.instagram?.url) el.href = p.instagram.url; });

    applyLang();

    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("eclipse_lang", lang); } catch (_) {}
      applyLang();
    });

    document.querySelectorAll("[data-md-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-md-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        curCat = btn.getAttribute("data-md-cat");
        render();
      });
    });

    document.querySelectorAll("[data-wp-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-wp-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        wpCat = btn.getAttribute("data-wp-cat") || "all";
        renderWallpapers();
      });
    });

    document.getElementById("mediaSearch").addEventListener("input", render);
    document.getElementById("mediaSort")?.addEventListener("change", render);

    document.getElementById("shareTopMediaBtn")?.addEventListener("click", async () => {
      const picks = allItems().filter(i => savedIds.has(i.id));
      const chosen = (picks.length ? picks : allItems().slice(0, 5)).slice(0, 8);
      const lines = chosen.map(i => `• **${i.title}**${i.rating ? ` (⭐ ${i.rating})` : ""}`).join("\n");
      const msg = lang === "ar"
        ? `🎬 **ترشيحاتي في الأنمي والمانهوا على ECLIPSE EC:**\n${lines}\n🍿 تعالو تناقشونا في #🌸・anime-chat!`
        : `🎬 **My Anime & Manhwa Picks on ECLIPSE EC:**\n${lines}\n🍿 Let's chat in #🌸・anime-chat!`;
      try { await navigator.clipboard.writeText(msg); } catch (_) {}
      toast(lang === "ar" ? "✅ تم نسخ قائمتك للمشاركة في ديسكورد!" : "✅ Copied your picks for Discord!");
    });

    document.querySelectorAll("[data-mood]").forEach(btn => {
      btn.addEventListener("click", () => {
        const m = btn.getAttribute("data-mood");
        curMood = curMood === m ? null : m;
        document.querySelectorAll("[data-mood]").forEach(b => b.classList.toggle("active", b.getAttribute("data-mood") === curMood));
        render();
      });
    });

    document.getElementById("exportWlBtn")?.addEventListener("click", () => {
      const data = { saved: [...savedIds], watched: [...watchedIds], progress: epProgress, custom: customItems };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "eclipse-watchlist.json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast(lang === "ar" ? "📤 تم تصدير مفضلتك كملف JSON!" : "📤 Watchlist exported as JSON!");
    });

    document.getElementById("copyWatchPollBtn").addEventListener("click", async () => {
      const cmd = lang === "ar"
        ? '/poll question:"واش نتفرجو الليلة في Watch Party؟" option1:"فيلم Interstellar" option2:"أنمي Solo Leveling" option3:"فيلم Your Name" option4:"مسلسل Arcane"'
        : '/poll question:"Tonight\'s Watch Party pick?" option1:"Interstellar" option2:"Solo Leveling" option3:"Your Name" option4:"Arcane"';
      try { await navigator.clipboard.writeText(cmd); } catch (_) {}
      toast(I18N[lang].copiedPoll);
    });

    function spinRandom() {
      const pool = allItems().filter(i => curCat === "all" || curCat === "saved" || i.type === curCat);
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const box = document.getElementById("randomWatchResult");
      box.hidden = false;
      box.innerHTML = `
        <div class="rg-info">
          <span class="rg-emoji">${pick.type === "anime" ? "🌸" : pick.type === "manhwa" ? "📖" : "🍿"}</span>
          <div>
            <div class="rg-label">${I18N[lang].randPick}</div>
            <div class="rg-name">${pick.title}${lang === "ar" && pick.ar ? ` • ${pick.ar}` : ""}</div>
          </div>
        </div>
        <div class="rg-actions">
          <button type="button" class="btn-hero-secondary btn-sm-pill" id="randWatchAgain">${I18N[lang].randSpin}</button>
        </div>
      `;
      document.getElementById("randWatchAgain").addEventListener("click", spinRandom);
    }
    document.getElementById("pickRandomWatchBtn").addEventListener("click", spinRandom);

    document.getElementById("customMediaForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("cmTitle").value.trim();
      const type = document.getElementById("cmType").value;
      const note = document.getElementById("cmNote").value.trim();
      if (!title) return;
      const id = "custom_" + Date.now();
      customItems.unshift({ id, type, title, descAr: note, descEn: note, tags: ["Custom"], custom: true });
      savedIds.add(id);
      saveJson("eclipse_custom_media", customItems);
      saveJson("eclipse_watchlist", [...savedIds]);
      e.target.reset();
      toast(I18N[lang].addedToast);
      render();
    });

    const menuBtn = document.getElementById("menuToggleBtn");
    const drawer = document.getElementById("mobileDrawer");
    menuBtn.addEventListener("click", () => {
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
      if (backTop) backTop.classList.toggle("visible", st > 320);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  });
})();
