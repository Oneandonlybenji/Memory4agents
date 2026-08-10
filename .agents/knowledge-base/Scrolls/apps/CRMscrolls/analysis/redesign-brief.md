# CRM Redesign Brief

## Purpose

Define a practical redesign direction for `apps/crm-tool` that improves clarity, discoverability, consistency, and day-to-day usefulness without requiring a full product rewrite.

This brief is based on the current implementation in:

- `apps/crm-tool/src/app/components/Dashboard.tsx`
- `apps/crm-tool/src/app/components/Layout.tsx`
- `apps/crm-tool/src/app/components/Sidebar.tsx`
- `apps/crm-tool/src/app/components/MobileBottomNav.tsx`
- `apps/crm-tool/src/app/crm-route-manifest.ts`
- `apps/crm-tool/src/app/crm-routes.ts`
- `apps/crm-tool/src/app/pages/ListsPage.tsx`
- `apps/crm-tool/src/app/pages/documents/documents.tsx`
- `apps/crm-tool/src/app/pages/details/ContactDetailPage.tsx`
- `apps/app-shell-next/src/app-shell/styles/crm/theme.css`
- `packages/libraries/platform/ui`

## Current State

### What is working

- The app already has a real shell, route system, current-user bootstrap, theme tokens, and offline/live data handling.
- The CRM theme foundation is usable and does not need to be discarded.
- There is already a shared UI package in `packages/libraries/platform/ui` with buttons, cards, tables, tabs, modals, charts, and primitives that can support a stronger design system.

### What is not working

- The product feels broader than the navigation suggests.
- The dashboard looks like a demo overview instead of an operator workspace.
- Many pages are hand-built with one-off styles and repeated patterns.
- Several routes and modules are hard to discover or grouped in ways that do not reflect user jobs.
- Light and dark themes do not feel like the same product.
- Mobile access is too shallow for the size of the app.

### Evidence from the current codebase

- `75` route definitions in `crm-route-manifest.ts`
- `70` routed page files under `apps/crm-tool/src/app/pages`
- `14` TSX files over `1000` lines
- `21` TSX files over `750` lines
- `71/90` TSX files in `src/app` use inline `style={{ ... }}`
- `69/90` TSX files in `src/app` use hard-coded indigo/purple or literal hex accents
- Main navigation does not expose all major areas already present in `crm-routes.ts`, including decks, lead magnets, settings, and some admin surfaces

These are redesign signals, not just refactor signals.

## Product Goal

Make CRM feel like a focused operating system for the team's daily work.

The redesigned product should help a user:

1. understand where to go immediately
2. see what needs attention first
3. act from the dashboard instead of just reading it
4. move between related surfaces without getting lost
5. trust that the UI reflects live, meaningful state

## Non-Goals

- Full backend redesign
- Rewriting every screen before shipping improvements
- Replacing the app shell or route infrastructure
- Building a bespoke component library outside `packages/libraries/platform/ui`
- Solving every feature gap through the redesign alone

## Primary Users

### CRM operator

Owns contact, company, property, and offer hygiene. Needs quick access to records, filters, lists, statuses, and next actions.

### Growth operator

Owns segmentation, tags, forms, automations, calendars, and conversion surfaces. Needs funnels, distribution tools, and channel performance.

### Content or enablement operator

Owns documents, decks, scripts, and lead magnets. Needs inventory, templates, editors, and performance visibility.

### Admin or ops lead

Owns integrations, analytics, notifications, AI review, settings, and brand/system configuration.

## Design Principles

### Action over overview

The first screen should answer:

- what needs attention
- what changed
- what I should do next

Not:

- every metric we can compute
- every product area at once

### Fewer top-level choices

The product should expose a small number of primary workspaces and then let local navigation handle depth.

### Shared patterns first

Pages should be built from a consistent kit instead of page-specific layout inventions.

### Truthful UI

Live data, last-sync state, and loading/error behavior must be obvious. Mock or placeholder content should not appear in production-facing dashboard surfaces.

### Stable brand across themes

Light and dark mode should feel like the same product with different luminance, not different brands.

### Responsive by intent

Mobile should expose a reduced but complete operational flow, not a hidden desktop nav stuffed into a `More` drawer.

## Recommended Information Architecture

Reduce the CRM to six primary top-level workspaces.

### 1. Home

Purpose:

- daily operating dashboard
- urgent items
- owner queue
- sync health
- recent changes

Routes to include:

- `/`
- `/dashboard`

### 2. People

Purpose:

- core CRM records
- relationship views
- account and property context

Routes to include:

- `/contacts`
- `/companies`
- `/accounts`
- `/properties`
- related detail pages

### 3. Pipeline

Purpose:

- offers
- niches
- sales dashboard
- pipeline summaries

Routes to include:

- `/offers`
- `/niches`
- `/sales-dashboard`

### 4. Growth

Purpose:

- lists
- segments
- tags
- suppression
- forms and surveys
- calendars
- automations
- payment links

Routes to include:

- `/segments`
- `/tags`
- `/suppression`
- `/forms`
- `/calendars`
- `/automations`
- `/payment-links`
- list-specific surfaces currently living under `/offers?tab=lists`

### 5. Content

Purpose:

- documents
- decks
- scripts
- lead magnets

Routes to include:

- `/documents`
- `/decks`
- `/scripts`
- `/lead-magnets`

### 6. Ops

Purpose:

- integrations
- enrichment
- research
- analytics
- AI review
- notifications
- settings
- brand themes

Routes to include:

- `/integrations`
- `/enrichment`
- `/research/*`
- `/admin/analytics`
- `/ai-review`
- `/notifications`
- `/settings`
- `/admin/brand-themes`

## Navigation Model

### Desktop

Use a single primary sidebar with:

- 6 top-level workspaces
- one active workspace expanded
- local links for that workspace only
- utilities pinned separately at the bottom: notifications, search, settings, profile

Do not expose all sections expanded at once.

### Mobile

Use:

- 4 fixed bottom-nav destinations: `Home`, `People`, `Pipeline`, `Growth`
- one `More` sheet for `Content`, `Ops`, and utilities
- page-local tabs and filters inside the page body

The current mobile pattern is too shallow for the size of the product, but it does not need full desktop parity in the bottom bar.

## Dashboard Redesign

### Goal

Turn the dashboard into a daily command center, not a feature catalog.

### Problems in the current dashboard

Current issues in `Dashboard.tsx`:

- onboarding/setup banner dominates the first screen
- KPI cards, AI insights, RFM, charts, and activity all compete equally
- static welcome copy and mock chart/activity data reduce trust
- there is little direct prioritization of urgent work
- blocks do not clearly map to user actions

### Recommended Dashboard Structure

### Row 1: Focus strip

One compact row with:

- critical alerts
- overdue tasks
- stale syncs
- records requiring review

This replaces the large welcome hero for returning users.

### Row 2: KPI strip

Four to six core business metrics only.

Recommended cards:

- active contacts
- engaged contacts
- open offers
- pipeline value
- active automations
- documents awaiting signature

Each card should have:

- primary number
- one comparison or status line
- one click target

### Row 3: Main operating area

Left:

- pipeline health or growth trend chart

Right:

- owner queue or "needs attention" list

Examples:

- contacts with high churn risk
- companies with incomplete fields
- documents close to expiry
- integrations with errors

### Row 4: Recent changes and system health

Two panels:

- recent activity
- sync and integration status

### Row 5: Secondary intelligence

Optional and collapsible:

- AI insights
- RFM summary
- source distribution

These should be useful supporting panels, not hero content.

### Dashboard Data Rules

- No mock chart data on the production dashboard
- No static "you added 423 contacts this month" style copy unless computed from live data
- Every metric must show scope or timeframe
- Every metric card should route to the relevant filtered screen
- Missing data should render as a clear empty or unavailable state, not fake values

## Page System

Build a shared CRM page kit on top of `packages/libraries/platform/ui`.

### Required page primitives

### `CrmPageHeader`

Contains:

- title
- description
- breadcrumbs if needed
- primary action
- secondary actions
- optional status chip

### `CrmFilterBar`

Contains:

- search
- common filters
- saved views
- sort
- density toggle where relevant

### `CrmStatStrip`

Reusable KPI row for index pages and dashboards.

### `CrmSectionCard`

Standard padded surface with:

- heading
- action slot
- content

### `CrmDataTable`

Standard table with:

- sticky header option
- selection
- row actions
- pagination
- empty state

### `CrmEntityGrid`

Reusable card grid for mobile and gallery-style index pages.

### `CrmDetailHero`

Standard top section for detail pages with:

- name
- badges
- quick actions
- key metadata

### `CrmInsightCallout`

Shared pattern for AI insights, warnings, and recommendations.

### `CrmSyncStatus`

Reusable small component for:

- live/offline state
- last sync timestamp
- reconnect action

### Page Templates

### Index template

Use for:

- contacts
- companies
- properties
- documents
- decks
- lead magnets

Structure:

1. page header
2. stat strip
3. filter bar
4. table or grid
5. pagination

### Summary dashboard template

Use for:

- workspace dashboard
- sales dashboard
- analytics overviews

Structure:

1. focus strip
2. KPI strip
3. main chart plus task column
4. supporting panels

### Detail template

Use for:

- contact detail
- company detail
- property detail
- offer detail

Structure:

1. breadcrumb and back affordance
2. detail hero
3. tabbed sections
4. related records rail or side panel

### Editor template

Use for:

- document editor
- deck creation
- lead magnet editor

Structure:

1. compact header
2. left navigation or step rail
3. central working canvas
4. right inspector or metadata panel

## Feature-Specific Redesign Recommendations

### 1. Replace the current `ListsPage` multiplexing

Current issue:

`ListsPage.tsx` behaves as several products at once:

- offers overview
- niches
- offers
- lists
- contact summary
- company summary
- property summary

Recommendation:

- keep `offers` and `niches` together only if they belong to one real pipeline workspace
- move contact, company, and property summaries into their own People workspace views
- create a dedicated Lists page under Growth

The current route design makes the app feel inconsistent and over-compressed.

### 2. Normalize documents, decks, and lead magnets under Content

These surfaces are related enough to share:

- inventory patterns
- template patterns
- analytics summary cards
- editor layouts

Recommendation:

- use one content inventory shell
- use one editor shell
- use one analytics shell

### 3. Unify research and enrichment under Ops

Research currently behaves like a separate application hidden inside CRM.

Recommendation:

- frame research as an Ops workspace
- keep local navigation by research type
- avoid mixing research surfaces directly into the same nav depth as core CRM records

### 4. Make detail pages more operational

Contact detail should prioritize:

- status
- owner
- next action
- company relationship
- recent activity
- list and tag context

The current detail pages contain a lot of useful data, but the visual hierarchy should be simplified so the next action is obvious.

## Visual Direction

### Brand

Keep the CRM visual identity calm, operational, and precise.

Target feeling:

- premium internal tool
- not a marketing site
- not a generic bootstrap admin
- not a neon demo dashboard

### Color

- Use one primary accent family across light and dark themes
- Reserve semantic colors for status only
- Reduce decorative indigo and purple usage across feature pages
- Use charts with semantic or neutral scales before brand accents

Recommendation:

- keep blue as the primary CRM accent in both light and dark, or pick one different accent and keep it stable
- stop switching the app's emotional identity between light and dark modes

### Typography

- Strengthen the scale between page title, section title, label, and metadata
- Reduce reliance on mixed inline font sizing
- Prefer tokenized text sizes and weights

### Spacing and surfaces

- Use fewer card variants
- Increase consistency in padding and border radius
- Use one default page width rule and one dense variant for data-heavy screens

### Charts

- Standardize chart wrappers, legends, tooltips, and empty states
- Use the shared `packages/libraries/platform/ui` chart primitives where possible
- Avoid hard-coded hex palettes per page

### Motion

- Use small state transitions only
- Prioritize clarity over showmanship
- Limit animation to drawers, tab changes, filters, and hover states

### Content and Data Rules

- All metric labels must say what they measure
- All time-dependent blocks must show timeframe or last-updated context
- Empty states should teach the next action
- Loading states should use app-specific CRM loaders, not random spinners
- Error states should be actionable and consistent

### Accessibility

- Navigation states must remain obvious without color alone
- Table and tab patterns should come from accessible shared primitives
- Dense pages must hold up at 200% zoom
- Mobile filters must be operable in bottom sheets or drawers, not tiny inline controls only

### Technical Design Constraints

The redesign should align with the current codebase direction:

- keep React Router structure
- keep the CRM shell in place
- build shared presentation components in `packages/libraries/platform/ui` or app-level CRM wrappers around it
- move page-specific layout duplication out of long route files
- avoid new one-off utility classes when a shared primitive would work

## Proposed Deliverables

### Phase 1 deliverables

- revised sitemap
- revised sidebar and mobile navigation spec
- dashboard wireframe
- CRM page kit definitions
- visual token adjustments for CRM theme

### Phase 2 deliverables

- redesigned dashboard implementation
- new primary navigation
- new index-page template
- first migrated pages: contacts, companies, documents

### Phase 3 deliverables

- split `ListsPage` into focused routes
- migrate research, content, and growth modules
- normalize detail and editor templates

## Rollout Plan

### Phase 0: Alignment

- approve IA
- approve dashboard layout
- approve page-kit components
- approve theme direction

### Phase 1: Shell and navigation

- redesign desktop sidebar
- redesign mobile nav
- add workspace-based grouping
- expose currently hidden major surfaces

### Phase 2: Shared page kit

- build `CrmPageHeader`
- build `CrmFilterBar`
- build `CrmStatStrip`
- build `CrmSectionCard`
- build `CrmDataTable`
- build `CrmDetailHero`
- build `CrmSyncStatus`

### Phase 3: Dashboard

- replace current dashboard hero
- remove mock content
- wire live metrics and alert surfaces
- add owner queue and sync health

### Phase 4: High-value route migrations

Recommended order:

1. contacts
2. companies
3. documents
4. offers and niches
5. growth tools
6. research

### Phase 5: Cleanup

- remove old page-specific patterns
- reduce inline styles
- reduce hard-coded colors
- reduce oversized route files

## Success Metrics

### Product metrics

- users can reach the top 8 destinations without using search
- dashboard interactions lead to downstream page actions
- fewer dead-end views
- reduced time to reach key screens

### UX quality metrics

- no mock data on main operational pages
- no major surface hidden outside the IA
- light and dark themes feel visually consistent
- mobile nav supports complete core workflows

### Code quality metrics

- reduce inline-style usage materially
- reduce hard-coded accent color usage materially
- move common patterns to shared CRM components
- bring large page files down to maintainable size

## Acceptance Criteria

The redesign is successful when:

1. a new user can identify the major workspaces in under 10 seconds
2. a returning user can open the dashboard and immediately see what needs attention
3. contacts, companies, documents, and offers all share one recognizable page grammar
4. mobile users can reach the core CRM workflows without hunting through an overloaded `More` menu
5. the CRM app looks and behaves like one product rather than several stitched-together modules

## Recommended First Implementation Slice

If the team wants the highest leverage first:

1. redesign navigation
2. redesign dashboard
3. create the page kit
4. migrate contacts, companies, and documents to the new patterns

That sequence improves the product fastest without requiring a full rewrite before users feel the change.

## Open Questions

- Should decks and lead magnets remain inside CRM, or should they eventually become their own workspace in the shell?
- Should research be treated as an ops workspace inside CRM or promoted into a separate app later?
- Which roles need different dashboard defaults?
- Which metrics are actually trusted enough to appear on the dashboard today?
- Which current routes are truly core versus legacy or experimental?
