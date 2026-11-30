#!/usr/bin/env node
/**
 * Deterministic pre-flight check for a generated website.
 * Supports static HTML/CSS, inline <style>, React/Next/Vite JSX/TSX, Astro/Svelte/Vue, and Tailwind CSS.
 * Run: node scripts/check.mjs <project-dir>
 * Exit 1 if any critical finding exists, 2 if no source files exist, 0 otherwise.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || process.cwd());
const SKIP = /(^|[/\\])(node_modules|vendor|dist|build|\.next|\.astro|\.git|coverage)([/\\]|$)/;
const files = [];

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (SKIP.test(p)) continue;
    if (ent.isDirectory()) walk(p);
    else if (/\.(html?|css|js|jsx|ts|tsx|astro|svelte|vue)$/i.test(ent.name)) files.push(p);
  }
}

if (fs.existsSync(root)) walk(root);
if (!files.length) {
  console.error(`No source files found in ${root}`);
  process.exit(2);
}

const readText = (p) => fs.readFileSync(p, "utf8");
const offsetToLine = (src, idx) => src.slice(0, Math.max(0, idx)).split(/\r?\n/).length;
const stripCssComments = (src) => src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));

const htmlFiles = files.filter((f) => /\.html?$/i.test(f));
const componentMarkupFiles = files.filter((f) => /\.(jsx|tsx|astro|svelte|vue)$/i.test(f));
const markupFiles = [...htmlFiles, ...componentMarkupFiles];
const cssFiles = files.filter((f) => /\.css$/i.test(f));
const jsFiles = files.filter((f) => /\.(js|jsx|ts|tsx)$/i.test(f));
const isSpaMode = componentMarkupFiles.length > 0;

// Extract external CSS plus inline <style> blocks with accurate base line offsets
const cssSources = cssFiles.map((file) => ({ file, src: readText(file), baseLine: 1 }));
for (const file of markupFiles) {
  const src = readText(file);
  for (const m of src.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const bodyStart = m.index + m[0].indexOf(m[1]);
    cssSources.push({ file, src: m[1], baseLine: offsetToLine(src, bodyStart) });
  }
}

const findings = [];
const add = (severity, rule, file, line, detail) =>
  findings.push({
    severity,
    rule,
    file: file ? path.relative(root, file) || path.basename(file) : "(project)",
    line,
    detail,
  });

function scanLines(fileList, rule, severity, re, detail) {
  for (const file of fileList) {
    const lines = readText(file).split(/\r?\n/);
    lines.forEach((text, i) => {
      if (re.test(text)) add(severity, rule, file, i + 1, detail || text.trim().slice(0, 110));
    });
  }
}

function scanRegex(sources, rule, severity, re, detailFn) {
  for (const { file, src, baseLine } of sources) {
    const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
    const globalRe = new RegExp(re.source, flags);
    for (const m of src.matchAll(globalRe)) {
      const line = baseLine + offsetToLine(src, m.index) - 1;
      const snippet = m[0].replace(/\s+/g, " ").trim().slice(0, 110);
      add(severity, rule, file, line, detailFn ? detailFn(m) : snippet);
    }
  }
}

/* ---------- 1. Document, Accessibility & Runtime Safety ---------- */
for (const file of htmlFiles) {
  const src = readText(file);
  if (!/<html[^>]*\blang\s*=/i.test(src)) add("critical", "html-lang", file, 1, "missing lang attribute on <html>");
  if (!/<meta[^>]*name\s*=\s*["']viewport/i.test(src)) add("critical", "viewport", file, 1, "missing viewport meta");
  if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*[12](?:\.0)?\b/i.test(src))
    add("critical", "zoom-disabled", file, 1, "browser zoom disabled in viewport meta");
}

const combinedMarkup = markupFiles.map(readText).join("\n");
const skipPattern =
  /<a\b[^>]*href\s*=\s*["']#[^"']+["'][^>]*>[\s\S]{0,80}(?:skip|jump\s+to|main\s+content)|class(?:Name)?\s*=\s*["'][^"']*skip(?:[-_]?link)?\b/i;

if (isSpaMode) {
  if (!/<main[\s>]/i.test(combinedMarkup))
    add("critical", "main-landmark", componentMarkupFiles[0], 1, "no <main> landmark found in component markup");
  if (!/<h1[\s>]/i.test(combinedMarkup))
    add("warning", "one-h1", componentMarkupFiles[0], 1, "no <h1> found in component markup");
  if (!skipPattern.test(combinedMarkup))
    add("warning", "skip-link", componentMarkupFiles[0], 1, "no explicit skip-to-main anchor found");
} else {
  for (const file of htmlFiles) {
    const src = readText(file);
    if (!/<main[\s>]/i.test(src)) add("critical", "main-landmark", file, 1, "no <main> landmark");
    if (!/<h1[\s>]/i.test(src)) add("warning", "one-h1", file, 1, "no <h1> found");
    if (!skipPattern.test(src))
      add("warning", "skip-link", file, 1, "no explicit skip-to-main anchor found");
  }
}

for (const file of markupFiles) {
  const src = readText(file);
  for (const m of src.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const line = offsetToLine(src, m.index);
    if (!/\balt\s*=/i.test(tag)) add("critical", "img-alt", file, line, "img without alt");
    if (!/\bwidth\s*=/i.test(tag) || !/\bheight\s*=/i.test(tag))
      add("critical", "img-dimensions", file, line, "img without width/height (CLS risk)");
    if (/https?:\/\//i.test(tag)) add("warning", "hotlinked-image", file, line, "remote image URL in src");
  }
}

scanLines(
  markupFiles,
  "unmuted-autoplay",
  "critical",
  /<(?:video|audio)\b[^>]*\bautoplay\b(?![^>]*\bmuted\b)[^>]*>/i,
  "autoplay media without muted attribute violates browser/audio etiquette",
);
scanLines(
  markupFiles,
  "div-onclick",
  "warning",
  /<(?:div|span|p|li|section|article)\b(?![^>]*\brole\s*=)[^>]*\bonclick\s*=/i,
  "non-semantic element with click handler (use <button> or <a> for keyboard access)",
);
scanLines(
  markupFiles,
  "sticky-breaking-overflow",
  "warning",
  /<(?:html|body)\b[^>]*\boverflow-x-hidden\b/i,
  "overflow-x-hidden on html/body silently breaks position: sticky (use overflow-x-clip)",
);

/* ---------- 2. Text, Copy & Placeholder Discipline ---------- */
scanLines(markupFiles, "placeholder-text", "critical", /lorem ipsum|coming soon|placeholder text|\bTODO\b|\bdummy\b/i);
scanLines(
  markupFiles,
  "invented-metric",
  "critical",
  /\b\d{1,3}(,\d{3})+\+?\s+(teams|users|customers|companies|clients|developers|people)/i,
);
scanLines(
  markupFiles,
  "banned-copy",
  "warning",
  /\b(seamless|effortless|unlock|elevate|supercharge|reimagine)\b|\bnot just\b|\bwhere\b[^.<>]{1,40}\bmeets\b/i,
);
scanLines(files, "sparkle-glyph", "warning", /[\u2726\u2727\u2728\u2736]/);
scanLines(markupFiles, "empty-href", "critical", /\bhref\s*=\s*["']#["']/i);

/* ---------- 3. Multi-Line CSS + Tailwind Surface Checks ---------- */
const cleanCssSources = cssSources.map((s) => ({ ...s, src: stripCssComments(s.src) }));

scanRegex(
  cleanCssSources,
  "transition-all",
  "critical",
  /transition(?:-property)?\s*:\s*all\b/i,
  () => "transition: all banned (list explicit GPU-composited properties)",
);
scanRegex(
  cleanCssSources,
  "sticky-breaking-overflow",
  "warning",
  /(?:html|body)[^{]*\{[^}]*\boverflow-x\s*:\s*hidden\b/i,
  () => "overflow-x: hidden on html/body silently breaks position: sticky (use overflow-x: clip)",
);
scanRegex(
  cleanCssSources,
  "lcp-hidden-hero",
  "warning",
  /(?:^|[}\s])(?:h1|[.#][\w-]*hero[\w-]*)\s*\{[^}]*\bopacity\s*:\s*0(?:\.0+)?\s*;/i,
  () => "h1/hero set to opacity: 0 at rest (risks stalling LCP paint if JS lags or fails)",
);
scanRegex(
  cleanCssSources,
  "gradient-background",
  "warning",
  /(?:body|html|:root|[.#][\w-]*hero[\w-]*)\s*\{[^}]*?\bbackground(?:-image)?\s*:[^;]*(?:linear|radial|conic)-gradient/i,
  () => "gradient background on root/body/hero surface (verify oklch lighting + grain vs generic wash)",
);
scanRegex(
  cleanCssSources,
  "text-gradient",
  "warning",
  /(?:-webkit-)?background-clip\s*:\s*text/i,
  () => "background-clip: text detected (verify subtle sheen vs generic neon gradient text)",
);
scanRegex(cleanCssSources, "gradient-any", "warning", /(?:linear|radial|conic)-gradient\s*\(/i);
scanRegex(cleanCssSources, "blur-surface", "warning", /backdrop-filter\s*:|filter\s*:\s*blur\s*\(/i);
scanRegex(
  cleanCssSources,
  "pulse-animation",
  "warning",
  /animation(?:-name)?\s*:[^;]*\bpulse\b/i,
);

// Flag 100vh in CSS unless paired with 100dvh in the same declaration block
for (const { file, src, baseLine } of cleanCssSources) {
  for (const m of src.matchAll(/\{[^}]*\}/g)) {
    const block = m[0];
    if (/\b100vh\b/i.test(block) && !/\b100dvh\b/i.test(block)) {
      add("warning", "vh-hard", file, baseLine + offsetToLine(src, m.index) - 1, "100vh without 100dvh fallback");
    }
  }
}

// Tailwind / JSX utility equivalents
scanLines(markupFiles, "transition-all", "critical", /\btransition-all\b/);
scanLines(markupFiles, "text-gradient", "warning", /\bbg-clip-text\b/);
scanLines(markupFiles, "gradient-any", "warning", /\bbg-(?:gradient|linear|radial|conic)-/);
scanLines(markupFiles, "blur-surface", "warning", /\bbackdrop-blur\b|\bblur-(?:2xl|3xl)\b/);
scanLines(markupFiles, "pulse-animation", "warning", /\banimate-pulse\b/);
scanLines(markupFiles, "vh-hard", "warning", /\bh-screen\b|\bmin-h-screen\b|\b100vh\b/);
scanLines(markupFiles, "tight-tracking", "warning", /\btracking-\[-0\.0[4-9]/);

// Focus-visible & reduced-motion presence across CSS or Tailwind markup
const allCssText = cleanCssSources.map((s) => s.src).join("\n");
const allProjectText = files.map(readText).join("\n");
const hasFocusRule = /focus-visible/i.test(allCssText) || /\bfocus-visible:/i.test(allProjectText) || /:focus\b/i.test(allCssText);
if (!hasFocusRule) {
  add("critical", "focus-visible", cssSources[0]?.file || files[0], 1, "no :focus-visible or focus-visible: rule found");
}

const animated =
  /(animation(?:-name)?\s*:|@keyframes|transition(?:-property)?\s*:)/i.test(allCssText) ||
  /\b(?:animate-|transition-)/i.test(combinedMarkup) ||
  jsFiles.some((f) => /\b(gsap|motion|ScrollTrigger|MotionPathPlugin|useScroll|animate\()\b/.test(readText(f)));
const hasReducedMotion =
  /prefers-reduced-motion/i.test(allCssText) ||
  /\bmotion-(?:reduce|safe):/i.test(allProjectText) ||
  /reducedMotion\s*=\s*["']user["']|prefers-reduced-motion/i.test(allProjectText);
if (animated && !hasReducedMotion) {
  add("critical", "reduced-motion", cssSources[0]?.file || files[0], 1, "animation detected without prefers-reduced-motion / MotionConfig fallback");
}

// Font family ceiling (ignore OS fallback chains after primary token and generic keywords)
const SYSTEM_FALLBACKS =
  /^(serif|sans-serif|monospace|system-ui|ui-sans-serif|ui-serif|ui-monospace|cursive|fantasy|inherit|initial|unset|revert|emoji|math|fangsong|-apple-system|BlinkMacSystemFont|Segoe UI|Helvetica Neue|Helvetica|Arial|Georgia|Times New Roman|Times|Courier New|Courier|Apple Color Emoji|Segoe UI Emoji|Segoe UI Symbol|Noto Color Emoji)$/i;
const families = new Set();
for (const m of allCssText.matchAll(/font-family\s*:\s*([^;]+)/gi)) {
  const cleaned = m[1].replace(/var\([^)]*\)/gi, "");
  const parts = cleaned.split(",").map((s) => s.trim().replace(/["']/g, "")).filter(Boolean);
  for (let i = 0; i < parts.length; i++) {
    const name = parts[i];
    if (/^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-sans-serif|ui-serif|ui-monospace|inherit|initial|unset|revert)$/i.test(name)) continue;
    if (i > 0 && SYSTEM_FALLBACKS.test(name)) continue;
    if (i === 0 && /^(-apple-system|BlinkMacSystemFont|ui-sans-serif|ui-serif|ui-monospace|system-ui)$/i.test(name)) continue;
    families.add(name);
  }
}
for (const m of allProjectText.matchAll(/fonts\.googleapis\.com\/css2?\?[^"'\s)]+/gi)) {
  for (const fam of m[0].matchAll(/(?:[?&]family=)([^:&"'\s]+)/gi)) {
    const decoded = decodeURIComponent(fam[1].replace(/\+/g, " "));
    if (decoded) families.add(decoded);
  }
}
if (families.size > 3) {
  add("warning", "font-count", cssSources[0]?.file || files[0], 1, `${families.size} primary font families declared (ceiling 3 incl. mono): ${[...families].join(", ")}`);
}

// Corner radius surface ceiling (exclude reset 0, circle 50%/100%, and pill 999px/9999px)
const IGNORED_RADII = /^(?:0(?:px|rem|em)?|50%|100%|9{2,}(?:px|rem)|inherit|initial|unset)$/i;
const radii = new Set(
  [...allCssText.matchAll(/border-radius\s*:\s*([^;]+)/gi)]
    .map((m) => m[1].trim())
    .filter((v) => !IGNORED_RADII.test(v)),
);
if (radii.size > 3) {
  add("warning", "radius-count", cssSources[0]?.file || files[0], 1, `${radii.size} distinct surface border-radius values (aim for <= 2-3 concentric values)`);
}

/* ---------- 4. Commonplace Trope & Disguised Template Alerts ---------- */
scanLines(markupFiles, "commonplace-3col-cards", "warning", /\bgrid-cols-3\b/);
scanRegex(
  cleanCssSources,
  "commonplace-3col-cards",
  "warning",
  /grid-template-columns\s*:\s*(?:repeat\(\s*3\s*,|1fr\s+1fr\s+1fr\b)/i,
  () => "symmetric 3-equal-column card grid CSS (verify domain necessity vs template card grid)",
);
scanLines(files, "marquee-trope", "warning", /\bmarquee\b/i);

// Pill badge trope (.chip/.badge/.pill + full pill radius or Tailwind rounded-full uppercase label)
scanRegex(
  cleanCssSources,
  "pill-badge-trope",
  "warning",
  /[.#](?:chip|badge|pill|tag)\b[^}]*\{[^}]*border-radius\s*:\s*9{2,}(?:px|rem)\b/i,
  () => "SaaS pill badge wrapper detected above/near headings (remove box/border clutter)",
);
scanLines(
  markupFiles,
  "pill-badge-trope",
  "warning",
  /class(?:Name)?\s*=\s*["'][^"']*\brounded-full\b[^"']*\buppercase\b/i,
  "rounded-full uppercase pill badge trope detected",
);

// Sequential 01..03 numbered step pattern in markup
const numberedSequence = combinedMarkup.match(/>\s*0?1\s*<\/(?:span|div|dt|h\d)>[\s\S]{0,1200}>\s*0?2\s*<\/(?:span|div|dt|h\d)>[\s\S]{0,1200}>\s*0?3\s*<\/(?:span|div|dt|h\d)>/i);
if (numberedSequence) {
  add("warning", "numbered-steps-trope", markupFiles[0], 1, "sequential 01/02/03 numbered step blocks detected (replace textbook steps with visual/spatial craft)");
}

// Text-only entry frame check & static zero-choreography check on full multi-section sites
const totalMarkupLines = combinedMarkup.split(/\r?\n/).length;
const sectionCount = (combinedMarkup.match(/<(?:header|section)\b/gi) || []).length;
if (totalMarkupLines >= 55 && sectionCount >= 2) {
  const firstEntryMatch = combinedMarkup.match(/<header\b[^>]*>[\s\S]*?<\/header>|<section\b[^>]*>[\s\S]*?<\/section>/i);
  if (firstEntryMatch && !/<(?:img|svg|canvas|video|figure)\b/i.test(firstEntryMatch[0])) {
    add("warning", "hero-no-focal-artefact", markupFiles[0], 1, "opening entry block has zero <img>/<svg>/<canvas>/<video> focal visual (avoid blank text-only hero slabs)");
  }
  const hasRealMotion =
    /@keyframes\b|animation-timeline\s*:/i.test(allCssText) ||
    /\b(gsap|ScrollTrigger|MotionPathPlugin|SplitText|Flip|lenis|Lenis|framer-motion|motion\/react|THREE|webgl|getContext\s*\(\s*["']webgl)/i.test(allProjectText) ||
    /createRadialGradient|requestAnimationFrame/.test(allProjectText) && /canvas/i.test(combinedMarkup);
  if (!hasRealMotion) {
    add("warning", "static-no-choreography", jsFiles[0] || cssSources[0]?.file || files[0], 1, "multi-section showcase lacks keyframes, CSS scroll timelines, GSAP/Lenis, Motion, or WebGL/Canvas choreography");
  }
}

/* ---------- 5. Report ---------- */
const rank = { critical: 0, warning: 1 };
findings.sort((a, b) => rank[a.severity] - rank[b.severity] || a.rule.localeCompare(b.rule));
const criticalCount = findings.filter((f) => f.severity === "critical").length;
const warnCount = findings.length - criticalCount;
const byRule = findings.reduce((acc, f) => {
  (acc[f.rule] ||= []).push(f);
  return acc;
}, {});

console.log(`# Deterministic check — ${path.basename(root)}`);
console.log(`Files: ${files.length} (markup ${markupFiles.length}, css ${cssFiles.length}, js/ts ${jsFiles.length})`);
console.log(`Mode: ${isSpaMode ? "Component/SPA" : "Static HTML"}`);
console.log(`Result: ${criticalCount} critical, ${warnCount} warning\n`);

if (!findings.length) console.log("No deterministic findings. Visual inspection across viewports is still required.\n");

for (const [rule, rows] of Object.entries(byRule)) {
  console.log(`## [${rows[0].severity}] ${rule} (${rows.length})`);
  for (const r of rows.slice(0, 8)) console.log(`- ${r.file}:${r.line} — ${r.detail}`);
  if (rows.length > 8) console.log(`- ... ${rows.length - 8} more`);
  console.log();
}

console.log("Deterministic checks cannot judge composition, lighting craft, or spatial originality. Inspect screenshots at 390/768/1024/1440.");
process.exit(criticalCount ? 1 : 0);
