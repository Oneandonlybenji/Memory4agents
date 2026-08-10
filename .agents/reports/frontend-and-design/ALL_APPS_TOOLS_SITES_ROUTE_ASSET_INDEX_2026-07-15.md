# All Apps, Tools, and Sites Route/Asset Index

Date: 2026-07-15 (America/New_York)

Execution checklist:
[`all-apps-tools-sites-route-asset-index-audit-2026-07-15.md`](../../Scrolls/checklists/all-apps-tools-sites-route-asset-index-audit-2026-07-15.md)

Machine-readable outputs:

- [`all-apps-tools-sites-route-asset-index-2026-07-15.csv`](../data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv)
- [`all-apps-tools-sites-asset-inventory-2026-07-15.csv`](../data-exports/all-apps-tools-sites-asset-inventory-2026-07-15.csv)
- Generator: [`generate-all-route-asset-index.mjs`](../scripts-and-tools/generate-all-route-asset-index.mjs)

Focused follow-up:
[`STANDALONE_SITES_ROUTING_INDEX_2026-07-16.md`](../../knowledge-base/Scrolls/indexes/STANDALONE_SITES_ROUTING_INDEX_2026-07-16.md)

## Scope and proof rules

This audit covers page routes owned by App Shell, every subapp in the shell manifest,
App Shell/sandbox tool pages, every standalone site directory with a package, the
canonical WA-AAS public Next runtime, compatibility and legacy redirects, generated
static pages, and current concrete Astro build output.

The CSV deliberately keeps these proof lanes separate:

- `Configured`: present in a route contract, manifest, file-based router, or site renderer.
- `Source verified`: the declaration resolves to an implementation file or current build output.
- `Local runtime`: exact local HTTP proof. The local stack was not listening during this audit.
- `Public runtime`: exact hostname/path HTTP proof collected during this audit.
- `Asset live`: referenced and present locally is not the same as publicly served with the correct content type.

Backend/API routes are not expanded as page rows. App route contracts that also contain
API endpoints are filtered to page routes for this index.

## Inventory totals

| Inventory | Count | Notes |
| --- | ---: | --- |
| Route/page rows | 1,257 | Includes canonical pages, redirects, source patterns, generated pages, concrete build pages, and uncontracted implementation inventory. |
| Canonical app pages | 485 | Contracted page routes after API/resource filtering. |
| Implemented/uncontracted rows | 419 | 344 sandbox inventory rows, 62 CRM rows, 9 Projects routes, and 4 App Shell filesystem pages. |
| Compatibility redirects | 48 | Redirect aliases retained by contracts. |
| Legacy redirects | 39 | Historical paths retained by contracts. |
| Public WA-AAS app routes | 36 | Public front-end manifest rows. |
| Canonical WA-AAS Next pages | 36 | `sites/wa-aas/src/app` file-system pages. |
| Site source patterns/pages | 97 | 92 static source pages plus 5 Lead Caravan dynamic patterns. |
| Generated renderer pages | 51 | 39 Your Solar Info and 12 Your HVAC Info pages. |
| Concrete dynamic build pages | 45 | Lead Caravan routes emitted from niche/template/share-token patterns. |
| Asset rows | 1,173 | Delivered public files plus local/remote references. |
| Local live/source assets | 531 | Referenced and present in the owning surface's public root. |
| Present indirect/unused assets | 423 | Present but not directly referenced by a scanned runtime source file; many are registry-driven or document-library files. |
| Remote live dependencies, unverified individually | 166 | Mostly sandbox Unsplash media and Creative remote media. |
| Missing local file references | 17 | Concrete file-shaped references not present in the owning public root. |
| Local placeholder files | 9 | One Solar placeholder SVG was also proven publicly served. |

## App and tool route index

| Surface | Rows | Route state and ownership | Correctly routed | Needs improvement |
| --- | ---: | --- | --- | --- |
| App Shell | 33 | 25 canonical page routes, 4 compat redirects, 4 filesystem pages missing from contract. | Manifest ownership and most exact App Router pages resolve. App Shell route integrity checks pass except filesystem parity. | Add `/dashboards`, `/:locale/i18n-example`, `/sandbox/*path`, and `/workspace/admin/view-as` to a contract or intentionally remove/allowlist them. Five concrete static asset references are missing. |
| Chat | 1 | `/chat`, ready, backend-owned. | Route-contract tests pass. | Local runtime was not available; two public assets exist but live rendering was not exercised. |
| CRM | 93 | 21 canonical, 10 redirects, 62 implementation-only rows including public signing. | The shell manifest base path/port is coherent and the promoted root is cataloged. | Reconcile the 62 implementation rows with the 21-route contract. Fix route-contract imports (`@wa-aas/contracts/crm-events`), test runtime resolution, and direct `allowedDevOrigins` route-generation violation. |
| Creative | 104 | 15 ready, 51 preview, 38 hidden; 15 backend, 61 seeded, 11 internal-external, 17 bridge. | Canonical contract integrity/readiness tests pass. | Registry/router tests cannot load `@wa-aas/experience-sdk/react`. Review 34 remote assets and the mock/seeded surface before promotion. |
| Customer Success | 10 | 8 canonical, 2 compat redirects; 1 ready and 7 preview, all backend-owned. | Contract, redirect, readiness, and fallback tests pass. | Public promotion still depends on lifecycle/browser proof; manifest maturity remains `seeded`. |
| Finance | 39 | 33 canonical, 6 legacy; 7 ready, 25 preview, 1 hidden. | Contract and route-visibility tests pass. Approvals/reports production visibility is guarded. | Most pages remain preview; local runtime proof is open. |
| Product | 61 | 42 canonical, 19 redirects; 19 ready, 7 preview, 8 hidden, 8 internal. | Registry completeness, labels, visibility buckets, and redirect integrity largely pass. | Two contract tests fail because one route is still `bridge` while tests expect backend/seeded only; router tests also cannot load `@wa-aas/experience-sdk/react`. |
| Projects | 54 | 31 canonical, 14 legacy redirects, 9 router-only pages. | Contract routes are served and redirect tests pass. | Contract is missing `/projects/scrolls`, `/whiteboards`, `/mind-maps`, `/approvals`, `/docs`, `/integrations`, `/slas`, `/email-in`, and `/automation/builder`. Public assets include 719 Markdown Scrolls documents. |
| Legal | 13 | 7 canonical, 6 CRM compatibility redirects; all canonical routes ready/backend-owned. | All scoped route tests pass. | Runtime/public promotion proof remains open; manifest maturity still says `mock`. |
| Tech | 39 | 38 canonical, 1 legacy; 3 preview, 9 hidden, 26 internal. | Contract/readiness/visibility tests pass. | The surface is intentionally internal-heavy; clarify which tools graduate and which remain admin-only. |
| Game | 1 | `/game`, experimental single-page workspace. | Manifest, catch-all Next page, and backend game service are identifiable. | Add a formal route contract and route test; currently this is `manifest-and-page-no-route-contract`. |
| Sandbox/tools | 544 | 175 canonical, 25 redirects, 344 inventory-only rows; 173 canonical routes internal. | Sandbox contract integrity/readiness tests pass; App Shell catch-all owns the route segment. | Reconcile 344 inventory-only paths against the 175-route canonical contract. Do not promote stale migration inventory by assumption. Twelve concrete media/PWA files are missing and 114 remote live media URLs need rights/performance/fallback review. |
| Public front-end compatibility app | 36 | Public manifest routes implemented in `sites/wa-aas/src/app`. | Source manifest and canonical page files match all 36 routes. | The public hostname does not serve them: checked `wa-aas.com`, `/login`, `/features`, and `/crm` all redirect to Lead Caravan. |

## Site route and asset index

| Site | Indexed rows | Build/source proof | Public proof | Assets and next improvement |
| --- | ---: | --- | --- | --- |
| `_starter-template` | 3 | Source routes found. Build blocked because standalone `astro` is not installed. | Not applicable. | Six local assets. Add a deterministic install/build validation lane for the scaffold. |
| `bookwithbenji` | 3 | Astro build passed with 3 pages. | `/` and `/booking` return 200. | 16 asset rows, about 2.02 MB. The 1.92 MB `/assets/booking-hero-v2.png` returns HTML publicly, while an older untracked `/assets/social-preview.jpg` still returns JPEG. Fix worker/static asset pass-through, remove deploy drift, then ship WebP/AVIF variants. |
| `keystroke-lock` | 6 | Astro build passed with 6 pages using the committed content snapshot after live content timed out. | Domain redirects to and serves a Wix/Pepyaka site, not this repo. | Ten local assets, about 331 KB. Either attach the domain to this build or mark the repo site as non-public/archived; add live content-service proof before claiming live population. |
| `leadcarvan` | 122 | 72 static source pages, 5 dynamic patterns, 45 concrete dynamic build routes; Astro emitted 117 concrete pages. | Root, `/contact`, `/templates/solar`, and sampled social asset return 200 with expected content types. | 36 asset rows, about 479 KB. Source/public routing is healthy in sampled proof. Next sprint should add broad generated-route HTTP sampling and remove stale registry references to fallback port 3012/Cloudflare Pages. |
| `oneandonlybenji` | 8 | Astro build passed with 8 pages. | Root returns 200; `/projects` canonicalizes to `/projects/`. | 13 asset rows, about 2.11 MB. The 1.83 MB `/assets/brand-hero-v2.png` returns HTML publicly; an older `/assets/social-preview.jpg` remains live but is absent from current source. Fix worker routing and deploy drift, then optimize formats. |
| `wa-aas` | 36 | Canonical Next build passed; `/` is static and the public catch-all is dynamic. | Root and checked routes redirect to Lead Caravan. | No canonical `public/` asset inventory under the Next runtime. Restore hostname ownership or deliberately rename/re-contract the public platform surface. |
| `yourhvacinfo` | 12 | Renderer generated 12 pages; Astro build passed. | DNS does not resolve. | Eight local asset rows, about 78 KB. Attach DNS/tunnel origin, add tenant registry ownership, then verify sitemap, social preview, and forms publicly. |
| `yoursolarinfo` | 39 | Renderer generated 39 pages; Astro build passed. | Root, partner sample page, sourced photo, and placeholder diagram return 200 with correct types. | 172 asset rows, about 7.61 MB. Replace the publicly served placeholder workflow SVG and matching sample Lottie; review the large indirect asset library and keep attribution/rights metadata current. |

## What is routed correctly

1. The subapp manifest guard passes all 12 manifest entries with unique IDs, base paths,
   ports, platform app IDs, and package names.
2. Canonical route-contract integrity/readiness tests pass for Chat, Creative contract,
   Customer Success, Finance, Legal, Tech, and Sandbox.
3. The canonical WA-AAS public Next source has a one-to-one implementation match for all
   36 public manifest routes.
4. All six non-template Astro sites build successfully. The WA-AAS Next runtime also builds.
5. Sampled Lead Caravan and Your Solar Info pages/assets serve correct public content types.
6. Book With Benji, One and Only Benji, and Your Solar Info roots are publicly reachable;
   One and Only Benji canonicalizes nested paths with a trailing slash.

## Routing and guardrail defects

### P0: public hostname ownership

- `wa-aas.com` currently redirects root and checked product/auth paths to the matching
  Lead Caravan path. This conflicts with the public front-end manifest and
  `sites/wa-aas` ownership documentation.
- `scripts/config/domains.mjs` declares `wa-aas.com` as the App Shell production origin,
  while `TENANT_REGISTRY` says Lead Caravan is the primary platform host. Resolve the
  product-domain decision in one canonical config and regenerate tunnel/edge rules.
- `yourhvacinfo.com` does not resolve.
- `keystrokelock.com` resolves to Wix, not the repo build.

### P0: live asset routing

- Book With Benji's hero PNG and One and Only Benji's hero PNG return `text/html` with the
  site document body instead of image bytes. Their live worker/fallback rules are catching
  missing static assets.
- Both sites still serve `/assets/social-preview.jpg` publicly even though that file is not
  present in the current source public roots and current metadata points at the hero PNGs.
  This is deploy/source drift, not a healthy fallback.
- Your Solar Info publicly serves a file explicitly named as a partner sample fallback.

### P1: route contract drift

- App Shell: 4 filesystem routes missing from the canonical contract.
- CRM: 62 implementation inventory routes plus a separate public signing route are outside
  the 21 canonical route entries.
- Projects: 9 router routes are missing from the canonical contract.
- Sandbox: 344 route-map rows are outside the 175 canonical entries.
- Game: manifest/page exists without a route contract.

Contract reconciliation should classify each row as promote, internal allowlist, redirect,
or delete. Do not bulk-add the sandbox inventory without confirming the page still exists.

### P1: broken route tooling

- `bun run quality:shell-routes` fails because CRM passes `allowedDevOrigins` directly to
  `createSubAppNextConfig`; the guard requires shared defaults.
- The route-generation baseline contains seven old violations for front-end, game, and the
  removed standalone sandbox app. Refresh it only after resolving whether each is still valid.
- `bun run dev:domain:origins` cannot start because `check-tunnel-origins.mjs` imports
  `parseDockerPortPairs`, which `clear-dev-ports.mjs` no longer exports.
- Root does not expose `quality:routes:smoke` or `quality:public-routes:audit`; the `launch`
  aliases point to non-existent paths relative to `launch/`. Direct root script execution works.
- `bun run tools:index:check` reports `cliToolCount` drift.

### P1: route test failures

Focused route suite result: 81 passed; 8 failed/error across 19 files.

- App Shell filesystem parity: 4 undocumented routes.
- Projects router parity: 9 undocumented routes.
- Product contract: two data-policy assertions fail because a `bridge` route remains.
- Creative/Product router tests cannot resolve `@wa-aas/experience-sdk/react`.
- CRM route-contract test cannot resolve `@wa-aas/contracts/crm-events`.
- CRM route-manifest test cannot resolve `react/jsx-dev-runtime`.

## Asset findings

### Delivered document surface

Projects publishes 725 asset rows totaling about 24.06 MB. Of those, 719 are Markdown
documents totaling about 20.99 MB under `public/scrolls-docs`. This may be intentional for
the Scrolls library, but it needs an explicit public/auth policy, cache policy, search/index
policy, and a guard against accidentally publishing secrets or internal-only reports.

### Missing local files

The 17 concrete missing file references concentrate in two areas:

- App Shell standalone controller docs: favicon, PWA icons, settings icon, and desktop screenshot.
- Sandbox: favicon/PWA screenshots plus `Brand_Voice_Guide.pdf`,
  `Campaign_Video_Final.mp4`, and `Logo_2024.png` library entries.

These should either be supplied, moved behind runtime asset records, or removed from the UI.

### Remote asset exposure

- Sandbox references 114 remote live media URLs, predominantly Unsplash.
- Creative references 34 remote live media URLs.
- Remaining remote references are spread across App Shell, sites, Tech, and Projects.

Before promotion, vendor critical images or add explicit remote-domain policy, licensing/credit,
dimensions, optimized variants, timeout/error fallback, and content-security-policy coverage.

## Next sprint plan

### Track A: restore canonical public routing

1. Decide whether `wa-aas.com` or `leadcaravan.com` is the platform/App Shell host.
2. Align `PUBLIC_APP_ORIGIN`, core tunnel hostnames, `domains.mjs`, site registry, tenant
   registry, and public front-end contract to that decision.
3. Acceptance: exact HEAD/GET checks for `/`, `/login`, `/features`, `/crm`, and one subapp
   route return the intended host/status without cross-brand redirects.
4. Attach `yourhvacinfo.com`; either attach Keystroke Lock to the repo origin or explicitly
   mark the repo site non-live.

### Track B: fix live asset delivery

1. Fix Book With Benji and One and Only Benji worker/static routing so existing asset paths
   return `image/png`, not HTML.
2. Remove stale deployed-only social preview files or restore them to source and metadata.
3. Convert the two hero PNGs to responsive WebP/AVIF plus fallback and explicit dimensions.
4. Replace the live Solar sample fallback SVG/Lottie with final partner workflow assets.
5. Acceptance: content-type checks, byte signatures, browser screenshots, and no broken image
   requests on home/nested routes.

### Track C: reconcile route contracts

1. Burn down App Shell 4 and Projects 9 parity gaps first because tests already name them.
2. Split CRM's 62 implementation-only routes into canonical, internal, redirect, or removal.
3. Rebuild the sandbox route inventory from the current router and retire stale rows.
4. Add a Game route contract.
5. Acceptance: route-contract parity tests green and CSV `implemented-uncontracted` count reduced
   to intentional documented exceptions only.

### Track D: restore audit tooling

1. Fix CRM shared Next config usage and refresh the route-generation baseline deliberately.
2. Restore `parseDockerPortPairs` ownership or move it into a shared parser module.
3. Correct root/launch smoke aliases and fix missing test dependency/alias resolution.
4. Refresh the generated tools index.
5. Acceptance: manifest, route-generation, domain-origin, route smoke, public-route audit, and
   focused route tests all start from documented wrapper commands.

### Track E: asset governance

1. Decide whether the 719 public Scrolls Markdown documents are intentionally public.
2. Add a generated public-asset manifest with reference state, rights/credit, dimensions,
   cache policy, and public/private visibility.
3. Vendor or govern the 148 Sandbox/Creative remote assets before those routes graduate.
4. Acceptance: no missing references, no unowned placeholders on public pages, and critical
   images have optimized variants and fallbacks.

## Verification evidence

| Check | Result |
| --- | --- |
| `bun run quality:shell-manifest` | Pass: 12 manifest apps validated. |
| `bun run quality:shell-routes` | Fail: 1 new CRM config violation beyond 7 baseline violations. |
| Focused 19-file route test suite | 81 pass; 8 fail/error. |
| Astro builds | Six real sites pass; starter template blocked by missing `astro`. |
| WA-AAS Next build | Pass; `/` static plus dynamic catch-all. |
| Direct local workspace smoke | Blocked: shell not listening on `localhost:3000`. |
| Public browser audit | Blocked: Chromium sandbox host `Operation not permitted`. |
| Domain-origin wrapper | Fail before probes: missing `parseDockerPortPairs` export. |
| Tools index check | Fail: `cliToolCount` drift. |
| Public HTTP checks | Lead, Solar, Book, One roots reachable; HVAC DNS unresolved; Keystroke serves Wix; WA-AAS redirects to Lead. |

## Important interpretation notes

- A successful static build proves route generation, not backend form/payment/chat execution.
- A route contract marked `ready` is source policy, not proof that the local or public runtime
  served it during this audit.
- `local-present-indirect-or-unused` is intentionally conservative. Registry-rendered assets can
  be valid without a direct literal reference; the next sprint asset manifest should distinguish
  indirect use from dead files.
- Public proof was sampled across ownership boundaries and known problem paths. The CSV does not
  claim that every one of the 1,257 rows received an individual public HTTP request.
