# Creative Routing Ownership Audit — 2026-07-16

Status: ownership implementation plus focused source, structural, runtime, and
browser proof complete; compatibility removal remains time-gated.

Strategy:
[CREATIVE_ROUTING_OWNERSHIP_IMPROVEMENT_STRATEGY_2026-07-16.md](../../knowledge-base/Scrolls/apps/Creativescrolls/strategies/CREATIVE_ROUTING_OWNERSHIP_IMPROVEMENT_STRATEGY_2026-07-16.md)

Execution checklist:
[CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md](../../knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md)

## Purpose

This report reviews the routing surface owned by `apps/creative-app` and answers:

- which pages belong permanently in Creative;
- which routes are App Shell concerns;
- which pages are still Sandbox prototypes or references;
- which routes belong to Sales/CRM;
- which routes should be retired; and
- where the router and route contract disagree.

This audit began as a source and ownership review. The execution update now
also records authenticated browser proof for representative retained,
redirected, and retired routes against the exact current-checkout Creative
runtime and a freshly built backend.

## Sources Reviewed

- `module-catalog.yml`
- `apps/app-shell-app/README.md`
- `apps/app-shell-app/src/sandbox/README.md`
- `apps/creative-app/src/app/route-registry.ts`
- `apps/creative-app/src/app/route-contract.ts`
- `apps/creative-app/creative_components/routes.tsx`
- `apps/creative-app/src/app/features/channels/pages.tsx`
- `apps/creative-app/src/app/pages/SandboxDesignPages.tsx`
- `apps/creative-app/src/app/pages/SandboxCreativeRouteBridge.tsx`
- `apps/creative-app/src/app/pages/SandboxDesignSystemBridge.tsx`
- `.agents/Scrolls/checklists/ALPHA_READINESS.md`
- `.agents/Scrolls/checklists/PRODUCTION_SCOPE.md`
- `.agents/Scrolls/checklists/WHAT_NEEDS_TO_BE_MADE.md`
- `.agents/knowledge-base/Scrolls/indexes/CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026-07-16.md`

## Ownership Rules

- Creative owns campaign creation, audiences, creative production, asset
  libraries, channel content, templates, publishing/builders, review, and
  creative performance workflows.
- App Shell owns identity, profile, billing, permissions, shared developer
  access, global administrative data tools, route catalogs, and shared
  design-system reference surfaces.
- Sandbox owns generic prototypes, diagnostics, demonstrations, and experiments
  until an app has a native data model, app-owned implementation, and acceptance
  coverage.
- CRM/Sales owns pipeline, outreach, sales operations, account drilldowns, and
  revenue execution.
- A Creative URL rendering an `@sandbox/pages/*` component is migration debt,
  not evidence that Creative owns the implementation.
- Compatibility redirects are not canonical product pages and should not appear
  in Creative navigation or production route counts.

## Executive Decision

The current Creative contract contains `104` canonical route rows. The
recommended disposition classifies every row exactly once:

| Disposition | Current contracted routes | Recommendation |
| --- | ---: | --- |
| Clearly Creative-owned | 52 | Keep and continue product/runtime hardening. |
| Conditional Creative Labs | 7 | Keep the Creative URL only if the prototype is migrated to a Creative-owned implementation. |
| Move to App Shell | 5 | Retarget through compatibility redirects, then remove from Creative canonical routes. |
| Return to Sandbox | 21 | Remove from Creative IA and contract; retain or link from `/sandbox` until a native product workflow exists. |
| Move to CRM/Sales | 11 | Retarget the migration URLs to their durable sales owner. |
| Retire | 8 | Remove placeholders and scraped-site reconstruction routes. |
| **Total** | **104** | Every currently contracted route is classified once. |

The router also contains five paths outside the contract. One is a real
Creative record route, two are shell redirects, one belongs with Sales, and one
is an accidental duplicate.

## Keep In Creative — 52 Contracted Routes

### Core workspace and measurement

- `/creative`
- `/creative/campaigns`
- `/creative/campaigns/new`
- `/creative/audiences`
- `/creative/audiences/builder`
- `/creative/creatives`
- `/creative/reporting`
- `/creative/data`
- `/creative/pixel-setup`
- `/creative/conversions`

The router-only `/creative/campaigns/:id` route should also become a contracted
Creative preview route.

### Library, creation, and review

- `/creative/assets`
- `/creative/swipe-file`
- `/creative/media`
- `/creative/objects`
- `/creative/brand-themes`
- `/creative/decks`
- `/creative/lead-magnets`
- `/creative/writers-room`
- `/creative/headline-lab`
- `/creative/copy-lab`
- `/creative/graphics-lab`
- `/creative/templates`
- `/creative/landing-pages/builder`
- `/creative/creatives/studio`
- `/creative/studios/hook-test`
- `/creative/studios/creative-builder`

### Marketing content and channels

- `/creative/marketing`
- `/creative/social-posts`
- `/creative/landing-pages`
- `/creative/email-lists`
- `/creative/email-manager`
- `/creative/email-manager/builder`
- `/creative/sms-manager`
- `/creative/link-manager`
- `/creative/utm-manager`
- `/creative/direct-mail`
- `/creative/affiliates`
- `/creative/community`
- `/creative/paid-ads`
- `/creative/social-account-ops`
- `/creative/live-streaming`
- `/creative/marketing-content`
- `/creative/marketing-content/creators`
- `/creative/marketing-content/influencers`
- `/creative/marketing-content/affiliates`
- `/creative/marketing-content/workflows`
- `/creative/marketing-content/settings`

### Creative operations

- `/creative/memory`
- `/creative/team`
- `/creative/audit-log`
- `/creative/lead-caravan-content`
- `/creative/projects-directory`

`Projects Directory` is appropriately Creative-owned despite its repo-level
site inventory: the service routes and explicit permissions are under the
Creative backend and support Creative site editing, preview, and publishing.

## Conditional Creative Labs — 7 Routes

These concepts can belong in Creative, but the current pages still come from
Sandbox:

- `/creative/studios/camera-capture`
- `/creative/studios/clip-editor`
- `/creative/studios/ai`
- `/creative/studios/voice`
- `/creative/studios/characters`
- `/creative/studios/avatar-model`
- `/creative/studios/world-builder`

For each route, make an explicit product decision:

1. migrate the implementation and its data/behavior into a Creative-owned
   feature folder; or
2. remove the Creative route and link to the Sandbox prototype.

The route must not be promoted merely by wrapping the Sandbox page in Creative
chrome.

## Move To App Shell — 5 Routes

| Creative route | Recommended App Shell owner | Reason |
| --- | --- | --- |
| `/creative/routes` | Page Index / unlinked-page tooling | A route catalog is shared platform diagnostics, not a Creative product workflow. |
| `/creative/airtable-data` | Admin data operations | The backend exposes a global staged Airtable catalog that is not organization-scoped. |
| `/creative/icons` | Design System | The page is a shared icon/reference catalog. |
| `/creative/api-access` | Profile/Integrations developer access | The current page creates fake local keys; App Shell already owns backend-managed developer access. |
| `/creative/design-system` | Design System with a Creative filter | Global component/token ownership belongs to App Shell/design-system tooling. |

Additional shell routing decisions:

- Keep `/creative/settings` only as a compatibility redirect to `/profile`.
- Keep `/creative/billing` only as a compatibility redirect to
  `/profile?section=billing`.
- Remove the root `/design-system/*` redirect into Creative. A global route
  must not be captured by a transitional subapp.

## Return To Sandbox — 21 Routes

### Template subtype prototypes

- `/creative/templates/ads`
- `/creative/templates/landers`
- `/creative/templates/content`
- `/creative/templates/products`
- `/creative/templates/social`
- `/creative/templates/lists`

`/creative/templates` remains the canonical Creative template product page.
Subtype routes should return only after Creative supports native subtype filters
and records.

### Redundant imported analytics

- `/creative/analytics/campaigns`
- `/creative/analytics/content`
- `/creative/analytics/overview`
- `/creative/analytics/roi`
- `/creative/metrics`
- `/creative/sources-information`

Creative Reporting is the canonical measurement entry point. These imported
pages create a second analytics IA without Creative-owned runtime semantics.

### Generic prototypes and references

- `/creative/cms`
- `/creative/charts`
- `/creative/maps`
- `/creative/custom-visuals`
- `/creative/word-of-mouth`
- `/creative/color-pickers`
- `/creative/color-lab`
- `/creative/motion-lab`
- `/creative/landing-pages/visitor-url-fingerprint-lab`

These are generic demonstrations, diagnostics, or design references. They
should remain under `/sandbox` unless a concrete Creative workflow adopts them.

## Move To CRM/Sales — 11 Routes

- `/creative/sales`
- `/creative/sales/pipeline`
- `/creative/sales/outreach`
- `/creative/sales/resources`
- `/creative/sales/operations`
- `/creative/sales/research`
- `/creative/sales/operations/team-performance`
- `/creative/sales/operations/meeting-quality`
- `/creative/sales/operations/tag-governance`
- `/creative/sales/research/territory-analytics`
- `/creative/sales/research/data-pipeline`

The router-only `/creative/sales/accounts/:accountId` route moves with this
family.

These routes already carry `alphaRouteOwner: "sales-migration"`. Their presence
inside Creative is acknowledged migration debt, not a durable ownership
decision.

## Retire — 8 Routes

- `/creative/promotions`
- `/creative/recreate`
- `/creative/recreate/2026-05-28T00-04-07-764Z_advanced_dupe`
- `/creative/2026-05-28T00-04-07-764Z_advanced_dupe`
- `/creative/recreate/2026-05-27T23-31-32-468Z_advanced_dupe`
- `/creative/2026-05-27T23-31-32-468Z_advanced_dupe`
- `/creative/recreate/2026-05-27T20-39-29-857Z_advanced_dupe`
- `/creative/2026-05-27T20-39-29-857Z_advanced_dupe`

`Promotions` is an unavailable placeholder. The recreate and timestamped
advanced-dupe routes are captured-site reconstruction surfaces. The existing
web-app production-readiness checklist already calls for deleting these pages
because they fall back to captured HTML and include unsafe external iframe
behavior.

If the reference material remains useful, preserve reports and screenshots as
artifacts rather than executable product routes.

## Router And Contract Drift

The router contains five paths that are not represented in
`creativeFullRouteRegistry`:

| Router path | Decision |
| --- | --- |
| `/creative/campaigns/:id` | Add to the Creative route contract as a preview record route. |
| `/creative/sales/accounts/:accountId` | Move with the Sales migration family. |
| `/creative/billing` | Register as an App Shell compatibility redirect, not a Creative canonical page. |
| `/creative/settings` | Register as an App Shell compatibility redirect, not a Creative canonical page. |
| `/creative/studios/social-account-ops` | Delete; `/creative/social-account-ops` is already the canonical Creative route. |

The final product contract should contain approximately `60` Creative-owned
canonical routes: the `52` clear routes, `7` conditional studios after native
migration, and the campaign detail record route. Compatibility redirects should
be represented separately.

## Sandbox Coupling

The current route layer contains `25` unique `@sandbox/pages/*` imports:

- `17` belong to the routes recommended to return to Sandbox;
- `7` power conditional Creative studios;
- `1` mounts the duplicate `/creative/studios/social-account-ops` route.

This concentration is why the broad shell boundary gate continues to report
Creative cross-app migration debt.

## Verification

Completed after implementation:

- `63` focused Creative routing, navigation, ownership, redirect, checkout,
  support-identifier, and Sandbox-boundary tests passed with zero failures.
- Creative `tsc --noEmit` passed.
- App Shell route-contract tests passed (`17` tests).
- CRM route-contract tests passed (`5` tests), and CRM contract typecheck passed.
- The focused Creative Airtable authorization-policy test passed in the
  chat-gateway root module.
- `quality:shell-manifest`, `quality:shell-routes`, and the direct
  app/service-boundary checker passed.
- Direct Creative `@sandbox/pages/*` imports are zero.
- The ownership model reports `54` canonical routes, `47` compatibility
  redirects, and `8` retired routes.

Recorded baseline/environment constraints and unrelated failures:

- the broad cross-app guard reports `32` pre-existing unapproved repo-wide
  violations; none is a Creative-to-Sandbox page import;
- `check:repo-structure` reports `1,156` unapproved repo-wide generated-artifact
  and whitespace violations;
- the running Docker App Shell is mounted from the separate
  `WA-AAS_Sales_send` checkout and therefore was not used as current-checkout
  proof;
- the exact-checkout App Shell manifest fixes Creative to port `3005`, so its
  proxy was serving an older Creative bundle rather than the exact runtime on
  port `3105`;
- the exact-checkout backend required Flyway to be disabled for focused proof
  because unrelated migration `V259` references a missing relation;
- local realtime token requests returned `500` because `ably.key` was not
  configured; this did not block routing or retained-page rendering and is not
  counted as Creative route proof.

Authenticated current-checkout proof:

- a fresh backend build on `http://127.0.0.1:8180` returned `200` for login,
  `/backend/session/check`, `/backend/profile`, and `/backend/creative`;
- backend payload introspection and empty-list serialization defects discovered
  during proof were fixed before the browser matrix was rerun;
- the exact Creative runtime on `http://127.0.0.1:3105` passed `17/17`
  representative checks with zero failures;
- retained `/creative`, Campaigns, Clip Editor, and Creative Builder pages
  rendered without an error boundary or update-depth failure;
- App Shell, CRM/Sales, Creative-consolidation, and Sandbox compatibility paths
  reached their expected final URLs;
- retired Promotions and timestamped duplicate URLs rendered the explicit
  Creative not-found page.

For cross-app redirects, this matrix proves that the exact Creative router
performs a full-document handoff to the canonical URL. It does not claim that
the destination App Shell, CRM, or Sandbox page rendered inside the direct
Creative server.

Not yet proven:

- the required 30-day/two-release compatibility observation window;
- external user bookmarks have migrated; this must be inferred from
  compatibility telemetry during that observation window.

Browser evidence:

- `output/playwright/creative-routing-desktop-2026-07-16.png`
- `output/playwright/creative-routing-mobile-2026-07-16.png`
- `output/playwright/creative-routes-compat-redirect-2026-07-16.png`
- `output/playwright/creative-authenticated-retained-current-2026-07-16.png`
- `output/playwright/creative-routing-runtime-proof-2026-07-16.json`

## Recommended Order

1. Fix the router/contract drift and add an explicit canonical-owner model.
2. Move shell concerns behind App Shell compatibility redirects.
3. Move Sales routes to CRM/Sales compatibility destinations.
4. Remove the 21 Sandbox/reference routes from Creative navigation and
   canonical routes.
5. Decide and migrate or redirect the seven conditional studios.
6. Delete the recreate/advanced-dupe and promotions routes.
7. Run focused route, navigation, type, shell-boundary, browser, and telemetry
   proof before removing compatibility redirects.

## Execution Update — 2026-07-16

The ownership migration implemented the audit recommendations:

- `54` canonical Creative routes;
- `47` compatibility redirects: `10` App Shell, `12` CRM/Sales, `13` Creative consolidation, and `12` Sandbox;
- `8` retired routes;
- zero direct `@sandbox/pages/*` imports in Creative;
- App Shell destinations at `/tools/routes`, `/tools/design-system`, profile integrations, and admin-only `/tools/data-operations/airtable`;
- CRM destinations for the Sales family and company detail;
- Sandbox-native routes for returned generic prototypes, diagnostics, and rejected studios;
- native Creative ownership retained for Clip Editor and Creative Builder;
- promotions, recreate pages, and timestamped advanced-dupe pages removed;
- compatibility telemetry emitted as
  `creative.compatibility_redirect.used`, now registered in both the canonical
  frontend catalog and generated backend Kotlin catalog;
- redirect-origin classification for the zero-internal-origin retirement gate;
- a read-only `platform_event_log` threshold query plus a Creative readiness
  observation ledger;
- a live-source regression guard that found and corrected stale compatibility
  links in App Shell, Sandbox, and the generated Chat command catalog.

Focused route ownership, route registry, route contract, Sandbox boundary,
checkout, support identifier, and redirect tests pass. The final compatibility
suite passes `17/17`; the canonical catalog/generation suite passes `9/9`; and
Creative plus content-tracking `check-types` pass. The focused backend catalog
methods for frontend-event membership and required metadata shapes also pass
under an isolated Gradle build root. The full backend catalog class still has
two unrelated existing expectation failures: its expected app set omits `game`,
and it expects the absent
`shell.profile.account.deletion_requested` event. The authenticated browser
matrix passes `17/17`, including retained Creative pages, all representative
redirect families, and explicit retired not-found behavior. Compatibility
deletion remains time-gated by the 30-day/two-release policy.

### Compatibility observation correction

The execution audit found that Creative referenced the compatibility event
before the shared platform-event catalog registered it. `sendPlatformEvent`
therefore rejected those calls client-side, so no earlier zero-hit period is
valid evidence. The catalog is now corrected and regenerated, and the event
requires route, family, canonical target, and redirect-origin metadata.

The branch commit and the existing `pre-optimize-backup` tag both predate the
route-ownership file; neither contains a qualifying release. The observation
clock begins only when a normal release contains the routing ownership work and
the corrected event catalog.

Durable observation artifacts:

- `apps/app-shell-app/platform-ops/scripts/db/creative-compatibility-retirement.sql`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/readiness/creative-routing-compatibility-observation.json`
