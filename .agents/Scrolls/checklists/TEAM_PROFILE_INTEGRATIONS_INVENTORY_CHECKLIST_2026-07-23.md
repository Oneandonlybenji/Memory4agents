---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/team-profile-integrations-inventory.md
source-basename: team-profile-integrations-inventory.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/TEAM_PROFILE_INTEGRATIONS_INVENTORY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# TEAM_PROFILE_INTEGRATIONS_INVENTORY — execution checklist

Source report: `team-profile-integrations-inventory.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/team-profile-integrations-inventory.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Team And Profile Integrations Inventory — sections: Page Coverage; Catalog Summary; Integration List; Category Counts; Source Files.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md` — 16/30 done (53%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/team-profile-integrations-inventory.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Catalog Summary

- [ ] Assess & close: Total integrations: 129
- [ ] Assess & close: Defined category labels: 22
- [ ] Assess & close: Populated categories: 21
- [ ] Assess & close: Backend-managed integrations: 16
- [ ] Assess & close: Manual-sync capable integrations: 30
- [ ] Assess & close: Finance subcategories: Cars (`cars`), Solar (`solar`)
- [ ] Assess & close: Note: `solar` is a defined top-level category label, but the current catalog stores solar providers under the `finance` category with `solar` as the subcategory.

### Phase 3 — Source Files

- [ ] Assess & close: `apps/app-shell-app/src/app/data/profile-integrations.ts`: canonical provider definitions, labels, field definitions, connection methods, and permission scopes.
- [ ] Assess & close: `apps/app-shell-app/src/app/components/backend/ProfileIntegrationsWorkspace.tsx`: shared integrations UI used by both pages.
- [ ] Assess & close: `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`: Profile page integration section.
- [ ] Assess & close: `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`: Team page integration tab.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/team-profile-integrations-inventory.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
