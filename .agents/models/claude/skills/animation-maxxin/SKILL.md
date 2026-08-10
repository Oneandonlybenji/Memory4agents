---
name: animation-maxxin
description: >-
  Use for motion in WA-AAS apps or sites: transitions, reveals, microinteractions,
  loading, scroll, Lottie/Rive, 3D/canvas, and reduced-motion behavior.
when_to_use: Before adding, changing, reviewing, or debugging motion on any WA-AAS product or marketing surface, or whenever the user invokes animationMAXXin.
allowed-tools: Read, Edit, Write, Grep, Glob, Bash(bun run *), Bash(node *)
verified: 2026-07-18
---

# animationMAXXin

Make motion explain state, hierarchy, and causality. Earn every moving frame. Do not add motion just
to make a surface look busy or “premium.”

This is the cross-repo motion router. Treat older references to an `app-motion` skill as references
to this skill. For a flat Astro site under `/sites`, also load **`sites-animation`** and treat its
vendoring and reveal contract as the platform-specific authority.

## Read the live contracts first

Before editing, read the files that govern the exact surface:

- `design_system/motion system/motion-intent-map.json`
- `design_system/motion system/motion-accessibility-policy.json`
- `design_system/motion system/animation-quality-rubric.json`
- `design_system/tokens/CSS/primitives/motion.css`
- `design_system/tokens/CSS/global/motion-primitives.css`
- the nearest `AGENTS.md`, README, app styles, and existing animation implementation

For React primitives, inspect `apps/app-shell-app/shell_components/motion.tsx`. It is the authoring
source. Apps consume its generated package surface through `@wa-aas/ui-kit`; never hand-edit
`design_system/base/mirrored-components/**`. If shared primitive source changes, regenerate the kit.

## Build the motion brief

Write down these decisions before choosing an effect:

1. **State change:** What became visible, selected, saved, invalid, pending, reordered, or dismissed?
2. **Intent:** Choose exactly one primary intent: `orient`, `confirm`, `guide`, `focus`, `wait`, or
   `delight`.
3. **Focal hierarchy:** Name the one primary movement in the viewport band. Keep supporting motion
   quieter, shorter, and later.
4. **Trigger and lifecycle:** Define start, settle, interruption, reversal, exit, cleanup, and what
   happens when the element leaves the viewport.
5. **Timing:** Select duration, easing, distance, spring, and stagger from canonical tokens and the
   intent window. Make exit motion faster than entry motion.
6. **Reduced-motion equivalent:** Preserve the same state and information without travel, spin,
   zoom, scrub, or a loop.
7. **Proof:** Name the automated checks and the manual browser states that will demonstrate the
   result.

If these decisions do not justify motion, leave the surface still.

## Choose the smallest capable engine

Use this order. Do not start by adding a dependency.

| Need | Preferred implementation | Constraint |
| --- | --- | --- |
| Simple fade, slide, scale, or stagger | Canonical `[data-motion]` CSS primitives and `--motion-*` tokens | Keep content visible without animation |
| React entrance, exit, press, or in-view reveal | `MotionBox`, `FadeIn`, `SlideIn`, `ScaleIn`, `Stagger`, `RevealOnScroll`, `PressableMotion` from `@wa-aas/ui-kit` | Use built-in reduced-motion behavior |
| App-local state choreography beyond shared primitives | `motion/react`, only after confirming the shared primitive cannot express it | Reuse token timing and `useReducedMotion` |
| List insertion, removal, or reflow | Shared lazy `useAutoAnimate` adapter | Disable or settle instantly for reduced motion |
| Complex sequenced or scroll-tied scenes | Shared lazy GSAP/ScrollTrigger adapter | Browser-only, no scroll hijack, clean up on unmount |
| Illustration playback | Shared `LottiePrimitive` or `RivePrimitive` | Require poster/fallback and app-local optional dependency |
| 3D, shader, or particle experience | Existing Three/R3F/WebGPU catalog and wrappers | Static fallback, visibility pause, explicit draw/particle budget |
| Flat Astro site under `/sites` | `sites-animation` vanilla `motion.css` + observer contract | React primitives and cross-repo imports do not run there |

Keep optional engines app-local and lazy. Check `design_system/base/library-catalog.json` before
adding one. Check `design_system/assets/asset-catalog.json` before promoting a new shared animation
asset. Never describe a reference-only candidate as installed.

## Compose motion like a product designer

- Use one primary focal movement per viewport band. Do not run competing loops beside forms,
  tables, editors, or active reading.
- Prefer opacity and transform. Treat `clip-path`, filter, and background-position as review-only.
  Avoid animating top, left, width, or height unless measured and explicitly justified.
- Keep travel small. Use the canonical distance tokens; avoid large lateral sweeps, camera
  fly-throughs, surprise zoom, and full-field parallax.
- Use the duration window for the named intent. Respect the policy caps: microinteractions at or
  below 240ms, UI transitions at or below 360ms, and each scroll segment at or below 700ms.
- Use canonical stagger tokens. Stagger to explain order, not to make users wait for a reveal train.
- Make hover and press feedback reinforce the existing affordance. Never move a target away from the
  pointer, obscure focus, or change the hit area.
- Pair `wait` motion with text, progress, or a meaningful state. A spinner alone is not progress.
  Avoid stacking a bootstrap loader, route loader, skeleton, and local spinner for one operation.
- Keep route and layout motion interruptible. Do not delay navigation, focus placement, reading, or
  access to page-critical text, links, forms, or CTAs.
- Reserve `delight` for moments where it cannot compete with task completion. Let decorative motion
  recede after comprehension.

## Implement against repo-owned primitives

For React, prefer the shared package surface:

```tsx
import {
  DesignSystemMotionProvider,
  RevealOnScroll,
  Stagger,
  StaggerItem,
} from "@wa-aas/ui-kit";
```

Use `DesignSystemMotionProvider` at an existing provider boundary, not around every component.
Prefer shared presets over re-creating variant objects in each app. If a reusable primitive is
missing, follow the **components** skill: author it in
`apps/app-shell-app/shell_components/`, regenerate the ui-kit mirror, and test consumers.

For CSS-only motion, use `var(--motion-duration-*)`, `var(--motion-ease-*)`,
`var(--motion-distance-*)`, and `var(--motion-stagger-*)`. Do not copy current literal values into
app CSS. Wrap movement in `prefers-reduced-motion: no-preference`, then provide a `reduce` rule that
lands the element fully visible at rest.

For `/sites`, do not translate the React example. Use the **sites-animation** contract:
`public/motion.css`, `public/app.js`, `.is-revealed`, `[data-reveal]`, and
`[data-reveal-group]`, with the site’s vendored token and reduced-motion rules.

## Make reduced motion equivalent, not merely shorter

Every moving feature must select a strategy from `motion-accessibility-policy.json`.

- Replace travel, rotation, zoom, scrub, and loops with immediate state or a restrained opacity
  change.
- Keep success, error, selection, navigation, and progress visible through text, icon, semantic
  state, color, or layout as well as motion.
- Provide a poster or static step stack for video, Lottie, Rive, canvas, shader, and 3D work.
- Reveal content immediately when animation support is missing.
- Pause long-running work when hidden; do not leave animation frames, timelines, observers, or
  media players alive after unmount.
- Verify focus remains visible and lands in the correct place when motion is reduced or skipped.

Use the **accessibility** skill for keyboard, focus, semantics, and announcements, and the
**design-tokens** skill for token and contrast decisions. A green static a11y lint does not prove
the motion is comfortable or that its reduced-motion path works.

## Review before shipping

Score the result against `animation-quality-rubric.json`. Require at least 82 and reject every
critical failure, even if the effect looks polished.

Then verify the exact changed surface:

1. Run `node design_system/scripts/check-motion-system.mjs` if the catalog or shared motion
   contracts changed. The README’s `motion-system:check` alias is not present in the root package at
   the time this skill was verified, so prefer the direct command unless `package.json` proves that
   alias now exists.
2. If shared primitive source changed, run the ui-kit generator, package typecheck, package test,
   and drift check named by the nearest README.
3. Run the owning app/site’s smallest lint, typecheck, tests, and build. Add
   `bun run quality:design-tokens` for style changes and `bun run lint:apps:a11y` for interactive UI.
4. In a real browser, inspect wide and narrow layouts, keyboard focus, light and dark themes,
   default motion, emulated `prefers-reduced-motion: reduce`, interruption, rapid repeat, slow
   device/CPU, and offscreen/hidden behavior.
5. Confirm content is usable before motion starts, after it settles, when it is skipped, and when
   the engine or asset fails to load.

Report what passed, what was manually inspected, and what remains unproven. Do not call a source
scan or a catalog check runtime animation proof.
