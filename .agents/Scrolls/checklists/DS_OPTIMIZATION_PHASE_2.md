<!-- burn-phase: 2 (Core value) — set 2026-07-23 by checklist:phases --apply -->
# DS Optimization — Phase 2: Converge apps + activate tooling + fill key token gaps

> Parent strategy: [design-system-optimization-strategy.md](../strategies/design-system-optimization-strategy.md)
> Status: not started · Effort: M · Risk: medium · Prereq: Phase 1 (esp. 1C helper consolidation)

**Goal:** bring the divergent app surfaces onto the standard path, turn on audits that already exist
but aren't enforced, and close the design-token gaps that actually bite product code.

---

## 2A — Converge the divergent apps onto the standard wiring  ·  Effort: M

- [ ] **chat-app** (`apps/chat-app/src/app/next.config.ts`, ~141 lines, custom webpack): migrate onto
      `createSubAppNextConfig`. It currently aliases `@wa-aas/ui/tokens.css` instead of importing
      `@wa-aas/design-system-base` primitives — reconcile to the standard alias set. Verify the chat
      experience still themes correctly (light/dark) after migration.
- [ ] **sandbox** (`apps/sandbox/src/app/next.config.ts`, ~217 lines, custom bun-cache resolution):
      extract the genuinely sandbox-specific resolution logic into a documented helper option on
      `createSubAppNextConfig`; drop everything that duplicates the standard path.
- [ ] **product-app raw-hex island** — the one real tokenization-debt island. In
      `apps/product-app/src/style/offer-creation/theme.css`, `offer-management/`, and `tracking-app/`,
      replace raw hex (`#fafafa`, `#ffffff`, `#030213`, `#d4183d`, …) with semantic tokens.
  - [ ] Use `tokenize-app-css.mjs` (under `apps/app-shell-next/design_system/scripts/`) to suggest
        raw→token rewrites.
  - [ ] Confirm the product experience passes the experience-scoped audit afterward
        (`bun run audit:design-tokens:experience`).
- [ ] **Acceptance:** all three converged; `bun run build` green for each; experience audit shows no
      new debt; chat-app/sandbox `next.config.ts` materially shorter.

## 2B — Activate the built-but-unwired audits  ·  Effort: S–M

`apps/app-shell-next/model-inventory` already ships these; they just aren't gates
(see `apps/app-shell-next/model-inventory/MODEL_INVENTORY_IMPROVEMENT_REVIEW.md`).

- [ ] **`audit:ui-components`** — compares `components/ui` across apps for centralization candidates.
      Wire it to emit a committed report; review output; promote clear centralization wins into
      `@wa-aas/ui`. This makes future component dedup self-policing (complements Phase 1D).
- [ ] **`audit:imports`** — currently hardcoded to app-shell-next. Add `--app` / `--all-apps` params so
      it covers every surface, then run it to find cross-app import smells.
- [ ] **`audit:data-sources`** — run and capture a baseline report (informational this phase; it maps
      app data models/routes/mocks, useful for later work).
- [ ] Decide which (if any) become **blocking** gates vs. informational reports; document the decision
      in the model-inventory README.
- [ ] **Acceptance:** each audit produces a committed, dated report; at least `audit:ui-components` is
      wired into a runnable root script.

## 2C — Fill the design-token gaps that bite in practice  ·  Effort: M

The DTCG gap checklist (`.agents/knowledge-base/design-system/DESIGN_SYSTEM_GAP_CHECKLIST.md`) lists
several gaps. Prioritize the ones tied to real hardcode hotspots; defer the rest.

- [ ] **Data-visualization / chart tokens (highest value).** Charts are the recurring hardcode hotspot
      (crm-tool, project-management). Add categorical / sequential / diverging / chart-state token
      families to `core.tokens.json` + `semantic.tokens.json`, regenerate CSS, and migrate the known
      chart-color arrays/tooltip literals onto them.
- [ ] **Density / responsive-mode tokens.** Add compact/standard/spacious density tokens mapping to
      component sizing (referenced as a gap; unlocks consistent responsive behavior).
- [ ] **Reduced-motion alternatives.** Add `prefers-reduced-motion` token variants for the motion
      roles already defined.
- [ ] Defer lower-value gaps (gradients, drag/drop state, scrim/floating-control elevation) unless a
      consuming surface needs them — record them as deferred, not dropped.
- [ ] After each addition: run `generate:tokens`, then `check:structure` and
      `quality:accessible-tokens` (contrast) to keep the zero-debt + WCAG guarantees.
- [ ] **Acceptance:** chart hardcodes in crm-tool + project-management replaced with tokens;
      `bun run quality:design-tokens` and `quality:accessible-tokens` green.

---

## Phase 2 definition of done

- [ ] 2A: chat-app, sandbox, and product-app offer-* surfaces converged; no new tokenization debt.
- [ ] 2B: `audit:ui-components` / `audit:imports` / `audit:data-sources` produce committed reports; gating decisions documented.
- [ ] 2C: chart/data-viz tokens added and adopted in the two hotspot apps; density + reduced-motion tokens added.
- [ ] Full quality sweep green: `bun run build`, `check-types`, `quality:design-tokens`, `quality:accessible-tokens`, `quality:app-style-contracts`.
- [ ] Strategy doc phase table updated to "done" with date.
