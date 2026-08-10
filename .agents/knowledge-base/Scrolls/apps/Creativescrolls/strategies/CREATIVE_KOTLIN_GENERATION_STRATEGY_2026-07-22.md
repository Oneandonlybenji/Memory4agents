# Creative Kotlin Generation Strategy — 2026-07-22

Operating plan for generating the missing creative backend Kotlin identified in
`../reports/CREATIVE_KOTLIN_GENERATION_GAP_REPORT_2026-07-22.md`. Execution tracking lives in
`../checklists/CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md`.

## Ground rules (apply to every phase)

1. **Placement**: new Kotlin goes in `services/creative/creative-service/creative/` (or `creative/<feature>/` for a subtree like `live/`), package `chat.gateway.creative.*`. It compiles via the chat-gateway sourceSet include (`services/chat/chat-gateway/build.gradle.kts:226`) — no new Gradle module.
2. **Tests**: co-locate under `services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/` — the test sourceSet is NOT extended to creative-service. Keep this pattern until a real service extraction changes it.
3. **Naming**: follow the existing `Creative<Feature>{Controller,Service,Repository,Models}.kt` convention; read-side helpers mirror `CreativeFrontendRepository`.
4. **Tenant scoping**: decide `includeOrgFallback` explicitly per read path and record the decision in `services/creative/creative-service/creative/README.md` (org-fallback widening is a recorded decision, not a default).
5. **Data model**: any new table → Flyway migration via the `db-change` skill flow (creative precedent: V294 affiliates, formerly V280). Never edit applied migrations.
6. **Contracts**: prefer extending `apps/app-shell-app/contracts/*` / `apps/creative-app` contract shapes over hand-written duplicates; the assets contract (`apps/app-shell-app/contracts/assets`) exists but has zero app-shell consumers — creative-app is its real consumer.
7. **Index hygiene**: after adding/removing `.kt` files, regenerate `python3 scripts/gen-kotlin-index.py`; after hydration flips, `bun run index:hydration` (slow on WSL bind mount — run deliberately).

## Phase 0 — Stabilize (blocking gate)

One quiescent chat-gateway compile to clear the 2026-07-21 compile debt (creative V294 [formerly V280] + marketing-content Kotlin unverified; Gradle OOM + bind-mount races). Nothing new should be generated on top of an unverified base. Command: `bun run backend:rebuild-restart` (~16 min cold) on a stable machine, no concurrent agents.

## Phase 1 — Truth-check, then cheap flips (no new Kotlin)

Re-run the hydration index and reconcile drift: shard notes say `TemplatesPage`/`ObjectsPage`/`MediaPage`/`DashboardPage` already hydrate via `useCreativeData`, while the index rows still say interactive/static. Every row that flips on re-index is work saved. Then wire frontend-only gaps where Kotlin already exists (reporting snapshots, copy lab).

## Phase 2 — Extend existing modules (small, low-risk Kotlin)

Marketing-content families: creators / influencers / seeding / settings, extending `CreativeMarketingContent{Models,Repository,Controller}` exactly the way the affiliates slice did (V294). One family per PR-sized change; each ships models + repo methods + endpoints + a chat-gateway test + frontend hook flip.

## Phase 3 — New modules (the real generation work, in value order)

1. `CreativeBuilderPipeline*` — canvas/node-graph persistence (`/backend/creative/builder/pipelines`). Unblocks the native workflows page AND the sandbox CreativeBuilderPage blocker.
2. `CreativeActivityLog*` — comment + post activity feeds (two endpoints, one module).
3. `CreativeLanderInventory*` — lander list + performance analytics (manager surface, distinct from the builder).
4. `CreativePostScheduler*` — multi-platform post scheduling + engagement metrics.
5. `CreativeAutomationRules*` — creative-domain rule engine; explicitly NOT the CRM automations shape (recorded in shard 17).
6. `CreativeMemoryHub*` — replace browser-storage persistence on MemoryHubPage.

Each module = migration → models → repository → service → controller → test → frontend wiring, verified per the `verify` skill (smallest checks first; full backend compile batched across modules, not per file).

## Phase 4 — Ownership calls before any code (benjamin)

- Brand-health / CMS surface: creative-app vs elsewhere (open campaign question).
- Video-editor timeline persistence: extend `CreativeVideoEditor*` vs new module vs stays sandbox.
- Word-of-mouth analytics: needs a data source decision, not Kotlin first.
- Graphics/Motion labs: ride `CreativeAiGenerationService` or remain client-side labs.

## What we deliberately do NOT do

- No Kotlin for surfaces whose `route-ownership.ts` canonical owner is sandbox (voice studio, world-builder).
- No second frontend wiring for sandbox duplicates that have a native creative-app page (campaigns, swipe file, writers room, templates, assets, media — port/retire per the backend-hydration shards instead).
- No hand-edited `KOTLIN_SOURCE_INDEX.md` — regenerate only.
