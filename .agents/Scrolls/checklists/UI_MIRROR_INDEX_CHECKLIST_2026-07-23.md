---
status: active
source-report: .agents/reports/frontend-and-design/UI_MIRROR_INDEX.md
source-basename: UI_MIRROR_INDEX.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/UI_MIRROR_INDEX_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# UI_MIRROR_INDEX — execution checklist

Source report: `UI_MIRROR_INDEX.md` (`.agents/reports/frontend-and-design/UI_MIRROR_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** UI Mirror Index — `@wa-aas/ui-kit` vs live app sources — sections: What this is; Headline numbers; Coverage by source root (what IS mirrored); The 1 drifted file (variant); Gaps — live files in a mirrored folder that were skipped (7); Apps with UI but no mirror coverage at all (7); How to regenerate this index; Hardening roadmap (to "adopted").
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/UI_MIRROR_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Gaps — live files in a mirrored folder that were skipped (7)

- [ ] Assess & close: `hooks/index.ts`
- [ ] Assess & close: `hooks/useShellManifestApp.ts`
- [ ] Assess & close: `hooks/useShellOfflineMode.ts`
- [ ] Assess & close: `hooks/useShellOperatingMode.ts`
- [ ] Assess & close: `hooks/useShellPlatformEvents.ts`
- [ ] Assess & close: `hooks/useShellPreferences.ts`
- [ ] Assess & close: `hooks/useShellRouteState.tsx`

### Phase 3 — Apps with UI but no mirror coverage at all (7)

- [ ] Assess & close: `apps/customer-success`
- [ ] Assess & close: `apps/finance-app`
- [ ] Assess & close: `apps/game`
- [ ] Assess & close: `apps/legal-app`
- [ ] Assess & close: `apps/product-app`
- [ ] Assess & close: `apps/project-management`
- [ ] Assess & close: `apps/server-launcher`

### Phase 4 — Hardening roadmap (to "adopted")

- [ ] Assess & close: 7 shell hooks under `platform/app-shell/src/hooks/` are GAPs — intentionally excluded because they
- [ ] Assess & close: `apps/tech` has an empty mirror dir (README claims `automation` is mirrored).
- [ ] Assess & close: 7 whole apps unmirrored (`customer-success`, `finance-app`, `game`, `legal-app`, `product-app`,

### Phase 5 — Takeaways

- [ ] Assess & close: **Drift-in-place is not the problem** — 343/344 files still match origin. Only `motion.tsx` is stale.
- [ ] Assess & close: **Coverage is the problem** — 7 whole apps and the `tech` folder are unmirrored, and the shell hook
- [ ] Assess & close: The mirror is a **read-only snapshot**: edit components at their live origin (`shell_components`,

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/UI_MIRROR_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
