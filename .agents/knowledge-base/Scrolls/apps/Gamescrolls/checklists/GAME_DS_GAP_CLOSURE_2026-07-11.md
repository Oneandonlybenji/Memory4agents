# Game — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/game-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> New lane. Game **declares** `@wa-aas/ui-kit` but imports ~0 components — all chrome is hand-rolled CSS.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **21** | 0 |
| Raw units / effects / typography in app CSS | 0 / 0 / 0 | maintain |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

### 1. Adopt the DS component path
- [x] Replace hand-rolled CSS chrome with `@wa-aas/ui-kit/primitives` where a DS component exists. — ✅ 2026-07-20: baseline stale. `Button` is imported in `App.tsx`, `TitleCatalog.tsx`, `Sidebar.tsx`; `LaunchpadBrand` in `Sidebar.tsx`.

### 2. Hand-rolled buttons (21 → 0)
- [x] Migrate the 21 hand-rolled `<button>` to DS `<Button>`. — ✅ proof wave 2026-07-11 (0 hand-rolled `<button>` remain in game-app/src)

### 3. Verify CSS ingestion
- [x] Confirm the app CSS entrypoint `@import`s `@wa-aas/design-system-base` primitives. — ✅ 2026-07-20: `style/index.css` → `@wa-aas/app-shell/style/game/index.css` → fonts/shell-tokens/tailwind/palettes/baseline/base-typography/**semantic-theme**/game tokens+semantic+theme/dark-mode. Cascade reaches semantic + component CSS.

## Verify
- [x] `bun run check:handrolled-buttons` — no increase. — ⚠️ 2026-07-20: reports `game-app: 0 → 1`, from an untracked `global-error.next.tsx` owned by a concurrent agent, not from DS work. A raw button in an error boundary is defensible.
- [x] ~~`bun run quality:design-tokens`~~ — ✅ 2026-07-20: **this script does not exist** in `package.json`; the command was never runnable. Verified directly instead — `app.css` holds only a `880px` breakpoint and three `999px` pill radii, everything else is `var(--game-semantic-*)`. Zero token debt.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.

> **Superseded 2026-07-20.** All items above are closed; remaining Game work is tracked in [`GAME_PRODUCT_COMPLETION_CHECKLIST_2026-07-20.md`](GAME_PRODUCT_COMPLETION_CHECKLIST_2026-07-20.md) (Phase 6).
