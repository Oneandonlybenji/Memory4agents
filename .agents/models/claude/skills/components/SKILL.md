---
name: components
description: >-
  Use before building, reviewing, or refactoring a React component; resolves
  shared-versus-local placement, reuse, API, variants, and accessibility.
when_to_use: Before creating, reviewing, refactoring, or improving a React component — when adding a new component, deciding shared-vs-local placement, fixing a component-level finding from a page review, or making a component reusable/accessible.
allowed-tools: Read, Edit, Write, Grep, Glob, Bash
verified: 2026-06-26
---

# Component build & review

The knowledge for working on a **React UI component** here: whether to build one at all (reuse
beats new), where it lives, what a good one looks like, and how a shared one gets promoted and
regenerated. This is the **component lens** that `saas-page-review` defers to when a page finding
is "this control/card/form is the problem", and it's the skill to load before you add any new
component.

It defers the *token/style* detail to the **`design-tokens`** skill and *visual taste* to
**`hallmark`** — this body is about **component structure, reuse, placement, and a11y**, which
those don't carry.

## The one rule everything serves

> **Reuse before you build; promote before you duplicate. The best new component is the shared one
> that already exists.**

A second `Button`, a bespoke modal, a hand-rolled dropdown — each is a maintenance and
inconsistency tax. The job is almost always *find the kit component and use it*, sometimes
*extend it*, occasionally *author a new one in the right place*, and rarely *promote a good
app-local one to shared*.

## Where components live (read this before importing or creating one)

This is the trap the repo is mid-migration on — get it right:

- **`@wa-aas/ui-kit`** (`design_system/base/mirrored-components`) — **the shared, consumable
  component package.** This is what apps import. Includes composed components and primitives:
  ```tsx
  import { Button, Card, Dialog, Input, Tabs, Tooltip } from "@wa-aas/ui-kit";
  import { Button as PrimitiveButton, DatePicker } from "@wa-aas/ui-kit/primitives";
  import "@wa-aas/ui-kit/tokens.css";
  ```
- **`apps/app-shell-app/shell_components/`** — where shared **primitive source is authored**.
  Edit the component *here*, then run `tooling/generate-kit.mjs` (`generate-kit`) to sync the
  mirrored `@wa-aas/ui-kit` copy. The kit package is generated — **don't hand-edit
  `design_system/base/mirrored-components/**` source; edit the shell_components source and
  regenerate.**
- **`@wa-aas/ui`** — ⚠️ **legacy compatibility shim. Do NOT add new exports.** Its `src` is a
  symlink to `shell_components`. Old consumers resolve through it; new code must import
  `@wa-aas/ui-kit` instead. If you see new code importing `@wa-aas/ui`, that's a finding.
- **App-local component folders** (`apps/<surface>/.../components/`) — fine for a component used by
  **one** surface. But **don't import another app's local folder directly** once a matching export
  exists in the kit — promote it instead (see below).

Decision: **reuse kit → extend kit component via props → author app-local (one consumer) → promote
to kit (multiple consumers want it).** Confirm with the user before promoting; it changes the
shared surface.

## Workflow

### Reviewing / improving an existing component
1. **Find it and its consumers.** `rg` the component name across `apps/**` to see who uses it —
   the blast radius of any change. Read the **nearest `README.md`** (e.g. `libraries/platform/ui/README.md`,
   `design_system/base/mirrored-components/README.md`).
2. **Check for duplication.** Does `@wa-aas/ui-kit` already export this? If a local component
   re-implements a kit one, the fix is usually *delete and adopt the kit version*, not polish the
   copy.
3. **Score against the standards below** (✅/⚠️/❌ + reason).
4. **Fix at the right source** — app-local file, or `shell_components/` + `generate-kit` for a kit
   component. Honor the implement constraints.

### Building a new component
1. **Justify it.** Confirm nothing in `@wa-aas/ui-kit` (composed or primitive) already does this,
   and that extending an existing one via props won't suffice. If a kit component is 80% there,
   extend it — don't fork.
2. **Pick the home** per the decision above. Default to app-local unless a second consumer is real.
3. **Build to the standards.** Match a sibling component's file shape, prop conventions, and token
   usage — read one first.
4. **If it's shared:** author in `shell_components/`, export through the kit, run `generate-kit`,
   and add/extend its story/showcase entry.

## Component standards (the rubric — net-new here)

- **API: minimal, composable, predictable.** Few required props; sensible defaults; favor
  composition (`children`, slots) over a wall of boolean flags. Variants via a typed `variant` /
  `size` union, not five overlapping booleans. Forward `ref` and spread `...props` to the root for
  primitives.
- **Controlled/uncontrolled done right.** Support both where it matters (`value`/`defaultValue`,
  `onChange`); don't trap state inside when the parent needs it.
- **Tokens, not hardcodes.** Color/spacing/radius/typography from design tokens — defer to the
  **`design-tokens`** skill; a hardcoded hex/px in a component is a ❌ and fails `quality:design-tokens`.
- **Accessibility is part of "done", not a follow-up.** Correct semantic element/role; keyboard
  operable (Tab/Enter/Esc/arrows as the pattern needs); visible focus; labels/`aria-*` on icon-only
  controls; focus management for overlays (trap + restore); respects reduced-motion. Prefer a
  proven primitive (Radix-style) over re-implementing a dropdown/dialog by hand.
- **State coverage.** The component handles loading / disabled / error / empty where applicable —
  not just the default state. (Pairs with the `saas-page-review` state matrix.)
- **Dark mode + responsive.** Renders correctly in dark mode and adapts to narrow widths (repo
  requirements) using tokens, not duplicated light/dark literals.
- **Typed and self-documenting.** Exported `Props` type, no `any` on the public API, JSDoc on
  non-obvious props.
- **Tested where it carries logic.** Colocated `*.test.tsx` for behavior/variants/a11y of anything
  beyond a pure presentational wrapper — defer to the **`testing`** skill for how.

## Implement constraints (repo-aware)

- **Boundaries (`launch/boundaries.yml`).** Components under `apps/**` must not import `services/**`;
  subapps must not import another subapp's components directly. Load **`repo-placement`** if a
  component moves between layers.
- **Don't hand-edit generated kit source** — edit `shell_components/`, run `generate-kit`.
- **Don't add exports to `@wa-aas/ui`** (legacy shim).
- **App-shell / subapp work** — load **`app-shell-structure`** (the `quality:shell-*` guards apply,
  and `shell_components/` is shell-owned).
- **Scoped diff + checklist** — promoting/refactoring a component touches its consumers; track it
  with the **`checklist-discipline`** skill if it spans several files, and update each consumer.

## Verify before declaring done

1. **Builds & types** — `bun run lint`, `bun run check-types`; the owning package/app builds.
2. **Tokens pass** — `bun run quality:design-tokens` if you touched styles.
3. **Kit synced** — if you changed a kit component, you ran `generate-kit` and the mirrored package
   reflects it; consumers still resolve.
4. **No new `@wa-aas/ui` exports, no cross-boundary/cross-subapp imports, no duplicated kit component.**
5. **a11y** — keyboard path, focus visibility, labels, reduced-motion on what you changed.
6. **Renders in light + dark, narrow + wide.** Re-check in the showcase/story or the consuming page.

When invoked from `saas-page-review`, report the component fix back in that review's fix table
(`file:line` + what changed) rather than as a standalone deliverable.
