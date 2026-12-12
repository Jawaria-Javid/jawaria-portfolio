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

  /* ---------- Theme ---------- */
  const SUN = '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const applyTheme = (t) => {
    root.dataset.theme = t;
    $("#themeToggle").innerHTML = t === "dark" ? SUN : MOON;
  };
  applyTheme(store.get("theme", "light"));
  $("#themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    store.set("theme", next);
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Typing effect ---------- */
  (function typer() {
    const target = $("#typed");
    const roles = PROFILE.roles;
    if (reduceMotion) { target.textContent = roles[0]; return; }
    let r = 0, i = roles[0].length, deleting = false;
    const tick = () => {
      const word = roles[r];
      target.textContent = word.slice(0, i);
      if (!deleting && i < word.length) i++;
      else if (deleting && i > 0) i--;
      else if (!deleting) { deleting = true; return setTimeout(tick, 2200); }
      else { deleting = false; r = (r + 1) % roles.length; }
      setTimeout(tick, deleting ? 35 : 70);
    };
    setTimeout(tick, 2200);
  })();

  /* ---------- Local time in Peshawar ---------- */
  const updateTime = () => {
    $("#localTime").textContent =
      new Date().toLocaleTimeString("en-US", { timeZone: PROFILE.timezone, hour: "2-digit", minute: "2-digit" }) + " PKT";
  };
  updateTime();
  setInterval(updateTime, 30000);

  /* ---------- About ---------- */
  PROFILE.about.forEach((p) => $("#aboutText").append(el("p", { text: p })));

  /* ---------- Stats with counters ---------- */
  STATS.forEach((s) =>
    $("#stats").append(
      el("div", { class: "stat reveal" }, [
        el("div", { class: "num", "data-count": s.value, "data-suffix": s.suffix, text: s.value + s.suffix }),
        el("div", { class: "label", text: s.label }),
      ])
    )
  );
  const countUp = (n) => {
    const end = +n.dataset.count, suffix = n.dataset.suffix || "";
    if (reduceMotion || end <= 1) { n.textContent = end + suffix; return; }
    const start = performance.now(), dur = 900;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      n.textContent = Math.max(1, Math.round(p * end)) + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Tabs helper ---------- */
  const makeTabs = (container, items, onSelect) => {
    items.forEach((item, idx) => {
      const b = el("button", { class: "tab" + (idx === 0 ? " active" : ""), role: "tab", "aria-selected": String(idx === 0), text: item.label });
      b.addEventListener("click", () => {
        $$(".tab", container).forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
        b.classList.add("active");
        b.setAttribute("aria-selected", "true");
        onSelect(item);
      });
      container.append(b);
    });
    onSelect(items[0]);
  };

  /* ---------- Skills ---------- */
  const skillGrid = $("#skillGrid");
  makeTabs(
    $("#skillTabs"),
    [{ label: "All", items: SKILLS.flatMap((c) => c.items) }, ...SKILLS.map((c) => ({ label: c.category, items: c.items }))],
    (cat) => {
      skillGrid.innerHTML = "";
      cat.items.forEach((s, i) => {
        const icon = s.logo ? el("img", { src: s.logo, alt: "", loading: "lazy" }) : el("span", { class: "dot" });
        const card = el("div", { class: "skill" }, [icon, el("span", { text: s.name })]);
        card.style.animationDelay = i * 25 + "ms";
        skillGrid.append(card);
      });
    }
  );

  /* ---------- Timeline ---------- */
  TIMELINE.forEach((t) => {
    $("#timeline").append(
      el("div", { class: "tl-item reveal" }, [
        el("div", { class: "tl-logo" }, el("img", { src: t.logo, alt: "", loading: "lazy" })),
        el("div", { class: "tl-card" }, [
          el("div", { class: "tl-head" }, [
            el("div", {}, [
              el("h3", { text: t.title }),
              el("p", { class: "tl-org", text: t.org }),
              el("p", { class: "tl-place", text: t.place }),
            ]),
            el("div", { class: "tl-meta" }, [el("span", { class: "tl-date", text: t.date }), el("span", { class: "tl-type", text: t.type })]),
          ]),
          el("ul", {}, t.points.map((p) => el("li", { text: p }))),
          t.link ? el("a", { class: "tl-link", href: t.link, target: "_blank", rel: "noopener", text: "Visit " + t.link.replace(/^https?:\/\//, "") + " ↗" }) : null,
        ]),
      ])
    );
  });

  /* ---------- Projects ---------- */
  const projectGrid = $("#projectGrid");
  const projectIcon = (p) => el("span", { class: "project-icon" }, el("img", { src: p.icon, alt: "" }));
  makeTabs($("#projectFilters"), PROJECT_FILTERS, (f) => {
    projectGrid.innerHTML = "";
    PROJECTS.filter((p) => f.key === "all" || p.category.split(" ").includes(f.key)).forEach((p, i) => {
      const card = el("button", { class: "project", type: "button", "aria-label": `Details: ${p.title}` }, [
        el("div", { class: "project-top" }, [projectIcon(p), el("span", { class: "badge" + (p.status === "Published" ? " published" : ""), text: p.status })]),
        el("h3", { text: p.title }),
        el("p", { class: "sub", text: p.subtitle }),
        el("p", { class: "sum", text: p.summary }),
        el("div", { class: "tags" }, p.tags.map((t) => el("span", { class: "tag", text: t }))),
        el("span", { class: "more", text: "View details →" }),
      ]);
      card.style.animationDelay = i * 60 + "ms";
      card.addEventListener("click", () => openProject(p));
      projectGrid.append(card);
    });
  });

  /* ---------- Modals ---------- */
  let lastFocus = null;
  const openModal = (m) => {
    lastFocus = document.activeElement;
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal-close", m).focus();
  };
  const closeModal = (m) => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  $$(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); }));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    $$(".modal.open").forEach(closeModal);
    if ($("#chat").classList.contains("open")) toggleChat(false);
  });

  const openProject = (p) => {
    const body = $("#modalBody");
    body.innerHTML = "";
    body.append(
      projectIcon(p),
      el("span", { class: "kicker", text: p.status }),
      el("h3", { id: "modalTitle", text: p.title }),
      el("p", { class: "sub", text: p.subtitle }),
      el("ul", {}, p.details.map((d) => el("li", { text: d }))),
      el("div", { class: "tags" }, p.tags.map((t) => el("span", { class: "tag", text: t })))
    );
    openModal($("#projectModal"));
  };

  /* ---------- Certifications ---------- */
  const openLightbox = (c) => {
    $("#lightboxImg").src = c.preview;
    $("#lightboxImg").alt = c.title;
    $("#lightboxTitle").textContent = c.title;
    const L = $("#lightboxLinks");
    L.innerHTML = "";
    L.append(el("a", { class: "btn btn-small btn-ghost", href: c.pdf, target: "_blank", rel: "noopener", text: "Open PDF" }));
    if (c.verify) L.append(el("a", { class: "btn btn-small btn-primary", href: c.verify, target: "_blank", rel: "noopener", text: "Verify on Coursera" }));
    openModal($("#lightbox"));
  };
  CERTIFICATES.forEach((c) => {
    const thumb = el("div", { class: "cert-thumb", role: "button", tabindex: "0", "aria-label": `View ${c.title}` }, [
      el("img", { src: c.preview, alt: c.title, loading: "lazy" }),
    ]);
    thumb.addEventListener("click", () => openLightbox(c));
    thumb.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(c); } });
    $("#certGrid").append(
      el("article", { class: "cert reveal" }, [
        thumb,
        el("div", { class: "cert-body" }, [
          el("img", { src: c.logo, alt: "", loading: "lazy" }),
          el("div", {}, [
            el("h4", { text: c.title }),
            el("p", { text: `${c.issuer} · ${c.date}` }),
            el("div", { class: "cert-links" }, [
              el("a", { href: c.pdf, target: "_blank", rel: "noopener", text: "View PDF" }),
              c.verify ? el("a", { href: c.verify, target: "_blank", rel: "noopener", text: "Verify" }) : null,
            ]),
          ]),
        ]),
      ])
    );
  });

  /* ---------- Contact ---------- */
  $("#copyEmail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); toast("Email address copied"); }
    catch { location.href = "mailto:" + PROFILE.email; }
  });
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cName").value.trim(), from = $("#cEmail").value.trim(), topic = $("#cTopic").value, msg = $("#cMsg").value.trim();
    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(`${msg}\n\n${name}\n${from}`);
    location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    toast("Opening your email application");
  });

  /* ---------- Portfolio assistant ---------- */
  const chat = $("#chat"), chatBody = $("#chatBody");
  let chatStarted = false;
  const addMsg = (text, who) => {
    const m = el("div", { class: `msg ${who}`, text });
    chatBody.append(m);
    chatBody.scrollTop = chatBody.scrollHeight;
    return m;
  };
  const matches = (q, key) => (key.length <= 3 ? new RegExp(`\\b${key}\\b`).test(q) : q.includes(key));
  const reply = (q) => {
    const lower = q.toLowerCase();
    const hit = BOT_REPLIES.find((r) => r.keys.some((k) => matches(lower, k)));
    const typing = addMsg("• • •", "bot typing");
    setTimeout(() => {
      typing.remove();
      addMsg(hit ? hit.answer : "I don’t have an answer for that. Try asking about SAMUFORGE, research, experience, projects, skills or certifications, or contact Jawaria directly.", "bot");
    }, 500);
  };
  const toggleChat = (force) => {
    const open = force ?? !chat.classList.contains("open");
    chat.classList.toggle("open", open);
    chat.setAttribute("aria-hidden", String(!open));
    if (open && !chatStarted) { chatStarted = true; reply("hello"); }
    if (open) setTimeout(() => $("#chatText").focus(), 250);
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

  /* ---------- Nav & scroll ---------- */
  const navLinks = $("#navLinks"), burger = $("#burger");
  const setMenu = (open) => { navLinks.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); };
  burger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  const sections = $$("main section[id]");
  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#scrollProgress").style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    $("#nav").classList.toggle("scrolled", y > 10);
    $("#toTop").classList.toggle("show", y > 700);
    let current = "";
    sections.forEach((s) => { if (y >= s.offsetTop - 120) current = s.id; });
    $$("a", navLinks).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("visible");
        const num = $(".num", en.target);
        if (num) countUp(num);
        io.unobserve(en.target);
      }),
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((r) => io.observe(r));
})();
