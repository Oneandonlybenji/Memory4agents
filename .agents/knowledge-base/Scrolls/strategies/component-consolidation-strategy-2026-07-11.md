# Component Consolidation Strategy — 2026-07-11

Operating plan derived from the [Component Architecture Audit](../indexes/component-architecture-audit-2026-07-11.md) over the repo-wide component index (`.agents/reports/frontend-and-design/component-index/INDEX.md`). Execution tracked in the [checklist](../checklists/component-consolidation-checklist-2026-07-11.md).

**Deliberately out of scope** (owned elsewhere — link, don't fork): design-token debt (`.agents/knowledge-base/design-system/DESIGN_SYSTEM_GAP_CHECKLIST.md`), ui-kit mirror drift (`Scrolls/checklists/ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md`), header/class unification (`Scrolls/strategies/app-header-class-strategy-2026-06-30.md`).

## Guiding principle

The baseline is healthy: shared-kit migration is done (audit F1), so this is **not** a rescue. The work is *hygiene + reuse*: make component location and naming predictable, stop counting scaffold as surface area, and promote the handful of genuinely-shared patterns. Sequence low-risk clarity wins first; treat every "duplicate" as a hypothesis to verify, not a delete.

## Lanes (in priority order)

### Lane A — Structure & naming hygiene (do first; low risk, high clarity)
**Goal:** one predictable component location per app, correctly spelled.
- **Pick one canonical convention** and document it in the app-shell structure guide. Recommendation: **`apps/<app>/src/app/<app>_components/`** as the single home (matches the newer apps: finance, pm, game, customer-success), OR ratify the root-level form if that is the intended standard — but pick one and encode it in `check:repo-structure` / `design_system/scripts/check-app-component-boundaries.mjs`.
- **Consolidate the 3 split apps** (crm 33/30, chat 89/5, product 47/4) into the chosen location; update imports; delete the emptied dir.
- **Rename the 2 typo dirs** (`customer_succes_components`→`customer_success_components`, `project_mangement_components`→`project_management_components`) with import rewrites.
- Risk: import churn only; guarded by `check-types` + `check:repo-structure`. No behavior change.

### Lane B — Scaffold containment (cheap; fixes the metrics lie)
**Goal:** stop ~2,070 duplicate/shim files (audit F2) from polluting "component" counts and reviews.
- Ensure the component index and any future component metrics **tag/exclude** `sites/_starter-template/**`, `design_system/**/mirrored-components/**`, and `export * from "@wa-aas/ui-kit/primitives"` barrels.
- Confirm `sites/_starter-template` niches are **generated from one canonical source** (144 distinct components → 30 materializations). If a generator exists, document it; if copies are hand-maintained, that is the real debt — converge on generate-from-canonical.
- Leave the 671 shadcn barrels as-is (harmless shims) but note them as scaffold, not authored components.

### Lane C — Cross-app pattern promotion (the real reuse win; verify first)
**Goal:** promote genuinely-shared patterns (audit F5) into `@wa-aas/ui-kit` or the app-shell shared layer, per the `components` skill promotion flow (author in `shell_components` → `generate-kit`).
- For each candidate family (Badge ×12, Avatar ×8, ErrorBoundary ×7, CommandPalette ×4, Skeleton ×4, EmptyState ×3): **eyeball 2 instances**, classify as (a) true duplicate → promote, (b) thin wrapper over an already-shared primitive → standardize the config contract, or (c) legitimately app-specific → leave.
- Start with `*ErrorBoundary` and `*EmptyState` (structurally simple, most likely true duplicates); `CommandPalette` is likely already a shared-primitive wrapper (config-contract work, not a merge).
- Each promotion is one PR: add to kit → `generate-kit` → repoint one app → verify → repoint the rest.

### Lane D — Keep the inventory alive (maintenance)
**Goal:** the index stays true instead of rotting.
- Record the regeneration path (workflow + `assemble.py`) in the index README (already noted in INDEX.md).
- Optionally wire a component-count into the RYG dashboard / memory so drift is visible.

## Sequencing & guardrails
1. Lane A (hygiene) → 2. Lane C ErrorBoundary/EmptyState pilots → 3. Lane B containment → 4. remaining Lane C families → 5. Lane D.
- **Guards to lean on:** `bun run check:repo-structure`, `bun run check-types`, `design_system/scripts/check-app-component-boundaries.mjs`, `bun run --cwd design_system/base/mirrored-components check:drift` (after any dir rename that the mirror tracks).
- **Boundary reminder:** `apps/**` must not import `services/**`; subapps must not import each other (`launch/boundaries.yml`). Promotions go through `@wa-aas/ui-kit` / app-shell, never app→app.

## Definition of done
- Every app has exactly one, correctly-spelled component directory following the ratified convention.
- Component metrics exclude scaffold; "unique authored components" is a reportable number (~2,900 baseline).
- Each F5 family has a recorded verdict (promoted / standardized / left) — no open "maybe duplicate".
