---
status: active
source-report: .agents/reports/data-security-compliance/SQL_FILE_INDEX.md
source-basename: SQL_FILE_INDEX.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/SQL_FILE_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SQL_FILE_INDEX — execution checklist

Source report: `SQL_FILE_INDEX.md` (`.agents/reports/data-security-compliance/SQL_FILE_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** SQL File Index — sections: Summary by area; Files by directory.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/SQL_FILE_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Files by directory

- [ ] Assess & close: `V104__allow_multi_channel_contact_chats.sql`
- [ ] Assess & close: `V105__add_personal_airtable_tasks_compatibility.sql`
- [ ] Assess & close: `V108__add_creative_landing_page_projects.sql`
- [ ] Assess & close: `V109__add_auth_public_throttle_buckets.sql`
- [ ] Assess & close: `V10__add_chat_attachment_objects.sql`
- [ ] Assess & close: `V110__add_project_scrolls_approval_reviews.sql`
- [ ] Assess & close: `V111__add_asset_storage_records.sql`
- [ ] Assess & close: `V112__create_legal_runtime_tables.sql`

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/data-security-compliance/SQL_FILE_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
