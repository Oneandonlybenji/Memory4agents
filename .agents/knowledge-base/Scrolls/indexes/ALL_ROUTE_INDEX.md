# All Route Index

Generated source-of-truth summary for the complete apps, tools, and sites route CSV.

- Route rows: **1396**
- Asset rows: **1396**
- Route CSV: `.agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv`
- Asset CSV: `.agents/reports/data-exports/all-apps-tools-sites-asset-inventory-2026-07-15.csv`

## Surface summary

| Surface kind | Surface | Rows | Canonical | Redirects | Implementation-only / missing-contract |
| --- | --- | ---: | ---: | ---: | ---: |
| `app-page` | `app-shell` | 27 | 23 | 4 | 0 |
| `app-page` | `chat` | 1 | 1 | 0 | 0 |
| `app-page` | `creative` | 101 | 54 | 47 | 0 |
| `app-page` | `crm` | 103 | 46 | 10 | 47 |
| `app-page` | `finance` | 44 | 21 | 23 | 0 |
| `app-page` | `game` | 1 | 1 | 0 | 0 |
| `app-page` | `legal` | 13 | 7 | 6 | 0 |
| `app-page` | `product` | 53 | 43 | 10 | 0 |
| `app-page` | `projects` | 69 | 55 | 14 | 0 |
| `app-page` | `success` | 10 | 8 | 2 | 0 |
| `app-page` | `tech` | 40 | 39 | 1 | 0 |
| `public-app-page` | `front-end` | 36 | 36 | 0 | 0 |
| `sandbox-page` | `app-shell` | 1 | 0 | 0 | 1 |
| `sandbox-page` | `sandbox` | 525 | 165 | 46 | 314 |
| `site-page` | `bookwithbenji` | 3 | 0 | 0 | 0 |
| `site-page` | `keystroke-lock` | 10 | 0 | 0 | 0 |
| `site-page` | `leadcarvan` | 151 | 0 | 0 | 0 |
| `site-page` | `oneandonlybenji` | 8 | 0 | 0 | 0 |
| `site-page` | `wa-aas` | 36 | 0 | 0 | 0 |
| `site-page` | `yourhvacinfo` | 12 | 0 | 0 | 0 |
| `site-page` | `yoursolarinfo` | 39 | 0 | 0 | 0 |
| `site-template-page` | `_starter-template` | 19 | 0 | 0 | 0 |
| `tool-page` | `app-shell` | 13 | 13 | 0 | 0 |
| `tool-page` | `finance` | 3 | 0 | 3 | 0 |
| `tool-page` | `product` | 9 | 0 | 9 | 0 |
| `tool-page` | `sandbox` | 69 | 39 | 0 | 30 |

## Implementation-only decisions

All **392** implementation-only or missing-contract rows have a decision class, accountable owner, and review date in the route CSV.

| Decision class | Owner | Review date | Rows |
| --- | --- | --- | ---: |
| `internal-only-exception` | Sandbox extraction program | 2026-10-01 | 344 |
| `contract-candidate` | CRM route ownership | 2026-08-15 | 47 |
| `redirect-compatibility-path` | App Shell routing | 2026-10-01 | 1 |

## Proof boundary

This index proves current source, contract, registry, filesystem, and available build-output inventory. Local runtime, browser behavior, auth, backend submits, DNS, edge ownership, and public-host readiness remain separate proof lanes.

Refresh through `bun run route:index:refresh` or `bun run route:index:refresh:all`.
