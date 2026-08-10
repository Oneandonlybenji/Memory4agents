# Database Migration Tooling Index — Report

> Companion report for [`database-migration-tooling-index.md`](../../../../Scrolls/indexes/database-migration-tooling-index.md).

## Purpose / what it catalogs

A tooling-decision index (last reviewed 2026-06-04) that maps the repo's SQL surface — backend Flyway migrations, app-local schema packs, Drizzle app slices, and Docker init SQL — to a recommended migration-runner strategy. It classifies SQL ownership per app/domain (backend-owned mirror vs app-owned native migration vs schema-pack candidate), compares Flyway/Liquibase/Drizzle Kit/Prisma Migrate fit for this repo, documents the Docker-volume bootstrap-vs-migration distinction, and gives a Docker SQL connectivity matrix with counts. It complements `sql-file-index.md`, which inventories the raw SQL files this index reasons about.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated analysis/decision doc, not a mechanically regenerated table. It cites a companion live command (`bun run db:sql:docker-connectivity`) for its connectivity matrix and a "2026-06-04 result" snapshot, but the document body itself reads as authored prose plus reference tables rather than templated generator output.

## Coverage & known gaps

Strong coverage of ownership classification per app family (App Shell, Chat, CRM, Creative, Finance, Project Management, and the schema-pack-candidate group: Legal/Product/Customer Success/Sandbox/Tech) and a clear tool-comparison matrix with pros/risks. The connectivity-matrix numbers and command names (`db:migrations:source-check`, `db:flyway:info`, `db:docker:migrate`, etc.) are dated 2026-06-04 — since this is a decision/reference doc rather than a live-counted table, those command names and counts could drift from `package.json` without any signal in the file itself; verify command names still exist if depending on them. No obvious gaps beyond that staleness risk in this pass.

## How to use it

Reach for this before choosing how to apply/validate a schema change against a persisted Docker Postgres volume, or before deciding whether a given app's SQL is production-authoritative (Flyway) vs a compatibility mirror. Read the "App SQL Ownership Classification" and "Recommended Repo Default" sections directly rather than grepping — it's short and table-driven. Cross-check any cited `bun run db:*` command against `package.json` before running it, since the doc predates today's scripts by over a month.
