---
name: sites-animation
description: >-
  Use for reveals, staggers, transitions, hover feedback, scroll or hero motion,
  and reduced-motion handling in standalone /sites.
when_to_use: Before adding/editing how anything moves on a standalone site under /sites — reveal-on-scroll, stagger, fade/transition, hover/microinteraction, scroll choreography, hero motion, or any prefers-reduced-motion handling.
allowed-tools: Read, Edit, Write, Grep, Glob, Bash(node *), Bash(npx *), WebFetch
paths: "sites/**"
verified: 2026-06-23
---

# Motion & animation for the `/sites` standalone sites

This skill is about **how things move** on a `/sites` page and the **motion governance** that keeps
that motion tasteful and accessible. It is the motion peer of the `/sites` family:

- **`sites-graphics`** — *produces* the visual/3D asset (SVG, OG image, the canvas/Three.js hero
  scene authored against the `design_system/three-system` contracts). It owns *what the asset is*.
- **`sites-animation`** (this skill) — owns *how it moves*: the vendored motion-token layer, the
  reveal/stagger/scroll behavior, and reduced-motion. When a graphic needs motion, the asset comes
  from `sites-graphics`; its **movement** comes from here.
- **`sites-design-system`** — owns *which tokens/colors* (defer to it for the token model and the
  no-cross-repo-`@import` rule, which motion.css obeys too).

## The bridge: the motion system applies to `/sites` only as governance, not as code

`design_system/motion system/` is a **catalog of contracts and governance**, not a runtime package.
Its asset packs are split by engine — `UI Motion/Motion` (CSS), `Complex Scroll Effects/GSAP`,
`Illustration Animations/Lottie`, `3D Experiences/Three.js + React Three Fiber`, etc. — and its
React/runtime wrappers (`@wa-aas/ui-kit/primitives`) **cannot run on a `/sites` page**: sites are
vanilla Astro served as a **flat nginx web root**, so a cross-repo import escapes the served root and
404s (same hard constraint `sites-design-system` documents for tokens).

What *does* cross the bridge is the **engine-agnostic governance** — it constrains behavior, not
implementation, so it applies to vanilla CSS/JS motion just as much as to a React app:

| Catalog file (`design_system/motion system/`) | What it gives you | Applies to `/sites`? |
| --- | --- | --- |
| `motion-intent-map.json` | the 6 intents — **orient / confirm / guide / focus / wait / delight** — each with preferred properties, duration window, easing, and what to avoid | ✅ yes — pick the intent first |
| `motion-accessibility-policy.json` | global rules + duration limits (microinteraction ≤240ms, UI transition ≤360ms, scroll segment ≤700ms) + property policy (prefer `opacity`/`transform`; avoid layout-affecting `top/left/width/height`) + the allowed reduced-motion strategies | ✅ yes — these are hard limits |
| `animation-quality-rubric.json` | the score-it rubric before shipping | ✅ yes |
| `UI Motion/Motion/ui-motion-tokens.json` | a **reference catalog** of intended duration/easing/distance/stagger values | ⚠️ reference only — **not** what the sites re-sync from (different token *names* and *values*; see below) |
| React `@wa-aas/ui-kit/primitives`, GSAP/Lottie/Three runtime packs | runnable engine code | ❌ no — vendor a vanilla equivalent instead |

> ⚠️ **Two different token files — don't confuse them.** `ui-motion-tokens.json` (catalog reference:
> e.g. `standard: 220ms`, stagger `standard: 42ms`) is **not** the file sites mirror. The vendored
> `:root` block in `public/motion.css` is synced from **`design_system/tokens/CSS/primitives/motion.css`**
> (e.g. `--motion-duration-normal: 180ms`, `--motion-stagger-normal: 50ms` — and `app.js`'s
> `STAGGER_MS = 50 // mirrors --motion-stagger-normal` confirms it). **Re-sync from
> `primitives/motion.css`, never from `ui-motion-tokens.json`.**

**Pick the intent first.** Before writing a keyframe, name which of orient/confirm/guide/focus/wait/
delight the motion serves, then take its duration window, preferred properties, and "avoid" list from
`motion-intent-map.json`. Motion without a named intent is the thing the rubric rejects.

## The vendoring reality — how motion is actually wired on a site

Every mature site already has the two-file setup. Don't reinvent it; extend it.

1. **`public/motion.css` — vendored tokens + vanilla primitives.** The `:root` motion custom
   properties (`--motion-duration-*`, `--motion-ease-*`, `--motion-distance-*`, `--motion-stagger-*`)
   are vendored **verbatim** from `design_system/tokens/CSS/primitives/motion.css` (which is generated
   from `design_system/tokens/JSON/core.tokens.json`). The utility classes underneath are the vanilla
   equivalents of the design-system `RevealOnScroll` / `Stagger` / `FadeIn` primitives. **Build new
   motion from these tokens — never magic numbers.** If the source motion tokens change, re-sync the
   `:root` block and bump the header date (same vendoring rule as `tokens.css`).

2. **`public/app.js` — the `IntersectionObserver`.** It adds `reveal-ready` to `<html>`, then adds
   `.is-revealed` to each `[data-reveal]` element as it scrolls into view (`threshold: 0.15`,
   `rootMargin: "0px 0px -10% 0px"`), unobserving after. Inside a `[data-reveal-group]` it sets an
   inline `--reveal-delay` per child (`index * 50ms`) to stagger them.

**Load order matters** in `BaseLayout.astro`: `tokens.css → motion.css → styles.css`. Motion must
load after tokens (it consumes them) and before styles.

### The production reveal contract (use this — it's what the real sites use)

```html
<!-- single element: hidden+offset until it scrolls in, then settles -->
<section data-reveal>…</section>

<!-- direction is optional: up (default) | down | left | right -->
<h2 data-reveal="left">…</h2>

<!-- a group staggers its direct [data-reveal] children automatically -->
<ul data-reveal-group>
  <li data-reveal>one</li>
  <li data-reveal>two</li>   <!-- gets --reveal-delay: 50ms -->
  <li data-reveal>three</li> <!-- gets --reveal-delay: 100ms -->
</ul>
```

The class the observer adds is **`.is-revealed`** (plus `reveal-ready` on `<html>` and
`[data-reveal-group]` for stagger). Author against `.is-revealed`.

> ⚠️ **Starter-template drift — don't copy it.** `sites/_starter-template/public/motion.css` and its
> inline `BaseLayout` script still use the **older `.is-visible`** convention with no
> direction/group/stagger support. The mature sites (`leadcarvan`, `bookwithbenji`, `oneandonlybenji`)
> use **`.is-revealed` + `reveal-ready` + `[data-reveal-group]` + `data-reveal="up|down|left|right"`**.
> Match the mature sites, not the starter. (Re-syncing the starter to `.is-revealed` is a fair small
> follow-up, not part of a feature change.)

## Engines beyond CSS reveal — vendor a vanilla equivalent

When the motion exceeds what `[data-reveal]` covers, **stay vanilla and stay within the governance** —
you cannot pull in the React/runtime pack, so adopt the *pattern*, not the package:

- **Microinteractions** (hover, focus, press, success/confirm): pure CSS `:hover`/`:focus-visible`
  transitions on `opacity`/`transform`/`color`, durations from the vendored tokens, ≤240ms per the
  policy. Reference recipes: `Microinteractions/Motion/microinteraction-recipes.json`.
- **Complex scroll choreography**: if a scroll-linked effect is truly needed, hand-write it with
  `IntersectionObserver` or a throttled scroll handler against the `Complex Scroll Effects/GSAP/`
  contracts — segments ≤700ms, **never** hijack scroll or hide content from source order, honor
  `scroll-trigger-safety.json`. Prefer extending the existing reveal observer over a new library.
- **Hero / 3D motion**: the canvas/Three.js hero scene itself is **`sites-graphics`** territory (it
  authors the asset against `design_system/three-system`); its *motion behavior* — balanced preset,
  idle loop only while visible, reduced-motion static pose — is governed here.
- **Lottie / video**: only if an asset is provided; both need a static poster fallback for reduced
  motion (`poster-fallback` / `static-step-stack`).

## Reduced motion is non-negotiable

Every shipped motion must declare a **reduced-motion strategy** (the policy enumerates them:
`poster-fallback`, `static-step-stack`, `state-only-feedback`, `duration-clamp`,
`static-camera-poster`, `static-particle-poster`, `css-prefers-reduced-motion`). On `/sites` this is
already structured two ways — keep both honest when you add motion:

- **CSS:** wrap movement in `@media (prefers-reduced-motion: no-preference)` and provide a
  `@media (prefers-reduced-motion: reduce)` block that lands content at its resting state (opacity 1,
  no transform). Content must never depend on motion to be visible.
- **JS:** `app.js` short-circuits — if `matchMedia("(prefers-reduced-motion: reduce)")` matches (or
  `IntersectionObserver` is missing), it reveals everything immediately and skips the observer. Any new
  JS-driven motion must do the same.

Hard rules from `motion-accessibility-policy.json`: motion is **never the only cue** for success/
error/navigation/selection; decorative animation must not block text/links/forms/CTAs; long loops
pause when hidden; prefer `opacity`/`transform`, avoid layout-affecting properties and large blur loops.

## Workflow

1. **Name the intent** (orient/confirm/guide/focus/wait/delight) → take its duration/easing/property
   window from `motion-intent-map.json`.
2. **Reach for the existing primitive first** — `[data-reveal]` (+ direction, + `[data-reveal-group]`).
   Most page motion needs nothing more.
3. **If you need new motion**, add it to `public/motion.css` built from the **vendored tokens**
   (`var(--motion-duration-*)` etc.), not magic numbers. New JS motion goes in `public/app.js` and must
   respect the reduced-motion short-circuit.
4. **Add both reduced-motion paths** (CSS `@media` + JS guard).
5. **Stay within limits** — durations under the policy caps; `opacity`/`transform` only unless you've
   justified an `allowedWithReview` property.
6. **Verify** below.

## Verify before declaring done

> **Honesty flag (🟡 advisory / no CI for the site side).** `node design_system/scripts/check-motion-system.mjs`
> validates the **catalog** (manifest, governance files, asset packs) — it does **not** look at
> `/sites` consumption. There is **no CI check** that your site motion honors the governance or
> reduced motion; this skill *is* the guard. Verify by hand. (The motion-system README mentions
> `bun run cf:r2:sync:motion-system` and similar aliases, but those scripts are **not in
> `package.json`** today — don't cite them as runnable. Use the direct `node …` command.)

1. **Intent named & within limits** — duration ≤ the policy cap for its class; properties are
   `opacity`/`transform` (or a justified reviewed property), not layout-affecting.
2. **Reduced motion stills it** — toggle OS "reduce motion" (or emulate in DevTools): motion stops,
   content is fully visible at rest, no information is lost. Both the CSS `@media` and the `app.js`
   guard fire.
3. **Tokens, not magic numbers** — new motion reads from the vendored `--motion-*` custom properties;
   if you changed the source tokens, the `:root` block in `motion.css` was re-synced + dated.
4. **Reveal contract honored** — `.is-revealed` (not `.is-visible`); groups stagger; load order is
   `tokens → motion → styles`.
5. **Catalog still valid** if you touched `design_system/motion system/*`:
   `node design_system/scripts/check-motion-system.mjs`.
6. **Site builds & renders** — run the site's build / `check-static-site.mjs`/`check-site.mjs`;
   confirm the page isn't broken and motion plays (and stills under reduced motion).

## Sources
- Governance: `design_system/motion system/` — `motion-intent-map.json`, `motion-accessibility-policy.json`,
  `animation-quality-rubric.json`, `motion-system-manifest.json`, `README.md`; preview at
  `previews/website-animation-showcase.html`.
- Reference token values: `design_system/motion system/UI Motion/Motion/ui-motion-tokens.json`.
- Vendored token source: `design_system/tokens/CSS/primitives/motion.css` (from `…/JSON/core.tokens.json`).
- Live wiring to copy: `sites/leadcarvan/public/motion.css` + `sites/leadcarvan/public/app.js`.
- Catalog validator: `design_system/scripts/check-motion-system.mjs`.
- Asset *production* (canvas/Three/SVG): the `sites-graphics` skill. Tokens/theme: `sites-design-system`.
  Reduced-motion sibling rules also live in `sites-graphics`.
