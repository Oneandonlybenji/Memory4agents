# Product — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/product-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> Product + Creative are the **two largest token-debt buckets**. Worst offender for **literal Tailwind palette utilities**.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **184** | 0 |
| Raw units / effects / typography in app CSS | 27 / 0 / 0 | 0 |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

### 1. Hand-rolled buttons (184 → 0)
- [ ] Migrate the 184 hand-rolled `<button>` to DS `<Button>`; re-baseline with `--write` per batch.

### 2. Delete forked palettes
- [x] Make the 3 subapp `theme.css` (`offer-creation/`, `offer-management/`, `tracking-app/`) `@import @wa-aas/design-system-base/tokens.css`; keep only true overrides. — ✅ proof wave 2026-07-11 (all 3 now import DS tokens.css; ~230 palette literals removed)

### 3. Sweep literal Tailwind palette utilities → DS semantic classes
- [x] Codemod raw Tailwind palette utilities → DS semantic classes. — ✅ scale wave 2026-07-11 (the "~1711 across 37 files" estimate was stale; only 31 real occurrences existed in this checkout — all migrated, 0 raw palette utils remain in product-app/src)

### 4. Retire `--app-css-product-app-*` and raw units
- [ ] Migrate the ~55 `--app-css-product-app-*` (~150 refs) staging vars to DS tokens.
- [ ] Tokenize the 27 raw units in app CSS.

## Verify
- [ ] `bun run check:handrolled-buttons` — no increase.
- [ ] `bun run quality:design-tokens` — product bucket = 0 debt.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
