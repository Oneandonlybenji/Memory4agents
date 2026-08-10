---
name: sites-graphics
description: >-
  Use to create or wire SVGs, icons, diagrams, OG images, and canvas/Three.js
  visuals in /sites; use sites-animation for motion behavior.
when_to_use: Before creating, editing, optimizing, or wiring any image / icon / illustration / diagram / social-OG image / hero graphic on a standalone site under /sites. (For motion behavior — reveal/stagger/scroll/transition + reduced-motion — use `sites-animation`.)
allowed-tools: Read, Edit, Write, Grep, Glob, Bash(node *), Bash(npx *), WebFetch
paths: "sites/**"
verified: 2026-06-19
---

# Graphics & assets for the `/sites` standalone sites

Visual assets for a `/sites` site are **created as code or vector and vendored into the site's
own web root** — same standalone model as `sites-design-system` (tokens) and `sites-structured-data`
(JSON-LD). This skill covers making the *assets that go in the page*: brand marks, icons,
illustrations/diagrams, social/OG images, and animation.

For *which colors/tokens* an asset uses, defer to `sites-design-system`. For *where copy goes*,
`copywriting`. For *populating a provided photographic/raster image into a slot* (the photo case this
skill punts on below) and for auditing empty image slots, use **`sites-images`**. For **how an asset
moves** — reveal-on-scroll, stagger, transitions, scroll choreography, microinteractions, and the
motion governance/reduced-motion rules — defer to **`sites-animation`**. This skill is the **visual
production** peer; `sites-animation` is the **motion** peer.

## The one rule — flat root, absolute paths, vendored & theme-aware

> **`public/` is the entire nginx web root.** Assets live in `sites/<site>/public/assets/` and are
> referenced by **absolute `/assets/…` paths** (and absolute URLs in OG/JSON-LD meta). No cross-repo
> import; the build copies `public/` → `dist/` — **author in `public/`, never `dist/`.**

And: **vector assets are token-driven and theme-aware.** Site SVGs use `fill="var(--token)"` /
`currentColor` (see `sites/leadcarvan/public/assets/logo.svg`) so they track light/dark mode and the
brand palette — never bake a raw hex into a logo/icon that should follow the theme.

## Be honest about what an agent can produce

| Author directly (do this) | Source / placeholder (flag, don't fake) |
| --- | --- |
| **SVG** — logos, favicons, icons, decorative patterns, article **diagrams** (the strongest fit) | **Photographic** heroes (real rooftops, portraits) — cannot be drawn; source a licensed photo or leave a labelled placeholder |
| **OG/social images** authored as SVG → rasterized to PNG/JPG (1200×630) | Brand photography / logos owned by a third party |
| **Canvas / Three.js** generative hero scenes (code, not bitmaps) | |
| **Optimization & wiring** of any of the above (incl. existing raster) | |

> Making any of these **move** (reveal, fade, stagger, scroll choreography, hero motion) is
> **`sites-animation`**'s job — author the asset here, animate it there.

Never invent a fake photo, a logo you don't have rights to, or a stat-laden infographic with
numbers you made up. Author the vector/animation; for photographic needs, say so and leave a clean placeholder.

## Asset taxonomy (what lives in `public/assets/`)

| Asset | Format | Conventions |
| --- | --- | --- |
| `favicon.svg` | SVG | small, simple, token/`currentColor`; `<link rel="icon">` in `BaseLayout.astro` |
| `logo.svg` | SVG | token-driven (`var(--<site>-logo-*)`), theme-aware; also referenced as an absolute URL in JSON-LD |
| icons | SVG (inline or file) | `currentColor` so they inherit text color; `role="img"`+`<title>` or `aria-hidden` if decorative; consistent stroke/viewBox |
| `hero-pattern.svg` / decorative | SVG | `aria-hidden`, low-contrast, token colors; tile/repeat-friendly |
| `*-hero.png` / `.jpg` | raster | provide a modern format **and** a fallback; size to display; lazy-load below the fold |
| `social-preview.{jpg,png,svg}` | OG image | **1200×630**, readable at small size; absolute URL in `og:image`/`twitter:image` + JSON-LD |
| `diagrams/*.svg` | SVG | article visuals; the solar set uses a 4-part pattern per article: `-hero`, `-primary-diagram` (+ `-fallback`), `-side-panel-visual`, `-table-support`. Match it when adding article diagrams. |

## Hero canvas — the one moving asset that lives here

CSS motion (`public/motion.css` + the `[data-reveal]` reveal system) and all other page motion is
owned by **`sites-animation`** — go there for reveal/stagger/scroll/transition behavior and the
motion-token vendoring. What stays in *this* skill is **authoring the canvas/Three.js hero asset**;
its *motion behavior* (balanced preset, idle-loop-while-visible, reduced-motion static pose) is
governed by `sites-animation`, but the scene itself is a graphics-production artifact:

- **Canvas / Three.js hero (`src/scripts/hero-scene.ts`).** This is a site's **vanilla adoption of
   `design_system/three-system`** — which is a **catalog of contracts, not a runtime package**, so
   standalone vanilla-Astro sites hand-write the scene against its contracts. Honor them:
   - `performance-presets.json` → **"balanced"** for a public hero (DPR capped [1, 1.5], ≤1800 particles, idle loop only while visible).
   - `canvas-wrapper-contract.md` → explicit renderer flags, `ResizeObserver` sizing, dispose every resource on teardown.
   - Also: `animation-grammar.json`, `camera-choreography-rules.json`, `asset-quality-gates.json`, `runtime-capability-matrix.json`.
   - Import via an Astro `<script>` (not `public/app.js`) so Vite bundles `three` into a hashed `/_astro/*.js` that resolves under the flat root.

## Accessibility & performance gates (non-negotiable)

- **Reduced motion:** every animation must honor `@media (prefers-reduced-motion: reduce)` — CSS motion stops; the canvas hero renders a **single static pose, no loop**.
- **Graceful fallback:** if WebGL is unavailable, **do not mount** the canvas; the DOM/CSS hero stays as fallback. Raster needs modern-format + fallback.
- **Decorative vs meaningful:** decorative SVG/`<canvas>` → `aria-hidden="true"`; meaningful imagery → `<title>`/`alt`.
- **Optimize before commit:** run SVGO on hand/AI-authored SVG (`npx svgo <file>`), strip editor cruft/metadata, round coordinates; size raster to display and prefer webp/avif + fallback. (No `svgo`/`sharp` is in repo deps — use `npx`.) Check `asset-quality-gates.json` for the three-system thresholds.
- **Contrast:** asset colors that carry meaning must hold WCAG AA in both themes (ties into `sites-design-system`).

## Workflow

1. **Pick the asset type** from the taxonomy and decide author-vs-source honestly.
2. **Author in `public/assets/`** (vector/OG) or `src/scripts` (canvas) / `public/motion.css` (CSS motion). Use `var(--token)`/`currentColor`, not raw hex.
3. **Wire it** with an absolute `/assets/…` path in the page/layout (and absolute URL in OG/JSON-LD meta). Edit `public/`, not `dist/`.
4. **Optimize** (SVGO / raster sizing) and add the a11y attributes + reduced-motion handling.
5. **Verify** below.

## Verify before declaring done

1. **Path resolves under the flat root** — absolute `/assets/…`, file in `public/` (not only `dist/`), no cross-repo reference.
2. **Theme-aware** — SVG uses tokens/`currentColor`; renders correctly in light *and* dark.
3. **Reduced-motion + fallback** — animation stills under `prefers-reduced-motion`; canvas falls back to the DOM hero with WebGL off.
4. **Optimized & a11y** — SVGO-clean; decorative assets `aria-hidden`, meaningful ones titled/`alt`; OG image is 1200×630.
5. **Site builds & renders styled** — run the site's build / `check-static-site.mjs`/`check-site.mjs`; confirm the asset appears and the page isn't unstyled/broken.
6. **solar + hvac diagram sets stay consistent** if you touched one.

## Sources
- Canvas/3D contracts: `design_system/three-system/*` (`canvas-wrapper-contract.md`, `performance-presets.json`, `animation-grammar.json`, `asset-quality-gates.json`).
- Motion tokens: `design_system/tokens/CSS/primitives/motion.css`; asset tokens: `design_system/base/tokens/assets/asset-variables.css`.
- Token/theme rules: the `sites-design-system` skill. Page copy: the `copywriting` skill. JSON-LD/OG meta: the `sites-structured-data` skill.
