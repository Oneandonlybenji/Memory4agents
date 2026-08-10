# Tools Page Ownership Index

Date: 2026-07-16

Execution checklist: [`tools-page-ownership-index-2026-07-16.md`](../../../Scrolls/checklists/tools-page-ownership-index-2026-07-16.md)

Parent cross-app index: [Sandbox-to-App Page Index](SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md)

Machine-readable catalog crosswalk:
`.agents/reports/data-exports/tools-page-ownership-index-2026-07-16.csv`

## Scope

This report separates three different meanings of “tools” that coexist in the repository:

1. The user-facing `/tools` landing page and the secondary workbench projection over their shared canonical catalog source.
2. Tool-shaped routes across App Shell, Sandbox, Product, and Finance.
3. The root `tool/` provenance/container fleet and the repo-operational CLI/AI/Bun tools index.

Source configuration is not runtime proof. No browser session or container health sweep was performed by this report.

## Executive findings

- The rendered `/tools` page contains **129 catalog placements** across **13 categories** (30 workspace links and 99 Sandbox-backed experimental links).
- The secondary workbench projection reads the same canonical catalog and therefore contains **129 placements** across the same 13 categories (30 workspace links and 99 experimental links). `ToolWorkbenchPage` remains a component without a route consumer.
- The two projections differ by **0 rendered-only placements** and **0 workbench-only placements**. A zero/zero result proves both projections expose the same authored category, label, visibility, and destination data.
- The current route snapshot contains **94 raw tool-page rows** and **67 logical tool routes** after Sandbox duplicate normalization: App Shell 13, Finance 3, Product 9, Sandbox 42.
- The root provenance registry is internally current: **41 generated tool folders** plus **4 bespoke containers** produce **45 configured containers**. This is source/configuration proof only.
- The repo-operational Tools index is current: stored and discovered counts both report 698 CLI / 20 AI / 8 tool apps / 2166 Bun scripts.

## Catalog projection parity

| Category | Rendered `/tools` | Workbench projection | Workbench delta |
| --- | ---: | ---: | ---: |
| Home | 4 | 4 | +0 |
| Dashboards | 8 | 8 | +0 |
| Sales | 10 | 10 | +0 |
| Marketing | 10 | 10 | +0 |
| Operations | 10 | 10 | +0 |
| Finance | 12 | 12 | +0 |
| People | 9 | 9 | +0 |
| Creative Tools | 14 | 14 | +0 |
| Development | 14 | 14 | +0 |
| Data & Analytics | 8 | 8 | +0 |
| Legal & Compliance | 9 | 9 | +0 |
| Product Supply | 8 | 8 | +0 |
| Utilities | 13 | 13 | +0 |

### Rendered-only placements

| Category | Label | Destination |
| --- | --- | --- |

### Workbench-projection-only placements

| Category | Label | Destination |
| --- | --- | --- |

## Catalog ownership totals

| Ownership class | Rendered `/tools` | Workbench projection | Combined placements |
| --- | ---: | ---: | ---: |
| `ambiguous-native-candidate` | 31 | 31 | 62 |
| `authoritative-handoff` | 14 | 14 | 28 |
| `exact-native-overlap` | 15 | 15 | 30 |
| `inferred-native-candidate` | 12 | 12 | 24 |
| `sandbox-only` | 18 | 18 | 36 |
| `sandbox-route-no-crosswalk` | 9 | 9 | 18 |
| `workspace-native` | 30 | 30 | 60 |

Interpretation:

- `workspace-native`: direct native-app link with a route-inventory match.
- `authoritative-handoff`: Sandbox route contract explicitly redirects to the native owner.
- `exact-native-overlap`: stripping `/sandbox` produces one indexed native route.
- `inferred-native-candidate` and `ambiguous-native-candidate`: ownership candidates only; feature parity is not proven.
- `sandbox-only`: indexed Sandbox route without a native owner candidate.
- `catalog-only-unindexed` or `workspace-route-unindexed`: a catalog destination was not found in the current route snapshot.

## Full catalog ownership crosswalk

| Catalog | Category | Label | Destination | Ownership | Native owner/candidate | Provenance container | Repeat |
| --- | --- | --- | --- | --- | --- | --- | ---: |
| Rendered | Creative Tools | AI Studio | `/sandbox/tools/ai-studio` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `ai-studio`<br>ports 4507 | 1 |
| Rendered | Creative Tools | Camera | `/sandbox/tools/camera` | `inferred-native-candidate` | App Shell<br>`/tools` | `camera`<br>ports 4509 | 1 |
| Rendered | Creative Tools | Character Studio | `/sandbox/tools/characters` | `inferred-native-candidate` | App Shell<br>`/tools` | `characters`<br>ports 4510 | 1 |
| Rendered | Creative Tools | Characters | `/sandbox/tools/metahuman-studio` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `metahuman-studio`<br>ports 4524 | 1 |
| Rendered | Creative Tools | Creative Builder | `/creative/studios/creative-builder` | `workspace-native` | Creative<br>`/creative/studios/creative-builder` | `creative-builder`<br>ports 4511 | 1 |
| Rendered | Creative Tools | Creative Hub | `/creative` | `workspace-native` | Creative<br>`/creative` | — | 1 |
| Rendered | Creative Tools | Design | `/sandbox/design-system` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Creative Tools | Hook Test | `/creative/studios/hook-test` | `workspace-native` | Creative<br>`/creative/studios/hook-test` | `hook-test`<br>ports 4520 | 1 |
| Rendered | Creative Tools | Library | `/sandbox/library` | `exact-native-overlap` | Projects<br>`/library` | — | 1 |
| Rendered | Creative Tools | Media Organizer | `/tools/media-organizer` | `workspace-native` | App Shell<br>`/tools/media-organizer` | — | 1 |
| Rendered | Creative Tools | Space Man | `/sandbox/tools/space-man` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `space-man`<br>ports 4543 | 1 |
| Rendered | Creative Tools | Video | `/sandbox/tools/video-editor` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `video-editor`<br>ports 4538 | 1 |
| Rendered | Creative Tools | Voice | `/sandbox/tools/voice-assistant` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `voice-assistant`<br>ports 4539 | 1 |
| Rendered | Creative Tools | World Builder | `/sandbox/tools/world-builder` | `inferred-native-candidate` | App Shell<br>`/tools/workflow-builder` | `world-builder`<br>ports 4541 | 1 |
| Rendered | Dashboards | Biz | `/sandbox/dashboard/biz` | `sandbox-only` | Sandbox | — | 1 |
| Rendered | Dashboards | Client | `/sandbox/dashboard/client` | `authoritative-handoff` | Customer Success<br>`/success/portal` | — | 1 |
| Rendered | Dashboards | Dashboard | `/sandbox/dashboard` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | Dashboards | Finance | `/sandbox/dashboard/finance` | `authoritative-handoff` | Finance<br>`/finance` | — | 1 |
| Rendered | Dashboards | Marketing | `/sandbox/dashboard/marketing` | `authoritative-handoff` | Creative<br>`/creative/marketing` | — | 1 |
| Rendered | Dashboards | Product | `/product` | `workspace-native` | Product<br>`/product` | — | 1 |
| Rendered | Dashboards | Sales | `/sandbox/dashboard/sales` | `ambiguous-native-candidate` | CRM, CRM, CRM<br>`/crm/sales`<br>`/crm/sales-dashboard`<br>`/crm/sales/management` | — | 1 |
| Rendered | Dashboards | Team | `/sandbox/dashboard/team` | `authoritative-handoff` | Projects<br>`/projects/team/dashboard` | — | 1 |
| Rendered | Data & Analytics | Analytics | `/sandbox/analytics/overview` | `ambiguous-native-candidate` | CRM, CRM<br>`/crm/admin/analytics`<br>`/crm/decks/analytics` | — | 2 |
| Rendered | Data & Analytics | Data Room | `/sandbox/data-room` | `ambiguous-native-candidate` | Projects, Creative<br>`/projects/data`<br>`/creative/data` | — | 1 |
| Rendered | Data & Analytics | Info | `/sandbox/info/overview` | `sandbox-only` | Sandbox | — | 1 |
| Rendered | Data & Analytics | Locations | `/sandbox/stats/locations` | `sandbox-only` | Sandbox | — | 1 |
| Rendered | Data & Analytics | Metrics | `/sandbox/metrics` | `inferred-native-candidate` | Product<br>`/product/metrics` | — | 1 |
| Rendered | Data & Analytics | Overview | `/sandbox/stats/overview` | `sandbox-only` | Sandbox | — | 1 |
| Rendered | Data & Analytics | Stats | `/sandbox/giant-stat-base` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | Data & Analytics | Tags | `/sandbox/sales/tag-matrix` | `authoritative-handoff` | CRM<br>`/crm/sales/tag-matrix` | — | 1 |
| Rendered | Development | Agent Builder | `/sandbox/tools/agent-builder` | `inferred-native-candidate` | App Shell<br>`/tools/workflow-builder` | `agent-builder`<br>ports 4506 | 1 |
| Rendered | Development | Airtable Intake | `/sandbox/tools/airtable-intake` | `ambiguous-native-candidate` | App Shell<br>`/tools/data-operations/airtable` | `airtable-intake`<br>ports 5544 | 1 |
| Rendered | Development | CI/CD | `/sandbox/tech/cicd` | `exact-native-overlap` | Tech<br>`/tech/cicd` | — | 1 |
| Rendered | Development | Database | `/sandbox/tech/database-management` | `exact-native-overlap` | Tech<br>`/tech/database-management` | — | 1 |
| Rendered | Development | Dev Studio | `/sandbox/tools/dev` | `inferred-native-candidate` | App Shell<br>`/tools` | `dev`<br>ports 4514 | 1 |
| Rendered | Development | Front-End Builder | `/tools/front-end` | `workspace-native` | App Shell<br>`/tools/front-end` | `front-end`<br>ports 4517 | 1 |
| Rendered | Development | IDE | `/sandbox/tech/ide` | `exact-native-overlap` | Tech<br>`/tech/ide` | — | 1 |
| Rendered | Development | Integrations | `/sandbox/integrations` | `ambiguous-native-candidate` | Public front-end, CRM, Projects<br>`/integrations-marketplace`<br>`/crm/integrations`<br>`/projects/integrations` | — | 1 |
| Rendered | Development | Micro App Kit | `/sandbox/tools/micro-app-template` | `sandbox-only` | Sandbox | `micro-app-template`<br>ports 4525 | 1 |
| Rendered | Development | Model Manager | `/tools/model-manager` | `workspace-native` | App Shell<br>`/tools/model-manager` | — | 1 |
| Rendered | Development | Server Access | `/sandbox/tools/ubuntu-server-access` | `sandbox-only` | Sandbox | `ubuntu-server-access`<br>ports 4536 | 1 |
| Rendered | Development | Tokens | `/sandbox/tech/token-management` | `exact-native-overlap` | Tech<br>`/tech/token-management` | — | 1 |
| Rendered | Development | Tool Workbench | `/tools/tool-workbench` | `workspace-native` | App Shell<br>`/tools/tool-workbench` | `tool-workbench`<br>ports 4544 | 1 |
| Rendered | Development | Workflows | `/sandbox/tools/workflow-builder` | `exact-native-overlap` | App Shell<br>`/tools/workflow-builder` | `workflow-builder`<br>ports 4540 | 2 |
| Rendered | Finance | Bank Accounts | `/sandbox/bank-accounts` | `ambiguous-native-candidate` | Finance<br>`/finance/accounts` | — | 1 |
| Rendered | Finance | Cards | `/sandbox/card-management` | `inferred-native-candidate` | Finance<br>`/finance/card-management` | — | 1 |
| Rendered | Finance | Crypto Analyzer | `/finance/tools/crypto-analyzer` | `workspace-native` | Finance<br>`/finance/tools/crypto-analyzer` | `crypto-analyzer`<br>ports 4512 | 1 |
| Rendered | Finance | Expenses | `/sandbox/expenses` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | Finance | Finance | `/sandbox/finance` | `authoritative-handoff` | Finance<br>`/finance` | — | 1 |
| Rendered | Finance | FX & Commodities | `/finance/tools/currency-commodities` | `workspace-native` | Finance<br>`/finance/tools/currency-commodities` | `currency-commodities`<br>ports 4513 | 1 |
| Rendered | Finance | Housing Analyzer | `/finance/tools/housing-analyzer` | `workspace-native` | Finance<br>`/finance/tools/housing-analyzer` | `housing-analyzer`<br>ports 4521 | 1 |
| Rendered | Finance | Income | `/sandbox/income` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | Finance | Invoices | `/sandbox/invoices` | `inferred-native-candidate` | Finance<br>`/finance/invoices` | — | 1 |
| Rendered | Finance | Markets Desk | `/sandbox/tools/currency-commodities-desk` | `sandbox-only` | Sandbox | `currency-commodities`<br>ports 4513 | 1 |
| Rendered | Finance | Offers | `/sandbox/offers` | `ambiguous-native-candidate` | CRM, Product, Product<br>`/crm/offers`<br>`/product/offers`<br>`/product/offers/create` | — | 1 |
| Rendered | Finance | Pricing | `/sandbox/pricing` | `exact-native-overlap` | Public front-end<br>`/pricing` | — | 1 |
| Rendered | Home | Home | `/sandbox` | `ambiguous-native-candidate` | App Shell, Public front-end, Tech<br>`/`<br>`/`<br>`/` | — | 1 |
| Rendered | Home | Inbox | `/sandbox/inbox` | `authoritative-handoff` | Chat<br>`/chat` | — | 1 |
| Rendered | Home | Schedule | `/projects/schedule` | `workspace-native` | Projects<br>`/projects/schedule` | — | 1 |
| Rendered | Home | Tasks | `/projects/tasks` | `workspace-native` | Projects<br>`/projects/tasks` | — | 1 |
| Rendered | Legal & Compliance | Compliance | `/legal/compliance` | `workspace-native` | Legal<br>`/legal/compliance` | — | 1 |
| Rendered | Legal & Compliance | Contracts | `/legal/contracts` | `workspace-native` | Legal<br>`/legal/contracts` | — | 1 |
| Rendered | Legal & Compliance | Cookies | `/sandbox/cookies` | `exact-native-overlap` | Public front-end<br>`/cookies` | — | 1 |
| Rendered | Legal & Compliance | IP | `/legal/intellectual-property` | `workspace-native` | Legal<br>`/legal/intellectual-property` | — | 1 |
| Rendered | Legal & Compliance | Litigation | `/legal/litigation` | `workspace-native` | Legal<br>`/legal/litigation` | — | 1 |
| Rendered | Legal & Compliance | PA License | `/tools/driver-license-renewal` | `workspace-native` | App Shell<br>`/tools/driver-license-renewal` | — | 1 |
| Rendered | Legal & Compliance | Privacy | `/sandbox/privacy` | `exact-native-overlap` | Public front-end<br>`/privacy` | — | 1 |
| Rendered | Legal & Compliance | Security | `/sandbox/security` | `exact-native-overlap` | Public front-end<br>`/security` | — | 1 |
| Rendered | Legal & Compliance | Terms | `/sandbox/terms` | `exact-native-overlap` | Public front-end<br>`/terms` | — | 1 |
| Rendered | Marketing | Ads | `/sandbox/ads-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Marketing | Analytics | `/sandbox/analytics/overview` | `ambiguous-native-candidate` | CRM, CRM<br>`/crm/admin/analytics`<br>`/crm/decks/analytics` | — | 2 |
| Rendered | Marketing | CMS | `/sandbox/cms` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | Marketing | Copywriting | `/sandbox/copywriting` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Marketing | Direct Mail | `/creative/direct-mail` | `workspace-native` | Creative<br>`/creative/direct-mail` | `direct-mail`<br>ports 4515 | 1 |
| Rendered | Marketing | Email | `/sandbox/email-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Marketing | Landers | `/sandbox/lander-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Marketing | Lists | `/sandbox/list-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Marketing | Social | `/sandbox/social-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Marketing | Social Accounts | `/creative/social-account-ops` | `workspace-native` | Creative<br>`/creative/social-account-ops` | `social-accounts`<br>ports 4533 | 1 |
| Rendered | Operations | Agents | `/sandbox/agents` | `ambiguous-native-candidate` | Tech, Tech, Tech<br>`/tech/agents/availability`<br>`/tech/agents/commissions`<br>`/tech/agents/directory` | — | 2 |
| Rendered | Operations | Airtable CRM Sync | `/sandbox/tools/airtable-crm-sync` | `ambiguous-native-candidate` | App Shell<br>`/tools/data-operations/airtable` | `airtable-crm-sync`<br>ports 4508 | 1 |
| Rendered | Operations | Automations | `/sandbox/tools/workflow-builder` | `exact-native-overlap` | App Shell<br>`/tools/workflow-builder` | `workflow-builder`<br>ports 4540 | 2 |
| Rendered | Operations | CRM | `/sandbox/crm` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | Operations | Event Management | `/sandbox/tools/event-management` | `inferred-native-candidate` | App Shell<br>`/tools` | `event-management`<br>ports 4505 | 1 |
| Rendered | Operations | Meetings | `/sandbox/meetings` | `ambiguous-native-candidate` | Projects<br>`/projects/workload/meetings` | — | 2 |
| Rendered | Operations | Product | `/product/overview` | `workspace-native` | Product<br>`/product/overview` | — | 1 |
| Rendered | Operations | Projects | `/projects/manager` | `workspace-native` | Projects<br>`/projects/manager` | — | 1 |
| Rendered | Operations | Team | `/sandbox/team-management` | `inferred-native-candidate` | App Shell<br>`/team` | — | 2 |
| Rendered | Operations | Team Chat | `/sandbox/chat` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Rendered | People | Agents | `/sandbox/agents` | `ambiguous-native-candidate` | Tech, Tech, Tech<br>`/tech/agents/availability`<br>`/tech/agents/commissions`<br>`/tech/agents/directory` | — | 2 |
| Rendered | People | Benefits | `/sandbox/benefits` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | People | Hiring Signals | `/sandbox/tools/hiring-signal-monitor` | `sandbox-only` | Sandbox | `hiring-signal-monitor`<br>ports 4519 | 1 |
| Rendered | People | Labor | `/sandbox/labor` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | People | Meetings | `/sandbox/meetings` | `ambiguous-native-candidate` | Projects<br>`/projects/workload/meetings` | — | 2 |
| Rendered | People | Onboarding | `/sandbox/onboarding` | `exact-native-overlap` | App Shell<br>`/onboarding` | — | 1 |
| Rendered | People | Recruiting | `/sandbox/recruiting` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Rendered | People | Roles | `/sandbox/operations/hr/roles` | `sandbox-only` | Sandbox | — | 1 |
| Rendered | People | Team | `/sandbox/team-management` | `inferred-native-candidate` | App Shell<br>`/team` | — | 2 |
| Rendered | Product Supply | Catalog | `/product/catalog/sample` | `workspace-native` | Product<br>`/product/catalog/:id` | — | 1 |
| Rendered | Product Supply | Factory | `/product/factories/sample` | `workspace-native` | Product<br>`/product/factories/:id` | — | 1 |
| Rendered | Product Supply | Lending | `/product/lending` | `workspace-native` | Product<br>`/product/lending` | — | 1 |
| Rendered | Product Supply | Management | `/product/management` | `workspace-native` | Product<br>`/product/management` | — | 1 |
| Rendered | Product Supply | Retail | `/product/retail-locations/sample` | `workspace-native` | Product<br>`/product/retail-locations/:id` | — | 1 |
| Rendered | Product Supply | Shipments | `/product/shipments/sample` | `workspace-native` | Product<br>`/product/shipments/:id` | — | 1 |
| Rendered | Product Supply | SKU | `/product/sku/sample` | `workspace-native` | Product<br>`/product/sku/:id` | — | 1 |
| Rendered | Product Supply | Warehouse | `/product/warehouses/sample` | `workspace-native` | Product<br>`/product/warehouses/:id` | — | 1 |
| Rendered | Sales | Accountability | `/sandbox/sales/accountability` | `authoritative-handoff` | CRM<br>`/crm/sales/accountability` | — | 1 |
| Rendered | Sales | Auto-Meet | `/sandbox/tools/auto-meet` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `auto-meet`<br>ports 4545 | 1 |
| Rendered | Sales | Companies | `/sandbox/companies` | `inferred-native-candidate` | CRM<br>`/crm/companies` | — | 1 |
| Rendered | Sales | Contacts | `/sandbox/contacts` | `authoritative-handoff` | CRM<br>`/crm/contacts` | — | 1 |
| Rendered | Sales | Deals | `/sandbox/deals` | `ambiguous-native-candidate` | Projects, Projects<br>`/projects/operations/deals`<br>`/projects/team/deals` | — | 1 |
| Rendered | Sales | Lead Scoring | `/sandbox/tools/lead-scoring` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `lead-scoring`<br>ports 4522 | 1 |
| Rendered | Sales | Management | `/sandbox/sales/management` | `authoritative-handoff` | CRM<br>`/crm/sales/management` | — | 1 |
| Rendered | Sales | Pipeline | `/sandbox/sales/pipeline` | `authoritative-handoff` | CRM<br>`/crm/sales/pipeline` | — | 1 |
| Rendered | Sales | Research | `/sandbox/research/overview` | `authoritative-handoff` | CRM<br>`/crm/research/overview` | — | 1 |
| Rendered | Sales | Sales | `/sandbox/sales` | `authoritative-handoff` | CRM<br>`/crm/sales` | — | 1 |
| Rendered | Utilities | Activity | `/sandbox/activity-log` | `ambiguous-native-candidate` | Finance<br>`/finance/log` | — | 1 |
| Rendered | Utilities | Macros | `/sandbox/tools/macro-recorder` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `macro-recorder`<br>ports 4523 | 1 |
| Rendered | Utilities | Prototype Library | `/sandbox/tools/prototype-library` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `prototype-library`<br>ports 4526 | 1 |
| Rendered | Utilities | Responsive QA Lab | `/sandbox/tools/responsive-qa-lab` | `sandbox-only` | Sandbox | — | 1 |
| Rendered | Utilities | Screen Record | `/sandbox/tools/screen-recording` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `screen-recording`<br>ports 4529 | 1 |
| Rendered | Utilities | Shortcuts | `/sandbox/tools/short-key` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `short-key`<br>ports 4532 | 1 |
| Rendered | Utilities | Task Log | `/sandbox/task-log` | `exact-native-overlap` | Projects<br>`/task-log` | — | 1 |
| Rendered | Utilities | Tech Debt | `/sandbox/tech/debt` | `exact-native-overlap` | Tech<br>`/tech/debt` | — | 1 |
| Rendered | Utilities | Time Log | `/sandbox/time-log` | `authoritative-handoff` | Sandbox<br>`/sandbox/timelog` | — | 1 |
| Rendered | Utilities | Trigger Links | `/sandbox/tools/trigger-links` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `trigger-links`<br>ports 4535 | 1 |
| Rendered | Utilities | Utilities Status | `/sandbox/tools/utilities-status` | `ambiguous-native-candidate` | App Shell, Public front-end<br>`/tools`<br>`/status` | `utilities-status`<br>ports 4537 | 1 |
| Rendered | Utilities | View Options | `/sandbox/view-settings` | `ambiguous-native-candidate` | CRM<br>`/crm/settings` | — | 1 |
| Rendered | Utilities | WCAG Audit | `/sandbox/tools/tokeneyesyou-com` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `tokeneyesyou-com`<br>ports 4534 | 1 |
| Workbench projection | Creative Tools | AI Studio | `/sandbox/tools/ai-studio` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `ai-studio`<br>ports 4507 | 1 |
| Workbench projection | Creative Tools | Camera | `/sandbox/tools/camera` | `inferred-native-candidate` | App Shell<br>`/tools` | `camera`<br>ports 4509 | 1 |
| Workbench projection | Creative Tools | Character Studio | `/sandbox/tools/characters` | `inferred-native-candidate` | App Shell<br>`/tools` | `characters`<br>ports 4510 | 1 |
| Workbench projection | Creative Tools | Characters | `/sandbox/tools/metahuman-studio` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `metahuman-studio`<br>ports 4524 | 1 |
| Workbench projection | Creative Tools | Creative Builder | `/creative/studios/creative-builder` | `workspace-native` | Creative<br>`/creative/studios/creative-builder` | `creative-builder`<br>ports 4511 | 1 |
| Workbench projection | Creative Tools | Creative Hub | `/creative` | `workspace-native` | Creative<br>`/creative` | — | 1 |
| Workbench projection | Creative Tools | Design | `/sandbox/design-system` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Creative Tools | Hook Test | `/creative/studios/hook-test` | `workspace-native` | Creative<br>`/creative/studios/hook-test` | `hook-test`<br>ports 4520 | 1 |
| Workbench projection | Creative Tools | Library | `/sandbox/library` | `exact-native-overlap` | Projects<br>`/library` | — | 1 |
| Workbench projection | Creative Tools | Media Organizer | `/tools/media-organizer` | `workspace-native` | App Shell<br>`/tools/media-organizer` | — | 1 |
| Workbench projection | Creative Tools | Space Man | `/sandbox/tools/space-man` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `space-man`<br>ports 4543 | 1 |
| Workbench projection | Creative Tools | Video | `/sandbox/tools/video-editor` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `video-editor`<br>ports 4538 | 1 |
| Workbench projection | Creative Tools | Voice | `/sandbox/tools/voice-assistant` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `voice-assistant`<br>ports 4539 | 1 |
| Workbench projection | Creative Tools | World Builder | `/sandbox/tools/world-builder` | `inferred-native-candidate` | App Shell<br>`/tools/workflow-builder` | `world-builder`<br>ports 4541 | 1 |
| Workbench projection | Dashboards | Biz | `/sandbox/dashboard/biz` | `sandbox-only` | Sandbox | — | 1 |
| Workbench projection | Dashboards | Client | `/sandbox/dashboard/client` | `authoritative-handoff` | Customer Success<br>`/success/portal` | — | 1 |
| Workbench projection | Dashboards | Dashboard | `/sandbox/dashboard` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | Dashboards | Finance | `/sandbox/dashboard/finance` | `authoritative-handoff` | Finance<br>`/finance` | — | 1 |
| Workbench projection | Dashboards | Marketing | `/sandbox/dashboard/marketing` | `authoritative-handoff` | Creative<br>`/creative/marketing` | — | 1 |
| Workbench projection | Dashboards | Product | `/product` | `workspace-native` | Product<br>`/product` | — | 1 |
| Workbench projection | Dashboards | Sales | `/sandbox/dashboard/sales` | `ambiguous-native-candidate` | CRM, CRM, CRM<br>`/crm/sales`<br>`/crm/sales-dashboard`<br>`/crm/sales/management` | — | 1 |
| Workbench projection | Dashboards | Team | `/sandbox/dashboard/team` | `authoritative-handoff` | Projects<br>`/projects/team/dashboard` | — | 1 |
| Workbench projection | Data & Analytics | Analytics | `/sandbox/analytics/overview` | `ambiguous-native-candidate` | CRM, CRM<br>`/crm/admin/analytics`<br>`/crm/decks/analytics` | — | 2 |
| Workbench projection | Data & Analytics | Data Room | `/sandbox/data-room` | `ambiguous-native-candidate` | Projects, Creative<br>`/projects/data`<br>`/creative/data` | — | 1 |
| Workbench projection | Data & Analytics | Info | `/sandbox/info/overview` | `sandbox-only` | Sandbox | — | 1 |
| Workbench projection | Data & Analytics | Locations | `/sandbox/stats/locations` | `sandbox-only` | Sandbox | — | 1 |
| Workbench projection | Data & Analytics | Metrics | `/sandbox/metrics` | `inferred-native-candidate` | Product<br>`/product/metrics` | — | 1 |
| Workbench projection | Data & Analytics | Overview | `/sandbox/stats/overview` | `sandbox-only` | Sandbox | — | 1 |
| Workbench projection | Data & Analytics | Stats | `/sandbox/giant-stat-base` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | Data & Analytics | Tags | `/sandbox/sales/tag-matrix` | `authoritative-handoff` | CRM<br>`/crm/sales/tag-matrix` | — | 1 |
| Workbench projection | Development | Agent Builder | `/sandbox/tools/agent-builder` | `inferred-native-candidate` | App Shell<br>`/tools/workflow-builder` | `agent-builder`<br>ports 4506 | 1 |
| Workbench projection | Development | Airtable Intake | `/sandbox/tools/airtable-intake` | `ambiguous-native-candidate` | App Shell<br>`/tools/data-operations/airtable` | `airtable-intake`<br>ports 5544 | 1 |
| Workbench projection | Development | CI/CD | `/sandbox/tech/cicd` | `exact-native-overlap` | Tech<br>`/tech/cicd` | — | 1 |
| Workbench projection | Development | Database | `/sandbox/tech/database-management` | `exact-native-overlap` | Tech<br>`/tech/database-management` | — | 1 |
| Workbench projection | Development | Dev Studio | `/sandbox/tools/dev` | `inferred-native-candidate` | App Shell<br>`/tools` | `dev`<br>ports 4514 | 1 |
| Workbench projection | Development | Front-End Builder | `/tools/front-end` | `workspace-native` | App Shell<br>`/tools/front-end` | `front-end`<br>ports 4517 | 1 |
| Workbench projection | Development | IDE | `/sandbox/tech/ide` | `exact-native-overlap` | Tech<br>`/tech/ide` | — | 1 |
| Workbench projection | Development | Integrations | `/sandbox/integrations` | `ambiguous-native-candidate` | Public front-end, CRM, Projects<br>`/integrations-marketplace`<br>`/crm/integrations`<br>`/projects/integrations` | — | 1 |
| Workbench projection | Development | Micro App Kit | `/sandbox/tools/micro-app-template` | `sandbox-only` | Sandbox | `micro-app-template`<br>ports 4525 | 1 |
| Workbench projection | Development | Model Manager | `/tools/model-manager` | `workspace-native` | App Shell<br>`/tools/model-manager` | — | 1 |
| Workbench projection | Development | Server Access | `/sandbox/tools/ubuntu-server-access` | `sandbox-only` | Sandbox | `ubuntu-server-access`<br>ports 4536 | 1 |
| Workbench projection | Development | Tokens | `/sandbox/tech/token-management` | `exact-native-overlap` | Tech<br>`/tech/token-management` | — | 1 |
| Workbench projection | Development | Tool Workbench | `/tools/tool-workbench` | `workspace-native` | App Shell<br>`/tools/tool-workbench` | `tool-workbench`<br>ports 4544 | 1 |
| Workbench projection | Development | Workflows | `/sandbox/tools/workflow-builder` | `exact-native-overlap` | App Shell<br>`/tools/workflow-builder` | `workflow-builder`<br>ports 4540 | 2 |
| Workbench projection | Finance | Bank Accounts | `/sandbox/bank-accounts` | `ambiguous-native-candidate` | Finance<br>`/finance/accounts` | — | 1 |
| Workbench projection | Finance | Cards | `/sandbox/card-management` | `inferred-native-candidate` | Finance<br>`/finance/card-management` | — | 1 |
| Workbench projection | Finance | Crypto Analyzer | `/finance/tools/crypto-analyzer` | `workspace-native` | Finance<br>`/finance/tools/crypto-analyzer` | `crypto-analyzer`<br>ports 4512 | 1 |
| Workbench projection | Finance | Expenses | `/sandbox/expenses` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | Finance | Finance | `/sandbox/finance` | `authoritative-handoff` | Finance<br>`/finance` | — | 1 |
| Workbench projection | Finance | FX & Commodities | `/finance/tools/currency-commodities` | `workspace-native` | Finance<br>`/finance/tools/currency-commodities` | `currency-commodities`<br>ports 4513 | 1 |
| Workbench projection | Finance | Housing Analyzer | `/finance/tools/housing-analyzer` | `workspace-native` | Finance<br>`/finance/tools/housing-analyzer` | `housing-analyzer`<br>ports 4521 | 1 |
| Workbench projection | Finance | Income | `/sandbox/income` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | Finance | Invoices | `/sandbox/invoices` | `inferred-native-candidate` | Finance<br>`/finance/invoices` | — | 1 |
| Workbench projection | Finance | Markets Desk | `/sandbox/tools/currency-commodities-desk` | `sandbox-only` | Sandbox | `currency-commodities`<br>ports 4513 | 1 |
| Workbench projection | Finance | Offers | `/sandbox/offers` | `ambiguous-native-candidate` | CRM, Product, Product<br>`/crm/offers`<br>`/product/offers`<br>`/product/offers/create` | — | 1 |
| Workbench projection | Finance | Pricing | `/sandbox/pricing` | `exact-native-overlap` | Public front-end<br>`/pricing` | — | 1 |
| Workbench projection | Home | Home | `/sandbox` | `ambiguous-native-candidate` | App Shell, Public front-end, Tech<br>`/`<br>`/`<br>`/` | — | 1 |
| Workbench projection | Home | Inbox | `/sandbox/inbox` | `authoritative-handoff` | Chat<br>`/chat` | — | 1 |
| Workbench projection | Home | Schedule | `/projects/schedule` | `workspace-native` | Projects<br>`/projects/schedule` | — | 1 |
| Workbench projection | Home | Tasks | `/projects/tasks` | `workspace-native` | Projects<br>`/projects/tasks` | — | 1 |
| Workbench projection | Legal & Compliance | Compliance | `/legal/compliance` | `workspace-native` | Legal<br>`/legal/compliance` | — | 1 |
| Workbench projection | Legal & Compliance | Contracts | `/legal/contracts` | `workspace-native` | Legal<br>`/legal/contracts` | — | 1 |
| Workbench projection | Legal & Compliance | Cookies | `/sandbox/cookies` | `exact-native-overlap` | Public front-end<br>`/cookies` | — | 1 |
| Workbench projection | Legal & Compliance | IP | `/legal/intellectual-property` | `workspace-native` | Legal<br>`/legal/intellectual-property` | — | 1 |
| Workbench projection | Legal & Compliance | Litigation | `/legal/litigation` | `workspace-native` | Legal<br>`/legal/litigation` | — | 1 |
| Workbench projection | Legal & Compliance | PA License | `/tools/driver-license-renewal` | `workspace-native` | App Shell<br>`/tools/driver-license-renewal` | — | 1 |
| Workbench projection | Legal & Compliance | Privacy | `/sandbox/privacy` | `exact-native-overlap` | Public front-end<br>`/privacy` | — | 1 |
| Workbench projection | Legal & Compliance | Security | `/sandbox/security` | `exact-native-overlap` | Public front-end<br>`/security` | — | 1 |
| Workbench projection | Legal & Compliance | Terms | `/sandbox/terms` | `exact-native-overlap` | Public front-end<br>`/terms` | — | 1 |
| Workbench projection | Marketing | Ads | `/sandbox/ads-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Marketing | Analytics | `/sandbox/analytics/overview` | `ambiguous-native-candidate` | CRM, CRM<br>`/crm/admin/analytics`<br>`/crm/decks/analytics` | — | 2 |
| Workbench projection | Marketing | CMS | `/sandbox/cms` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | Marketing | Copywriting | `/sandbox/copywriting` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Marketing | Direct Mail | `/creative/direct-mail` | `workspace-native` | Creative<br>`/creative/direct-mail` | `direct-mail`<br>ports 4515 | 1 |
| Workbench projection | Marketing | Email | `/sandbox/email-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Marketing | Landers | `/sandbox/lander-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Marketing | Lists | `/sandbox/list-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Marketing | Social | `/sandbox/social-manager` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Marketing | Social Accounts | `/creative/social-account-ops` | `workspace-native` | Creative<br>`/creative/social-account-ops` | `social-accounts`<br>ports 4533 | 1 |
| Workbench projection | Operations | Agents | `/sandbox/agents` | `ambiguous-native-candidate` | Tech, Tech, Tech<br>`/tech/agents/availability`<br>`/tech/agents/commissions`<br>`/tech/agents/directory` | — | 2 |
| Workbench projection | Operations | Airtable CRM Sync | `/sandbox/tools/airtable-crm-sync` | `ambiguous-native-candidate` | App Shell<br>`/tools/data-operations/airtable` | `airtable-crm-sync`<br>ports 4508 | 1 |
| Workbench projection | Operations | Automations | `/sandbox/tools/workflow-builder` | `exact-native-overlap` | App Shell<br>`/tools/workflow-builder` | `workflow-builder`<br>ports 4540 | 2 |
| Workbench projection | Operations | CRM | `/sandbox/crm` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | Operations | Event Management | `/sandbox/tools/event-management` | `inferred-native-candidate` | App Shell<br>`/tools` | `event-management`<br>ports 4505 | 1 |
| Workbench projection | Operations | Meetings | `/sandbox/meetings` | `ambiguous-native-candidate` | Projects<br>`/projects/workload/meetings` | — | 2 |
| Workbench projection | Operations | Product | `/product/overview` | `workspace-native` | Product<br>`/product/overview` | — | 1 |
| Workbench projection | Operations | Projects | `/projects/manager` | `workspace-native` | Projects<br>`/projects/manager` | — | 1 |
| Workbench projection | Operations | Team | `/sandbox/team-management` | `inferred-native-candidate` | App Shell<br>`/team` | — | 2 |
| Workbench projection | Operations | Team Chat | `/sandbox/chat` | `sandbox-route-no-crosswalk` | App Shell<br>`/sandbox/:path*` | — | 1 |
| Workbench projection | People | Agents | `/sandbox/agents` | `ambiguous-native-candidate` | Tech, Tech, Tech<br>`/tech/agents/availability`<br>`/tech/agents/commissions`<br>`/tech/agents/directory` | — | 2 |
| Workbench projection | People | Benefits | `/sandbox/benefits` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | People | Hiring Signals | `/sandbox/tools/hiring-signal-monitor` | `sandbox-only` | Sandbox | `hiring-signal-monitor`<br>ports 4519 | 1 |
| Workbench projection | People | Labor | `/sandbox/labor` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | People | Meetings | `/sandbox/meetings` | `ambiguous-native-candidate` | Projects<br>`/projects/workload/meetings` | — | 2 |
| Workbench projection | People | Onboarding | `/sandbox/onboarding` | `exact-native-overlap` | App Shell<br>`/onboarding` | — | 1 |
| Workbench projection | People | Recruiting | `/sandbox/recruiting` | `sandbox-only` | App Shell, Sandbox | — | 1 |
| Workbench projection | People | Roles | `/sandbox/operations/hr/roles` | `sandbox-only` | Sandbox | — | 1 |
| Workbench projection | People | Team | `/sandbox/team-management` | `inferred-native-candidate` | App Shell<br>`/team` | — | 2 |
| Workbench projection | Product Supply | Catalog | `/product/catalog/sample` | `workspace-native` | Product<br>`/product/catalog/:id` | — | 1 |
| Workbench projection | Product Supply | Factory | `/product/factories/sample` | `workspace-native` | Product<br>`/product/factories/:id` | — | 1 |
| Workbench projection | Product Supply | Lending | `/product/lending` | `workspace-native` | Product<br>`/product/lending` | — | 1 |
| Workbench projection | Product Supply | Management | `/product/management` | `workspace-native` | Product<br>`/product/management` | — | 1 |
| Workbench projection | Product Supply | Retail | `/product/retail-locations/sample` | `workspace-native` | Product<br>`/product/retail-locations/:id` | — | 1 |
| Workbench projection | Product Supply | Shipments | `/product/shipments/sample` | `workspace-native` | Product<br>`/product/shipments/:id` | — | 1 |
| Workbench projection | Product Supply | SKU | `/product/sku/sample` | `workspace-native` | Product<br>`/product/sku/:id` | — | 1 |
| Workbench projection | Product Supply | Warehouse | `/product/warehouses/sample` | `workspace-native` | Product<br>`/product/warehouses/:id` | — | 1 |
| Workbench projection | Sales | Accountability | `/sandbox/sales/accountability` | `authoritative-handoff` | CRM<br>`/crm/sales/accountability` | — | 1 |
| Workbench projection | Sales | Auto-Meet | `/sandbox/tools/auto-meet` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `auto-meet`<br>ports 4545 | 1 |
| Workbench projection | Sales | Companies | `/sandbox/companies` | `inferred-native-candidate` | CRM<br>`/crm/companies` | — | 1 |
| Workbench projection | Sales | Contacts | `/sandbox/contacts` | `authoritative-handoff` | CRM<br>`/crm/contacts` | — | 1 |
| Workbench projection | Sales | Deals | `/sandbox/deals` | `ambiguous-native-candidate` | Projects, Projects<br>`/projects/operations/deals`<br>`/projects/team/deals` | — | 1 |
| Workbench projection | Sales | Lead Scoring | `/sandbox/tools/lead-scoring` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `lead-scoring`<br>ports 4522 | 1 |
| Workbench projection | Sales | Management | `/sandbox/sales/management` | `authoritative-handoff` | CRM<br>`/crm/sales/management` | — | 1 |
| Workbench projection | Sales | Pipeline | `/sandbox/sales/pipeline` | `authoritative-handoff` | CRM<br>`/crm/sales/pipeline` | — | 1 |
| Workbench projection | Sales | Research | `/sandbox/research/overview` | `authoritative-handoff` | CRM<br>`/crm/research/overview` | — | 1 |
| Workbench projection | Sales | Sales | `/sandbox/sales` | `authoritative-handoff` | CRM<br>`/crm/sales` | — | 1 |
| Workbench projection | Utilities | Activity | `/sandbox/activity-log` | `ambiguous-native-candidate` | Finance<br>`/finance/log` | — | 1 |
| Workbench projection | Utilities | Macros | `/sandbox/tools/macro-recorder` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `macro-recorder`<br>ports 4523 | 1 |
| Workbench projection | Utilities | Prototype Library | `/sandbox/tools/prototype-library` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `prototype-library`<br>ports 4526 | 1 |
| Workbench projection | Utilities | Responsive QA Lab | `/sandbox/tools/responsive-qa-lab` | `sandbox-only` | Sandbox | — | 1 |
| Workbench projection | Utilities | Screen Record | `/sandbox/tools/screen-recording` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `screen-recording`<br>ports 4529 | 1 |
| Workbench projection | Utilities | Shortcuts | `/sandbox/tools/short-key` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `short-key`<br>ports 4532 | 1 |
| Workbench projection | Utilities | Task Log | `/sandbox/task-log` | `exact-native-overlap` | Projects<br>`/task-log` | — | 1 |
| Workbench projection | Utilities | Tech Debt | `/sandbox/tech/debt` | `exact-native-overlap` | Tech<br>`/tech/debt` | — | 1 |
| Workbench projection | Utilities | Time Log | `/sandbox/time-log` | `authoritative-handoff` | Sandbox<br>`/sandbox/timelog` | — | 1 |
| Workbench projection | Utilities | Trigger Links | `/sandbox/tools/trigger-links` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `trigger-links`<br>ports 4535 | 1 |
| Workbench projection | Utilities | Utilities Status | `/sandbox/tools/utilities-status` | `ambiguous-native-candidate` | App Shell, Public front-end<br>`/tools`<br>`/status` | `utilities-status`<br>ports 4537 | 1 |
| Workbench projection | Utilities | View Options | `/sandbox/view-settings` | `ambiguous-native-candidate` | CRM<br>`/crm/settings` | — | 1 |
| Workbench projection | Utilities | WCAG Audit | `/sandbox/tools/tokeneyesyou-com` | `ambiguous-native-candidate` | App Shell<br>`/tools` | `tokeneyesyou-com`<br>ports 4534 | 1 |

## Logical tool-route inventory

| Surface | Route | Page kind | State | Catalog placements | Sandbox ownership mapping |
| --- | --- | --- | --- | ---: | --- |
| App Shell | `/tools` | `canonical` | `ready` | 0 | — |
| App Shell | `/tools/data-operations/airtable` | `canonical` | `internal` | 0 | — |
| App Shell | `/tools/design-system` | `canonical` | `ready` | 0 | — |
| App Shell | `/tools/driver-license-renewal` | `canonical` | `ready` | 2 | — |
| App Shell | `/tools/front-end` | `canonical` | `preview` | 2 | — |
| App Shell | `/tools/front-end/imports` | `canonical` | `preview` | 0 | — |
| App Shell | `/tools/front-end/previews/:id` | `canonical` | `preview` | 0 | — |
| App Shell | `/tools/front-end/templates` | `canonical` | `preview` | 0 | — |
| App Shell | `/tools/media-organizer` | `canonical` | `ready` | 2 | — |
| App Shell | `/tools/model-manager` | `canonical` | `ready` | 2 | — |
| App Shell | `/tools/routes` | `canonical` | `ready` | 0 | — |
| App Shell | `/tools/tool-workbench` | `canonical` | `ready` | 2 | — |
| App Shell | `/tools/workflow-builder` | `canonical` | `ready` | 0 | — |
| Finance | `/finance/tools/crypto-analyzer` | `compat-redirect` | `redirect` | 2 | — |
| Finance | `/finance/tools/currency-commodities` | `compat-redirect` | `redirect` | 2 | — |
| Finance | `/finance/tools/housing-analyzer` | `compat-redirect` | `redirect` | 2 | — |
| Product | `/product/tools/ads-manager` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/agentic-builder` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/automations-manager` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/lander-manager` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/list-manager` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/post-manager` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/workflow-builder` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/workflow-logs` | `compat-redirect` | `redirect` | 0 | — |
| Product | `/product/tools/workflows` | `compat-redirect` | `redirect` | 0 | — |
| Sandbox | `/sandbox/product/tools/ads-manager` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/ads-manager` |
| Sandbox | `/sandbox/product/tools/agentic-builder` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/agentic-builder` |
| Sandbox | `/sandbox/product/tools/automations-manager` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/automations-manager` |
| Sandbox | `/sandbox/product/tools/lander-manager` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/lander-manager` |
| Sandbox | `/sandbox/product/tools/list-manager` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/list-manager` |
| Sandbox | `/sandbox/product/tools/post-manager` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/post-manager` |
| Sandbox | `/sandbox/product/tools/workflow-builder` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/workflow-builder` |
| Sandbox | `/sandbox/product/tools/workflow-logs` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/workflow-logs` |
| Sandbox | `/sandbox/product/tools/workflows` | `canonical` | `internal` | 0 | `exact-native-path`<br>Product: `/product/tools/workflows` |
| Sandbox | `/sandbox/tools` | `implemented-uncontracted` | `internal` | 0 | `exact-native-path`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/agent-builder` | `canonical` | `internal` | 2 | `likely-semantic-match`<br>App Shell: `/tools/workflow-builder` |
| Sandbox | `/sandbox/tools/ai-studio` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/airtable-crm-sync` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools/data-operations/airtable` |
| Sandbox | `/sandbox/tools/airtable-intake` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools/data-operations/airtable` |
| Sandbox | `/sandbox/tools/auto-meet` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/camera` | `canonical` | `internal` | 2 | `likely-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/characters` | `canonical` | `internal` | 2 | `likely-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/creative-builder` | `implemented-uncontracted` | `internal` | 0 | `ambiguous-semantic-match`<br>App Shell: `/tools/workflow-builder`<br>Creative: `/creative/audiences/builder`<br>Creative: `/creative/studios/creative-builder` |
| Sandbox | `/sandbox/tools/crypto-analyzer` | `canonical` | `internal` | 0 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/currency-commodities-desk` | `canonical` | `internal` | 2 | `sandbox-only` |
| Sandbox | `/sandbox/tools/dev` | `canonical` | `internal` | 2 | `likely-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/event-management` | `canonical` | `internal` | 2 | `likely-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/hiring-signal-monitor` | `canonical` | `internal` | 2 | `sandbox-only` |
| Sandbox | `/sandbox/tools/housing-analyzer` | `canonical` | `internal` | 0 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/lead-scoring` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/macro-recorder` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/metahuman-studio` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/micro-app-template` | `canonical` | `internal` | 2 | `sandbox-only` |
| Sandbox | `/sandbox/tools/prototype-library` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/responsive-qa-lab` | `canonical` | `internal` | 2 | `sandbox-only` |
| Sandbox | `/sandbox/tools/screen-recording` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/short-key` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/social-accounts` | `canonical` | `internal` | 0 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/space-man` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/tokeneyesyou-com` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/trigger-links` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/ubuntu-server-access` | `canonical` | `internal` | 2 | `sandbox-only` |
| Sandbox | `/sandbox/tools/utilities-status` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools`<br>Public front-end: `/status` |
| Sandbox | `/sandbox/tools/video-editor` | `implemented-uncontracted` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/voice-assistant` | `canonical` | `internal` | 2 | `ambiguous-semantic-match`<br>App Shell: `/tools` |
| Sandbox | `/sandbox/tools/workflow-builder` | `canonical` | `internal` | 4 | `exact-native-path`<br>App Shell: `/tools/workflow-builder` |
| Sandbox | `/sandbox/tools/world-builder` | `canonical` | `internal` | 2 | `likely-semantic-match`<br>App Shell: `/tools/workflow-builder` |

## Root `tool/` provenance/container alignment

The generator check reports 41 generated tool folders and 3 bespoke folders with no source drift. The bespoke folder count is 3, while the registry has 4 bespoke containers because `prototype-previews` owns two containers.

| Port | Tool slug | Container | Registry type | Catalog references | Tool-route references |
| ---: | --- | --- | --- | ---: | ---: |
| 4505 | `event-management` | `event-management-tool` | `bespoke` | 2 | 1 |
| 4506 | `agent-builder` | `agent-builder-tool` | `generated` | 2 | 1 |
| 4507 | `ai-studio` | `ai-studio-tool` | `generated` | 2 | 1 |
| 4508 | `airtable-crm-sync` | `airtable-crm-sync-tool` | `generated` | 2 | 1 |
| 4509 | `camera` | `camera-tool` | `generated` | 2 | 1 |
| 4510 | `characters` | `characters-tool` | `generated` | 2 | 1 |
| 4511 | `creative-builder` | `creative-builder-tool` | `generated` | 2 | 1 |
| 4512 | `crypto-analyzer` | `crypto-analyzer-tool` | `generated` | 2 | 2 |
| 4513 | `currency-commodities` | `currency-commodities-tool` | `generated` | 4 | 2 |
| 4514 | `dev` | `dev-tool` | `generated` | 2 | 1 |
| 4515 | `direct-mail` | `direct-mail-tool` | `generated` | 2 | 0 |
| 4516 | `finance` | `finance-tool` | `generated` | 0 | 0 |
| 4517 | `front-end` | `front-end-tool` | `generated` | 2 | 4 |
| 4518 | `game` | `game-tool` | `generated` | 0 | 0 |
| 4519 | `hiring-signal-monitor` | `hiring-signal-monitor-tool` | `generated` | 2 | 1 |
| 4520 | `hook-test` | `hook-test-tool` | `generated` | 2 | 0 |
| 4521 | `housing-analyzer` | `housing-analyzer-tool` | `generated` | 2 | 2 |
| 4522 | `lead-scoring` | `lead-scoring-tool` | `generated` | 2 | 1 |
| 4523 | `macro-recorder` | `macro-recorder-tool` | `generated` | 2 | 1 |
| 4524 | `metahuman-studio` | `metahuman-studio-tool` | `generated` | 2 | 1 |
| 4525 | `micro-app-template` | `micro-app-template-tool` | `generated` | 2 | 1 |
| 4526 | `prototype-library` | `prototype-library-tool` | `generated` | 2 | 1 |
| 4527 | `roadmap` | `roadmap-tool` | `generated` | 0 | 0 |
| 4528 | `sandbox-apps` | `sandbox-apps-tool` | `generated` | 0 | 0 |
| 4529 | `screen-recording` | `screen-recording-tool` | `generated` | 2 | 1 |
| 4530 | `resolve-cli` | `resolve-cli-tool` | `generated` | 0 | 0 |
| 4531 | `shell-apps` | `shell-apps-tool` | `generated` | 0 | 0 |
| 4532 | `short-key` | `short-key-tool` | `generated` | 2 | 1 |
| 4533 | `social-accounts` | `social-accounts-tool` | `generated` | 2 | 1 |
| 4534 | `tokeneyesyou-com` | `tokeneyesyou-com-tool` | `generated` | 2 | 1 |
| 4535 | `trigger-links` | `trigger-links-tool` | `generated` | 2 | 1 |
| 4536 | `ubuntu-server-access` | `ubuntu-server-access-tool` | `generated` | 2 | 1 |
| 4537 | `utilities-status` | `utilities-status-tool` | `generated` | 2 | 1 |
| 4538 | `video-editor` | `video-editor-tool` | `generated` | 2 | 1 |
| 4539 | `voice-assistant` | `voice-assistant-tool` | `generated` | 2 | 1 |
| 4540 | `workflow-builder` | `workflow-builder-tool` | `generated` | 4 | 2 |
| 4541 | `world-builder` | `world-builder-tool` | `generated` | 2 | 1 |
| 4543 | `space-man` | `space-man-tool` | `generated` | 2 | 1 |
| 4544 | `tool-workbench` | `tool-workbench-tool` | `generated` | 2 | 1 |
| 4545 | `auto-meet` | `auto-meet-tool` | `generated` | 2 | 1 |
| 4546 | `landing-page-design-system-inventory` | `landing-page-design-system-inventory-tool` | `generated` | 0 | 0 |
| 4590 | `airtable-tool-fleet` | `airtable-tool-fleet-tool` | `generated` | 0 | 0 |
| 4610 | `prototype-previews` | `figma-plugin-preview` | `bespoke` | 0 | 0 |
| 4611 | `prototype-previews` | `video-plugin-preview` | `bespoke` | 0 | 0 |
| 5544 | `airtable-intake` | `airtable-intake-review` | `bespoke` | 2 | 1 |

Catalog tool candidates without a configured root container (4): `driver-license-renewal`, `media-organizer`, `model-manager`, `responsive-qa-lab`.

A missing root container is not automatically a defect: native App Shell tools such as Media Organizer and Driver License Renewal can be app-owned rather than provenance-container-owned. The list is a reconciliation aid.

## Repo-operational Tools index

The generated `TOOLS_INDEX.md`/`tools-index.json` family inventories runnable repository utilities, AI function tools, app-local `/tools/*` pages, and Bun scripts. It is separate from the user-facing Tools catalog above.

| Metric | Stored artifact | Current discovery | Status |
| --- | ---: | ---: | --- |
| `cliToolCount` | 698 | 698 | current |
| `aiToolCount` | 20 | 20 | current |
| `aiBaseCount` | 12 | 12 | current |
| `aiSensitiveCount` | 8 | 8 | current |
| `toolAppCount` | 8 | 8 | current |
| `bunScriptCount` | 2166 | 2166 | current |

## Recommended next actions

1. Keep `tool-catalog.ts` as the only authored catalog and preserve the focused import/parity guards for both projections.
2. Keep the generated ownership parity test green so catalog entries, logical routes, category membership, owner evidence, visibility, and redirect evidence cannot drift silently.
3. Decide whether catalog-only tool destinations (especially Responsive QA Lab) need route contracts, implementation routes, or removal.
4. Keep `bun run tools:index:check` in the route-index verification lane so operational catalog drift remains visible.
5. Keep runtime proof separate: if container readiness matters, run a live health sweep against the exact mounted checkout and configured ports.

## Verification record

- App Shell route contract: 16/16 assertions passed in the focused combined test run.
- Root tool compose registry: `bun tool/scripts/generate-tool-compose.mjs --check` passed; 35 generated tools and 3 bespoke folders are source-current.
- Repo-operational index: `bun run tools:index:check` passed with no count drift.
- Tools page style guard is maintained by `ToolsPage.styles.test.ts`; the rendered page no longer applies `overflow-hidden` to its screen root.
- Workflow Builder runtime test could not load `@wa-aas/experience-sdk/react`; this is a dependency-resolution blocker, not proof of route failure.
- No browser/runtime/container health verification was performed.

## Sources

- `apps/app-shell-app/src/app/components/ToolsPage.tsx`
- `apps/app-shell-app/src/app/components/tools/ToolWorkbenchPage.tsx`
- `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`
- `apps/app-shell-app/src/app/tools/page.tsx`
- `.agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv`
- `.agents/reports/data-exports/sandbox-to-app-page-index-2026-07-16.csv`
- `tool/ports.generated.json`
- `tool/README.md`
- `tool/scripts/generate-tool-compose.mjs`
- `scripts/tools/tools-index.mjs`
- `.agents/reports/data-exports/tools-index.json`
