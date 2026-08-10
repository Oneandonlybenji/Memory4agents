# Backend Action Permission Inventory — Report

> Companion report for [`backend-action-inventory.md`](../../../../Scrolls/indexes/backend-action-inventory.md).

## Purpose / what it catalogs
A source-derived inventory extending the HTTP endpoint sitemap to non-controller backend action surfaces: service commands, workflow/activity code, webhook admin helpers, background jobs, service runs, and artifact paths in the Kotlin backend (`services/App-Shell/app-shell` and `services/chat/chat-gateway`). Summary: 223 files inventoried across 6 category types (artifact 11, background-job 25, service-command 155, service-run 7, webhook 41, workflow 71). Each row lists categories, source file path, exported types, session evidence (`session-context` vs `no-direct-session`), permission-check calls, and permission-string references extracted from the source.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (per this batch; the doc's own header names the real generator: `bun run quality:backend-actions --write`)
- **Check:** `bun run index:check`
- **Kind:** Generated (source-derived from Kotlin AST/grep-style scanning) — explicitly source-derived per its own header, so it should track the backend accurately as long as `quality:backend-actions --write` is re-run after backend changes.

## Coverage & known gaps
The doc is explicit and important about its own scope limit: it "records lightweight session and permission evidence; it does not prove live tenant isolation or database RLS." That is, `session-context` / permission-call presence is a structural signal, not a security proof — an entry showing `session-context` and permission calls is not verified to actually enforce them correctly at runtime. Many rows show `no-direct-session` with `none` for both permission calls and references (e.g. most workflow/background-job activity classes), which is expected for pure-plumbing classes but should not be read as "no permission gap" without checking the calling context. 223 files is a large, actively-maintained surface; no staleness signals observed in the sampled rows (paths match the current `services/App-Shell/app-shell` and `services/chat/chat-gateway` layout referenced elsewhere in this batch).

## How to use it
Use when auditing whether a given backend action class has session/permission enforcement wired at all, or when tracing which files touch a given domain keyword (grep the "Permission References" column, e.g. `crm.webhooks.dispatch`, `finance.card.issued`). Not a substitute for an RLS/tenant-isolation audit — pair with the repo's RLS-specific docs (see `RLS_IMPLEMENTATION_PLAN.md`, referenced in `STRATEGY_DOC_INDEX.md` from this same batch) for that layer. Re-run `bun run quality:backend-actions --write` after adding/removing backend action files rather than hand-editing this table.
