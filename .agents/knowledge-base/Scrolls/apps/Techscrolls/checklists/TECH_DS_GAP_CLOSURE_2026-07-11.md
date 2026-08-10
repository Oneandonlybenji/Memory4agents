# Tech — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/tech-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> DS score: **strong** — small, mechanical debt.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **24** | 0 |
| Raw units / effects / typography in app CSS | 0 / 0 / 0 | maintain |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

### 1. Hand-rolled buttons (24 → 0)
- [x] Migrate the 24 hand-rolled `<button>` to DS `<Button>`. — ✅ proof wave 2026-07-11 (0 in *.tsx/*.jsx; 2 remain in static `src/public/clear-cache.html`, not React)

### 2. Retire local `--app-css-tech-*` layer
- [x] Migrate the 95 `--app-css-tech-*` (~189 refs) staging vars to DS tokens. — ✅ proof wave 2026-07-11 (0 `app-css-tech` refs remain; app.css/micro-app.css/sandbox.css)

### 3. Dependency hygiene
- [x] Remove unused radix deps now that components come from `@wa-aas/ui-kit`. — ✅ proof wave 2026-07-11 (⚠️ also deleted `src/types/versioned-modules.d.ts` — review that this was intended)

## Verify
- [ ] `bun run check:handrolled-buttons` — no increase.
- [ ] `bun run quality:design-tokens` — tech bucket = 0 debt.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
