# Repository Routing Completion Report — 2026-07-17

> Execution follow-up, 2026-07-17: the original R1/R2 source defects are resolved. Tools now has one canonical 125-entry source with 125/125 projection parity and zero drift. All seven deployable sites build, and the refreshed 224-row/185-built-route crawl reports zero unresolved local targets. The report's original zero/125 and 17-broken-target observations are retained below as superseded baseline findings, not current state. Production route dispositions and runtime/auth/browser/backend/DNS/public proof remain open.

Status: Source/build assessment complete; remediation and runtime proof open

Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/59a2b3d09e2b06a3c384de4b3156267844d4b0e923da6f9da4313fa86dd07fa8`

## Related artifacts

- Generated control surface: [`ROUTE_MASTER_INDEX.md`](../../knowledge-base/Scrolls/indexes/ROUTE_MASTER_INDEX.md)
- Completion strategy: [`REPO_ROUTING_COMPLETION_STRATEGY_2026-07-17.md`](../../knowledge-base/Scrolls/strategies/REPO_ROUTING_COMPLETION_STRATEGY_2026-07-17.md)
- Live execution checklist: [`REPO_ROUTING_COMPLETION_CHECKLIST_2026-07-17.md`](../../Scrolls/checklists/REPO_ROUTING_COMPLETION_CHECKLIST_2026-07-17.md)
- Machine-readable route inventory: [`all-apps-tools-sites-route-asset-index-2026-07-15.csv`](../data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv)
- Historical broad audit: [`ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md`](ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md)

## Executive finding

The repository now has a deterministic, generated page-route inventory across apps, Sandbox, Tools, and standalone sites. Contract coverage is materially better than the 2026-07-15 broad audit: App Shell, Projects, and Game no longer have implementation-only page routes, and CRM is down to 47 explicit contract candidates. The index itself is healthy, but the routing system is not complete.

The remaining completion work is concentrated in four areas:

1. **Disposition debt:** 392 implementation-only rows remain—344 Sandbox internal exceptions, 47 CRM contract candidates, and one App Shell compatibility path.
2. **User-facing source divergence:** the rendered `/tools` surface currently exposes none of the 125 workbench catalog placements, leaving two incompatible notions of the Tools experience.
3. **Broken built-page assets:** the site crawl reports 17 unresolved targets across Book With Benji and Your HVAC Info.
4. **Proof debt:** current source/build checks do not prove exact runtime, browser, auth, backend-submit, DNS, edge, or public-host behavior.

Completion should therefore be measured by contract convergence, visible route integrity, asset correctness, and proof-lane closure—not merely by the existence of a comprehensive index.

## Current baseline

### Generated inventory

| Inventory | Current count | Meaning |
| --- | ---: | --- |
| Complete route rows | 1,319 | App pages, public pages, Sandbox pages, site pages, templates, and tool pages |
| Asset rows | 1,171 | Source and available build-output asset references paired with the base inventory |
| Canonical route rows | 524 | Contracted app, public, Sandbox, and tool routes |
| Redirect rows | 174 | Explicit compatibility or ownership redirects |
| Implementation-only rows | 392 | Source implementations without canonical contract membership |
| Site/source rows | 229 | Standalone-site and starter-template pages, which do not use app route contracts |
| Sandbox crosswalk rows | 365 | Logical Sandbox-to-native-app route ownership candidates |
| Focused native-app rows | 431 | 306 Chat/CRM/Projects/Finance/Creative plus 125 Success/Product/Legal/Tech/Game rows |
| Tool catalog placements | 125 | Workbench catalog entries across 13 categories |
| Logical tool routes | 57 | Normalized routes from 84 raw tool route declarations |
| Standalone-site rows | 224 | Source/build inventory; 185 concrete built routes |

The row families overlap by design. The focused app, Sandbox, Tools, and site indexes are views over the base inventory, not additional routes to add to 1,319.

### Implementation-only disposition

| Decision class | Rows | Accountable lane | Review date | Completion state |
| --- | ---: | --- | --- | --- |
| `internal-only-exception` | 344 | Sandbox extraction program | 2026-10-01 | Classified, not reduced or runtime-proven |
| `contract-candidate` | 47 | CRM route ownership | 2026-08-15 | Candidate dispositions and behavior proof open |
| `redirect-compatibility-path` | 1 | App Shell routing | 2026-10-01 | Intentional but requires retention/removal review |

All 392 rows now have a class, owner, and review date. That is governance progress, not completion: the repo-wide quality lane still targets fewer than 50 intentional implementation-only exceptions.

## Readiness scorecard

| Lane | Status | Current evidence | What remains |
| --- | --- | --- | --- |
| Generated inventory | Green | All six route-index families are generated and the full drift check is green | Keep generation in the change gate |
| Contract classification | Yellow | Zero unclassified implementation-only rows | Execute CRM and Sandbox dispositions; reach the accepted exception target |
| Navigation/discovery | Red | Contract/navigation source work exists, but Tools has 125 workbench placements and zero rendered placements | Establish one catalog source and prove visible navigation parity |
| Standalone-site source/build | Yellow | Seven deployable site builds pass | Fix 17 unresolved built-page targets and decide starter-template build policy |
| Runtime/browser/auth | Open | No fresh exact-host runtime or browser sweep in this refresh | Exercise canonical, redirect, denied, loading, failure, and ready states |
| Backend-submit | Open | Deliberately not inferred from page rendering | Pair critical browser journeys with backend read/write proof |
| DNS/edge/public host | Yellow/stale | Dated 2026-07-16 probes exist in the site lane | Re-probe after fixes and record current ownership/content-type behavior |
| Artifact durability | Yellow | Generated files and the active checklist exist locally | Resolve ignored/untracked policy and the coverage-map gaps |
| Backend/API route scope | Not assessed | The generator intentionally indexes page routes | Make and record a companion-index scope decision |

## Findings and priorities

### R1 — P0: Tools discovery has two incompatible sources

The focused Tools index now sees 125 placements in the workbench catalog across 13 categories, but the rendered `/tools` page contains zero of those placements. `ToolWorkbenchPage` has no current route/import consumer outside its own definition. The older Tools checklist recorded 102 rendered placements versus 125 workbench placements and 72 raw/54 logical routes; those counts are a dated snapshot and are no longer the current source truth.

**Consequence:** a comprehensive catalog can be maintained without any corresponding user-visible discovery surface, while tests and reports can compare the wrong pair of sources.

**Required outcome:** select one canonical catalog model, route a user-facing surface to it, enforce visibility/ownership parity, and retire the redundant source.

### R2 — P0: Seventeen local built-page asset targets are unresolved

The standalone-site crawl reports:

- five broken nested paths from Book With Benji `/booking/confirmed`: `/booking/assets/favicon.svg`, `/booking/styles.css`, `/booking/site-config.js`, `/booking/site.js`, and `/booking/app.js`;
- `/styles.css` missing from every one of the 12 generated Your HVAC Info pages.

**Consequence:** a successful framework build can still produce pages that request missing or incorrectly rooted assets.

**Required outcome:** correct the paths or emitted assets, rebuild all deployable sites, and require zero unresolved local asset targets.

### R3 — P1: Classification has not yet converged into route ownership

The master index contains 392 classified implementation-only routes. CRM's 47 are explicit contract candidates and Sandbox owns 344 exceptions—314 page rows plus 30 tool rows. Classification makes the debt reviewable, but it does not determine whether a user-visible route should be promoted, redirected, retired, or kept internal.

**Consequence:** broad internal registries can remain indefinitely outside normal route, navigation, permission, telemetry, and removal controls.

**Required outcome:** execute the existing CRM disposition lane, partition Sandbox in owned batches, and reduce the repo-wide exception count below 50 unless architecture owners explicitly revise that target.

### R4 — P1: Runtime and browser readiness remain unproven

The current refresh proves source, contract, registry, filesystem, build-output, and generator consistency. It did not establish the exact currently mounted App Shell runtime, authenticated rendering, permission boundaries, backend mutations, or exhaustive redirect behavior. The dedicated Sandbox checklist still has its 365-route browser and HTTP proof open.

**Consequence:** source-green routes may still fail behind auth, stale mounts, route wrappers, lazy chunks, permissions, data dependencies, or browser-only behavior.

**Required outcome:** preserve separate HTTP, authenticated browser, permission, backend-submit, and exact-checkout proof records. Do not close this lane from static tests.

### R5 — P1: Public-host evidence needs a current recheck

The 2026-07-16 standalone-sites lane recorded several external signals: WA-AAS samples redirected toward Lead Caravan, Your HVAC Info DNS was unresolved, Keystroke Lock appeared externally owned by Wix, Book With Benji and One and Only Benji hero asset requests returned HTML, and sampled Lead Caravan/Your Solar Info paths were healthy.

Those observations are useful prior evidence, but they were not refreshed as part of this index pass.

**Required outcome:** re-probe intended domains after source fixes, distinguish DNS/TLS/edge/HTTP/browser results, and reconcile deployed ownership with repo declarations.

### R6 — P1: The artifact graph is locally useful but not fully durable

The route generators and knowledge-base outputs are currently outside normal tracked-change visibility in parts of this checkout, while active checklist/report export lanes have their own ignore policy. In addition, `bun run index:refresh:coverage:check` is red on three non-routing artifacts:

- `apps/app-shell-app/platform-ops/scripts/db/foreign-key-index-risk-decisions.json`
- `launch/.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json`
- `launch/.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`

The full route drift check and `bun run index:check` are green, so these are governance residuals rather than evidence of route-index drift.

**Required outcome:** decide the durable tracking/publishing policy and repair or explicitly disposition the three coverage-map gaps.

### R7 — P2: Backend/API routes are outside the index scope

The master generator intentionally inventories page routes and related assets. Backend handlers, API endpoints, event contracts, and service-to-service routes are not included.

**Consequence:** “entire repo routing index” must not be interpreted as full network/API coverage.

**Required outcome:** decide whether a separately generated API/backend route inventory is needed, who owns it, and how it links to page-route/backend-submit proof.

## Improvement since the 2026-07-15 audit

The historical broad report remains useful for its dated asset and public-host observations, but its source-route counts are superseded by the generated index. Since that audit:

- App Shell's four former source/contract gaps are reconciled: 21 canonical routes and four redirects, with zero implementation-only rows.
- Projects' nine former gaps are reconciled: 40 canonical routes and 14 redirects, with zero implementation-only rows.
- Game now has a canonical route contract.
- CRM's earlier 62 implementation-only rows are reduced to 47 classified candidates.
- The focused route suite has passed 87 tests with 332 assertions in the existing repo-wide execution lane.
- Every remaining implementation-only row has a decision class, owner, and review date.

These changes make the next phase an execution and proof program rather than another discovery-only audit.

## Existing execution lanes

| Workstream | Existing owner artifact | Relationship to this report |
| --- | --- | --- |
| Repository quality gates | [`repo-wide-improvement-execution-checklist-2026-07-16.md`](../../Scrolls/checklists/repo-wide-improvement-execution-checklist-2026-07-16.md) | Owns the below-50 exception, zero-missing-asset, browser, backend, and operational gates |
| Sandbox runtime | [`sandbox-route-runtime-verification-2026-07-16.md`](../../Scrolls/checklists/sandbox-route-runtime-verification-2026-07-16.md) | Owns exhaustive 365-route Sandbox HTTP/browser proof |
| CRM dispositions | [`crm-deferred-route-disposition-execution-2026-07-16.md`](../../apps/CRMscrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md) | Owns candidate-by-candidate behavior, rollout, redirect, and retirement evidence |
| App Shell navigation | [`app-shell-navigation-classification-checklist-2026-07-16.md`](../../Scrolls/checklists/app-shell-navigation-classification-checklist-2026-07-16.md) | Owns navigation classification and its verifier follow-ups |
| Tools inventory | [`tools-page-ownership-index-2026-07-16.md`](../../Scrolls/checklists/tools-page-ownership-index-2026-07-16.md) | Historical inventory; current counts must be reconciled with the generated index |
| Tools implementation | [`tool-folder-launchpad-integration-checklist-2026-07-04.md`](../../Scrolls/checklists/tool-folder-launchpad-integration-checklist-2026-07-04.md) | Owns route/catalog/launchpad integration work |
| Standalone sites | [`standalone-sites-routing-index-2026-07-16.md`](../../Scrolls/checklists/standalone-sites-routing-index-2026-07-16.md) | Owns source/build/public route evidence and the 17 asset targets |

The new umbrella checklist links these lanes and defines cross-repository acceptance criteria; it does not replace their detailed work.

## Verification completed for this assessment

- All seven deployable standalone-site builds passed. Keystroke Lock used the committed content snapshot after the live content fetch was unavailable.
- `_starter-template` remains outside that green set because its standalone Astro dependency is not installed under its current build contract.
- `bun test scripts/quality/route-index-master.test.mjs` passed: 6/6.
- The Tools ownership generator passed syntax validation.
- `bun run route:index:check:all -- --skip-site-builds` passed and reported all selected route indexes current.
- `bun run index:check` exited successfully and the route index graph is link-green.
- `bun run index:refresh:coverage:check` remains red on the three unrelated unmapped artifacts listed in R6.

## Completion acceptance criteria

Routing is complete only when all of the following are true:

1. The generated route and asset indexes are current after the final source change.
2. Fewer than 50 implementation-only rows remain, each intentional, non-user-facing, owner-approved, and review-dated—or a documented architecture decision establishes a different threshold.
3. CRM candidates and expired compatibility paths are fully promoted, redirected, retired, or explicitly retained with evidence.
4. One reachable Tools catalog is the source of truth, with zero source/route/category/visibility drift.
5. Site builds and generated crawls report zero unresolved local asset targets.
6. User-visible navigation, nested matching, redirects, query preservation, and not-found behavior pass focused tests.
7. Exact-checkout runtime, authenticated browser, permission, backend-submit, and public-host evidence is current for the routes promoted to production readiness.
8. Index coverage and artifact-durability decisions are recorded and green.
9. Backend/API route scope is explicitly accepted or assigned to a companion-index program.

The linked strategy sequences that work; the linked checklist is the live burn-down record.
