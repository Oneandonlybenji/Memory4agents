# Repo Memory

This file is maintained by [services/project-management/project-mangement-service/memory-refresh](<services/project-management/project-mangement-service/memory-refresh>). Rerun `bun run memory:refresh` after repo structure, ownership, or command changes.

## Manual Notes

<!-- MEMORY-REFRESH:MANUAL-START -->
Add durable human notes here. Keep them short, source-backed, and useful for the next agent.

- Current repo-specific instructions begin in `.agents/AGENTS.md`.
<!-- MEMORY-REFRESH:MANUAL-END -->

## Memory Rules

- Prefer source-backed statements and link to the owning file or directory.
- Keep durable routing facts here; keep task-specific checklists in `.agents/Scrolls/checklists` or the app checklist lane.
- Preserve short human notes in the manual block above; generated sections below are replaced on refresh.
- Use `.agents/AGENTS.md`, `repo.manifest.json`, `boundaries.yml`, and `module-catalog.yml` before making placement decisions.

## Repo Identity

- Name: `agent-ready-app-shell-repo`
- Architecture: `app-shell-monorepo`
- Package manager: `bun`
- Build system: `turborepo`
- Declared layers: `apps`, `services`, `domains`, `packages`, `platform`, `tools`, `infra`, `tests`, `env`, `docs`, `sites`
- Source files: [repo.manifest.json](<repo.manifest.json>), [boundaries.yml](<boundaries.yml>), [module-catalog.yml](<module-catalog.yml>), [ownership.yml](<ownership.yml>), [package.json](<package.json>)

## Top-Level Structure

| Path | Child dirs | Child files | Observed scope | Examples |
| --- | --- | --- | --- | --- |
| [apps](<apps>) | 13 | 4 | 650 files / 276 dirs | `app-shell-app`, `backend-action-inventory.md`, `backend-sitemap.md`, `chat-app`, `creative-app`, `crm-app`, `customer-success-app`, `desktop` |
| [services](<services>) | 12 | 0 | 105 files / 149 dirs | `App-Shell`, `chat`, `creative`, `crm`, `customer-success`, `finance`, `game`, `legal` |
| [libraries](<libraries>) | 9 | 4 | 109 files / 47 dirs | `artifacts`, `content`, `contracts`, `forms-react`, `forms-schema`, `game`, `model-manager`, `pipeline-runtime` |
| [design_system](<design_system>) | 7 | 3 | 103 files / 50 dirs | `APP_COMPONENT_CHECKLISTS.md`, `APP_COMPONENT_DUPLICATES.md`, `APP_RUNTIME_SOURCE_AUDIT.md`, `assets`, `base`, `checklists`, `motion system`, `scripts` |
| [scripts](<scripts>) | 9 | 28 | 85 files / 17 dirs | `__pycache__`, `.migration-root-marker`, `bun-run-scripts.md`, `campaign`, `company`, `config`, `contact`, `crm` |
| [launch](<launch>) | 10 | 44 | 90 files / 39 dirs | `.agents`, `.dockerignore`, `.env`, `.env.example`, `.gitattributes`, `.gitignore`, `.java-version`, `.tmpgit-alt-index` |
| [env](<env>) | 3 | 8 | 29 files / 7 dirs | `.env`, `deployment-secret-manifest.json`, `dev.env`, `dev.env.example`, `infra`, `prod.env`, `prod.env.example`, `README.md` |
| [.agents](<.agents>) | 9 | 4 | 1697 files / 323 dirs | `agents`, `AGENTS.md`, `blocker`, `clients`, `INDEX.md`, `knowledge-base`, `mcp`, `MEMORY.md` |

## Registered Modules

Source: [module-catalog.yml](<module-catalog.yml>)

| ID | Type | Path | Owner | Status | Path exists |
| --- | --- | --- | --- | --- | --- |
| `app-shell-app` | app | [apps/app-shell-app](<apps/app-shell-app>) | platform-ui | promoted | yes |
| `front-end` | app | [apps/front-end/src/app](<apps/front-end/src/app>) | platform-ui | promoted | yes |
| `front-end-astro` | app | [sites/wa-aas/src](<sites/wa-aas/src>) | platform-ui | experimental | yes |
| `mobile-app` | app | [apps/app-shell-app/mobile-app/src/app](<apps/app-shell-app/mobile-app/src/app>) | platform-ui | transitional | yes |
| `desktop-media-organizer` | app | [apps/desktop](<apps/desktop>) | platform-ui | experimental | yes |
| `chat-app` | app | [apps/chat-app](<apps/chat-app>) | messaging-team | transitional | yes |
| `chat-llm-plugin-tool` | service | [services/chat/chat-service/llm-plugin](<services/chat/chat-service/llm-plugin>) | messaging-team | transitional | yes |
| `chat-communication-matrix-tool` | service | [services/chat/chat-service/communication-matrix](<services/chat/chat-service/communication-matrix>) | messaging-team | transitional | yes |
| `chat-external-mcp-handler-tool` | service | [services/chat/chat-service/external-mcp-handler](<services/chat/chat-service/external-mcp-handler>) | messaging-team | transitional | yes |
| `site-content-service` | service | [services/sites/site-content-service](<services/sites/site-content-service>) | platform-ops | experimental | yes |
| `creative-app` | app | [apps/creative-app](<apps/creative-app>) | product-growth | transitional | yes |
| `crm-tool` | app | [apps/crm-app](<apps/crm-app>) | crm-team | promoted | yes |
| `crm` | app | [apps/crm-app](<apps/crm-app>) | crm-team | promoted | yes |
| `customer-success` | app | [apps/customer-success-app](<apps/customer-success-app>) | customer-success-team | transitional | yes |
| `finance-app` | app | [apps/finance-app](<apps/finance-app>) | finance-team | transitional | yes |
| `legal-app` | app | [apps/legal-app](<apps/legal-app>) | legal-team | transitional | yes |
| `product-app` | app | [apps/product-app](<apps/product-app>) | product-team | transitional | yes |
| `project-management` | app | [apps/project-management-app](<apps/project-management-app>) | operations-team | transitional | yes |
| `sandbox` | package | [apps/app-shell-app/src/sandbox](<apps/app-shell-app/src/sandbox>) | platform-ui | experimental | yes |
| `sandbox-agents` | service | [services/App-Shell/agent-evals-local](<services/App-Shell/agent-evals-local>) | platform-automation | transitional | yes |
| `memory-refresh` | service | [services/project-management/project-mangement-service/memory-refresh](<services/project-management/project-mangement-service/memory-refresh>) | platform-automation | active | yes |
| `checklist-refresh` | service | [services/project-management/project-mangement-service/checklist-refresh](<services/project-management/project-mangement-service/checklist-refresh>) | platform-automation | active | yes |
| `tech` | app | [apps/tech-app](<apps/tech-app>) | platform-engineering | transitional | yes |
| `game` | app | [apps/game-app](<apps/game-app>) | platform-engineering | experimental | yes |
| `identity` | service | [services/App-Shell/identity](<services/App-Shell/identity>) | platform-backend | active | yes |
| `organizations` | package | [libraries/platform/control-plane-services](<libraries/platform/control-plane-services>) | platform-backend | active | yes |
| `search` | package | [libraries/platform/control-plane-services](<libraries/platform/control-plane-services>) | platform-backend | active | yes |
| `notifications` | service | [services/App-Shell/notifications](<services/App-Shell/notifications>) | platform-backend | experimental | yes |
| `webhooks` | package | [libraries/platform/control-plane-services](<libraries/platform/control-plane-services>) | platform-backend | active | yes |
| `workflows` | service | [services/finance](<services/finance>) | platform-backend | active | yes |
| `spreadsheet-2-logic` | service | [services/finance/spreadsheet_2_Logic](<services/finance/spreadsheet_2_Logic>) | platform-backend | mvp | missing |
| `app-shell-service` | service | [services/App-Shell/app-shell](<services/App-Shell/app-shell>) | platform-backend | transitional | yes |
| `app-shell-memory` | service | [services/App-Shell/memory](<services/App-Shell/memory>) | platform-backend | transitional | yes |
| `app-shell-platform-ops` | service | [services/App-Shell/platform-ops](<services/App-Shell/platform-ops>) | platform-backend | active | yes |
| `chat-gateway-service` | service | [services/chat/chat-gateway](<services/chat/chat-gateway>) | messaging-team | active | yes |
| `crm-service` | service | [services/crm/crm-service](<services/crm/crm-service>) | crm-team | active | yes |
| `customer-success-service` | service | [services/customer-success/customer-success-service](<services/customer-success/customer-success-service>) | customer-success-team | active | yes |
| `legal-service` | service | [services/legal/legal-service](<services/legal/legal-service>) | legal-team | active | yes |
| `product-service` | service | [services/product/product-service](<services/product/product-service>) | product-team | active | yes |
| `tech-service` | service | [services/tech/tech-service](<services/tech/tech-service>) | platform-backend | active | yes |
| `game-service` | service | [services/game/game-service](<services/game/game-service>) | platform-backend | mvp | yes |
| `experience-service` | service | [services/App-Shell/experience-service](<services/App-Shell/experience-service>) | platform-backend | experimental | yes |
| `crm-data-pipeline` | service | [services/crm/crm-service/data-pipeline](<services/crm/crm-service/data-pipeline>) | crm-team | staging | yes |
| `crm-sales-pipeline` | service | [services/crm/sales-pipeline](<services/crm/sales-pipeline>) | crm-team | staging | missing |
| `crm-external-api-handler` | service | [services/crm/crm-service/external-api-handler](<services/crm/crm-service/external-api-handler>) | crm-team | staging | yes |
| `crm-review-queue` | service | [services/crm/review-queue](<services/crm/review-queue>) | crm-team | staging | missing |
| `crm-signal-connectors` | service | [services/crm/signal-connectors](<services/crm/signal-connectors>) | crm-team | staging | missing |
| `app-registry-platform` | platform | [services/App-Shell/platform/app-registry](<services/App-Shell/platform/app-registry>) | platform-ui | active | yes |
| `app-shell-sdk` | package | [libraries/platform/app-shell-sdk](<libraries/platform/app-shell-sdk>) | platform-ui | active | yes |
| `public-ui` | package | [libraries/platform/public-ui](<libraries/platform/public-ui>) | platform-ui | active | yes |
| `control-plane-services` | package | [libraries/platform/control-plane-services](<libraries/platform/control-plane-services>) | platform-backend | active | yes |
| `platform-contracts` | package | [libraries/contracts/platform](<libraries/contracts/platform>) | platform-architecture | active | yes |
| `game-contracts` | package | [libraries/contracts/game](<libraries/contracts/game>) | platform-architecture | active | yes |
| `experience-contracts` | package | [libraries/contracts/experience](<libraries/contracts/experience>) | platform-architecture | experimental | yes |
| `checkout-contracts` | package | [libraries/contracts/checkout](<libraries/contracts/checkout>) | platform-architecture | active | yes |
| `checkout-core` | package | [apps/app-shell-app/platform/checkout-core](<apps/app-shell-app/platform/checkout-core>) | platform-ui | active | yes |
| `experience-sdk` | package | [apps/app-shell-app/platform/experience-sdk](<apps/app-shell-app/platform/experience-sdk>) | platform-ui | experimental | yes |
| `department-chat` | package | [apps/app-shell-app/platform/department-chat](<apps/app-shell-app/platform/department-chat>) | platform-ui | active | yes |
| `game-asset-pipeline` | package | [libraries/game/asset-pipeline](<libraries/game/asset-pipeline>) | platform-engineering | experimental | yes |
| `game-client-engine` | package | [libraries/game/client-engine](<libraries/game/client-engine>) | platform-engineering | experimental | yes |
| `game-logic-engine` | package | [libraries/game/logic-engine](<libraries/game/logic-engine>) | platform-engineering | experimental | yes |
| `pipeline-runtime` | package | [libraries/pipeline-runtime](<libraries/pipeline-runtime>) | platform-automation | active | yes |
| `artifacts` | package | [libraries/artifacts](<libraries/artifacts>) | platform-data | active | yes |
| `forms-schema` | package | [libraries/forms-schema](<libraries/forms-schema>) | platform-architecture | active | yes |
| `forms-react` | package | [libraries/forms-react](<libraries/forms-react>) | platform-architecture | active | yes |
| `model-manager` | package | [libraries/model-manager](<libraries/model-manager>) | platform-architecture | experimental | yes |
| `search-contract` | package | [libraries/search-contract](<libraries/search-contract>) | platform-architecture | active | yes |
| `observability-platform` | platform | [services/App-Shell/platform/observability](<services/App-Shell/platform/observability>) | platform-observability | active | yes |
| `security-platform` | platform | [services/App-Shell/platform/app-registry](<services/App-Shell/platform/app-registry>) | platform-security | active | yes |
| `workflows-platform` | platform | [services/finance](<services/finance>) | platform-workflows | active | yes |
| `database-platform` | platform | [apps/app-shell-app/platform-ops/scripts/db](<apps/app-shell-app/platform-ops/scripts/db>) | platform-data | active | yes |
| `ui-kit` | package | [design_system/base/mirrored-components](<design_system/base/mirrored-components>) | platform-ui | experimental | yes |

## Package Manifests

Core scan roots: `apps`, `services`, `libraries`, `packages`, `design_system`. Broad generated/template roots such as `projects` and `game` remain visible in top-level structure but are not expanded here.

| Manifest | Name | Visibility | Module type | Scripts |
| --- | --- | --- | --- | --- |
| [package.json](<package.json>) | wa-aas | private | commonjs/default | `preinstall`, `install:app-shell`, `repo:run`, `nuke:caches`, `nuke:caches:dry-run`, `repo:run:list`, `search:filters:inventory`, `memory:refresh` |
| [apps/app-shell-app/content/audiences/package.json](<apps/app-shell-app/content/audiences/package.json>) | @wa-aas/content-audiences | private | module | `check-types` |
| [apps/app-shell-app/content/campaigns/package.json](<apps/app-shell-app/content/campaigns/package.json>) | @wa-aas/content-campaigns | private | module | `check-types` |
| [apps/app-shell-app/content/chat/package.json](<apps/app-shell-app/content/chat/package.json>) | @wa-aas/content-chat | private | module | `check-types`, `test` |
| [apps/app-shell-app/content/creative-assets/package.json](<apps/app-shell-app/content/creative-assets/package.json>) | @wa-aas/content-creative-assets | private | module | `check-types` |
| [apps/app-shell-app/content/decks/package.json](<apps/app-shell-app/content/decks/package.json>) | @wa-aas/content-decks | private | module | `check-types` |
| [apps/app-shell-app/content/documents/package.json](<apps/app-shell-app/content/documents/package.json>) | @wa-aas/content-documents | private | module | `check-types` |
| [apps/app-shell-app/content/email-templates/package.json](<apps/app-shell-app/content/email-templates/package.json>) | @wa-aas/content-email-templates | private | module | `email:dev`, `lint`, `lint:fix`, `render:cli`, `check-types` |
| [apps/app-shell-app/content/finance/package.json](<apps/app-shell-app/content/finance/package.json>) | @wa-aas/content-finance | private | module | `check-types` |
| [apps/app-shell-app/content/integrations/package.json](<apps/app-shell-app/content/integrations/package.json>) | @wa-aas/content-integrations | private | module | `check-types`, `generate:credential-matrix` |
| [apps/app-shell-app/content/landers/package.json](<apps/app-shell-app/content/landers/package.json>) | @wa-aas/content-landers | private | module | `check-types` |
| [apps/app-shell-app/content/lead-magnets/package.json](<apps/app-shell-app/content/lead-magnets/package.json>) | @wa-aas/content-lead-magnets | private | module | `check-types` |
| [apps/app-shell-app/content/notifications/package.json](<apps/app-shell-app/content/notifications/package.json>) | @wa-aas/content-notifications | private | module | `check-types` |
| [apps/app-shell-app/content/offers/package.json](<apps/app-shell-app/content/offers/package.json>) | @wa-aas/content-offers | private | module | `check-types` |
| [apps/app-shell-app/content/outbound/package.json](<apps/app-shell-app/content/outbound/package.json>) | @wa-aas/content-outbound | private | module | `check-types` |
| [apps/app-shell-app/content/paid-traffic/package.json](<apps/app-shell-app/content/paid-traffic/package.json>) | @wa-aas/content-paid-traffic | private | module | `check-types` |
| [apps/app-shell-app/content/posts/package.json](<apps/app-shell-app/content/posts/package.json>) | @wa-aas/content-posts | private | module | `check-types` |
| [apps/app-shell-app/content/projects/package.json](<apps/app-shell-app/content/projects/package.json>) | @wa-aas/content-projects | private | module | `check-types` |
| [apps/app-shell-app/content/research/package.json](<apps/app-shell-app/content/research/package.json>) | @wa-aas/content-research | private | module | `check-types` |
| [apps/app-shell-app/content/schema-core/package.json](<apps/app-shell-app/content/schema-core/package.json>) | @wa-aas/content-schema-core | private | module | `check-types` |
| [apps/app-shell-app/content/site-templates/package.json](<apps/app-shell-app/content/site-templates/package.json>) | @wa-aas/content-site-templates | private | module | `check-types`, `test` |
| [apps/app-shell-app/content/templates/package.json](<apps/app-shell-app/content/templates/package.json>) | @wa-aas/content-templates | private | module | `check-types` |
| [apps/app-shell-app/content/tracking/package.json](<apps/app-shell-app/content/tracking/package.json>) | @wa-aas/content-tracking | private | module | `check-types`, `generate-platform-event-catalog`, `check-platform-event-catalog` |
| [apps/app-shell-app/content/workflows/package.json](<apps/app-shell-app/content/workflows/package.json>) | @wa-aas/content-workflows | private | module | `check-types` |
| [apps/app-shell-app/contracts/assets/package.json](<apps/app-shell-app/contracts/assets/package.json>) | @wa-aas/assets-contracts | private | module | `check-types`, `test` |
| [apps/app-shell-app/contracts/chat/package.json](<apps/app-shell-app/contracts/chat/package.json>) | @wa-aas/chat-contracts | private | module | `check-types`, `test` |
| [apps/app-shell-app/contracts/checkout/package.json](<apps/app-shell-app/contracts/checkout/package.json>) | @wa-aas/checkout-contracts | private | module | `check-types`, `test` |
| [apps/app-shell-app/contracts/creative/package.json](<apps/app-shell-app/contracts/creative/package.json>) | @wa-aas/creative-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/crm/package.json](<apps/app-shell-app/contracts/crm/package.json>) | @wa-aas/crm-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/customer-success/package.json](<apps/app-shell-app/contracts/customer-success/package.json>) | @wa-aas/customer-success-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/data/airtable/package.json](<apps/app-shell-app/contracts/data/airtable/package.json>) | @wa-aas/airtable | private | module | `check-types` |
| [apps/app-shell-app/contracts/data/analytics/package.json](<apps/app-shell-app/contracts/data/analytics/package.json>) | @wa-aas/analytics | private | module | `check-types` |
| [apps/app-shell-app/contracts/data/mock-data/package.json](<apps/app-shell-app/contracts/data/mock-data/package.json>) | @wa-aas/mock-data | private | module | `check-types` |
| [apps/app-shell-app/contracts/data/permissions/package.json](<apps/app-shell-app/contracts/data/permissions/package.json>) | @wa-aas/permissions | private | module | `check-types` |
| [apps/app-shell-app/contracts/experience/package.json](<apps/app-shell-app/contracts/experience/package.json>) | @wa-aas/experience-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/finance/package.json](<apps/app-shell-app/contracts/finance/package.json>) | @wa-aas/finance-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/game/package.json](<apps/app-shell-app/contracts/game/package.json>) | @wa-aas/game-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/legal/package.json](<apps/app-shell-app/contracts/legal/package.json>) | @wa-aas/legal-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/platform/package.json](<apps/app-shell-app/contracts/platform/package.json>) | @wa-aas/platform-contracts | private | module | `check-types`, `test` |
| [apps/app-shell-app/contracts/product/package.json](<apps/app-shell-app/contracts/product/package.json>) | @wa-aas/product-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/projects/package.json](<apps/app-shell-app/contracts/projects/package.json>) | @wa-aas/projects-contracts | private | module | `check-types`, `catalog:golden:write`, `catalog:golden:check`, `templates:golden:write`, `templates:golden:check` |
| [apps/app-shell-app/contracts/sandbox/package.json](<apps/app-shell-app/contracts/sandbox/package.json>) | @wa-aas/sandbox-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/tech/package.json](<apps/app-shell-app/contracts/tech/package.json>) | @wa-aas/tech-contracts | private | module | `check-types` |
| [apps/app-shell-app/contracts/workflow/package.json](<apps/app-shell-app/contracts/workflow/package.json>) | @wa-aas/workflow-contract | private | module | `check-types` |
| [apps/app-shell-app/contracts/workforce/package.json](<apps/app-shell-app/contracts/workforce/package.json>) | @wa-aas/workforce-contracts | private | module | `check-types` |
| [apps/app-shell-app/mobile-app/src/app/package.json](<apps/app-shell-app/mobile-app/src/app/package.json>) | mobile-app | private | commonjs/default | `dev`, `android`, `ios`, `web`, `build`, `check-types` |
| [apps/app-shell-app/model-inventory/package.json](<apps/app-shell-app/model-inventory/package.json>) | @wa-aas/model-inventory | private | module | `audit:design-tokens`, `audit:design-tokens:experience`, `inventory:models`, `inventory:mocks`, `audit:ui-components`, `audit:imports`, `audit:data-sources`, `audit:route-data` |
| [apps/app-shell-app/platform/app-shell-sdk/package.json](<apps/app-shell-app/platform/app-shell-sdk/package.json>) | @wa-aas/app-shell-sdk | private | module | `check-types`, `test` |
| [apps/app-shell-app/platform/app-shell/package.json](<apps/app-shell-app/platform/app-shell/package.json>) | @wa-aas/app-shell | private | module | `check-types` |
| [apps/app-shell-app/platform/checkout-core/package.json](<apps/app-shell-app/platform/checkout-core/package.json>) | @wa-aas/checkout-core | private | module | `check-types`, `test` |
| [apps/app-shell-app/platform/contracts/package.json](<apps/app-shell-app/platform/contracts/package.json>) | @wa-aas/contracts | private | module | `build`, `check-types`, `test` |
| [apps/app-shell-app/platform/control-plane-services/package.json](<apps/app-shell-app/platform/control-plane-services/package.json>) | @wa-aas/control-plane-services | private | module | `check-types`, `test` |
| [apps/app-shell-app/platform/department-chat/package.json](<apps/app-shell-app/platform/department-chat/package.json>) | @wa-aas/department-chat | private | module | `check-types` |
| [apps/app-shell-app/platform/experience-sdk/package.json](<apps/app-shell-app/platform/experience-sdk/package.json>) | @wa-aas/experience-sdk | private | module | `check-types` |
| [apps/app-shell-app/platform/hotkeys/package.json](<apps/app-shell-app/platform/hotkeys/package.json>) | @wa-aas/hotkeys | private | module | `check-types`, `test` |
| [apps/app-shell-app/platform/public-ui/package.json](<apps/app-shell-app/platform/public-ui/package.json>) | @wa-aas/public-ui | private | module | `check-types`, `test` |
| [apps/app-shell-app/platform/realtime/package.json](<apps/app-shell-app/platform/realtime/package.json>) | @wa-aas/realtime | private | module | `check-types` |
| [apps/app-shell-app/platform/static-server/package.json](<apps/app-shell-app/platform/static-server/package.json>) | @wa-aas/static-server | private | module | `serve`, `lint`, `lint:fix`, `check-types` |
| [apps/app-shell-app/platform/ui/package.json](<apps/app-shell-app/platform/ui/package.json>) | @wa-aas/ui | private | module | `check-types`, `test` |
| [apps/app-shell-app/platform/workspace-ui/package.json](<apps/app-shell-app/platform/workspace-ui/package.json>) | @wa-aas/workspace-ui | private | module | `check-types`, `build:types` |
| [apps/app-shell-app/src/app/components/controller/docs/standalone/package.json](<apps/app-shell-app/src/app/components/controller/docs/standalone/package.json>) | @wa-aas/next-app-shell-app-68-controller | private | module | `dev`, `build`, `start`, `check-types` |
| [apps/app-shell-app/src/app/package.json](<apps/app-shell-app/src/app/package.json>) | app-shell-app | private | commonjs/default | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/chat-app/src/app/package.json](<apps/chat-app/src/app/package.json>) | chat-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/creative-app/src/app/package.json](<apps/creative-app/src/app/package.json>) | creative-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/creative-app/XX.&4. Creative Manager Plugin - Figma/package.json](<apps/creative-app/XX.&4. Creative Manager Plugin - Figma/package.json>) | @wa-aas/next-creative-app-xx-and-4-creative-manager-plugin-figma | private | module | `dev`, `build`, `start`, `check-types` |
| [apps/crm-app/package.json](<apps/crm-app/package.json>) | crm-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/crm-app/src/app/package.json](<apps/crm-app/src/app/package.json>) | crm-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/customer-success-app/src/app/package.json](<apps/customer-success-app/src/app/package.json>) | customer-success-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/desktop/package.json](<apps/desktop/package.json>) | @wa-aas/desktop-media-organizer | private | module | `dev`, `dev:renderer`, `dev:electron`, `build`, `build:main`, `build:renderer`, `clean`, `lint` |
| [apps/finance-app/src/app/package.json](<apps/finance-app/src/app/package.json>) | finance-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/front-end/src/app/package.json](<apps/front-end/src/app/package.json>) | front-end | private | module | `build`, `build:ci`, `dev`, `dev:raw`, `start`, `start:ci`, `check-types` |
| [apps/game-app/src/app/package.json](<apps/game-app/src/app/package.json>) | game-app | private | module | `dev`, `dev:raw`, `build`, `build:ci`, `lint`, `lint:fix`, `test`, `check-types` |
| [apps/legal-app/src/app/package.json](<apps/legal-app/src/app/package.json>) | legal-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/product-app/src/app/package.json](<apps/product-app/src/app/package.json>) | product-app | private | module | `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio`, `dev`, `dev:raw` |
| [apps/project-management-app/package.json](<apps/project-management-app/package.json>) | (unnamed) | public | commonjs/default |  |
| [apps/project-management-app/src/app/package.json](<apps/project-management-app/src/app/package.json>) | project-management-app | private | module | `build`, `build:ci`, `build:scrolls-manifest`, `build:overview-index`, `db:generate`, `db:migrate`, `db:push`, `db:studio` |
| [apps/tech-app/local-codebase-assistant/package.json](<apps/tech-app/local-codebase-assistant/package.json>) | @wa-aas/local-codebase-assistant | private | module | `index`, `search`, `ask`, `check-types` |
| [apps/tech-app/src/app/package.json](<apps/tech-app/src/app/package.json>) | tech-app | private | module | `dev`, `dev:raw`, `build`, `build:ci`, `db:generate`, `db:migrate`, `db:push`, `db:studio` |
| [design_system/assets/package.json](<design_system/assets/package.json>) | @wa-aas/design-system-assets | private | module | `check:catalog`, `check:fonts` |
| [design_system/base/mirrored-components/package.json](<design_system/base/mirrored-components/package.json>) | @wa-aas/ui-kit | private | module | `check:drift`, `check-types`, `generate` |
| [design_system/base/package.json](<design_system/base/package.json>) | @wa-aas/design-system-base | private | module | `check:css-layout`, `check:intake`, `tokens:vendor:check`, `tokens:vendor:sync`, `motion:sites:check`, `motion:sites:sync`, `tokens:sites:check`, `tokens:sites:list` |
| [design_system/three-system/package.json](<design_system/three-system/package.json>) | @wa-aas/three-system | private | module | `check:catalog` |
| [design_system/tokens/JSON/package.json](<design_system/tokens/JSON/package.json>) | @wa-aas/design-system-tokens-json | private | module | `generate:tokens`, `generate:app-component-checklists`, `generate:app-page-checklists`, `generate:app-tokenization-checklists`, `generate:app-component-duplicates`, `generate:runtime-source-audit`, `tokenize:apps`, `check:structure` |
| [libraries/forms-react/package.json](<libraries/forms-react/package.json>) | @wa-aas/forms-react | private | module | `check-types` |
| [libraries/forms-schema/package.json](<libraries/forms-schema/package.json>) | @wa-aas/forms-schema | private | module | `check-types` |
| [libraries/game/asset-pipeline/package.json](<libraries/game/asset-pipeline/package.json>) | @wa-aas/game-asset-pipeline | private | module | `build`, `publish:assets`, `blender:install`, `check-types` |
| [libraries/game/client-engine/package.json](<libraries/game/client-engine/package.json>) | @wa-aas/game-client-engine | private | module | `check-types`, `rust:check`, `rust:test` |
| [libraries/game/logic-engine/package.json](<libraries/game/logic-engine/package.json>) | @wa-aas/game-logic-engine | private | module | `go:test`, `go:vet` |
| [libraries/model-manager/package.json](<libraries/model-manager/package.json>) | @wa-aas/model-manager | private | module | `check-types`, `test` |
| [libraries/pipeline-runtime/package.json](<libraries/pipeline-runtime/package.json>) | @wa-aas/pipeline-runtime | private | commonjs | `test` |
| [libraries/search-contract/package.json](<libraries/search-contract/package.json>) | @wa-aas/search-contract | private | module | `check-types` |
| [services/App-Shell/agent-evals-local/package.json](<services/App-Shell/agent-evals-local/package.json>) | agent-evals-local | private | module | `setup:node`, `setup:agent-browser`, `setup:goose`, `setup:uv`, `setup:browser-use`, `compare`, `smoke:openclaw`, `smoke:agent-browser` |
| [services/App-Shell/model-management/.gradle-local/yarn/yarn-v1.22.17/package.json](<services/App-Shell/model-management/.gradle-local/yarn/yarn-v1.22.17/package.json>) | yarn | public | commonjs/default | `preinstall` |
| [services/App-Shell/model-management/package.json](<services/App-Shell/model-management/package.json>) | model-management | private | commonjs/default | `airtable:intake`, `airtable:sync`, `airtable:crm-sync`, `test`, `gradle`, `clean`, `build`, `build:ci` |
| [services/App-Shell/model-management/webApp/package.json](<services/App-Shell/model-management/webApp/package.json>) | webApp | public | module | `build`, `build:ci`, `start`, `dev`, `report:declared`, `graph:analysis`, `check-types` |
| [services/App-Shell/notifications/package.json](<services/App-Shell/notifications/package.json>) | @wa-aas/notification-service | private | module | `check-types`, `test` |
| [services/App-Shell/repo-markdown-ingestor/package.json](<services/App-Shell/repo-markdown-ingestor/package.json>) | repo-markdown-ingestor | private | module | `checklists:daily`, `checklists:daily:write`, `checklists:daily:spawn`, `checklist:codex`, `checklist:codex:plan`, `checklist:codex:usage`, `checklist:git-lane`, `checklist:git-lane:test` |
| [services/chat/chat-gateway/package.json](<services/chat/chat-gateway/package.json>) | chat-gateway | private | commonjs/default | `dev`, `docker:up`, `build`, `prepare:dev`, `start`, `attachments:backfill:dry-run`, `attachments:download-parity:verify`, `build:ci` |
| [services/chat/chat-service/chatgpt-sync-pipeline/package.json](<services/chat/chat-service/chatgpt-sync-pipeline/package.json>) | chatgpt-sync-pipeline | private | commonjs | `status`, `discover`, `sync`, `watch`, `test`, `exportAuth`, `recoverCache` |
| [services/chat/chat-service/communication-matrix/package.json](<services/chat/chat-service/communication-matrix/package.json>) | communication-matrix | private | commonjs | `validate`, `plan`, `analyze`, `transcribe`, `test:unit`, `test` |
| [services/chat/chat-service/external-mcp-handler/package.json](<services/chat/chat-service/external-mcp-handler/package.json>) | external-mcp-handler | private | commonjs | `validate`, `plan`, `create`, `test`, `manage`, `improve`, `catalog`, `tools` |
| [services/chat/chat-service/llm-plugin/package.json](<services/chat/chat-service/llm-plugin/package.json>) | llm-plugin | private | commonjs | `validate`, `plan`, `ask`, `providers`, `tools`, `test:unit`, `test` |
| [services/creative/creative-service/competitive-ads/package.json](<services/creative/creative-service/competitive-ads/package.json>) | competitive-ads | private | commonjs | `test` |
| [services/creative/creative-service/design-pipeline/package.json](<services/creative/creative-service/design-pipeline/package.json>) | design-pipeline | private | commonjs | `validate`, `readiness`, `qa`, `plan`, `sync`, `extract-tokens`, `write-templates`, `status` |
| [services/creative/creative-service/media-management/package.json](<services/creative/creative-service/media-management/package.json>) | media-management | private | commonjs | `audit`, `validate`, `test` |
| [services/creative/creative-service/swipe/package.json](<services/creative/creative-service/swipe/package.json>) | swipe | private | commonjs | `validate`, `ingest`, `test` |
| [services/crm/crm-service/data-pipeline/package.json](<services/crm/crm-service/data-pipeline/package.json>) | data-pipeline | private | commonjs | `validate`, `validate-schema`, `plan`, `providers`, `run-providers`, `apply-provider-results`, `enrich`, `family-tree` |
| [services/crm/crm-service/external-api-handler/package.json](<services/crm/crm-service/external-api-handler/package.json>) | external-api-handler | private | commonjs | `validate`, `plan`, `create`, `test`, `manage`, `improve`, `catalog`, `tools` |
| [services/crm/crm-service/job-post-listener/package.json](<services/crm/crm-service/job-post-listener/package.json>) | job-post-listener | private | commonjs | `validate`, `plan`, `listen`, `apply`, `test` |
| [services/crm/crm-service/sales-pipeline/package.json](<services/crm/crm-service/sales-pipeline/package.json>) | sales-pipeline | private | commonjs | `validate`, `plan`, `route`, `lead:validate`, `lead:plan`, `lead:route`, `apply`, `test` |
| [services/crm/crm-service/signal-connectors/package.json](<services/crm/crm-service/signal-connectors/package.json>) | signal-connectors | private | commonjs | `catalog`, `list`, `validate`, `fetch`, `run`, `facebook-groups:agent`, `job-posts:agent`, `docs` |
| [services/finance/db/personal-db/package.json](<services/finance/db/personal-db/package.json>) | personal-db | private | module | `schema:postgres`, `snapshot:export-local`, `schema:apply` |
| [services/finance/finance-service/bill-boy/package.json](<services/finance/finance-service/bill-boy/package.json>) | bill-boy | private | commonjs | `preview`, `bill`, `test` |
| [services/finance/finance-service/front-man/package.json](<services/finance/finance-service/front-man/package.json>) | front-man | private | commonjs | `report`, `optimize`, `test` |
| [services/finance/finance-service/spreadsheet_2_Logic/package.json](<services/finance/finance-service/spreadsheet_2_Logic/package.json>) | spreadsheet-2-logic | private | commonjs | `inspect`, `compile`, `run`, `fetch`, `test` |
| [services/finance/finance-service/token-manager/package.json](<services/finance/finance-service/token-manager/package.json>) | token-manager | private | commonjs | `approve`, `bill`, `test` |
| [services/project-management/project-mangement-service/checklist-refresh/package.json](<services/project-management/project-mangement-service/checklist-refresh/package.json>) | checklist-refresh | private | module | `refresh`, `dry-run`, `refresh:all`, `refresh:all:dry-run`, `groups`, `groups:dry-run`, `archive-complete`, `verify` |
| [services/project-management/project-mangement-service/code-pipeline/package.json](<services/project-management/project-mangement-service/code-pipeline/package.json>) | code-pipeline | private | commonjs | `validate`, `plan`, `spend`, `run`, `usage`, `test`, `test:model-profiles` |
| [services/project-management/project-mangement-service/driver-license-renewal/package.json](<services/project-management/project-mangement-service/driver-license-renewal/package.json>) | @wa-aas/driver-license-renewal | private | module | `plan`, `print:pa`, `smoke`, `test` |
| [services/project-management/project-mangement-service/memory-refresh/package.json](<services/project-management/project-mangement-service/memory-refresh/package.json>) | memory-refresh | private | module | `refresh`, `dry-run`, `smoke` |
| [services/project-management/project-mangement-service/report-cycler/package.json](<services/project-management/project-mangement-service/report-cycler/package.json>) | report-cycler | private | commonjs | `validate`, `plan`, `run`, `test` |
| [services/sites/site-content-service/package.json](<services/sites/site-content-service/package.json>) | @wa-aas/site-content-service | private | module | `start`, `dev`, `seed`, `test`, `check-types` |

## Root Script Groups

Source: [package.json](<package.json>)

| Group | Count | Examples |
| --- | --- | --- |
| `ads` | 1 | `ads:figma` |
| `agent` | 2 | `agent:skill:refresh`, `agent:skill:refresh:check` |
| `agents` | 3 | `agents:audit:codex`, `agents:sync:codex`, `agents:sync:codex:check` |
| `apps` | 3 | `apps:seed`, `apps:seed:rebuild`, `apps:seed:verify` |
| `architecture` | 3 | `architecture:surface-drift`, `architecture:surface-drift:check`, `architecture:surface-drift:json` |
| `audit` | 2 | `audit:design-tokens`, `audit:design-tokens:experience` |
| `backend` | 1 | `backend:rebuild-restart` |
| `browser` | 6 | `browser:build`, `browser:check`, `browser:dev`, `browser:install`, `browser:rust:check`, `browser:rust:test` |
| `build` | 13 | `build`, `build:all`, `build:backend`, `build:backend:ci`, `build:ci`, `build:crm`, `build:cron247`, `build:cron247:once`, `build:frontend`, `build:full` |
| `cf` | 4 | `cf:tunnel:check`, `cf:tunnel:generate`, `cf:tunnel:plan`, `cf:tunnel:sync` |
| `check` | 11 | `check:app-loaders`, `check:catalog-paths`, `check:component-coverage`, `check:handrolled-buttons`, `check:handrolled-components`, `check:hotkeys`, `check:palettes`, `check:projects-launch-readiness`, `check:repo-structure`, `check:ui-boundaries` |
| `check-types` | 1 | `check-types` |
| `checklist` | 4 | `checklist:phases`, `checklist:portfolio`, `checklist:queue`, `checklist:queue:activate` |
| `checklists` | 8 | `checklists:groups`, `checklists:groups:dry-run`, `checklists:priority:yellow1`, `checklists:priority:yellow2-yellow3-red`, `checklists:refresh`, `checklists:refresh:all`, `checklists:refresh:all:dry-run`, `checklists:refresh:dry-run` |
| `commands` | 2 | `commands:sync:codex`, `commands:sync:codex:check` |
| `crm` | 20 | `crm:backfill:hvac`, `crm:company-contacts:backfill`, `crm:company-enrichment:audit`, `crm:company-enrichment:batch`, `crm:company-enrichment:discover-sites`, `crm:company-enrichment:external-discovery`, `crm:company-enrichment:import-discoveries`, `crm:company-enrichment:normalize`, `crm:company-enrichment:promotions`, `crm:company-enrichment:providers` |
| `data-model` | 1 | `data-model:pr-check` |
| `db` | 8 | `db:flyway`, `db:flyway:validate`, `db:local:apply`, `db:migrations:check-duplicates`, `db:migrations:doctor`, `db:schema:generate`, `db:schema:sync`, `db:sql:runtime-drift` |
| `desktop` | 6 | `desktop:build`, `desktop:dev`, `desktop:migrate`, `desktop:package:win`, `desktop:seed`, `desktop:test` |
| `dev` | 45 | `dev`, `dev:all`, `dev:all-apps`, `dev:all:fast`, `dev:all:force`, `dev:app-shell`, `dev:backend`, `dev:backend:deps`, `dev:chat`, `dev:creative` |
| `docker` | 7 | `docker:crm:backfill:govcon-factoring`, `docker:crm:backfill:landscaping-companies`, `docker:crm:backfill:roofing-contractors`, `docker:crm:backfill:roofing-nrca-es1-gt1`, `docker:crm:backfill:solar-bestcompany`, `docker:crm:backfill:us-medspas`, `docker:doctor` |
| `docs` | 3 | `docs:reroll`, `docs:reroll:check`, `docs:reroll:list` |
| `events` | 3 | `events:index:check`, `events:index:test`, `events:index:write` |
| `figma` | 5 | `figma:library:sync`, `figma:tokens:report`, `figma:tokens:sync`, `figma:tokens:test`, `figma:urlgrab` |
| `finance` | 1 | `finance:ingest:scheduled` |
| `format` | 1 | `format:check` |
| `forms` | 2 | `forms:check`, `forms:generate` |
| `frontend` | 1 | `frontend:rebuild-restart` |
| `gen` | 1 | `gen:chat-claude-commands` |
| `harness` | 9 | `harness:gemini:sync`, `harness:gemini:sync:check`, `harness:gemini:test`, `harness:grok:sync`, `harness:grok:sync:check`, `harness:grok:test`, `harness:on-prem:sync`, `harness:on-prem:sync:check`, `harness:on-prem:test` |
| `index` | 26 | `index:app-tokenization`, `index:app-tokenization:check`, `index:check`, `index:check:write`, `index:crm-functions`, `index:crm-functions:check`, `index:hydration`, `index:hydration:check`, `index:kotlin-source`, `index:model-contracts` |
| `install` | 1 | `install:app-shell` |
| `integrate` | 1 | `integrate:refresh` |
| `launcher` | 5 | `launcher:build:win`, `launcher:dev`, `launcher:logs:summary`, `launcher:smoke`, `launcher:smoke:win` |
| `lint` | 3 | `lint`, `lint:apps`, `lint:apps:a11y` |
| `master` | 3 | `master:refresh`, `master:refresh:check`, `master:refresh:dry-run` |
| `memory` | 5 | `memory:organize`, `memory:organize:dry-run`, `memory:organize:test`, `memory:refresh`, `memory:refresh:dry-run` |
| `nuke` | 2 | `nuke:caches`, `nuke:caches:dry-run` |
| `pm` | 2 | `pm:scrolls:refresh`, `pm:scrolls:refresh:dry-run` |
| `preinstall` | 1 | `preinstall` |
| `project-workflow` | 4 | `project-workflow:catalog:golden`, `project-workflow:catalog:golden:check`, `project-workflow:templates:golden`, `project-workflow:templates:golden:check` |
| `providers` | 2 | `providers:consent:check`, `providers:consent:test` |
| `qa` | 3 | `qa`, `qa:app`, `qa:fast` |
| `quality` | 27 | `quality:accessible-tokens`, `quality:app-command-registry`, `quality:app-shell-data`, `quality:app-style-contracts`, `quality:boundaries:stale`, `quality:boundaries:stale:check`, `quality:boundaries:stale:write`, `quality:build-cache-plan`, `quality:crm-conversation-tree`, `quality:crm-launch` |
| `repo` | 2 | `repo:run`, `repo:run:list` |
| `report` | 3 | `report:ds-handrolled`, `report:master-chief`, `report:master-chief:check` |
| `roadmap` | 1 | `roadmap` |
| `route` | 5 | `route:index:check`, `route:index:check:all`, `route:index:dry-run`, `route:index:refresh`, `route:index:refresh:all` |
| `scrolls` | 3 | `scrolls:sync`, `scrolls:sync:checklists`, `scrolls:sync:dry-run` |
| `search` | 1 | `search:filters:inventory` |
| `security` | 9 | `security:app-tool-entitlements`, `security:identity-surface`, `security:permission-catalog`, `security:privileged-grants`, `security:rbac`, `security:rls`, `security:role-bundles`, `security:sbom`, `security:secrets` |
| `site` | 5 | `site:breakdown`, `site:jobs`, `site:leadcarvan:test`, `site:locations`, `site:people` |
| `sites` | 8 | `sites:docker:check`, `sites:docker:clean-builds`, `sites:docker:down`, `sites:docker:refresh`, `sites:docker:smoke`, `sites:docker:status`, `sites:docker:up`, `sites:starter:validate` |
| `skills` | 6 | `skills:check`, `skills:check:write`, `skills:misfires`, `skills:route`, `skills:sync:codex`, `skills:sync:codex:check` |
| `sprint` | 3 | `sprint:update`, `sprint:update:check`, `sprint:update:dry-run` |
| `start` | 8 | `start`, `start:all`, `start:apps-docker`, `start:backend`, `start:ci`, `start:frontend`, `start:full`, `start:sites` |
| `strategy` | 7 | `strategy:report:index`, `strategy:reroll`, `strategy:reroll:check`, `strategy:reroll:list`, `strategy:verify`, `strategy:verify:strict`, `strategy:verify:write` |
| `test` | 4 | `test`, `test:changed`, `test:e2e:projects`, `test:e2e:projects:headed` |
| `tools` | 18 | `tools:airtable:fleet`, `tools:airtable:fleet:dry-run`, `tools:build-from-idea`, `tools:create`, `tools:design`, `tools:design:check`, `tools:docker:check`, `tools:docker:down`, `tools:docker:smoke`, `tools:docker:status` |

## Agent Workspace

- Primary agent router: [.agents/AGENTS.md](<.agents/AGENTS.md>)
- Agent workspace README: [.agents/README.md](<.agents/README.md>)
- Generated memory file: [.agents/MEMORY.md](<.agents/MEMORY.md>)

### AGENTS Files

- [.agents/AGENTS.md](<.agents/AGENTS.md>)
- [.claude/worktrees/agent-a16e607a2e6652928/.agents/AGENTS.md](<.claude/worktrees/agent-a16e607a2e6652928/.agents/AGENTS.md>)
- [.claude/worktrees/agent-a20662b8222c9fb12/.agents/AGENTS.md](<.claude/worktrees/agent-a20662b8222c9fb12/.agents/AGENTS.md>)
- [.claude/worktrees/agent-a44c4dc73cd30251c/.agents/AGENTS.md](<.claude/worktrees/agent-a44c4dc73cd30251c/.agents/AGENTS.md>)
- [.claude/worktrees/agent-ab2da0172597d1ea9/.agents/AGENTS.md](<.claude/worktrees/agent-ab2da0172597d1ea9/.agents/AGENTS.md>)
- [.claude/worktrees/agent-ab4c17b7563b750bb/.agents/AGENTS.md](<.claude/worktrees/agent-ab4c17b7563b750bb/.agents/AGENTS.md>)
- [.claude/worktrees/agent-ab5ddcafaa1a32dbf/.agents/AGENTS.md](<.claude/worktrees/agent-ab5ddcafaa1a32dbf/.agents/AGENTS.md>)
- [.claude/worktrees/wf_8eaebfd1-f95-2/.agents/AGENTS.md](<.claude/worktrees/wf_8eaebfd1-f95-2/.agents/AGENTS.md>)
- [.claude/worktrees/wf_8eaebfd1-f95-3/.agents/AGENTS.md](<.claude/worktrees/wf_8eaebfd1-f95-3/.agents/AGENTS.md>)
- [.claude/worktrees/wf_8eaebfd1-f95-4/.agents/AGENTS.md](<.claude/worktrees/wf_8eaebfd1-f95-4/.agents/AGENTS.md>)
- [.claude/worktrees/wf_8eaebfd1-f95-6/.agents/AGENTS.md](<.claude/worktrees/wf_8eaebfd1-f95-6/.agents/AGENTS.md>)
- [.claude/worktrees/wf_8eaebfd1-f95-7/.agents/AGENTS.md](<.claude/worktrees/wf_8eaebfd1-f95-7/.agents/AGENTS.md>)
- [AGENTS.md](<AGENTS.md>)

### Scrolls Categories

| Path | Type |
| --- | --- |
| [.agents/Scrolls/architecture](<.agents/Scrolls/architecture>) | dir |
| [.agents/Scrolls/archive](<.agents/Scrolls/archive>) | dir |
| [.agents/Scrolls/checklists](<.agents/Scrolls/checklists>) | dir |
| [.agents/Scrolls/checklists-queue](<.agents/Scrolls/checklists-queue>) | dir |
| [.agents/Scrolls/crm_scrolls_0](<.agents/Scrolls/crm_scrolls_0>) | dir |
| [.agents/Scrolls/evidence](<.agents/Scrolls/evidence>) | dir |
| [.agents/Scrolls/indexes](<.agents/Scrolls/indexes>) | dir |
| [.agents/Scrolls/projects](<.agents/Scrolls/projects>) | dir |
| [.agents/Scrolls/README.md](<.agents/Scrolls/README.md>) | file |
| [.agents/Scrolls/reports](<.agents/Scrolls/reports>) | dir |
| [.agents/Scrolls/research](<.agents/Scrolls/research>) | dir |
| [.agents/Scrolls/roadmaps](<.agents/Scrolls/roadmaps>) | dir |
| [.agents/Scrolls/strategies](<.agents/Scrolls/strategies>) | dir |

## README Index

| README |
| --- |
| [.agents/agents/codex-swarm-questionnaire/README.md](<.agents/agents/codex-swarm-questionnaire/README.md>) |
| [.agents/blocker/README.md](<.agents/blocker/README.md>) |
| [.agents/knowledge-base/infra/backups/README.md](<.agents/knowledge-base/infra/backups/README.md>) |
| [.agents/knowledge-base/infra/cloudflare/README.md](<.agents/knowledge-base/infra/cloudflare/README.md>) |
| [.agents/knowledge-base/infra/docker/README.md](<.agents/knowledge-base/infra/docker/README.md>) |
| [.agents/knowledge-base/infra/github-actions/README.md](<.agents/knowledge-base/infra/github-actions/README.md>) |
| [.agents/knowledge-base/infra/helm/README.md](<.agents/knowledge-base/infra/helm/README.md>) |
| [.agents/knowledge-base/infra/kubernetes/README.md](<.agents/knowledge-base/infra/kubernetes/README.md>) |
| [.agents/knowledge-base/infra/monitoring/README.md](<.agents/knowledge-base/infra/monitoring/README.md>) |
| [.agents/knowledge-base/infra/networking/README.md](<.agents/knowledge-base/infra/networking/README.md>) |
| [.agents/knowledge-base/infra/nginx/README.md](<.agents/knowledge-base/infra/nginx/README.md>) |
| [.agents/knowledge-base/infra/README.md](<.agents/knowledge-base/infra/README.md>) |
| [.agents/knowledge-base/infra/terraform/README.md](<.agents/knowledge-base/infra/terraform/README.md>) |
| [.agents/mcp/davinci/backlog/README.md](<.agents/mcp/davinci/backlog/README.md>) |
| [.agents/mcp/davinci/README.md](<.agents/mcp/davinci/README.md>) |
| [.agents/mcp/figma/backlog/README.md](<.agents/mcp/figma/backlog/README.md>) |
| [.agents/mcp/figma/README.md](<.agents/mcp/figma/README.md>) |
| [.agents/mcp/README.md](<.agents/mcp/README.md>) |
| [.agents/models/codex/agents/README.md](<.agents/models/codex/agents/README.md>) |
| [.agents/README.md](<.agents/README.md>) |
| [.agents/reports/checklists/shell-app-tool-separation/README.md](<.agents/reports/checklists/shell-app-tool-separation/README.md>) |
| [.agents/reports/frontend-and-design/leadcaravan-figma-import/README.md](<.agents/reports/frontend-and-design/leadcaravan-figma-import/README.md>) |
| [.agents/reports/README.md](<.agents/reports/README.md>) |
| [.agents/Scrolls/architecture/adrs/README.md](<.agents/Scrolls/architecture/adrs/README.md>) |
| [.agents/Scrolls/architecture/README.md](<.agents/Scrolls/architecture/README.md>) |
| [.agents/Scrolls/archive/moved-docs-divergent-2026-06-25/README.md](<.agents/Scrolls/archive/moved-docs-divergent-2026-06-25/README.md>) |
| [.agents/Scrolls/archive/needs-reconciliation-2026-06-08/README.md](<.agents/Scrolls/archive/needs-reconciliation-2026-06-08/README.md>) |
| [.agents/Scrolls/checklists/by-source/README.md](<.agents/Scrolls/checklists/by-source/README.md>) |
| [.agents/Scrolls/checklists/README.md](<.agents/Scrolls/checklists/README.md>) |
| [.agents/Scrolls/README.md](<.agents/Scrolls/README.md>) |
| [.agents/Scrolls/reports/README.md](<.agents/Scrolls/reports/README.md>) |
| [.agents/Scrolls/strategies/README.md](<.agents/Scrolls/strategies/README.md>) |
| [.agents/tool/_template/README.md](<.agents/tool/_template/README.md>) |
| [.agents/tool/_template/screenshots/README.md](<.agents/tool/_template/screenshots/README.md>) |
| [.agents/tool/agent-builder/README.md](<.agents/tool/agent-builder/README.md>) |
| [.agents/tool/ai-studio/README.md](<.agents/tool/ai-studio/README.md>) |
| [.agents/tool/camera/README.md](<.agents/tool/camera/README.md>) |
| [.agents/tool/characters/README.md](<.agents/tool/characters/README.md>) |
| [.agents/tool/creative-builder/README.md](<.agents/tool/creative-builder/README.md>) |
| [.agents/tool/crypto-analyzer/README.md](<.agents/tool/crypto-analyzer/README.md>) |
| [.agents/tool/currency-commodities-desk/README.md](<.agents/tool/currency-commodities-desk/README.md>) |
| [.agents/tool/currency-commodities/README.md](<.agents/tool/currency-commodities/README.md>) |
| [.agents/tool/dev/README.md](<.agents/tool/dev/README.md>) |
| [.agents/tool/finance/README.md](<.agents/tool/finance/README.md>) |
| [.agents/tool/hiring-signal-monitor/README.md](<.agents/tool/hiring-signal-monitor/README.md>) |
| [.agents/tool/housing-analyzer/README.md](<.agents/tool/housing-analyzer/README.md>) |
| [.agents/tool/lead-scoring/README.md](<.agents/tool/lead-scoring/README.md>) |
| [.agents/tool/macro-recorder/README.md](<.agents/tool/macro-recorder/README.md>) |
| [.agents/tool/metahuman-studio/README.md](<.agents/tool/metahuman-studio/README.md>) |
| [.agents/tool/micro-app-template/README.md](<.agents/tool/micro-app-template/README.md>) |
| [.agents/tool/README.md](<.agents/tool/README.md>) |
| [.agents/tool/responsive-qa-lab/README.md](<.agents/tool/responsive-qa-lab/README.md>) |
| [.agents/tool/screen-recording/README.md](<.agents/tool/screen-recording/README.md>) |
| [.agents/tool/short-key/README.md](<.agents/tool/short-key/README.md>) |
| [.agents/tool/social-accounts/README.md](<.agents/tool/social-accounts/README.md>) |
| [.agents/tool/tokeneyesyou-com/README.md](<.agents/tool/tokeneyesyou-com/README.md>) |
| [.agents/tool/trigger-links/README.md](<.agents/tool/trigger-links/README.md>) |
| [.agents/tool/utilities-status/README.md](<.agents/tool/utilities-status/README.md>) |
| [.agents/tool/video-editor/README.md](<.agents/tool/video-editor/README.md>) |
| [.agents/tool/voice-assistant/README.md](<.agents/tool/voice-assistant/README.md>) |
| [.agents/tool/workflow-builder/README.md](<.agents/tool/workflow-builder/README.md>) |
| [.agents/tool/world-builder/README.md](<.agents/tool/world-builder/README.md>) |
| [apps/app-shell-app/contracts/assets/README.md](<apps/app-shell-app/contracts/assets/README.md>) |
| [apps/app-shell-app/model-inventory/README.md](<apps/app-shell-app/model-inventory/README.md>) |
| [apps/app-shell-app/platform/contracts/README.md](<apps/app-shell-app/platform/contracts/README.md>) |
| [apps/app-shell-app/platform/department-chat/README.md](<apps/app-shell-app/platform/department-chat/README.md>) |
| [apps/app-shell-app/platform/hotkeys/README.md](<apps/app-shell-app/platform/hotkeys/README.md>) |
| [apps/app-shell-app/platform/ui/README.md](<apps/app-shell-app/platform/ui/README.md>) |
| [apps/app-shell-app/README.md](<apps/app-shell-app/README.md>) |
| [apps/app-shell-app/scripts/README.md](<apps/app-shell-app/scripts/README.md>) |
| [apps/app-shell-app/shell_components/README.md](<apps/app-shell-app/shell_components/README.md>) |
| [apps/app-shell-app/shell_pages/README.md](<apps/app-shell-app/shell_pages/README.md>) |
| [apps/app-shell-app/src/config/README.md](<apps/app-shell-app/src/config/README.md>) |
| [apps/app-shell-app/src/sandbox/README.md](<apps/app-shell-app/src/sandbox/README.md>) |
| [apps/chat-app/db/chat-messaging/README.md](<apps/chat-app/db/chat-messaging/README.md>) |
| [apps/chat-app/db/postgres-schema/README.md](<apps/chat-app/db/postgres-schema/README.md>) |
| [apps/chat-app/README.md](<apps/chat-app/README.md>) |
| [apps/chat-app/sandbox-apps/README.md](<apps/chat-app/sandbox-apps/README.md>) |
| [apps/chat-app/scripts/README.md](<apps/chat-app/scripts/README.md>) |
| [apps/creative-app/db/postgres-schema/README.md](<apps/creative-app/db/postgres-schema/README.md>) |
| [apps/creative-app/scripts/README.md](<apps/creative-app/scripts/README.md>) |
| [apps/creative-app/XX.&4. Creative Manager Plugin - Figma/README.md](<apps/creative-app/XX.&4. Creative Manager Plugin - Figma/README.md>) |
| [apps/crm-app/db/postgres-schema/README.md](<apps/crm-app/db/postgres-schema/README.md>) |
| [apps/crm-app/README.md](<apps/crm-app/README.md>) |
| [apps/crm-app/scripts/README.md](<apps/crm-app/scripts/README.md>) |
| [apps/customer-success-app/README.md](<apps/customer-success-app/README.md>) |
| [apps/desktop/README.md](<apps/desktop/README.md>) |
| [apps/finance-app/db/airtable-raw-postgres/README.md](<apps/finance-app/db/airtable-raw-postgres/README.md>) |
| [apps/finance-app/db/postgres-schema/README.md](<apps/finance-app/db/postgres-schema/README.md>) |
| [apps/finance-app/scripts/README.md](<apps/finance-app/scripts/README.md>) |
| [apps/legal-app/schema_legal/postgres/README.md](<apps/legal-app/schema_legal/postgres/README.md>) |
| [apps/product-app/schema_product/postgres/README.md](<apps/product-app/schema_product/postgres/README.md>) |
| [apps/project-management-app/db/postgres-schema/README.md](<apps/project-management-app/db/postgres-schema/README.md>) |
| [apps/project-management-app/README.md](<apps/project-management-app/README.md>) |
| [apps/project-management-app/scripts/README.md](<apps/project-management-app/scripts/README.md>) |
| [apps/README.md](<apps/README.md>) |
| [apps/tech-app/src/micro-apps/README.md](<apps/tech-app/src/micro-apps/README.md>) |
| [apps/tech-app/src/scripts/README.md](<apps/tech-app/src/scripts/README.md>) |
| [design_system/assets/fonts/README.md](<design_system/assets/fonts/README.md>) |
| [design_system/assets/README.md](<design_system/assets/README.md>) |
| [design_system/base/mirrored-components/README.md](<design_system/base/mirrored-components/README.md>) |
| [design_system/base/README.md](<design_system/base/README.md>) |
| [design_system/motion system/README.md](<design_system/motion system/README.md>) |
| [design_system/three-system/README.md](<design_system/three-system/README.md>) |
| [design_system/tokens/CSS/README.md](<design_system/tokens/CSS/README.md>) |
| [launch/cloudflare/pages/bookwithbenji/README.md](<launch/cloudflare/pages/bookwithbenji/README.md>) |
| [launch/cloudflare/pages/leadcarvan/README.md](<launch/cloudflare/pages/leadcarvan/README.md>) |
| [launch/cloudflare/pages/oneandonlybenji/README.md](<launch/cloudflare/pages/oneandonlybenji/README.md>) |
| [launch/cloudflare/pages/README.md](<launch/cloudflare/pages/README.md>) |
| [launch/cloudflare/README.md](<launch/cloudflare/README.md>) |
| [launch/cloudflare/scripts/README.md](<launch/cloudflare/scripts/README.md>) |
| [launch/cloudflare/workers/agents-context-api/README.md](<launch/cloudflare/workers/agents-context-api/README.md>) |
| [launch/cloudflare/workers/edge-router/README.md](<launch/cloudflare/workers/edge-router/README.md>) |
| [launch/cloudflare/workers/README.md](<launch/cloudflare/workers/README.md>) |
| [launch/cloudflare/workers/turnstile-siteverify/README.md](<launch/cloudflare/workers/turnstile-siteverify/README.md>) |
| [launch/cloudflared/README.md](<launch/cloudflared/README.md>) |
| [launch/env/infra/helm/README.md](<launch/env/infra/helm/README.md>) |
| [launch/env/infra/terraform/README.md](<launch/env/infra/terraform/README.md>) |
| [launch/env/README.md](<launch/env/README.md>) |
| [launch/env/secrets/README.md](<launch/env/secrets/README.md>) |
| [launch/monitoring/README.md](<launch/monitoring/README.md>) |
| [launch/README.md](<launch/README.md>) |
| [launch/sip-edge/README.md](<launch/sip-edge/README.md>) |
| [libraries/forms-react/README.md](<libraries/forms-react/README.md>) |
| [libraries/forms-schema/README.md](<libraries/forms-schema/README.md>) |
| [libraries/game/asset-pipeline/README.md](<libraries/game/asset-pipeline/README.md>) |
| [libraries/game/client-engine/README.md](<libraries/game/client-engine/README.md>) |
| [libraries/game/client-engine/rust-core/README.md](<libraries/game/client-engine/rust-core/README.md>) |
| [libraries/game/logic-engine/README.md](<libraries/game/logic-engine/README.md>) |
| [libraries/model-manager/README.md](<libraries/model-manager/README.md>) |
| [libraries/pipeline-runtime/README.md](<libraries/pipeline-runtime/README.md>) |
| [libraries/README.md](<libraries/README.md>) |
| [libraries/search-contract/README.md](<libraries/search-contract/README.md>) |
| [services/App-Shell/agent-evals-local/README.md](<services/App-Shell/agent-evals-local/README.md>) |
| [services/App-Shell/app-shell-guards/README.md](<services/App-Shell/app-shell-guards/README.md>) |
| [services/App-Shell/app-shell/README.md](<services/App-Shell/app-shell/README.md>) |
| [services/App-Shell/app-shell/scripts/README.md](<services/App-Shell/app-shell/scripts/README.md>) |
| [services/App-Shell/app-style-contracts/README.md](<services/App-Shell/app-style-contracts/README.md>) |
| [services/App-Shell/db/README.md](<services/App-Shell/db/README.md>) |
| [services/App-Shell/memory/README.md](<services/App-Shell/memory/README.md>) |
| [services/App-Shell/model-management/README.md](<services/App-Shell/model-management/README.md>) |
| [services/App-Shell/model-management/scripts/README.md](<services/App-Shell/model-management/scripts/README.md>) |
| [services/App-Shell/notifications/README.md](<services/App-Shell/notifications/README.md>) |
| [services/App-Shell/README.md](<services/App-Shell/README.md>) |
| [services/App-Shell/repo-markdown-ingestor/README.md](<services/App-Shell/repo-markdown-ingestor/README.md>) |
| [services/App-Shell/repo-markdown-ingestor/scripts/README.md](<services/App-Shell/repo-markdown-ingestor/scripts/README.md>) |
| [services/App-Shell/reports/mjs-improvements/README.md](<services/App-Shell/reports/mjs-improvements/README.md>) |
| [services/App-Shell/reports/packages/README.md](<services/App-Shell/reports/packages/README.md>) |
| [services/App-Shell/scripts/figma/README.md](<services/App-Shell/scripts/figma/README.md>) |
| [services/App-Shell/scripts/README.md](<services/App-Shell/scripts/README.md>) |
| [services/App-Shell/scripts/tools/README.md](<services/App-Shell/scripts/tools/README.md>) |
| [services/chat/chat-gateway/README.md](<services/chat/chat-gateway/README.md>) |
| [services/chat/chat-gateway/scripts/README.md](<services/chat/chat-gateway/scripts/README.md>) |
| [services/chat/chat-service/integration-health/README.md](<services/chat/chat-service/integration-health/README.md>) |
| [services/creative/creative-service/ai-provider-runtime/README.md](<services/creative/creative-service/ai-provider-runtime/README.md>) |
| [services/creative/creative-service/competitive-ads/README.md](<services/creative/creative-service/competitive-ads/README.md>) |
| [services/creative/creative-service/creative/README.md](<services/creative/creative-service/creative/README.md>) |
| [services/creative/creative-service/design-pipeline/README.md](<services/creative/creative-service/design-pipeline/README.md>) |
| [services/creative/creative-service/swipe/README.md](<services/creative/creative-service/swipe/README.md>) |
| [services/crm/crm-service/data-pipeline/README.md](<services/crm/crm-service/data-pipeline/README.md>) |
| [services/crm/crm-service/external-api-handler/README.md](<services/crm/crm-service/external-api-handler/README.md>) |
| [services/crm/crm-service/generated/README.md](<services/crm/crm-service/generated/README.md>) |
| [services/crm/crm-service/job-post-listener/README.md](<services/crm/crm-service/job-post-listener/README.md>) |
| [services/crm/crm-service/review-queue/README.md](<services/crm/crm-service/review-queue/README.md>) |
| [services/crm/crm-service/sales-pipeline/README.md](<services/crm/crm-service/sales-pipeline/README.md>) |
| [services/crm/crm-service/signal-connectors/README.md](<services/crm/crm-service/signal-connectors/README.md>) |
| [services/customer-success/customer-success-service/README.md](<services/customer-success/customer-success-service/README.md>) |
| [services/finance/db/personal-db/README.md](<services/finance/db/personal-db/README.md>) |
| [services/finance/finance-service/spreadsheet_2_Logic/README.md](<services/finance/finance-service/spreadsheet_2_Logic/README.md>) |
| [services/finance/README.md](<services/finance/README.md>) |
| [services/game/game-service/README.md](<services/game/game-service/README.md>) |
| [services/legal/legal-service/README.md](<services/legal/legal-service/README.md>) |
| [services/product/product-service/README.md](<services/product/product-service/README.md>) |
| [services/project-management/db/README.md](<services/project-management/db/README.md>) |
| [services/project-management/db/rollback/README.md](<services/project-management/db/rollback/README.md>) |
| [services/project-management/project-mangement-service/artifact-store/README.md](<services/project-management/project-mangement-service/artifact-store/README.md>) |
| [services/project-management/project-mangement-service/checklist-refresh/README.md](<services/project-management/project-mangement-service/checklist-refresh/README.md>) |
| [services/project-management/project-mangement-service/memory-refresh/README.md](<services/project-management/project-mangement-service/memory-refresh/README.md>) |
| [services/project-management/project-mangement-service/projects-backend/README.md](<services/project-management/project-mangement-service/projects-backend/README.md>) |
| [services/project-management/project-mangement-service/service-run-console/README.md](<services/project-management/project-mangement-service/service-run-console/README.md>) |
| [services/sites/site-content-service/README.md](<services/sites/site-content-service/README.md>) |
| [services/tech/tech-service/README.md](<services/tech/tech-service/README.md>) |
