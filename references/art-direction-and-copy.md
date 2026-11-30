# Art Direction, Typographic Tension, Atmospheric Palette & Copy

## Table of Contents
1. [Break Muddy Dark Slate & Match Real Materiality](#1-break-muddy-dark-slate--match-real-materiality)
2. [Typography Polarity & Sculptural Scale Craft](#2-typography-polarity--sculptural-scale-craft)
3. [Imagery Grade Audit (Never Paint Over Bad Photos)](#3-imagery-grade-audit-never-paint-over-bad-photos)
4. [Copy Discipline & Domain Purity](#4-copy-discipline--domain-purity)

---

## 1. Break Muddy Dark Slate & Match Real Materiality

Avoid the stereotypical "navy-slate `#151720` background + lighter `#1d2030` rectangle boxes + `#4d4d51` grey border + muted sage button" look. Build palettes directly from **real light behavior, physical pigment, and dramatic tonal contrast**:

* **Pure Depth Without Murk:**
  * *Nocturnal / Atelier / Scent:* true obsidian-carbon (`#09090b` or warm smoked plum `#0d0a0c`), luminous bone parchment (`#f2ede3`), molten amber / burnt ochre / copper leaf / night-dew mineral highlights—plus dramatic inversion into a sunlit stone or cold mist middle chapter instead of flat continuous murk.
  * *Serene / Architectural Paper:* warm travertine / rag linen (`#f1ece2`), deep iron gall ink (`#181715`), sharp vermilion or cobalt stamp, vast open margins balanced against single hairline rules.
  * *Precision / Spatial Instrument:* cool titanium grey or glacial overcast fog, crisp razor ink, electric practical light (`>= 3.0:1`), live working geometry.
* **Frameless Color Integration:** Derive `--field` directly from the deepest or brightest edge pixel of hero media (`cyclorama match`) so imagery appears sculpted out of the page rather than pasted in a box.
* **WCAG Contrast Verification (Required Before Locking Tokens):** Guarantee `--ink` `>= 4.5:1` (`>= 7:1` body target), `--ink-muted` `>= 4.5:1`, and `--signal` `>= 3.0:1` UI / `>= 4.5:1` text-on-fill:

```bash
python -c "
def lum(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[v/12.92 if v<=0.03928 else ((v+0.055)/1.055)**2.4 for v in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
cr=lambda a,b:(max(lum(a),lum(b))+0.05)/(min(lum(a),lum(b))+0.05)
print(round(cr('#YOUR_INK','#YOUR_FIELD'),2), round(cr('#YOUR_SIGNAL','#YOUR_FIELD'),2))
"
```

---

## 2. Typography Polarity & Sculptural Scale Craft

### Never Pair Two Soft Body Serifs (`Fraunces + Spectral`)
Two round/editorial serifs together lack voice contrast and look like a generic recipe blog. Create **structural voice tension**:
1. **High-Contrast Editorial Pair:** Sculptural, crisp display serif (`Bodoni Moda` italic/regular, `Cormorant Garamond` `300/600` contrast, `Instrument Serif` razor tight, `DM Serif Display`, `Playfair` *only with severe modern contrast*, `Cinzel`? avoid over-romanized stone) **x** crisp neutral architectural sans (`Geist`, `Plus Jakarta Sans`, `Instrument Sans`, `Archivo`, `Hanken Grotesk`) for prose and metadata.
2. **Avant-Garde / Kinetic Pair:** Expressive sculptural display (`Syne`, `Unbounded`, `Bricolage Grotesque`, `Big Shoulders Display`) **x** hairline clean grotesk or refined literary serif.
3. **Industrial / Telemetry (Hardware & Dev Only):** Tight compressed grotesque (`Archivo`, `Familjen Grotesk`) **x** crisp monospace (`JetBrains Mono`, `Spline Sans Mono`, `Martian Mono`).

### Scale, OpenType & Kinetic Details
* **Monumental Scale Tension:** Push hero display `8x–14x` base body size (`clamp(4.2rem, 12vw, 11.5rem)` against `1rem` prose), weaving mixed upright + true italic turns inside single display headlines rather than uniform weight blocks.
* **OpenType & Optical Precision:** Enable `font-optical-sizing: auto;`, intentional alternates (`"ss01" 1, "cv01" 1`), `@font-face` metric overrides for zero FOUT shift, `text-wrap: balance;` on headlines, and `text-wrap: pretty;` on prose.
* **Mask & Reflow Hygiene:** Keep multi-line display `line-height >= 0.92`, give masked line wrappers `padding-block: 0.12em; margin-block: -0.12em;` so descenders (`g, y, p`) never slice off, and avoid hovering non-fixed-width variable `wght` inside flowing paragraphs.

---

## 3. Imagery Grade Audit (Never Paint Over Bad Photos)

A luxury, nocturnal, editorial, or architectural website lives or dies by visual plausibility:
* **Curate or Art-Direct From Scratch:** Prefer unified art-directed image generation (`image-generator` when available) for bespoke darkroom, macro, textural, or lighting-matched imagery. If sourcing open stock photography, **inspect every candidate directly via vision (`read_file`) before writing markup.**
* **Instant Rejection List:** Discard immediately—no exceptions—any candidate image containing photographer watermarks (`"Bob P"`), distracting everyday clutter (corrugated roofs, blue plastic ties, wall switches, fluorescent shop tubes, `"NO FUMAR"` signs), harsh daylight flash on a nocturnal brief, or low-res compression. **CSS `filter: brightness()` never rescues a mismatched daylight photograph.**
* **No Fake Decorative SVG Clipart:** Use custom SVG and Canvas exclusively for working optical instruments, motion curves, particle mist, hairlines, and bespoke typography/seals—never abstract blob clipart pretending to be photography.

---

## 4. Copy Discipline & Domain Purity

* **Headlines:** `4–9` concrete sensory words naming real tension or place—never slogan triads (*"Bold. Pure. Rare."*).
* **Deks:** `<= 28` words grounded in specific material truth. **CTAs:** `<Action Verb> + <Concrete Object>` fitting comfortably on one line (`white-space: nowrap` on button labels alongside concise 2–3 word phrasing).
* **Copy Purity:** Remove synthetic buzzwords (`seamless`, `effortless`, `unlock`, `elevate`, `reimagine`, `supercharge`, `"not just X, it's Y"`, `"where X meets Y"`), fabricated stats (`"2,847 collectors"`), fake testimonial logos, and stacked em-dash formulas.
