# Motion Primitives: GSAP 3.15, Lenis, Canvas Atmosphere & CSS Scroll

## Table of Contents
1. [Choreographic Mandate & Easing](#1-choreographic-mandate--easing)
2. [Runtime Setup (GSAP 3.15 + Lenis)](#2-runtime-setup-gsap-315--lenis)
3. [Atomic Motion, SplitText & Scroll Choreography](#3-atomic-motion-splittext--scroll-choreography)
4. [Living Atmospheric Canvas Shimmer / Scent Mist Primitive](#4-living-atmospheric-canvas-shimmer--scent-mist-primitive)
5. [Native CSS Scroll, LCP Safety & Reduced-Motion Parity](#5-native-css-scroll-lcp-safety--reduced-motion-parity)

---

## 1. Choreographic Mandate & Easing

Original showcase sites feel alive from scroll `y = 0` onward. Define a Motion Map driving **1 signature spatial/narrative choreography per viewport chapter** plus responsive input-coupled micro-craft (`1:1` pointer, subtle atmospheric canvas, crisp focus contrasts). Never ship a full multi-section showcase with static hover borders alone.

### Calibrated Curves & Durations
- **Micro feedback (hover ink, focus contrast, hairline):** `0.08s–0.18s` (`cubic-bezier(0.33, 1, 0.68, 1)`)
- **Framed media scale / optical iris:** `0.45s–0.75s` (`cubic-bezier(0.16, 1, 0.3, 1)`)
- **Spatial layer displacement & `SplitText` lines:** `0.75s–1.10s` (`expo.out` / `cubic-bezier(0.7, 0, 0.3, 1)`)
- **Scrubbed scroll pipelines:** `ease: "none"` so physical inertia tracks Lenis/wheel natively.

---

## 2. Runtime Setup (GSAP 3.15 + Lenis)

Install pinned npm packages (`gsap`, `lenis`), or for no-bundler static sites load/vendor the browser builds locally into `./vendor/` (`https://cdn.jsdelivr.net/npm/gsap@3/dist/{gsap,ScrollTrigger,SplitText,MotionPathPlugin,Flip}.min.js` + `https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js` — always check `head -c 80` if curling):

```js
// Bundled Vite/Next/Astro (for plain static HTML with UMD scripts, omit imports — globals are registered directly)
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin);

const isCoarse = window.matchMedia('(pointer: coarse)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;
if (!isCoarse && !reduced) {
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

document.fonts.ready.then(() => ScrollTrigger.refresh());
```

*SPA hygiene:* Wrap timelines in `@gsap/react`'s `useGSAP(..., { scope })` or `gsap.context(() => { ... }, root)` and call `ctx.revert()` on unmount.

---

## 3. Atomic Motion, SplitText & Scroll Choreography

### 3.1 LCP-Safe, Descender-Safe `SplitText.create` (GSAP 3.13+)
* **Hero LCP safety:** Keep above-fold `<h1>` visible immediately at `opacity: 1` (never `opacity: 0` at rest in CSS!). On initial hero load, animate subtle tracking, `clip-path` wipe polish, or depth parallax without blinding initial paint; reserve `yPercent: 108` line climbs strictly for scroll-triggered chapters below `y = 0`.
* **Mask padding:** Give `.split-mask` line wrappers `padding-block: 0.12em; margin-block: -0.12em;` so `g`, `y`, `p`, and diacritics never clip.

```js
document.fonts.ready.then(() => {
  gsap.utils.toArray('.reveal-title').forEach((titleEl) => {
    SplitText.create(titleEl, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.95,
          ease: 'expo.out',
          stagger: 0.08,
          clearProps: 'will-change',
          scrollTrigger: { trigger: titleEl, start: 'top 84%', once: true },
        });
      },
    });
  });
});
```

### 3.2 SVG Path Trajectory (`MotionPathPlugin`) & Draw Sync
```js
const len = pathEl.getTotalLength();
gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });

gsap.timeline({ scrollTrigger: { trigger: stageEl, start: 'top 30%', end: 'bottom 70%', scrub: 0.75 } })
  .to(pathEl, { strokeDashoffset: 0, ease: 'none' }, 0)
  .to(travelerEl, {
    motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5], autoRotate: true },
    ease: 'none',
  }, 0);
```

### 3.3 Continuous Multi-Axis / Pinned Scroll With Touch-Snap & Keyboard Sync
* Use `overflow-x: clip` (never `overflow-x: hidden`) on ancestors so `pin` / `position: sticky` works everywhere.
* Under `(max-width: 767px)` or `prefers-reduced-motion: reduce`, render a styled CSS horizontal touch-snap track (`scroll-snap-type: x mandatory; touch-action: pan-x pan-y;`) with accessible index controls.
* On pinned horizontal sections, listen for `focusin` so pressing `Tab` smoothly scrolls the `ScrollTrigger` position to bring focused items cleanly into viewport:

```js
const mm = gsap.matchMedia();
mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
  const tween = gsap.to(trackEl, {
    x: () => -(trackEl.scrollWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: stageEl, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
      end: () => `+=${Math.max(trackEl.scrollWidth - window.innerWidth, 400)}`,
    },
  });
  const onFocus = (e) => {
    const st = tween.scrollTrigger;
    if (!st) return;
    const maxX = Math.max(1, trackEl.scrollWidth - window.innerWidth);
    const ratio = Math.min(1, Math.max(0, e.target.offsetLeft / maxX));
    window.scrollTo({ top: st.start + ratio * (st.end - st.start), behavior: 'smooth' });
  };
  trackEl.addEventListener('focusin', onFocus);
  return () => trackEl.removeEventListener('focusin', onFocus);
});
```

### 3.4 Pointer Depth / Magnetic Optics (`quickTo`) & Preloaders
* Gate strictly behind `(hover: hover) and (pointer: fine)` using `gsap.quickTo(el, 'x'|'y', { duration: 0.35, ease: 'power3.out' })`.
* Keep arrival curtains non-blocking (or `<= 2.5s` hard timeout guarantee) and always call `ScrollTrigger.refresh()` strictly inside the curtain exit `onComplete`.

---

## 4. Living Atmospheric Canvas Shimmer / Scent Mist Primitive

When subtle organic atmosphere (mist, dust motes, liquid diffusion, grain luminance) brings a background world alive cleanly without heavy Three.js bundles, pair a passive `pointer-events: none` low-opacity 2D `<canvas>` inside `IntersectionObserver` + reduced-motion guard:

```js
if (!reduced && canvasEl) {
  const ctx = canvasEl.getContext('2d');
  let raf = 0, w = 0, h = 0, t = 0, active = true;
  const resize = () => { w = canvasEl.width = canvasEl.offsetWidth; h = canvasEl.height = canvasEl.offsetHeight; };
  resize(); window.addEventListener('resize', resize, { passive: true });
  new IntersectionObserver(([e]) => {
    active = e.isIntersecting;
    if (active && !raf) raf = requestAnimationFrame(loop);
  }).observe(canvasEl);
  function loop() {
    raf = 0;
    if (!active) return;
    t += 0.006;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) {
      const gx = w * (0.28 + i * 0.24 + Math.sin(t + i * 1.7) * 0.08);
      const gy = h * (0.38 + Math.cos(t * 0.8 + i) * 0.12);
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.42);
      grad.addColorStop(0, 'rgba(220, 178, 122, 0.07)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
}
```

---

## 5. Native CSS Scroll, LCP Safety & Reduced-Motion Parity

- Progressive native enhancements: `@supports (animation-timeline: view())` for parallax layers and `@view-transition { navigation: auto; }` / `document.startViewTransition()` on multi-page routes.
- Wrap GSAP scroll scrubs inside `gsap.matchMedia()` so `(prefers-reduced-motion: reduce)` immediately restores calm static composition.
- When pairing GSAP timelines with any `<canvas>` WebGL context, pause GSAP (`gsap.globalTimeline.pause()`) on `webglcontextlost` (`e.preventDefault()`) and resume + `ScrollTrigger.refresh()` on `webglcontextrestored`.
- Animate `transform`, `opacity`, and bounded `clip-path` only; drop expensive `backdrop-filter` on mobile viewports.
