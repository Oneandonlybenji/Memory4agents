# Figma Sync Assessment — PM App (client files) + Creative App (library)

**Date:** 2026-07-24
**Status:** Research/assessment only — no code changes made.
**Scope:** Two requested features: (1) sync Figma files for clients in the project-management app, (2) sync the Figma library into the creative app.
**Headline:** Neither feature is greenfield. The PM app already has Figma as a first-class integration provider (contracts, OAuth routes, a comments panel — but no file sync and no client anchor). The Creative side already owns a real Figma pipeline that exports assets to R2 (but cannot enumerate a library and never writes to the database).

---

## 1. Project management app — syncing clients' Figma files

### 1.1 What already exists

The PM collaboration integration foundation is the reference third-party-integration pattern in the repo. Five tables in
`services/chat/chat-gateway/src/main/resources/db/migration/project-management/V168__create_project_collaboration_tables.sql`
(mirrored to `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql`):

| Table | Role |
|---|---|
| `project_collaboration_integration_accounts` | Connection identity: `provider`, `external_workspace_id`, `status`, `scopes_json`, **`secret_ref`**, `last_sync_at`, `metadata_json` |
| `project_collaboration_integration_webhooks` | `account_id`, `external_webhook_id`, `secret_ref`, `last_received_at` |
| `project_collaboration_integration_sync_jobs` | `job_type`, `status` (`queued→running→succeeded/failed/dead-letter`), `cursor_json` |
| `project_collaboration_external_object_links` | Join to internal entities — anchors: **project, task, doc, approval** |
| `project_collaboration_integration_sync_events` | `delivery_id`, `payload_hash` — webhook idempotency |

Figma is a first-class provider (`provider IN ('slack','jira','figma')` CHECK constraints):

- **Contract layer** — `apps/app-shell-app/contracts/projects/src/collaboration.ts` (~6990 lines; Figma block ~L1071–1900). Declares `externalObjectTypes`: `figma-team`, `figma-project`, `figma-file`, `figma-branch`, `figma-page`, `figma-frame`, `figma-component`, `figma-comment`, `figma-version`; use cases incl. `figma-design-file-attach`, `figma-frame-proofing`, `figma-approval-routing`; policies for file/frame search, proofing snapshots, sync (events `file-updated`, `comment-created`, `version-created`), approval binding, comments; request builders for all of the above.
- **Kotlin (compiled into chat-gateway via `srcDirs`, `services/chat/chat-gateway/build.gradle.kts:225-233`)** — `services/project-management/project-mangement-service/projects/` (note the load-bearing directory typo — do not drive-by fix; there is an ADR). `ProjectsCollaborationController.kt` implements Figma OAuth start (L789) / callback (L805) / revoke (L876), and comments list/post/react (L821/842/860). `FigmaCommentsClient.kt` resolves the token via `secret_ref` → platform secret store.
- **App routes (thin pass-through, hold no token)** — `apps/project-management-app/src/app/api/collaboration/figma/comments/**`.
- **UI** — `FigmaCommentsPanel.tsx` (588 lines) mounted at `CollaborationExpansionPage.tsx:3053` on route `/projects/integrations`.
- **Credential rule, enforced at three layers** — DB CHECK rejects `access_token`/`refresh_token` keys in `metadata_json`; repository rejects credential JSON keys and requires `secretRef`; UI test asserts no `localStorage`/`sessionStorage`. Runbook: `.agents/apps/PMscrolls/runbooks/PROJECT_MANAGEMENT_INTEGRATION_CREDENTIAL_STORAGE.md`.
- **Webhook policy** — Figma mode `verification-token`, header `x-figma-token`, `payloadHashRequired`, failure → `dead-letter`.

### 1.2 The two real gaps

1. **File sync is contract-declared but unimplemented.** `files/search`, `files/attach`, `proofing-snapshots`, `sync`, and `webhooks` have **no Kotlin handler** — the policy tests assert contract constants, not handlers. The panel is mounted with a hardcoded demo `projectId` and empty `fileKey`, and `CollaborationExpansionPage.tsx:3015` renders *"Mocked proof only; no live Figma API call is claimed."* Live access is ops-gated on provisioning a Figma token behind `secret_ref`.
2. **"Client" is not an anchor anywhere.** External object links attach to project / task / doc / approval only (see `ownership("external-object-link", …)` at `ProjectsCollaborationModels.kt:63`). Clients exist only as:
   - loose JSON refs — `project_management_projects.crm_company_refs_json` / `crm_contact_refs_json` (no FK, no integrity), resolved by `apps/project-management-app/src/app/lib/crm-links.ts`;
   - CRM's `crm_companies` / `crm_accounts` (`migration/crm/V33__create_crm_schema.sql`);
   - the platform agency → client sub-account hierarchy (`migration/platform/V173__add_agency_account_hierarchy.sql`, see `SUB_ACCOUNTS_STRATEGY.md`) where each client is its own `organization`.

### 1.3 Recommended shape

**Option A (recommended) — add `client` as a 5th anchor on external object links.**
- New Flyway migration adding `crm_company_id uuid` (or a `client_ref_json` matching the loose-ref convention) to `project_collaboration_external_object_links`; mirror into `apps/project-management-app/db/postgres-schema/`. `external_object_type` has **no CHECK constraint**, so new Figma object types need no migration.
- Add `"client"` to the ownership registry anchor list (`ProjectsCollaborationModels.kt:63`) and to the contract's search surfaces + attach/search builders (`clientId` field, `"missing-client-id"` blocked reason).
- Implement the missing `/integrations/figma/files/search` and `/files/attach` handlers in `ProjectsCollaborationController.kt`, plus a `figma/sync` job worker writing `integration_sync_jobs` / `_sync_events`.
- UI: extend the Figma Proofing card on `/projects/integrations`; generalize `FigmaCommentsPanel` (already takes `projectId`/`fileKey`) to accept a client anchor.

**Option B — client-scoped integration accounts.** If each client has *their own* Figma team/account: anchor the client on `project_collaboration_integration_accounts` (already has `external_workspace_id` + `secret_ref`; `cursor_json` on sync jobs already supports paginated file enumeration). Cleanest fit for a true *sync* (enumerate client's team → files → upsert link rows) rather than a manual attach.

**Option C (lowest cost, weakest) — reuse the CRM ref shape.** "A client's Figma files = union of Figma links across projects whose `crm_company_refs_json` contains that company." Zero migration, but unindexed JSON queries, no integrity, and cannot represent a client-level file not attached to any project.

**Trap:** unique index `(organization_id, workspace_id, provider, external_object_type, external_object_id)` means one Figma file links **once per workspace**. Fanning one file across projects (or one row per client) requires relaxing the index or a fan-out table.

**Escape hatch that works today:** the generic feature CRUD at `ProjectsCollaborationController.kt` L898–955 (`/{featureKey}[/{id}]`) can create `external-object-link` rows generically before the dedicated handlers land.

---

## 2. Creative app — syncing the Figma library

### 2.1 What already exists

- **App:** `apps/creative-app` (status `transitional`, `module-catalog.yml:62-67`, built via `profile:creative`). Backend Kotlin (`services/creative/creative-service/creative/*.kt`) compiles into **chat-gateway** (same `srcDirs` pattern); authoritative migrations at `services/chat/chat-gateway/src/main/resources/db/migration/creative/` (V42 = base schema); `apps/creative-app/db/postgres-schema/` is a generated mirror.
- **The Figma engine — `services/creative/creative-service/design-pipeline/`** — the only code in the repo making real `api.figma.com` calls:
  - `src/figma-api.js` — REST client (`X-Figma-Token`). Implemented: file meta, nodes, image export URLs, local variables. **Not implemented:** full-document fetch, `/components`, `/component_sets`, `/styles` — i.e. no library enumeration.
  - `src/asset-pipeline.js` — already a Figma→R2 ingestion pipeline: 8 asset routes (`static-asset`, `illustration`, `3d-object`, `video`, …), SVG/PNG export per node, responsive WebP/AVIF via sharp (320/640/1024/1920), R2 upload (bucket `wa-aas-assets`, prefix `creative-assets`, public base `https://assets.wa-aas.com`), deterministic keys, `asset-manifest.json` output. Input = **hand-authored manifest of `figmaNodeId`s**.
  - Also: `design-system-sync.js` (repo tokens → Figma variables), `creative-content-sync.js`, a real dev Figma plugin (`plugin/`, port 3847), CLI commands in `src/index.js:426-510`.
- **The ingestion pattern to mirror — the Airtable sync.** `apps/creative-app/scripts/sync-airtable-to-creative.mjs`: LOAD → STAGE → MATCH → FILL, wrapped in a `creative_sync_runs` ledger row (`source`, `snapshot_version`, `counts_json`, `raw_snapshot_json`), org/workspace-scoped, `--dry-run`/`--no-fill` gates. Target table `creative_marketing_assets` already carries `external_id`, `sync_run_id`, `raw_payload_json`, and `UNIQUE(organization_id, record_key)` — exactly what an idempotent external sync needs. `record_key = "figma:<fileKey>:<nodeId>"` drops straight in; `creative_sync_runs.source` accepts `'figma'` without change.
- **The five "libraries" in the creative app** (all metadata-only, in `3005_creative_010_creative_core.sql`): asset library `creative_marketing_assets` (L399, `/assets` route — **the sync target**), upload queue `creative_uploaded_assets` (Studio, client-side/in-memory only today), brand library `creative_brand_themes` (L913), object library `creative_object_library_items` (L885 — `item_kind` already has `logo_variant`, `illustration_set`, `badge_preset`), template library `creative_content_templates` (L1066). Note `/media` is media *planning*, not a file library — easy to mis-target.

### 2.2 The two real gaps

1. **No library enumeration.** Add `/v1/files/:key/components`, `/component_sets`, `/styles` (published-library endpoints) — or a filtered full-document walk — to `figma-api.js`, plus a `figma-library-sync.js` that converts discovered components into the manifest shape `runAssetPipeline` already consumes unchanged. Register as an `index.js` CLI command alongside `design-system-sync`, with a root script alias next to `figma:tokens:sync`.
2. **The pipeline never reaches the database.** It terminates at R2 + `asset-manifest.json` on disk. Landing it means a chat-gateway ingestion endpoint mirroring the existing `CreativeAirtableData{Controller,Service,Repository}.kt` triple: open a `creative_sync_runs` row (`source='figma'`, `snapshot_version` = Figma file version from `/meta`), upsert one `creative_marketing_assets` row per component (`external_id` = nodeId, full node payload in `raw_payload_json`, `tags_json` from component-set variant properties, `status='draft'`). Migration in `migration/creative/`, mirror regenerated via `generate-postgres-schema-pack.mjs`, scoping via `CreativeAccessPolicy.kt`, audit via `CreativeActivityLog*`.

**The real modeling decision: `creative_marketing_assets` has no storage columns** (no URL/bucket/key/MIME/dimensions). Options, in order of preference:
1. **Implement the `AssetRecord` contract for real** (`apps/app-shell-app/contracts/assets/` — contract-only today, no Kotlin implementation exists): new `assets` table + storage service honoring `object-keys.ts`/`policy.ts`/`asset-upload.ts`, FK from `creative_marketing_assets`. Most work, but it is the design the repo already committed to on paper, it unblocks the in-memory-only Studio upload flow, and `AssetRightsMetadata` is where Figma licence/attribution belongs.
2. Stash storage fields in `raw_payload_json` — zero migration, ships today, re-entrenches the metadata/binary split.
3. Narrow storage columns on `creative_marketing_assets` — cheapest durable option, forks from the contract.

### 2.3 Scope guards

- Figma **variables/styles → tokens** is already handled by `bun run figma:tokens:sync` (`scripts/figma/figma-token-sync.mjs`, bidirectional, dry-run gated) — do not duplicate.
- First cut: components/assets → `creative_marketing_assets` only. Later: color/type styles → `creative_brand_themes`; logo/illustration/badge sets → `creative_object_library_items`.
- Do **not** build a new connector service (duplicates design-pipeline). Ignore `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/` — it is a Figma-Make code export with aspirational UI, not a plugin; its own checklist suggests possible retirement. The Code Connect scaffold (`scripts/figma/code-connect/`) is inert, blocked on a published Figma component library that does not exist yet.
- Per `.agents/mcp/figma/backlog/figma/research/design-pipeline-figma-research.md` (2026-04-28): durable/permissioned/audited operations belong in chat-gateway; the CLI stays the runner/adapter.

---

## 3. Shared prerequisites & constraints

- **Credentials are ops-gated.** The PM path deliberately rejected env-var tokens (secret-ref only, enforced at three layers). The Creative design-pipeline currently uses `FIGMA_ACCESS_TOKEN` env-var. The two lanes should converge on the secret-ref pattern; going live on either requires a Figma PAT/OAuth token provisioned into the platform secret store.
- **Figma plan-tier limits:** Variables REST API is **Enterprise-only** (documented in `scripts/figma/README.md`); `/components` + `/styles` return only *published team library* content. The offline `exportFile` fallback used by `figma-token-sync` is the escape-hatch precedent.
- **Both apps are `transitional`** in `module-catalog.yml` and excluded from the default build (`profile:projects` / `profile:creative`).

## 4. Existing checklists — continue, don't duplicate

| Checklist | Relevance |
|---|---|
| `.agents/mcp/figma/backlog/figma/checklists/projects-figma-comments-integration-checklist-2026-07-12.md` | Phases 1–5 done, live gated. Its follow-ups are a pre-written spec for the PM attach work ("Wire `handleLinkFile` to a real `/api/collaboration/figma/files/attach` route", "Feed real workspaceId/fileKey into the panel"). |
| `.agents/mcp/figma/backlog/figma/checklists/figma-creative-assets-checklist.md` | 48/76 — plugin build-out done; open items = manual Figma Desktop runbook. |
| `.../Creativescrolls/checklists/legacy/design-pipeline/figma-creative-assets-checklist.md` | 51/93 — open items are the payload↔Creative-data mapping + "consume a contract/client, don't import creative-app from the service". |
| `.agents/mcp/figma/backlog/figma/checklists/TOOL_XX_4_CREATIVE_MANAGER_PLUGIN_FIGMA_CHECKLIST_2026-07-23.md` | Flags overlap with the two above; suggests merging. |
| `.agents/Scrolls/checklists/sub-accounts-agency-hierarchy-checklist.md` | The agency/client-account lane (relevant if "client" = sub-account org). |
| `.../Creativescrolls/checklists/AIRTABLE_TO_CREATIVE_SYNC_CHECKLIST.md` | The template for an external-source→creative sync. |

## 5. Suggested execution order

1. **Creative increment 1** — library enumeration in design-pipeline (`figma-api.js` + `figma-library-sync.js` + CLI command). Self-contained, no schema change.
2. **Creative increment 2** — chat-gateway ingestion endpoint + `creative_sync_runs`/`creative_marketing_assets` upserts; decide the `AssetRecord` question here.
3. **PM** — `/cross-cutting-change` (migration + contract + Kotlin handlers + UI): client anchor on external object links (Option A), or client-scoped integration accounts (Option B) if each client brings their own Figma team.
4. **Ops gate** — provision the Figma token behind `secret_ref` before claiming anything live.

*Workflow fit: PM side = `/cross-cutting-change` + `create-api` (contract-first); any migration touch = `db-change` skill first.*
