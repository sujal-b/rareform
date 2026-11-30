# rareform

[![skills.sh](https://img.shields.io/badge/skills.sh-sujal--b%2Frareform-111111?style=flat-square)](https://skills.sh)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111?style=flat-square)](LICENSE)
[![Node](https://img.shields.io/badge/check.mjs-Node%2018%2B-111111?style=flat-square)](scripts/check.mjs)

Architectural invention and high-craft frontend skill for AI coding agents. Stops models from settling on generic card-and-chip templates—enforcing bespoke spatial skeletons, stark typographic contrast, vision-audited imagery, real GSAP/Motion/WebGL physics, and deterministic pre-flight verification.

---

## Live Output Proof (5 One-Shot Prompts, Flash Tier)

Every example below was built in a single pass with `rareform` using a Flash-tier model (`0` critical findings on `scripts/check.mjs`, `0` browser runtime errors):

![Four distinct first frames built with rareform: nocturnal perfumery, sunlit terracotta courtyard, Berlin vinyl archive, and React Three.js orbital observatory](.github/assets/showcase-worlds.jpg)

| Domain Prompt | Architecture & Stack | Visual & Interactive Shift |
|---|---|---|
| **Vespera Botanica** *(Nocturnal Perfumery)* | Static HTML + GSAP `ScrollTrigger` / `MotionPath` / Lenis | Obsidian darkroom entry (`#0c0809`) inverting to warm rag paper (`#efe6d5`), rotatable 72-tick brass aperture dial, scroll-driven copper alembic |
| **Barro Luz** *(Oaxaca Architectural Ceramics)* | Static HTML + Canvas/JS + GSAP | Midday terracotta light wash, arched cobalt tile study, interactive courtyard solar dial (`12:40`) casting live celosía wall shadows |
| **Klangwerk 94** *(Berlin/Detroit Vinyl Pressings)* | Static HTML + `Big Shoulders Display` + GSAP + Web Audio | Brutalist vertical index rail, macro lathe grooves, `1:20` sound-system elevation with interactive `27.8 Hz` excursion fader (muted by default) |
| **Kessler Telemetry** *(Orbital Debris Observatory)* | React + Vite + Tailwind + `motion/react` + Three.js | Lit 3D planetary horizon & starfield glint overlay, optical Cassegrain ray-path chapter, zero-re-render telemetry HUD |
| **Sinefold** *(Browser Spatial FM Synthesizer)* | Static HTML + Canvas + Web Audio + GSAP | Playable polar azimuth stage, live 4-operator harmonic node graph, 16-step pitch/azimuth sequencer, muted-first transport dock |

### Domain-Native Instruments & Responsive Translation

Instead of decorative SVG illustrations or grey bordered feature cards, `rareform` drives real interactive proof paired with intentional desktop-to-mobile structure:

![Interactive physics and scroll polarity shifts: solar sundial wall, copper still alembic trail, sub-bass excursion fader, and 4-operator FM patch synth](.github/assets/showcase-instruments.jpg)

![Dual-timezone harvest track alongside 390px mobile responsive layout](.github/assets/timeline-and-mobile.jpg)

---

## Install

Via [skills.sh](https://skills.sh) (Claude Code, Cursor, Codex, Gemini CLI, Antigravity):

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

```text
Use the rareform skill to build a website for [brand/product], an original showcase with domain-authentic copy, bespoke interaction choreography, and verified mobile/accessibility parity.
```

---

## How It Works

Instead of hardcoding layout recipes (which agents blindly copy onto unrelated briefs), `rareform` enforces an architectural reasoning pipeline paired with an automated code gate:

```mermaid
flowchart LR
    A["1. Disqualify Baseline<br/>(cards, pills, 01–04 stacks)"] --> B["2. Diverge on 3 Axes<br/>(skeleton, instrument, light)"]
    B --> C["3. 5-Point Jury Litmus<br/>(silhouette, y=0 media, contrast)"]
    C --> D["4. Copy & Semantic Shell<br/>(320px–1440px, vision-checked art)"]
    D --> E["5. Motion & Shaders<br/>(GSAP+Lenis or Motion+R3F)"]
    E --> F["6. check.mjs + Full-Scroll QA<br/>(4 viewports, subtract bloat)"]
```

### Task Modes & Progressive Loading

Agents read only the modules needed for the job:

| Mode | Scope | Files Loaded |
|---|---|---|
| **Mode A** — Greenfield Site | Creative loop, asset curation, runtime motion, 4-viewport QA | `SKILL.md` + 2 design refs + 1 runtime ref |
| **Mode B** — Elevate Existing App | Refactor generic UI shells while keeping routes, state & brand assets intact | `SKILL.md` + design refs + `check.mjs` |
| **Mode C** — Hero / Audit | Scoped component craft or deterministic review | Target ref + `check.mjs` |

---

## Deterministic Pre-Flight (`scripts/check.mjs`)

Zero-dependency Node `18+` scanner supporting static HTML, CSS, inline `<style>`, React/Next/Vite JSX/TSX, Astro/Svelte/Vue, and Tailwind CSS:

```bash
node scripts/check.mjs <project-dir>
```

| Category | Enforced Checks |
|---|---|
| **Disguised Slop Tells** | Text-only opening block (`hero-no-focal-artefact`), SaaS pill badges (`pill-badge-trope`), stacked `01–03` step lists (`numbered-steps-trope`), static multi-section pages (`static-no-choreography`), symmetric 3-col grids (`grid-cols-3`, `repeat(3, ...)`), `marquee` |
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
