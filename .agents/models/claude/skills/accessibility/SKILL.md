---
name: accessibility
description: >-
  Use for interactive UI, overlays, custom controls, keyboard, focus,
  screen-reader or contrast issues, and accessibility claims beyond lint.
when_to_use: Before adding/reviewing interactive UI under apps/**, wiring an overlay/menu/custom control, fixing an a11y finding from a page/component review, or claiming a surface is accessible. Also when relying on lint:apps:a11y to mean "accessible" — it doesn't.
allowed-tools: Read, Edit, Write, Grep, Glob, Bash
verified: 2026-06-26
---

# Accessibility

How to make an app surface usable by everyone, and — the part the model re-derives every time —
**what the repo's a11y check does and doesn't catch.** This is the a11y lens `saas-page-review`
defers to, and the skill to load before shipping any interactive control.

## The one rule everything serves

> **Everything operable by mouse must be operable by keyboard and announced to a screen reader —
> and a passing lint does not prove either.**

## The trap (load this first)

`bun run lint:apps:a11y` runs **Biome's a11y rule group — 37 rules, force-enabled.** It is the
**static tier only.** It catches *structural/ARIA* problems: missing `alt`, label-less inputs,
bad `role`/`aria-*`, non-interactive elements with handlers, missing `lang`, etc.

It does **not** catch — and a green run says nothing about — these, which are where real
a11y fails:
- **Keyboard operability** — can you Tab to it, and does Enter/Space/Esc/arrow do the right thing?
- **Focus management** — does focus move *into* an opened dialog/menu, trap there, and *return*
  on close? Is focus ever lost to `<body>`?
- **Visible focus** — is the focus ring present and not `outline: none`'d away?
- **Screen-reader flow** — does dynamic content announce (`aria-live`)? Is the reading order sane?
- **Color contrast** — Biome can't measure it. **Contrast is enforced separately** by the
  `design-tokens` skill's `accessible-tokens` check — load that for any color decision.
- **Reduced motion** — see the `animation-maxxin` skill; motion must respect `prefers-reduced-motion`.

So: **run `lint:apps:a11y` AND manually verify the above.** Green Biome is necessary, not sufficient.

## Audit flow (per surface / component)

1. **Keyboard-only pass.** Put the mouse down. Tab through every interactive element in order.
   Every control reachable? Order logical? Focus visible at each stop? Enter/Space activate?
   Esc closes overlays? Arrow keys work in menus/lists/tabs/radios per the WAI-ARIA pattern?
2. **Semantics.** Right element for the job (`<button>` not a `<div onClick>`); landmarks
   (`<nav>/<main>/<header>`); one `<h1>`, no skipped heading levels; lists are lists; tables have
   headers. Prefer a native element or a proven primitive (Radix-style, as the kit uses) over a
   hand-rolled widget — re-implementing a combobox/dialog by hand is the usual a11y failure.
3. **Names & state.** Every control has an accessible name (visible label, `aria-label`, or
   `aria-labelledby`) — icon-only buttons especially. Toggles expose state (`aria-pressed`,
   `aria-expanded`, `aria-checked`, `aria-current`). Errors are tied to fields
   (`aria-describedby` + `aria-invalid`) — pairs with the `forms` skill.
4. **Dynamic content.** Toasts/async results/validation announce via `aria-live` (`polite` for
   status, `assertive` for errors). Route changes move focus to the new heading.
5. **Overlays.** Dialog/drawer/menu/popover: focus moves in on open, is trapped, returns to the
   trigger on close; background is inert; Esc closes.
6. **Visual.** Contrast meets WCAG AA (4.5:1 text / 3:1 large/UI) — verify via `design-tokens`,
   never hardcode an off-token color. Don't convey meaning by color alone (add icon/text). Honor
   `prefers-reduced-motion` (→ `animation-maxxin`). Respects 200% zoom / narrow viewport without loss.

## Implement constraints (repo-aware)

- **Use the kit's accessible primitives** (`@wa-aas/ui-kit`) instead of re-rolling overlays/menus —
  they ship focus management. See the `components` skill for placement; `AccessibilityGuide` exists
  in the kit as a reference surface.
- **Contrast = tokens.** Fix contrast by choosing the right `@wa-aas/design-system-base` token, not
  a literal — the `design-tokens` `accessible-tokens` audit is the enforcement.
- **Don't kill focus styles.** No blanket `outline: none` without a visible replacement.
- Honor `launch/boundaries.yml` and (for shell/subapps) the `app-shell-structure` guards as usual.

## Verify before declaring done

1. **`bun run lint:apps:a11y` is clean** — but treat it as the floor, not the proof.
2. **Keyboard-only walkthrough passes** for everything you touched (reach, order, activate, escape,
   focus-return).
3. **Contrast passes** — `design-tokens` / `accessible-tokens`.
4. **Names + state present** on all controls you changed; errors associated with fields.
5. **Overlays** trap and restore focus; **dynamic content** announces.
6. **Reduced motion** respected (→ `animation-maxxin`).

When invoked from `saas-page-review` or `components`, fold the a11y verdicts into that review's
fix table (`file:line` + fix) rather than reporting separately.
