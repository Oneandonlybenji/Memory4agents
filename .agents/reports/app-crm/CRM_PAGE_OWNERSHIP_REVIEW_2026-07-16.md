# CRM Page Ownership Review - 2026-07-16

## Scope And Proof Level

This is a source-based product ownership review of every route registered in
`apps/crm-app/src/app/crm-route-manifest.ts`. It answers which CRM pages should:

- remain CRM-owned;
- move or redirect to Creative;
- move or redirect to App Shell;
- hand off to another canonical owner; or
- be merged/retired as compatibility or implementation-variant routes.

This pass did not launch and visually inspect all routes in a browser. The
recommendations are based on the current route manifest, production scope,
component/data ownership, Creative route registry, and App Shell route
capabilities. Runtime usability and migration acceptance remain separate proof
lanes.

Execution checklist:
`.agents/apps/CRMscrolls/checklists/crm-page-ownership-review-2026-07-16.md`

## Execution Update - 2026-07-16

The requested ownership moves are implemented as canonical-owner compatibility
redirects:

- exactly `29` legacy CRM routes now redirect to Creative;
- exactly `6` legacy CRM routes now redirect to App Shell;
- the old CRM URLs remain registered so existing deep links continue to work;
- canonical-owner redirects bypass CRM alpha, production-scope, operational,
  and rollout guards so a moved URL cannot be replaced by a CRM unavailable
  page;
- all `35` moved route ids are removed from CRM sidebar, mobile utility, and
  command-palette discovery in both production and extended/dev modes;
- `forms` and `admin-permissions` are no longer advertised as CRM GA pages;
- CRM backend/data contracts for form submissions, contacts, attribution, and
  related records remain in CRM. This move changes page ownership, not the
  underlying customer-data boundary.

Canonical destinations:

| Legacy CRM group | Canonical destination |
| --- | --- |
| Campaigns | `/creative/campaigns` |
| Email audiences | `/creative/audiences` |
| Scripts/training | `/creative/writers-room` |
| Forms/surveys builder | `/creative/landing-pages/builder` |
| Creative brand management/themes | `/creative/brand-themes` |
| Sales resources | `/creative/assets` |
| Sales source reporting | `/creative/reporting` |
| Deck family | `/creative/decks` |
| Lead-magnet family | `/creative/lead-magnets` |
| Permissions | `/team?tab=roles` |
| Company/account identity | `/team?tab=company` |
| CRM settings | `/profile` |
| Question drop-off analytics | `/dashboards` |

Verification completed:

- focused ownership/governance tests: `6` passed, `417` assertions;
- targeted Biome lint: clean across all changed code;
- CRM production/smoke route sets: aligned at `36`;
- CRM surface inventory: `145` manifest routes, `36` GA, `109` deferred,
  `0` unlisted;
- `git diff --check`: clean.

Broader repo gates remain non-green for unrelated pre-existing issues. CRM and
App Shell type checks report existing contract/export, missing dependency,
missing component, search-contract, and sandbox errors. Shell/component
boundary gates report existing violations in Chat, Finance, Creative, and
Projects, and the root `check:repo-structure` alias is currently absent.

## Executive Decision

The CRM route surface is too broad, but most of the excess is not made of
full independent pages. A large share is deferred redirects and compatibility
aliases.

| Disposition | Routes | Recommendation |
| --- | ---: | --- |
| Keep in CRM | 62 | Preserve customer, revenue, relationship, document, billing, and CRM-operations ownership. |
| Move/retarget to Creative | 29 | Consolidate campaigns, email audiences, content authoring, brand themes, decks, and lead magnets in Creative. |
| Move/retarget to App Shell | 6 | Consolidate shared permissions, company/account settings, and cross-workspace analytics in App Shell. |
| Split between CRM and App Shell | 1 | Keep CRM webhook/runtime operations in CRM; move shared provider credentials and scopes to App Shell. |
| Move/keep with another owner | 7 | Keep Legal handoffs in Legal and move Docker operations to Tech. |
| Merge or retire | 40 | Remove duplicate implementations and compatibility aliases after telemetry and deep-link migration. |
| **Total** | **145** | Every current manifest route is classified once. |

The highest-confidence moves are:

1. Decks and Lead Magnets to Creative.
2. Brand Themes to Creative.
3. CRM Settings and company/team permission management to App Shell.
4. Docker Inventory to Tech.
5. Forty duplicate/compatibility routes retired after redirect telemetry.

The routes that need a split rather than a blind move are Campaigns, Forms, and
Integrations. Creative should own authoring and campaign execution; CRM should
continue to own customer/audience relationships, submissions, attribution, and
CRM-specific delivery/runtime history.

## Inventory Defect Found During Review

The repo helper currently reports `144` manifest routes, `38` GA routes, and
`106` deferred routes. The actual manifest has `145` unique routes:

- `73` direct routes;
- `72` redirect routes.

`contacts-v2` is skipped by
`apps/crm-app/scripts/check-crm-surface-inventory.mjs` because the parser expects
`id` immediately after an object opens, while this route has explanatory
comments before its `id`. It is also missing from
`crm-production-scope.ts` and `crm-entity-registry.ts`.

Until that is fixed, generated inventory claims of “0 unlisted routes” are
incorrect. This review includes `contacts-v2` and classifies it as a
merge/retire candidate.

## Ownership Rules Used

- CRM owns customer and company records, relationship state, pipeline/deal
  context, audience membership, outreach state, record enrichment, documents,
  signing, invoices, payment links, and CRM-specific notifications/automation.
- Creative owns campaign creation, creative content, email/content authoring,
  brand themes, decks, lead magnets, templates, and creative performance
  workflows.
- App Shell owns identity, user profile, company/workspace settings, roles and
  permissions, shared provider credentials, app/feature access, and
  cross-workspace dashboards.
- Legal owns legal workspace pages even when CRM remains the execution surface
  for customer-linked documents and signing.
- Tech owns infrastructure/operator tooling such as Docker inventory.
- Compatibility aliases are not product pages. Keep them only long enough to
  preserve deep links and measure remaining traffic.

## Move Or Retarget To Creative - 29 Routes

| Route group | Route ids | Recommended action | Confidence |
| --- | --- | --- | --- |
| Campaign workspace | `campaigns` | Make `/creative/campaigns` the canonical campaign workspace. Preserve CRM attribution, contact, offer, deal, document, and payment-link relationships as linked data or a CRM attribution view. | Medium |
| Email audiences | `email-audiences` | Move subscriber/list management beside Creative Email Manager. CRM Lists/Segments remain the customer-data source; suppression remains CRM-owned. | High |
| Sales/content authoring | `scripts` | Move to Creative Writers Room or Marketing Content. The current page is content/training authoring and still uses mock-heavy content data. | High |
| Forms and surveys | `forms` | Move the builder, layout, and publishing UX to Creative. Keep submission capture, contact/company field mapping, and response records in CRM contracts/backend. | Medium |
| Brand management | `account-brand-management`, `admin-brand-themes` | Retarget to `/creative/brand-themes`. Do not keep brand-theme authoring hidden under CRM admin/settings. | High |
| Sales resources and source reporting | `sales-resources`, `sales-sources` | Retarget resources to Creative assets/decks/templates and source reporting to Creative reporting. Keep CRM opportunity/source attribution data available through contracts. | Medium |
| Decks | `decks`, `deck-analytics`, `deck-new`, `deck-categories`, `deck-vsl-templates`, `deck-webinar-kits`, `deck-property-decks`, `deck-media-kits`, `deck-pitch-decks`, `deck-detail` | Retarget the whole family to Creative Decks. These are currently deferred CRM redirects, while Creative already has a native `/creative/decks` owner. | High |
| Lead magnets | `lead-magnets`, `lead-magnet-analytics`, `lead-magnet-new`, `lead-magnet-categories`, `lead-magnet-ebooks`, `lead-magnet-checklists`, `lead-magnet-whitepapers`, `lead-magnet-templates`, `lead-magnet-webinars`, `lead-magnet-toolkits`, `lead-magnet-detail` | Retarget the whole family to Creative Lead Magnets. CRM should receive captured leads, list membership, attribution, and conversion events. | High |

Important boundary: Creative currently carries hidden `sales-migration` routes.
That is migration debt, not a reason to move CRM sales management, pipeline, or
leaderboard pages into Creative. Sales operations remain CRM-owned.

## Move Or Retarget To App Shell - 6 Routes

| Route id | Recommended destination | Why |
| --- | --- | --- |
| `admin-permissions` | `/team`, using a roles/permissions tab or panel | The page edits organization and workspace roles, which are cross-app identity/authorization concerns already represented in App Shell Team. CRM should consume permissions, not own the company role editor. |
| `settings` | `/profile` | It already renders only a “Settings moved” redirect. Retain a route-level redirect for compatibility, then remove the CRM page component. |
| `account-company-management` | `/team?tab=company` | Company settings are shell-owned organization context. |
| `account-company` | `/team?tab=company` | Same owner as company management; this should not redirect through CRM Companies. |
| `account-brand` | `/team?tab=company` | Canonical organization name/logo/tagline/basic brand identity lives in App Shell company settings. Creative owns reusable creative themes, not the organization identity record. |
| `question-dropoff-analytics` | `/dashboards` or a future Experience workspace surfaced through App Shell | The page consumes platform Experience contracts and realtime channels rather than CRM entities. App Shell dashboards are the best current cross-workspace owner; a dedicated Experience/Product owner would be the longer-term home. |

`admin-permissions` is the first App Shell move to make. Its current CRM page
duplicates organization/workspace role management and also special-cases one
administrator email. Reusing App Shell's permission model removes both ownership
duplication and the CRM-local access exception.

## Split CRM Integrations From App Shell Integrations - 1 Route

| Route id | Keep in CRM | Move to App Shell |
| --- | --- | --- |
| `integrations` | CRM webhook event catalog, CRM deliveries, CRM service-run status, CRM remediation, entity-specific event history. | Provider discovery, OAuth/API credentials, organization/workspace/user scopes, shared connection health, and credential deletion/rotation. |

The route should become explicitly “CRM Integrations” or “CRM Webhooks &
Delivery,” with clear links to `/team?tab=integrations` or
`/profile?section=integrations` for connection setup.

## Move Or Keep With Another Canonical Owner - 7 Routes

| Owner | Route ids | Recommendation |
| --- | --- | --- |
| Legal | `legal-contracts`, `legal-contract-builder`, `legal-contract-preview`, `legal-compliance`, `legal-intellectual-property`, `legal-litigation` | Keep the current Legal handoff model. CRM may own customer-linked document execution, but these Legal workspace paths should not become CRM pages. |
| Tech | `docker-inventory` | Move the Docker operator UI out of CRM. It manages containers, images, ports, Compose-source drift, and destructive container actions; it belongs in Tech/operator tooling. |

## Merge Or Retire - 40 Routes

These routes should not be moved to Creative or App Shell as standalone pages.
They should be merged into their canonical CRM route or removed after redirect
telemetry confirms old deep links are no longer active.

| Group | Route ids | Canonical outcome |
| --- | --- | --- |
| Duplicate implementations and legacy admin aliases | `contacts-v2`, `automations-solid`, `legacy-metrics`, `legacy-schema`, `legacy-data-map`, `ai-review`, `admin-ai-review` | Select one Contacts implementation, one Automation implementation, and the existing canonical analytics/entity-registry/document-compare pages. |
| Account niche/location/route aliases | `account-niche-management`, `account-niches`, `account-location-management`, `account-locations`, `account-route-management`, `account-routes` | Preserve Niches, Regions/Locations, and territory/route context in canonical CRM pages; remove parallel account-management URL families. |
| Sales aliases and matrix routes | `sales-workspace`, `sales-management`, `sales-management-overview`, `sales-pipeline`, `sales-hunt`, `sales-farm`, `sales-tag-matrix`, `sales-conversation-matrix`, `sales-deal-matrix`, `people-team-matrix`, `people-meeting-matrix`, `people-route-matrix`, `sales-map`, `sales-accountability`, `sales-data-pipeline` | Link to Dashboard, Manager, Pipeline, Contacts, Properties, Tags, Activity, Calendars, Regions, and Analytics rather than keeping a second navigation model. |
| Research aliases | `research-overview`, `research-contact`, `research-region`, `research-users`, `research-user-detail`, `research-teams`, `research-competitors`, `research-customers`, `research-market`, `research-counter-surveillance`, `research-property`, `research-investors` | Consolidate research into customer/company/property enrichment and the two current company-research pages. If broader research becomes a product, create a dedicated owner instead of multiplying CRM aliases. |

Before deletion, keep server/client redirects and record route telemetry for at
least one normal release window. Remove navigation entries first, then remove
the compatibility route after external links are migrated.

## Keep In CRM - 62 Routes

| CRM responsibility | Route ids | Reason |
| --- | --- | --- |
| CRM shell | `dashboard-index`, `dashboard`, `not-found` | Core CRM navigation and fallback. |
| Offers and niche context | `offers`, `offer-detail`, `niches`, `niche-estimators` | Offer, segment, and sales positioning context attached to CRM relationships and revenue workflows. Creative may consume this data but should not own the source records. |
| Pipeline and sales management | `pipeline`, `activity`, `sales-leaderboard`, `sales-dashboard`, `manager-dashboard`, `manager-analytics`, `manager-notifications`, `salesperson-detail`, `deal-detail`, `manager-detail`, `tasks` | Revenue execution, ownership, follow-up, and performance are CRM responsibilities. |
| Customer/company records | `contacts`, `sales-contacts`, `contact-detail`, `companies`, `company-detail`, `accounts` | Canonical relationship and account records. `sales-contacts` may remain an alias/view, but it still belongs to CRM. |
| Properties, regions, and managed assets | `properties`, `property-detail`, `regions`, `region-detail`, `location-detail`, `devices`, `device-detail`, `vehicles`, `vehicle-detail` | These are customer/account-linked operational records. Move them only if a future dedicated asset/fleet/property app is created. |
| Audience data governance | `lists`, `segments`, `tags`, `suppression` | CRM owns membership, targeting criteria, consent, unsubscribe, and do-not-contact truth. Creative consumes these audiences for campaigns. |
| Outreach and conversation operations | `conversation-optimizer`, `sales-cold-outreach`, `sending-domains` | Sales communication, deliverability, review, and relationship context remain CRM-owned. |
| Documents and signing | `documents`, `document-new`, `document-bulk`, `document-templates`, `document-contacts`, `document-renewals`, `document-clause-library`, `document-obligations`, `document-compare`, `document-detail`, `sign` | Customer-linked document execution is already a real CRM surface backed by Legal services. Do not move these to Creative. |
| Customer billing execution | `payment-links`, `invoices`, `invoice-detail` | These are CRM customer-revenue workflows, distinct from organization subscription billing in App Shell and vendor accounting in Finance. |
| Scheduling | `calendars` | CRM scheduling is tied to contacts, meetings, outreach, and availability. |
| CRM administration and operations | `custom-fields`, `admin-entity-registry`, `notifications`, `automations`, `enrichment` | These are CRM schema, activity, workflow, and record-quality concerns. Keep the entity registry internal/restricted rather than moving it into general shell navigation. |
| CRM research | `research-companies`, `research-company-detail` | The current native research pages enrich company/account records and fit CRM ownership. |

## Route-By-Route Classification Appendix

This block is the coverage ledger used for verification. It lists every current
manifest route id exactly once.

```text
dashboard-index | crm
offers | crm
niches | crm
niche-estimators | crm
pipeline | crm
campaigns | creative
activity | crm
lists | crm
email-audiences | creative
conversation-optimizer | crm
offer-detail | crm
scripts | creative
dashboard | crm
custom-fields | crm
regions | crm
region-detail | crm
documents | crm
document-new | crm
document-bulk | crm
document-templates | crm
document-contacts | crm
document-renewals | crm
document-clause-library | crm
document-obligations | crm
document-compare | crm
document-detail | crm
sign | crm
sales-leaderboard | crm
sales-cold-outreach | crm
sending-domains | crm
sales-dashboard | crm
manager-dashboard | crm
manager-analytics | crm
question-dropoff-analytics | app-shell
admin-permissions | app-shell
admin-entity-registry | crm
notifications | crm
manager-notifications | crm
research-companies | crm
research-company-detail | crm
contacts | crm
sales-contacts | crm
contacts-v2 | merge-retire
contact-detail | crm
properties | crm
property-detail | crm
location-detail | crm
salesperson-detail | crm
deal-detail | crm
manager-detail | crm
devices | crm
device-detail | crm
vehicles | crm
vehicle-detail | crm
companies | crm
company-detail | crm
segments | crm
tags | crm
tasks | crm
automations | crm
automations-solid | merge-retire
forms | creative
enrichment | crm
accounts | crm
payment-links | crm
invoices | crm
invoice-detail | crm
calendars | crm
suppression | crm
integrations | split-shell-crm
docker-inventory | tech
settings | app-shell
not-found | crm
legacy-metrics | merge-retire
legacy-schema | merge-retire
legacy-data-map | merge-retire
legal-contracts | legal
legal-contract-builder | legal
legal-contract-preview | legal
legal-compliance | legal
legal-intellectual-property | legal
legal-litigation | legal
account-brand-management | creative
account-brand | app-shell
account-company-management | app-shell
account-company | app-shell
account-niche-management | merge-retire
account-niches | merge-retire
account-location-management | merge-retire
account-locations | merge-retire
account-route-management | merge-retire
account-routes | merge-retire
sales-workspace | merge-retire
sales-management | merge-retire
sales-management-overview | merge-retire
sales-pipeline | merge-retire
sales-resources | creative
sales-hunt | merge-retire
sales-farm | merge-retire
sales-tag-matrix | merge-retire
sales-conversation-matrix | merge-retire
sales-deal-matrix | merge-retire
people-team-matrix | merge-retire
people-meeting-matrix | merge-retire
people-route-matrix | merge-retire
sales-map | merge-retire
sales-accountability | merge-retire
sales-sources | creative
sales-data-pipeline | merge-retire
research-overview | merge-retire
research-contact | merge-retire
research-region | merge-retire
admin-brand-themes | creative
ai-review | merge-retire
admin-ai-review | merge-retire
decks | creative
deck-analytics | creative
deck-new | creative
deck-categories | creative
deck-vsl-templates | creative
deck-webinar-kits | creative
deck-property-decks | creative
deck-media-kits | creative
deck-pitch-decks | creative
deck-detail | creative
lead-magnets | creative
lead-magnet-analytics | creative
lead-magnet-new | creative
lead-magnet-categories | creative
lead-magnet-ebooks | creative
lead-magnet-checklists | creative
lead-magnet-whitepapers | creative
lead-magnet-templates | creative
lead-magnet-webinars | creative
lead-magnet-toolkits | creative
lead-magnet-detail | creative
research-users | merge-retire
research-user-detail | merge-retire
research-teams | merge-retire
research-competitors | merge-retire
research-customers | merge-retire
research-market | merge-retire
research-counter-surveillance | merge-retire
research-property | merge-retire
research-investors | merge-retire
```

## Recommended Migration Order

### Wave 0 - Restore Inventory Truth

1. Fix `check-crm-surface-inventory.mjs` so comments before `id` do not hide
   routes.
2. Add `contacts-v2` to production/deferred classification and entity
   governance, or remove it as an ungoverned duplicate.
3. Add a test proving the script and exported manifest contain the same route
   ids.

### Wave 1 - Low-Risk Redirect Retargeting

1. Retarget Deck and Lead Magnet CRM aliases to Creative.
2. Retarget Brand Theme aliases to Creative.
3. Retarget company/account identity aliases to App Shell.
4. Preserve old URLs as redirects; do not copy the destination page source into
   CRM.

### Wave 2 - App Shell Consolidation

1. Move company/workspace permission editing into App Shell Team.
2. Remove the CRM-local permission administrator exception.
3. Remove the CRM Settings component after compatibility redirect coverage.
4. Move Question Drop-off into App Shell Dashboards or establish the dedicated
   Experience owner.

### Wave 3 - Native Creative Surface Consolidation

1. Merge the CRM Campaign page with Creative Campaigns while preserving CRM
   attribution links.
2. Move Email Audiences beside Creative Email Manager.
3. Move Scripts to Writers Room/Marketing Content.
4. Move Forms authoring to Creative while retaining CRM submissions and field
   mapping.

### Wave 4 - Compatibility Cleanup

1. Hide the 40 merge/retire routes from CRM navigation and command search.
2. Add route telemetry and deep-link migration.
3. Remove aliases only after the agreed observation window.
4. Run CRM route-manifest, production-scope, route-contract, Creative route
   registry, App Shell routing, and shell-boundary checks after each wave.

## Acceptance Gates For Any Move

- The destination owns the page source; CRM uses a redirect or shared contract,
  never a direct Creative/App Shell source import.
- No app imports another app directly.
- Existing CRM deep links redirect predictably.
- CRM data remains authoritative for customer/audience/submission/attribution
  records where stated.
- App Shell remains authoritative for profile, company, role, permission, and
  shared integration credential state.
- Creative remains authoritative for content/campaign/deck/lead-magnet
  authoring.
- Route inventory, route contracts, sidebar navigation, command palette, tests,
  and App Shell proxy behavior agree.
- Browser proof covers authenticated desktop/mobile routing and relevant
  empty/loading/error states before a move is called complete.

## Primary Source Evidence

- `apps/crm-app/src/app/crm-route-manifest.ts`
- `apps/crm-app/src/app/crm-production-scope.ts`
- `apps/crm-app/src/app/crm-entity-registry.ts`
- `apps/crm-app/src/app/crm-deferred-surface-governance.ts`
- `apps/crm-app/scripts/check-crm-surface-inventory.mjs`
- `apps/crm-app/crm_components/navigation.ts`
- `apps/crm-app/src/features/sandbox-crm/pages.tsx`
- `apps/creative-app/src/app/route-registry.ts`
- `apps/creative-app/creative_components/routes.tsx`
- `apps/app-shell-app/src/app/profile/page.tsx`
- `apps/app-shell-app/src/app/team/page.tsx`
- `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`
- `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`
- `apps/app-shell-app/src/app/dashboards/page.tsx`
- `module-catalog.yml`
- `launch/boundaries.yml`
