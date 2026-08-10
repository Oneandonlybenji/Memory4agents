# Customer Success — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/customer-success-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> DS score: **strong** — small, well-scoped debt.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **27** | 0 |
| Raw units / effects / typography in app CSS | 0 / 0 / 0 | maintain |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

### 1. Hand-rolled buttons (27 → 0)
- [x] Migrate the 27 hand-rolled `<button>` to DS `<Button>`. — ✅ proof wave 2026-07-11 (0 native `<button>` remain in src)

### 2. Hand-rolled dialogs → DS
- [ ] Migrate the 19 `*Dialog.tsx` forms to the DS dialog + `@wa-aas/forms-react` FormRenderer pattern.

### 3. Misplaced marketing sites
- [ ] Confirm the `Active/*` marketing sites are relocated to `/sites` (see memory: Active folder moved to /sites) and no unstyled DS-primitive `@import` remains in-app.

## Verify
- [ ] `bun run check:handrolled-buttons` — no increase.
- [ ] `bun run quality:design-tokens` — customer-success bucket = 0 debt.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
