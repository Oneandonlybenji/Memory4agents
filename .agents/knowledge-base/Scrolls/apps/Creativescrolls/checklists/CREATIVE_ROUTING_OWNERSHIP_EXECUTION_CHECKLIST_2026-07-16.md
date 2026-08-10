# Creative Routing Ownership Execution Checklist — 2026-07-16

Status: blocked at the compatibility-removal release gate. Implementation and
pre-release proof are complete; seven rows await the first qualifying normal
release and its 30-day/two-release observation evidence.

Goal: execute the ownership decisions in the
[Creative Routing Ownership Audit](../../../../../reports/frontend-and-design/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md)
using the
[Creative Routing Ownership Improvement Strategy](../strategies/CREATIVE_ROUTING_OWNERSHIP_IMPROVEMENT_STRATEGY_2026-07-16.md).

## Artifact Preparation

- [x] Audit all `104` currently contracted Creative routes.
- [x] Classify each contracted route exactly once.
- [x] Identify the five router paths missing from the route contract.
- [x] Count and classify the `25` direct Sandbox page imports.
- [x] Write the report and improvement strategy with reciprocal links.

## P0 — Route Ownership Contract

- [x] Add explicit canonical-owner and route-kind semantics to the Creative route model.
- [x] Represent canonical pages, compatibility redirects, and retired routes separately.
- [x] Add a test requiring every mounted Creative router path to be present in the ownership contract or explicitly excluded.
- [x] Add a test requiring every compatibility destination to exist in the destination app route contract.
- [x] Add a test preventing moved or retired routes from appearing in Creative navigation or command-palette results.
- [x] Document the ownership fields beside `apps/creative-app/src/app/route-registry.ts`.

## P0 — Router And Contract Drift

- [x] Add `/creative/campaigns/:id` as a Creative preview record route.
- [x] Classify `/creative/sales/accounts/:accountId` with the Sales migration family.
- [x] Register `/creative/settings` as a compatibility redirect to `/profile`.
- [x] Register `/creative/billing` as a compatibility redirect to `/profile?section=billing`.
- [x] Delete the duplicate `/creative/studios/social-account-ops` router mount.
- [x] Keep `/creative/social-account-ops` as the sole Creative channel route.
- [x] Remove the root `/design-system/*` redirect into Creative.
- [x] Verify zero unexplained differences between the router and route contract.

## P0 — App Shell Ownership Moves

- [x] Confirm the App Shell canonical destination for the route/page catalog.
- [x] Confirm or build an admin-gated App Shell destination for the global staged Airtable browser.
- [x] Move `/creative/icons` into the App Shell Design System surface.
- [x] Move `/creative/api-access` into backend-managed App Shell developer access.
- [x] Move `/creative/design-system` into App Shell with a Creative-specific filter or section.
- [x] Add compatibility redirects for all five moved Creative URLs.
- [x] Remove all five routes from Creative sidebar, Labs catalog, and command palette.
- [x] Replace internal Creative links with the canonical App Shell destinations.
- [x] Replace the Airtable endpoints' ordinary Creative access gate with the approved admin/data-operations policy.
- [x] Delete the fake local API-key creation/revoke implementation after the App Shell destination is live.
- [x] Add redirect-use telemetry for the five compatibility routes.

## P0 — CRM/Sales Ownership Moves

- [x] Map each of the eleven contracted Sales routes to a canonical CRM/Sales destination.
- [x] Map `/creative/sales/accounts/:accountId` to the canonical CRM account route.
- [x] Add compatibility redirects for the Sales route family.
- [x] Remove the Sales group from Creative navigation and route catalogs.
- [x] Migrate Creative-internal links that still target `/creative/sales/**`.
- [x] Preserve Creative campaign/creative handoffs without preserving Sales page ownership.
- [x] Add compatibility-use telemetry for the Sales redirects.
- [x] Add focused tests for each redirect family and representative record route.

## P1 — Return Template And Analytics Prototypes To Sandbox

- [x] Remove the six template subtype routes from Creative canonical routes.
- [x] Redirect template subtype URLs to `/creative/templates` until native subtype filtering exists.
- [x] Remove the six imported analytics/source routes from Creative canonical routes.
- [x] Redirect imported analytics/source URLs to `/creative/reporting`.
- [x] Remove the related `@sandbox/pages/templates/*` imports.
- [x] Remove the related `@sandbox/pages/analytics/*`, Metrics, and Sources Information imports.
- [x] Verify Templates and Reporting preserve the necessary user handoffs.

## P1 — Return Generic Labs And References To Sandbox

- [x] Remove `/creative/cms` from the Creative contract and navigation.
- [x] Remove `/creative/charts` from the Creative contract and navigation.
- [x] Remove `/creative/maps` from the Creative contract and navigation.
- [x] Remove `/creative/custom-visuals` from the Creative contract and navigation.
- [x] Remove `/creative/word-of-mouth` from the Creative contract and navigation.
- [x] Move or redirect `/creative/color-pickers` to the approved Sandbox/App Shell reference owner.
- [x] Move or redirect `/creative/color-lab` to the approved Sandbox/App Shell reference owner.
- [x] Move or redirect `/creative/motion-lab` to the approved Sandbox/App Shell reference owner.
- [x] Move `/creative/landing-pages/visitor-url-fingerprint-lab` to Sandbox diagnostics.
- [x] Delete the corresponding direct Sandbox imports from Creative.
- [x] Add compatibility redirects and telemetry where old deep links must survive.

## P1 — Resolve Conditional Creative Studios

- [x] Decide keep-or-return for Camera Capture.
- [x] Decide keep-or-return for Video Editor.
- [x] Decide keep-or-return for AI Studio.
- [x] Decide keep-or-return for Voice Studio.
- [x] Decide keep-or-return for Characters.
- [x] Decide keep-or-return for Avatar Studio.
- [x] Decide keep-or-return for World Builder.
- [x] For each kept studio, record product owner, data owner, write path, provider/runtime boundary, and acceptance tests.
- [x] Move every kept implementation into a Creative-owned feature folder.
- [x] Redirect every rejected studio to its Sandbox prototype.
- [x] Remove all seven direct `@sandbox/pages/*` imports from the final Creative runtime.

## P1 — Retire Placeholder And Captured-Site Routes

- [x] Remove `/creative/promotions` until a real promotions workflow is approved.
- [x] Delete `/creative/recreate`.
- [x] Delete the three `/creative/recreate/<timestamp>_advanced_dupe` routes.
- [x] Delete the three `/creative/<timestamp>_advanced_dupe` routes.
- [x] Remove recreate/advanced-dupe entries from the route registry and catalog.
- [x] Remove captured external HTML/iframe execution from the Creative app.
- [x] Preserve useful reports and screenshots under the evidence/artifact lanes.
- [x] Add a guard preventing timestamped scraped-site route directories under `apps/creative-app/src/app`.

## P1 — Navigation And IA Cleanup

- [x] Keep production navigation limited to ready canonical Creative routes.
- [x] Keep Labs navigation limited to Creative-owned preview routes.
- [x] Keep compatibility redirects direct-link-only.
- [x] Exclude App Shell, Sandbox, CRM/Sales, and retired routes from Creative command-palette results.
- [x] Update the All Routes catalog to distinguish canonical pages from compatibility redirects.
- [x] Confirm sidebar group order remains Workspace, Library, Measurement, Operations, and Labs.
- [x] Update `ALPHA_READINESS.md`, `PRODUCTION_SCOPE.md`, and `WHAT_NEEDS_TO_BE_MADE.md` to match the final route set.

## P1 — Focused Source Verification

- [x] Resolve the `@wa-aas/experience-sdk/react` test-loading blocker affecting `route-registry.test.ts`.
- [x] Run `bun test route-contract.test.ts route-registry.test.ts sandbox-dependency-boundary.test.ts` from `apps/creative-app/src/app`.
- [x] Run Creative navigation and command-palette tests.
- [x] Run Creative `check-types`.
- [x] Verify direct `@sandbox/pages/*` imports in Creative are zero.
- [x] Verify the canonical Creative route target is approximately `60`, with redirects counted separately (`54` canonical, `47` redirects).
- [x] Run `git diff --check` on the ownership migration.

## P2 — Structural Verification

- [x] Run `bun run quality:shell-manifest`.
- [x] Run `bun run quality:shell-routes`.
- [x] Run the cross-app boundary guard directly; the checklist alias is absent.
- [x] Run the app/service boundary guard directly; the checklist alias is absent.
- [x] Run `bun run check:repo-structure`.
- [x] Record unrelated pre-existing failures separately from migration regressions.
- [x] Update the App Shell/Sandbox bridge inventory after direct imports are removed.
- [x] Run `bun run memory:refresh` after ownership and placement changes land.

## P2 — Runtime And Browser Proof

- [x] Verify the exact checkout mounted by the Creative and App Shell runtimes; the running Docker App Shell is mounted from `WA-AAS_Sales_send`, not this checkout.
- [x] Verify authenticated loading for representative retained Creative routes.
- [x] Verify all five App Shell compatibility redirect routes.
- [x] Verify representative CRM/Sales compatibility redirects, including account detail.
- [x] Verify template and analytics redirects.
- [x] Verify generic lab/reference redirects.
- [x] Verify retained studios load Creative-owned implementations.
- [x] Verify retired URLs produce the approved redirect or not-found behavior.
- [x] Capture browser evidence for desktop and mobile Creative navigation after cleanup.
- [x] Record route-state headers and backend failures separately from rendered-page proof.

## P2 — Compatibility Route Removal

- [x] Define the compatibility-use telemetry threshold.
- [x] Register `creative.compatibility_redirect.used` in the generated frontend/backend platform-event catalog.
- [x] Classify redirect hits as internal, external, or direct without retaining referrer content in the event-specific metadata.
- [x] Add and execute the read-only 30-day/14-day threshold query for every compatibility family.
- [x] Record the release/telemetry observation ledger under Creative readiness.
- [ ] Observe redirects for at least 30 days or two normal releases.
- [x] Migrate repo-owned live internal links, prompts, and focused tests to canonical destinations.
- [x] Classify remaining historical/generated route mentions as non-navigation evidence rather than live internal links.
- [x] Add a regression guard preventing compatibility URLs from returning to live app source outside contract/proof allowlists.
- [ ] Confirm external user bookmarks no longer require compatibility routes.
- [ ] Remove App Shell compatibility URLs after the threshold is met.
- [ ] Remove CRM/Sales compatibility URLs after the threshold is met.
- [ ] Remove Creative-consolidation compatibility URLs after the threshold is met.
- [ ] Remove Sandbox compatibility URLs after the threshold is met.
- [ ] Re-run route-contract, navigation, structural, and browser proof after deletion.

### Blocked audit — 2026-07-17

- Rechecked at `2026-07-17T06:17:57Z` on branch
  `security/rbac-hardening` at commit
  `3a063256ec0dfe9e9808f32201e43fd0e2a52e28`.
- The only repository tag remains `pre-optimize-backup`.
- The current commit and tag still predate both `route-ownership.ts` and the
  cataloged `creative.compatibility_redirect.used` event.
- No qualifying normal release exists, so there is no production observation
  window or external-bookmark evidence to evaluate and none of the four
  compatibility families may be removed.
- Unblock by shipping a normal release containing the ownership contract,
  compatibility routes, catalog entry, generated backend catalog, and redirect
  origin metadata. Record that release in the readiness ledger, then collect
  either 30 days or two normal releases of production telemetry and run the
  retirement query against a production read replica.

## Completion Gate

- [x] Creative contains only canonical Creative product pages and explicitly approved Creative Labs.
- [x] Creative canonical routes are approximately `60`, with compatibility redirects represented separately (`54` and `47` respectively).
- [x] Direct `@sandbox/pages/*` imports from Creative equal zero.
- [x] App Shell owns shared admin, developer-access, route-catalog, and design-system surfaces.
- [x] CRM/Sales owns pipeline, outreach, account, and sales-operations routes.
- [x] Generic prototypes and diagnostics live in Sandbox.
- [x] Promotions and captured-site reconstruction routes are absent.
- [x] Router, route contract, navigation, and ownership metadata agree.
- [x] Focused source, structural, runtime, and browser proof is recorded.

## Execution Evidence And Open Stop State

Completed evidence:

- ownership inventory: `54` canonical, `47` compatibility redirects, `8` retired;
- focused Creative route suite: `63` passed, `0` failed;
- Creative `tsc --noEmit`: passed;
- App Shell route-contract suite: `17` passed;
- CRM contract suite: `5` passed, and CRM contract typecheck passed;
- focused Creative Airtable authorization-policy test: passed;
- shell manifest and shell route checks: passed;
- direct app/service-boundary checker: passed with `0` violations;
- cross-app checker: executed and reported `32` unrelated existing violations;
- repo-structure checker: executed and reported `1,156` unrelated existing
  generated-artifact/whitespace violations;
- direct Creative `@sandbox/pages/*` imports: `0`;
- the exact Docker mount was inspected and belongs to another checkout;
- a freshly built current-checkout backend returned `200` for login,
  `/backend/session/check`, `/backend/profile`, and `/backend/creative`;
- the exact current-checkout Creative runtime on port `3105` passed the durable
  authenticated routing matrix: `17` passed, `0` failed;
- retained Creative, Campaigns, Clip Editor, and Creative Builder pages rendered
  without an error boundary or update-depth failure;
- App Shell, CRM/Sales, Creative-consolidation, and Sandbox compatibility routes
  reached their expected handoff URLs;
- Promotions and a timestamped duplicate rendered the explicit retired
  not-found page;
- browser proof is recorded in
  `output/playwright/creative-routing-runtime-proof-2026-07-16.json` and
  `output/playwright/creative-authenticated-retained-current-2026-07-16.png`;
- the Creative compatibility event is now accepted by the shared frontend
  catalog and generated backend Kotlin catalog instead of being rejected before
  transport;
- the final Creative compatibility suite passed `17/17`, the frontend catalog
  and generation suite passed `9/9`, and both affected TypeScript packages
  passed `check-types`;
- the focused backend catalog membership and required-metadata tests passed
  under an isolated Gradle build root; the full catalog class retains two
  unrelated existing expectation failures for the `game` app set and the
  absent `shell.profile.account.deletion_requested` event;
- redirect telemetry records an `internal`, `external`, or `direct` origin
  classification without event-specific referrer content;
- `apps/app-shell-app/platform-ops/scripts/db/creative-compatibility-retirement.sql`
  executes against `platform_event_log` and reports all four removal families;
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/readiness/creative-routing-compatibility-observation.json`
  records current release evidence and the non-qualifying local baseline;
- the live-link guard found and corrected stale Social Accounts links in App
  Shell and Sandbox plus a generated Chat command body, then passed with no
  remaining live-source violations.

Open stop state:

- the running Docker App Shell cannot be used as proof because it mounts
  `WA-AAS_Sales_send`;
- the exact-checkout App Shell manifest points at Creative port `3005`, which
  served an older bundle, so exact Creative proof used the direct port `3105`
  runtime with the exact backend on port `8180`;
- cross-app browser checks prove the full-document handoff URL from Creative;
  they do not claim that destination pages rendered inside the direct Creative
  server;
- local realtime token requests returned `500` because `ably.key` was absent;
  the retained routes still rendered and realtime configuration is outside this
  routing ownership checklist;
- repo-owned live links, prompts, and focused tests use canonical destinations,
  while historical/generated mentions are non-navigation evidence; external
  bookmarks remain covered by compatibility telemetry;
- the current commit and the only existing tag both predate
  `route-ownership.ts`; the catalog event was also absent from the current
  commit, so no prior run can count as a qualifying release observation;
- compatibility deletion is intentionally time-gated until at least `30` days
  or two normal releases of telemetry meet the strategy threshold;
- no first qualifying normal release is recorded, so the observation timer
  cannot yet be considered complete and no compatibility family is eligible
  for deletion.
