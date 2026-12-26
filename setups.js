// ECLIPSE EC — Setups Gallery, PC Builds, Bottleneck Estimator & Pro Tips
(function () {
  const DEFAULT_SETUPS = [
    {
      id: "ref_starter", ref: true, plat: "pc", img: "assets/tools/sec-learn.webp",
      owner: "🟢 تجميعة البداية الاقتصادية (~420$)", ownerEn: "🟢 Starter Esports PC (~$420)",
      cpu: "Ryzen 5 5600G / i3-12100F", gpu: "GTX 1650 / RX 580 • 16GB DDR4",
      monitor: "1080p 120Hz • NVMe 512GB", monitorEn: "1080p 120Hz • 512GB NVMe",
      note: "Valorant, CS2, LoL, GTA V & Chained Together بسلاسة تامة!", noteEn: "Smooth Valorant, CS2, LoL, GTA V & Chained Together!", likes: 0
    },
    {
      id: "ref_budget", ref: true, plat: "pc", img: "assets/setups/budget.webp",
      owner: "💡 تجميعة الفئة الاقتصادية القوية (~620$)", ownerEn: "💡 Budget Esports Build (~$620)",
      cpu: "Ryzen 5 5500 / i5-12400F", gpu: "RX 6600 8GB / RTX 3060 • 16GB DDR4",
      monitor: "1080p 165Hz • NVMe 512GB", monitorEn: "1080p 165Hz • 512GB NVMe",
      note: "Valorant 260+ FPS • CS2 200+ FPS • Forza Horizon Ultra!", noteEn: "Valorant 260+ FPS • CS2 200+ FPS • Forza Horizon Ultra!", likes: 0
    },
    {
      id: "ref_mid", ref: true, plat: "pc", img: "assets/setups/mid.webp",
      owner: "🔥 تجميعة متوسطة متوازنة (~1,100$)", ownerEn: "🔥 Mid-Range Sweet Spot (~$1,100)",
      cpu: "Ryzen 5 7600 / i5-13400F", gpu: "RTX 4060 Ti / RX 7700 XT • 32GB DDR5",
      monitor: "1080p/1440p 180Hz • NVMe 1TB", monitorEn: "1080p/1440p 180Hz • 1TB NVMe",
      note: "ممتازة لكل الألعاب الثقيلة والبث المباشر على Kick بجودة FHD!", noteEn: "Crushes heavy AAA games & crisp FHD Kick streaming!", likes: 0
    },
    {
      id: "ref_stream", ref: true, plat: "pc", img: "assets/tools/sec-stream.webp",
      owner: "🎥 سيت أب البثوث والمونتاج (~1,550$)", ownerEn: "🎥 Streamer & Creator Rig (~$1,550)",
      cpu: "Ryzen 7 7700X / i5-14600K", gpu: "RTX 4070 Super 12GB • 32GB DDR5",
      monitor: "Dual 1440p 240Hz + Stream Deck + Mic", monitorEn: "Dual 1440p 240Hz + Stream Deck + XLR",
      note: "Kick + TikTok Live معاً بفضل NVENC + مونتاج 4K فوري!", noteEn: "Dual Kick + TikTok NVENC live streams & fast 4K editing!", likes: 0
    },
    {
      id: "ref_esports_real", ref: true, plat: "pc", img: "assets/real/esports_arena.webp",
      owner: "📸 تجميعة بطولات الإيسبورتس الواقعية (~1,900$)", ownerEn: "📸 Pro Esports Stage Rig (~$1,900)",
      cpu: "Ryzen 7 7800X3D", gpu: "RTX 4070 Ti Super • 32GB 6000MHz",
      monitor: "240Hz-360Hz BenQ ZOWIE • Wooting 60HE", monitorEn: "240Hz-360Hz BenQ ZOWIE • Wooting 60HE",
      note: "أعلى فريمات ثابتة للمنافسات الرسمية (Valorant / CS2 / Fortnite)", noteEn: "Zero-stutter LAN tournament FPS for Valorant, CS2 & Fortnite", likes: 0
    },
    {
      id: "ref_pro", ref: true, plat: "pc", img: "assets/setups/pro.webp",
      owner: "👑 تجميعة الوحش 4K OLED (~2,500$+)", ownerEn: "👑 Flagship 4K OLED Battlestation (~$2,500+)",
      cpu: "Ryzen 7 9800X3D / i9-14900K", gpu: "RTX 4080 Super / RTX 4090 • 64GB DDR5",
      monitor: "240Hz-360Hz QD-OLED • SM7B Mic", monitorEn: "240Hz-360Hz QD-OLED • SM7B Mic",
      note: "أقوى إعداد 4K Ray Tracing + بث احترافي + ذكاء اصطناعي بدون حدود!", noteEn: "Maxed 4K Ray Tracing + zero-drop streaming & local AI power!", likes: 0
    },
    {
      id: "ref_laptop", ref: true, plat: "laptop", img: "assets/tools/sec-gaming.webp",
      owner: "💻 لابتوب قيمنق متنقل RTX 4060", ownerEn: "💻 Portable RTX 4060 Gaming Laptop",
      cpu: "Ryzen 7 7840HS / Core i7-13700H", gpu: "RTX 4060 8GB (140W) • 16GB DDR5",
      monitor: "16\" 165Hz IPS + مبرد احترافي + ماوس لاسلكي", monitorEn: "16\" 165Hz IPS + Cooling Pad + Wireless Mouse",
      note: "مثالي للدراسة والجامعة واللعب بأعلى أداء في أي مكان!", noteEn: "Ideal balance for university, coding & high-FPS gaming anywhere!", likes: 0
    },
    {
      id: "ref_mobile", ref: true, plat: "mobile", img: "assets/setups/mobile.webp",
      owner: "📱 سيت أب موبايل برو (120 FPS)", ownerEn: "📱 Pro Mobile Gaming Setup (120 FPS)",
      cpu: "Snapdragon 8 Gen 3 / Gen 2", gpu: "12GB LPDDR5X • 120Hz–144Hz AMOLED",
      monitor: "مبرد هوائي + أصابع تحكم + سماعة IEM", monitorEn: "Phone Cooler + Finger Sleeves + IEM Earphones",
      note: "PUBG 120 FPS • Blood Strike • CODM • CarX Street بلا حرارة!", noteEn: "Zero thermal throttling in PUBG 120 FPS, Blood Strike & CODM!", likes: 0
    },
    {
      id: "ref_simracing", ref: true, plat: "pc", img: "assets/real/porsche_gt3.webp",
      owner: "🏎️ تجميعة السباقات والدرفت (Sim Racing)", ownerEn: "🏎️ Pro Sim Racing & Drift Rig",
      cpu: "Ryzen 5 7600X / i5-13600KF", gpu: "RTX 4070 • 32GB RAM • NVMe 2TB",
      monitor: "Ultrawide 34\" 165Hz + عجلة Moza R5 / G29", monitorEn: "34\" Ultrawide 165Hz + Direct-Drive Wheel",
      note: "مصمّمة خصيصاً لـ Assetto Corsa, Forza, CarX, BeamNG و F1 24!", noteEn: "Built for Assetto Corsa, Forza, CarX Drift Online, BeamNG & F1 24!", likes: 0
    },
    {
      id: "ref_console", ref: true, plat: "console", img: "assets/gallery/wp_cyberpunk_sky.webp",
      owner: "🎮 سيت أب PS5 / Xbox 120Hz للسهرات", ownerEn: "🎮 PS5 / Xbox 120Hz Lounge Setup",
      cpu: "PlayStation 5 / Xbox Series X", gpu: "4K HDR • HDMI 2.1 • VRR",
      monitor: "شاشة 120Hz-144Hz 27\"-32\" + سماعة ديسكورد", monitorEn: "27\"–32\" HDMI 2.1 144Hz + Discord Voice",
      note: "شبك مباشر مع فويس ديسكورد من الجهاز ولعب Crossplay مع أصحاب الـ PC!", noteEn: "Native Discord voice chat on PS5/Xbox & seamless PC Crossplay!", likes: 0
    },
  ];

  const PRO_TIPS = [
    { ico: "⚡", tAr: "تفعيل XMP / EXPO للرام", dAr: "ادخل للـ BIOS وفعّل XMP (Intel) أو EXPO (AMD) — يعطيك زيادة حقيقية في الـ FPS خاصة في Valorant وCS2.", tEn: "Enable XMP / EXPO in BIOS", dEn: "Unlock your RAM's full rated speed for a free FPS & smoothness boost." },
    { ico: "🖥️", tAr: "تأكد من تفعيل Hz الشاشة!", dAr: "الآلاف يشترون شاشة 144Hz أو 165Hz وتبقى على 60Hz! عدّلها من Display Settings → Advanced Display.", tEn: "Check Your Monitor Refresh Rate", dEn: "Don't stay stuck at 60Hz on a 144Hz+ monitor — switch it in Windows Display Settings." },
    { ico: "📶", tAr: "تحسين البينغ في الجزائر", dAr: "استعمل كابل Ethernet بدل Wi-Fi، جرّب DNS مثل 1.1.1.1، واختر سيرفرات Paris / Madrid / Frankfurt.", tEn: "Lower Ping in DZ / North Africa", dEn: "Use Ethernet over Wi-Fi, try 1.1.1.1 DNS, and pick Paris / Madrid / Frankfurt servers." },
    { ico: "🎮", tAr: "تحديث تعريفات كرت الشاشة", dAr: "حدّث تعريف NVIDIA / AMD كل شهر، وامسح التعريف القديم بـ DDU إذا لاحظت لاق غريب أو هبوط فريمات.", tEn: "Keep GPU Drivers Fresh", dEn: "Update NVIDIA / AMD drivers monthly and clean-install if stuttering starts." },
    { ico: "🔥", tAr: "راقب حرارة الجهاز", dAr: "الحرارة فوق 85°C تخلي المعالج يبطّئ نفسه (Thermal Throttling). نظّف الغبار كل 6 شهور وغيّر المعجون الحراري سنوياً.", tEn: "Watch CPU & GPU Temps", dEn: "Above 85°C causes throttling — clean dust every 6 months & repaste yearly." },
    { ico: "🛡️", tAr: "لا تقبل أي ملف أو رابط غريب!", dAr: "لا تحمل أبداً «برامج FPS Booster» أو ألعاب مكركة من روابط ديسكورد عشوائية — فعّل 2FA دائماً على حسابك!", tEn: "Stay Safe on Discord", dEn: "Never run random .exe 'FPS boosters' or shady links, and keep 2FA enabled!" },
    { ico: "🎧", tAr: "إعدادات الصوت للـ FPS", dAr: "أطفئ تأثيرات Windows Spatial الصوتية الزائدة وركّز على سماعة Stereo نقية لسماع خطوات الأعداء بوضوح.", tEn: "Clean Stereo Audio for FPS", dEn: "Disable muddy virtual enhancements for crisp enemy footstep direction." },
    { ico: "⚙️", tAr: "إطفاء برامج الخلفية", dAr: "أوقف Startup Apps اللي ما تحتاجها (Task Manager → Startup) وفعّل Game Mode في Windows.", tEn: "Trim Startup Background Apps", dEn: "Disable unneeded startup apps in Task Manager and enable Windows Game Mode." },
    { ico: "💾", tAr: "ثبّت الألعاب على SSD / NVMe", dAr: "الألعاب الحديثة مثل Warzone وRust تحتاج SSD — يقلّل وقت الدخول من دقائق إلى ثوانٍ!", tEn: "Install Games on SSD / NVMe", dEn: "Modern games load 5–10x faster and stutter far less on SSD than HDD." },
    { ico: "🧩", tAr: "Dual-Channel للرام دائماً", dAr: "2×8GB أسرع بوضوح من 1×16GB في كل الألعاب — تأكد أن الرام في الفتحتين 2 و4.", tEn: "Always Run Dual-Channel RAM", dEn: "2×8GB beats 1×16GB in gaming FPS — seat sticks in slots A2 & B2." },
    { ico: "🔌", tAr: "لا تقتصد أبداً في الباور سبلاي (PSU)", dAr: "خذ PSU موثوق 80+ Bronze/Gold على الأقل — يحمي الكرت والمعالج من تقلبات الكهرباء.", tEn: "Never Cheap Out on Your PSU", dEn: "A trusted 80+ Bronze/Gold PSU protects every component in your build." },
    { ico: "👀", tAr: "قاعدة 20-20-20 لصحة عينيك", dAr: "كل 20 دقيقة انظر لشيء بعيد لـ 20 ثانية — تحميك من الصداع وتخلي تركيزك أعلى في الرانك!", tEn: "20-20-20 Eye Care Rule", dEn: "Every 20 minutes look 20ft away for 20s to prevent fatigue & stay sharp." },
    { ico: "🔑", tAr: "احفظ أكواد استرجاع ديسكورد", dAr: "فعّل المصادقة الثنائية (2FA) واحفظ Backup Codes بعيداً حتى ما تخسر حسابك أبداً.", tEn: "Save Discord Backup Codes", dEn: "Enable 2FA and store recovery codes offline so you never lose your account." },
    { ico: "🖱️", tAr: "أطفئ Mouse Acceleration", dAr: "من إعدادات الماوس في Windows أطفئ Enhance pointer precision باش يتحسّن ذاكرة عضلات الأيم!", tEn: "Disable Mouse Acceleration", dEn: "Turn off 'Enhance pointer precision' in Windows for consistent muscle memory." },
    { ico: "⚡", tAr: "خطة الطاقة High Performance", dAr: "اختر High Performance في Power Options لتجنب هبوط تردد المعالج فجأة وسط الفايت.", tEn: "High Performance Power Plan", dEn: "Keep Windows on High/Ultimate Performance so CPU clocks stay steady mid-fight." },
    { ico: "🧹", tAr: "فحص المهام قبل البث أو البطولة", dAr: "أغلق تبويبات المتصفح الثقيلة وتحديثات Steam/Windows الخلفية لتثبيت الـ FPS والبينغ.", tEn: "Pre-Match Clean Checklist", dEn: "Pause background Steam downloads and heavy browser tabs before ranked or streaming." },
    { ico: "🌡️", tAr: "تدفق الهواء في الكيسة (Airflow)", dAr: "مراوح أمامية تُدخل الهواء البارد + خلفية/علوية تُخرج الساخن تعطي فرقاً حتى 10°C!", tEn: "Balanced Case Airflow", dEn: "Front intake fans + rear/top exhaust drop GPU/CPU temps by up to 10°C." },
    { ico: "🔊", tAr: "معدل المايك في ديسكورد (Krisp)", dAr: "فعّل إلغاء الضوضاء Krisp واستخدم Push-to-Talk أو حساسية دقيقة في الرومات المزدحمة.", tEn: "Crisp Discord Mic Tuning", dEn: "Enable Krisp noise suppression and proper input sensitivity so teammates hear clearly." },
  ];

  const I18N = {
    ar: {
      pageTitle: "التجميعات، السيت أب ونصائح المحترفين — ECLIPSE EC 🌑",
      navHome: "🏠 الرئيسية", navDl: "⬇️ التحميلات", navMedia: "🎬 الميديا", navLive: "🔴 اللايفات", navSetups: "🖥️ التجميعات", navTools: "🌐 المواقع", navJoin: "دخول الديسكورد",
      navToolsPage: "🌐 مكتبة المواقع والأدوات (36)", navToolsSub: "6 أقسام: أمان، AI، تعلّم، بثوث، قيمنق وإضافات",
      dockHome: "الرئيسية", dockDl: "الألعاب", dockMedia: "الميديا", dockSetups: "التجميعات", dockTools: "المواقع", dockLive: "اللايفات",
      heroTag: "🖥️ PC Builds • Mobile Setups • Pro Tips", heroTitle: "ركن التجميعات ونصائح المحترفين",
      heroSub: "شارك مواصفات جهازك أو سيت أب الموبايل مع السكواد، انسخ بطاقتك الجاهزة لديسكورد، واحسب التوافق وإعدادات OBS ورفع الـ FPS!",
      shareBadge: "➕ شارك تجميعتك", shareTitle: "حط مواصفات جهازك أو هاتفك هنا",
      shareSub: "تتحفظ تجميعتك في معرضك المحلي وتقدر تنسخها كبطاقة جاهزة ومرتّبة ترسلها في ديسكورد!",
      submitBtn: "🚀 أضف التجميعة للمعرض", fAll: "الكل",
      estBadge: "⚖️ PC Match Check", estTitle: "فاحص توازن التجميعة (CPU + GPU) وتقدير الأداء",
      estCpu: "مستوى المعالج (CPU)", estGpu: "مستوى الكرت (GPU)", estRes: "دقة الشاشة",
      tipsTag: "💡 PRO TIPS", tipsTitle: "نصائح ذهبية للاعبين، الـ FPS، والبينغ والحماية",
      tipsSub: "خلاصة مجرّبة ترفع أداء جهازك وتنقّص البينغ وتحمي حساباتك في ديسكورد.",
      copyCard: "📋 نسخ لديسكورد", del: "حذف",
    },
    en: {
      pageTitle: "PC Builds, Setups & Pro Tips — ECLIPSE EC 🌑",
      navHome: "🏠 Home", navDl: "⬇️ Downloads", navMedia: "🎬 Media", navLive: "🔴 Live", navSetups: "🖥️ Setups", navTools: "🌐 Websites", navJoin: "Join Discord",
      navToolsPage: "🌐 Pro Websites & Tools (36)", navToolsSub: "6 sections: Security, AI, Learning, Stream, Gaming & Exts",
      dockHome: "Home", dockDl: "Games", dockMedia: "Media", dockSetups: "Setups", dockTools: "Websites", dockLive: "Live",
      heroTag: "🖥️ PC Builds • Mobile Setups • Pro Tips", heroTitle: "Builds, Setups & Pro Tips Hub",
      heroSub: "Share your PC or mobile setup, copy a clean formatted card for Discord, check CPU/GPU balance & boost your FPS!",
      shareBadge: "➕ Share Your Setup", shareTitle: "Post Your PC or Phone Specs",
      shareSub: "Saved locally in your gallery with a one-click Discord share card!",
      submitBtn: "🚀 Add Setup to Gallery", fAll: "All",
      estBadge: "⚖️ PC Match Check", estTitle: "CPU + GPU Balance & Resolution Estimator",
      estCpu: "CPU Tier", estGpu: "GPU Tier", estRes: "Resolution",
      tipsTag: "💡 PRO TIPS", tipsTitle: "Golden Tips: FPS, Ping, Cooling & Safety",
      tipsSub: "Battle-tested tips to squeeze more frames, lower ping, and protect your accounts.",
      copyCard: "📋 Copy for Discord", del: "Remove",
    }
  };

  let lang = (() => { try { return localStorage.getItem("eclipse_lang") === "en" ? "en" : "ar"; } catch (_) { return "ar"; } })();
  let curCat = "all";

  const loadJson = (k, fb) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? fb; } catch (_) { return fb; } };
  const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
  let userSetups = loadJson("eclipse_user_setups", []);
  let likedIds = new Set(loadJson("eclipse_setup_likes", []));

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toast = (m) => window.__eclipseToast?.(m);

  async function copyTxt(t) {
    try { await navigator.clipboard.writeText(t); return; } catch (_) {}
    const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (_) {} document.body.removeChild(ta);
  }

  const PLAT_LBL = { pc: "🖥️ PC", laptop: "💻 Laptop", mobile: "📱 Mobile", console: "🎮 Console" };

  function renderSetups() {
    const grid = document.getElementById("setupsGrid");
    const cnt = document.getElementById("setupCountTxt");
    const d = I18N[lang];
    const all = [...userSetups, ...DEFAULT_SETUPS];
    const list = all.filter(s => curCat === "all" || s.plat === curCat);
    if (cnt) cnt.textContent = lang === "ar" ? `عرض ${list.length} تجميعة` : `Showing ${list.length} setup${list.length === 1 ? "" : "s"}`;

    grid.innerHTML = list.map(s => {
      const liked = likedIds.has(s.id);
      const fallbackImg = s.plat === "mobile" ? "assets/setups/mobile.webp" : (s.plat === "console" ? "assets/banner-downloads.webp" : "assets/setups/mid.webp");
      const thumbSrc = esc(s.img || fallbackImg);
      const dispOwner = lang === "en" && s.ownerEn ? s.ownerEn : s.owner;
      const dispMonitor = lang === "en" && s.monitorEn ? s.monitorEn : s.monitor;
      const dispNote = lang === "en" && s.noteEn ? s.noteEn : s.note;
      const badgeLabel = s.ref
        ? (lang === "ar" ? "📌 مقترحة" : "📌 Guide")
        : (lang === "ar" ? "👤 سيت أبك" : "👤 Yours");
      return `<article class="setup-card${s.ref ? " is-ref" : ""}">
        <div class="sc-img-wrap">
          <img src="${thumbSrc}" alt="${esc(dispOwner)}" loading="lazy" width="640" height="360" data-lightbox-src="${thumbSrc}" data-lightbox-title="${esc(dispOwner)}" data-lightbox-group="setup-cards" />
          <span class="sc-plat sc-plat-badge">${PLAT_LBL[s.plat] || s.plat} • ${badgeLabel}</span>
          <button type="button" class="sc-like sc-like-badge${liked ? " active" : ""}" data-like="${esc(s.id)}">${liked ? "❤️" : "🤍"}</button>
        </div>
        <h3>${esc(dispOwner)}</h3>
        <div class="sc-specs">
          <div><span>⚙️ CPU / Device</span><strong>${esc(s.cpu)}</strong></div>
          ${s.gpu ? `<div><span>🎮 GPU / RAM</span><strong>${esc(s.gpu)}</strong></div>` : ""}
          ${dispMonitor ? `<div><span>🖥️ Gear</span><strong>${esc(dispMonitor)}</strong></div>` : ""}
        </div>
        ${dispNote ? `<p class="sc-note">${esc(dispNote)}</p>` : ""}
        <div class="sc-actions">
          <button type="button" class="btn-kick-primary btn-sm-pill" data-copy="${esc(s.id)}">${d.copyCard}</button>
          ${!s.ref ? `<button type="button" class="mp-btn del" data-del="${esc(s.id)}">${d.del}</button>` : ""}
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("[data-like]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.like;
        if (likedIds.has(id)) likedIds.delete(id); else likedIds.add(id);
        saveJson("eclipse_setup_likes", [...likedIds]);
        renderSetups();
      });
    });
    grid.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const s = all.find(x => x.id === btn.dataset.copy);
        if (!s) return;
        const txt = `🖥️ **${s.owner}** (${PLAT_LBL[s.plat] || s.plat})\n• **CPU/Device:** ${s.cpu}\n${s.gpu ? `• **GPU/RAM:** ${s.gpu}\n` : ""}${s.monitor ? `• **Gear:** ${s.monitor}\n` : ""}${s.note ? `• **Notes:** ${s.note}\n` : ""}🌑 ECLIPSE EC • https://eclipse-ec.netlify.app/setups.html`;
        await copyTxt(txt);
        toast(lang === "ar" ? "✅ تم نسخ بطاقة التجميعة لديسكورد!" : "✅ Setup card copied for Discord!");
      });
    });
    grid.querySelectorAll("[data-del]").forEach(btn => {
      btn.addEventListener("click", () => {
        userSetups = userSetups.filter(x => x.id !== btn.dataset.del);
        saveJson("eclipse_user_setups", userSetups);
        renderSetups();
      });
    });
  }

  function renderTips() {
    const grid = document.getElementById("tipsGrid");
    if (!grid) return;
    grid.innerHTML = PRO_TIPS.map(t => `<article class="tip-card">
      <div class="tip-ico">${t.ico}</div>
      <h3>${lang === "ar" ? t.tAr : t.tEn}</h3>
      <p>${lang === "ar" ? t.dAr : t.dEn}</p>
    </article>`).join("");
  }

  function updateBottleneck() {
    const c = Number(document.getElementById("bnCpu")?.value || 2);
    const g = Number(document.getElementById("bnGpu")?.value || 2);
    const r = document.getElementById("bnRes")?.value || "1080p";
    const box = document.getElementById("bnResult");
    if (!box) return;
    const diff = g - c;
    let verdict, cls;
    if (Math.abs(diff) <= 0 || (r !== "1080p" && diff === 1)) {
      verdict = lang === "ar" ? "✅ توازن ممتاز! التجميعة متناسقة تماماً لدقة " + r : `✅ Great Balance! Perfect match for ${r}.`;
      cls = "ok";
    } else if (diff >= 2) {
      verdict = lang === "ar" ? "⚠️ عنق زجاجة من المعالج (CPU Bottleneck) — يُنصح بمعالج أقوى أو اللعب على 1440p." : "⚠️ CPU Bottleneck — upgrade CPU or step up to 1440p.";
      cls = "warn";
    } else if (diff <= -2) {
      verdict = lang === "ar" ? "⚠️ المعالج أقوى بكثير من الكرت (GPU Bottleneck) — ركّز على ترقية كرت الشاشة." : "⚠️ GPU Bottleneck — your CPU can handle a stronger GPU.";
      cls = "warn";
    } else {
      verdict = lang === "ar" ? "👍 توافق جيد جداً ومناسب لمعظم الألعاب على " + r : `👍 Solid match for most games at ${r}.`;
      cls = "ok";
    }
    const fpsEst = (g === 1 ? "60–110" : g === 2 ? "120–200" : g === 3 ? "180–280" : "240–400+");
    const watts = 220 + c * 65 + g * 115;
    const psuRec = watts <= 480 ? "550W 80+ Bronze" : watts <= 600 ? "650W 80+ Gold" : watts <= 720 ? "750W 80+ Gold" : "850W+ 80+ Gold";
    box.className = `bn-result-box ${cls}`;
    box.innerHTML = `<strong>${verdict}</strong><span>🎮 ${lang === "ar" ? "الأداء التقديري:" : "Est. Esports FPS:"} <b>${fpsEst} FPS</b> (${r}) • 🔌 ${lang === "ar" ? "الباور المقترح:" : "Rec. PSU:"} <b>${psuRec}</b></span>`;
  }

  function updateObsCalc() {
    const up = Math.max(1, Number(document.getElementById("obsUpload")?.value || 15));
    const res = document.getElementById("obsRes")?.value || "1080p60";
    const enc = document.getElementById("obsEnc")?.value || "nvenc";
    const box = document.getElementById("obsResult");
    if (!box) return;
    const cap = res === "1080p60" ? 8000 : res === "1080p30" ? 5500 : res === "720p60" ? 5000 : 3000;
    // Leave ~30% upload headroom for game ping stability
    const maxSafe = Math.max(1800, Math.floor(up * 1000 * 0.7));
    const bitrate = Math.min(cap, maxSafe);
    const actualRes = maxSafe < 2800 ? "720p30" : maxSafe < 4200 && res === "1080p60" ? "720p60" : res;
    const encTxt = enc === "nvenc" ? "NVENC H.264 (Preset P5)" : enc === "amd" ? "AMD HW H.264" : "x264 (veryfast)";
    const warn = bitrate < 3500;
    box.className = `bn-result-box ${warn ? "warn" : "ok"}`;
    box.innerHTML = `<strong>${warn ? (lang === "ar" ? "⚠️ سرعة الرفع محدودة — يُنصح بدقة 720p حتى لا يرتفع البينغ" : "⚠️ Limited upload — 720p keeps game ping stable") : (lang === "ar" ? "✅ إعدادات Kick / TikTok المثالية لبث ناعم:" : "✅ Ideal Kick / TikTok OBS Settings:")}</strong><span>📊 Bitrate: <b>${bitrate} kbps</b> (CBR • Keyframe 2s) • 🎬 <b>${actualRes}</b> • ⚙️ <b>${encTxt}</b> • Audio: <b>160 kbps</b></span>`;
  }

  function applyLang() {
    const d = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = d.pageTitle;
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "AR";
    document.querySelectorAll("[data-st-i18n]").forEach(el => {
      const k = el.getAttribute("data-st-i18n");
      if (d[k]) el.textContent = d[k];
    });
    renderSetups();
    renderTips();
    updateBottleneck();
    updateObsCalc();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLang();
    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("eclipse_lang", lang); } catch (_) {}
      applyLang();
    });
    document.querySelectorAll("[data-st-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-st-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        curCat = btn.dataset.stCat;
        renderSetups();
      });
    });
    ["bnCpu", "bnGpu", "bnRes"].forEach(id => document.getElementById(id)?.addEventListener("change", updateBottleneck));
    ["obsUpload", "obsRes", "obsEnc"].forEach(id => document.getElementById(id)?.addEventListener("input", updateObsCalc));
    ["obsRes", "obsEnc"].forEach(id => document.getElementById(id)?.addEventListener("change", updateObsCalc));
    document.getElementById("setupForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const s = {
        id: "u_" + Date.now(), ref: false, likes: 0,
        owner: document.getElementById("stOwner").value.trim(),
        plat: document.getElementById("stPlat").value,
        cpu: document.getElementById("stCpu").value.trim(),
        gpu: document.getElementById("stGpu").value.trim(),
        monitor: document.getElementById("stMonitor").value.trim(),
        note: document.getElementById("stNote").value.trim(),
      };
      if (!s.owner || !s.cpu) return;
      userSetups.unshift(s);
      saveJson("eclipse_user_setups", userSetups);
      e.target.reset();
      window.__eclipseConfetti?.();
      toast(lang === "ar" ? "🚀 تمت إضافة تجميعتك بنجاح!" : "🚀 Setup added to gallery!");
      renderSetups();
    });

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
