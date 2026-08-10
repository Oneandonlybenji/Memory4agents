# CRUD Status Audit — All Apps — Report

> Companion report for [`INDEX.md`](../../../../strategy-and-assessments/crud-audit/INDEX.md).

## Purpose / what it catalogs
The rollup index for a full UI-to-DB CRUD audit across six app schemas (CRM, Finance, Chat,
Creative, Project-Management, Tech): for every table owned by an app's schema pack, whether each of
Create/Read/Update/Delete has a traced path from frontend page/form → API route → service
controller → repository SQL. Links out to six per-app matrices (`crm.md`, `finance.md`, `chat.md`,
`creative.md`, `project-management.md`, `tech.md`) and states the cross-app rollup numbers (295
distinct tables, only ~22 with full end-to-end CRUD) plus methodology caveats (schema packs
double-declaring tables, dynamic-table SQL, chat's superseded `inbox_os` schema).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-authored audit rollup (dated 2026-06-26), not code-generated; refresh/check are the
  generic repo-wide index link-integrity gate, not a re-audit of the CRUD claims themselves.

## Coverage & known gaps
The doc is unusually self-aware about its own accuracy limits — it calls out four explicit caveats
(§ Important caveats): CRUD often lives outside an app's named service (e.g. CRM writes live in
`chat-gateway`, not `services/crm`), schema packs are out of sync with the live data model in both
directions (missing schema for creative/tech writers, PM's real model is a JSON blob, chat's schema
pack is dead code), dynamic-table SQL (`UPDATE $tableName`) is invisible to literal grep and was
verified by reading helper bodies, and chat's directory-feature UI-trigger evidence is inferential
(routing confirmed, but no literal call-site string). As a hand-authored snapshot, any schema or
route change since 2026-06-26 could invalidate a row without any automated re-check.

## How to use it
Start here for the cross-app numbers and one-liners, then follow the per-app link
(`crm.md`/`finance.md`/etc.) for the actual table-by-table matrix — this index itself has no
row-level detail. Useful before assuming a table has a real write path (many don't — 96 of 295 are
orphans) or before scoping "add a delete" work (hard delete is nearly absent repo-wide). Re-verify
against source for anything load-bearing, since the audit is a point-in-time trace, not a live
check.
