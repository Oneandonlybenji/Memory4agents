# RBAC app and tool index

Last verified: 2026-07-17 EDT  
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/59a2b3d09e2b06a3c384de4b3156267844d4b0e923da6f9da4313fa86dd07fa8`

## Purpose

This index maps every current App Shell registry app and every entry in both tool catalogs to the access rule that actually applies. It deliberately separates:

1. catalog visibility;
2. shell/direct-route authorization;
3. backend action authorization;
4. tenant and resource isolation; and
5. public, local-only, or development-only surfaces where RBAC is not the control.

An app card being hidden is not backend authorization. An authenticated page is not RBAC. A route permission is not proof that every backend action checks the same permission.

## Canonical sources

| Concern | Source |
| --- | --- |
| App registry and required route permissions | `services/App-Shell/platform/app-registry/apps.yml` |
| Permission names and descriptions | `services/App-Shell/platform/app-registry/permissions.yml` |
| Required permissions and expected role bundles | `services/App-Shell/platform/app-registry/authorization-policy.json` |
| Runtime role defaults | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt` |
| Registry permission evaluator | `libraries/platform/app-shell-sdk/src/index.ts` (`canAccessRegistryApp`) |
| Session-to-registry identity and entitlement additions | `apps/app-shell-app/src/lib/workspaceRegistry.ts` |
| Direct app-route enforcement | `apps/app-shell-app/src/app/proxy.ts` |
| Rendered Tools page catalog | `apps/app-shell-app/src/app/components/tools-catalog.ts` |
| Expanded tool workbench catalog | `apps/app-shell-app/src/app/components/tools/tool-catalog.ts` |
| Native shell tool page guards | `apps/app-shell-app/src/app/tools/**/page.tsx` |
| Backend endpoint classification | `apps/app-shell-app/platform-ops/scripts/quality/backend-endpoint-access-registry.json` and `check-backend-sitemap.mjs` |
| Database RLS final-state check | `apps/app-shell-app/platform-ops/scripts/quality/check-rls-policy-coverage.mjs` |

Related ownership and persistence indexes:

- `ALL_APPS_TOOLS_DATA_MODEL_INDEX_2026-07-16.md`
- `TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md`
- `tools-index-2026-07-05.md`

## Current inventory

- App registry: **12 entries** — Admin plus 11 app workspaces.
- Default baseline app permissions: **9** — Chat, CRM, Success, Finance, Projects, Creative, Product, Legal, and Game.
- Rendered Tools page: **102 placements / 97 distinct destinations** — 88 Sandbox placements and 14 workspace/shell placements.
- Expanded workbench: **125 placements / 120 distinct destinations** — 97 Sandbox placements and 28 workspace/shell placements.
- The rendered catalog has five Sandbox destinations that the workbench instead promotes to native Projects or Legal routes; those drifts are indexed below.
- Permission policy: **49 required permission entries**.
- Role policy: **14 declared bundles** (4 organization + 6 workspace + 4 agency), but the current role-bundle verifier checks only the 10 organization/workspace bundles.

## Enforcement legend

| Code | Route rule | Backend meaning |
| --- | --- | --- |
| `S` | Sandbox route. Registry declares `platform.admin` + `app.sandbox.access`. | `/backend/sandbox` requires platform admin + explicit Sandbox permission + MFA. Individual Sandbox tools do not each have a separate backend permission. |
| `PJ` | Projects route. Requires `app.projects.access` and the Projects plan/access entitlement. | Projects policy separates read, write, manage, and member-management authority. |
| `PD` | Product route. Requires `app.product.access`. | Product policy separates read, write, admin, inventory, procurement, planning, review, and order-management capabilities. |
| `CR` | Creative route. Requires `app.creative.access`; an active paid Creative plan may add that permission. | Creative has action-specific edit, publish, manage, render, AI, live-stream, and projects-directory checks. |
| `FI-S` | Finance route first, then compatibility redirect into Sandbox. | Requires Finance app access at the first hop and Sandbox access at the final destination; it is not a Finance-only tool. |
| `LG` | Legal route. Requires `app.legal.access`. | Current top-level Legal overview/action controller is session-gated and tenant-scoped but does not consistently require the Legal app/domain permission. |
| `SH` | Shell-local tool route. Requires a valid session and completed onboarding only. | No app-specific RBAC permission unless the page or called backend adds one. |

### Important evaluator behavior

`canAccessRegistryApp` returns `true` immediately when `identity.isPlatformAdmin` is true. Therefore `platform.admin` is an intentional universal registry override: it bypasses the remaining `requiredPermissions`, including `app.tech.access`, `app.sandbox.access`, and Chat's `chat:read`. This differs from the hardened Sandbox backend, which requires the explicit Sandbox permission as well as platform-admin authority and MFA.

Local development/labs routes can also take explicit development bypass paths in `proxy.ts`. Those are environment exceptions, not production RBAC grants.

## Default role-to-app matrix

| Scope / role | Default route access | Domain/action defaults | Notes |
| --- | --- | --- | --- |
| Organization `owner`, `admin` | All 9 baseline apps | `finance:view`; Chat read/send/comment | No Tech, Sandbox, or `platform.admin`. |
| Organization `manager` | No baseline `app.*.access` from the organization bundle | Chat manager capabilities | A workspace membership may separately add app access. |
| Organization `member` | No baseline `app.*.access` from the organization bundle | Chat read/send/comment | A workspace membership may separately add app access. |
| Workspace `owner`, `admin` | All 9 baseline apps | Chat read/send/comment | Workspace `owner` has a runtime default but is intentionally absent from the assignable workspace role catalog. |
| Workspace `manager` | All 9 baseline apps | Chat manager capabilities | No default Finance domain permission such as `finance:view`. |
| Workspace `member`, `editor` | All 9 baseline apps | Chat read/send/comment | App entry does not imply write authority in the backend. |
| Workspace `viewer` | All 9 baseline apps | Chat read only | App entry does not imply read authority where a backend requires a separate domain permission. |
| Agency `owner`, `admin`, `manager`, `member` | Agency console bundle only | Varies by agency role | Acting into a child maps the agency role to the corresponding organization role and adds `agency:child:access`. |
| Platform admin | Every registry app through the evaluator override | Privileged backend operations may additionally require MFA and/or an explicit permission | Never infer backend action access from the registry override alone. |

## App RBAC index

| App surface | Registry path / launch | Declared route permission | Frontend/direct route | Backend authorization posture | Index verdict |
| --- | --- | --- | --- | --- | --- |
| Admin | `/workspace/admin` | `platform.admin` | Registry check and admin access context | Operator/admin services use platform-admin and step-up checks for privileged operations | Enforced; action-specific proof remains separate. |
| Chat | `/workspace/chat` -> `/chat` | `app.chat.access` + `chat:read` | Registry gate on direct `/chat/**` routes | `ChatAccessPolicy` enforces read/send/resolve/comment/integration/sync/coaching/admin capabilities | Strong layered RBAC. |
| CRM | `/workspace/crm` -> `/crm` | `app.crm.access` | Registry gate on direct `/crm/**` routes | `AirtableCrmFrontendAccessService` accepts legacy `crm:view`/`crm:write`, generic org/workspace permissions, roles, or admin; it does not require `app.crm.access` | Partial alignment; shell and backend permission vocabularies differ. |
| Customer Success | `/workspace/success` -> `/success` | `app.success.access` | Registry gate on direct `/success/**` routes | Reads require session and tenant context; mutations use `customer-success:write` plus management/admin fallbacks | Partial; app-entry and backend-read permissions are not a single policy. |
| Finance | `/workspace/finance` -> `/finance` | `app.finance.access` | Registry gate on direct `/finance/**` routes | `FinanceAccessPolicy` separates view, ingest, approve, tax, card, merchant, and admin capabilities | Strong backend policy; many workspace roles get app entry but not default `finance:view`. |
| Projects | `/workspace/projects` -> `/projects` | `app.projects.access` | Registry gate plus plan/access entitlement | `ProjectsAccessPolicy` requires entitlement and separates read/write/manage/member authority | Strong layered RBAC. |
| Creative | `/workspace/creative` -> `/creative` | `app.creative.access` | Registry gate; active paid plan can add access | `CreativeAccessPolicy` adds fine-grained action checks; paid-plan access is an explicit alternate read grant | Strong but multi-source; plan-derived grants must stay synchronized. |
| Product | `/workspace/product` -> `/product` | `app.product.access` | Registry gate on direct `/product/**` routes | `ProductAccessPolicy` has granular read/write/admin and operational capabilities | Strong layered policy. |
| Legal | `/workspace/legal` -> `/legal` | `app.legal.access` | Registry gate on direct `/legal/**` routes | Top-level Legal overview and contract-action controller require a session and tenant-scoped repository but no consistent `app.legal.access`/`legal:*` action check | Gap: direct backend calls can bypass the shell's Legal permission. |
| Tech | `/workspace/tech` -> `/tech` | `platform.admin` + `app.tech.access` | Direct route is admin-only through registry; platform-admin override skips the explicit app permission | Top-level `/backend/tech` controller requires a session only and returns organization-scoped data; server actions add their own resource/action controls | Gap: Tech backend reads do not repeat the privileged app gate. |
| Sandbox | `/workspace/sandbox` -> `/sandbox` | `platform.admin` + `app.sandbox.access` | Registry route gate, with platform-admin universal override | `/backend/sandbox` requires platform admin + explicit `app.sandbox.access` + MFA | Backend hardened; frontend/backend semantics differ for a platform admin missing the explicit app permission. |
| Game | `/workspace/game` -> `/game` | `app.game.access` | Registry gate on direct `/game/**` routes | Controllers require a session; economy and session services use tenant/resource/game-role checks, but the backend does not consistently require `app.game.access` | Partial; strong resource checks do not replace app-level API authorization. |

## Non-registry app clients

| Client/app | RBAC posture | Boundary |
| --- | --- | --- |
| App Shell general pages (`/launchpad`, `/workspace`, `/tools`) | Session and onboarding gates; per-app registry filtering only where the page consumes the registry | Shell authentication is not an app permission. |
| Compatibility front end (`apps/front-end/src/app`) | Public routes are intentionally outside tenant RBAC; protected operations delegate to backend auth | Do not expose tenant data through public rendering. |
| WA-AAS public site (`sites/wa-aas/src`) | Public/static surface; no tenant role model | Backend preview/publish operations require their own authorization. |
| Mobile companion | Delegates session and app availability to App Shell registry APIs | SecureStore token possession is authentication, not a new mobile RBAC source. |
| Desktop Media Organizer (`apps/desktop`) | Local Windows user/process boundary; no organization/workspace RBAC model | The App Shell launcher is auth-only; local SQLite and filesystem access remain desktop-process-owned. |

## Native shell tool routes

| Route | Page gate | Additional backend/action rule |
| --- | --- | --- |
| `/tools` | Session + onboarding | Catalog is not permission-filtered; access is decided after navigation. |
| `/tools/data-operations/airtable` | Session + onboarding + `platform.admin` | Creative/Airtable backend operations add their own authorization. |
| `/tools/design-system` | Session + onboarding | No app-specific permission. |
| `/tools/driver-license-renewal` | Session + onboarding | Local React state; no app-specific permission. |
| `/tools/front-end`, `/tools/front-end/imports`, `/tools/front-end/previews/:id`, `/tools/front-end/templates` | Session + onboarding | Preview/import/publish APIs must enforce their own action permissions; the page has no app-specific permission. |
| `/tools/media-organizer` | Session + onboarding | Launcher only; desktop process owns local filesystem/SQLite access. |
| `/tools/routes` | Session + onboarding | Read-only route metadata; no app-specific permission. |
| `/tools/workflow-builder` | Session + onboarding | Reads CRM automations through `/backend/crm`; backend CRM policy is the real data/action gate. |

## Complete tool placement lookup

The table below covers every placement in the 125-entry expanded workbench. `Tools + workbench` means the same category/label/destination is also present in the rendered 102-entry Tools page. The five rendered-only route variants follow the table.

| Category | Tool | Destination | Catalog surface | Policy |
| --- | --- | --- | --- | --- |
| Home | Home | `/sandbox` | Tools + workbench | `S` |
| Home | Inbox | `/sandbox/inbox` | Tools + workbench | `S` |
| Home | Tasks | `/projects/tasks` | Tools + workbench | `PJ` |
| Home | Schedule | `/projects/schedule` | Tools + workbench | `PJ` |
| Dashboards | Dashboard | `/sandbox/dashboard` | Tools + workbench | `S` |
| Dashboards | Biz | `/sandbox/dashboard/biz` | Tools + workbench | `S` |
| Dashboards | Sales | `/sandbox/dashboard/sales` | Tools + workbench | `S` |
| Dashboards | Marketing | `/sandbox/dashboard/marketing` | Tools + workbench | `S` |
| Dashboards | Finance | `/sandbox/dashboard/finance` | Tools + workbench | `S` |
| Dashboards | Team | `/sandbox/dashboard/team` | Tools + workbench | `S` |
| Dashboards | Product | `/product` | Tools + workbench | `PD` |
| Dashboards | Client | `/sandbox/dashboard/client` | Tools + workbench | `S` |
| Sales | Sales | `/sandbox/sales` | Tools + workbench | `S` |
| Sales | Deals | `/sandbox/deals` | Tools + workbench | `S` |
| Sales | Contacts | `/sandbox/contacts` | Tools + workbench | `S` |
| Sales | Companies | `/sandbox/companies` | Tools + workbench | `S` |
| Sales | Pipeline | `/sandbox/sales/pipeline` | Tools + workbench | `S` |
| Sales | Management | `/sandbox/sales/management` | Tools + workbench | `S` |
| Sales | Accountability | `/sandbox/sales/accountability` | Tools + workbench | `S` |
| Sales | Research | `/sandbox/research/overview` | Tools + workbench | `S` |
| Sales | Lead Scoring | `/sandbox/tools/lead-scoring` | Workbench only | `S` |
| Marketing | Ads | `/sandbox/ads-manager` | Tools + workbench | `S` |
| Marketing | Social | `/sandbox/social-manager` | Tools + workbench | `S` |
| Marketing | Email | `/sandbox/email-manager` | Tools + workbench | `S` |
| Marketing | Landers | `/sandbox/lander-manager` | Tools + workbench | `S` |
| Marketing | Lists | `/sandbox/list-manager` | Tools + workbench | `S` |
| Marketing | Copywriting | `/sandbox/copywriting` | Tools + workbench | `S` |
| Marketing | CMS | `/sandbox/cms` | Tools + workbench | `S` |
| Marketing | Analytics | `/sandbox/analytics/overview` | Tools + workbench | `S` |
| Marketing | Direct Mail | `/creative/direct-mail` | Workbench only | `CR` |
| Marketing | Social Accounts | `/creative/social-account-ops` | Workbench only | `CR` |
| Operations | Product | `/product/overview` | Tools + workbench | `PD` |
| Operations | CRM | `/sandbox/crm` | Tools + workbench | `S` |
| Operations | Projects | `/projects/manager` | Workbench only | `PJ` |
| Operations | Meetings | `/sandbox/meetings` | Tools + workbench | `S` |
| Operations | Team | `/sandbox/team-management` | Tools + workbench | `S` |
| Operations | Agents | `/sandbox/agents` | Tools + workbench | `S` |
| Operations | Automations | `/sandbox/tools/workflow-builder` | Tools + workbench | `S` |
| Operations | Team Chat | `/sandbox/chat` | Tools + workbench | `S` |
| Operations | Event Management | `/sandbox/tools/event-management` | Workbench only | `S` |
| Operations | Airtable CRM Sync | `/sandbox/tools/airtable-crm-sync` | Workbench only | `S` |
| Finance | Finance | `/sandbox/finance` | Tools + workbench | `S` |
| Finance | Income | `/sandbox/income` | Tools + workbench | `S` |
| Finance | Expenses | `/sandbox/expenses` | Tools + workbench | `S` |
| Finance | Invoices | `/sandbox/invoices` | Tools + workbench | `S` |
| Finance | Cards | `/sandbox/card-management` | Tools + workbench | `S` |
| Finance | Bank Accounts | `/sandbox/bank-accounts` | Tools + workbench | `S` |
| Finance | Pricing | `/sandbox/pricing` | Tools + workbench | `S` |
| Finance | Offers | `/sandbox/offers` | Tools + workbench | `S` |
| Finance | Markets Desk | `/sandbox/tools/currency-commodities-desk` | Workbench only | `S` |
| Finance | Crypto Analyzer | `/finance/tools/crypto-analyzer` | Workbench only | `FI-S` |
| Finance | Housing Analyzer | `/finance/tools/housing-analyzer` | Workbench only | `FI-S` |
| Finance | FX & Commodities | `/finance/tools/currency-commodities` | Workbench only | `FI-S` |
| People | Team | `/sandbox/team-management` | Tools + workbench | `S` |
| People | Recruiting | `/sandbox/recruiting` | Tools + workbench | `S` |
| People | Labor | `/sandbox/labor` | Tools + workbench | `S` |
| People | Onboarding | `/sandbox/onboarding` | Tools + workbench | `S` |
| People | Benefits | `/sandbox/benefits` | Tools + workbench | `S` |
| People | Roles | `/sandbox/operations/hr/roles` | Tools + workbench | `S` |
| People | Meetings | `/sandbox/meetings` | Tools + workbench | `S` |
| People | Agents | `/sandbox/agents` | Tools + workbench | `S` |
| People | Hiring Signals | `/sandbox/tools/hiring-signal-monitor` | Workbench only | `S` |
| Creative Tools | Creative Hub | `/creative` | Tools + workbench | `CR` |
| Creative Tools | Design | `/sandbox/design-system` | Tools + workbench | `S` |
| Creative Tools | AI Studio | `/sandbox/tools/ai-studio` | Tools + workbench | `S` |
| Creative Tools | Characters | `/sandbox/tools/metahuman-studio` | Tools + workbench | `S` |
| Creative Tools | Video | `/sandbox/tools/video-editor` | Tools + workbench | `S` |
| Creative Tools | Media Organizer | `/tools/media-organizer` | Workbench only | `SH` |
| Creative Tools | Camera | `/sandbox/tools/camera` | Tools + workbench | `S` |
| Creative Tools | Voice | `/sandbox/tools/voice-assistant` | Tools + workbench | `S` |
| Creative Tools | Library | `/sandbox/library` | Tools + workbench | `S` |
| Creative Tools | World Builder | `/sandbox/tools/world-builder` | Tools + workbench | `S` |
| Creative Tools | Character Studio | `/sandbox/tools/characters` | Workbench only | `S` |
| Creative Tools | Hook Test | `/creative/studios/hook-test` | Workbench only | `CR` |
| Creative Tools | Creative Builder | `/creative/studios/creative-builder` | Workbench only | `CR` |
| Development | IDE | `/sandbox/tech/ide` | Tools + workbench | `S` |
| Development | Dev Studio | `/sandbox/tools/dev` | Tools + workbench | `S` |
| Development | Workflows | `/sandbox/tools/workflow-builder` | Tools + workbench | `S` |
| Development | Agent Builder | `/sandbox/tools/agent-builder` | Tools + workbench | `S` |
| Development | Integrations | `/sandbox/integrations` | Tools + workbench | `S` |
| Development | Database | `/sandbox/tech/database-management` | Tools + workbench | `S` |
| Development | Tokens | `/sandbox/tech/token-management` | Tools + workbench | `S` |
| Development | CI/CD | `/sandbox/tech/cicd` | Tools + workbench | `S` |
| Development | Micro App Kit | `/sandbox/tools/micro-app-template` | Workbench only | `S` |
| Development | Server Access | `/sandbox/tools/ubuntu-server-access` | Workbench only | `S` |
| Development | Front-End Builder | `/tools/front-end` | Workbench only | `SH` |
| Development | Airtable Intake | `/sandbox/tools/airtable-intake` | Workbench only | `S` |
| Data & Analytics | Metrics | `/sandbox/metrics` | Tools + workbench | `S` |
| Data & Analytics | Analytics | `/sandbox/analytics/overview` | Tools + workbench | `S` |
| Data & Analytics | Data Room | `/sandbox/data-room` | Tools + workbench | `S` |
| Data & Analytics | Stats | `/sandbox/giant-stat-base` | Tools + workbench | `S` |
| Data & Analytics | Tags | `/sandbox/sales/tag-matrix` | Tools + workbench | `S` |
| Data & Analytics | Info | `/sandbox/info/overview` | Tools + workbench | `S` |
| Data & Analytics | Overview | `/sandbox/stats/overview` | Tools + workbench | `S` |
| Data & Analytics | Locations | `/sandbox/stats/locations` | Tools + workbench | `S` |
| Legal & Compliance | Contracts | `/legal/contracts` | Workbench only | `LG` |
| Legal & Compliance | Compliance | `/legal/compliance` | Workbench only | `LG` |
| Legal & Compliance | IP | `/legal/intellectual-property` | Workbench only | `LG` |
| Legal & Compliance | Litigation | `/legal/litigation` | Workbench only | `LG` |
| Legal & Compliance | Privacy | `/sandbox/privacy` | Tools + workbench | `S` |
| Legal & Compliance | Terms | `/sandbox/terms` | Tools + workbench | `S` |
| Legal & Compliance | Security | `/sandbox/security` | Tools + workbench | `S` |
| Legal & Compliance | Cookies | `/sandbox/cookies` | Tools + workbench | `S` |
| Legal & Compliance | PA License | `/tools/driver-license-renewal` | Tools + workbench | `SH` |
| Product Supply | Warehouse | `/product/warehouses/sample` | Tools + workbench | `PD` |
| Product Supply | Shipments | `/product/shipments/sample` | Tools + workbench | `PD` |
| Product Supply | Factory | `/product/factories/sample` | Tools + workbench | `PD` |
| Product Supply | Retail | `/product/retail-locations/sample` | Tools + workbench | `PD` |
| Product Supply | SKU | `/product/sku/sample` | Tools + workbench | `PD` |
| Product Supply | Catalog | `/product/catalog/sample` | Tools + workbench | `PD` |
| Product Supply | Management | `/product/management` | Tools + workbench | `PD` |
| Product Supply | Lending | `/product/lending` | Tools + workbench | `PD` |
| Utilities | Screen Record | `/sandbox/tools/screen-recording` | Tools + workbench | `S` |
| Utilities | Shortcuts | `/sandbox/tools/short-key` | Tools + workbench | `S` |
| Utilities | Macros | `/sandbox/tools/macro-recorder` | Tools + workbench | `S` |
| Utilities | View Options | `/sandbox/view-settings` | Tools + workbench | `S` |
| Utilities | Task Log | `/sandbox/task-log` | Tools + workbench | `S` |
| Utilities | Time Log | `/sandbox/time-log` | Tools + workbench | `S` |
| Utilities | Activity | `/sandbox/activity-log` | Tools + workbench | `S` |
| Utilities | Tech Debt | `/sandbox/tech/debt` | Tools + workbench | `S` |
| Utilities | Utilities Status | `/sandbox/tools/utilities-status` | Workbench only | `S` |
| Utilities | Trigger Links | `/sandbox/tools/trigger-links` | Workbench only | `S` |
| Utilities | WCAG Audit | `/sandbox/tools/tokeneyesyou-com` | Workbench only | `S` |
| Utilities | Responsive QA Lab | `/sandbox/tools/responsive-qa-lab` | Workbench only | `S` |
| Utilities | Prototype Library | `/sandbox/tools/prototype-library` | Workbench only | `S` |

### Rendered-only route variants

These five placements are live in `ToolsPage.tsx` through `tools-catalog.ts`, but the expanded workbench promotes the same labels to native app routes.

| Category | Tool | Rendered Tools destination | Rendered policy | Workbench destination / policy |
| --- | --- | --- | --- | --- |
| Operations | Projects | `/sandbox/projects/manager` | `S` | `/projects/manager` / `PJ` |
| Legal & Compliance | Contracts | `/sandbox/contracts` | `S` | `/legal/contracts` / `LG` |
| Legal & Compliance | Compliance | `/sandbox/compliance` | `S` | `/legal/compliance` / `LG` |
| Legal & Compliance | IP | `/sandbox/intellectual-property` | `S` | `/legal/intellectual-property` / `LG` |
| Legal & Compliance | Litigation | `/sandbox/litigation` | `S` | `/legal/litigation` / `LG` |

## Permission-vocabulary alignment

| Domain | Catalog vocabulary | Runtime vocabulary / behavior | Status |
| --- | --- | --- | --- |
| Chat | `app.chat.access`, complete `chat:*` capability set | Same capability names in `ChatAccessPolicy` | Aligned. |
| CRM | `app.crm.access`, `crm:read`, `crm:write` | Runtime read uses `crm:view` plus generic org/workspace permissions; write uses `crm:write` plus generic management permissions | Drift: `crm:read` vs `crm:view`; app permission is shell-only. |
| Finance | `app.finance.access`, `finance:read` | Runtime uses `finance:view`, ingest, approve, tax, card, merchant, and admin permissions | Drift: central catalog is not the runtime Finance dictionary. |
| Projects | `app.projects.access`, `projects:read`, `projects:write` | Runtime uses app access plus generic workspace/org permissions, roles, and entitlement | Partial alignment. |
| Customer Success | `app.success.access`, `success:*`, `customer-success:write` | Reads are session/tenant scoped; mutations use `customer-success:write` and management/admin fallbacks | Partial alignment. |
| Creative | `app.creative.access`, `creative:read/write/admin` | Runtime uses app access/paid plan plus many `app.creative.*` action permissions and generic content/workspace grants | Drift: granular runtime permissions are not exhaustively cataloged. |
| Product | `app.product.access`, `product:read/write/admin` | Runtime also uses review, inventory, procurement, planning, and order-management permissions | Partial: main permissions align; granular runtime set is broader. |
| Legal | `app.legal.access`, `legal:read/write/admin` | Search uses limited Legal rules; top-level overview and contract action do not consistently require them | Enforcement gap. |
| Tech | `platform.admin`, `app.tech.access`, `tech:read/admin` | Top-level backend reads are session-only and organization-scoped | Enforcement gap. |
| Sandbox | `platform.admin`, `app.sandbox.access`, `sandbox:read/admin` | Backend overview/status require platform admin + app access + MFA; route evaluator gives platform admins a universal override | Semantic mismatch. |
| Game | `app.game.access` | Backend uses session, organization/resource ownership, and game/economy roles; no consistent app permission | Partial; app API gate missing. |

## Current gaps and recommended closure order

1. Repeat app/domain authorization in Legal, Tech, and Game backend entrypoints; shell route denial is not an API boundary.
2. Reconcile CRM (`crm:read` vs `crm:view`) and Finance (`finance:read` vs `finance:view`) permission names, then make `permissions.yml` an exhaustive runtime capability dictionary or explicitly rename it as a required-minimum catalog.
3. Decide whether platform admin is meant to bypass `app.tech.access` and `app.sandbox.access` in the frontend. If Sandbox must require both, remove or narrow the universal registry short-circuit and add negative tests.
4. Filter or annotate Tools cards by effective access. Today `/tools` is authenticated but displays destinations before per-app permission checks.
5. Give shell-local tools explicit permissions where they can read or mutate protected data. Front-End Builder, Workflow Builder, Media Organizer launcher, Design System, Routes, and PA License are currently auth/onboarding-only at the page layer.
6. Align default app-entry grants with backend read grants, especially Finance: all default workspace roles receive `app.finance.access`, but they do not receive `finance:view`.
7. Extend `check-role-bundle-permissions.mjs` to validate the four agency bundles in `authorization-policy.json`; the current passing result covers 10 of 14 declared bundles.
8. Restore a runnable identity-surface gate. `.github/workflows/security.yml` calls `bun run security:identity-surface`, but neither the root script surface nor `repo:run` currently resolves it.
9. Restore direct root aliases or update documentation to use the moved-command wrapper. `bun run security:permission-catalog` and `bun run security:role-bundles` currently fail at root, while `bun run repo:run ...` passes.
10. Keep direct subapp ports and explicit local/labs bypasses out of production ingress; App Shell proxy enforcement only protects traffic that traverses the proxy.

## Verification evidence

| Check | Result on 2026-07-17 |
| --- | --- |
| `bun run repo:run security:permission-catalog` | Pass — 49 required entries. |
| `bun run repo:run security:role-bundles` | Pass — 10 organization/workspace bundles; agency bundles are not checked by this script. |
| `bun run security:rls` | Pass — 496 authoritative tenant-scoped tables across 262 SQL files, with 33 approved exceptions. |
| `bun run security:permission-catalog` | Fail — root alias missing. |
| `bun run security:role-bundles` | Fail — root alias missing. |
| `bun run security:identity-surface` | Fail — root alias missing. |
| `bun run repo:run security:identity-surface` | Fail — moved-command registry does not contain it. |

This is source and guardrail proof. It is not authenticated browser proof, live multi-role API proof, or direct cross-tenant denial proof.
