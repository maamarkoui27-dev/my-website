// ECLIPSE EC — Top-Site Features: Tournament Bracket, eDPI/Sens Converter, QR Modal, Confetti & Section Dots
(function () {
  const isEn = () => document.documentElement.lang === "en";
  const toast = (m) => window.__eclipseToast?.(m);

  async function copyTxt(t) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(t);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return true;
  }

  // ---- 1. Lightweight Confetti Burst (zero dependencies) ----
  window.__eclipseConfetti = function () {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.className = "confetti-canvas";
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const w = c.width = window.innerWidth;
    const h = c.height = window.innerHeight;
    const colors = ["#8b5cf6", "#53fc18", "#06b6d4", "#f59e0b", "#ec4899", "#f8fafc"];
    const parts = Array.from({ length: 85 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * 140,
      y: h * 0.45,
      vx: (Math.random() - 0.5) * 13,
      vy: -(Math.random() * 11 + 4),
      sz: Math.random() * 7 + 4,
      col: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12,
    }));
    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, w, h);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.34; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.col;
        ctx.globalAlpha = Math.max(0, 1 - frame / 95);
        ctx.fillRect(-p.sz / 2, -p.sz / 2, p.sz, p.sz * 0.65);
        ctx.restore();
      });
      frame++;
      if (frame < 95) requestAnimationFrame(step);
      else c.remove();
    }
    requestAnimationFrame(step);
  };

  // ---- 2. Interactive Single-Elimination Tournament Bracket (4 or 8 teams) ----
  function initBracket() {
    const genBtn = document.getElementById("bkGenBtn");
    const board = document.getElementById("bkBoard");
    if (!genBtn || !board) return;
    const input = document.getElementById("bkInput");
    const copyBtn = document.getElementById("bkCopyBtn");
    const champBox = document.getElementById("bkChamp");

    let rounds = []; // rounds[r][matchIdx] = [a, b, winner]

    function buildFromNames(raw) {
      const list = raw.split(/[\n,،]+/).map(s => s.trim()).filter(Boolean);
      const size = list.length >= 6 ? 8 : 4;
      const arr = list.slice(0, size);
      while (arr.length < size) arr.push(`BYE #${arr.length + 1}`);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      rounds = [];
      const r0 = [];
      for (let i = 0; i < size; i += 2) r0.push([arr[i], arr[i + 1], null]);
      rounds.push(r0);
      let count = size / 2;
      while (count >= 2) {
        count /= 2;
        rounds.push(Array.from({ length: count }, () => ["TBD", "TBD", null]));
      }
      if (champBox) { champBox.hidden = true; champBox.textContent = ""; }
      if (copyBtn) copyBtn.hidden = false;
      render();
    }

    function pickWinner(rIdx, mIdx, slot) {
      const match = rounds[rIdx][mIdx];
      const winner = match[slot];
      if (!winner || winner === "TBD") return;
      match[2] = winner;
      if (rIdx + 1 < rounds.length) {
        const nextM = Math.floor(mIdx / 2);
        const nextS = mIdx % 2;
        rounds[rIdx + 1][nextM][nextS] = winner;
        rounds[rIdx + 1][nextM][2] = null;
        // Clear downstream rounds if changed
        for (let rr = rIdx + 2; rr < rounds.length; rr++) {
          rounds[rr].forEach(m => { m[2] = null; });
        }
        if (champBox) champBox.hidden = true;
      } else {
        if (champBox) {
          champBox.hidden = false;
          champBox.textContent = `🏆 ${isEn() ? "Champion:" : "البطل:"} ${winner}!`;
        }
        window.__eclipseConfetti?.();
      }
      render();
    }

    function render() {
      board.innerHTML = "";
      rounds.forEach((rMatches, rIdx) => {
        const col = document.createElement("div");
        col.className = "bk-round";
        const lbl = rIdx === rounds.length - 1
          ? (isEn() ? "🏆 Final" : "🏆 النهائي")
          : rIdx === rounds.length - 2
            ? (isEn() ? "Semifinals" : "نصف النهائي")
            : (isEn() ? "Quarterfinals" : "ربع النهائي");
        col.innerHTML = `<div class="bk-r-title">${lbl}</div>`;
        rMatches.forEach((m, mIdx) => {
          const card = document.createElement("div");
          card.className = "bk-match";
          [0, 1].forEach(s => {
            const name = m[s];
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "bk-slot" + (m[2] === name && name !== "TBD" ? " is-win" : "") + (m[2] && m[2] !== name ? " is-lose" : "");
            btn.textContent = name;
            btn.disabled = name === "TBD";
            btn.addEventListener("click", () => pickWinner(rIdx, mIdx, s));
            card.appendChild(btn);
          });
          col.appendChild(card);
        });
        board.appendChild(col);
      });
    }

    genBtn.addEventListener("click", () => {
      const val = (input?.value || "").trim() || "Team Eclipse, Team Shadow, Phoenix DZ, Viper Squad";
      buildFromNames(val);
    });

    copyBtn?.addEventListener("click", async () => {
      const lines = ["🏆 **ECLIPSE EC — Tournament Bracket**"];
      rounds.forEach((r, i) => {
        const tag = i === rounds.length - 1 ? "FINAL" : `R${i + 1}`;
        r.forEach(m => lines.push(`• [${tag}] ${m[0]} vs ${m[1]}${m[2] ? ` → **${m[2]}** ✅` : ""}`));
      });
      await copyTxt(lines.join("\n"));
      toast(isEn() ? "✅ Bracket copied for Discord!" : "✅ تم نسخ جدول البطولة لديسكورد!");
    });
  }

  // ---- 3. Pro Gaming Sensitivity & eDPI Converter ----
  const YAWS = {
    valorant: { name: "Valorant", yaw: 0.07 },
    cs2: { name: "CS2", yaw: 0.022 },
    apex: { name: "Apex Legends", yaw: 0.022 },
    overwatch: { name: "Overwatch 2", yaw: 0.0066 },
    fortnite: { name: "Fortnite (%)", yaw: 0.005555 },
    cod: { name: "COD / Warzone", yaw: 0.0066 },
  };

  function initSensConverter() {
    const dpiEl = document.getElementById("sensDpi");
    const valEl = document.getElementById("sensVal");
    const fromEl = document.getElementById("sensFrom");
    const toEl = document.getElementById("sensTo");
    const outEl = document.getElementById("sensOutVal");
    const edpiEl = document.getElementById("sensEdpiVal");
    const cmEl = document.getElementById("sensCmVal");
    if (!dpiEl || !valEl || !fromEl || !toEl || !outEl) return;

    function recalc() {
      const dpi = Math.max(50, Math.min(32000, Number(dpiEl.value) || 800));
      const sens = Math.max(0.001, Number(valEl.value) || 0.35);
      const fromYaw = YAWS[fromEl.value]?.yaw || 0.07;
      const toYaw = YAWS[toEl.value]?.yaw || 0.022;
      const degPerCount = sens * fromYaw;
      const targetSens = degPerCount / toYaw;
      const cm360 = (360 / (degPerCount * dpi)) * 2.54;
      const edpi = Math.round(dpi * sens * 10) / 10;

      outEl.textContent = targetSens.toFixed(fromEl.value === "fortnite" || toEl.value === "fortnite" ? 2 : 3);
      if (edpiEl) edpiEl.textContent = String(edpi);
      if (cmEl) cmEl.textContent = `${cm360.toFixed(1)} cm`;
    }

    [dpiEl, valEl, fromEl, toEl].forEach(el => el.addEventListener("input", recalc));
    recalc();

    document.getElementById("sensCopyBtn")?.addEventListener("click", async () => {
      const txt = `🎯 ${YAWS[fromEl.value].name} (${valEl.value} @ ${dpiEl.value} DPI) → ${YAWS[toEl.value].name}: **${outEl.textContent}** (${cmEl?.textContent}/360°)`;
      await copyTxt(txt);
      toast(isEn() ? "✅ Sensitivity copied!" : "✅ تم نسخ الحساسية!");
    });
  }

  // ---- 4. Global QR Code Modal (uses uploaded assets/eclipse-qr.png) ----
  let qrModal = null;
  function ensureQrModal() {
    if (qrModal) return;
    qrModal = document.createElement("div");
    qrModal.id = "qrModal";
    qrModal.className = "cmdk-backdrop";
    qrModal.hidden = true;
    qrModal.innerHTML = `
      <div class="qr-dialog" role="dialog" aria-modal="true" aria-label="QR Code">
        <button type="button" class="qr-close" id="qrCloseBtn" aria-label="Close">×</button>
        <div class="qr-badge">📱 SCAN ME</div>
        <h3>${isEn() ? "Scan with Your Phone" : "امسح الكود بهاتفك"}</h3>
        <div class="qr-frame">
          <img src="assets/eclipse-qr.png" alt="ECLIPSE EC QR Code" width="240" height="305" loading="eager" />
        </div>
        <p>${isEn() ? "Point your phone camera at this QR code to open instantly." : "وجّه كاميرا هاتفك نحو الرمز لفتحه مباشرة بسرعة."}</p>
        <div class="qr-actions">
          <a href="assets/eclipse-qr.png" download="eclipse-ec-qr.png" class="btn-kick-primary btn-sm-pill">⬇️ ${isEn() ? "Save QR" : "حفظ الصورة"}</a>
          <button type="button" class="btn-hero-secondary btn-sm-pill" id="qrCopySiteBtn">📋 ${isEn() ? "Copy Link" : "نسخ الرابط"}</button>
        </div>
      </div>
    `;
    document.body.appendChild(qrModal);
    qrModal.addEventListener("click", (e) => { if (e.target === qrModal) closeQr(); });
    qrModal.querySelector("#qrCloseBtn").addEventListener("click", closeQr);
    qrModal.querySelector("#qrCopySiteBtn").addEventListener("click", async () => {
      await copyTxt("https://discord.gg/Xsfa9tuRNf");
      toast(isEn() ? "✅ Discord invite copied!" : "✅ تم نسخ رابط الديسكورد!");
    });
  }
  function openQr() {
    ensureQrModal();
    qrModal.hidden = false;
    document.body.classList.add("cmdk-open");
  }
  function closeQr() {
    if (!qrModal) return;
    qrModal.hidden = true;
    document.body.classList.remove("cmdk-open");
  }
  window.__openEclipseQr = openQr;

  function wireQrTriggers() {
    document.querySelectorAll("[data-open-qr]").forEach(btn => {
      btn.addEventListener("click", openQr);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && qrModal && !qrModal.hidden) closeQr();
    });
  }

  // ---- 5. Desktop Floating Section Progress Dots ----
  function initSectionDots() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (sections.length < 4 || window.innerWidth < 1100) return;
    const nav = document.createElement("nav");
    nav.className = "section-dots";
    nav.setAttribute("aria-label", "Sections");
    sections.forEach(sec => {
      const a = document.createElement("a");
      a.href = `#${sec.id}`;
      a.className = "sdot";
      a.dataset.target = sec.id;
      const title = sec.querySelector("h2")?.textContent?.trim() || sec.id;
      a.title = title;
      a.setAttribute("aria-label", title);
      nav.appendChild(a);
    });
    document.body.appendChild(nav);

    if ("IntersectionObserver" in window) {
      const dots = nav.querySelectorAll(".sdot");
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            dots.forEach(d => d.classList.toggle("active", d.dataset.target === en.target.id));
          }
        });
      }, { rootMargin: "-40% 0px -45% 0px" });
      sections.forEach(s => io.observe(s));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initBracket();
    initSensConverter();
    wireQrTriggers();
    initSectionDots();
  });
})();
