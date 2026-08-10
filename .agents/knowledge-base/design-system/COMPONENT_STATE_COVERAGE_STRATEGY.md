# Component State Coverage Strategy

Last reviewed: 2026-06-26. Scope: `@wa-aas/ui` (`apps/app-shell-app/platform/ui`).
Companion inventory: `.agents/reports/frontend-and-design/COMPONENT-STATE-INDEX.md` (per-component state table).

> **Relationship to existing docs.** This is *not* about tokens. `DESIGN_SYSTEM_GAP_CHECKLIST.md`
> tracks the **token layer** (do `--state-*`, `--field-*`, `--status-*` roles exist?). This doc tracks
> the **component layer** (does each shipped component actually *render* and *get tested in* its
> declared states?). The token work is upstream; this is whether components consume it. Cross-reference,
> don't duplicate.

---

## The one principle

**A state isn't "coded" until the component renders it, a story exercises it, and a check fails when it
regresses.** Today the repo declares the target states but stops at declaration.

## Headline finding — the contract exists but is hollow

The kit already has a coverage contract: `apps/app-shell-app/platform/ui/component-coverage.json`
declares **10 required story cases** for every component —
`default, variants, sizes, disabled, invalid, loading, focus-visible, dark, high-contrast, responsive` —
plus required API sections, a11y checks, visual themes, and viewports. This is good scaffolding. The
problem is nothing closes the loop:

1. **The stories are stubs.** `component-coverage.stories.tsx` doesn't render components in those
   states — `CoverageStory` prints a `<dl>` *listing* the required cases as text. So the configured
   Chromatic modes (light/dark/forced-colors) and `a11y: { test: "error" }` have nothing real to snapshot
   or audit. Zero actual state coverage is verified.
2. **States are mostly *built* but not *verified*.** Take **`invalid`**: it *is* implemented. A shared
   `fieldValidationClasses` helper (`apps/app-shell-app/shell_components/utils.ts`) styles a
   `data-[validation=error|warning|success]` tri-state **and** `aria-invalid:` (border + ring, with
   contrast-safe fallbacks). It's consumed directly by `input`/`textarea`/`select`/`checkbox`/`switch`,
   via a `group-data-[validation]/field` variant by `radio-group`/`slider`, and via its own `aria-invalid:`
   by `input-otp` — **8 of 10** field controls. `button`/`badge`/`toggle` style invalid too. The genuine
   gaps are narrow: only **`date-picker` and `calendar`** don't expose `validationState` (and
   `date-picker` renders a `Button` that already styles `aria-invalid:`). The real problem isn't missing
   implementation — it's that **no story exercises invalid**, so none of this coverage is verified and a
   regression in any of those 8 controls would pass CI silently.

   > Correction (2026-06-26): an earlier draft claimed "8 of 10 field components have no `aria-invalid:`
   > styling." That was a measurement error — a grep for `aria-invalid:` only, which missed the repo's
   > `data-validation` convention. The states are present; the verification is not.
3. **The barrel exposes more than the contract tracks.** The registry covers **57** components — exactly
   the public component *subpaths* in `package.json` `exports`. But the root barrel (`index.ts`) re-exports
   **4 more** (`AccountSwitcher`, `cart-summary`, `checkout-form`, `pricing-table`) that have no dedicated
   subpath export and no registry entry. They're reachable but untracked. Promoting them to first-class kit
   components changes the shared API surface, so that's an **owner decision** (see the `components` skill),
   not an automatic fix — `check:component-coverage` surfaces them as a non-blocking note.
4. **Nothing runs it.** There is no `storybook`/`chromatic`/`coverage` script in the `@wa-aas/ui`
   `package.json`. `package-contract.test.ts` checks export *structure*, not state coverage. So none of
   the above can fail a build.

Net: we have a well-designed target and no enforcement, so reality drifts silently.

---

## Tiers of work

### Tier 0 — Validated correct, do NOT touch
- The `component-coverage.json` taxonomy (10 story cases, a11y checks, themes, viewports) is sound. Keep
  it as the source of truth; fix the world to match it, don't water it down.
- `button`, `badge`, `toggle` already model full state coverage (variant + size + hover/focus/pressed/
  disabled/invalid/loading). Use them as the **reference pattern**, not a rewrite target.

### Tier 1 — Finish `invalid` coverage on form controls *(small — mostly already done)*
8 of 10 controls already render invalid via `fieldValidationClasses` / `data-validation` / their own
`aria-invalid:` classes (see finding #2). Remaining:
- `date-picker` — accept a `validationState`/`aria-invalid` prop and forward it to its trigger `Button`
  (which already styles `aria-invalid:`), or mark `invalid` `notApplicable` if the surrounding field owns it.
- `calendar` — decide whether a calendar ever represents a single invalid value; if not, mark
  `notApplicable` in the registry rather than inventing a state.
- Acceptance: a field rendered invalid is visually distinct in light, dark, and forced-colors.
- Note: this gap is small because the states exist — the *verification* (Tier 2) is the real win.

### Tier 2 — Make the coverage stories real
Replace the text-stub `CoverageStory` with a per-component **state matrix** that actually mounts the
component in each applicable required case (`default/variants/sizes/disabled/invalid/loading/focus-visible`).
- Drive it from the registry so adding a component or a state case auto-expands the matrix.
- This immediately activates the already-configured Chromatic modes and `a11y: test:error` — turning
  declared coverage into *verified* coverage with no extra wiring.
- Where a required case is **not applicable** (e.g. `loading` on `separator`), record an explicit
  `notApplicable: ["loading"]` per component in the registry rather than silently skipping — so "missing"
  and "intentionally N/A" are distinguishable.

### Tier 3 — Complete and enforce the contract
- **Reconcile registry vs the public contract** ✅ done: registry == `package.json` component subpaths == 57.
  The 4 barrel-only components are surfaced as a promote-or-leave note, not silently added.
- **Add a coverage-lint script** ✅ done (`design_system/scripts/check-component-coverage.mjs`): fails on a
  public component missing from the registry, an orphan registry entry, or an invalid `notApplicable`;
  non-blocking note for barrel-only components. Uses the **same** `package.json` source as
  `package-contract.test.ts` so the two gates can't disagree. Wired into `run-qa.mjs`; guardrail flagged 🟢.
- **`COMPONENT_COVERAGE.md`** ✅ created (one row per registered component) → flipped the pre-existing
  `package-contract.test.ts` "documents coverage" test green.
- **Still open:** the per-case *render* assertion (a required story case must render or be `notApplicable`)
  — gated on Tier 2's Storybook runner.

### Tier 4 — `workspace-ui` data-state coverage *(track, don't rush)*
The 115 `@wa-aas/workspace-ui` composites have no shared state API — loading/empty/error are ad hoc.
Don't retrofit `cva`. Instead define a small data-state convention (loading / empty / error / saving)
and audit which modals/cards/tables actually handle all four. Separate, later pass.

---

## Sequencing

1. Tier 1 (`invalid` on 8 field components) — visible accessibility + UX win, isolated edits.
2. Tier 2 (real state-matrix stories) — converts the existing contract into actual verification.
3. Tier 3 (reconcile + coverage-lint in CI) — stops regression and contract drift permanently.
4. Tier 4 (`workspace-ui` data states) — scope separately once the primitive layer is green.

## Verification per change
- Per component touched: `bun run --cwd design_system/base check:contrast` and the new coverage-lint.
- `bun test apps/app-shell-app/platform/ui/package-contract.test.ts` after registry edits.
- Stories: run the Chromatic/a11y story build once Tier 2 lands; a11y `test: "error"` must pass on every
  rendered state.

## Guardrail
When the coverage-lint lands in CI, add its entry to
`.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md` with a 🟢 LIVE flag. Until then it's 🔴 GAP:
the coverage contract is **declared but unenforced**.

---

### Evidence (re-runnable)
- State inventory: `node <scratchpad>/extract.mjs apps/app-shell-app/platform/ui/src`
  (NB: detects `aria-invalid:` only — it under-reports `invalid` because the repo styles it via the
  `data-validation` convention; cross-check with the helper below.)
- `invalid` IS implemented: `fieldValidationClasses` in
  `apps/app-shell-app/shell_components/utils.ts` (styles `data-[validation=error]` **and** `aria-invalid:`).
  Consumers: `grep -l 'fieldValidationClasses\|data-validation\|validationState'
  apps/app-shell-app/platform/ui/src/*.tsx` → 8 of 10 controls; only `date-picker`/`calendar` lack it.
- Contract: `apps/app-shell-app/platform/ui/component-coverage.json` (57 components, 10 required cases) ==
  `package.json` component subpaths. Barrel (`index.ts`) re-exports 4 more without a subpath → drift note.
- Coverage gate: `node design_system/scripts/check-component-coverage.mjs` (57/57 + barrel-only note)
- Human map: `apps/app-shell-app/platform/ui/COMPONENT_COVERAGE.md` (asserted by `package-contract.test.ts`)
- Stub stories: `apps/app-shell-app/platform/ui/component-coverage.stories.tsx` (renders a text `<dl>`)
