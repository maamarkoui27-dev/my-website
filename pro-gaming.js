// ECLIPSE EC — Pro Esports Lab: Countdown, Reflex Test, Team Splitter & XP Calculator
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

  // ---- 1. Next Friday 21:00 DZ (UTC+1) Watch Party / Event Countdown ----
  function getNextEventTime() {
    // UTC+1 -> Friday 21:00 DZ == Friday 20:00 UTC
    const now = new Date();
    const target = new Date(now);
    const day = target.getUTCDay(); // 5 = Friday
    let daysUntil = (5 - day + 7) % 7;
    target.setUTCDate(target.getUTCDate() + daysUntil);
    target.setUTCHours(20, 0, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target.setUTCDate(target.getUTCDate() + 7);
    }
    return target;
  }

  function initCountdown() {
    const dEl = document.getElementById("cdDays");
    if (!dEl) return;
    const hEl = document.getElementById("cdHours");
    const mEl = document.getElementById("cdMins");
    const sEl = document.getElementById("cdSecs");
    const pad = (n) => String(n).padStart(2, "0");

    function tick() {
      const diff = Math.max(0, getNextEventTime().getTime() - Date.now());
      const days = Math.floor(diff / 86400000);
      const hrs = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      dEl.textContent = pad(days);
      hEl.textContent = pad(hrs);
      mEl.textContent = pad(mins);
      sEl.textContent = pad(secs);
    }
    tick();
    setInterval(tick, 1000);

    document.getElementById("cdCalendarBtn")?.addEventListener("click", () => {
      const start = getNextEventTime();
      const end = new Date(start.getTime() + 2 * 3600000);
      const fmt = (dt) => dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ECLIPSE EC//Event//AR",
        "BEGIN:VEVENT",
        `DTSTART:${fmt(start)}`,
        `DTEND:${fmt(end)}`,
        "SUMMARY:ECLIPSE EC — Weekend Event & Watch Party",
        "DESCRIPTION:Join https://discord.gg/Xsfa9tuRNf • Live on https://kick.com/steexff",
        "LOCATION:Discord ECLIPSE EC (Event Hall / Watch Party)",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "eclipse-ec-event.ics";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast(isEn() ? "📅 Event added (.ics downloaded)!" : "📅 تم تحميل تذكير الفعالية للتقويم!");
    });
  }

  // ---- 2. Reaction / Reflex Speed Tester ----
  function getReflexRank(ms) {
    if (ms < 190) return { lbl: isEn() ? "👑 ECLIPSE GOD" : "👑 ملك إكليبس", col: "#facc15" };
    if (ms < 230) return { lbl: isEn() ? "💎 Radiant / Apex" : "💎 راديانت", col: "#22d3ee" };
    if (ms < 270) return { lbl: isEn() ? "🔥 Pro Gamer" : "🔥 محترف", col: "#53fc18" };
    if (ms < 330) return { lbl: isEn() ? "⚔️ Solid" : "⚔️ ممتاز", col: "#a78bfa" };
    return { lbl: isEn() ? "🐢 Warm Up!" : "🐢 سخّن شوية!", col: "#f87171" };
  }

  function initReflex() {
    const pad = document.getElementById("reflexPad");
    if (!pad) return;
    const msgEl = document.getElementById("reflexMsg");
    const lastEl = document.getElementById("reflexLast");
    const bestEl = document.getElementById("reflexBest");
    const rankEl = document.getElementById("reflexRank");
    const flexBtn = document.getElementById("reflexFlexBtn");

    let state = "idle"; // idle | wait | go
    let timer = 0, t0 = 0;
    let best = Number(localStorage.getItem("eclipse_reflex_best") || 0) || null;
    let last = null;

    function paintBest() {
      if (bestEl) bestEl.textContent = best ? `${best} ms` : "—";
      if (rankEl && (last || best)) {
        const r = getReflexRank(best || last);
        rankEl.textContent = r.lbl;
        rankEl.style.color = r.col;
      }
    }
    paintBest();

    function startWait() {
      clearTimeout(timer);
      state = "wait";
      pad.className = "reflex-pad is-wait";
      msgEl.textContent = isEn() ? "Wait for GREEN..." : "استنّى اللون الأخضر...";
      const delay = 1400 + Math.random() * 2600;
      timer = setTimeout(() => {
        state = "go";
        t0 = performance.now();
        pad.className = "reflex-pad is-go";
        msgEl.textContent = isEn() ? "CLICK NOW!!" : "اضغط الآن!!";
      }, delay);
    }

    pad.addEventListener("pointerdown", () => {
      if (state === "idle") {
        startWait();
      } else if (state === "wait") {
        clearTimeout(timer);
        state = "idle";
        pad.className = "reflex-pad is-early";
        msgEl.textContent = isEn() ? "Too early! Tap to retry" : "استعجلت! اضغط للمحاولة مجدداً";
      } else if (state === "go") {
        const ms = Math.round(performance.now() - t0);
        last = ms;
        state = "idle";
        pad.className = "reflex-pad is-done";
        msgEl.textContent = isEn() ? `⚡ ${ms} ms! Tap to beat it` : `⚡ ${ms} ms! اضغط لتكسر رقمك`;
        if (lastEl) lastEl.textContent = `${ms} ms`;
        if (!best || ms < best) {
          best = ms;
          try { localStorage.setItem("eclipse_reflex_best", String(best)); } catch (_) {}
          try { navigator.vibrate?.([15, 25, 15]); } catch (_) {}
        }
        paintBest();
      }
    });

    flexBtn?.addEventListener("click", async () => {
      const score = best || last;
      if (!score) {
        toast(isEn() ? "Play once first!" : "جرّب الاختبار مرة وحدة قبل!");
        return;
      }
      const r = getReflexRank(score);
      const txt = isEn()
        ? `⚡ My ECLIPSE EC Reflex Score: **${score} ms** (${r.lbl}) — Can you beat me? https://eclipse-ec.netlify.app/#esports-lab`
        : `⚡ رقمي في اختبار سرعة رد الفعل على موقع ECLIPSE EC: **${score} ms** (${r.lbl}) — تقدر تغلبني؟ https://eclipse-ec.netlify.app/#esports-lab`;
      await copyTxt(txt);
      toast(isEn() ? "✅ Flex message copied for Discord!" : "✅ تم نسخ رسالتك باش تبعثها في ديسكورد!");
    });
  }

  // ---- 3. Squad Randomizer / Team Divider (2v2 / 3v3 / 5v5) ----
  function initTeamSplitter() {
    const btn = document.getElementById("splitTeamsBtn");
    if (!btn) return;
    const input = document.getElementById("teamPlayersInput");
    const out = document.getElementById("teamSplitResult");
    const copyBtn = document.getElementById("copyTeamsBtn");
    let lastCard = "";

    btn.addEventListener("click", () => {
      const raw = (input?.value || "").split(/[\n,،]+/).map(s => s.trim()).filter(Boolean);
      if (raw.length < 2) {
        toast(isEn() ? "Enter at least 2 player names!" : "اكتب اسمين على الأقل!");
        return;
      }
      // Fisher-Yates shuffle
      const arr = [...raw];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      const mid = Math.ceil(arr.length / 2);
      const teamA = arr.slice(0, mid);
      const teamB = arr.slice(mid);

      out.hidden = false;
      out.innerHTML = `
        <div class="ts-team team-a"><strong>🟣 Team Eclipse (${teamA.length})</strong><ul>${teamA.map(p => `<li>${p.replace(/</g, "&lt;")}</li>`).join("")}</ul></div>
        <div class="ts-vs">VS</div>
        <div class="ts-team team-b"><strong>🟡 Team Shadow (${teamB.length})</strong><ul>${teamB.map(p => `<li>${p.replace(/</g, "&lt;")}</li>`).join("")}</ul></div>
      `;
      lastCard = `⚔️ **ECLIPSE EC — Custom Match**\n🟣 **Team Eclipse:** ${teamA.join(" • ")}\n🟡 **Team Shadow:** ${teamB.join(" • ")}\n🎮 Good Luck!`;
      if (copyBtn) copyBtn.hidden = false;
    });

    copyBtn?.addEventListener("click", async () => {
      if (!lastCard) return;
      await copyTxt(lastCard);
      toast(isEn() ? "✅ Match lineup copied for Discord!" : "✅ تم نسخ تشكيلة الفريقين لديسكورد!");
    });
  }

  // ---- 4. Server Rank & XP Calculator (Lv 0 → 50) ----
  const RANK_MILESTONES = [
    { lv: 5, nameAr: "🟢 نشيط (Active)", nameEn: "🟢 Active" },
    { lv: 15, nameAr: "🔵 مجتمع (Community)", nameEn: "🔵 Community" },
    { lv: 30, nameAr: "🌑 إكليبس (ECLIPSE)", nameEn: "🌑 ECLIPSE" },
    { lv: 50, nameAr: "🏆 النخبة (ELITE)", nameEn: "🏆 ELITE" },
  ];

  const LURKR_DEFAULT_CURVE = [150, -100, 50]; // Lurkr default: 50n² - 100n + 150

  function getLurkrConfig() {
    const lc = window.ECLIPSE_GUILD_DATA?.lurkrConfig || {};
    const curve = Array.isArray(lc.xpCurve) && lc.xpCurve.length >= 2 ? lc.xpCurve : LURKR_DEFAULT_CURVE;
    const xpMin = Number(lc.xpPerMessageMin) > 0 ? Number(lc.xpPerMessageMin) : 15;
    const xpMax = Number(lc.xpPerMessageMax) >= xpMin ? Number(lc.xpPerMessageMax) : 40;
    const mult = Number(lc.xpGlobalMultiplier) > 0 ? Number(lc.xpGlobalMultiplier) : 1;
    const intervalSec = Math.max(10, Math.round((Number(lc.xpGainInterval) || 60000) / 1000));
    return {
      source: lc.source || "lurkr-formula",
      curve,
      xpMin,
      xpMax,
      mult,
      avgXpPerMsg: ((xpMin + xpMax) / 2) * mult,
      intervalSec,
    };
  }

  function lurkrStepXp(levelN, curve) {
    // Official Lurkr curve formula: sum(coefficient_i * n^i), rounded and clamped to 0..2147483647
    const n = Math.max(1, Math.floor(levelN));
    let sum = 0;
    for (let i = 0; i < curve.length; i++) {
      sum += Number(curve[i] || 0) * Math.pow(n, i);
    }
    return Math.max(1, Math.min(2147483647, Math.round(sum)));
  }

  function totalLurkrXpForLevel(lv, curve) {
    let sum = 0;
    for (let n = 1; n <= lv; n++) sum += lurkrStepXp(n, curve);
    return sum;
  }

  function formatCurveExpr(curve) {
    const terms = [];
    for (let i = curve.length - 1; i >= 0; i--) {
      const c = Number(curve[i] || 0);
      if (!c) continue;
      const absC = Math.abs(c);
      const sign = terms.length === 0 ? (c < 0 ? "−" : "") : (c < 0 ? " − " : " + ");
      const vPart = i === 0 ? String(absC) : i === 1 ? `${absC === 1 ? "" : absC}n` : `${absC === 1 ? "" : absC}n${i === 2 ? "²" : `^${i}`}`;
      terms.push(`${sign}${vPart}`);
    }
    return terms.join("") || "50n² − 100n + 150";
  }

  function initXpCalc() {
    const cur = document.getElementById("xpCurLv");
    const tgt = document.getElementById("xpTgtLv");
    const msg = document.getElementById("xpMsgsDay");
    if (!cur || !tgt || !msg) return;
    const outXp = document.getElementById("xpNeededVal");
    const outMsgs = document.getElementById("xpMsgsVal");
    const outDays = document.getElementById("xpDaysVal");
    const bar = document.getElementById("xpCalcBar");
    const badge = document.getElementById("xpTargetBadge");
    const hintEl = document.getElementById("xpFormulaHint");

    function recalc() {
      const lc = getLurkrConfig();
      const c = Math.max(0, Math.min(49, Number(cur.value) || 0));
      const t = Math.max(c + 1, Math.min(50, Number(tgt.value) || 30));
      const perDay = Math.max(5, Math.min(500, Number(msg.value) || 40));
      const curTot = totalLurkrXpForLevel(c, lc.curve);
      const tgtTot = totalLurkrXpForLevel(t, lc.curve);
      const needXp = Math.max(0, tgtTot - curTot);
      const needMsgs = Math.ceil(needXp / Math.max(1, lc.avgXpPerMsg));
      const days = Math.max(1, Math.ceil(needMsgs / perDay));

      if (outXp) outXp.textContent = needXp.toLocaleString();
      if (outMsgs) outMsgs.textContent = `~${needMsgs.toLocaleString()}`;
      if (outDays) outDays.textContent = isEn() ? `~${days}d` : `~${days} يوم`;
      const pct = tgtTot > 0 ? Math.min(100, Math.round((curTot / tgtTot) * 100)) : 0;
      if (bar) bar.style.width = `${pct}%`;
      if (badge) {
        const hit = [...RANK_MILESTONES].reverse().find(m => t >= m.lv);
        badge.textContent = hit ? (isEn() ? hit.nameEn : hit.nameAr) : `Lv.${t}`;
      }
      if (hintEl) {
        const expr = formatCurveExpr(lc.curve);
        const avgStr = Number.isInteger(lc.avgXpPerMsg) ? String(lc.avgXpPerMsg) : lc.avgXpPerMsg.toFixed(1);
        const srcTag = lc.source === "lurkr-api" ? (isEn() ? "Lurkr Live" : "Lurkr مباشر") : "Lurkr";
        hintEl.textContent = isEn()
          ? `📐 ${srcTag}: ${expr} • ~${avgStr} XP/msg (${lc.xpMin}–${lc.xpMax}, ${lc.intervalSec}s cd)`
          : `📐 معادلة ${srcTag}: ${expr} • ~${avgStr} XP/رسالة (${lc.xpMin}–${lc.xpMax}، كل ${lc.intervalSec}ث)`;
      }
    }
    [cur, tgt, msg].forEach(el => el.addEventListener("input", recalc));
    window.addEventListener("eclipse:guildmeta", recalc);
    recalc();
    window.__syncXpCalc = recalc;
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCountdown();
    initReflex();
    initTeamSplitter();
    initXpCalc();
  });
})();
