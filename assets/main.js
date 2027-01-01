/* studio® — original interaction code for the reference recreation */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasGsap && window.Draggable) gsap.registerPlugin(Draggable);
  if (hasGsap && window.InertiaPlugin) gsap.registerPlugin(InertiaPlugin);

  /* ---------- data (original placeholder content) ---------- */
  const projects = [
    { name: "Norda", summary: "Supplement storefront & subscriptions", tags: ["E-commerce", "2026"],
      img: "1631730359585-38a4935cbec4", img2: "1601049676869-702ea24cfd58",
      text: "A protein brand rebuilt from the shelf up — clearer product stories, a subscription flow people actually finish, and packaging moments carried through every page.",
      stats: [["+38%", "Conversion"], ["1.9s", "Load time"]] },
    { name: "Lumière Skin", summary: "Skincare DTC launch", tags: ["UX/UI", "2026"],
      img: "1596462502278-27bfdc403348", img2: "1620916566398-39f1143ab7be",
      text: "A calm, editorial store for a three-product skincare line. Big type, honest routines, and a quiz that recommends without interrogating.",
      stats: [["2.4×", "AOV"], ["64%", "Returning"]] },
    { name: "Casa Objects", summary: "Home fragrance e-commerce", tags: ["Brand", "2025"],
      img: "1602874801007-bd458bb1b8b6", img2: "1586023492125-27b2c045efd7",
      text: "Scent is hard to sell through a screen, so we sold the ritual instead — rooms, light and slow evenings, with gifting built into every step.",
      stats: [["+51%", "Gift orders"], ["4.9", "Avg. rating"]] },
    { name: "Field & Form", summary: "Packaging-led brand site", tags: ["Web design", "2025"],
      img: "1584917865442-de89df76afd3", img2: "1543163521-1bf539c55dd2",
      text: "Unboxing as the hero. A tactile, shadow-rich site that makes a simple kraft box feel like the product itself.",
      stats: [["+27%", "Waitlist"], ["3", "Design mentions"]] },
    { name: "Botanica", summary: "Beauty retail experience", tags: ["E-commerce", "2025"],
      img: "1571781926291-c477ebfd024b", img2: "1556228720-195a672e8a03",
      text: "Shelf logic, online: browse by ritual instead of category, with ingredient transparency one tap away on every product.",
      stats: [["-32%", "Bounce"], ["+19%", "Basket size"]] },
    { name: "Atelier Step", summary: "Footwear drop storefront", tags: ["UX/UI", "2024"],
      img: "1595950653106-6c9ebd614d3a", img2: "1601049676869-702ea24cfd58",
      text: "Limited drops, live countdowns and a checkout that survives the rush — designed so scarcity feels exciting, not broken.",
      stats: [["+44%", "Sell-through"], ["12k", "Waitlist"]] }
  ];

  const services = [
    { name: "E-commerce design", text: "Storefronts engineered around one job: turning curious visitors into confident buyers, on any device, at any connection speed.", tags: ["Shopify", "Custom storefronts", "Subscriptions", "CRO"] },
    { name: "UX / UI", text: "Research-led interfaces with a strong point of view — flows mapped, prototyped and tested before development begins.", tags: ["Research", "Wireframes", "Design systems", "Prototyping"] },
    { name: "Brand identity", text: "Identities that survive contact with the real world: packaging, social, motion and the checkout page alike.", tags: ["Strategy", "Logo & type", "Art direction", "Guidelines"] },
    { name: "Motion & interaction", text: "The small moments people remember — page transitions, hover states and scroll stories that feel alive, never noisy.", tags: ["GSAP", "Micro-interactions", "Prototypes", "Lottie"] }
  ];

  const awards = [
    { logo: "Design Annual", year: "2026", cat: "design", title: "Site of the Day", text: "Placeholder honour for the Norda storefront launch.", dark: true },
    { logo: "Commerce Awards", year: "2026", cat: "commerce", title: "Best DTC Experience", text: "Placeholder honour for subscription flow design." },
    { logo: "Type Society", year: "2025", cat: "design", title: "Excellence in Typography", text: "Placeholder mention for editorial product pages." },
    { logo: "Retail Weekly", year: "2025", cat: "commerce", title: "Top 20 Studios to Watch", text: "Placeholder listing — replace with your real press." },
    { logo: "Interaction Fest", year: "2025", cat: "design", title: "Best Micro-interaction", text: "Placeholder award for the brief-builder experience.", dark: true },
    { logo: "Growth Summit", year: "2024", cat: "commerce", title: "Conversion Case Study", text: "Placeholder feature on measurable redesign results." }
  ];


  const U = (id, w) => `https://images.unsplash.com/photo-${id}?q=85&w=${w}&auto=format&fit=crop`;
  const srcset = id => [640,1024,1600,2560,3840].map(w => `${U(id,w)} ${w}w`).join(", ");
  /* ---------- render: projects ---------- */
  const prows = document.getElementById("prows");
  if (prows) prows.innerHTML = projects.map((p, i) => `
    <article class="prow" data-prow>
      <button class="prow__head" type="button" aria-expanded="false">
        <span class="prow__thumb"><img src="${U(p.img,640)}" srcset="${srcset(p.img)}" sizes="160px" alt="${p.name} project preview" loading="lazy" decoding="async"></span>
        <span><span class="prow__name">${p.name}</span><span class="prow__summary">${p.summary}</span></span>
        <span class="prow__meta">${p.tags.map(t => `<span class="chip chip--line">${t}</span>`).join("")}</span>
        <span class="prow__arrow" aria-hidden="true">+</span>
      </button>
      <div class="prow__body"><div class="prow__content">
        <div class="prow__aside"><p>${p.text}</p>
          <div class="prow__stats">${p.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>
        </div>
        <div class="prow__media">
          <figure><img src="${U(p.img,1600)}" srcset="${srcset(p.img)}" sizes="(max-width:760px) 100vw, 55vw" alt="${p.name} main visual" loading="lazy" decoding="async"></figure>
          <figure><img src="${U(p.img2,1600)}" srcset="${srcset(p.img2)}" sizes="(max-width:760px) 100vw, 55vw" alt="${p.name} detail visual" loading="lazy" decoding="async"></figure>
        </div>
      </div></div>
    </article>`).join("");

  /* ---------- render: services ---------- */
  const servicesStack = document.getElementById("servicesStack");
  if (servicesStack) servicesStack.innerHTML = services.map((s, i) => `
    <article class="service">
      <div class="service__top"><h3 class="service__name">${s.name}</h3><span class="service__num">0${i + 1} / 0${services.length}</span></div>
      <p class="service__text">${s.text}</p>
      <div class="service__tags">${s.tags.map(t => `<span class="chip">${t}</span>`).join("")}</div>
    </article>`).join("");

  /* ---------- render: awards ---------- */
  const track = document.getElementById("awardsTrack");
  if (track) track.innerHTML = awards.map(a => `
    <article class="award${a.dark ? " award--dark" : ""}" data-cat="${a.cat}">
      <div class="award__top"><span class="award__logo">${a.logo}</span><span class="award__year">${a.year}</span></div>
      <h3 class="award__title">${a.title}</h3><p class="award__text">${a.text}</p>
    </article>`).join("");

  /* ---------- smooth scroll (Lenis + ScrollTrigger) ---------- */
  let lenis = null;
  if (!reduced && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
    if (hasGsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      closeMenu();
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) });
      else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* ---------- split text helpers ---------- */
  function splitChars(el) {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = [...text].map(c =>
      `<span class="char" aria-hidden="true"><span>${c === " " ? "&nbsp;" : c}</span></span>`).join("");
    return el.querySelectorAll(".char > span");
  }
  function splitWords(el) {
    el.querySelectorAll(".intro__line").forEach(line => {
      line.innerHTML = line.textContent.trim().split(/\s+/)
        .map(w => `<span class="word">${w}</span>`).join(" ");
    });
    return el.querySelectorAll(".word");
  }

  /* ---------- animations ---------- */
  if (hasGsap && !reduced) {
    // hero entrance + drift
    const splitEl = document.querySelector("[data-split]");
    const heroChars = splitEl ? splitChars(splitEl) : [];
    gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(".hero__media", { scale: 1.18, duration: 1.8, ease: "power3.out" }, 0)
      .from(heroChars, { yPercent: 115, duration: 1.1, stagger: 0.055 }, 0.15)
      .from("[data-hero-fade]", { y: 26, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.55)
      .from(".header", { y: -30, opacity: 0, duration: 0.8 }, 0.5);
    if (document.querySelector(".hero")) gsap.to(".hero__media", {
      yPercent: 10, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    // gentle idle drift
    if (document.querySelector(".hero__media img")) gsap.to(".hero__media img", { scale: 1.06, duration: 11, ease: "sine.inOut", yoyo: true, repeat: -1 });

    // intro: pinned word-by-word scrub
    const wordsEl = document.querySelector("[data-words]");
    const words = wordsEl ? splitWords(wordsEl) : [];
    if (words.length) gsap.to(words, {
      opacity: 1, stagger: 0.06, ease: "none",
      scrollTrigger: { trigger: ".intro", start: "top top", end: "+=90%", scrub: 0.4, pin: true }
    });

    // generic reveals
    gsap.utils.toArray("[data-reveal]").forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 44 }, {
        opacity: 1, y: 0, duration: 1.15, ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    });

    // case media clip + parallax
    gsap.utils.toArray("[data-clip]").forEach(el => {
      gsap.fromTo(el, { clipPath: "inset(10% 5% 10% 5% round 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 30%", scrub: 0.6 } });
      const imgEl = el.querySelector("[data-parallax]");
      if (imgEl) gsap.fromTo(imgEl, { yPercent: -8 }, {
        yPercent: 0, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    });

    // projects giant title chars
    const projEl = document.querySelector("[data-split-scroll]");
    const projChars = projEl ? splitChars(projEl) : [];
    if (projChars.length) gsap.from(projChars, {
      yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.045,
      scrollTrigger: { trigger: ".projects__title", start: "top 85%" }
    });

    // services stack: scale down covered cards
    gsap.utils.toArray(".service").forEach((card, i, all) => {
      if (i === all.length - 1) return;
      gsap.to(card, {
        scale: 0.94, filter: "brightness(0.75)", transformOrigin: "center top", ease: "none",
        scrollTrigger: { trigger: all[i + 1], start: "top bottom", end: "top top+=120", scrub: true }
      });
    });

    // footer mark rotation tied to scroll
    if (document.getElementById("spinMark")) gsap.to("#spinMark", {
      rotation: 180, ease: "none",
      scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom bottom", scrub: 0.4 }
    });
  } else {
    document.querySelectorAll("[data-reveal]").forEach(el => { el.style.opacity = 1; });
    document.querySelectorAll(".intro__title .word").forEach(el => { el.style.opacity = 1; });
  }

  /* ---------- menu ---------- */
  const menu = document.getElementById("menu");
  const menuLinks = menu.querySelectorAll(".menu__nav a");
  function openMenu() {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("is-open"));
    if (lenis) lenis.stop();
    if (hasGsap && !reduced) {
      gsap.fromTo(menuLinks, { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, delay: 0.25, ease: "power3.out" });
    }
    document.getElementById("menuClose").focus();
  }
  function closeMenu() {
    if (menu.hidden) return;
    menu.classList.remove("is-open");
    if (lenis) lenis.start();
    setTimeout(() => { menu.hidden = true; }, reduced ? 0 : 820);
  }
  document.getElementById("menuOpen").addEventListener("click", openMenu);
  document.getElementById("menuClose").addEventListener("click", closeMenu);
  document.getElementById("menuBackdrop").addEventListener("click", closeMenu);
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMenu(); closePickers(); } });

  /* ---------- project accordion ---------- */
  document.querySelectorAll("[data-prow]").forEach(row => {
    const head = row.querySelector(".prow__head");
    const body = row.querySelector(".prow__body");
    head.addEventListener("click", () => {
      const open = row.classList.contains("is-open");
      document.querySelectorAll("[data-prow].is-open").forEach(other => {
        if (other === row) return;
        other.classList.remove("is-open");
        other.querySelector(".prow__head").setAttribute("aria-expanded", "false");
        animateBody(other.querySelector(".prow__body"), false);
      });
      row.classList.toggle("is-open", !open);
      head.setAttribute("aria-expanded", String(!open));
      animateBody(body, !open);
    });
  });
  function animateBody(body, open) {
    if (hasGsap && !reduced) {
      gsap.to(body, {
        height: open ? body.scrollHeight : 0, duration: 0.75, ease: "power3.inOut",
        onComplete: () => { if (open) body.style.height = "auto"; if (window.ScrollTrigger) ScrollTrigger.refresh(); }
      });
    } else {
      body.style.height = open ? "auto" : "0";
    }
  }

  /* ---------- sentence pickers ---------- */
  const pickers = document.querySelectorAll("[data-pick]");
  function closePickers(except) {
    pickers.forEach(p => {
      if (p === except) return;
      p.querySelector(".pick__list").hidden = true;
      p.querySelector(".pick__current").setAttribute("aria-expanded", "false");
    });
  }
  pickers.forEach(pick => {
    const current = pick.querySelector(".pick__current");
    const list = pick.querySelector(".pick__list");
    current.addEventListener("click", e => {
      e.stopPropagation();
      const willOpen = list.hidden;
      closePickers(pick);
      list.hidden = !willOpen;
      current.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && hasGsap && !reduced) {
        gsap.fromTo(list, { y: 12, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" });
        gsap.fromTo(list.children, { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.045, ease: "power3.out" });
      }
    });
    list.querySelectorAll("button").forEach(opt => {
      opt.addEventListener("click", () => {
        if (hasGsap && !reduced) {
          gsap.fromTo(current, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
        }
        current.textContent = opt.textContent;
        closePickers();
      });
    });
  });
  document.addEventListener("click", () => closePickers());

  /* ---------- awards: filter + drag + arrows ---------- */
  const tabs = document.querySelectorAll(".awards__tab");
  let drag = null;
  function trackBounds() {
    if (!track) return 0;
    const viewport = track.parentElement;
    return Math.min(0, viewport.clientWidth - track.scrollWidth);
  }
  function setupDrag() {
    if (!track || !hasGsap || !window.Draggable || reduced) return;
    if (drag) drag.kill();
    gsap.set(track, { x: 0 });
    drag = Draggable.create(track, {
      type: "x",
      inertia: !!window.InertiaPlugin,
      bounds: { minX: trackBounds(), maxX: 0 },
      edgeResistance: 0.75,
      dragResistance: 0.05
    })[0];
  }
  setupDrag();
  window.addEventListener("resize", setupDrag);
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      const f = tab.dataset.filter;
      track.querySelectorAll(".award").forEach(card => {
        const show = f === "all" || card.dataset.cat === f;
        card.style.display = show ? "" : "none";
        if (show && hasGsap && !reduced) {
          gsap.fromTo(card, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
        }
      });
      setupDrag();
    });
  });
  function nudge(dir) {
    if (!hasGsap) return;
    const card = track.querySelector(".award:not([style*='none'])");
    const step = card ? card.offsetWidth + 20 : 360;
    const x = gsap.utils.clamp(trackBounds(), 0, (gsap.getProperty(track, "x") || 0) + dir * step);
    gsap.to(track, { x, duration: 0.8, ease: "power3.out" });
  }
  const awardsPrev = document.getElementById("awardsPrev");
  const awardsNext = document.getElementById("awardsNext");
  if (awardsPrev) awardsPrev.addEventListener("click", () => nudge(1));
  if (awardsNext) awardsNext.addEventListener("click", () => nudge(-1));

  /* ---------- brief drum picker ---------- */
  const drumOptions = ["a new storefront", "a redesign", "a brand identity", "UX/UI design", "motion & interaction", "something else"];
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const drum = document.getElementById("drum");
  const drumList = document.getElementById("drumList");
  if (drum && drumList) {
  const ITEM_H = 80;
  drumList.innerHTML = drumOptions.map((o, i) =>
    `<div class="drum__item" role="option" data-i="${i}" aria-selected="${i === 0}">${o}</div>`).join("");
  const drumItems = drumList.querySelectorAll(".drum__item");
  let drumIndex = 0, drumY = ITEM_H; // first item centred in 3-row drum

  function renderDrum(animate) {
    const y = ITEM_H - drumIndex * ITEM_H;
    drumItems.forEach((item, i) => {
      item.classList.toggle("is-current", i === drumIndex);
      item.setAttribute("aria-selected", String(i === drumIndex));
    });
    if (hasGsap && animate && !reduced) {
      gsap.to(drumList, { y, duration: 0.65, ease: "power3.out" });
    } else if (hasGsap) {
      gsap.set(drumList, { y });
    } else {
      drumList.style.transform = `translateY(${y}px)`;
    }
    drumY = y;
  }
  function setDrum(i, animate = true) {
    drumIndex = Math.max(0, Math.min(drumOptions.length - 1, i));
    renderDrum(animate);
  }
  renderDrum(false);

  let wheelLock = false;
  drum.addEventListener("wheel", e => {
    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;
    setDrum(drumIndex + (e.deltaY > 0 ? 1 : -1));
    setTimeout(() => { wheelLock = false; }, 220);
  }, { passive: false });

  drum.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); setDrum(drumIndex + 1); }
    if (e.key === "ArrowUp") { e.preventDefault(); setDrum(drumIndex - 1); }
  });

  if (hasGsap && window.Draggable && !reduced) {
    Draggable.create(drumList, {
      type: "y",
      inertia: !!window.InertiaPlugin,
      bounds: { minY: ITEM_H - (drumOptions.length - 1) * ITEM_H, maxY: ITEM_H },
      edgeResistance: 0.8,
      onDragEnd: function () {
        setDrum(Math.round((ITEM_H - this.y) / ITEM_H));
      },
      onThrowComplete: function () {
        setDrum(Math.round((ITEM_H - this.y) / ITEM_H));
      }
    });
  }
  drumItems.forEach(item => item.addEventListener("click", () => setDrum(Number(item.dataset.i))));

  /* ---------- brief steps ---------- */
  const steps = document.querySelectorAll(".brief__step");
  const progress = document.querySelectorAll(".brief__progress li");
  function goStep(name) {
    steps.forEach(s => s.classList.toggle("is-active", s.dataset.step === name));
    const idx = { pick: 0, form: 1, done: 2 }[name];
    progress.forEach((li, i) => li.classList.toggle("is-on", i <= idx));
    const active = document.querySelector(`.brief__step[data-step="${name}"]`);
    if (hasGsap && !reduced && active) {
      gsap.fromTo(active, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" });
    }
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  document.getElementById("briefNext").addEventListener("click", () => {
    document.getElementById("briefChoiceEcho").textContent = drumOptions[drumIndex];
    goStep("form");
  });
  document.getElementById("briefBack").addEventListener("click", () => goStep("pick"));
  document.getElementById("briefRestart").addEventListener("click", () => { setDrum(0); goStep("pick"); });

  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  document.getElementById("briefForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const err = document.getElementById("briefError");
    if (!String(fd.get("name") || "").trim()) {
      err.textContent = "Please add your name so we know who to reply to.";
      err.hidden = false; return;
    }
    if (!emailOk(String(fd.get("email") || ""))) {
      err.textContent = "That email does not look complete — check it and try again.";
      err.hidden = false; return;
    }
    err.hidden = true;
    goStep("done");
  });
  } /* end drum/brief guard */

  /* ---------- newsletter ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) newsletterForm.addEventListener("submit", e => {
    e.preventDefault();
    const input = e.target.querySelector("input[name=email]");
    const msg = document.getElementById("newsletterMsg");
    msg.hidden = false;
    if (!emailOk(input.value)) {
      msg.textContent = "Please enter a valid email address.";
      msg.classList.add("is-error");
      if (hasGsap && !reduced) gsap.fromTo(input, { x: -6 }, { x: 0, duration: 0.5, ease: "elastic.out(1,0.35)" });
      return;
    }
    msg.classList.remove("is-error");
    msg.textContent = "You are in — first note lands soon. (Demo form, nothing sent.)";
    input.value = "";
  });

  /* ---------- header hide on scroll down ---------- */
  let lastY = 0;
  const header = document.getElementById("header");
  function onScrollY(y) {
    if (!header) return;
    header.style.transform = y > 140 && y > lastY ? "translateY(-140%)" : "";
    lastY = y;
  }
  if (lenis) lenis.on("scroll", e => onScrollY(e.scroll));
  else window.addEventListener("scroll", () => onScrollY(window.scrollY), { passive: true });

  /* ---------- v2: page transitions ---------- */
  const veil = document.getElementById("veil");
  if (veil && hasGsap && !reduced) {
    gsap.timeline()
      .to(veil, { yPercent: -100, duration: 0.9, ease: "power4.inOut", delay: 0.15 })
      .set(veil, { display: "none" });
    document.querySelectorAll('a[href$=".html"], a[href="/"], a[href="index.html"]').forEach(a => {
      a.addEventListener("click", e => {
        const href = a.getAttribute("href");
        if (!href || href.startsWith("#") || a.target === "_blank") return;
        if (new URL(href, location.href).pathname === location.pathname) return;
        e.preventDefault();
        gsap.set(veil, { display: "grid", yPercent: 100 });
        gsap.to(veil, { yPercent: 0, duration: 0.65, ease: "power4.inOut",
          onComplete: () => { location.href = href; } });
      });
    });
  } else if (veil) { veil.style.display = "none"; }

  /* ---------- v2: magnetic buttons ---------- */
  if (hasGsap && !reduced && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach(el => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.28);
        yTo((e.clientY - r.top - r.height / 2) * 0.38);
      });
      el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
    });
  }

  /* ---------- v2: work filter ---------- */
  const wfilters = document.querySelectorAll("[data-wfilter]");
  if (wfilters.length) {
    wfilters.forEach(btn => btn.addEventListener("click", () => {
      wfilters.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const f = btn.dataset.wfilter;
      document.querySelectorAll(".wcard").forEach(card => {
        const show = f === "all" || card.dataset.cat === f;
        card.style.display = show ? "" : "none";
        if (show && hasGsap && !reduced) {
          gsap.fromTo(card, { y: 36, opacity: 0, scale: 0.985 },
            { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power4.out" });
        }
      });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }));
  }

  /* ---------- v2: animated counters ---------- */
  document.querySelectorAll("[data-count]").forEach(el => {
    const end = Number(el.dataset.count);
    if (!hasGsap || reduced) { el.textContent = end; return; }
    const obj = { v: 0 };
    gsap.to(obj, { v: end, duration: 1.8, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => { el.textContent = Math.round(obj.v); } });
  });

  /* ---------- v2: work card tilt ---------- */
  if (hasGsap && !reduced && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".wcard__media").forEach(media => {
      const rX = gsap.quickTo(media, "rotationX", { duration: 0.6, ease: "power3.out" });
      const rY = gsap.quickTo(media, "rotationY", { duration: 0.6, ease: "power3.out" });
      gsap.set(media, { transformPerspective: 900 });
      media.addEventListener("mousemove", e => {
        const r = media.getBoundingClientRect();
        rY(((e.clientX - r.left) / r.width - 0.5) * 7);
        rX(-((e.clientY - r.top) / r.height - 0.5) * 7);
      });
      media.addEventListener("mouseleave", () => { rX(0); rY(0); });
    });
  }
})();
