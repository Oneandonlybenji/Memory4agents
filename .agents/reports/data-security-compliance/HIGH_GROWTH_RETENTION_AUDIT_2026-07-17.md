# High-Growth Data Retention Audit

Date: 2026-07-17 (America/New_York)

Status: PARTIAL. The first missing executable TTL path is implemented and
verified, but the repo-wide high-growth retention row remains open.

## Current matrix

| Surface | Current policy and behavior | State |
| --- | --- | --- |
| `platform_event_log` | `occurred_at` indexes plus an existing 90-day purge every 1,000 accepted events | Working source path |
| `memory_events` | Per-row `ttl_at`; V265 partial `(ttl_at, id)` index; hourly advisory-locked, bounded cleanup recorded in `scheduled_job_runs` | Source/test complete; fresh migration smoke pending |
| `chat_messages` | User preference defaults to `forever`; no backend enforcement found | Open product/data decision |
| `inbox_os.messages` | No purge/archive path found | Open |
| `chat_notifications` and delivery attempts | No expiry policy or cleanup path found | Open |
| `scheduled_job_runs` | Run evidence is durable but has no self-retention policy | Open |
| `service_runs` | No terminal-run retention/archive path found | Open |
| `crm_airtable.*` | No sync-history retention path found | Open |
| `project_management_activity_logs` | No retention/archive path found | Open |
| `outreach_audit_events` | Append-only protection is active; no controlled archive/retention exception exists | Open design dependency |

## Implemented batch

- `V265__index_memory_event_retention.sql` adds the partial cleanup index.
- `MemoryRetentionStore.deleteExpiredEvents` deletes only rows whose explicit
  `ttl_at` is due, in bounded index-ordered batches.
- `MemoryRetentionScheduler` runs hourly by default, uses the governed
  `ScheduledJobExecutor` advisory lock, and records processed counts in
  `scheduled_job_runs`.
- Configuration bounds each pass to 500 rows per batch and 10 batches by
  default; hard limits prevent an accidental unbounded sweep.
- Deleting a memory event follows the existing foreign-key behavior:
  short-snapshot references become null and pending promotion rows cascade.

## Verification

- Focused App Shell Gradle suite: 7 tests pass across
  `MemoryRetentionSchedulerTest` and `ScheduledJobRegistryTest`.
- Migration doctor: 261 source migrations through V265, zero duplicate
  versions, zero unallowed gaps, duplicate bodies, or compatibility findings.
- SQL phase-2 inventory: 463/463 classified, zero collisions, zero
  unclassified files, zero missing exception reasons.
- SQL ownership drift guard: six mirror pairs clean, 420 trigger statements
  reviewed, zero unguarded rerunnable triggers.

The focused test command reused compiled KSP output and excluded the flaky
`:app-shell:kspKotlin` task after a concurrent build-cache lock; the main source
had compiled successfully before the focused tests ran.

## Remaining acceptance

Do not close the umbrella retention row until every matrix surface has an
owner-approved retention or archive decision, executable cleanup behavior,
legal-hold treatment where required, fresh-schema migration proof, and
representative delete/archive verification. Native time partitioning remains a
separate high-write optimization after retention semantics are stable.
