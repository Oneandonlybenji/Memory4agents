# Animation System Expert Review

Date: 2026-06-16

Scope: `design_system/motion system` and `design_system/three-system`.

## Executive Read

The systems now cover the right engine lanes: Motion/CSS for UI, Motion for
microinteractions, GSAP for scroll choreography, Lottie for illustration,
MP4/WebM for rendered media, Three/R3F for 3D experiences, and Three/WebGPU for
heavy physics. The strongest gap was not asset coverage. The gap was animation
direction: intent, focal hierarchy, timing restraint, camera choreography, and
proof that motion improves comprehension without adding fatigue.

## Improvements Added

- Added `motion system/animation-quality-rubric.json` for shipping-grade motion
  review.
- Added `motion system/motion-intent-map.json` to map motion choices to user
  intent: orient, confirm, guide, focus, wait, and delight.
- Added `three-system/camera-choreography-rules.json` for website-safe camera
  motion, safe text zones, and interaction boundaries.
- Added `three-system/scene-review-rubric.json` for composition, camera,
  interaction, performance, fallback, and handoff scoring.
- Updated the Three/R3F orbital scene manifest with composition, camera
  choreography, and scene review references.
- Strengthened the validators so the rubrics remain part of the system instead
  of being loose documentation.

## Senior-Level Findings

1. The UI motion primitives are appropriately restrained, but they needed a
   semantic intent layer so app teams choose motion by user outcome instead of
   effect name.
2. The GSAP scroll recipe was technically safe, but needed narrative and safety
   constraints around focal hierarchy, source order, cleanup, and reduced motion.
3. The Three-system had good library and performance coverage, but needed camera
   choreography rules. Website 3D usually feels premium when the camera is calm
   and object motion carries the expression.
4. The 3D scene manifest needed explicit composition fields: focal point, safe
   text zone, responsive framing, and poster-match expectations.
5. The existing reduced-motion coverage was present, but the review bar needed
   critical failures so future animation cannot ship with a token reduced-motion
   field that does not preserve meaning.

## Remaining Follow-Ups

- Add a browser visual QA harness for the motion-system previews and Three.js
  poster-to-canvas mount transition.
- Add asset byte-size checks for Lottie, video render outputs, GLB/GLTF, and
  poster files.
- Add consuming-app examples that import the motion variants and prove
  reduced-motion behavior in Playwright.
- Re-run live R2 apply after `wa-aas-assets` exists in Cloudflare.
