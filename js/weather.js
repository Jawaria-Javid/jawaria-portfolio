/* =========================================================
   Weather effects: rain, sunny, winter (snow), autumn (leaves).
   Drawn on one full-screen canvas that ignores the pointer, so the
   page underneath stays fully usable. The choice is saved.
   ========================================================= */
(() => {
  "use strict";

  const canvas = document.getElementById("weatherFx");
  const btn = document.getElementById("weatherBtn");
  const menu = document.getElementById("weatherMenu");
  if (!canvas || !btn || !menu) return;

  // Animated effects are skipped entirely for people who ask for less motion.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.getElementById("weatherWrap").hidden = true;
    return;
  }

  const ctx = canvas.getContext("2d");
  const KEY = "jj_weather";
  const MODES = ["off", "rain", "sun", "snow", "leaves"];

  const svg = (body) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ICONS = {
    off: svg('<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 10.5 3.75 3.75 0 0 0 7 18z"/><path d="M4 4l16 16"/>'),
    rain: svg('<path d="M7 14h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 6.5 3.75 3.75 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
    snow: svg('<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>'),
    leaves: svg('<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19l8-8"/>'),
  };

  // Fill the icons into the button and the menu items.
  menu.querySelectorAll("button[data-weather]").forEach((b) => {
    b.insertAdjacentHTML("afterbegin", `<span class="wx-ico">${ICONS[b.dataset.weather]}</span>`);
  });

  let mode = "off", W = 0, H = 0, dpr = 1, raf = 0, last = 0, time = 0;
  let parts = [], splashes = [], glass = [];
  const rand = (a, b) => a + Math.random() * (b - a);
  const isDark = () => document.documentElement.dataset.theme === "dark";
  const scale = () => Math.min(1.6, Math.max(0.35, (W * H) / (1440 * 900)));

  const resize = () => {
    W = window.innerWidth; H = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  /* ---------- particle factories ---------- */
  const LEAF_COLORS = ["#d9622b", "#e8902f", "#c2410c", "#f2b33d", "#a8432a", "#c98a1a"];
  const make = {
    rain: (init) => ({ x: rand(-W * 0.2, W), y: init ? rand(-H, H) : rand(-80, -20), len: rand(14, 26), v: rand(900, 1300), w: rand(1, 1.6) }),
    snow: (init) => ({ x: rand(0, W), y: init ? rand(-H, H) : rand(-30, -5), r: rand(1.3, 4.2), v: rand(28, 75), ph: rand(0, 6.28), amp: rand(12, 40), sp: rand(0.6, 1.5) }),
    leaves: (init) => ({ x: rand(-40, W), y: init ? rand(-H, H) : rand(-60, -20), s: rand(8, 15), v: rand(45, 95), ph: rand(0, 6.28), amp: rand(30, 70), sp: rand(0.5, 1.2), rot: rand(0, 6.28), vr: rand(-2.2, 2.2), flip: rand(0, 6.28), c: LEAF_COLORS[(Math.random() * LEAF_COLORS.length) | 0] }),
    sun: () => ({ x: rand(0, W), y: rand(0, H), r: rand(1, 2.6), v: rand(6, 18), ph: rand(0, 6.28), sp: rand(0.4, 1.1) }),
  };
  const COUNT = { rain: 170, snow: 140, leaves: 34, sun: 45 };
  const makeGlassDrop = () => ({ x: rand(0, W), y: rand(0, H * 0.9), r: rand(2.5, 7), v: 0, wait: rand(0.5, 6), life: rand(6, 14) });

  const setup = () => {
    parts = []; splashes = []; glass = [];
    if (mode === "off") return;
    const n = Math.round(COUNT[mode] * scale());
    for (let i = 0; i < n; i++) parts.push(make[mode](true));
    if (mode === "rain") for (let i = 0; i < Math.round(26 * scale()); i++) glass.push(makeGlassDrop());
  };

  /* ---------- drawing ---------- */
  const drawRain = (dt) => {
    const dark = isDark();
    const wind = 0.16;
    ctx.strokeStyle = dark ? "rgba(185, 205, 255, 0.38)" : "rgba(90, 115, 160, 0.32)";
    ctx.lineCap = "round";
    parts.forEach((p, i) => {
      p.y += p.v * dt; p.x += p.v * wind * dt;
      ctx.lineWidth = p.w;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.len * wind, p.y - p.len); ctx.stroke();
      if (p.y > H) {
        if (Math.random() < 0.35) splashes.push({ x: p.x, y: H - rand(2, 10), age: 0 });
        parts[i] = make.rain(false);
      }
    });
    // Splashes where drops hit the bottom of the screen.
    ctx.lineWidth = 1;
    splashes = splashes.filter((s) => (s.age += dt) < 0.35);
    splashes.forEach((s) => {
      const k = s.age / 0.35;
      ctx.strokeStyle = dark ? `rgba(185, 205, 255, ${0.5 * (1 - k)})` : `rgba(90, 115, 160, ${0.45 * (1 - k)})`;
      ctx.beginPath(); ctx.ellipse(s.x, s.y, 2 + k * 9, 1 + k * 2.5, 0, Math.PI, 0); ctx.stroke();
    });
    // Water drops sitting on the "glass", now and then sliding down.
    glass.forEach((g, i) => {
      g.life -= dt;
      if (g.wait > 0) g.wait -= dt; else { g.v = Math.min(g.v + 260 * dt, 160); g.y += g.v * dt; }
      if (g.life <= 0 || g.y > H + 10) { glass[i] = makeGlassDrop(); return; }
      const a = Math.min(1, g.life);
      const grad = ctx.createRadialGradient(g.x - g.r * 0.35, g.y - g.r * 0.35, g.r * 0.1, g.x, g.y, g.r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${0.75 * a})`);
      grad.addColorStop(0.55, dark ? `rgba(160, 185, 230, ${0.22 * a})` : `rgba(140, 170, 210, ${0.25 * a})`);
      grad.addColorStop(1, dark ? `rgba(120, 150, 210, ${0.45 * a})` : `rgba(90, 120, 170, ${0.4 * a})`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.ellipse(g.x, g.y, g.r * 0.9, g.r, 0, 0, Math.PI * 2); ctx.fill();
    });
  };

  const drawSnow = (dt) => {
    const dark = isDark();
    parts.forEach((p, i) => {
      p.y += p.v * dt;
      const x = p.x + Math.sin(time * p.sp + p.ph) * p.amp;
      ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
      // On the light page, white flakes would vanish, so they get a soft blue-grey tint.
      ctx.fillStyle = dark ? "rgba(255, 255, 255, 0.85)" : "rgba(178, 198, 228, 0.85)";
      ctx.fill();
      if (p.y > H + 10) parts[i] = make.snow(false);
    });
  };

  const drawLeaves = (dt) => {
    parts.forEach((p, i) => {
      p.y += p.v * dt; p.rot += p.vr * dt; p.flip += dt * 2.4;
      const x = p.x + Math.sin(time * p.sp + p.ph) * p.amp;
      const s = p.s;
      ctx.save();
      ctx.translate(x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(p.flip)));
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.95, -s * 0.15, 0, s);
      ctx.quadraticCurveTo(-s * 0.95, -s * 0.15, 0, -s);
      ctx.fill();
      ctx.strokeStyle = "rgba(90, 40, 10, 0.45)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -s * 0.85); ctx.lineTo(0, s * 1.25); ctx.stroke();
      ctx.restore();
      if (p.y > H + 30) parts[i] = make.leaves(false);
    });
  };

  const drawSun = (dt) => {
    const k = isDark() ? 0.55 : 1;
    const cx = W * 0.9, cy = -H * 0.04, R = Math.max(W, H) * 0.75;
    // Warm glow from the top-right corner.
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    glow.addColorStop(0, `rgba(255, 224, 140, ${0.55 * k})`);
    glow.addColorStop(0.25, `rgba(255, 200, 120, ${0.22 * k})`);
    glow.addColorStop(1, "rgba(255, 200, 120, 0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    // Slowly turning rays.
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(time * 0.04);
    for (let i = 0; i < 14; i++) {
      ctx.rotate((Math.PI * 2) / 14);
      const g = ctx.createLinearGradient(0, 0, R, 0);
      g.addColorStop(0, `rgba(255, 230, 160, ${0.16 * k})`); g.addColorStop(1, "rgba(255, 230, 160, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R, -R * 0.045); ctx.lineTo(R, R * 0.045); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // Floating specks of light.
    parts.forEach((p, i) => {
      p.y -= p.v * dt; p.x += Math.sin(time * p.sp + p.ph) * 6 * dt;
      const a = (0.35 + 0.35 * Math.sin(time * p.sp * 2 + p.ph)) * k;
      ctx.fillStyle = `rgba(255, 200, 90, ${a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      if (p.y < -10) { parts[i] = make.sun(); parts[i].y = H + 5; }
    });
  };

  const DRAW = { rain: drawRain, snow: drawSnow, leaves: drawLeaves, sun: drawSun };

  const frame = (now) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now; time += dt;
    ctx.clearRect(0, 0, W, H);
    DRAW[mode](dt);
    raf = requestAnimationFrame(frame);
  };

  const start = () => { if (!raf && mode !== "off" && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  const setMode = (m, save) => {
    if (!MODES.includes(m)) m = "off";
    mode = m;
    stop();
    ctx.clearRect(0, 0, W, H);
    canvas.hidden = m === "off";
    setup();
    start();
    btn.innerHTML = ICONS[m];
    btn.classList.toggle("on", m !== "off");
    menu.querySelectorAll("button[data-weather]").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.weather === m)));
    if (save) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} }
  };

  /* ---------- menu ---------- */
  const setOpen = (open) => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-weather]");
    if (!b) return;
    setMode(b.dataset.weather, true);
    setOpen(false);
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#weatherBtn, #weatherMenu")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); setup(); }, 150);
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  resize();
  let saved = "off";
  try { saved = JSON.parse(localStorage.getItem(KEY)) || "off"; } catch {}
  setMode(saved, false);
})();
