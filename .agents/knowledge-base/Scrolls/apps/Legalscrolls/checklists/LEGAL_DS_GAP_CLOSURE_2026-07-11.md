# Legal — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/legal-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> Smallest button debt in the fleet — near-done.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **4** | 0 |
| Raw units / effects / typography in app CSS | 1 / 0 / 0 | 0 |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

### 1. Hand-rolled buttons (4 → 0)
- [x] Migrate the 4 hand-rolled `<button>` to DS `<Button>`. — ✅ proof wave 2026-07-11 (2 prod error boundaries migrated; 1 test-fixture `<button>` intentionally left)

### 2. Retire local `--app-css-legal-app-*` layer
- [x] Migrate the ~60 `--app-css-legal-app-*` (~104 refs) staging vars to DS tokens. — ✅ proof wave 2026-07-11 (whole staging block removed; 0 `--app-css-legal-app-*` refs in src)
- [ ] Tokenize the 1 remaining raw unit or document it as an exception.

### 3. Duplicate wrappers
- [x] Collapse the 2 duplicate toast wrappers onto the DS sonner/toast component. — ✅ proof wave 2026-07-11 (legal-toast.tsx)

## Verify
- [ ] `bun run check:handrolled-buttons` — no increase.
- [ ] `bun run quality:design-tokens` — legal bucket = 0 debt.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
