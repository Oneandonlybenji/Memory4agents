---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/contracts-next-improvements.md
source-basename: contracts-next-improvements.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/CONTRACTS_NEXT_IMPROVEMENTS_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# CONTRACTS_NEXT_IMPROVEMENTS — execution checklist

Source report: `contracts-next-improvements.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/contracts-next-improvements.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Contracts Next Improvements — sections: Current Contract Surface; Immediate Improvements; Billing Ledger Improvements; Front Man Improvements; Code Pipeline Improvements; What Else We Should Do; Recommended Next Step.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/contracts-next-improvements.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Current Contract Surface

- [ ] Assess & close: `packages/libraries/platform/contracts/billing-credit-contract.cjs`: runtime helpers for CommonJS services.
- [ ] Assess & close: `packages/libraries/platform/contracts/billing-credit-contract.ts`: typed constants, interfaces, and helper parity for TypeScript consumers.
- [ ] Assess & close: `services/finance-app/token-manager`: creates token billing ledgers with shared allocation rules.
- [ ] Assess & close: `services/finance-app/bill-boy`: creates invoices, receivables, payment schedules, and client billing ledger entries.
- [ ] Assess & close: `services/finance-app/front-man`: converts token billing ledger allocations into scoped credit usage.
- [ ] Assess & close: `services/project-management/code-pipeline`: writes token spend, token ledger, Bill Boy invoice, receivable, and client billing ledger artifacts.

### Phase 3 — Immediate Improvements

- [ ] Assess & close: Add JSON Schemas for billing artifacts.
- [ ] Assess & close: `TokenBillingLedger`
- [ ] Assess & close: `ClientBillingLedgerEntry`
- [ ] Assess & close: `CreditUsageRecord`
- [ ] Assess & close: `BillBoyInvoice`
- [ ] Assess & close: `ReceivablesLedger`
- [ ] Assess & close: `PaymentSchedule`
- [ ] Assess & close: Validate service artifacts against the schemas.

### Phase 4 — Billing Ledger Improvements

- [ ] Assess & close: Add client billing ledger rollups.
- [ ] Assess & close: total open amount
- [ ] Assess & close: total paid amount
- [ ] Assess & close: overdue amount
- [ ] Assess & close: next due date
- [ ] Assess & close: invoice count by status
- [ ] Assess & close: Add aging buckets.
- [ ] Assess & close: Add payment event contracts.

### Phase 5 — Front Man Improvements

- [ ] Assess & close: Add real credit balance snapshots.
- [ ] Assess & close: Add action execution contracts.
- [ ] Assess & close: transfer credits
- [ ] Assess & close: add credits
- [ ] Assess & close: release inactive user credits
- [ ] Assess & close: reserve credits
- [ ] Assess & close: Add policy presets.
- [ ] Assess & close: conservative

### Phase 6 — Code Pipeline Improvements

- [ ] Assess & close: Validate all emitted artifacts against contracts.
- [ ] Assess & close: Emit a single billing handoff bundle.
- [ ] Assess & close: token spend request
- [ ] Assess & close: token billing ledger
- [ ] Assess & close: payment schedule
- [ ] Assess & close: receivable
- [ ] Assess & close: client billing ledger entry
- [ ] Assess & close: Add contract compatibility metadata.

### Phase 7 — What Else We Should Do

- [ ] Assess & close: Create a contract-change checklist.
- [ ] Assess & close: Which services read this shape?
- [ ] Assess & close: Which services write this shape?
- [ ] Assess & close: Is the change backward compatible?
- [ ] Assess & close: Are fixtures updated?
- [ ] Assess & close: Are smoke tests updated?
- [ ] Assess & close: Add a CI target for contract safety.
- [ ] Assess & close: Add owner notes.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/contracts-next-improvements.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
