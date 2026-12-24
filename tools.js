// ECLIPSE EC — Dedicated Divided Web Tools, AI, Security & Extensions Directory (15 Tools across 5 Sections)
(function () {
  const cfg = window.ECLIPSE_CONFIG || {};

  const SECTIONS = [
    {
      id: "security",
      col: "#10b981",
      badgeAr: "🛡️ قسم الأمان والشبكات",
      badgeEn: "🛡️ SECURITY & NETWORKS",
      titleAr: "فحص الملفات المشبوهة وفتح البورتات",
      titleEn: "Malware Sandboxing & Server Port Forwarding",
      subAr: "تأكد من نظافة أي ملف قبل تشغيله على جهازك، أو افتح بورتات سيرفر ألعابك لأصدقائك بدون تعديل إعدادات الروتر.",
      subEn: "Inspect suspicious files inside a safe cloud VM before opening them, and expose local game servers over VPN tunnels.",
    },
    {
      id: "ai",
      col: "#8b5cf6",
      badgeAr: "🤖 قسم الذكاء الاصطناعي والبرمجة",
      badgeEn: "🤖 AI CODING & CYBERSECURITY",
      titleAr: "بيئات التطوير بالوكلاء والأمن السيبراني",
      titleEn: "Agentic IDEs, Developer Docs & Pentesting AI",
      subAr: "أحدث أدوات الذكاء الاصطناعي لبناء المواقع والتطبيقات، توثيق المشاريع، والبحث الأمني الأخلاقي.",
      subEn: "Next-generation AI IDEs built for autonomous coding, full software documentation, and cybersecurity assistance.",
    },
    {
      id: "learn",
      col: "#38bdf8",
      badgeAr: "📚 قسم التعلّم وتطوير المهارات",
      badgeEn: "📚 LEARNING & SKILL ROADMAPS",
      titleAr: "مسارات البرمجة والكتابة السريعة",
      titleEn: "Tech Career Roadmaps & Fast Touch Typing",
      subAr: "ابدأ من الصفر بخرائط واضحة لأي مجال تقني وتعلّم الطباعة السريعة دون النظر إلى لوحة المفاتيح.",
      subEn: "Master coding or cybersecurity step by step with structured roadmaps and train yourself to type faster blindfolded.",
    },
    {
      id: "stream",
      col: "#ec4899",
      badgeAr: "🎥 قسم البثوث، الصوتيات والمحتوى",
      badgeEn: "🎥 STREAMING, SOUNDBOARDS & VOICE",
      titleAr: "مؤثرات تيك توك لايف، الميمز والدبلجة",
      titleEn: "TikTok Overlays, DZ Soundboard & AI Voices",
      subAr: "كل ما يحتاجه الستريمر وصانع المحتوى لتفاعل الهدايا على TikTok، أزرار الأصوات الجزائرية، وصناعة الصوت الاحترافي.",
      subEn: "Connect TikTok Live alerts to OBS, trigger Algerian meme sounds in voice chat, and generate realistic AI voices.",
    },
    {
      id: "files",
      col: "#3b82f6",
      badgeAr: "📦 قسم الملفات، البرامج وإضافات Chrome",
      badgeEn: "📦 FILES, SOFTWARE & EXTENSIONS",
      titleAr: "مشاركة الملفات، التحويل، البرامج وحظر الإعلانات",
      titleEn: "Cloud Hosting, Converters, Apps & Chrome Extensions",
      subAr: "رفع ومشاركة الملفات الكبيرة، تحميل الصوت/الفيديو، مكتبة البرامج المجانية، وأهم إضافات المتصفح.",
      subEn: "Free cloud file transfers, MP3/MP4 downloaders, desktop software archive, and must-have Chrome extensions.",
    },
  ];

  const TOOLS = [
    {
      id: "triage", cat: "security", col: "#ef4444", ico: "🧪",
      name: "Hatch Triage (tria.ge)",
      tagAr: "فحص Sandbox", tagEn: "Malware Sandbox",
      useAr: "للتأكد أن الملف أو الكراك أو الرابط غير ملغم قبل فتحه",
      useEn: "Check suspicious files or links inside a disposable cloud VM first",
      descAr: "يرفع الملف أو الرابط ويشغّله داخل جهاز وهمي معزول ويعطيك تقريراً مفصلاً عن الفيروسات واتصالات الشبكة.",
      descEn: "Detonate executables, archives or URLs inside an isolated virtual machine and get full behavioral & threat reports.",
      url: "https://tria.ge/",
    },
    {
      id: "portmap", cat: "security", col: "#10b981", ico: "🌐",
      name: "Portmap.io",
      tagAr: "فتح بورتات VPN", tagEn: "Port Forwarding",
      descAr: "يسمح لك بفتح بورتات على جهازك مجاناً عبر OpenVPN لنشر سيرفر ألعاب أو موقع محلي دون لمس إعدادات الروتر.",
      descEn: "Free OpenVPN port-forwarding tunnel so friends can connect to your hosted game servers or local projects without router config.",
      useAr: "مثالي لفتح سيرفرات Minecraft أو ألعاب LAN أو استعراض مشاريعك عن بُعد",
      useEn: "Great for hosting private game servers or sharing local localhost ports",
      url: "https://portmap.io/register",
    },
    {
      id: "antigravity", cat: "ai", col: "#8b5cf6", ico: "🚀",
      name: "Google Antigravity IDE",
      tagAr: "محرر Google الذكي", tagEn: "Agentic AI IDE",
      useAr: "بناء مواقع وتطبيقات وبوتات متكاملة عبر وكلاء ذكاء اصطناعي",
      useEn: "Plan, build and test full-stack websites, bots and desktop apps autonomously",
      descAr: "بيئة تطوير ثورية من Google تعمل بوكلاء ذكاء اصطناعي يكتبون الكود، يختبرونه في المتصفح، ويصلحون الأخطاء تلقائياً.",
      descEn: "Google's agent-first IDE where autonomous AI agents edit codebases, run verification suites and inspect browser UI.",
      url: "https://antigravity.google/product/antigravity-ide/",
    },
    {
      id: "qoder", cat: "ai", col: "#6366f1", ico: "📘",
      name: "Qoder Docs",
      tagAr: "توثيق منصة Qoder", tagEn: "AI Coding Docs",
      useAr: "تعلّم واستخدام وكلاء البرمجة الأذكياء وإدارة المشاريع في Qoder",
      useEn: "Learn Qoder's agentic coding workflows and codebase indexing features",
      descAr: "الدليل الرسمي لمنصة Qoder لشرح طريقة استخدام محررها الذكي وفهم البنية البرمجية للمشاريع الكبيرة وتنفيذ المهام.",
      descEn: "Official Mintlify documentation hub for the Qoder AI coding platform, repository indexing and automated dev flows.",
      url: "https://qoder.mintlify.app/",
    },
    {
      id: "hackerai", cat: "ai", col: "#f43f5e", ico: "🕵️",
      name: "HackerAI",
      tagAr: "أمن سيبراني AI", tagEn: "Pentesting AI",
      useAr: "تعلم الأمن السيبراني، حل تحديات CTF واختبار الاختراق الأخلاقي",
      useEn: "Cybersecurity research, vulnerability triage & CTF walkthroughs",
      descAr: "مساعد ذكاء اصطناعي مخصص للسايبر سيكيوريتي: يشرح الثغرات، أوامر الفحص الأخلاقي، وسير عمل اختبار الاختراق.",
      descEn: "AI-powered penetration testing assistant tailored for security researchers, ethical vulnerability analysis and CTF training.",
      url: "https://hackerai.co/",
    },
    {
      id: "roadmap", cat: "learn", col: "#38bdf8", ico: "🗺️",
      name: "roadmap.sh",
      tagAr: "خرائط البرمجة", tagEn: "Learning Paths",
      useAr: "تحديد ما تتعلمه بالترتيب الصحيح في أي تخصص برمجي أو أمني",
      useEn: "Follow community-curated step-by-step roadmaps for any tech role",
      descAr: "موسوعة خرائط تعلّم تفاعلية مجانية للويب (Frontend / Backend)، بايثون، السايبر، DevOps والذكاء الاصطناعي من الصفر.",
      descEn: "Most popular interactive roadmaps guiding beginners through Frontend, Backend, Python, Cybersecurity, DevOps & AI.",
      url: "https://roadmap.sh/",
    },
    {
      id: "droosonline_typing", cat: "learn", col: "#22c55e", ico: "⌨️",
      name: "دروس أونلاين — الكتابة السريعة",
      tagAr: "طباعة دون النظر", tagEn: "Touch Typing",
      useAr: "مضاعفة سرعتك في الكتابة دون النظر للكيبورد في الدراسة والبرمجة",
      useEn: "Build blind touch-typing speed for coding, chatting and productivity",
      descAr: "مقال ودليل عملي شامل بالعربية يشرح أهمية الطباعة العمياء، الوقت اللازم لإتقانها، وأفضل مواقع التدريب المجانية.",
      descEn: "DroosOnline's practical Arabic guide covering blind touch-typing fundamentals, practice schedules and top free drills.",
      url: "https://droosonline.com/%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8%D8%A9-%D8%A7%D9%84%D8%B3%D8%B1%D9%8A%D8%B9%D8%A9-%D8%AF%D9%88%D9%86-%D8%A7%D9%84%D9%86%D8%B8%D8%B1-%D9%84%D9%84%D9%83%D9%8A%D8%A8%D9%88%D8%B1%D8%AF-%D9%88%D8%A3/",
    },
    {
      id: "tikfinity", cat: "stream", col: "#ec4899", ico: "🎥",
      name: "TikFinity Overlays",
      tagAr: "مؤثرات لايف TikTok", tagEn: "TikTok Overlays",
      useAr: "عرض تنبيهات الهدايا، الأصوات والتعليقات تلقائياً أثناء بثك على تيك توك",
      useEn: "Connect TikTok Live gifts, follows & comments to live OBS overlays",
      descAr: "أشهر أداة مجانية لإضافة ودجت وتنبيهات تفاعلية في بثوث TikTok Live مثل قراءة الرسائل والألعاب المصغّرة والعدّادات.",
      descEn: "Interactive OBS overlay suite for TikTok Live streamers with custom alerts, sound effects, TTS and goal widgets.",
      url: "https://tikfinity.com/app/overlays",
    },
    {
      id: "myinstants", cat: "stream", col: "#f59e0b", ico: "🔊",
      name: "MyInstants (DZ Soundboard)",
      tagAr: "أصوات جزائرية وميمز", tagEn: "DZ Soundboard",
      useAr: "تشغيل وتحميل مقاطع وميمز صوتية جزائرية وعالمية للبث والديسكورد والمونتاج",
      useEn: "Instant meme soundboard buttons for Discord VC, live streams & edits",
      descAr: "أكبر مكتبة أزرار صوتية جزائرية ومشهورة تشتغل بضغطة زر مع إمكانية تنزيل أي مؤثر صيغة MP3 مجاناً.",
      descEn: "Algeria & worldwide instant soundboard library — preview in-browser or download MP3 memes for streaming and videos.",
      url: "https://www.myinstants.com/en/index/dz/",
    },
    {
      id: "elevenlabs", cat: "stream", col: "#a855f7", ico: "🎙️",
      name: "ElevenLabs AI Voice",
      tagAr: "أصوات ودبلجة AI", tagEn: "AI Voice Studio",
      useAr: "صنع تعليق صوتي واقعي أو دبلجة الفيديوهات بعدة لغات وبجودة استوديو",
      useEn: "Create ultra-realistic voiceovers, dubbing and studio narration with AI",
      descAr: "أقوى منصة ذكاء اصطناعي لتحويل النص إلى كلام طبيعي، استنساخ الأصوات، ودبلجة المحتوى واليوتيوب وتيك توك.",
      descEn: "Industry-leading AI voice synthesis platform for expressive text-to-speech, voice cloning and video dubbing.",
      url: "https://elevenlabs.io/app/sign-in",
    },
    {
      id: "gofile", cat: "files", col: "#3b82f6", ico: "☁️",
      name: "Gofile",
      tagAr: "رفع ملفات مجاني", tagEn: "Cloud File Share",
      useAr: "مشاركة الألعاب والملفات الضخمة بسرعة عالية وبدون حساب أو تعقيد",
      useEn: "Upload & share large builds or archives quickly with zero hassle",
      descAr: "منصة سحابية سريعة لرفع الملفات ومشاركتها برابط مباشر فوري — وهي الخدمة التي نستخدمها لروابط ألعاب السيرفر!",
      descEn: "Fast anonymous cloud file hosting with direct download links — the same host used for our direct server releases.",
      url: "https://gofile.io/",
    },
    {
      id: "notube", cat: "files", col: "#ef4444", ico: "🎬",
      name: "noTube",
      tagAr: "تحميل MP3 / MP4", tagEn: "Media Converter",
      useAr: "تنزيل مقاطع وصوتيات من YouTube وغيرها للمونتاج أو الاستماع أوفلاين",
      useEn: "Download YouTube clips or MP3 tracks directly for edits & offline use",
      descAr: "محوّل ويب مباشر لتحميل الفيديوهات بجودات متعددة أو استخراج الصوت MP3 بسرعة من روابط يوتيوب والمنصات.",
      descEn: "Direct online converter to save YouTube videos in MP4/HD or extract clean MP3 audio files quickly.",
      url: "https://notube.net/ar/youtube-app-486",
    },
    {
      id: "filecr", cat: "files", col: "#06b6d4", ico: "💽",
      name: "FileCR",
      tagAr: "مكتبة برامج مجانية", tagEn: "Software Archive",
      useAr: "البحث عن برامج الـ PC والـ Mac وتطبيقات Android — مع نصيحة الفحص أولاً",
      useEn: "Large software catalog for PC, Mac & Android — scan files with Tria.ge!",
      descAr: "مكتبة شاملة لتحميل البرامج المدفوعة الكاملة والأدوات مجاناً على الكمبيوتر والهاتف. 🛡️ افحص دائماً أي ملف بـ Tria.ge قبل تشغيله!",
      descEn: "Huge desktop & mobile software repository for full pro utilities — 🛡️ Always check downloaded installers via Tria.ge first!",
      url: "https://filecr.com/home/",
    },
    {
      id: "ublock_lite", cat: "files", col: "#dc2626", ico: "🛑",
      name: "uBlock Origin Lite (Chrome)",
      tagAr: "مانع إعلانات Chrome", tagEn: "Chrome AdBlock",
      useAr: "حظر الإعلانات المزعجة، النوافذ المنبثقة ومواقع التتبع تلقائياً في Chrome",
      useEn: "Block intrusive ads, fake download popups and web trackers on Chrome",
      descAr: "إضافة Manifest V3 الرسمية فائقة الخفة من مطور uBlock لحماية تصفحك وإيقاف النوافذ المنبثقة في مواقع التحميل.",
      descEn: "Official lightweight Manifest V3 content blocker by gorhill that eliminates popups and malicious ad redirects.",
      url: "https://chromewebstore.google.com/detail/ddkjiahejlhfcafbddmgiahcphecmpfh?utm_source=item-share-cb",
    },
    {
      id: "volume_master", cat: "files", col: "#22d3ee", ico: "📣",
      name: "Volume Master (Chrome)",
      tagAr: "رفع الصوت 600%", tagEn: "+600% Audio Boost",
      useAr: "رفع صوت الفيديوهات والأفلام والبثوث الواطية في أي تبويب حتى 600%",
      useEn: "Amplify quiet streams, movies or lectures per browser tab up to 600%",
      descAr: "إضافة Chrome ذكية تمنحك شريط تحكم منفصل لصوت كل تبويب وتضاعف الصوت حتى 600% عند ضعف سماعات اللابتوب.",
      descEn: "Essential Chrome audio extension giving every tab its own amplifier slider up to 600% loudness.",
      url: "https://chromewebstore.google.com/detail/jghecgabfgfdldnmbfkhmffcabddioke?utm_source=item-share-cb",
    },
  ];

  const I18N = {
    ar: {
      pageTitle: "مكتبة المواقع والأدوات الإسطورية — ECLIPSE EC 🌑",
      brandSub: "مكتبة المواقع والأدوات",
      navHome: "🏠 الرئيسية",
      navDl: "⬇️ التحميلات",
      navMedia: "🎬 الميديا",
      navSetups: "🖥️ التجميعات",
      navTools: "🌐 المواقع",
      navLive: "🔴 اللايفات",
      navJoin: "دخول الديسكورد",
      ctaJoin: "انضم للسيرفر الآن",
      heroTag: "🌐 5 أقسام مرتّبة • 15 موقع وإضافة ذهبية",
      heroTitle: "مكتبة المواقع والأدوات الإسطورية",
      heroSub: "أقوى المواقع وإضافات المتصفح التي يحتاجها كل لاعب، مبرمج، وصانع محتوى — مقسّمة إلى 5 أقسام واضحة مع شرح خدمة كل أداة!",
      statSites: "موقع وإضافة",
      statSecs: "أقسام منظّمة",
      statSafe: "🛡️ أدوات مفيدة • مشروحة بالكامل",
      fAll: "الكل (15)",
      fSec: "🛡️ الأمان والشبكات",
      fAi: "🤖 الذكاء والبرمجة",
      fLearn: "📚 التعلّم والمهارات",
      fStream: "🎥 البثوث والصوتيات",
      fFiles: "📦 الملفات والإضافات",
      fFav: "⭐ مفضلتي",
      searchPh: "ابحث عن موقع أو خدمة... (مثال: فحص، بورت، AI، صوت، إعلانات)",
      openBtn: "🔗 فتح الموقع ↗",
      copyBtn: "📋 نسخ الرابط",
      useLabel: "💡 الفائدة:",
      emptyMsg: "🔍 لا توجد مواقع مطابقة لبحثك أو هذا القسم.",
      goHomeTitle: "العودة للرئيسية",
      goHomeSub: "خريطة السيرفر، اللفلات ورادار الفويس",
      goDlTitle: "تحميل الألعاب والـ VPN",
      goDlSub: "100 لعبة رسمية ومباشرة للـ PC والموبايل",
      goSetupsTitle: "التجميعات ونصائح FPS",
      goSetupsSub: "شارك تجميعتك واحسب التوافق وإعدادات OBS",
      dockHome: "الرئيسية",
      dockDl: "الألعاب",
      dockMedia: "الميديا",
      dockSetups: "التجميعات",
      dockTools: "المواقع",
      dockLive: "اللايفات",
      footerCopy: "— مكتبة المواقع والأدوات الإسطورية",
    },
    en: {
      pageTitle: "Pro Websites, AI & Extensions Hub — ECLIPSE EC 🌑",
      brandSub: "Web & AI Tools Hub",
      navHome: "🏠 Home",
      navDl: "⬇️ Downloads",
      navMedia: "🎬 Media",
      navSetups: "🖥️ Setups",
      navTools: "🌐 Websites",
      navLive: "🔴 Live",
      navJoin: "Join Discord",
      ctaJoin: "Join Discord Server",
      heroTag: "🌐 5 Organized Sections • 15 Curated Sites & Extensions",
      heroTitle: "Essential Websites, AI & Chrome Tools",
      heroSub: "Top free sites & Chrome extensions for gamers, developers, security learners & streamers — cleanly divided into 5 sections explaining what each does!",
      statSites: "Websites & Exts",
      statSecs: "Sections",
      statSafe: "🛡️ Curated Utilities • Fully Explained",
      fAll: "All (15)",
      fSec: "🛡️ Security & Net",
      fAi: "🤖 AI & Coding",
      fLearn: "📚 Learning",
      fStream: "🎥 Stream & Audio",
      fFiles: "📦 Files & Extensions",
      fFav: "⭐ Favorites",
      searchPh: "Search tools or features... (e.g. sandbox, port, AI, sound, adblock)",
      openBtn: "🔗 Open Site ↗",
      copyBtn: "📋 Copy URL",
      useLabel: "💡 Best For:",
      emptyMsg: "🔍 No matching websites or extensions found.",
      goHomeTitle: "Back to Home",
      goHomeSub: "Server map, Lurkr ranks & Live Voice Radar",
      goDlTitle: "Games & VPN Downloads",
      goDlSub: "100 free & paid PC/Mobile games & direct links",
      goSetupsTitle: "Builds & Pro Tips",
      goSetupsSub: "Share your PC/Mobile setup & OBS calculator",
      dockHome: "Home",
      dockDl: "Games",
      dockMedia: "Media",
      dockSetups: "Setups",
      dockTools: "Websites",
      dockLive: "Live",
      footerCopy: "— Pro Websites & Tools Directory",
    }
  };

  let lang = (() => { try { return localStorage.getItem("eclipse_lang") === "en" ? "en" : "ar"; } catch (_) { return "ar"; } })();
  let curCat = "all";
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

  function renderCard(w, d) {
    const host = (() => { try { return new URL(w.url).hostname.replace(/^www\./, ""); } catch (_) { return ""; } })();
    const tag = lang === "ar" ? w.tagAr : w.tagEn;
    const desc = lang === "ar" ? w.descAr : w.descEn;
    const useTxt = lang === "ar" ? w.useAr : w.useEn;
    const isFav = favTools.has(w.id);

    return `<article class="webtool-card" id="tool-${esc(w.id)}" style="--wt-col:${esc(w.col)}">
      <div class="wt-head">
        <div class="wt-ico">
          <img src="assets/tools/${esc(w.id)}.webp" alt="${esc(w.name)}" class="wt-ico-img" width="32" height="32" loading="lazy" onerror="this.remove()" />
        </div>
        <div class="wt-title-col">
          <h3 dir="auto">${esc(w.name)}</h3>
          <div class="wt-subline">
            <span class="wt-host">${esc(host)}</span>
            <span class="wt-tag">${esc(tag)}</span>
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

  const BUNDLES = [
    { id: "safety", lblAr: "🛡️ حزمة الأمان وحظر الإعلانات", lblEn: "🛡️ Security & AdBlock Pack", ids: ["triage", "portmap", "ublock_lite"] },
    { id: "dev", lblAr: "🤖 حزمة البرمجة و AI", lblEn: "🤖 AI & Developer Pack", ids: ["antigravity", "qoder", "hackerai", "roadmap"] },
    { id: "creator", lblAr: "🎥 حزمة الستريمر والمونتاج", lblEn: "🎥 Streamer & Audio Pack", ids: ["tikfinity", "myinstants", "elevenlabs", "volume_master"] },
  ];

  function renderBundlesBar() {
    const bar = document.getElementById("toolsBundlesBar");
    if (!bar) return;
    const prefix = lang === "ar" ? "🎁 نسخ حزمة جاهزة لديسكورد:" : "🎁 Copy Ready Discord Bundles:";
    bar.innerHTML = `<span class="packs-label">${prefix}</span>` + BUNDLES.map(b =>
      `<button type="button" class="pack-pill" data-wt-bundle="${b.id}">${lang === "ar" ? b.lblAr : b.lblEn} <span>${b.ids.length}</span></button>`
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

  function renderToolsSections() {
    const host = document.getElementById("toolsSectionsHost");
    const cnt = document.getElementById("toolsCountTxt");
    const srch = document.getElementById("toolsSearch");
    if (!host) return;
    const d = I18N[lang];
    const q = (srch?.value || "").trim().toLowerCase();
    renderBundlesBar();

    const matches = (w) => {
      const catOk = curCat === "all"
        || (curCat === "fav" ? favTools.has(w.id) : w.cat === curCat);
      const qOk = !q
        || w.name.toLowerCase().includes(q)
        || w.tagAr.toLowerCase().includes(q)
        || w.tagEn.toLowerCase().includes(q)
        || w.descAr.toLowerCase().includes(q)
        || w.descEn.toLowerCase().includes(q)
        || w.useAr.toLowerCase().includes(q)
        || w.useEn.toLowerCase().includes(q)
        || w.url.toLowerCase().includes(q);
      return catOk && qOk;
    };

    const filteredAll = TOOLS.filter(matches);
    if (cnt) cnt.textContent = lang === "ar" ? `عرض ${filteredAll.length} / ${TOOLS.length} موقع` : `Showing ${filteredAll.length} / ${TOOLS.length} tools`;

    if (!filteredAll.length) {
      host.innerHTML = `<div class="games-empty">${d.emptyMsg}</div>`;
      return;
    }

    const html = SECTIONS.map(sec => {
      const items = TOOLS.filter(w => w.cat === sec.id && matches(w));
      if (!items.length) return "";
      const badge = lang === "ar" ? sec.badgeAr : sec.badgeEn;
      const title = lang === "ar" ? sec.titleAr : sec.titleEn;
      const sub = lang === "ar" ? sec.subAr : sec.subEn;
      const copySecTxt = lang === "ar" ? "📋 نسخ القسم" : "📋 Copy Section";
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
        <div class="webtools-grid">${items.map(w => renderCard(w, d)).join("")}</div>
      </section>`;
    }).join("");

    host.innerHTML = html;

    host.querySelectorAll("[data-sec-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const secId = btn.getAttribute("data-sec-copy");
        const sec = SECTIONS.find(s => s.id === secId);
        const items = TOOLS.filter(w => w.cat === secId);
        if (!sec || !items.length) return;
        const heading = lang === "ar" ? `${sec.badgeAr} — ${sec.titleAr}` : `${sec.badgeEn} — ${sec.titleEn}`;
        const txt = [
          `**${heading}**`,
          ...items.map(t => `• **${t.name}**: ${lang === "ar" ? t.descAr : t.descEn}\n  <${t.url}>`),
        ].join("\n");
        await copyTxt(txt);
        toast(lang === "ar" ? "✅ تم نسخ جميع مواقع هذا القسم!" : "✅ Section tools copied!");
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
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireSocials();
    applyLang();

    document.getElementById("langBtn")?.addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("eclipse_lang", lang); } catch (_) {}
      applyLang();
    });
    document.querySelectorAll("[data-wt-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-wt-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        curCat = btn.getAttribute("data-wt-cat") || "all";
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
