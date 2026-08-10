# Chat — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/chat-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **273** | 0 |
| Raw units / effects / typography in app CSS | 0 / 0 / 0 | maintain |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

### 1. Hand-rolled buttons (273 → 0)
- [ ] Migrate hand-rolled `<button>` to DS `<Button>` (`@wa-aas/ui-kit/primitives`); re-baseline with `--write` after each batch.

### 2. Replace hand-rolled composite components
- [ ] Replace the hand-rolled **drawer** with `@wa-aas/ui-kit` drawer/sheet.
- [ ] Replace the hand-rolled **dropdown** with the DS dropdown-menu.
- [ ] Replace the hand-rolled **skeleton** loaders with the DS skeleton.
- [ ] Replace the hand-rolled **modals** with the DS modal/dialog.

### 3. Residual staging tokens & raw fields
- [x] Migrate the ~2 residual `--app-css-chat-*` hashed vars to DS tokens. — ✅ proof wave 2026-07-11 (0 hashed staging vars; aliased to `--chat-page-min-height`)
- [ ] Move the ~41 raw form fields onto DS input/textarea/select (and `@wa-aas/forms-react` where a form pattern applies).

## Verify
- [ ] `bun run check:handrolled-buttons` — no increase.
- [ ] `bun run quality:design-tokens` — chat bucket = 0 debt.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
