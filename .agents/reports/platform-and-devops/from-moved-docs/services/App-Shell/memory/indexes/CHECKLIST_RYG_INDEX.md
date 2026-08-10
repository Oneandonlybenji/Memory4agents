# Checklist RYG Index

> Moved-doc snapshot. Targets have since moved or been deleted; dead links are unlinked plain text. The live RYG index is `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`.

Generated: 2026-06-16

This file is maintained by `services/project-management/checklist-refresh`. Rerun `bun run checklists:refresh` after checklist state or archive changes.

Scope:
- Green is scanned from `.agents/Scrolls/archive/checklists/**/*.md`.
- Yellow and red are scanned from active `.agents/Scrolls/checklists/**/*.md`.
- App-scoped mirrors and public Scrolls copies are not edited here; refresh them from their owning source when needed.

Classification:
- Green: archived checklist with at least one checkbox row, zero non-complete checkbox rows, and a passing static verifier pass before archive.
- Yellow: active checklist with at least one completed checkbox row and at least one non-complete checkbox row; % complete is `done / (done + open)`; yellow checklists edited in the last 7 days surface in Yellow 1 - active; the rest fall to Yellow 2 - stalled, broken down by five work categories.
- Red: active checklist with checkbox rows and zero completed checkbox rows; tasks are unchecked checkbox rows. Red checklists edited in the last 7 days are pushed below into Roadmap 2 - verifying & filtering; the rest are grouped into five roadmap milestones from easiest to hardest.
- Non-complete markers include `[ ]`, `[!]`, `[~]`, or any checkbox marker other than `[x]` / `[X]`.
- Before an active checklist can stay fully complete, archive green, move from red to yellow, newly enter Yellow 1 - active, or newly enter Roadmap 2 - verifying & filtering, `bun run checklists:refresh` runs checklist verification. Missing or unknown checked rows are written back as open yellow follow-up tasks; Roadmap 2 - verifying & filtering also gets follow-up rows when verifier evidence suggests a red row may already have codebase evidence.
- Ease /5 is a heuristic rating where 5/5 is easiest. It starts from remaining checkbox count, then adjusts for completion percentage, blocked `[!]` rows, and cross-system/runtime keywords in the checklist path.
- Estimated token usage is a planning heuristic, not measured usage. It combines open task count, ease rating, path-risk keywords, and a Codex/Claude split for implementation versus planning/review work.
- Estimated hours are labor hours. Estimated time is calendar duration derived from estimated hours at 6 focused completion hours per day.

| Status | Count | Meaning |
| --- | ---: | --- |
| Green | 20 | Fully completed and archived. |
| Yellow | 99 | Worked on, still has open or blocked rows; recent edits surface in Yellow 1 - active, the rest fall to Yellow 2 - stalled. |
| Red | 70 | Never touched by checkbox evidence; grouped below into roadmap milestones. |
| Active green | 1 | Fully completed active files; run `bun run checklists:refresh -- --archive-complete` to archive them. |


## Metrics Summary

### Yellow Metrics

| Group | Checklists | Done | Open | % Complete | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. | Avg Ease /5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Yellow 1 - active | 25 | 753 | 782 | 49.1% | 4,616 | 38.5 months | 11,114,000 | 7,199,000 | 3,915,000 | 2.6/5 |
| Yellow 2 - stalled | 74 | 1818 | 51137 | 3.4% | 387,835.5 | 3,232 months | 905,135,000 | 561,578,000 | 343,557,000 | 2.4/5 |
| — App & Product Completion | 7 | 174 | 150 | 53.7% | 506 | 4.5 months | 1,387,000 | 982,000 | 405,000 | 2.4/5 |
| — Design System & UI Quality | 24 | 1212 | 126 | 90.6% | 167 | 6 weeks | 703,000 | 530,000 | 173,000 | 4.3/5 |
| — Platform, Runtime & Infrastructure | 38 | 359 | 50726 | 0.7% | 386,449.5 | 3,220.5 months | 901,332,000 | 558,933,000 | 342,399,000 | 1.2/5 |
| — Security, Auth & Compliance | 1 | 14 | 21 | 40.0% | 45 | 7.5 days | 145,000 | 110,000 | 35,000 | 3.0/5 |
| — Data, Automation & Integrations | 4 | 59 | 114 | 34.1% | 668 | 6 months | 1,568,000 | 1,023,000 | 545,000 | 2.5/5 |

### Red Metrics

| Group | Checklists | Tasks | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. | Avg Ease /5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Roadmap Milestone 1 | 10 | 48 | 63 | 2.5 weeks | 272,000 | 214,000 | 58,000 | 4.0/5 |
| Roadmap Milestone 2 | 10 | 66 | 96.5 | 3.5 weeks | 379,000 | 293,000 | 86,000 | 3.9/5 |
| Roadmap Milestone 3 | 9 | 180 | 387 | 3.5 months | 1,243,000 | 891,000 | 352,000 | 3.0/5 |
| Roadmap Milestone 4 | 9 | 275 | 959.5 | 8 months | 2,612,000 | 1,820,000 | 792,000 | 2.2/5 |
| Roadmap Milestone 5 | 9 | 813 | 5,447.5 | 45.5 months | 12,852,000 | 8,395,000 | 4,457,000 | 1.3/5 |
| Roadmap 2 - verifying & filtering | 23 | 732 | 3,771 | 31.5 months | 9,464,000 | 6,178,000 | 3,286,000 | 2.1/5 |

## Green - Archived Complete

| Checklist | Done | Open |
| --- | ---: | ---: |
| `.agents/Scrolls/archive/checklists/agents/model-management-linkage-checklist.md` | 8 | 0 |
| `.agents/Scrolls/archive/checklists/APP_ROUTE_BUILD_CHECKLIST.md` | 54 | 0 |
| `.agents/Scrolls/archive/checklists/app-caching-strategy-checklist.md` | 15 | 0 |
| `.agents/Scrolls/archive/checklists/app-shell-chat-gateway-separation-checklist.md` | 63 | 0 |
| `.agents/Scrolls/archive/checklists/app-shell-soc2-readiness-checklist.md` | 8 | 0 |
| `.agents/Scrolls/archive/checklists/apps-style-contract-warning-checklist.md` | 66 | 0 |
| `.agents/Scrolls/archive/checklists/ASSET_SLOT_IMPLEMENTATION_CHECKLIST.md` | 181 | 0 |
| `.agents/Scrolls/archive/checklists/by-source/design_system/base/DESIGN_SYSTEM_GAP_CHECKLIST.md` | 31 | 0 |
| `.agents/Scrolls/archive/checklists/by-source/tmp/apps-css-checklist.md` | 324 | 0 |
| `.agents/Scrolls/archive/checklists/cto-assessment-checklist-map.md` | 17 | 0 |
| `.agents/Scrolls/archive/checklists/game-runtime-entity-lifecycle-checklist.md` | 23 | 0 |
| `.agents/Scrolls/archive/checklists/game-simulation-depth-scale-checklist.md` | 25 | 0 |
| `.agents/Scrolls/archive/checklists/github-actions-gap-closure-checklist.md` | 22 | 0 |
| `.agents/Scrolls/archive/checklists/migrations/database-migration-tooling-checklist.md` | 30 | 0 |
| `.agents/Scrolls/archive/checklists/model-management-linkage-checklist.md` | 8 | 0 |
| `.agents/Scrolls/archive/checklists/rate-limiting-strategy-checklist-2026-05-27.md` | 52 | 0 |
| `.agents/Scrolls/archive/checklists/SOLAR_WEBSITE_FINISH_CHECKLIST.md` | 167 | 0 |
| `.agents/Scrolls/archive/checklists/sql-gap-improvement-checklist.md` | 23 | 0 |
| `.agents/Scrolls/archive/checklists/TEMPLATES_DESIGN_SYSTEM_ASSET_AND_CUSTOM_FIELD_CHECKLIST.md` | 40 | 0 |
| `.agents/Scrolls/archive/checklists/YOUR_SOLAR_INFO_CROSS_APP_LINKAGE_CHECKLIST.md` | 69 | 0 |

## Yellow - Worked On

### Yellow 1 - active

_Yellow checklists edited in the last 7 days; active work that should stay above verification filtering._

| Checklist | Edited | Done | Open | % Complete | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/creative-landing-page-builder-market-parity-multiphase-checklist-2026-06-15.md` | 2026-06-16 | 28 | 125 | 18.3% | 1/5 | 870.5 | 7.5 months | 2,021,000 | 1,253,000 | 768,000 |
| `.agents/Scrolls/checklists/mailgun-cold-email-agentic-workflow-checklist.md` | 2026-06-15 | 11 | 89 | 11.0% | 1/5 | 746.5 | 6.5 months | 1,728,000 | 1,123,000 | 605,000 |
| `.agents/Scrolls/checklists/wa-aas-public-page-best-practices-completion-checklist.md` | 2026-06-15 | 94 | 14 | 87.0% | 3/5 | 31 | 5.5 days | 99,000 | 72,000 | 27,000 |
| `.agents/Scrolls/checklists/game-live-multiplayer-content-persistence-checklist.md` | 2026-06-15 | 26 | 26 | 50.0% | 2/5 | 96 | 3.5 weeks | 255,000 | 178,000 | 77,000 |
| `.agents/Scrolls/checklists/game-gameplay-state-commands-rng-checklist.md` | 2026-06-15 | 24 | 27 | 47.1% | 2/5 | 99.5 | 3.5 weeks | 265,000 | 185,000 | 80,000 |
| `.agents/Scrolls/checklists/cloudflare-domain-strategy-pass-2-def-checklist.md` | 2026-06-15 | 49 | 42 | 53.8% | 2/5 | 152 | 5.5 weeks | 407,000 | 284,000 | 123,000 |
| `.agents/Scrolls/checklists/cloudflare-domain-strategy-pass-1-abc-checklist.md` | 2026-06-15 | 48 | 34 | 58.5% | 2/5 | 124 | 4.5 weeks | 331,000 | 231,000 | 100,000 |
| `.agents/Scrolls/checklists/security-improvement-checklist-2026-06-06.md` | 2026-06-13 | 43 | 11 | 79.6% | 2/5 | 57 | 9.5 days | 144,000 | 89,000 | 55,000 |
| `.agents/Scrolls/checklists/rbac-rls-resource-ownership-checklist.md` | 2026-06-13 | 21 | 34 | 38.2% | 1/5 | 275 | 9.5 weeks | 627,000 | 357,000 | 270,000 |
| `.agents/Scrolls/checklists/server-launcher-p0-p1-p2-checklist-2026-06-12.md` | 2026-06-12 | 30 | 11 | 73.2% | 2/5 | 50 | 8.5 days | 126,000 | 88,000 | 38,000 |
| `.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md` | 2026-06-12 | 39 | 48 | 44.8% | 1/5 | 384 | 3.5 months | 882,000 | 573,000 | 309,000 |
| `.agents/Scrolls/checklists/internal-sip-trunking-p1-sip-edge-beta-checklist.md` | 2026-06-12 | 54 | 18 | 75.0% | 3/5 | 39 | 6.5 days | 125,000 | 95,000 | 30,000 |
| `.agents/Scrolls/checklists/guardrails-gap-closure-checklist.md` | 2026-06-11 | 25 | 13 | 65.8% | 3/5 | 29 | 5 days | 93,000 | 70,000 | 23,000 |
| `.agents/Scrolls/checklists/auth-pages-best-practices-checklist.md` | 2026-06-11 | 1 | 105 | 0.9% | 1/5 | 810 | 7 months | 1,875,000 | 1,162,000 | 713,000 |
| `.agents/Scrolls/checklists/BUILD_OPTIMIZATION_CHECKLIST.md` | 2026-06-11 | 24 | 1 | 96.0% | 5/5 | 1.5 | 1.5h | 11,000 | 9,000 | 2,000 |
| `.agents/Scrolls/checklists/BUN_BUILD_SPEED_CHECKLIST.md` | 2026-06-11 | 1 | 15 | 6.3% | 2/5 | 57.5 | 10 days | 151,000 | 105,000 | 46,000 |
| `.agents/Scrolls/checklists/asset-storage-implementation-checklist.md` | 2026-06-11 | 89 | 7 | 92.7% | 5/5 | 4.5 | 4.5h | 26,000 | 21,000 | 5,000 |
| `.agents/Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` | 2026-06-11 | 55 | 4 | 93.2% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/auth-flow-hardening-checklist.md` | 2026-06-11 | 15 | 23 | 39.5% | 3/5 | 49 | 8.5 days | 158,000 | 120,000 | 38,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/INDEX.md` | 2026-06-11 | 2 | 3 | 40.0% | 4/5 | 6.5 | 1.5 days | 22,000 | 17,000 | 5,000 |
| `.agents/Scrolls/checklists/wa-aas-finish-out-current-inventory-2026-06-06.md` | 2026-06-11 | 2 | 98 | 2.0% | 1/5 | 643.5 | 5.5 months | 1,490,000 | 968,000 | 522,000 |
| `.agents/Scrolls/checklists/wa-aas-public-frontend-project-migration-checklist.md` | 2026-06-11 | 46 | 3 | 93.9% | 5/5 | 4.5 | 4.5h | 17,000 | 13,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/INDEX.md` | 2026-06-11 | 1 | 14 | 6.7% | 2/5 | 54 | 9 days | 141,000 | 94,000 | 47,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/INDEX.md` | 2026-06-11 | 2 | 7 | 22.2% | 3/5 | 17 | 3 days | 54,000 | 39,000 | 15,000 |
| `.agents/Scrolls/checklists/DOCKER_TOPOLOGY_CHECKLIST.md` | 2026-06-11 | 23 | 10 | 69.7% | 4/5 | 11.5 | 2 days | 48,000 | 39,000 | 9,000 |

### Yellow 2 - stalled

_Yellow checklists worked on previously but with no edit in the last 7 days; grouped by work category below._

#### App & Product Completion

_Customer-facing app finish work, feature parity, and product completion inventory._

| Checklist | Edited | Done | Open | % Complete | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/COMPLETION_CHECKLIST.md` | 2026-05-25 | 57 | 13 | 81.4% | 3/5 | 29 | 5 days | 93,000 | 70,000 | 23,000 |
| `.agents/Scrolls/checklists/GAP_COVERAGE_CHECKLIST.md` | 2026-05-26 | 35 | 7 | 83.3% | 3/5 | 17 | 3 days | 54,000 | 41,000 | 13,000 |
| `.agents/Scrolls/checklists/IMPLEMENTATION_CHECKLIST.md` | 2026-05-25 | 15 | 12 | 55.6% | 3/5 | 27 | 4.5 days | 86,000 | 65,000 | 21,000 |
| `.agents/Scrolls/checklists/MARKET_PARITY_CHECKLIST.md` | 2026-05-25 | 17 | 37 | 31.5% | 2/5 | 134.5 | 4.5 weeks | 360,000 | 252,000 | 108,000 |
| `.agents/Scrolls/checklists/master-unfinished-checklist-2026-06-04.md` | 2026-06-06 | 35 | 28 | 55.6% | 2/5 | 103 | 3.5 weeks | 274,000 | 191,000 | 83,000 |
| `.agents/Scrolls/checklists/pa-driver-license-renewal-tool-checklist.md` | 2026-06-06 | 14 | 38 | 26.9% | 2/5 | 138 | 5 weeks | 369,000 | 258,000 | 111,000 |
| `.agents/Scrolls/checklists/wa-aas-sales-send-p0-p1-spark-completion-checklist.md` | 2026-06-03 | 1 | 15 | 6.3% | 2/5 | 57.5 | 10 days | 151,000 | 105,000 | 46,000 |

#### Design System & UI Quality

_Design-system coverage, app components, tokenization, styling, and public page quality._

| Checklist | Edited | Done | Open | % Complete | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/app-shell-components.md` | 2026-06-03 | 169 | 4 | 97.7% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/chat-components.md` | 2026-06-03 | 105 | 4 | 96.3% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/creative-components.md` | 2026-06-03 | 156 | 4 | 97.5% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/crm-components.md` | 2026-06-03 | 71 | 4 | 94.7% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/customer-success-components.md` | 2026-06-03 | 9 | 4 | 69.2% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/finance-components.md` | 2026-06-03 | 23 | 4 | 85.2% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/front-end-components.md` | 2026-06-03 | 14 | 4 | 77.8% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/legal-components.md` | 2026-06-03 | 4 | 4 | 50.0% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/mobile-components.md` | 2026-06-03 | 1 | 5 | 16.7% | 3/5 | 13 | 2.5 days | 41,000 | 29,000 | 12,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/product-components.md` | 2026-06-03 | 52 | 4 | 92.9% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/projects-components.md` | 2026-06-03 | 45 | 4 | 91.8% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/sandbox-components.md` | 2026-06-03 | 53 | 4 | 93.0% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/tech-components.md` | 2026-06-03 | 42 | 4 | 91.3% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/chat-app.md` | 2026-06-06 | 16 | 4 | 80.0% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/crm-app.md` | 2026-06-06 | 16 | 4 | 80.0% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/customer-success-app.md` | 2026-06-06 | 16 | 4 | 80.0% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/finance-app.md` | 2026-06-06 | 16 | 4 | 80.0% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/front-end.md` | 2026-06-06 | 16 | 4 | 80.0% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/game.md` | 2026-06-06 | 16 | 5 | 76.2% | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/tech-app.md` | 2026-06-06 | 16 | 4 | 80.0% | 4/5 | 5.5 | 5.5h | 24,000 | 18,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/COMPONENT_OVERLAP_AND_GAP_GOAL_CHECKLIST.md` | 2026-06-03 | 157 | 4 | 97.5% | 5/5 | 3 | 3h | 18,000 | 14,000 | 4,000 |
| `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md` | 2026-05-30 | 29 | 5 | 85.3% | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/SEO_AEO_AVATAR_COMPLETION_CHECKLIST.md` | 2026-06-06 | 151 | 10 | 93.8% | 5/5 | 6 | 1 days | 33,000 | 27,000 | 6,000 |
| `.agents/Scrolls/checklists/stylesheet-improvement-strategy-checklist.md` | 2026-05-27 | 19 | 25 | 43.2% | 3/5 | 53 | 9 days | 171,000 | 124,000 | 47,000 |

#### Platform, Runtime & Infrastructure

_Build, runtime-source, production readiness, migration, launch, and repo topology work._

| Checklist | Edited | Done | Open | % Complete | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/app-shell-next.md` | 2026-06-01 | 1 | 2701 | 0.0% | 1/5 | 20,591.5 | 172 months | 48,032,000 | 29,779,000 | 18,253,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/chat-app.md` | 2026-06-01 | 1 | 624 | 0.2% | 1/5 | 4,764.5 | 40 months | 11,103,000 | 6,883,000 | 4,220,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/creative-app.md` | 2026-06-01 | 1 | 4566 | 0.0% | 1/5 | 34,802.5 | 290.5 months | 81,192,000 | 50,339,000 | 30,853,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/crm-app.md` | 2026-06-01 | 1 | 735 | 0.1% | 1/5 | 5,610.5 | 47 months | 13,077,000 | 8,107,000 | 4,970,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/customer-success-app.md` | 2026-06-01 | 1 | 507 | 0.2% | 1/5 | 3,873 | 32.5 months | 9,023,000 | 5,594,000 | 3,429,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/finance-app.md` | 2026-06-01 | 1 | 550 | 0.2% | 1/5 | 4,200.5 | 35.5 months | 9,787,000 | 6,067,000 | 3,720,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/front-end.md` | 2026-06-01 | 1 | 284 | 0.4% | 1/5 | 2,174 | 18.5 months | 5,058,000 | 3,135,000 | 1,923,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/legal-app.md` | 2026-06-01 | 1 | 484 | 0.2% | 1/5 | 3,698 | 31 months | 8,614,000 | 5,340,000 | 3,274,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/mobile-app.md` | 2026-06-01 | 1 | 76 | 1.3% | 1/5 | 557 | 5 months | 1,285,000 | 796,000 | 489,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/product-app.md` | 2026-06-01 | 1 | 732 | 0.1% | 1/5 | 5,587.5 | 47 months | 13,023,000 | 8,074,000 | 4,949,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/project-management-app.md` | 2026-06-01 | 1 | 609 | 0.2% | 1/5 | 4,650.5 | 39 months | 10,837,000 | 6,718,000 | 4,119,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/roadmap.md` | 2026-06-01 | 1 | 9304 | 0.0% | 1/5 | 70,906 | 591 months | 165,434,000 | 102,569,000 | 62,865,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/sandbox.md` | 2026-06-01 | 1 | 1589 | 0.1% | 1/5 | 12,118 | 101 months | 28,261,000 | 17,521,000 | 10,740,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/tech-app.md` | 2026-06-01 | 1 | 779 | 0.1% | 1/5 | 5,945.5 | 50 months | 13,859,000 | 8,592,000 | 5,267,000 |
| [.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Auction.md](<../../../../.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Auction.md>) | 2026-06-01 | 1 | 4477 | 0.0% | 1/5 | 34,124.5 | 284.5 months | 79,610,000 | 49,358,000 | 30,252,000 |
| [.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - game.md](<../../../../.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - game.md>) | 2026-06-01 | 1 | 4502 | 0.0% | 1/5 | 34,315 | 286 months | 80,054,000 | 49,633,000 | 30,421,000 |
| [.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Loadout.md](<../../../../.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Loadout.md>) | 2026-06-01 | 1 | 4512 | 0.0% | 1/5 | 34,391 | 287 months | 80,232,000 | 49,743,000 | 30,489,000 |
| [.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Map_ Inventory_ Guild.md](<../../../../.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Map_ Inventory_ Guild.md>) | 2026-06-01 | 1 | 4513 | 0.0% | 1/5 | 34,399 | 287 months | 80,250,000 | 49,755,000 | 30,495,000 |
| [.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Vehicle.md](<../../../../.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Game - Vehicle.md>) | 2026-06-01 | 1 | 4502 | 0.0% | 1/5 | 34,315 | 286 months | 80,054,000 | 49,633,000 | 30,421,000 |
| [.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Genshin Impact TCG (Community).md](<../../../../.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/game/Genshin Impact TCG (Community).md>) | 2026-06-01 | 1 | 3895 | 0.0% | 1/5 | 29,689.5 | 247.5 months | 69,262,000 | 42,942,000 | 26,320,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/App-Shell.md` | 2026-06-01 | 1 | 118 | 0.8% | 1/5 | 909 | 8 months | 2,107,000 | 1,306,000 | 801,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/chat.md` | 2026-06-01 | 1 | 132 | 0.8% | 1/5 | 1,015.5 | 8.5 months | 2,355,000 | 1,460,000 | 895,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/creative.md` | 2026-06-01 | 1 | 14 | 6.7% | 1/5 | 104 | 3.5 weeks | 228,000 | 141,000 | 87,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/crm-tool.md` | 2026-06-01 | 1 | 14 | 6.7% | 1/5 | 104 | 3.5 weeks | 228,000 | 141,000 | 87,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/crm.md` | 2026-06-01 | 1 | 14 | 6.7% | 1/5 | 104 | 3.5 weeks | 228,000 | 141,000 | 87,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/customer-success.md` | 2026-06-01 | 1 | 14 | 6.7% | 1/5 | 104 | 3.5 weeks | 228,000 | 141,000 | 87,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/finance.md` | 2026-06-01 | 1 | 13 | 7.1% | 1/5 | 97 | 3.5 weeks | 212,000 | 131,000 | 81,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/legal.md` | 2026-06-01 | 1 | 14 | 6.7% | 1/5 | 104 | 3.5 weeks | 228,000 | 141,000 | 87,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/product.md` | 2026-06-01 | 1 | 14 | 6.7% | 1/5 | 104 | 3.5 weeks | 228,000 | 141,000 | 87,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/project-management.md` | 2026-06-01 | 1 | 14 | 6.7% | 1/5 | 104 | 3.5 weeks | 228,000 | 141,000 | 87,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/sandbox.md` | 2026-06-01 | 1 | 203 | 0.5% | 1/5 | 1,556.5 | 13 months | 3,618,000 | 2,243,000 | 1,375,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/services/tech.md` | 2026-06-01 | 1 | 42 | 2.3% | 1/5 | 292 | 10 weeks | 667,000 | 413,000 | 254,000 |
| `.agents/Scrolls/checklists/full-ga-production-waves.md` | 2026-05-23 | 140 | 70 | 66.7% | 1/5 | 589.5 | 5 months | 1,361,000 | 884,000 | 477,000 |
| `.agents/Scrolls/checklists/migrations/VITE_TO_NEXT_MIGRATION_CHECKLIST.md` | 2026-06-01 | 11 | 21 | 34.4% | 2/5 | 89 | 3 weeks | 232,000 | 162,000 | 70,000 |
| `.agents/Scrolls/checklists/PORTING_GAP_CLOSURE_CHECKLIST.md` | 2026-06-01 | 72 | 5 | 93.5% | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md` | 2026-06-04 | 33 | 30 | 52.4% | 1/5 | 243.5 | 8.5 weeks | 554,000 | 360,000 | 194,000 |
| `.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` | 2026-05-25 | 29 | 12 | 70.7% | 2/5 | 61.5 | 2.5 weeks | 157,000 | 109,000 | 48,000 |
| `.agents/Scrolls/checklists/repo-wide-app-service-separation-checklist.md` | 2026-06-06 | 42 | 41 | 50.6% | 2/5 | 148.5 | 5 weeks | 398,000 | 278,000 | 120,000 |

#### Security, Auth & Compliance

_Authentication, access control, guardrails, security hardening, and compliance ownership._

| Checklist | Edited | Done | Open | % Complete | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/agents/auth-flow-hardening-checklist.md` | 2026-06-04 | 14 | 21 | 40.0% | 3/5 | 45 | 7.5 days | 145,000 | 110,000 | 35,000 |

#### Data, Automation & Integrations

_Data services, automation scripts, eventing, communications, and external integrations._

| Checklist | Edited | Done | Open | % Complete | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/by-source/services/chat/chat-gateway/chat_docs/chat-app-package-service-completion-checklist.md` | 2026-06-06 | 46 | 7 | 86.8% | 4/5 | 8.5 | 1.5 days | 36,000 | 26,000 | 10,000 |
| `.agents/Scrolls/checklists/by-source/services/chat/chat-gateway/chat_docs/chat-gateway-cleanup-checklist.md` | 2026-06-01 | 4 | 6 | 40.0% | 4/5 | 7.5 | 1.5 days | 32,000 | 23,000 | 9,000 |
| `.agents/Scrolls/checklists/testing-scripts-improvement-checklist.md` | 2026-06-04 | 2 | 39 | 4.9% | 1/5 | 242 | 8.5 weeks | 554,000 | 360,000 | 194,000 |
| `.agents/Scrolls/checklists/wa-aas-typescript-completion-checklist.md` | 2026-06-03 | 7 | 62 | 10.1% | 1/5 | 410 | 3.5 months | 946,000 | 614,000 | 332,000 |

## Red - Never Touched

### Roadmap Milestone 1

_Easiest red checklist batch by estimated task count, path risk, and completion effort._

| Checklist | Tasks | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/MUST_FINISH_MATRIX_BY_OWNER.md` | 4 | 4/5 | 5.5 | 5.5h | 24,000 | 19,000 | 5,000 |
| `.agents/Scrolls/checklists/MUST_FINISH_MATRIX.md` | 4 | 4/5 | 5.5 | 5.5h | 24,000 | 19,000 | 5,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/app-shell-next.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/chat-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/creative-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/crm-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/customer-success-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/finance-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/front-end.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/legal-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |

### Roadmap Milestone 2

_Low-to-moderate effort red checklist batch after the fastest starters._

| Checklist | Tasks | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/mobile-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/product-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/project-management-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/roadmap.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/sandbox.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/tech-app.md` | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/by-source/.agents/knowledge-base/Scrolls/policies/review-checklist.md` | 6 | 4/5 | 7.5 | 1.5 days | 32,000 | 23,000 | 9,000 |
| `.agents/Scrolls/checklists/checklist.md` | 7 | 4/5 | 8.5 | 1.5 days | 36,000 | 29,000 | 7,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/SCRIPT_FINISH_CHECKLIST.md` | 9 | 4/5 | 10.5 | 2 days | 44,000 | 34,000 | 10,000 |
| `.agents/Scrolls/checklists/full-ga-wave-0-inventory.md` | 14 | 3/5 | 31 | 5.5 days | 99,000 | 75,000 | 24,000 |

### Roadmap Milestone 3

_Middle-effort red checklist batch with broader task counts or coordination needs._

| Checklist | Tasks | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_2.md` | 19 | 3/5 | 41 | 7 days | 132,000 | 89,000 | 43,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/app-shell-next.md` | 20 | 3/5 | 43 | 7.5 days | 138,000 | 100,000 | 38,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/creative-app.md` | 20 | 3/5 | 43 | 7.5 days | 138,000 | 100,000 | 38,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/legal-app.md` | 20 | 3/5 | 43 | 7.5 days | 138,000 | 100,000 | 38,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/product-app.md` | 20 | 3/5 | 43 | 7.5 days | 138,000 | 100,000 | 38,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/project-management-app.md` | 20 | 3/5 | 43 | 7.5 days | 138,000 | 100,000 | 38,000 |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/sandbox.md` | 20 | 3/5 | 43 | 7.5 days | 138,000 | 100,000 | 38,000 |
| `.agents/Scrolls/checklists/operational-readiness-completion-checklist.md` | 20 | 3/5 | 43 | 7.5 days | 138,000 | 104,000 | 34,000 |
| `.agents/Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_3.md` | 21 | 3/5 | 45 | 7.5 days | 145,000 | 98,000 | 47,000 |

### Roadmap Milestone 4

_High-effort red checklist batch with larger scope or higher-risk implementation paths._

| Checklist | Tasks | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/DS_OPTIMIZATION_PHASE_2.md` | 22 | 3/5 | 47 | 8 days | 151,000 | 114,000 | 37,000 |
| `.agents/Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_1.md` | 24 | 3/5 | 51 | 8.5 days | 164,000 | 111,000 | 53,000 |
| `.agents/Scrolls/checklists/PRODUCTION_LOGGING_CHECKLIST.md` | 22 | 2/5 | 107 | 4 weeks | 280,000 | 196,000 | 84,000 |
| `.agents/Scrolls/checklists/DS_OPTIMIZATION_PHASE_1.md` | 27 | 2/5 | 99.5 | 3.5 weeks | 265,000 | 185,000 | 80,000 |
| `.agents/Scrolls/checklists/wa-aas-sales-send-yaml-checklist.md` | 31 | 2/5 | 113.5 | 4 weeks | 303,000 | 212,000 | 91,000 |
| `.agents/Scrolls/checklists/WAVE_4_CHECKLIST.md` | 31 | 2/5 | 113.5 | 4 weeks | 303,000 | 212,000 | 91,000 |
| `.agents/Scrolls/checklists/agents/user-profile-page-benchmark-checklist.md` | 37 | 2/5 | 134.5 | 4.5 weeks | 360,000 | 241,000 | 119,000 |
| `.agents/Scrolls/checklists/markdown-management-checklist.md` | 40 | 2/5 | 145 | 5 weeks | 388,000 | 271,000 | 117,000 |
| `.agents/Scrolls/checklists/WAVE_2_CHECKLIST.md` | 41 | 2/5 | 148.5 | 5 weeks | 398,000 | 278,000 | 120,000 |

### Roadmap Milestone 5

_Hardest red checklist batch, usually broadest scope or highest-risk completion work._

| Checklist | Tasks | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/by-source/.agents/agents/APP_SHELL_FRONTEND_HUB_CHECKLIST.md` | 44 | 2/5 | 159 | 5.5 weeks | 426,000 | 298,000 | 128,000 |
| `.agents/Scrolls/checklists/WAVE_3_CHECKLIST.md` | 47 | 2/5 | 169.5 | 6 weeks | 455,000 | 318,000 | 137,000 |
| `.agents/Scrolls/checklists/BLOCKED_GAP_COMPLETION_CHECKLIST.md` | 70 | 2/5 | 270 | 9 weeks | 727,000 | 508,000 | 219,000 |
| `.agents/Scrolls/checklists/linkedin-hosted-browser-service-checklist.md` | 66 | 1/5 | 556 | 5 months | 1,284,000 | 834,000 | 450,000 |
| `.agents/Scrolls/checklists/by-source/.agents/agents/.agent.creative/landing-page-builder-major-gaps-checklist.md` | 77 | 1/5 | 507 | 4.5 months | 1,173,000 | 727,000 | 446,000 |
| `.agents/Scrolls/checklists/posthog-all-apps-implementation-checklist-2026-06-06.md` | 102 | 1/5 | 712 | 6 months | 1,651,000 | 1,073,000 | 578,000 |
| `.agents/Scrolls/checklists/PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` | 127 | 1/5 | 884.5 | 7.5 months | 2,053,000 | 1,334,000 | 719,000 |
| `.agents/Scrolls/checklists/full-suite-zero-fail-checklist.md` | 133 | 1/5 | 1,167 | 10 months | 2,708,000 | 1,760,000 | 948,000 |
| `.agents/Scrolls/checklists/WEBHOOK_SCALING_IMPLEMENTATION_CHECKLIST.md` | 147 | 1/5 | 1,022.5 | 9 months | 2,375,000 | 1,543,000 | 832,000 |

### Roadmap 2 - verifying & filtering

_Red checklists edited in the last 7 days; verification and filtering work kept below active work._

| Checklist | Edited | Tasks | Ease /5 | Est. Hours | Est. Time | Est. Tokens | Codex Est. | Claude Est. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `.agents/Scrolls/checklists/cto-evidence-paths-verification-checklist.md` | 2026-06-12 | 31 | 2/5 | 113.5 | 4 weeks | 303,000 | 212,000 | 91,000 |
| `.agents/Scrolls/checklists/cto-marketing-sites-style-regression-checklist.md` | 2026-06-12 | 19 | 3/5 | 41 | 7 days | 132,000 | 96,000 | 36,000 |
| `.agents/Scrolls/checklists/cto-move-15-script-metadata-sprawl-checklist.md` | 2026-06-12 | 26 | 2/5 | 96 | 3.5 weeks | 255,000 | 158,000 | 97,000 |
| `.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md` | 2026-06-12 | 27 | 1/5 | 241.5 | 8.5 weeks | 545,000 | 310,000 | 235,000 |
| `.agents/Scrolls/checklists/cto-move-13-sops-secret-rotation-checklist.md` | 2026-06-12 | 22 | 2/5 | 107 | 4 weeks | 280,000 | 173,000 | 107,000 |
| `.agents/Scrolls/checklists/cto-move-12-staging-preview-environments-checklist.md` | 2026-06-12 | 27 | 1/5 | 220.5 | 7.5 weeks | 500,000 | 285,000 | 215,000 |
| `.agents/Scrolls/checklists/cto-move-11-design-system-consolidation-checklist.md` | 2026-06-12 | 25 | 3/5 | 53 | 9 days | 171,000 | 124,000 | 47,000 |
| `.agents/Scrolls/checklists/cto-move-10-backend-service-tests-checklist.md` | 2026-06-12 | 25 | 2/5 | 105 | 3.5 weeks | 274,000 | 191,000 | 83,000 |
| `.agents/Scrolls/checklists/cto-move-9-boundary-rules-enforcement-checklist.md` | 2026-06-12 | 20 | 2/5 | 85 | 3 weeks | 221,000 | 154,000 | 67,000 |
| `.agents/Scrolls/checklists/cto-move-8-sandbox-baseline-burndown-checklist.md` | 2026-06-12 | 22 | 3/5 | 47 | 8 days | 151,000 | 114,000 | 37,000 |
| `.agents/Scrolls/checklists/cto-move-7-slo-error-budget-freeze-checklist.md` | 2026-06-12 | 21 | 2/5 | 89 | 3 weeks | 232,000 | 143,000 | 89,000 |
| `.agents/Scrolls/checklists/cto-move-6-operationalize-observability-checklist.md` | 2026-06-12 | 21 | 2/5 | 102.5 | 3.5 weeks | 268,000 | 166,000 | 102,000 |
| `.agents/Scrolls/checklists/cto-assessment-strengths-preservation-checklist.md` | 2026-06-12 | 22 | 3/5 | 47 | 8 days | 151,000 | 102,000 | 49,000 |
| `.agents/Scrolls/checklists/cto-move-5-docs-metadata-reconciliation-checklist.md` | 2026-06-12 | 32 | 2/5 | 117 | 4 weeks | 312,000 | 193,000 | 119,000 |
| `.agents/Scrolls/checklists/cto-move-4-quality-gates-strictness-checklist.md` | 2026-06-12 | 33 | 2/5 | 120.5 | 4.5 weeks | 322,000 | 225,000 | 97,000 |
| `.agents/Scrolls/checklists/cto-move-3-protection-drills-checklist.md` | 2026-06-12 | 33 | 2/5 | 120.5 | 4.5 weeks | 322,000 | 225,000 | 97,000 |
| `.agents/Scrolls/checklists/cto-move-2-observability-paging-checklist.md` | 2026-06-12 | 32 | 1/5 | 259.5 | 9 weeks | 591,000 | 336,000 | 255,000 |
| `.agents/Scrolls/checklists/cto-move-1-live-serving-topology-checklist.md` | 2026-06-12 | 32 | 2/5 | 117 | 4 weeks | 312,000 | 218,000 | 94,000 |
| `.agents/Scrolls/checklists/internal-sip-trunking-p0-foundation-checklist.md` | 2026-06-12 | 61 | 2/5 | 236 | 8 weeks | 634,000 | 443,000 | 191,000 |
| `.agents/Scrolls/checklists/DS_OPTIMIZATION_PHASE_3.md` | 2026-06-11 | 14 | 3/5 | 31 | 5.5 days | 99,000 | 75,000 | 24,000 |
| `.agents/Scrolls/checklists/checklist-completion-matrix.md` | 2026-06-11 | 5 | 4/5 | 6.5 | 1.5 days | 28,000 | 22,000 | 6,000 |
| `.agents/Scrolls/checklists/app-checklist-gap-audit-2026-06-04.md` | 2026-06-11 | 56 | 2/5 | 217 | 7.5 weeks | 583,000 | 408,000 | 175,000 |
| `.agents/Scrolls/checklists/game-spawn-launch-checklist.md` | 2026-06-11 | 126 | 1/5 | 1,198 | 10 months | 2,778,000 | 1,805,000 | 973,000 |
