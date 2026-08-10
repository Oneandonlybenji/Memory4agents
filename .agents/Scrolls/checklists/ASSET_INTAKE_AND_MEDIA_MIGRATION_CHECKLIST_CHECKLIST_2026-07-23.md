---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/asset-intake-and-media-migration-checklist.md
source-basename: asset-intake-and-media-migration-checklist.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/ASSET_INTAKE_AND_MEDIA_MIGRATION_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# ASSET_INTAKE_AND_MEDIA_MIGRATION_CHECKLIST — execution checklist

Source report: `asset-intake-and-media-migration-checklist.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/asset-intake-and-media-migration-checklist.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Asset Intake And Media Migration Checklist — sections: Current Baseline; Checklist; Acceptance Criteria; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/asset-intake-and-media-migration-checklist.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Promote reviewed font assets.
- [ ] Triage the 261 app media files.
- [ ] Promote animation candidates safely.
- [ ] Normalize template asset defaults.
- [ ] Refresh asset evidence.
- [ ] Asset catalog passes intake validation.
- [ ] Font candidates are either installed adapters with checked-in `.woff2` files or remain explicitly blocked with license/source notes.
- [ ] Lottie and Rive stay lazy, reduced-motion-safe, and cataloged before app use.
- [ ] Shared template media is cataloged or consumed through design-system helpers.
- [ ] Tenant/site-specific assets are clearly app-owned and not treated as shared design-system debt.
- [ ] A raw asset usage scanner can distinguish media assets from app `/assets/*` routes.

### Phase 3 — Current Baseline

- [ ] Assess & close: Design-system intake passes for library catalog plus asset catalog.
- [ ] Assess & close: Asset catalog has 9 entries.
- [ ] Assess & close: Installed adapters: 4 entries.
- [ ] Assess & close: Approved candidates: 5 entries.
- [ ] Assess & close: Working-tree media scan found 261 app media files under `apps/`.
- [ ] Assess & close: Rough source/config path scan found 524 raw asset/path references, but it still needs a classifier to separate media paths from app routes.

### Phase 4 — Checklist

- [ ] Assess & close: Complete source/license review for `font-inter`, `font-space-grotesk`, and `font-playfair-display`.
- [ ] Assess & close: Add reviewed `.woff2` files under `design_system/assets/fonts/<family>/`.
- [ ] Assess & close: Add concrete license/source/version metadata to `design_system/assets/asset-catalog.json`.
- [ ] Assess & close: Add `@font-face` ru
- [ ] Assess & close: n-system shared asset, tenant/site brand asset, generated standalone template asset, public runtime favicon/manifest, or app-domain upload/runtime asset.
- [ ] Assess & close: Make the scanner report-only first; fail only on shared assets imported from raw app paths.
- [ ] Assess & close: Start with `apps/customer-success-app` because it has the largest count.
- [ ] Assess & close: Then review `apps/product-app`, `apps/app-shell-app`, and `apps/tech-app`.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/asset-intake-and-media-migration-checklist.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
