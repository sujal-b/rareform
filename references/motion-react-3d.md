# Motion (`motion/react`), SVG Hooks & 3D / Shader Primitives

## Table of Contents
1. [Engine Selection & Spring Calibration](#1-engine-selection--spring-calibration)
2. [Atomic Hydration-Safe React Primitives](#2-atomic-hydration-safe-react-primitives)
3. [Real-Time 3D (R3F / Three.js) & DOM-to-WebGL Sync](#3-real-time-3d-r3f--threejs--dom-to-webgl-sync)
4. [GLSL Fragment Shader Primitives](#4-glsl-fragment-shader-primitives)
5. [Context Loss, Disposal & Frame Hygiene](#5-context-loss-disposal--frame-hygiene)

---

## 1. Engine Selection & Spring Calibration

Use **Motion (`motion/react`, v14.x)** for interruptible UI physics, `layoutId` shared transitions, and `MotionValue` scroll/pointer bindings. Use **Three.js / R3F** or lightweight **GLSL (`< 15KB` via OGL or WebGL2)** strictly when real 3D camera geometry, volumetric atmosphere, or chromatic dispersion earns the GPU cost. Keep total initial JS `< 180KB` gzipped.

```ts
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
export const SPRING_CRISP = { type: 'spring', stiffness: 420, damping: 36, mass: 0.9 } as const;
export const SPRING_WEIGHTY = { type: 'spring', stiffness: 180, damping: 28, mass: 1.2 } as const;
export const SPRING_SCROLL = { stiffness: 120, damping: 24, restDelta: 0.001 } as const;
```

Always wrap the root application in `<MotionConfig reducedMotion="user">`.

---

## 2. Atomic Hydration-Safe React Primitives

### 2.1 Zero-Re-Render Scroll Mapping (`useScroll` + `useTransform` + `useSpring`)
Map container scroll progress (`0 -> 1`) to transforms, clip-paths, SVG `<textPath>` `startOffset`, or CSS custom properties without calling `setState`:
```tsx
const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
const smooth = useSpring(scrollYProgress, SPRING_SCROLL);
const shift = useTransform(smooth, [0, 1], ['0%', '-18%']);
```

### 2.2 Hydration-Safe First-Paint Visibility
Start above-the-fold SSR `<h1>` headings visible at initial paint (`initial={false}`) rather than mounting hero text inside `overflow-hidden` at `y: '108%'` or `opacity: 0`—avoiding stalled LCP metrics and blank renders when JS lags. Reserve entrance climbs for below-fold `whileInView` elements (`viewport={{ once: true, amount: 0.25 }}`).

### 2.3 Shared Layout Continuity (`layoutId` + `AnimatePresence`)
Attach `layoutId` strictly to the single morphing hairline, rail dot, or active indicator—never to giant card wrappers around flowing text/images. Keep `<figcaption>` outside media `overflow-hidden` boxes when combining `AnimatePresence mode="wait"` with `<figure>`, and support Arrow key navigation on custom tablists.

### 2.4 Pointer Capability Guard (`(hover: hover) and (pointer: fine)`)
Gate pointer spotlights, magnetic pills, and optical cursors on actual pointer capability rather than width breakpoints (`hidden md:block` still fires on tablets):
```ts
const finePointer = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
```
Drive `useMotionValue` + `useSpring` inside passive `pointermove` listeners (`{ passive: true }`).

---

## 3. Real-Time 3D (R3F / Three.js) & DOM-to-WebGL Sync

Prefer pre-rendered muted video (`< 6MB`, `playsinline`, poster) or an AVIF canvas sequence unless real-time interactive geometry or dynamic refraction genuinely shapes the product.

* **Lens discipline:** Set camera `fov` cleanly between `26` and `38` (never harsh wide-angle default `75`).
* **Calibrated Lighting:** Balance `1` directional key light, `1` soft studio HDRI (`0.35–0.6`), and `1` subtle rim light tinted from `--signal` or scene light—avoid cheap 3-color neon point-light cliches.
* **Physical Materials:** Dial realistic `roughness` (`0.22–0.78`) with subtle surface variation instead of synthetic chrome `metalness: 1, roughness: 0`.
* **DOM-to-WebGL Plane Sync:** Measure DOM layout anchors with `ResizeObserver` + `IntersectionObserver` (never query `getBoundingClientRect()` inside `useFrame` every frame), aligning WebGL planes cleanly behind or in front of semantic HTML typography.
* **Adaptive Device Scaling:** Under coarse touch pointers or constrained cores (`navigator.hardwareConcurrency <= 4`), cap `dpr` at `[1, 1.25]` and reduce particle/post-processing counts to protect frame rate and battery.

```tsx
const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
<Canvas
  dpr={coarse ? [1, 1.25] : [1, 1.75]}
  frameloop={inView && !contextLost ? 'always' : 'never'}
  camera={{ position: [0, 0.2, 5.2], fov: 32 }}
  gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: ACESFilmicToneMapping }}
  onCreated={({ gl }) => {
    gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); setContextLost(true); });
    gl.domElement.addEventListener('webglcontextrestored', () => setContextLost(false));
  }}
>
```

---

## 4. GLSL Fragment Shader Primitives

When using custom fragment shaders for surface atmosphere, chromatic dispersion, or subtle anti-banding grain:
- Pass semantic uniforms (`uTime`, `uPointer`, `uVelocity`, `uProgress`).
- Keep ambient drift gentle (`uTime * 0.15–0.35`).
- Mix `1.5–3.5%` deterministic hash grain in fragment output so dark or dawn atmospheres stay smooth:

```glsl
float grain = (fract(sin(dot(vUv * 512.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.03;
gl_FragColor = vec4(color + grain, 1.0);
```

Always render a high-resolution static HTML/CSS poster beneath `<Canvas>` so `LCP`, `prefers-reduced-motion: reduce`, and fallback environments remain pristine.

---

## 5. Context Loss, Disposal & Frame Hygiene

- Zero React `setState` inside scroll, resize, `useFrame`, or pointer-move loops.
- Limit active WebGL contexts to `1` per viewport; dispose custom geometries, materials, and textures cleanly (`resource.dispose()`) in `useEffect` unmount hooks so route changes never leak VRAM.
- Use `overflow-x: clip` (never `overflow-x: hidden`) on ancestors housing `position: sticky` scenes, and pair `min-height: 100vh; min-height: 100dvh;` on viewport bands.
