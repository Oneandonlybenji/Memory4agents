# Route Master Index

This is the generated control surface for the repo's route/page index family.

Commands:

- Changed routes only: `bun run route:index:refresh`
- Changed-route drift check: `bun run route:index:check`
- Full refresh: `bun run route:index:refresh:all`
- Full drift check: `bun run route:index:check:all`
- Selection preview: `bun run route:index:dry-run`

## Index families

| Index | Rows | Markdown | Machine-readable data | SHA-256 | Purpose |
| --- | ---: | --- | --- | --- | --- |
| All apps, tools, and sites route rows | 1396 | `.agents/knowledge-base/Scrolls/indexes/ALL_ROUTE_INDEX.md` | `.agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv` | `3dd728e9dcbd` | Base route snapshot; paired asset inventory is maintained by the same generator. |
| Sandbox-to-app page index | 373 | `.agents/knowledge-base/Scrolls/indexes/SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md` | `.agents/reports/data-exports/sandbox-to-app-page-index-2026-07-16.csv` | `470cefba05f9` | Maps Sandbox paths to native app route ownership candidates. |
| Customer Success, Product, Legal, Tech, and Game | 126 | `.agents/knowledge-base/Scrolls/indexes/SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026-07-16.md` | `.agents/reports/data-exports/success-product-legal-tech-game-page-index-2026-07-16.csv` | `3eb94625928a` | Focused native route index with Sandbox associations. |
| Chat, CRM, Projects, Finance, and Creative | 321 | `.agents/knowledge-base/Scrolls/indexes/CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026-07-16.md` | `.agents/reports/data-exports/chat-crm-projects-finance-creative-page-index-2026-07-16.csv` | `41edb41ed74d` | Focused native route index with Sandbox associations. |
| Tools page ownership | 258 | `.agents/knowledge-base/Scrolls/indexes/TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md` | `.agents/reports/data-exports/tools-page-ownership-index-2026-07-16.csv` | `7c1c5ab77e86` | Reconciles rendered tools, workbench catalog, routes, and operational tools. |
| Standalone sites routing | 270 | `.agents/knowledge-base/Scrolls/indexes/STANDALONE_SITES_ROUTING_INDEX_2026-07-16.md` | `.agents/reports/data-exports/standalone-sites-routing-index-2026-07-16.csv` | `b0458ed295fe` | Source/build route inventory; public/runtime evidence remains separately labeled. |

## Update policy

- The master command reviews staged, unstaged, and untracked paths and selects only affected index families.
- Dependencies refresh first: base route inventory → Sandbox crosswalk → focused app and tools ownership indexes.
- Changed standalone-site packages build before the site routing index unless `--skip-site-builds` is explicit.
- `--check` regenerates into a temporary directory and fails if durable outputs differ.
- Runtime, browser, backend-submit, auth, DNS, and deployed-host proof remain separate from source/index refresh.

Generator: `services/App-Shell/platform-ops/scripts/quality/route-index-master.mjs`
