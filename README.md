# rareform

[![skills.sh](https://img.shields.io/badge/skills.sh-sujal--b%2Frareform-111111?style=flat-square)](https://skills.sh)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111?style=flat-square)](LICENSE)
[![Node](https://img.shields.io/badge/check.mjs-Node%2018%2B-111111?style=flat-square)](scripts/check.mjs)

Architectural invention and high-craft frontend skill for AI coding agents. Stops models from settling on generic card-and-chip templates—enforcing bespoke spatial skeletons, stark typographic contrast, vision-audited imagery, real GSAP/Motion/WebGL physics, and deterministic pre-flight verification.

---

## Live Output Proof

Generated from a single brief (*"small-batch nocturnal perfumery in Kyoto and Marseille"*) using a **Flash-tier model** guided by `rareform`:

![Rareform showcase grid: hero darkroom entry, rotating brass aperture dial, scroll-scrubbed copper alembic, and hover-peek harvest ledger](.github/assets/showcase-grid.jpg)

![Rareform dual-timezone Kyoto and Marseille timeline alongside 390px mobile responsive layout](.github/assets/timeline-and-mobile.jpg)

What changed compared to standard AI output:
* **Unseen structural skeleton:** Left night-hours spine, rotatable 72-tick SVG optical dial (`1:1` pointer drag + release inertia), scroll-inverted paper polarity (`#0c0809` to `#efe6d5`), and `MotionPathPlugin` condensate trace.
* **Typography & chromatic restraint:** Contrasting `Instrument Serif` + `Familjen Grotesk` over seamless edge-masked engravings instead of dual-serif defaults inside `#1d2030` bordered cards.
* **Touch & accessibility parity:** Clean translation to `390×844` mobile, keyboard `Tab` arrow controls, `prefers-reduced-motion`, and zero critical findings on `check.mjs`.

---

## Install

Via [skills.sh](https://skills.sh) (works with Claude Code, Cursor, Codex, Gemini CLI, and Antigravity):

```bash
# Install into the current repository
npx skills add sujal-b/rareform

# Or install globally across projects
npx skills add sujal-b/rareform -g
```

Or clone directly into your agent skills folder:

```bash
git clone https://github.com/sujal-b/rareform.git .agents/skills/rareform
```

### Usage

Reference `rareform` naturally when prompting:

```text
Use the rareform skill to build a website for [brand/product], an original showcase with domain-authentic copy, bespoke interaction choreography, and verified mobile/accessibility parity.
```

---

## How It Works

Instead of hardcoding specific layout tricks (which agents blindly mash together), `rareform` forces an architectural reasoning chain backed by an enforceable code gate:

```mermaid
flowchart LR
    A["1. Disqualify Baseline<br/>(cards, pills, 01–04 stacks)"] --> B["2. Diverge on 3 Axes<br/>(skeleton, instrument, light)"]
    B --> C["3. 5-Point Jury Litmus<br/>(silhouette, y=0 media, contrast)"]
    C --> D["4. Copy & Semantic Shell<br/>(320px–1440px, vision-checked art)"]
    D --> E["5. Motion & Shaders<br/>(GSAP+Lenis or Motion+R3F)"]
    E --> F["6. check.mjs + Full-Scroll QA<br/>(4 viewports, subtract bloat)"]
```

### Modes & Progressive Disclosure

Agents load only what the task demands:

| Mode | Scope | Files Loaded |
|---|---|---|
| **Mode A** — Greenfield Site | Full creative loop, asset curation, runtime motion, 4-viewport QA | `SKILL.md` + 2 core refs + 1 runtime ref |
| **Mode B** — Elevate Existing App | Refactor generic shells/cards while preserving routes, data hooks & brand assets | `SKILL.md` + design refs + `check.mjs` |
| **Mode C** — Hero / Audit | Scoped component craft or deterministic pre-flight review | Target ref + `check.mjs` |

---

## Deterministic Pre-Flight (`scripts/check.mjs`)

Zero-dependency Node `18+` scanner covering static HTML, CSS, inline `<style>`, React/Next/Vite JSX/TSX, Astro/Svelte/Vue, and Tailwind CSS:

```bash
node scripts/check.mjs <project-dir>
```

| Category | Enforced Checks |
|---|---|
| **Disguised Slop Tells** | Text-only entry frame (`hero-no-focal-artefact`), SaaS `.chip`/pill badges (`pill-badge-trope`), stacked `01–03` step lists (`numbered-steps-trope`), zero-choreography multi-section pages (`static-no-choreography`), symmetric 3-col grids (`grid-cols-3`, `repeat(3, ...)`), `marquee` |
| **Engineering & A11y** | Missing `<main>`, `<h1>`, `lang`, viewport zoom locks, skip anchor, `<img>` `alt`/`width`/`height`, `:focus-visible`, `prefers-reduced-motion` / `MotionConfig`, unmuted `autoplay` media, clickable `<div>`/`<span>`, `overflow-x: hidden` breaking `position: sticky`, hero `opacity: 0` LCP risk |
| **Polish & Copy** | `transition: all`, unguarded `100vh` without `100dvh`, `lorem`/`TODO`, invented metrics (`2,847 teams`), buzzwords (`seamless`, `elevate`, `reimagine`), font/surface-radius ceilings |

---

## Repository Contents

```text
rareform/
├── SKILL.md                                    # Core reasoning gate, 5-point jury test & mode routing
├── references/
│   ├── structural-invention-and-craft.md       # Unseen spatial skeletons, 1:1 physics & touch translation
│   ├── art-direction-and-copy.md               # Typographic polarity, chiaroscuro palettes & asset vision gate
│   ├── motion-gsap.md                          # GSAP 3.15, Lenis, SplitText, MotionPath & Canvas shimmer
│   ├── motion-react-3d.md                      # motion/react v14, Three.js/R3F hygiene & GLSL grain shaders
│   └── engineering-resources-audit.md          # WCAG 2.2, CWV, Wikimedia/asset sourcing & multi-scroll QA
├── scripts/
│   ├── check.mjs                               # Zero-dependency pre-flight static/SPA checker
│   ├── README.md                               # Checker documentation & fixture commands
│   └── fixtures/                               # Verification baselines (sloppy-saas, react-tailwind-slop, clean-bespoke)
└── LICENSE
```
