# Tools Index

Generated 2026-07-05 from the two tool sources of truth:

- **Tools page catalog** (what the launchpad Tools button shows): `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`
- **Tool provenance lane** (docs/specs/archives): root `tool/` folder (see `tool/README.md`)

Surface kinds on the Tools page: **workspace** = `href` entry linking a native app/subapp route; **sandbox** = `path` entry opening under `/sandbox` (labelled "Tools carryover" in the UI). Related checklist: `.agents/Scrolls/checklists/tool-folder-launchpad-integration-checklist-2026-07-04.md` (Round 5 added the four entries marked *new 2026-07-05*).

## Tools page catalog (13 categories)

### Home
| Tool | Destination | Surface |
| --- | --- | --- |
| Home | `/sandbox/` | sandbox |
| Inbox | `/sandbox/inbox` | sandbox |
| Tasks | `/projects/tasks` | workspace |
| Schedule | `/projects/schedule` | workspace |

### Dashboards
| Tool | Destination | Surface |
| --- | --- | --- |
| Dashboard | `/sandbox/dashboard` | sandbox |
| Biz | `/sandbox/dashboard/biz` | sandbox |
| Sales | `/sandbox/dashboard/sales` | sandbox |
| Marketing | `/sandbox/dashboard/marketing` | sandbox |
| Finance | `/sandbox/dashboard/finance` | sandbox |
| Team | `/sandbox/dashboard/team` | sandbox |
| Product | `/product` | workspace |
| Client | `/sandbox/dashboard/client` | sandbox |

### Sales
| Tool | Destination | Surface |
| --- | --- | --- |
| Sales | `/sandbox/sales` | sandbox |
| Deals | `/sandbox/deals` | sandbox |
| Contacts | `/sandbox/contacts` | sandbox |
| Companies | `/sandbox/companies` | sandbox |
| Pipeline | `/sandbox/sales/pipeline` | sandbox |
| Management | `/sandbox/sales/management` | sandbox |
| Accountability | `/sandbox/sales/accountability` | sandbox |
| Research | `/sandbox/research/overview` | sandbox |
| Lead Scoring | `/sandbox/tools/lead-scoring` | sandbox |

### Marketing
| Tool | Destination | Surface |
| --- | --- | --- |
| Ads | `/sandbox/ads-manager` | sandbox |
| Social | `/sandbox/social-manager` | sandbox |
| Email | `/sandbox/email-manager` | sandbox |
| Landers | `/sandbox/lander-manager` | sandbox |
| Lists | `/sandbox/list-manager` | sandbox |
| Copywriting | `/sandbox/copywriting` | sandbox |
| CMS | `/sandbox/cms` | sandbox |
| Analytics | `/sandbox/analytics/overview` | sandbox |
| Direct Mail | `/creative/direct-mail` | workspace |
| Social Accounts | `/creative/studios/social-account-ops` | workspace |

### Operations
| Tool | Destination | Surface |
| --- | --- | --- |
| Product | `/product/overview` | workspace |
| CRM | `/sandbox/crm` | sandbox |
| Projects | `/projects/manager` | workspace |
| Meetings | `/sandbox/meetings` | sandbox |
| Team | `/sandbox/team-management` | sandbox |
| Agents | `/sandbox/agents` | sandbox |
| Automations | `/sandbox/tools/workflow-builder` | sandbox |
| Team Chat | `/sandbox/chat` | sandbox |
| Event Management *(new 2026-07-05)* | `/sandbox/tools/event-management` | sandbox |
| Airtable CRM Sync *(new 2026-07-05)* | `/sandbox/tools/airtable-crm-sync` | sandbox |

### Finance
| Tool | Destination | Surface |
| --- | --- | --- |
| Finance | `/sandbox/finance` | sandbox |
| Income | `/sandbox/income` | sandbox |
| Expenses | `/sandbox/expenses` | sandbox |
| Invoices | `/sandbox/invoices` | sandbox |
| Cards | `/sandbox/card-management` | sandbox |
| Bank Accounts | `/sandbox/bank-accounts` | sandbox |
| Pricing | `/sandbox/pricing` | sandbox |
| Offers | `/sandbox/offers` | sandbox |
| Markets Desk | `/sandbox/tools/currency-commodities-desk` | sandbox |
| Crypto Analyzer | `/finance/tools/crypto-analyzer` | workspace |
| Housing Analyzer | `/finance/tools/housing-analyzer` | workspace |
| FX & Commodities | `/finance/tools/currency-commodities` | workspace |

### People
| Tool | Destination | Surface |
| --- | --- | --- |
| Team | `/sandbox/team-management` | sandbox |
| Recruiting | `/sandbox/recruiting` | sandbox |
| Labor | `/sandbox/labor` | sandbox |
| Onboarding | `/sandbox/onboarding` | sandbox |
| Benefits | `/sandbox/benefits` | sandbox |
| Roles | `/sandbox/operations/hr/roles` | sandbox |
| Meetings | `/sandbox/meetings` | sandbox |
| Agents | `/sandbox/agents` | sandbox |
| Hiring Signals | `/sandbox/tools/hiring-signal-monitor` | sandbox |

### Creative Tools
| Tool | Destination | Surface |
| --- | --- | --- |
| Creative Hub | `/creative` | workspace |
| Design | `/sandbox/design-system` | sandbox |
| AI Studio | `/sandbox/tools/ai-studio` → `/creative/studios/ai` | sandbox (redirect) |
| Characters | `/sandbox/tools/metahuman-studio` → `/creative/studios/avatar-model` | sandbox (redirect) |
| Video | `/sandbox/tools/video-editor` → `/creative/studios/clip-editor` | sandbox (redirect) |
| Camera | `/sandbox/tools/camera` → `/creative/studios/camera-capture` | sandbox (redirect) |
| Voice | `/sandbox/tools/voice-assistant` → `/creative/studios/voice` | sandbox (redirect) |
| Library | `/sandbox/library` | sandbox |
| World Builder | `/sandbox/tools/world-builder` → `/creative/studios/world-builder` | sandbox (redirect) |
| Character Studio | `/creative/studios/characters` | workspace |
| Hook Test | `/creative/studios/hook-test` | workspace |
| Creative Builder *(new 2026-07-05)* | `/creative/studios/creative-builder` | workspace |

### Development
| Tool | Destination | Surface |
| --- | --- | --- |
| IDE | `/sandbox/tech/ide` | sandbox |
| Dev Studio | `/sandbox/tools/dev` | sandbox |
| Workflows | `/sandbox/tools/workflow-builder` | sandbox |
| Agent Builder | `/sandbox/tools/agent-builder` | sandbox |
| Integrations | `/sandbox/integrations` | sandbox |
| Database | `/sandbox/tech/database-management` | sandbox |
| Tokens | `/sandbox/tech/token-management` | sandbox |
| CI/CD | `/sandbox/tech/cicd` | sandbox |
| Micro App Kit | `/sandbox/tools/micro-app-template` | sandbox |
| Server Access | `/sandbox/tools/ubuntu-server-access` | sandbox |
| Front-End Builder | `/tools/front-end` | workspace |
| Airtable Intake *(new 2026-07-05)* | `/sandbox/tools/airtable-intake` | sandbox |

### Data & Analytics
| Tool | Destination | Surface |
| --- | --- | --- |
| Metrics | `/sandbox/metrics` | sandbox |
| Analytics | `/sandbox/analytics/overview` | sandbox |
| Data Room | `/sandbox/data-room` | sandbox |
| Stats | `/sandbox/giant-stat-base` | sandbox |
| Tags | `/sandbox/sales/tag-matrix` | sandbox |
| Info | `/sandbox/info/overview` | sandbox |
| Overview | `/sandbox/stats/overview` | sandbox |
| Locations | `/sandbox/stats/locations` | sandbox |

### Legal & Compliance
| Tool | Destination | Surface |
| --- | --- | --- |
| Contracts | `/legal/contracts` | workspace |
| Compliance | `/legal/compliance` | workspace |
| IP | `/legal/intellectual-property` | workspace |
| Litigation | `/legal/litigation` | workspace |
| Privacy | `/sandbox/privacy` | sandbox |
| Terms | `/sandbox/terms` | sandbox |
| Security | `/sandbox/security` | sandbox |
| Cookies | `/sandbox/cookies` | sandbox |
| PA License | `/tools/driver-license-renewal` | workspace |

### Product Supply
| Tool | Destination | Surface |
| --- | --- | --- |
| Warehouse | `/product/warehouses/sample` | workspace |
| Shipments | `/product/shipments/sample` | workspace |
| Factory | `/product/factories/sample` | workspace |
| Retail | `/product/retail-locations/sample` | workspace |
| SKU | `/product/sku/sample` | workspace |
| Catalog | `/product/catalog/sample` | workspace |
| Management | `/product/management` | workspace |
| Lending | `/product/lending` | workspace |

### Utilities
| Tool | Destination | Surface |
| --- | --- | --- |
| Screen Record | `/sandbox/tools/screen-recording` | sandbox |
| Shortcuts | `/sandbox/tools/short-key` | sandbox |
| Macros | `/sandbox/tools/macro-recorder` | sandbox |
| View Options | `/sandbox/view-settings` | sandbox |
| Task Log | `/sandbox/task-log` | sandbox |
| Time Log | `/sandbox/time-log` | sandbox |
| Activity | `/sandbox/activity-log` | sandbox |
| Tech Debt | `/sandbox/tech/debt` | sandbox |
| Utilities Status | `/sandbox/tools/utilities-status` | sandbox |
| Trigger Links | `/sandbox/tools/trigger-links` | sandbox |
| WCAG Audit | `/sandbox/tools/tokeneyesyou-com` | sandbox |
| Responsive QA Lab | `/sandbox/tools/responsive-qa-lab` | sandbox |
| Prototype Library | `/sandbox/tools/prototype-library` | sandbox |

## `tool/` provenance lane (root folder)

### Tracked per-tool doc folders (TEMPLATE.md frontmatter)

`agent-builder`, `ai-studio`, `airtable-crm-sync`*, `airtable-intake`*, `camera`, `characters`, `creative-builder`, `crypto-analyzer`, `currency-commodities`, `dev`, `direct-mail`, `event-management`, `finance`, `front-end`, `hiring-signal-monitor`, `hook-test`, `housing-analyzer`, `lead-scoring`, `macro-recorder`, `metahuman-studio`, `micro-app-template`, `prototype-library`, `screen-recording`, `short-key`, `social-accounts`, `tokeneyesyou-com`, `trigger-links`, `ubuntu-server-access`, `utilities-status`, `video-editor`, `voice-assistant`, `workflow-builder`, `world-builder`

\* README added 2026-07-05 alongside the new sandbox pages. `event-management/` additionally carries a runnable bundle (`serve.mjs`, `data/seed.json`, `public/`), not just docs.

### Integration spec bundles (tracked)

- `tool/airtable-intake/` — intake runs `appvakb4gwupe2gwo` (8-table event base) and `appbase123-tblcontacts123-viwgrid123` (contacts grid sample); each holds `agent-prompt.md`, `sql/`, `docker/`, `ui/`, `manifest.json`. Rendered at `/sandbox/tools/airtable-intake`.
- `tool/airtable-crm-sync/appzqsjlhgjjgacxx/` — `mapping.json` (13 entity mappings onto `crm_*` tables) + `sql/`. Rendered at `/sandbox/tools/airtable-crm-sync`.
- `tool/event-management/` — self-contained Bun operator app (port 4505, JSON-file state). Documented at `/sandbox/tools/event-management`.

### Gitignored prototype archives (local-only promotion inputs)

`tool/game/`, `tool/roadmap/`, `tool/sandbox-apps/` (data-tools, mobile-device), `tool/shell-apps/` (admin-dashboard, public-frontend), `tool/XX.&4. Creative Manager Plugin - Figma/`, `tool/XX.&5. Creative Management - Plugin - Video/` — browsable in-app via Prototype Library (`/sandbox/tools/prototype-library`); regenerate its index with `bun scripts/tools/generate-prototype-library-index.mjs`.

### Lane meta files

- `tool/README.md` — lane rules (runtime pieces live in the app, not here)
- `tool/TEMPLATE.md` — frontmatter template for new tool doc folders

## Cross-reference gaps (as of 2026-07-05)

- `tool/finance/`, `tool/dev/`, `tool/front-end/` are folder-level docs backing several catalog entries each (finance analyzers, Dev Studio, Front-End Builder) — no 1:1 entry expected.
- Catalog navigation-style entries (dashboards, sales routes, legal pages, product supply) intentionally have no `tool/` folder — the lane only covers tool-style micro-apps.
- `micro-apps/responsive-qa-lab` and `micro-apps/currency-commodities-desk` live canonically at `apps/app-shell-app/src/sandbox/src/micro-apps/`, not in `tool/`.
