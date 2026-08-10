# App Group Capability Comparison Index — First Five vs Second Five

Date: 2026-07-20

Companion artifacts:

- [Chat, CRM, Projects, Finance, Creative Page Index](CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026-07-16.md) — the Group A route inventory this index builds on
- [Customer Success, Product, Legal, Tech, Game Page Index](SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026-07-16.md) — the Group B route inventory
- [All Route Index](ALL_ROUTE_INDEX.md) · [Route Master Index](ROUTE_MASTER_INDEX.md)
- [All Apps Tools Data Model Index](ALL_APPS_TOOLS_DATA_MODEL_INDEX_2026-07-16.md)

## Purpose and proof boundary

The two page indexes above split the product apps 5/5 but only crosswalk **routes against Sandbox lineage**. This index answers a different question across the same split: **what does each group actually have** — routes, features, UI architecture, backing service, owned tables, test depth — and where the two groups diverge structurally.

**Proof boundary.** Every row was derived this pass from `launch/module-catalog.yml`, the per-app route contracts, Flyway migration directories, and app source. It proves *source-tree state*, not runtime readiness: no live backend, browser, or deployed-environment verification was run. Where a profile contradicts an existing doc, the contradiction is recorded in [Drift found](#drift-found-this-pass) rather than silently resolved.

## Grouping

The 5/5 split is the repo's own, inherited from the two dated page indexes — not invented here.

| Group | Apps | Shorthand |
| --- | --- | --- |
| **A — first five** | Chat, CRM, Projects, Finance, Creative | the revenue/delivery core |
| **B — second five** | Customer Success, Product, Legal, Tech, Game | the extracted-domain tier |

**Excluded by design, not oversight:** `apps/app-shell-app` (the host shell, not a peer surface), `apps/desktop` (Electron wrapper), `apps/front-end` (compatibility shell), `apps/subapps/*`, and `apps/scripts`.

**One deviation worth naming.** An intuitive "mature vs newer" split would put Projects in the newer tier and App Shell in the mature one. This index does neither: it follows the repo's existing 5/5 page-index boundary, which places Projects with the delivery core and treats App Shell as the host rather than a peer. If you want the maturity-based membership instead, Projects moves to Group B and App Shell joins Group A.

## Executive comparison

| Dimension | Group A (Chat/CRM/Projects/Finance/Creative) | Group B (Success/Product/Legal/Tech/Game) |
| --- | --- | --- |
| Canonical routes | **166** | **97** |
| Redirect routes | **97** | **28** |
| Total contracted rows | **263** | **125** |
| Redirect share | 37% | 22% |
| Catalog status | 1 promoted, 4 transitional | 4 transitional, 1 experimental |
| Domain-named `*-service` catalog module | **1 of 5** (crm-service) | **5 of 5** |
| Frontend test files | **459** | **76** |
| Kotlin tests in the app's own service module | **0 of 3** testable modules | 4 of 5 apps |
| Owned tables (approx.) | **~200+** | **~110** |
| App-root README | 2 of 5 (chat, crm) | 0 of 5 |
| Runtime flag system | 4 of 5 | 1 of 5 (route-state gating instead) |

**The headline:** Group A is *wider and better tested*; Group B is *structurally cleaner*. Group A carries the surface area and the test mass, but also the bridge debt — 97 redirects, sandbox mirrors, and preview routes standing in for native surfaces. Group B was extracted later, so each app has a properly named service module, a scoped table set, and a route contract that mostly matches what is built — but only ~1/6th the test coverage and no app-root documentation anywhere.

## Group A — first five

### Routes and status

| App | Canonical | Redirects | Total | Catalog status | Owner | In default build |
| --- | ---: | ---: | ---: | --- | --- | --- |
| Chat | 1 | 0 | 1 | transitional | messaging-team | no (`profile:chat`) |
| CRM | 46 | 10 | 56 | **promoted** | crm-team | **yes** |
| Projects | 44 | 14 | 58 | transitional | operations-team | no (`profile:projects`) |
| Finance | 21 | 26 | 47 | transitional | finance-team | no (`profile:finance`) |
| Creative | 54 | 47 | 101 | transitional | product-growth | no (`profile:creative`) |

CRM is the **only promoted app in the entire repo** — the sole surface included in the optimized default build/start. Everything else in both groups requires an explicit profile.

Chat's single route is not a small app: the whole inbox is internal state behind one canonical `/chat/` entrypoint, so route count understates it by roughly two orders of magnitude relative to its ~90-file component tree.

### Backend and data

| App | Backing module | Catalog entry? | Base path | Migrations live in | Owned tables |
| --- | --- | --- | --- | --- | ---: |
| Chat | `chat-gateway-service` | yes | `/backend/chat*` | `chat-gateway/.../migration/chat` | ~23 `chat_*` + `inbox_os` schema |
| CRM | `crm-service` (library) | yes | `/backend/crm` | `chat-gateway/.../migration/crm` | 60+ `crm_*` |
| Projects | `chat.gateway.projects` | **no** — compiled via sourceSets | `/backend/projects` | `chat-gateway/.../migration/project-management` | `project_management` schema, 22 migrations |
| Finance | `chat.gateway.finance` in `app-shell-service` | indirect | `/backend/finance` | `chat-gateway/.../migration/finance` | ~19 live + ~40 schema-pack-only |
| Creative | `chat.gateway.creative` | **no catalog row at all** | `/backend/creative` | `chat-gateway/.../migration/creative` | ~45 `creative_*` |

Only CRM has a first-class, domain-named service module. Chat's "yes" in the table above is the *runtime* (`chat-gateway-service`), not a chat-domain module — the distinction the executive count draws. Projects is compiled into chat-gateway through a Gradle `sourceSets` path, Finance lives inside `app-shell-service` despite `services/finance/` existing (that directory is the *workflow runtime*, a genuine naming trap), and **Creative's Kotlin backend has no `launch/module-catalog.yml` entry whatsoever** despite ~44 Kotlin files and 20 migrations.

### Maturity

| App | Frontend tests | App README | Flags / rollout | Real-data posture |
| --- | ---: | --- | --- | --- |
| Chat | 104 | yes + 2 runbooks | 4 env flags | live backend default; seed via `?lab=true&seed=true` |
| CRM | 102 | yes + readiness + runbook | 4 kill switches | GA path real; 20 `mock-*.ts` back un-GA'd surfaces |
| Projects | 120 | yes + rollback runbook | internal-route allowlist | fails closed unless `source="postgres-projects"` |
| Finance | 26 | **none** | offline-fallback flag + preview cookie | GA routes real; preview routes seed-backed |
| Creative | 107 | **none** | lab/release-profile system | only 15 of 86 nav entries are `dataPolicy: backend` |

### Gap ledger

**BRIDGE (something is standing in)**

- **CRM** — 30+ built routes hidden behind `NEXT_PUBLIC_CRM_ENABLE_EXTENDED_SURFACES`; legal sub-paths redirect out to the standalone Legal app; 20 mock data files back dashboard/notifications/settings/documents.
- **Creative** — 71 of 86 nav entries run non-`ready`; six studio routes and all duplicate analytics pages are sandbox compat-redirects, not native. 105 imports take the form `@wa-aas/ui-kit/apps/creative-app/...` — the app importing its own code back through the generated mirror alias.
- **Finance** — the entire accounting suite, cards, personal taxes, statements, planning, merchants and invoices are `preview`/`hidden` on schema-pack-only tables with `buildLab*()` seed fallbacks; 10 compat redirects point at `/sandbox/...`.
- **Projects** — collaboration endpoints (SLA clocks, approvals, whiteboard actions, integration OAuth) largely return `"status": "ready"` stub metadata; automation/github/task-log routes are contracted `internal`.
- **Chat** — Assistant/LLM replies default to dry-run with deterministic fallback; voice assistant gated off by default.

**MISSING (planned, not built)**

- **CRM** — 47 routes implemented in the router but absent from the canonical contract.
- **Chat** — Meta (Instagram/Facebook) channels, workspace deactivation, abuse controls, prod Whop products.
- **Finance** — scheduled ingestion (snapshot is on-demand only); no deployment target has ever set the ops flags.
- **Creative** — no `creative-service` catalog entry; `legacyRedirects` hard-coded empty.
- **Projects** — `test:e2e:projects` referenced by README and by the E2E dispatcher but wired into no `package.json`; `/projects/team/matrix` RBAC writes not persisted.

**BROKEN**

- **Projects** — `check-projects-launch-readiness.mjs:14` hardcodes `apps/project-management/src/app`, a path that does not exist (real path is `apps/project-management-app/src/app`). First flagged 2026-06-25, still present.
- **Finance** — the backend route-inventory contract-drift test fails during KSP build-output cleanup before assertions run; ~32 `any`/`as any` in a money-handling app; two dead legacy component dirs with zero importers.
- **Chat** — live runtime smoke (sign-in, inbox load, Ably token issuance) blocked, never verified against a live stack; `bun run build --dry-run` fails on `game` and `sandbox` workspace filters.

## Group B — second five

### Routes and status

| App | Canonical | Redirects | Total | Catalog status | Owner | In default build |
| --- | ---: | ---: | ---: | --- | --- | --- |
| Customer Success | 8 | 2 | 10 | transitional | customer-success-team | no (`profile:success`) |
| Product | 42 | 19 | 61 | transitional | product-team | no (`profile:product`) |
| Legal | 7 | 6 | 13 | transitional | legal-team | no (`profile:legal`) |
| Tech | 39 | 1 | 40 | transitional | platform-engineering | no — not promoted (see note) |
| Game | 1 | 0 | 1 | experimental | platform-engineering | see drift note |

**Tech's build note is ambiguous on file.** Two different lanes are easy to conflate: `HARD_EXCLUDED_WORKSPACE_DIRS` (which contains only `roadmap`, and governs library/tooling packages rather than apps) and the *optimized default build/start* set (which is gated on `status: promoted`). Tech is `transitional`, so it is not in the default build — but unlike every other transitional app in either group, its `launch/module-catalog.yml` note omits the standard "Excluded from optimized default build/start until promoted; use profile:X" clause. That omission is a catalog documentation gap, not evidence of inclusion.

### Backend and data

| App | Backing module | Catalog entry? | Base path | Migrations live in | Owned tables |
| --- | --- | --- | --- | --- | ---: |
| Customer Success | `customer-success-service` | yes | `/backend/customer-success` | **app-shell** `/migration/customer-success` | 16 `success_*` |
| Product | `product-service` | yes | `/backend/product`, `/backend/orders`, `/backend/checkout` | **app-shell** `/migration/product` | 43 `product_*` |
| Legal | `legal-service` | yes | `/backend/legal` | `chat-gateway/.../migration/legal` | ~19 `legal_*` |
| Tech | `tech-service` | yes | `/backend/tech`, `/backend/tech/servers` | **app-shell** `/migration/tech` | 17 `tech_*` |
| Game | `game-service` (mvp) | yes | `/backend/game` | `chat-gateway/.../migration/game` | 15 `game_*` |

All five are Kotlin/Micronaut **library** modules compiled into the single `chat-gateway` runtime — none is independently deployable. Note the split migration ownership: Success, Product and Tech keep migrations under `services/App-Shell/app-shell/...`, while Legal and Game keep theirs under `chat-gateway`. Group A is uniformly chat-gateway-owned. This is a real inconsistency worth a decision.

### Maturity

| App | Frontend tests | Kotlin tests | App README | Flags / rollout | Real-data posture |
| --- | ---: | ---: | --- | --- | --- |
| Customer Success | 21 | yes | **yes** (self-flags its own stale dirs) | route-state only | real Postgres reads + 20 write routes |
| Product | 23 | — | none | route-state only | mostly `backend`; 3 routes `seeded`, 1 `bridge` |
| Legal | 15 | 4 | none | `legal.enabled` flag | all 7 routes `dataPolicy: backend`, `fallbackPolicy: disabled` |
| Tech | 16 | 9 | none | `tech.enabled` + route states | real; reports `degraded: true` on empty tables rather than faking |
| Game | **1** | 7 | none | none | no mocks at all — every call hits `/backend/game/*` |

Legal is the cleanest surface in either group: 7 canonical routes, all `ready`, all backend-backed, fallback explicitly disabled, no mock path in production. Its only bridge is deliberate — document management delegates to `/crm/documents*`.

### Gap ledger

**BRIDGE**

- **Tech** — the defining trait: most promoted pages are lazy-imported straight from `@sandbox/pages/tech/*`, with sandbox context providers mounted in `App.tsx` purely to stop them crashing. Agent Workflow "Run" returns HTTP 501 by design.
- **Customer Success** — renewal documents, save-plan execution and sponsor follow-up are permanent handoffs to CRM/Projects/Chat/Finance, not gaps this app should close. RLS is policy-only and dormant; app-layer `organization_id` scoping is the real enforcement.
- **Product** — `offerCreate`, `offerManage`, `tracking` are `ready` but running on seeded demo data; `glPostings` is explicitly `dataPolicy: bridge` pending finance sync; 9 tools routes redirect into `/sandbox/product/tools/*`.
- **Legal** — 6 document routes compat-redirect to `/crm/documents*` (intentional, scoped to the document surface only).
- **Game** — session persistence is an in-memory LRU store behind the `GameSessionStore` interface; durable Redis/DB deferred.

**MISSING**

- **Game** — the inversion of the whole set: the backend ships a complete, tested economy (auction, loadout, inventory, guilds — 9 tables, escrow/bid/settle) and the frontend has **zero references** to any of it. One `/game` preview page against a backend built for a full product.
- **Product** — 7 ERP routes (procurement, inventory ledger, costing, planning, lots, manufacturing, returns) are `internal`: tables exist, no shipped UI. 7 more are `preview`, 8 are `hidden`/direct-link-only.
- **Customer Success** — no POST for onboarding milestones or renewals (PATCH only); no cross-app ingestion to populate `success_*`; no `customer-success:write` permission gate on 20 mutation routes.
- **Tech** — remote server-control verbs (`RESTART_BACKEND`, `RESTART_FRONTEND`, `TRIGGER_DEPLOY`) all return `RESULT_REJECTED` with "ships in Phase 2".
- **Legal** — none found.

**BROKEN**

- **Customer Success** — full `bun test` fails on a mirrored `@wa-aas/static-server/lib/api` import-resolution error (not this app's bug, but blocks a clean run); production build unconfirmed. Its shared route contract still models the surface as GET-only despite 20 live write routes.
- **Tech** — live browser smoke for the three promoted routes was still an open checkbox as of 2026-06-18, blocked on port contention rather than code.
- **Legal, Product, Game** — none surfaced.

## The structural divergence

Five patterns separate the groups, and each is actionable:

1. **Service-module discipline inverted.** Every Group B app has a named `*-service` catalog entry. In Group A, only CRM does — Creative has *none*, Projects hides in a Gradle sourceSet, Finance hides inside app-shell. The later-extracted apps got the better architecture.

2. **Redirect debt concentrates in Group A.** 97 redirects vs 28, and 37% vs 22% of contracted rows. Creative alone (47) carries more redirect debt than all of Group B combined.

3. **Migration ownership is split three ways** with no stated rule: Group A is uniformly chat-gateway-owned; Group B splits between app-shell (Success, Product, Tech) and chat-gateway (Legal, Game).

4. **Backend tests sit at the runtime layer in A, at the module layer in B.** Group A has 6× the frontend test mass, but its domain service modules have **zero** Kotlin tests of their own — `crm-service`, `creative-service` and `project-mangement-service` are all at 0 files under `src/test/kotlin`. The Kotlin coverage exists (163 files in `chat-gateway`, 146 in `app-shell`), it just lives in the runtimes those modules compile into, not with the domain code. Group B inverts this: Legal (4), Tech (9), Game (7) and Customer Success each ship tests inside their own module. A Group B domain can be verified in isolation; a Group A domain cannot.

5. **Documentation runs opposite to test mass.** Three Group A apps have an app-root README; in Group B only Customer Success does — and it is the one that self-flags its own stale directories.

## Drift found this pass

Recorded, not fixed. Each contradicts a source-of-truth or generated file.

| Where | Claim on file | What the filesystem shows |
| --- | --- | --- |
| `launch/module-catalog.yml` (game) | `apps/game-app` is build-excluded via `HARD_EXCLUDED_WORKSPACE_DIRS`; subapp pass deferred | that set contains only `roadmap`; manifest, style dir, `createSubAppNextConfig`, and deploy wiring all present |
| `services/App-Shell/app-shell-guards/route-generation-baseline.json` | game-app missing subapp entrypoint / `createSubAppNextConfig` | `apps/game-app/src/app/next.config.ts` already calls it |
| `libraries/platform/app-shell/src/manifest/subapps.json` (tech) | `maturity: experimental`, `backendOwner: none` | live, tested Kotlin backend with 9 test files |
| `launch/module-catalog.yml` (legal) | migration set V112, V190, V195–198, V203, V205 | `V243__add_legal_search_fts_indexes.sql` also on disk, undocumented |
| `launch/module-catalog.yml` (creative) | — | no `creative-service` entry exists at all |
| Customer Success shared contract | `CustomerSuccessApiRouteMethod = "GET"`, read-only | 20 live write routes |
| Projects route index (2026-07-16) | 40 canonical / 54 total | 44 canonical / 58 total today — 4 added since |
| `check-projects-launch-readiness.mjs:14` | `apps/project-management/src/app` | path does not exist; real path is `apps/project-management-app/src/app` |
| `apps/chat-app/README.md` | links `../migration-status.md` | no such file |
| `launch/module-catalog.yml` (tech) | note omits the "Excluded from optimized default build/start until promoted" clause every other transitional app carries | Tech is `transitional`, so it is not in the default build — the clause is simply missing |
| Creative `route-ownership.ts` | index doc says 47 compat redirects | direct count of the array is ~45 |

## Regenerating

There is no generator for this index — it was assembled from a per-app fan-out. To refresh it, re-derive each app's row from:

- `launch/module-catalog.yml` — status, owner, service module, build profile
- each app's `src/app/route-contract.ts` (CRM: `apps/app-shell-app/contracts/crm/src/routes.ts`; Finance/Product/Projects re-export from `apps/app-shell-app/contracts/*`)
- `services/chat/chat-gateway/src/main/resources/db/migration/**` and `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/**`

Then run `bun run index:reports:refresh` and `bun run index:check:write`.
