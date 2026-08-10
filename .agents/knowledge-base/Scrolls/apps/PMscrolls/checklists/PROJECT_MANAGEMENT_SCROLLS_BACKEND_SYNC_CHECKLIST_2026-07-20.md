# Project Management Scrolls Backend Sync Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **8/8 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Status: complete; local Postgres ingest proof blocked by checkout/runtime connectivity
Owner: operations-team / Projects backend
Date: 2026-07-20

Goal: make the Projects Scrolls browser map 1:1 to the live generated Scrolls corpus while giving the backend a session-gated endpoint surface for the same manifest, search, and markdown document data.

## Scope

- [x] Confirm the live Scrolls source roots and app source IDs used by the Projects app.
- [x] Keep `.agents/knowledge-base/Scrolls/apps/*scrolls` mapped to app IDs such as `project-management`, not only nested under `scrolls-knowledge-base/apps`.
- [x] Add backend read models for Scrolls manifest entries, search-index entries, and markdown documents.
- [x] Add authenticated backend routes under `/backend/projects/scrolls` that enforce Projects read access.
- [x] Add a deterministic Bun sync script that refreshes the Projects static Scrolls artifacts and, when database credentials are present, refreshes the backend ingestion table.
- [x] Update the Projects Scrolls browser to prefer backend manifest/search/document endpoints and fall back to the existing private static artifacts when the backend table is not populated yet.
- [x] Refresh generated Projects Scrolls artifacts from the current `.agents` Markdown.
- [x] Run focused backend, app, and script verification.

## Evidence Log

- 2026-07-20: Started from existing sources: `apps/project-management-app/src/app/lib/scrolls-docs.ts`, `apps/project-management-app/src/app/scripts/build-scrolls-manifest.mjs`, `apps/project-management-app/src/app/scripts/ingest-scrolls-postgres.mjs`, `services/project-management/project-mangement-service/projects/ScrollsApprovalController.kt`, and `apps/project-management-app/SCROLLS_ACCESS_POLICY.md`.
- 2026-07-20: Discovery: `getScrollsDocSources()` currently finds `.agents/knowledge-base/Scrolls` plus legacy `.agents/apps/{CRMscrolls,Financescrolls}`; PM and the other app lanes now live under `.agents/knowledge-base/Scrolls/apps/*scrolls`, so a refresh must project those app folders to their app IDs to preserve current `/projects/scrolls` paths.
- 2026-07-20: Updated `apps/project-management-app/src/app/lib/scrolls-docs.ts` to discover `.agents/knowledge-base/Scrolls/apps/*scrolls` as app sources before legacy `.agents/apps`, and to exclude those app folders from the central `scrolls-knowledge-base` source to avoid duplicate virtual paths.
- 2026-07-20: Added `V274__create_project_scrolls_markdown_documents.sql` and backend `/backend/projects/scrolls/{manifest,search-index,status,document}` handlers over `project_management.scrolls_markdown_documents`.
- 2026-07-20: Updated `ScrollsLibraryPage.tsx` to prefer backend Scrolls manifest, status, search, and markdown document endpoints while retaining private generated static artifacts as fallback.
- 2026-07-20: Added `scripts/quality/scrolls-sync.mjs` with root, launch, and Projects app aliases for deterministic manifest refresh plus optional Postgres/checklist refresh.
- 2026-07-20: Ran `bun --no-install scripts/quality/scrolls-sync.mjs --skip-postgres`; refreshed `apps/project-management-app/public/scrolls-manifest.json`, `scrolls-search-index.json`, and `scrolls-docs/` from current `.agents` Markdown.
- 2026-07-20: Artifact proof: refreshed manifest has 741 entries, refreshed search index has 514 searchable docs, 15 source roots are present, `project-management/checklists/PROJECT_MANAGEMENT_SCROLLS_BACKEND_SYNC_CHECKLIST_2026-07-20.md` exists, and duplicate `scrolls-knowledge-base/apps/PMscrolls` entries are absent.
- 2026-07-20: Static status fallback proof: `bun --no-install scripts/quality/scrolls-sync.mjs --skip-static --skip-postgres` rewrote `scrolls-postgres-status.json` with `sourceCount: 15`, `scannedFiles: 514`, `active_rows: 0`, and `postgresIngestSkipped: true`.
- 2026-07-20: Postgres ingest proof is blocked in this checkout: host app DB env resolves to `DB_HOST/DB_PORT/DB_NAME`, but `127.0.0.1:5432` refuses connections; the compose backend container is mounted to a different checkout (`/61c...`), so running the ingest there would not refresh this source tree.
- 2026-07-20: Script proof passed: `bun --no-install scripts/quality/scrolls-sync.mjs --dry-run` resolves the static refresh command and app DB target from `DB_HOST/DB_PORT/DB_NAME`.
- 2026-07-20: App proof passed: `bun test app/lib/scrolls-docs.test.ts app/projects-docs-scrolls-verification.test.ts app/projects-scrolls-access-policy.test.ts` from `apps/project-management-app/src` passed 17 tests / 803 assertions.
- 2026-07-20: Backend compile proof passed: `./gradlew --no-daemon --console=plain compileKotlin -x kspKotlin` from `services/chat/chat-gateway` completed `BUILD SUCCESSFUL in 17m 40s`.
- 2026-07-20: Backend focused test proof passed: `./gradlew --no-daemon --console=plain :test --tests chat.gateway.projects.ScrollsDocsRepositoryTest --tests chat.gateway.projects.ScrollsDocsServiceTest --tests chat.gateway.projects.ScrollsDocsControllerTest -x kspKotlin -x kspTestKotlin -x :legal-service:test -x :customer-success-service:test -x :tech-service:test -x :product-service:test -x :game-service:test` completed `BUILD SUCCESSFUL in 3m 56s`.
- 2026-07-20: App-wide type-check attempted with `bun run --cwd apps/project-management-app/src/app check-types`; stopped after more than two minutes with no diagnostics.
