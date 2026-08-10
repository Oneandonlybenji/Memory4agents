# Append-Only Audit - 2026-07-16

Checked: 2026-07-17T00:46:00.099Z

Runtime proof target: `wa-aas-flyway-smoke-1048493/wa_aas_smoke`.

## Summary

- Registered tables: 12
- Protected tables: 12
- Findings: 0
- Mutation probe: passed

The gate requires the reviewed trigger on every registered table and rejects
any remaining `ON DELETE CASCADE` foreign key on those append-only rows.

## Registry

| Owner | Table | Trigger |
| --- | --- | --- |
| finance | `public.finance_card_authorization_events` | `finance_card_authorization_events_append_only` |
| finance | `public.finance_card_lifecycle_events` | `finance_card_lifecycle_events_append_only` |
| finance | `public.finance_card_audit_events` | `finance_card_audit_events_append_only` |
| finance | `public.finance_tax_audit_events` | `finance_tax_audit_events_append_only` |
| crm | `public.outreach_audit_events` | `outreach_audit_events_append_only` |
| asset-platform | `public.asset_audit_events` | `asset_audit_events_append_only` |
| finance | `public.finance_accounting_adjustment_events` | `finance_accounting_adjustment_events_append_only` |
| finance | `public.finance_merchant_ledger_entries` | `finance_merchant_ledger_entries_append_only` |
| projects | `public.project_collaboration_audit_events` | `project_collaboration_audit_events_append_only` |
| customer-success | `public.success_audit_events` | `success_audit_events_append_only` |
| creative | `public.creative_audit_entries` | `creative_audit_entries_append_only` |
| chat | `inbox_os.audit_logs` | `audit_logs_append_only` |

## Findings

None.

## Scope Decisions

- Creative demo audit rows are insert-idempotent; the seed no longer deletes production audit history.
- Inbox OS audit logs use the shared append-only trigger; corrections must be represented by new events.
- `tech_server_action_events` already has its own owner-role-safe append-only trigger from V126 and remains outside this shared registry.
- Webhook delivery, retry, processing-status, and retention-managed event tables are operational state machines rather than audit ledgers and remain mutable by design.

