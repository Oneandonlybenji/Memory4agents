# Creative Routing Ownership Improvement Strategy — 2026-07-16

Source report:
[CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md](../../../../../reports/frontend-and-design/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md)

Execution checklist:
[CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md](../checklists/CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md)

## Goal

Reduce the Creative app from a mixed product/prototype/platform route container
into a coherent Creative workspace with:

- one explicit canonical owner for every route;
- Creative navigation containing only Creative workflows;
- App Shell handling shared administration and reference surfaces;
- Sandbox containing prototypes and diagnostics;
- Sales/CRM handling revenue execution;
- compatibility redirects separated from canonical routes; and
- no direct Sandbox page imports in the final Creative product runtime.

## Target State

The audited contract contained `104` rows. Execution produced `54` canonical
Creative routes:

- the clearly Creative-owned product and approved-Labs routes;
- the campaign detail record route;
- the native Clip Editor and Creative Builder;
- no rejected Sandbox studio prototypes.

The remaining paths are represented separately as `47` compatibility redirects
and `8` retired routes.

Moved URLs may remain temporarily as compatibility redirects, but they must not
count as Creative canonical routes or appear in Creative navigation.

## Strategic Principles

### Canonical ownership before implementation movement

Decide the final owner and destination before moving page files. A file move
without a route/contract decision merely relocates ambiguity.

### Preserve links while removing duplicate IA

Move routes in this order:

1. remove the route from navigation and command-palette discovery;
2. add a compatibility redirect to the canonical owner;
3. add telemetry for compatibility-route use;
4. migrate bookmarks, tests, and internal links;
5. remove the old route after the traffic threshold is met.

### Product previews are allowed; ownerless previews are not

A preview may remain in Creative Labs when its durable workflow belongs to
Creative. A generic demo or imported Sandbox page should not become
Creative-owned solely because it has a `/creative` URL.

### Keep contracts honest

Canonical routes, compatibility redirects, navigation, router mounts, and
readiness metadata must be derived from or tested against one ownership
contract.

## Phase 0 — Introduce Route Ownership Governance

Extend the Creative route model so it can distinguish:

- canonical Creative page;
- Creative Labs preview;
- App Shell compatibility redirect;
- Sandbox compatibility redirect;
- CRM/Sales compatibility redirect; and
- retired route.

Recommended fields or equivalent:

```ts
type CreativeCanonicalOwner =
  | "creative"
  | "app-shell"
  | "sandbox"
  | "crm-sales"
  | "retired";

type CreativeRouteKind =
  | "canonical"
  | "compat-redirect"
  | "retired";
```

Do not overload `alphaReadiness` or `alphaRouteOwner` to carry all ownership
semantics. Readiness answers whether a route is ready; ownership answers where
it belongs.

Add tests requiring:

- every mounted route to be canonical, redirected, or intentionally excluded;
- every canonical Creative route to have `canonicalOwner: "creative"`;
- moved routes to stay out of navigation;
- redirect targets to exist in the destination app contract;
- no retired route to remain mounted.

## Phase 1 — Reconcile Router And Contract

Correct the five known mismatches:

- add `/creative/campaigns/:id`;
- classify `/creative/sales/accounts/:accountId` with Sales;
- classify `/creative/settings` as a shell redirect;
- classify `/creative/billing` as a shell redirect;
- delete `/creative/studios/social-account-ops`.

Remove the top-level `/design-system/*` redirect into Creative.

Acceptance gate:

- the router and route contract have zero unexplained differences;
- record patterns are normalized consistently;
- route-registry tests load and pass without unrelated mirrored-component
  dependency failures.

## Phase 2 — Move Shared Platform Concerns To App Shell

Create or confirm App Shell destinations for:

- route/page catalog;
- staged Airtable/admin data browser;
- icon and design-system references;
- developer/API access;
- Creative-filtered design-system diagnostics.

Then:

- redirect the five Creative compatibility URLs;
- remove them from Creative navigation and command palette;
- replace Creative-internal links with canonical App Shell URLs;
- keep Creative-specific data views only when the data is organization-scoped
  and part of a Creative workflow.

Security gate:

- the global staged Airtable browser must use an admin authorization policy,
  not ordinary `app.creative.access`;
- no fake locally generated API key may be presented as a real credential.

## Phase 3 — Move Sales Migration Routes

Agree on canonical CRM/Sales destinations for the eleven contracted sales routes
and the account detail route.

Implementation sequence:

1. add destination routes or map to existing CRM equivalents;
2. add Creative compatibility redirects;
3. remove Sales groups from Creative sidebar/catalog;
4. migrate internal links and tests;
5. record compatibility-use telemetry;
6. remove the Creative implementations after the deprecation threshold.

Creative retains campaign creation and creative performance. CRM/Sales retains
pipeline, account, outreach, meeting-quality, territory, and revenue operations.

## Phase 4 — Return Generic Prototypes To Sandbox

Remove the 21 Sandbox/reference routes from the Creative canonical contract.

For existing deep links, either:

- redirect to the matching `/sandbox/**` page; or
- redirect to the canonical Creative page when the imported route is redundant,
  such as Reporting or Templates.

Preferred canonical outcomes:

| Current group | Canonical outcome |
| --- | --- |
| Template subtypes | `/creative/templates` until native filters exist |
| Imported analytics | `/creative/reporting` |
| CMS/charts/maps/custom visuals/word of mouth | Matching Sandbox tools |
| Color and motion references | App Shell Design System or Sandbox |
| Fingerprint lab | Sandbox diagnostic lab |

After redirects land, delete the route-layer `@sandbox/pages/*` imports for this
group.

## Phase 5 — Resolve The Seven Conditional Studios

For each studio, record a keep-or-return decision with:

- named product owner;
- real Creative use case;
- data and write owner;
- provider/runtime boundary;
- intended navigation visibility;
- accessibility and browser acceptance path.

If kept:

- copy or rebuild the feature under `apps/creative-app/src/app/features`;
- remove `@sandbox/pages/*`;
- use Creative contracts and telemetry;
- add route and browser tests.

If not kept:

- redirect to `/sandbox`;
- remove the Creative route from navigation and canonical routes.

Do not promote all seven as one batch merely because they share a Studio label.

Execution decision:

| Studio | Decision | Product/data/write owner | Runtime boundary | Acceptance evidence |
| --- | --- | --- | --- | --- |
| Camera Capture | Return to Sandbox | Sandbox prototype owner | Browser camera prototype | Creative redirect and Sandbox native route contract |
| Video Editor | Keep as Clip Editor | Creative product-growth; Creative AI job/write boundary | Native `features/video-editor` implementation | Creative typecheck, ownership tests, browser proof lane |
| AI Studio | Return to Sandbox | Sandbox prototype owner | Sandbox AI prototype | Creative redirect and Sandbox native route contract |
| Voice Studio | Return to Sandbox | Sandbox prototype owner | Sandbox voice prototype | Creative redirect and Sandbox native route contract |
| Characters | Return to Sandbox | Sandbox prototype owner | Sandbox character prototype | Creative redirect and Sandbox native route contract |
| Avatar Studio | Return to Sandbox | Sandbox prototype owner | Sandbox avatar prototype | Creative redirect and Sandbox native route contract |
| World Builder | Return to Sandbox | Sandbox prototype owner | Sandbox world prototype | Creative redirect and Sandbox native route contract |

Creative Builder was already a separate native Creative studio and remains a
Creative-owned preview with Creative AI generation-job submission.

## Phase 6 — Retire Unsafe And Placeholder Routes

Delete:

- promotions placeholder;
- recreate library;
- six timestamped advanced-dupe/recreate routes.

Preserve useful evidence in `.agents/reports/evidence-and-runs/` or Creative
artifacts. Do not preserve captured external pages as executable product routes.

Add a guard preventing timestamped scraped-site route folders from returning
under `apps/creative-app/src/app`.

## Phase 7 — Navigation And Product IA Cleanup

Production Creative navigation should remain organized around:

- Workspace;
- Library;
- Measurement;
- Operations; and
- Labs when explicitly enabled.

Rules:

- production shows ready canonical Creative routes only;
- Labs shows Creative-owned previews only;
- moved and retired routes never appear;
- compatibility redirects remain direct-link-only;
- the internal catalog reports redirects separately from product pages.

## Phase 8 — Proof And Deprecation

### Source and unit proof

- route registry/contract parity;
- navigation exclusion;
- destination-contract validation;
- zero direct Sandbox imports for migrated groups;
- no scraped-site route folders;
- Creative check-types and focused tests.

### Structural proof

- `bun run quality:shell-manifest`
- `bun run quality:shell-routes`
- `bun run quality:shell-cross-app`
- `bun run quality:app-service-boundaries`
- `bun run check:repo-structure`

Existing unrelated failures must be recorded separately rather than attributed
to this migration.

### Runtime and browser proof

Test authenticated navigation for:

- representative retained Creative routes;
- each App Shell redirect family;
- each CRM/Sales redirect family;
- each Sandbox redirect family;
- a retired URL returning the intended not-found or redirect behavior.

Execution proof update:

- cross-app compatibility routes use full-document
  `window.location.replace(...)` navigation so the request escapes the
  Creative router and returns to the owning shell;
- retired URLs mount an explicit Creative not-found page;
- a fresh current-checkout backend returned `200` for login, session, profile,
  and Creative bootstrap, including empty-list serialization;
- the exact current-checkout Creative runtime passed a `17/17` browser matrix
  covering retained pages, every representative redirect family, and retired
  behavior;
- Creative Builder required stable React Flow tracked props and a sized canvas
  to remove its runtime update loop;
- the durable proof is
  `output/playwright/creative-routing-runtime-proof-2026-07-16.json`.

The direct-runtime cross-app checks prove the final handoff URL. Destination
page rendering remains the responsibility of each owning app's route contract
and runtime lane.

### Redirect removal policy

Remove a compatibility route after:

- at least 30 days or two normal releases;
- no material internal navigation references remain;
- trailing-30-day compatibility telemetry is below all of these thresholds:
  zero internal-origin hits, fewer than `20` total hits for the redirect family,
  fewer than `5` unique authenticated users for the family, and no individual
  route with more than `5` hits in the final `14` days;
- bookmarks/docs/tests have migrated; and
- the destination route is proven in the required runtime lane.

The timer begins with the first normal release containing the compatibility
redirects. A release owner must attach the telemetry query and observation
window to this checklist before deleting any compatibility family.

No qualifying normal release is recorded in this audit. Therefore the
30-day/two-release timer has not been satisfied and no compatibility family may
be deleted yet.

Execution correction and observation lane:

- `creative.compatibility_redirect.used` must be present in the canonical
  platform-event JSON and generated Kotlin catalog; an emitter-only event is
  rejected before transport and cannot start the observation clock;
- each hit records `internal`, `external`, or `direct` origin classification so
  the zero-internal-origin threshold is queryable without storing
  event-specific referrer content;
- `apps/app-shell-app/platform-ops/scripts/db/creative-compatibility-retirement.sql`
  reports the 30-day family totals, authenticated users, origin classifications,
  and final-14-day per-route maximum for all four families;
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/readiness/creative-routing-compatibility-observation.json`
  is the release ledger and attachment point for production query results;
- the repo-wide live app-source guard must remain green so compatibility URLs
  appear only in ownership, routing, and proof allowlists;
- the current branch commit and existing tag predate the ownership work, so the
  ledger remains `not_started` until the first qualifying normal release.

## Completion Definition

This strategy is complete when:

- Creative has approximately `60` canonical product routes;
- every other legacy URL is an explicit redirect or removal;
- Creative navigation exposes no platform, sales, generic Sandbox, or retired
  pages;
- direct `@sandbox/pages/*` imports are zero;
- router and contract parity tests pass;
- focused type, structural, and browser proof is recorded; and
- compatibility routes have an evidence-based removal schedule.
