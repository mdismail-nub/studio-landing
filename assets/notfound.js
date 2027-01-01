/* studio® 404 — draggable card pile.
   Behaviour inspired by the Shopify Editions Summer '24 404 element
   (Awwwards inspiration): giant 404 buried under colourful cards that
   the visitor drags/flings away with inertia. Original code + copy. */
(function () {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pile = document.getElementById("nfPile");
  const msg = document.getElementById("nfMsg");
  const hint = document.getElementById("nfHint");
  const resetBtn = document.getElementById("nfReset");
  if (!pile || typeof window.gsap === "undefined") {
    if (msg) { msg.style.opacity = 1; msg.style.transform = "none"; }
    return;
  }
  gsap.registerPlugin(Draggable);
  if (window.InertiaPlugin) gsap.registerPlugin(InertiaPlugin);

  const COLORS = ["#ff6b81", "#00a8e8", "#00c2cb", "#ffb800", "#f7a8c4", "#ff8a5c", "#4dd0a6"];
  const LABELS = ["New drop", "Sold out", "★ 4.9", "Free shipping", "−30% today", "Back in stock", "Limited", "Ships in 24h"];
  const IMGS = [
    "1505740420928-5e560c06d30e", // headphones, yellow
    "1584917865442-de89df76afd3", // red handbag
    "1595950653106-6c9ebd614d3a", // pastel sneaker
    "1596462502278-27bfdc403348"  // makeup flatlay
  ];
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?q=85&w=${w}&auto=format&fit=crop`;
  const rand = (min, max) => min + Math.random() * (max - min);

  let cards = [];
  let drags = [];
  let moved = new Set();
  let zTop = 20;

  function build() {
    drags.forEach(d => d.kill());
    drags = []; cards = []; moved = new Set(); zTop = 20;
    pile.innerHTML = "";
    const W = window.innerWidth, H = window.innerHeight;
    const small = W < 640;
    const count = small ? 20 : 30;

    for (let i = 0; i < count; i++) {
      const card = document.createElement("div");
      card.className = "nf-card";
      const isImg = i % 7 === 3;
      const w = small ? rand(120, 210) : rand(190, 360);
      const h = w * rand(0.62, 0.95);
      card.style.width = w + "px";
      card.style.height = h + "px";
      // clustered pile over the centre, spilling to the edges
      const cx = W / 2 + (Math.random() + Math.random() - 1) * W * 0.52;
      const cy = H / 2 + (Math.random() + Math.random() - 1) * H * 0.5;
      card.style.left = (cx - w / 2) + "px";
      card.style.top = (cy - h / 2) + "px";
      card.style.zIndex = 10 + i;
      const rot = rand(-16, 16);
      card.dataset.rot = rot;

      if (isImg) {
        const id = IMGS[(i / 7 | 0) % IMGS.length];
        card.innerHTML = `<img src="${U(id, 800)}" srcset="${U(id, 640)} 640w, ${U(id, 1024)} 1024w, ${U(id, 1600)} 1600w" sizes="360px" alt="" draggable="false">
          <span class="nf-card__tag">${LABELS[i % LABELS.length]}</span>`;
      } else {
        card.style.background = COLORS[i % COLORS.length];
        if (i % 3 === 0) card.innerHTML = `<span class="nf-card__label">${LABELS[i % LABELS.length]}</span>`;
      }
      pile.appendChild(card);
      cards.push(card);
    }

    // entrance: cards rain in and settle into the pile
    if (!reduced) {
      gsap.fromTo(cards,
        { y: () => -window.innerHeight * rand(0.7, 1.15), rotation: () => rand(-50, 50), opacity: 0 },
        { y: 0, opacity: 1, rotation: (i, el) => Number(el.dataset.rot),
          duration: 1.15, ease: "power4.out", stagger: { each: 0.035, from: "random" },
          onComplete: startIdle });
    } else {
      cards.forEach(c => gsap.set(c, { rotation: Number(c.dataset.rot) }));
    }
    if (msg) gsap.to(msg, { opacity: 0, y: 16, duration: 0.4 });
    if (hint) hint.textContent = "Drag the cards ↖";

    drags = Draggable.create(cards, {
      type: "x,y",
      inertia: !!window.InertiaPlugin,
      edgeResistance: 0.55,
      minimumMovement: 3,
      onPress: function () {
        gsap.killTweensOf(this.target);
        this.target.style.zIndex = ++zTop;
        gsap.to(this.target, { scale: 1.045, duration: 0.35, ease: "power3.out" });
      },
      onDrag: function () {
        // lean into the throw direction
        gsap.to(this.target, { rotation: Number(this.target.dataset.rot) + gsap.utils.clamp(-14, 14, this.deltaX * 0.9),
          duration: 0.4, ease: "power2.out", overwrite: "auto" });
      },
      onRelease: function () {
        gsap.to(this.target, { scale: 1, duration: 0.5, ease: "power3.out" });
      },
      onThrowComplete: function () { markMoved(this.target); },
      onDragEnd: function () { if (!window.InertiaPlugin) markMoved(this.target); }
    });
  }

  function startIdle() {
    if (reduced) return;
    cards.forEach((card, i) => {
      if (moved.has(card)) return;
      gsap.to(card, { y: "+=" + rand(4, 10), rotation: "+=" + rand(-1.2, 1.2),
        duration: rand(2.2, 3.6), ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.05 });
    });
  }

  function markMoved(card) {
    moved.add(card);
    const total = cards.length;
    if (hint) hint.textContent = moved.size >= total * 0.55
      ? "Found it. Now pick a page ↓"
      : `Drag the cards — ${moved.size}/${total} moved`;
    if (moved.size >= Math.max(4, total * 0.3) && msg) {
      gsap.to(msg, { opacity: 1, y: 0, duration: 0.9, ease: "power4.out" });
    }
  }

  // subtle parallax: whole pile drifts a few px against the cursor
  if (!reduced && window.matchMedia("(pointer: fine)").matches) {
    const xTo = gsap.quickTo(pile, "x", { duration: 0.9, ease: "power3.out" });
    const yTo = gsap.quickTo(pile, "y", { duration: 0.9, ease: "power3.out" });
    window.addEventListener("mousemove", e => {
      xTo((e.clientX / window.innerWidth - 0.5) * -18);
      yTo((e.clientY / window.innerHeight - 0.5) * -14);
    });
  }

  // magnetic back/reset buttons
  if (!reduced && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach(el => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.3);
        yTo((e.clientY - r.top - r.height / 2) * 0.4);
      });
      el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
    });
  }

  if (resetBtn) resetBtn.addEventListener("click", build);
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 350);
  });

  build();
})();
