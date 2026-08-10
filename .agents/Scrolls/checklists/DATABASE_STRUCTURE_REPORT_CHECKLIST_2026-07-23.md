---
status: active
source-report: .agents/reports/data-security-compliance/DATABASE_STRUCTURE_REPORT.md
source-basename: DATABASE_STRUCTURE_REPORT.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/DATABASE_STRUCTURE_REPORT_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# DATABASE_STRUCTURE_REPORT — execution checklist

Source report: `DATABASE_STRUCTURE_REPORT.md` (`.agents/reports/data-security-compliance/DATABASE_STRUCTURE_REPORT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Database Structure Report — Gaps & Improvements — sections: 0. The one thing to understand first: there is ONE database, and the apps don't own their SQL; 1. Executive summary — systemic findings, ranked; 2. Systemic findings in detail; 3. Per-domain findings (condensed); 4. Recommended action plan (prioritized, all as new V125+ canonical migrations); 5. How findings were produced.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/DATABASE_STRUCTURE_REPORT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 0. The one thing to understand first: there is ONE database, and the apps don't own their SQL

- [ ] Assess & close: **Canonical source of truth** = the Flyway migrations, run by the `chat-gateway` service:
- [ ] Assess & close: `services/chat/chat-gateway/src/main/resources/db/migration/` — `V1`–`V124` (~108 files)
- [ ] Assess & close: `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/` — `V95`–`V120` (~16 files)
- [ ] Assess & close: These two directories are **one shared Flyway version space**. Verified in
- [ ] Assess & close: **Generated mirrors** = `apps/*/db/postgres-schema/`, `apps/*/schema_*/postgres/`,
- [ ] Assess & close: **Timestamps are uniformly `timestamptz`.** An early grep suggested ~460 bare `timestamp`
- [ ] Assess & close: **Idempotency, dedupe, and external-storage offload patterns already exist and are well-built**

### Phase 3 — 2. Systemic findings in detail

- [ ] Assess & close: V121 contains **zero `FORCE ROW LEVEL SECURITY`** statements — it only `ENABLE`s RLS. Under
- [ ] Assess & close: The application connects as `${DB_USER}` (`application.yml:269`) — the same role Flyway uses to
- [ ] Assess & close: **Nothing in the Kotlin codebase sets the `wa_aas.*` GUCs** (no `set_config`/`SET LOCAL` /
- [ ] Assess & close: `chat_chats` SELECT = `created_by_user_id = current_user_id()` → would exclude the
- [ ] Assess & close: `chat_messages` / `inbox_os.messages` SELECT = `sender_user_id = current_user_id()` → would let a
- [ ] Assess & close: `chat_notifications` scoped by `sender_user_id` instead of `recipient_user_id` (V86 has the
- [ ] Assess & close: `organizations` / `workspaces` scope by `created_by_user_id` only → a **member who didn't create
- [ ] Assess & close: Root cause for chat: `chat_chats` / `chat_messages` have **no `workspace_id`** (only `chat_rooms`

### Phase 4 — 3. Per-domain findings (condensed)

- [ ] Assess & close: **HIGH** `users` absent from RLS; `totp_secret` plaintext (V83); `organizations`/`workspaces` RLS
- [ ] Assess & close: **MED** `permissions_json` is `text` not `jsonb` on both membership tables (V23) — V91/V97 reparse
- [ ] Assess & close: **LOW** `updated_at` never refreshed on core auth/tenancy tables (only billing wires the trigger);
- [ ] Assess & close: **Structural:** two disconnected stores — legacy `chat_*` (V4–V14…) and the richer `inbox_os.*`
- [ ] Assess & close: **HIGH** wrong RLS predicates (S1); attachment/PII tables unprotected (S1b); bare-UUID FKs on
- [ ] Assess & close: **MED** no `(conversation_id, sent_at)` composite on `inbox_os.messages` (V69); no `edited_at`/
- [ ] Assess & close: **HIGH** `crm_form_submissions` FKs unindexed + no provider idempotency key (V57); all
- [ ] Assess & close: **MED** `twilio_call_logs` has no `organization_id` → only table in slice outside V121 RLS (V58);

### Phase 5 — 4. Recommended action plan (prioritized, all as new V125+ canonical migrations)

- [ ] Assess & close: **Decide whether RLS is meant to be a live control.** Today it's inert (no `FORCE`, app connects
- [ ] Assess & close: (Folded into 1) Add RLS to the omitted sensitive/PII tables, incl. `users`. (S1b)
- [ ] Assess & close: Fix money integrity: `NOT NULL` + `>= 0` + non-null `currency` on `organization_billing_invoices`;
- [ ] Assess & close: Encrypt `totp_secret` (V83) and Google OAuth tokens (V6) at rest. (S8)
- [ ] Assess & close: Add idempotency uniques: `inbox_os.messages.external_message_id`, `crm_form_submissions`,
- [ ] Assess & close: Stop audit cascade / enforce append-only on audit & financial-event tables. (S4)
- [ ] Assess & close: Add FKs to all bare-UUID tenant/actor columns (V40, V96, V97, V112, V122, V124). (S2)
- [ ] Assess & close: Index the unindexed FKs — start with `crm_form_submissions`, `creative_reporting_*`,

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/data-security-compliance/DATABASE_STRUCTURE_REPORT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
