# Scripts

## `check.mjs` — Deterministic Pre-Flight Checker

```bash
node scripts/check.mjs <project-dir>
```

Exit codes: `0` = zero critical findings, `1` = at least one critical finding, `2` = no source files found. Compatible with Node.js 18+.

### What It Checks
- **Static & SPA/React/Tailwind coverage:** Scans `.html`, `.css`, inline `<style>` blocks, and `.jsx`/`.tsx`/`.astro`/`.svelte`/`.vue` files (skipping `node_modules`, `vendor`, `dist`, `build`, `.next`, `.git`).
- **Document, Accessibility & Runtime Safety:** `lang`, viewport meta, zoom not disabled, `<main>` landmark, `<h1>`, explicit skip-to-main anchor, `<img>` `alt` & `width`/`height`, `:focus-visible`, `prefers-reduced-motion` / `<MotionConfig reducedMotion="user">`, unmuted autoplaying `<audio>`/`<video>`, clickable non-semantic `<div>`/`<span>`, `overflow-x: hidden` breaking `position: sticky` on `html`/`body`, and static `opacity: 0` on hero/`<h1>` LCP risk.
- **Copy & Placeholders:** Lorem/TODO/coming soon, invented metrics (`2,847 teams`), banned buzzwords, sparkle glyphs, `href="#"`.
- **Multi-Line CSS & Tailwind Tells:** `transition: all`, root/hero background gradients, `background-clip: text`, blur surfaces, `animate-pulse`, unguarded `100vh` / `h-screen`, tight negative tracking, declared primary font family ceiling (`<= 3`), non-circle/non-pill corner radius count.
- **Disguised Template & Static Slop Alerts (multi-section builds):** Symmetric `3`-column cards (`grid-cols-3`, `repeat(3, ...)`, `1fr 1fr 1fr`), `marquee`, `.chip`/pill badges, `01/02/03` sequential numbered step stacks, text-only opening entry frames missing visual/canvas media (`hero-no-focal-artefact`), and multi-section builds shipping zero kinetic choreography (`static-no-choreography`).

### Verification Fixtures
Re-run after any edit to `check.mjs`:

```bash
node scripts/check.mjs scripts/fixtures/sloppy-saas          # expected: exit 1 (critical findings)
node scripts/check.mjs scripts/fixtures/react-tailwind-slop  # expected: exit 1 (SPA/Tailwind criticals)
node scripts/check.mjs scripts/fixtures/clean-bespoke        # expected: exit 0 (0 critical, 0 warning)
```

A clean exit `0` is a precondition, not visual proof. Always inspect rendered screenshots at `390`, `768`, `1024`, and `1440`.
