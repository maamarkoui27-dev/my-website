// ECLIPSE EC — Complete Unified Bilingual (AR ↔ EN) Engine for ALL sections & dynamic UI
(function () {
  // Exact phrase map: [Arabic, English]
  const PAIRS = [
    // Hero Live Panel & Pills
    ["مباشر الآن في السيرفر", "Live on Server Now"],
    ["كل الرومات ↓", "All Rooms ↓"],
    ["🟢 متصل", "🟢 Online"],
    ["🎧 في الفويس", "🎧 In Voice"],
    ["🚀 24 بوست", "🚀 24 Boosts"],
    ["🔊 شكون راه يهدر الآن؟", "🔊 Who's Talking Right Now?"],
    ["⏳ جاري قراءة الرومات الصوتية مباشرة...", "⏳ Loading live voice rooms..."],
    ["💬 ادخل وتعرّف على السكواد ↗", "💬 Join & Meet The Squad ↗"],
    ["في الفويس الآن", "in voice now"],

    // Live Discord Radar (#live-discord)
    ["🔴 LIVE DISCORD RADAR", "🔴 LIVE DISCORD RADAR"],
    ["واش صاري الآن في السيرفر؟", "What's Happening Right Now?"],
    ["تابع لحظة بلحظة شكون راه أونلاين، وشكون قاعد داخل كل روم فويس، وادخل معاهم بضغطة واحدة!", "Track who's online and inside every public voice channel in real time — jump in with one click!"],
    ["🟢 متصل الآن", "🟢 Online Now"],
    ["🎧 داخل الفويس", "🎧 In Voice"],
    ["🤖 بوتات السيرفر", "🤖 Server Bots"],
    ["⏳ إجمالي ساعات الفويس", "⏳ Total Voice Hours"],
    ["🔊 إجمالي رومات الفويس", "🔊 Total Voice Rooms"],
    ["🤖 بوتات السيرفر المتواجدة (في الفويس والسيرفر)", "🤖 Active Server Bots (Voice & Online)"],
    ["🔊 رومات فويس عامة", "🔊 Public VCs"],
    ["تحديث...", "Refresh..."],
    ["جاري قراءة حالة الفويس والوقت بالملي ثانية...", "Reading live voice state & millisecond timers..."],
    ["جاري قراءة حالة الفويس مباشرة من ديسكورد...", "Reading live voice state from Discord..."],
    ["🔊 باقي الرومات الصوتية العامة الجاهزة", "🔊 Other Ready Public Voice Rooms"],
    ["🟢 الأعضاء المتصلون واللي يلعبوا حالياً", "🟢 Online Members & Now Playing"],

    // Esports Lab (#esports-lab)
    ["مختبر اللاعبين والأدوات الاحترافية", "Pro Gamers Lab & Esports Tools"],
    ["عدّاد السهرة الأسبوعية، اختبار سرعة رد الفعل، مقسّم الفرق العشوائي، وحاسبة رتب السيرفر!", "Weekly event countdown, reflex speed tester, random team divider, and server XP calculator!"],
    ["📅 سهرة أسبوعية • كل جمعة 21:00 DZ", "📅 Weekly Hangout • Every Friday 21:00 DZ"],
    ["📅 الفعالية القادمة • الجمعة 21:00 DZ", "📅 Next Event • Friday 21:00 DZ"],
    ["⏳ العدّاد التنازلي لسهرة Watch Party & البطولة", "⏳ Countdown to Watch Party & Tournament"],
    ["📅 أضف تذكيراً لتقويمك (.ics)", "📅 Add Reminder to Calendar (.ics)"],
    ["⚡ تحدّي الأعضاء", "⚡ Member Challenge"],
    ["🎯 اختبار سرعة رد الفعل (Aim Reflex)", "🎯 Reaction Speed Test (Aim Reflex)"],
    ["اضغط هنا للبدء!", "Tap here to start!"],
    ["آخر محاولة", "Last Try"],
    ["أفضل رقم", "Best Score"],
    ["المستوى", "Rank"],
    ["📋 انسخ رقمك وتحدّى السيرفر", "📋 Copy Score & Challenge Discord"],
    ["🔀 مقسّم الفرق العشوائي (2v2 / 3v3 / 5v5)", "🔀 Random Team Splitter (2v2 / 3v3 / 5v5)"],
    ["🎲 قسّم الفريقين", "🎲 Split Teams"],
    ["📋 نسخ التشكيلة", "📋 Copy Lineup"],
    ["📊 حاسبة الرتب والـ XP — Lurkr (Lv 0 → 50)", "📊 Rank & XP Calculator — Lurkr (Lv 0 → 50)"],
    ["📊 حاسبة الرتب والـ XP (Lv 1 → 50)", "📊 Rank & XP Calculator (Lv 1 → 50)"],
    ["📊 حاسبة الرتب والـ XP (Lv 0 → 50)", "📊 Rank & XP Calculator (Lv 0 → 50)"],
    ["لفلك الحالي", "Current Lv"],
    ["الهدف", "Target Lv"],
    ["رسائل / يوم", "Msgs / Day"],
    ["التقدم نحو الهدف", "Progress to Target"],
    ["XP المطلوب", "XP Needed"],
    ["رسائل تقديرية", "Est. Messages"],
    ["المدة", "Est. Time"],

    // Arena Tools (#arena-tools)
    ["منظّم البطولات وحاسبة حساسية الماوس", "Tournament Bracket & Sensitivity Converter"],
    ["أدوات احترافية موجودة في أكبر مواقع الـ Esports — اصنع جدول بطولة تفاعلي أو حوّل حساسيتك بين الألعاب فوراً!", "Pro tools inspired by top esports sites — build an interactive bracket or convert your mouse sensitivity instantly!"],
    ["⚡ صانع جدول البطولات التفاعلي (Bracket)", "⚡ Interactive Tournament Bracket"],
    ["🎲 إنشاء القرعة", "🎲 Generate Bracket"],
    ["📋 نسخ النتيجة لديسكورد", "📋 Copy Bracket to Discord"],
    ["🖱️ محوّل حساسية الماوس و eDPI", "🖱️ Mouse Sensitivity & eDPI Converter"],
    ["اللعبة الأصلية", "Source Game"],
    ["الحساسية الحالية", "Current Sens"],
    ["DPI الماوس", "Mouse DPI"],
    ["تحويل إلى", "Convert To"],
    ["الحساسية الجديدة", "New Sensitivity"],
    ["📋 نسخ إعدادات الحساسية", "📋 Copy Sensitivity Settings"],

    // Super Toolbox (#super-tools)
    ["صندوق أدوات اللاعبين والديسكورد", "Gamers & Discord Super Toolbox"],
    ["أدوات عملية تستعملها كل يوم: صانع كروس هير Valorant/CS2، توقيت ديسكورد، زخرفة أسماء، مؤقت دراسة/لعب، وقياس البينغ!", "Daily utility tools: Valorant/CS2 crosshair studio, Discord timestamps, fancy nicknames, study timer, and ping check!"],
    ["✚ صانع الكروس هير (Crosshair Studio)", "✚ Crosshair Studio"],
    ["اللون", "Color"],
    ["الخلفية", "Background"],
    ["الطول", "Length"],
    ["السماكة", "Thickness"],
    ["الفراغ", "Gap"],
    ["نقطة الوسط", "Center Dot"],
    ["أخضر", "Green"],
    ["سيان", "Cyan"],
    ["أبيض", "White"],
    ["أحمر/وردي", "Red / Pink"],
    ["أصفر", "Yellow"],
    ["ليلية", "Night"],
    ["رمادية", "Slate"],
    ["سوداء", "Dark"],
    ["معدنية", "Steel"],
    ["نسخ كود Valorant", "Copy Valorant Code"],
    ["نسخ أمر CS2", "Copy CS2 Command"],
    ["🗓️ صانع توقيت وتنسيق رسائل ديسكورد", "🗓️ Discord Timestamp & Formatter"],
    ["اختر التاريخ والوقت", "Pick Date & Time"],
    ["الشكل", "Format"],
    ["عدّاد نسبي (بعد ساعتين)", "Relative (in 2 hours)"],
    ["تاريخ ووقت كامل", "Full Date & Time"],
    ["الوقت فقط", "Time Only"],
    ["التاريخ فقط", "Date Only"],
    ["📋 نسخ", "📋 Copy"],
    ["معاينة:", "Preview:"],
    ["عريض", "Bold"],
    ["كود", "Code"],
    ["اقتباس", "Quote"],
    ["عنوان", "Heading"],
    ["👑 زخرفة الأسماء وتاغ ECLIPSE", "👑 Fancy Nickname & ECLIPSE Tag Styler"],
    ["اضغط على أي شكل لنسخه فوراً لحسابك في ديسكورد أو الألعاب!", "Click any style to copy instantly for Discord or games!"],
    ["🎧 مؤقت التركيز + فحص سرعة الاتصال", "🎧 Focus Timer + Edge Ping Check"],
    ["25m دراسة", "25m Study"],
    ["50m لعب", "50m Gaming"],
    ["5m راحة", "5m Break"],
    ["▶ ابدأ", "▶ Start"],
    ["↺ إعادة", "↺ Reset"],
    ["📶 زمن استجابة Discord (HTTP)", "📶 Discord Edge Latency (HTTP)"],
    ["اضغط لفحص زمن الاستجابة الفعلي نحو خوادم Discord.", "Click to measure real response time to Discord servers."],
    ["📶 قياس البينغ السريع (Discord Edge)", "📶 Quick Ping Check (Discord Edge)"],
    ["فحص الآن", "Test Now"],
    ["اضغط لفحص استجابة اتصالك مباشرة.", "Click to test your connection latency."],

    // Hall of Fame & Staff Team
    ["لوحة الشرف وأعلى المتفاعلين", "Hall of Fame & Top Active Members"],
    ["لفلات الأعضاء وساعات الفويس", "Member Levels & Voice Hours"],
    ["لفلات الأعضاء ولوحة الشرف", "Member Levels & Hall of Fame"],
    ["ترتيب كل أعضاء سيرفر ECLIPSE EC حسب مستواهم (XP) أو إجمالي ساعاتهم في الفويس — محدّث تلقائياً من البوت لحظة بلحظة.", "Every ranked member in ECLIPSE EC sorted by level (XP) or cumulative Voice Hours — live-synced automatically."],
    ["🏆 حسب اللفل", "🏆 By Level"],
    ["⏳ حسب ساعات الفويس", "⏳ By Voice Hours"],
    ["ترتيب كل أعضاء سيرفر ECLIPSE EC حسب مستواهم ونقاط التفاعل (XP) والرتبة الحالية — محدّث تلقائياً من البوت عبر", "Every ranked member in ECLIPSE EC sorted by level, XP progress & Discord role — auto-synced via"],
    ["ترتيب الأعضاء الأكثر تفاعلاً ونشاطاً داخل سيرفر ECLIPSE EC (محدّث مباشرة من قاعدة بيانات البوت).", "Most active members in ECLIPSE EC (synced straight from the bot database)."],
    ["فريق القيادة والإدارة", "Leadership & Staff Team"],
    ["الأشخاص اللي يسهروا على تطوير السيرفر، تنظيم البطولات، وحماية المجتمع 24/7.", "The team building the server, hosting tournaments, and keeping the community safe 24/7."],

    // QR Buttons & Mini Card & Live Page Extras
    ["📱 عرض QR للموبايل", "📱 Show Mobile QR"],
    ["📱 عرض QR للمشاركة السريعة", "📱 Show Quick Share QR"],
    ["امسحني 📱", "Scan Me 📱"],

    // Media Page Options & Wallpapers
    ["🌸 أنمي (Anime)", "🌸 Anime"],
    ["📖 مانهوا / مانغا", "📖 Manhwa / Manga"],
    ["🍿 فيلم / مسلسل", "🍿 Movie / Series"],
    ["معرض صور وخلفيات ECLIPSE EC (للجوال والـ PC)", "ECLIPSE EC HD Wallpapers & Visual Gallery"],
    ["خلفيات وتصاميم حصرية للسيرفر — اضغط على أي صورة للتكبير في المعرض أو احفظها مباشرة بجودة عالية!", "Exclusive HD artworks — tap any image to open fullscreen Lightbox or save in HD!"],

    // Extras: Warmup Checklist & Announcement Card
    ["من وين تقرا المانهوا وتشاهد الأنمي رسمياً؟", "Where to Read Manhwa & Watch Anime Officially"],
    ["أشهر المنصات الرسمية والمجانية القانونية لقراءة المانهوا والمانغا ومشاهدة الأنمي بجودة عالية وبدون فيروسات.", "Official & legal platforms to read manga/manhwa and stream anime safely in HD."],
    ["التجميعات ونصائح المحترفين", "PC Builds, Setups & Pro Tips"],
    ["شارك سيت أب جهازك + تجميعات لكل ميزانية", "Share your setup & builds for every budget"],
    ["🖥️ التجميعات والنصائح", "🖥️ Builds & Tips"],
    ["🔥 قائمة تسخين الأيم اليومية (10 دقائق)", "🔥 Daily Aim Warmup Checklist (10 min)"],
    ["📝 صانع إعلان فعالية جاهز لديسكورد", "📝 Ready Discord Event Announcement"],
    ["🏷️ مولّد أسماء كلانات وسكوادات احترافية", "🏷️ Pro Clan & Squad Name Generator"],
    ["🎲 ولّد 6 أسماء جديدة", "🎲 Generate 6 Names"],
    ["دليل أفضل الإكسسوارات حسب الميزانية", "Best Gaming Gear by Budget"],
    ["مواصفات مضمونة لماوس، كيبورد، سماعة، وشاشة بأحسن قيمة مقابل سعر.", "Reliable mouse, keyboard, headset & monitor picks for every budget."],
    ["🔴 رادار الفويس", "🔴 Live Radar"],
    ["🏆 لفلات الأعضاء", "🏆 Levels"],
    ["📡 لايفات الأونر", "📡 Streams"],
    ["🗺️ خريطة السيرفر", "🗺️ Server Map"],
    ["🎮 الألعاب", "🎮 Games"],
    ["🧰 أدوات إكليبس", "🧰 Pro Suite"],
    ["👑 الإدارة", "👑 Staff"],
    ["🔥 السكواد والأوامر", "🔥 Squad & Commands"],
    ["🪪 بطاقة /setbio والإنجازات", "🪪 /setbio & Badges"],
    ["🏆 البطولات والريفلكس", "🏆 Brackets & Reflex"],
    ["🎯 الكروس هير والـ DNS والأدوات", "🎯 Crosshair, DNS & Tools"],
    ["⚡ أفضل DNS للألعاب والتصفح السريع (اضغط للنسخ)", "⚡ Best Gaming DNS Presets (Click to Copy)"],
    ["🎖️ إنجازاتك وأوسمتك داخل الموقع", "🎖️ Your Explorer Achievements"],
    ["مستكشف الرادار", "Radar Explorer"],
    ["زرت رادار الفويس المباشر", "Checked Live Voice Radar"],
    ["صاحب رد فعل", "Quick Reflex"],
    ["جرّبت اختبار Aim Reflex", "Tried Aim Reflex Test"],
    ["مصمّم كروس هير", "Crosshair Crafter"],
    ["نسخت كود كروس هير", "Copied a Crosshair Code"],
    ["راعي السهرة", "Night Host"],
    ["دورت عجلة التحدي العشوائي", "Spun the Challenge Wheel"],
    ["قائد السكواد", "Squad Leader"],
    ["نسخت دعوة LFG أو بطاقة", "Copied LFG or Bio Card"],
    ["داعم المجتمع", "Community Sharer"],
    ["شاركت أو نسخت رابط الدعوة", "Shared or Copied Invite"],
    ["54 عمل + منصات القراءة + غرف Watch Party", "54 Picks + Legal Readers + Watch Party"],
    ["🔥 أكشن وحماس", "🔥 Action"],
    ["🧠 غموض وذكاء", "🧠 Mystery"],
    ["🌿 هادئ ومريح", "🌿 Chill"],
    ["😂 كوميديا", "😂 Comedy"],
    ["⚔️ موريم وقتال", "⚔️ Murim & Fights"],
    ["📤 حفظ مفضلتي JSON", "📤 Export List JSON"],
    ["🟢 خفيفة", "🟢 Low-End"],
    ["📋 شارك ذوقي لديسكورد", "📋 Share Picks to Discord"],
    ["🎥 حاسبة إعدادات البث المباشر (Bitrate & OBS)", "🎥 Live Stream OBS & Bitrate Calculator"],
    ["سرعة الرفع لديك (Upload Mbps)", "Your Upload Speed (Mbps)"],
    ["الدقة المستهدفة", "Target Resolution"],
    ["كرت الشاشة (Encoder)", "GPU / Encoder"],
    ["🗺️ أفضل سيرفرات الألعاب بأقل بينغ من الجزائر", "🗺️ Lowest-Ping Game Servers (DZ / North Africa)"],
    ["أقل بينغ مستقر (~32–48ms)", "Lowest stable ping (~32–48ms)"],
    ["سيرفرات أوروبية سريعة", "Fast EU routing"],
    ["إعداد Region: Europe", "Region: Europe"],
    ["أفضل ريجن عربي/أوروبي", "Best Arab / EU server"],
    ["انسخ إعلان احترافي بضغطة وحدة", "Copy a clean announcement in one click"],
    ["📋 نسخ إعلان الفعالية", "📋 Copy Event Post"],
    ["🎁 القيفواي", "🎁 Giveaways"],
    ["📸 صور من الواقع", "📸 Real Photos"],
    ["🏆 لفلات Lurkr", "🏆 Lurkr Ranks"],
    ["🛡️ الحماية", "🛡️ Security Shield"],
    ["🧮 حاسبة لفل Lurkr", "🧮 Lurkr XP Calculator"],
    ["🖼️ الكل (34)", "🖼️ All (34)"],
    ["📸 صور من الواقع (17)", "📸 Real Photos (17)"],
    ["🌌 خلفيات ألعاب ومجرة (17)", "🌌 Gaming & Cosmos (17)"],
    ["معرض صور من الواقع وخلفيات ECLIPSE EC", "Real-World Photography & ECLIPSE EC Gallery"],
    ["لقطات حقيقية لسيارات خارقـة، شفق القطب، الفضاء الحقيقي واليابان ليلاً + تصاميم السيرفر — اضغط للتكبير أو الحفظ HD!", "Real high-res camera shots of supercars, aurora, NASA deep space & Tokyo + server art — tap to zoom or save HD!"],

    // Server Map Category & Official Platforms & Gear Guide EN Translations
    ["أعلى السيرفر • Live, Events & Announcements", "Top Rooms • Live, Events & Announcements"],
    ["مانغا رسمية ومجانية (One Piece, JJK, Dandadan)", "Official free manga (One Piece, JJK, Dandadan)"],
    ["أكبر منصة مانهوا ويب تون (ORV, Tower of God, Wind Breaker)", "Top official webtoon platform (ORV, Tower of God, Wind Breaker)"],
    ["مانهوا رسمية (TBATE, Solo Leveling)", "Official manhwa (TBATE, Solo Leveling)"],
    ["أرشيف شونين جمب الرسمي (Naruto, Bleach)", "Official Shonen Jump vault (Naruto, Bleach)"],
    ["أكبر مكتبة أنمي رسمية بجودة FHD ومترجمة", "Largest official anime library in HD"],
    ["أفلام ومسلسلات حصرية (Arcane, Cyberpunk, Vinland)", "Exclusive anime films & series (Arcane, Cyberpunk, Vinland)"],
    ["حلقات أنمي رسمية مجانية 100%", "100% free official anime episodes"],
    ["تتبّع حلقاتك وتقييمات الأعمال بسهولة", "Track episodes & ratings effortlessly"],
    ["ماوس ألعاب خفيف", "Lightweight Gaming Mouse"],
    ["اقتصادية: Logitech G203 / Viper Mini • متوسطة: G Pro / Attack Shark X3 • برو: GPX Superlight 2", "Budget: Logitech G203 / Viper Mini • Mid: G Pro / Attack Shark X3 • Pro: GPX Superlight 2"],
    ["كيبورد ميكانيكي", "Mechanical Keyboard"],
    ["اقتصادية: Redragon K552 • متوسطة: Aula F75 / RK61 • برو: Wooting 60HE (Rapid Trigger)", "Budget: Redragon K552 • Mid: Aula F75 / RK61 • Pro: Wooting 60HE (Rapid Trigger)"],
    ["سماعة صوت نقية", "Crisp Gaming Headset"],
    ["اقتصادية: HyperX Cloud Stinger • متوسطة: Cloud II / IEMs • برو: Cloud III / DT 990 Pro", "Budget: HyperX Cloud Stinger • Mid: Cloud II / IEMs • Pro: Cloud III / DT 990 Pro"],
    ["شاشة FPS ناعمة", "Smooth FPS Monitor"],
    ["1080p 144Hz-180Hz IPS • 1440p 165Hz-240Hz • OLED 240Hz-360Hz لمحترفي الإيسبورتس", "1080p 144Hz-180Hz IPS • 1440p 165Hz-240Hz • 240Hz-360Hz OLED for Esports"],
  ];

  // Placeholder pairs
  const PLACEHOLDERS = [
    ["teamPlayersInput", "اكتب أسماء اللاعبين (كل اسم بسطر أو بفصلة)...\nمثال: steex, ali, samir, yacine, omar, karim", "Enter player names (one per line or comma-separated)...\ne.g. steex, ali, samir, yacine, omar, karim"],
    ["bkInput", "اكتب 4 أو 8 فرق/لاعبين (بفصلة أو سطر جديد)...\nمثال: Team Eclipse, Team Shadow, Phoenix DZ, Viper Squad", "Enter 4 or 8 teams/players (comma or newline)...\ne.g. Team Eclipse, Team Shadow, Phoenix DZ, Viper Squad"],
    ["fmtInput", "اكتب جملة لتنسيقها...", "Type a sentence to format..."],
    ["nickInput", "اكتب اسمك هنا (مثال: Shadow)...", "Type your name (e.g. Shadow)..."],
    ["cmTitle", "اسم العمل (مثال: Vinland Saga)", "Title (e.g. Vinland Saga)"],
    ["cmNote", "ملاحظة قصيرة أو رقم الحلقة...", "Short note or episode number..."],
    ["annTitle", "عنوان الفعالية (مثال: بطولة فالورانت 5v5)", "Event title (e.g. Valorant 5v5 Cup)"],
    ["annTime", "الوقت (مثال: الجمعة 21:00 DZ)", "Time (e.g. Friday 21:00 DZ)"],
    ["annPrize", "الجائزة / التفاصيل (مثال: رول Champion)", "Prize / notes (e.g. Champion Role)"],
    ["hofSearch", "ابحث عن اسم عضو أو رتبة...", "Search member name or role..."],
  ];

  const arToEn = new Map();
  const enToAr = new Map();
  for (const [ar, en] of PAIRS) {
    arToEn.set(ar.trim(), en);
    enToAr.set(en.trim(), ar);
  }

  // Track original text per text node cleanly
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "SVG"]);
  function translateTree(lang) {
    const map = lang === "en" ? arToEn : enToAr;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT;
        const val = node.nodeValue.trim();
        if (!val) return NodeFilter.FILTER_REJECT;
        return map.has(val) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    const targets = [];
    let n;
    while ((n = walker.nextNode())) targets.push(n);
    for (const node of targets) {
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      const repl = map.get(trimmed);
      if (repl) {
        node.nodeValue = raw.replace(trimmed, repl);
      }
    }

    // Also update option elements & placeholders
    document.querySelectorAll("option").forEach(opt => {
      const t = opt.textContent.trim();
      if (map.has(t)) opt.textContent = map.get(t);
    });
    for (const [id, ar, en] of PLACEHOLDERS) {
      const el = document.getElementById(id);
      if (el) el.placeholder = lang === "en" ? en : ar;
    }

    // Update dynamic UI strings
    const dcSub = document.getElementById("lsdSub");
    if (dcSub) dcSub.textContent = "ECLIPSE EC • Discord";
    if (window.__syncXpCalc) window.__syncXpCalc();
    if (window.__syncLiveDiscordLang) window.__syncLiveDiscordLang();
    if (window.__syncFloatingDockLang) window.__syncFloatingDockLang();
    if (window.__syncEntryGateLang) window.__syncEntryGateLang();
  }

  window.__eclipseTranslateAll = translateTree;

  function currentLang() {
    return document.documentElement.lang === "en" ? "en" : "ar";
  }

  // Watch <html lang="..."> changes across ALL pages automatically!
  let lastLang = null;
  function checkAndApply(showToastFlag = false) {
    const l = currentLang();
    if (l === lastLang) return;
    const prev = lastLang;
    lastLang = l;
    translateTree(l);
    window.dispatchEvent(new CustomEvent("eclipse:langchange", { detail: l }));
    if (showToastFlag && prev !== null) {
      window.__eclipseToast?.(l === "en" ? "🌐 Switched to English" : "🌐 تم التحويل إلى العربية", 1800);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    checkAndApply(false);
    const mo = new MutationObserver(() => checkAndApply(true));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    // Re-sweep once delayed dynamic sections finish mounting
    setTimeout(() => translateTree(currentLang()), 450);
  });
})();
