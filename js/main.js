/* =========================================================
   Jawaria Javid — Portfolio interactions
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem("jj_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem("jj_" + k, JSON.stringify(v)); } catch {} },
  };
  const el = (tag, props = {}, children = []) => {
    const n = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    });
    [].concat(children).forEach((c) => c && n.append(c));
    return n;
  };

  /* ---------- Toast ---------- */
  let toastTimer;
  const toast = (msg) => {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  };

  /* ---------- Loader ---------- */
  window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("hide"), 500));
  setTimeout(() => $("#loader").classList.add("hide"), 3000); // safety

  /* ---------- Theme & accent ---------- */
  const hour = new Date().getHours();
  const savedTheme = store.get("theme", null);
  const initialTheme = savedTheme || "light";
  const applyTheme = (t) => {
    root.dataset.theme = t;
    $("#themeToggle").textContent = t === "dark" ? "☀️" : "🌙";
  };
  applyTheme(initialTheme);
  $("#themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    store.set("theme", next);
    toast(next === "dark" ? "Night mode on 🌙" : "Day mode on ☀️");
  });

  const applyAccent = (a) => {
    root.dataset.accent = a;
    $$(".dot").forEach((d) => d.classList.toggle("active", d.dataset.setAccent === a));
  };
  applyAccent(store.get("accent", "rose"));
  $$(".dot").forEach((d) =>
    d.addEventListener("click", () => {
      applyAccent(d.dataset.setAccent);
      store.set("accent", d.dataset.setAccent);
      toast(`Switched to ${d.title.toLowerCase()} 🎨`);
    })
  );

  /* ---------- Greeting (time-aware & returning visitor) ---------- */
  const visits = store.get("visits", 0) + 1;
  store.set("visits", visits);
  $("#visitCount").textContent = visits;
  const part = hour < 5 ? "Hello, night owl 🦉" : hour < 12 ? "Good morning ☀️" : hour < 17 ? "Good afternoon 🌼" : hour < 21 ? "Good evening 🌇" : "Good night 🌙";
  $("#greeting").textContent = visits > 1 ? `${part} — welcome back!` : part;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Typing effect ---------- */
  (function typer() {
    const target = $("#typed");
    const roles = PROFILE.roles;
    if (reduceMotion) { target.textContent = roles[0]; return; }
    let r = 0, i = 0, deleting = false;
    const tick = () => {
      const word = roles[r];
      target.textContent = word.slice(0, i);
      if (!deleting && i < word.length) i++;
      else if (deleting && i > 0) i--;
      else if (!deleting) { deleting = true; return setTimeout(tick, 1600); }
      else { deleting = false; r = (r + 1) % roles.length; }
      setTimeout(tick, deleting ? 40 : 85);
    };
    tick();
  })();

  /* ---------- Local time in Peshawar ---------- */
  const updateTime = () => {
    const now = new Date();
    const t = now.toLocaleTimeString("en-US", { timeZone: PROFILE.timezone, hour: "2-digit", minute: "2-digit" });
    const h = Number(now.toLocaleString("en-US", { timeZone: PROFILE.timezone, hour: "numeric", hour12: false }));
    const mood = h >= 23 || h < 7 ? "probably asleep 😴" : h < 9 ? "having chai ☕" : h < 17 ? "coding & studying 💻" : "winding down 🌙";
    $("#localTime").textContent = `${t} · ${mood}`;
  };
  updateTime();
  setInterval(updateTime, 30000);

  /* ---------- About ---------- */
  PROFILE.about.forEach((p) => $("#aboutText").append(el("p", { text: p })));

  /* ---------- Stats with counters ---------- */
  STATS.forEach((s) =>
    $("#stats").append(
      el("div", { class: "stat reveal" }, [
        el("div", { class: "icon", text: s.icon }),
        el("div", { class: "num", "data-count": s.value, text: "0" }),
        el("div", { class: "label", text: s.label }),
      ])
    )
  );
  const countUp = (n) => {
    const end = +n.dataset.count;
    if (reduceMotion) { n.textContent = end + (end > 1 ? "+" : ""); return; }
    const start = performance.now(), dur = 1000;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const cur = Math.max(1, Math.round(p * end));
      n.textContent = cur + (p === 1 && end > 1 ? "+" : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Skills ---------- */
  const skillTabs = $("#skillTabs"), skillGrid = $("#skillGrid");
  const allSkills = { category: "All", items: SKILLS.flatMap((c) => c.items) };
  const renderSkills = (cat) => {
    skillGrid.innerHTML = "";
    cat.items.forEach((s, i) => {
      const icon = s.logo
        ? el("img", { src: s.logo, alt: "", loading: "lazy" })
        : el("div", { class: "emoji", text: s.emoji });
      const card = el("div", { class: "skill" }, [icon, el("p", { text: s.name })]);
      card.style.animationDelay = i * 40 + "ms";
      skillGrid.append(card);
    });
  };
  [allSkills, ...SKILLS].forEach((cat, idx) => {
    const b = el("button", { class: "tab" + (idx === 0 ? " active" : ""), role: "tab", text: cat.category });
    b.addEventListener("click", () => {
      $$(".tab", skillTabs).forEach((t) => t.classList.remove("active"));
      b.classList.add("active");
      renderSkills(cat);
    });
    skillTabs.append(b);
  });
  renderSkills(allSkills);

  /* ---------- Timeline ---------- */
  const icons = { leadership: "🚀", education: "🎓", work: "💼", research: "📄", learning: "📚" };
  TIMELINE.forEach((t) => {
    $("#timeline").append(
      el("div", { class: "tl-item reveal", "data-icon": icons[t.type] || "✨" }, [
        el("div", { class: "tl-card" }, [
          el("div", { class: "tl-top" }, [
            el("img", { src: t.logo, alt: "", loading: "lazy" }),
            el("span", { class: "tl-date", text: t.date }),
          ]),
          el("h3", { text: t.title }),
          el("p", { class: "tl-org", text: t.org }),
          el("p", { class: "txt", text: t.text }),
          t.link ? el("a", { class: "tl-link", href: t.link, target: "_blank", rel: "noopener", text: "Visit " + t.link.replace(/^https?:\/\//, "") + " ↗" }) : null,
        ]),
      ])
    );
  });

  /* ---------- Projects ---------- */
  const projectGrid = $("#projectGrid"), projectFilters = $("#projectFilters");
  const renderProjects = (key) => {
    projectGrid.innerHTML = "";
    PROJECTS.filter((p) => key === "all" || p.category.split(" ").includes(key)).forEach((p, i) => {
      const card = el("button", { class: "project", type: "button", "aria-label": `Read more about ${p.title}` }, [
        el("span", { class: "badge", text: p.status }),
        el("span", { class: "project-emoji", text: p.emoji }),
        el("h3", { text: p.title }),
        el("p", { class: "sub", text: p.subtitle }),
        el("p", { class: "sum", text: p.summary }),
        el("div", { class: "tags" }, p.tags.map((t) => el("span", { class: "tag", text: t }))),
        el("span", { class: "more", text: "Read more →" }),
      ]);
      card.style.animationDelay = i * 70 + "ms";
      card.addEventListener("click", () => openProject(p));
      projectGrid.append(card);
    });
  };
  PROJECT_FILTERS.forEach((f, idx) => {
    const b = el("button", { class: "tab" + (idx === 0 ? " active" : ""), text: f.label });
    b.addEventListener("click", () => {
      $$(".tab", projectFilters).forEach((t) => t.classList.remove("active"));
      b.classList.add("active");
      renderProjects(f.key);
    });
    projectFilters.append(b);
  });
  renderProjects("all");

  /* ---------- Modals ---------- */
  let lastFocus = null;
  const openModal = (m) => { lastFocus = document.activeElement; m.classList.add("open"); m.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $(".modal-close", m).focus(); };
  const closeModal = (m) => { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  $$(".modal").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { $$(".modal.open").forEach(closeModal); if ($("#chat").classList.contains("open")) toggleChat(false); }
  });

  const openProject = (p) => {
    const body = $("#modalBody");
    body.innerHTML = "";
    body.append(
      el("span", { class: "project-emoji", text: p.emoji }),
      el("span", { class: "kicker", text: p.status }),
      el("h3", { text: p.title }),
      el("p", { class: "sub", text: p.subtitle, style: "color:var(--primary-dark)" }),
      el("ul", {}, p.details.map((d) => el("li", { text: d }))),
      el("div", { class: "tags" }, p.tags.map((t) => el("span", { class: "tag", text: t })))
    );
    openModal($("#projectModal"));
  };

  /* ---------- Certificates ---------- */
  CERTIFICATES.forEach((c) => {
    const links = el("div", { class: "cert-links" }, [
      el("a", { href: c.pdf, target: "_blank", rel: "noopener", text: "View PDF ↗" }),
      c.verify ? el("a", { href: c.verify, target: "_blank", rel: "noopener", text: "Verify ✓" }) : null,
    ]);
    const thumb = el("div", { class: "cert-thumb", role: "button", tabindex: "0", "aria-label": `Open ${c.title}` }, [
      el("img", { src: c.preview, alt: c.title, loading: "lazy" }),
    ]);
    const open = () => openLightbox(c);
    thumb.addEventListener("click", open);
    thumb.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    $("#certGrid").append(
      el("article", { class: "cert reveal" }, [
        thumb,
        el("div", { class: "cert-body" }, [
          el("img", { src: c.logo, alt: "", loading: "lazy" }),
          el("div", {}, [el("h4", { text: c.title }), el("p", { text: `${c.issuer} · ${c.date}` }), links]),
        ]),
      ])
    );
  });
  const openLightbox = (c) => {
    $("#lightboxImg").src = c.preview;
    $("#lightboxImg").alt = c.title;
    $("#lightboxTitle").textContent = c.title;
    const L = $("#lightboxLinks");
    L.innerHTML = "";
    L.append(el("a", { class: "btn btn-ghost", href: c.pdf, target: "_blank", rel: "noopener", text: "Open PDF" }));
    if (c.verify) L.append(el("a", { class: "btn btn-primary", href: c.verify, target: "_blank", rel: "noopener", text: "Verify on Coursera" }));
    openModal($("#lightbox"));
  };

  /* ---------- Hearts burst ---------- */
  const burst = (x, y, emojis = ["💖", "💗", "🌸", "✨", "🎀"], count = 14) => {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const s = el("span", { class: "sparkle", text: emojis[i % emojis.length] });
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 60 + Math.random() * 70;
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.fontSize = 14 + Math.random() * 12 + "px";
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      document.body.append(s);
      setTimeout(() => s.remove(), 900);
    }
  };
  $("#photoFrame").addEventListener("click", (e) => { burst(e.clientX, e.clientY); toast("Hi! Thanks for stopping by 💕"); });

  /* ---------- Cursor sparkle trail (desktop only) ---------- */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    let last = 0;
    document.addEventListener("mousemove", (e) => {
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      const s = el("span", { class: "sparkle", text: Math.random() > 0.5 ? "✦" : "·" });
      s.style.left = e.clientX + "px";
      s.style.top = e.clientY + "px";
      s.style.color = getComputedStyle(root).getPropertyValue("--primary");
      s.style.setProperty("--dx", (Math.random() - 0.5) * 30 + "px");
      s.style.setProperty("--dy", 20 + Math.random() * 20 + "px");
      document.body.append(s);
      setTimeout(() => s.remove(), 900);
    });
  }

  /* ---------- Floating petals canvas ---------- */
  (function petals() {
    if (reduceMotion) return;
    const c = $("#petals"), ctx = c.getContext("2d");
    let W, H, items = [];
    const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    const N = innerWidth < 600 ? 10 : 20;
    for (let i = 0; i < N; i++) items.push({ x: Math.random() * W, y: Math.random() * H, r: 4 + Math.random() * 6, s: 0.3 + Math.random() * 0.7, a: Math.random() * Math.PI * 2, w: 0.01 + Math.random() * 0.02 });
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const col = getComputedStyle(root).getPropertyValue("--primary").trim();
      ctx.fillStyle = col;
      items.forEach((p) => {
        p.y += p.s; p.a += p.w; p.x += Math.sin(p.a) * 0.6;
        if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
        ctx.save();
        ctx.globalAlpha = 0.18;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(draw);
    };
    draw();
  })();

  /* ---------- Guestbook ---------- */
  const defaultNotes = [
    { name: "Jiya", msg: "Welcome to my little corner of the internet! Leave a note 🌸", mood: "🎀", t: Date.now(), pinned: true },
  ];
  let notes = store.get("notes", null) || defaultNotes;
  let mood = "💖";
  const renderNotes = () => {
    const wall = $("#notesWall");
    wall.innerHTML = "";
    [...notes].reverse().forEach((n, idx) => {
      const realIdx = notes.length - 1 - idx;
      const card = el("div", { class: "note" }, [
        el("span", { class: "mood", text: n.mood }),
        el("p", { text: n.msg }),
        el("small", { text: `— ${n.name} · ${new Date(n.t).toLocaleDateString(undefined, { month: "short", day: "numeric" })}` }),
      ]);
      if (!n.pinned) {
        card.append(el("button", { class: "del", text: "remove", onclick: () => { notes.splice(realIdx, 1); store.set("notes", notes); renderNotes(); } }));
      }
      card.style.setProperty("--r", (idx % 2 ? 1.5 : -1.5) + "deg");
      card.style.animationDelay = idx * 60 + "ms";
      wall.append(card);
    });
  };
  renderNotes();
  $$("#moodPicker button").forEach((b) =>
    b.addEventListener("click", () => {
      $$("#moodPicker button").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      mood = b.dataset.mood;
    })
  );
  $("#noteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#noteName").value.trim(), msg = $("#noteMsg").value.trim();
    if (!name || !msg) return;
    notes.push({ name, msg, mood, t: Date.now() });
    store.set("notes", notes);
    renderNotes();
    e.target.reset();
    const r = e.target.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
    toast("Your note has been pinned 📌");
  });

  let love = store.get("love", 0);
  $("#loveCount").textContent = love;
  $("#loveBtn").addEventListener("click", (e) => {
    love++;
    store.set("love", love);
    $("#loveCount").textContent = love;
    burst(e.clientX, e.clientY, ["💗", "💖", "💕"], 8);
    if (love % 10 === 0) toast(`Wow, ${love} hearts! You're so sweet 🥹`);
  });

  /* ---------- Contact ---------- */
  $("#copyEmail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); toast("Email copied to clipboard 📋"); }
    catch { location.href = "mailto:" + PROFILE.email; }
  });
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cName").value.trim(), from = $("#cEmail").value.trim(), topic = $("#cTopic").value, msg = $("#cMsg").value.trim();
    const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name}\n${from}`);
    location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    toast("Opening your email app 💌");
  });

  /* ---------- Chat assistant ---------- */
  const chat = $("#chat"), chatBody = $("#chatBody");
  let chatStarted = false;
  const addMsg = (text, who) => {
    const m = el("div", { class: `msg ${who}`, text });
    chatBody.append(m);
    chatBody.scrollTop = chatBody.scrollHeight;
    return m;
  };
  const reply = (q) => {
    const lower = q.toLowerCase();
    const hit = BOT_REPLIES.find((r) => r.keys.some((k) => lower.includes(k)));
    const typing = addMsg("• • •", "bot typing");
    setTimeout(() => {
      typing.remove();
      addMsg(hit ? hit.answer : "Hmm, I'm not sure about that one 🙈 Try asking about skills, projects, research, internship, certificates or contact — or email Jawaria directly!", "bot");
    }, 650);
  };
  const toggleChat = (force) => {
    const open = force ?? !chat.classList.contains("open");
    chat.classList.toggle("open", open);
    chat.setAttribute("aria-hidden", String(!open));
    $("#chatFab").textContent = open ? "✕" : "💬";
    if (open && !chatStarted) { chatStarted = true; reply("hi"); }
    if (open) setTimeout(() => $("#chatText").focus(), 300);
  };
  $("#chatFab").addEventListener("click", () => toggleChat());
  $("#chatClose").addEventListener("click", () => toggleChat(false));
  $("#chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#chatText").value.trim();
    if (!q) return;
    addMsg(q, "user");
    $("#chatText").value = "";
    reply(q);
  });
  $$("#chatQuick button").forEach((b) => b.addEventListener("click", () => { addMsg(b.textContent, "user"); reply(b.textContent); }));

  /* ---------- Nav: burger, active link, scroll effects ---------- */
  const navLinks = $("#navLinks");
  $("#burger").addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    $("#burger").textContent = open ? "✕" : "☰";
  });
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => { navLinks.classList.remove("open"); $("#burger").textContent = "☰"; }));

  const sections = $$("main section[id]");
  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#scrollProgress").style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    $("#nav").classList.toggle("scrolled", y > 10);
    $("#toTop").classList.toggle("show", y > 600);
    let current = "";
    sections.forEach((s) => { if (y >= s.offsetTop - 120) current = s.id; });
    $$("a", navLinks).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("visible");
        const num = $(".num", en.target);
        if (num && !num.dataset.done) { num.dataset.done = 1; countUp(num); }
        io.unobserve(en.target);
      }),
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((r) => io.observe(r));

  /* ---------- Console hello ---------- */
  console.log("%c Hi there, fellow developer! 🌸 — Jawaria", "color:#e57fa4;font-size:14px;font-weight:bold");
})();
