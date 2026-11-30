# Engineering Hygiene, Art-Directed Assets & Unforgiving Visual Audit

## Table of Contents
1. [WCAG 2.2 Accessibility & Responsive Safety](#1-wcag-22-accessibility--responsive-safety)
2. [Core Web Vitals & Runtime Budgets](#2-core-web-vitals--runtime-budgets)
3. [Environment Probe, Asset Curation & Vision Gate](#3-environment-probe-asset-curation--vision-gate)
4. [Deterministic Pre-Flight, Coverage & Full-Scroll Jury QA](#4-deterministic-pre-flight-coverage--full-scroll-jury-qa)

---

## 1. WCAG 2.2 Accessibility & Responsive Safety

Preserve unmistakable aesthetics without sacrificing clean usability:

* **Keyboard Parity Across Novel Controls:** Every edge-spine nav, corner overlay index, horizontal track, or interactive canvas control needs semantic `<nav>` `<a href>` / `<button type="button">` semantics, visible `:focus-visible` outlines (`>= 3:1`), `Escape`-closable overlays, and `focusin` scroll sync inside pinned tracks. Never place raw `onClick` handlers on bare `<div>`/`<span>` elements.
* **Sticky, Safe-Area & Text Reflow:**
  * Use **`overflow-x: clip`** (never `overflow-x: hidden`) on `html`/`body` wrappers so `position: sticky` and pinned spatial scenes work natively.
  * Keep `min-height: 100vh; min-height: 100dvh;`, target sizes `>= 44px` on touch, mobile input `font-size >= 16px`, zoom enabled, bottom safe-area padding `max(20px, env(safe-area-inset-bottom))`, and explicit `scroll-margin-top`.
  * Keep concise single-line CTA button text (`white-space: nowrap`) alongside `320px` and `200%` text reflow (`scrollWidth <= clientWidth`).
* **Media & Web Audio Etiquette:** Never ship unmuted autoplaying `<audio>` or `<video>`. Keep sound cues muted by default until toggled via a visible Mute/Unmute button.

---

## 2. Core Web Vitals & Runtime Budgets

| Metric / Budget | Target | Enforcement |
|---|---|---|
| **LCP** | `<= 2.5s` (4G) | Hero poster + display `<h1>` painted immediately (`opacity: 1`, `fetchpriority="high"`), zero multi-second JS preloaders |
| **INP** | `<= 200ms` | Zero `setState` inside pointer/scroll handlers; no DOM measurements inside `requestAnimationFrame` |
| **CLS** | `<= 0.1` *(stretch `<= 0.02`)* | Explicit HTML `width` & `height` attributes on every `<img>`, `font-display: swap` + fallback metrics |
| **Preloader Cap (3D/Heavy Canvas Only)** | Non-blocking or `<= 2.5s` fallback | Static hero readable behind curtain; always call `ScrollTrigger.refresh()` inside curtain exit `onComplete` |
| **Initial JS / Transfer** | JS `< 180KB` gzipped; Hero Image `< 300KB`; Total `< 1.8MB` | Local `webp`/`avif` sizing (`max ~1200–1600px`), `playsinline` + muted + poster on loops, DPR `<= 1.75` (`[1, 1.25]` mobile) |

---

## 3. Environment Probe, Asset Curation & Vision Gate

### 3.1 Quick Probe (Mode A Only)
```bash
curl -sI -m 8 https://fonts.gstatic.com | head -1
npx --no-install playwright --version 2>/dev/null || echo "no node playwright"
python -c "import playwright; print(playwright.__version__)" 2>/dev/null || echo "no py playwright"
which chrome chromium google-chrome 2>/dev/null
```

### 3.2 Media Strategy: Art-Directed Quality Above Stock Convenience
1. **Generate Unified Studio Art Direction First (When Aesthetic Precision Matters):** For moody darkroom scenes, nocturnal flora, tactile material close-ups, surreal interiors, or sculptural products, use your image generation capability (`image-generator` subagent or available generator) specifying **exact background pigment matching `--field`, chiaroscuro directional key light, camera lens (`50mm` / `100mm macro`), crop composition, and fine film grain** so every asset melts seamlessly into the site without frames or borders.
2. **Curate Open Licensed Photography Only With Vision Audit (Wikimedia Commons API):**
   ```text
   https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=<subject>&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600&format=json
   ```
   *Mandatory Attribution:* Record creator, license + URL, source page, and edits in `CREDITS.md` and site colophon.
3. **Mandatory Vision Inspection Gate (ZERO Blind Downloads):** Read **every downloaded or generated image directly (`read_file`) before referencing it in HTML**. Reject immediately if it contains:
   - photographer signature watermarks,
   - ugly everyday clutter (tin roofs, nylon string, light switches, painted industrial signs, fluorescent tubes),
   - bright midday flash on a dark/moody palette, or awkward framing.
   Never hope `filter: brightness()` will rescue an off-mood daylight photo—discard it and generate a clean cohesive plate instead!
4. **Local Vendoring:** Download assets and fonts/libs locally (verify `head -c 80` on curled files so 404 HTML is never saved), compress to local `webp`/`avif`/`jpg` with explicit `width` and `height`.

---

## 4. Deterministic Pre-Flight, Coverage & Full-Scroll Jury QA

### 4.1 Deterministic Pre-Flight
```bash
node scripts/check.mjs <project-dir>
```
Zero `[critical]` findings required (`exit 0`); examine and resolve or justify every `[warning]`—especially template warnings (`hero-no-focal-artefact`, `pill-badge-trope`, `numbered-steps-trope`, `static-no-choreography`, `commonplace-3col-cards`).

### 4.2 Browser Section & Coverage Check (`1440x900`)
```js
({
  overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  sections: [...document.querySelectorAll("header, main > section, main > article, footer")].map((s) => {
    const r = s.getBoundingClientRect();
    const boxes = [...s.querySelectorAll("h1,h2,h3,p,img,svg,canvas,video,table,figure,a,button,input")]
      .filter((el) => el.offsetParent !== null || el.tagName.toLowerCase() === "svg")
      .map((el) => el.getBoundingClientRect());
    const cols = 24, rows = 16, cw = Math.max(1, r.width) / cols, ch = Math.max(1, r.height) / rows;
    let covered = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = r.left + (x + 0.5) * cw, py = r.top + (y + 0.5) * ch;
        if (boxes.some((b) => px >= b.left && px <= b.right && py >= b.top && py <= b.bottom)) covered++;
      }
    }
    return {
      id: s.id || s.tagName.toLowerCase(),
      h: Math.round(r.height),
      artefacts: s.querySelectorAll("img, svg, canvas, figure, video, table").length,
      coveragePct: Math.round((covered / (cols * rows)) * 100),
    };
  }),
});
```

### 4.3 Multi-Scroll Visual Inspection & Self-Rating Gate
1. Capture screenshots at **`1440x900`** across **hero (`y=0`), every middle scroll chapter, and footer**, plus **`1024x768`**, **`768x1024`**, and **`390x844`**.
2. Inspect every capture directly with vision: verify HTML grid wrappers align (never let an uncontained figure spill taller than `1.15 * viewportHeight` cleanly unstyled), verify zero awkward CTA wrapping, zero boxed `#1d2030` card clutter, zero off-tone photography, and lively scroll choreography.
3. Verify `320px` CSS reflow, keyboard `Tab` focus visibility through pinned tracks, and `prefers-reduced-motion: reduce`.
4. Score honestly against the 5-Point Jury Litmus Test (`SKILL.md`). If anything feels safe, ordinary, static, or `< 8.5/10`, fix it—then verify one final confirming pass. Report `"not visually verified (static check only)"` honestly if no browser exists.
