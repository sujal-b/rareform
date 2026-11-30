# Spatial Invention, Frameless Framing & Invisible Craft

## Table of Contents
1. [Breaking the Renamed-Template Trap](#1-breaking-the-renamed-template-trap)
2. [Unseen Skeleton Mechanics & Visual Composition](#2-unseen-skeleton-mechanics--visual-composition)
3. [Anti-Gimmick Litmus Test & Mobile Touch Translation](#3-anti-gimmick-litmus-test--mobile-touch-translation)
4. [Invisible Interaction Craft & 1:1 Physics](#4-invisible-interaction-craft--11-physics)
5. [Chiaroscuro Light, Frameless Integration & Sensory Continuity](#5-chiaroscuro-light-frameless-integration--sensory-continuity)

---

## 1. Breaking the Renamed-Template Trap

The most common failure on bespoke prompts is **renaming generic sections** (`<header>` -> `.entry`, `<section>` + bordered cards -> `.belt`/`.plate`, `<ol>` steps -> `.steps`). Visually it still reads like every template on the web: centered text box -> horizontal strip of framed rectangles -> 01–04 list -> 2 address cards.

Leave these container habits out of original showcase design:
* Pill chips (`.chip` / rounded tags) floating above section headings.
* Repeated card rectangles sharing a muddy lighter fill (`#1d2030` over `#151720`) wrapped in visible `1px` grey rules.
* Numbered `01 / 02 / 03 / 04` vertical step lists and side-by-side contact boxes.
* Dead text-only opening viewports where focal imagery sits hidden below the fold.

---

## 2. Unseen Skeleton Mechanics & Visual Composition

Think in **physical editorial stages, optical instruments, spatial canvases, and light polarity shifts** rather than website blocks:

| Aesthetic Objective | Generic Habit | Physical Architecture Alternative |
|---|---|---|
| **Command the first frame** | Dark slab + oversized wordmark + 2 paragraphs + 2 buttons | Full-bleed atmospheric photograph or live Canvas/WebGL mist interlaced in Z-depth (`z-index`) behind and in front of monumental type, anchored by quiet margin coordinates. |
| **Present a curated collection** | Row of identical bordered cards (`background + 1px border + aspect-ratio img + caption`) | Frameless specimens bleeding directly out of dark/light field via radial vignette masks, paired with a sticky optical reading window, asymmetrical vertical cascade, or click-to-expand `Flip` index. |
| **Reveal a craft process** | `01..04` stacked headings beside one static photo | Pinned split stage where scrolling physically rotates, cross-fades, draws along an SVG trajectory (`MotionPath`), or transforms a single visual specimen stage-by-stage as concise annotations glide beside it. |
| **Create visual rhythm across acts** | Uniform `#151720` background from hero to footer | Dramatic **chapter polarity inversion** (e.g., nocturnal obsidian opening -> mineral bone/paper middle chapter -> warm amber colophon) synced via `ScrollTrigger` or `clip-path` wipe. |
| **Anchor global navigation** | Standard top header bar or links hidden solely in footer | Understated edge spine (`vertical rail`), corner monogram overlay (`Escape`-accessible fullscreen index), or minimal persistent scroll-compass tracking current chapter & reset. |

---

## 3. Anti-Gimmick Litmus Test & Mobile Touch Translation

Originality must feel effortless and navigable within **3 seconds**:
* **Orientation Anchors:** Whenever scrolling leaves linear top-down reading (pinned scenes, horizontal axes, spatial pans, modal overlays), maintain one clean progress/chapter anchor and `Tab`-reachable escape or jump link.
* **Deliberate Touch-Native Translation (`< 768px`):**
  * Convert desktop pins or spatial pans cleanly into native horizontal touch rails (`scroll-snap-type: x mandatory; touch-action: pan-x pan-y;`) paired with `>= 44px` thumb tabs—preserving clean vertical scroll down the page.
  * Convert cursor spotlights, magnetic tilts, and optical hover probes into tap-selected focus plates or `view()` scroll progressions.
  * Use **`overflow-x: clip`** (never `overflow-x: hidden`) on `html`/`body` wrappers so `position: sticky` and pinned scenes never silently break.

---

## 4. Invisible Interaction Craft & 1:1 Physics

Run **1 dominant narrative choreography per viewport scene** paired freely with responsive `1:1` micro-craft:
* **Spatial Origin Awareness:** Drawers, inspection overlays, and notes expand directly (`transform-origin` / `Flip`) from the trigger coordinate that summoned them.
* **Direct `1:1` Manipulation & Exit Momentum:** Draggable rails, interactive scrubbers, sliders, and specimen zooms respond frame-by-frame to pointer velocity and decelerate smoothly on release—remaining **100% interruptible** mid-flight.
* **Speed Discrimination:** High-frequency hover/tab states snap cleanly (`<= 160ms`; sibling dimming `opacity: 0.35`, active `80ms`), saving slow dramatic curves (`0.75s–1.1s`) strictly for chapter thresholds and curtain reveals.

---

## 5. Chiaroscuro Light, Frameless Integration & Sensory Continuity

* **Dissolve Borders Into Field:** Blend photographic edges smoothly into `--field` with multi-stop perimeter masks (`mask-image: radial-gradient(...)` or darkroom vignettes) instead of putting borders around images.
* **Perceptual Gradient Smoothness (`in oklch`):** Compose deep nocturnal voids, atmospheric mists, and backlit skies with `linear-gradient(in oklch, ...)` plus subtle `1.5–3%` film grain so darks never band into ugly digital stripes.
* **Specular Hairline Surfaces (Only for True Glass/Hardware Panels):** Where thin floating UI instruments sit over live texture, use `1px` cursor-tracked `border-box` specular light:

```css
.specular-edge {
  border: 1px solid transparent;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%),
      color-mix(in srgb, var(--ink) 28%, transparent),
      color-mix(in srgb, var(--ink) 8%, transparent) 60%) border-box;
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ink) 10%, transparent);
}
```

* **Non-Blocking Arrival Continuity:** Paint hero headline and primary visual shell immediately (`LCP <= 2.5s`), letting WebGL mist, `SplitText` climbs, or entrance curtains enhance live frames cleanly (`<= 2.5s` timeout safety if asset preloaders run).
* **Opt-In Sensory & Pointer Cues:** Gate surface-aware custom cursors behind `(hover: hover) and (pointer: fine)`. For optional Web Audio atmosphere or tactile clicks, initialize **muted by default**, unlock `AudioContext` strictly on explicit user toggle click, keep a persistent Mute control, and use `gain.exponentialRampToValueAtTime` to prevent speaker pops.
