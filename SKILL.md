---
name: rareform
description: Art-direct and engineer distinctive, award-caliber marketing websites, portfolios, interactive stories, and product showcases by inventing unseen spatial skeletons, high-tension typography, chiaroscuro/chromatic atmospheres, and real kinetic/WebGL motion systems. Use when creating an original web experience, elevating or auditing an existing frontend codebase into studio quality, or crafting an unconventional hero or showcase section.
---

# Rareform: Architectural Invention & High-Craft Web Execution

Even "clean" AI sites collapse into the same 2/10 template: a dark slate background (`#151720`), plain text hero with 2 buttons, pill chips above headings, a row of `#1d2030` bordered cards, a `01–04` vertical step list, 2 contact boxes, and pure CSS hover transitions.

If your result looks like that ordinary webpage dressed in poetic CSS class names (`.plate`, `.belt`, `.ledger`), **you failed — even if every WCAG contrast and `check.mjs` metric passes.** Extraordinary websites demand a genuinely unfamiliar structural skeleton, commanding focal visuals at `y = 0`, stark typographic tension, seamless lighting without boxy card chrome, and real physical scroll/pointer choreography.

---

## Creative Director Reasoning Gate (Before Markup)

### 1. Disqualify the Renamed Template
Expose the default 99% skeleton for this prompt (`text hero -> pill chip + horizontal/3-col cards -> 01-04 list -> 2 contact cards -> footer`), plus stale habits (soft dual-serif pairs like `Fraunces + Spectral`, muddy navy-slate `#151720/#1d2030` boxes, uncurated daylight snapshots). Disqualify all of it.

### 2. Diverge Along 3 Orthogonal Axes
Propose **three radically different architectural directions**—never minor recolors of the same vertical flow:
* **Thesis A — Unseen Spatial Skeleton & Navigation Grammar:** What non-webpage physical stage, split polar axis, pinned optical instrument, floating index monogram, or orbital workspace replaces stacked bands and horizontal card belts?
* **Thesis B — Signature Kinetic & Tactile Centerpiece:** What continuous scroll choreography (`Lenis + GSAP ScrollTrigger` / `Motion` / `WebGL` / `Canvas`), `1:1` direct drag/scrub instrument, or dramatic chapter polarity shift turns passive reading into sensory exploration?
* **Thesis C — Chiaroscuro Light, Type Tension & Framing:** How do focal photography, real-time shaders, oversized display typography (`8x–14x` body scale with stark voice contrast), and edge-dissolving `cyclorama` backgrounds replace bordered boxes?

### 3. The 5-Point Jury Litmus Test (Self-Score Out of 10 Before Coding)
Refuse to write HTML until your chosen thesis hits **YES on all five**:
1. **Unmistakable Silhouette:** In a blurred grayscale thumbnail, would a designer immediately say *"I have never seen this layout skeleton before"* — zero pill chips, zero bordered card grids, zero `01–04` boxed columns?
2. **Commanding Entry Frame (`y = 0`):** Does the opening `1440x900` viewport immediately present powerful visual media or living WebGL/Canvas atmosphere interwoven with sculptural typography (never a flat dark screen with plain centered/split text)?
3. **Typography Polarity:** Are display and body voices sharply contrasted (`high-contrast foundry serif x razor grotesk`, `monumental condensed x hairline sans`, or bespoke SVG/axis wordmark — never two similar soft serifs or generic `Inter`)?
4. **Seamless Chromatic World:** Do all visuals dissolve cleanly into calibrated depth (`pure velvet dark`, `mineral light`, or `warm/cool chapter polarity shifts`) with crisp tonal highlights instead of grey-bordered cards (`#1d2030` / `#4d4d51`)?
5. **Real Motion Architecture:** Does the page ship an authored kinetic runtime (`GSAP 3.15 + Lenis` or `motion/react + R3F/Canvas`) driving scroll depth, masked typography, and tactile physics — never CSS hover borders alone?

---

## Holistic Bar: Fearless Craft + Production Rigor

1. **Structural Originality & Clear Orientation:** Every non-linear, split, pinned, or canvas-based architecture keeps an understated orientation cue (`chapter tick / compass / escape reset`), keyboard `Tab` parity (`scrollIntoView`/focus sync), and an intentional `< 768px` touch-native translation (`scroll-snap-type: x mandatory`, `overflow-x: clip` preserving sticky anchors, `>= 44px` hit areas).
2. **Media Grade Above Convenience:** Every image must genuinely belong to the lighting, color, and mood of the site. **Inspect every visual with your own vision (`read_file`) before coding HTML** — never force bright daylight snapshots, cluttered roofs/walls/signs, or watermarked photos onto dark/editorial scenes with CSS `brightness()`.
3. **Focal Motion + Unlimited Tactile Micro-Craft:** Run **1 coordinated narrative choreography per viewport stage** paired freely with crisp input-coupled details (`1:1` drag, origin-aware popovers, specular perimeter sheen, subtle atmospheric grain/canvas mist), safe above-fold LCP paint, `INP <= 200ms`, `CLS <= 0.1`, and WCAG 2.2 AA (`>= 4.5:1` text, `>= 3.0:1` UI, `prefers-reduced-motion` parity).

---

## Mode Routing & Execution Workflow

* **Mode A — Full Original Website (Marketing / Portfolio / Atelier / Story):**
  1. **Phase 0 (Tooling & Art-Directed Assets):** Check Section 3 of `references/engineering-resources-audit.md`. Prefer cohesive generated art direction (`image-generator`) or rigorously vision-checked photography matching your target key-light and background tone; reject mismatched or watermarked candidates immediately.
  2. **Phase 1 (Jury Gate & 8-Line Contract):** Read `references/structural-invention-and-craft.md` and `references/art-direction-and-copy.md`. Complete Steps 1–3 and lock your concise 8-line contract (`Disqualified Skeleton` | `Governing Thesis` | `Navigation & Orientation Anchor` | `Mobile Touch Translation` | `Contrasting Type Pair` | `Light/Palette & WCAG Math` | `Signature Motion + Interactive Centerpiece` | `Verified Assets & Runtime Stack`).
  3. **Phase 2 (Copy & Borderless Semantic Shell):** Write authentic concrete copy first. Author semantic HTML (`<nav>`, `<main id>`, skip anchor, single `<h1>`) and responsive `320px–1440px` layout geometry cleanly before attaching runtime motion.
  4. **Phase 3 (Mandatory Motion / Shader Implementation):** Read **one** runtime guide—`references/motion-gsap.md` (`GSAP 3.15`, `Lenis`, `ScrollTrigger`, `SplitText`, `MotionPath`, `Flip`, Canvas mist/grain) **or** `references/motion-react-3d.md` (`motion/react` v14, `R3F`/Three.js, GLSL shaders)—and wire the signature kinetic choreography and interactive centerpiece (skip external JS libs only when building isolated static CSS utilities).
  5. **Phase 4 (Deterministic Pre-Flight + Unforgiving Visual Jury):** Read Sections 1–4 of `references/engineering-resources-audit.md`. Run `node scripts/check.mjs <project-dir>` (`0` criticals), inspect rendered screenshots of **every scroll section** at `1440x900`, `1024x768`, `768x1024`, and `390x844`, and score honestly out of 10 against the 5-Point Jury Litmus Test. If any band looks boxed, oversized, poorly wrapped, static, or `< 8.5/10`, redesign and capture again.

* **Mode B — Elevate / Audit Existing Codebase:** Preserve app routes, real data hooks, and supplied valid brand assets. Run `node scripts/check.mjs` + screenshot audit first, then apply `structural-invention-and-craft.md`, `art-direction-and-copy.md`, and the matching motion guide to transform generic shells into authored architecture.

* **Mode C — Focused Component, Hero, or Audit:** Skip full-site sourcing; read only the single relevant reference and verify changed viewports visually + with `scripts/check.mjs`.

---

## Reference Map

* `references/structural-invention-and-craft.md` — Unseen spatial skeletons, frameless visual integration, `1:1` physical interaction laws, polarity shifts, `oklch` atmosphere, audio/cursor craft, and mobile touch translation.
* `references/art-direction-and-copy.md` — Typographic tension pairing, atmospheric/chiaroscuro color systems (`WCAG` Python check), bespoke image sourcing/generation standards, and sharp domain copy.
* `references/motion-gsap.md` — GSAP 3.15 + Lenis setup, LCP-safe `SplitText`, `MotionPath`, pinned horizontal `Tab` sync, `Flip`, and lightweight Canvas atmospheric shimmer/mist primitives.
* `references/motion-react-3d.md` — `motion/react` v14 hydration-safe scroll/layout hooks, R3F camera/lighting/context-loss/disposal hygiene, and GLSL fragment shaders.
* `references/engineering-resources-audit.md` — Vision asset curation & fallback policy, WCAG 2.2 + sticky/overflow safety, Core Web Vitals, DOM coverage probe, and multi-scroll screenshot QA.
* `scripts/check.mjs` — Deterministic pre-flight checker catching both accessibility bugs and disguised template tells (`scripts/README.md`).
