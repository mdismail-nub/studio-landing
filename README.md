# studio® — reference recreation

A static recreation of the design system, layout, typography, animations and
micro-interactions of the reference studio site, rebuilt with original code,
a placeholder brand ("studio®") and original placeholder copy. Drop your own
brand, projects and images in.

## Preview
```sh
cd ~/workspace/mkey-clone
python3 -m http.server 8765
# open http://localhost:8765
```
Everything is self-hosted (fonts, GSAP, Lenis, images) — no CDN needed.

## Structure
- `index.html` — sections: hero, intro, featured case, projects, services,
  help (sentence picker), awards, brief wizard, contact/footer; menu overlay.
- `assets/style.css` — design tokens matched to the reference
  (bg `#dedfdd`, ink `#191919`, Onest headings / Manrope body, 1rem = 10px
  scaling above 1520px, 4rem gutter, `cubic-bezier(.65,0,.25,1)` easing).
- `assets/main.js` — original interaction code. Project/service/award data
  lives at the top of this file — edit there.
- `assets/img/` — Pinterest-sourced product photography (downloaded locally).
- `assets/vendor/` — GSAP 3.13 (ScrollTrigger, Draggable, InertiaPlugin),
  Lenis 1.3.4.
- `preview/` — verification screenshots (desktop + mobile).

## Interactions
Lenis smooth scroll synced to ScrollTrigger · split-char hero + Projects
title reveals · pinned intro word-by-word scrub · hero drift/parallax ·
case clip-path reveal + image parallax · expandable project rows ·
sticky stacking service cards · sentence word pickers · draggable/filterable
awards track with arrows · brief drum picker (wheel/drag/keys) → form with
validation → done state · menu overlay slide + staggered links ·
newsletter validation · header hide-on-scroll · footer mark scroll rotation ·
prefers-reduced-motion respected · zero horizontal overflow at 320/412/1520.

## Notes
- Forms are demo-only (nothing is sent) — wire to your inbox/CRM to launch.
- Replace placeholder stats/awards/copy before publishing.
- Not deployed anywhere; md reviews first.
