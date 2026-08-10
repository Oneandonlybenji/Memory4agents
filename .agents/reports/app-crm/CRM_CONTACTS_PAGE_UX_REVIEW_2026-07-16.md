<!-- Hallmark · pre-emit critique: P5 H5 E4 S5 R5 V4 -->

# CRM Contacts Page UX Review — 2026-07-16

## Decision

Make `/crm/contacts` a **list-first selling workspace**. The current page gives
healthy data, outreach, and readiness cards equal or greater weight than the
directory itself. At 1440 × 1000, the first contact row is not visible. At
390 × 844, the page shows the header, actions, a large data-source notice, and
KPI cards before any contact task is available.

The target is one canonical contacts index with saved views, immediate search,
quick filters, selection and bulk actions, configurable columns, and a record
preview drawer. Move the current KPI/outreach/readiness content into a collapsed
`Insights` region or the existing sales/outreach surfaces.

## Evidence and scope

- Canonical route: `/crm/contacts`; `/crm/sales/contacts` loads the same page.
  `/crm/contacts/v2` is a compatibility redirect, not a second live experience.
- Owning page: `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`.
- Runtime: direct CRM app from this checkout at `http://127.0.0.1:3002/crm/contacts`.
- Viewports: desktop 1440 × 1000 and mobile 390 × 844, light and dark themes.
- States: populated state inspected in the browser; loading, empty, error,
  overflow, keyboard, and focus behavior reviewed from source.
- The already-running App Shell container was excluded from visual proof because
  its `/workspace` bind mount pointed at a different checkout.
- No Core Web Vitals trace was captured because the required Chrome DevTools MCP
  was unavailable. This report makes no performance score or performance claim.

Screenshots:

- [Desktop, light](../../../output/playwright/crm-contacts-review-desktop-light-full-2026-07-16.png)
- [Desktop, dark](../../../output/playwright/crm-contacts-review-desktop-dark-full-2026-07-16.png)
- [Mobile, light](../../../output/playwright/crm-contacts-review-mobile-light-2026-07-16.png)
- [Mobile, dark](../../../output/playwright/crm-contacts-review-mobile-dark-2026-07-16.png)

## Scorecard

| Lens | Score | Assessment |
| --- | ---: | --- |
| UX and task success | 4/10 | The list is buried below status, six KPIs, three outreach cards, and five readiness cards. There is no selection/bulk-action mode or in-list preview. |
| Copy | 6/10 | Data descriptions are specific, but “current CRM audience,” “command center,” and “v2” expose internal or operational language instead of helping a rep find and act on a person. |
| Visual design | 6/10 | Tokens, light/dark themes, spacing, and responsive construction are coherent. The page still exhibits Hallmark's named **3-column feature grid** and repeated equal-weight card treatment, which flatten hierarchy. |
| States and accessibility | 5/10 | Loading, stale-data error, responsive cards, and horizontal overflow exist. Empty actions are weak; sorting is pointer-only; the add/edit modal lacks dialog and focus semantics. |
| Performance | Not scored | Chrome DevTools performance tooling was unavailable for this run. |

**Overall: 5/10.** The ingredients are stronger than the task hierarchy. This
does not need a visual rewrite; it needs reordering, consolidation, and a few
core interaction capabilities.

## What the market patterns have in common

This is not a recommendation to clone any competitor's visual design. Their
shared interaction model is the useful part.

| Product | Relevant current pattern | Apply here |
| --- | --- | --- |
| Salesforce | Saved/pinned list views; search; filters; selected fields and column order; multi-column sort; table, Kanban, tile, and split views; inline and row actions. [Salesforce list views](https://help.salesforce.com/s/articleView?id=sf.basics_understanding_list_views_lex.htm&language=en_US&type=5) | Treat a view as the persisted unit for filters, sort, and columns; add split-view preview. |
| HubSpot | Saved view tabs with team/private visibility; configurable quick filters; advanced AND/OR filters; record preview while staying in the index. [Saved views](https://knowledge.hubspot.com/records/create-and-manage-saved-views?ios_app=a421sg), [quick filters](https://knowledge.hubspot.com/records/customize-quick-filters?goal=grow-revenue), [record views and filters](https://knowledge.hubspot.com/records/view-and-filter-records) | Keep the common filters visible, put the long tail in an advanced-filter drawer, and preserve list context in a preview panel. |
| GoHighLevel | Dynamic smart lists; AND/OR filter builder; drag-and-drop column management and persistence; configurable contact entry; selection-driven contact actions. [Smart lists](https://help.gohighlevel.com/support/solutions/articles/48001062094-getting-started-with-smart-lists), [revamped list](https://help.gohighlevel.com/support/solutions/articles/155000006504-contacts-revamped-list-view-smartlists), [contact management](https://help.gohighlevel.com/support/solutions/articles/155000005055-getting-started-create-and-manage-contacts) | Merge the repo's existing smart-list engine into the canonical route and add selection/bulk operations. |

Shared principle: **the records and the tools for narrowing them appear before
analytics about them**.

## Prioritized findings

| # | Severity | Finding | Impact | Effort | Recommended fix |
| ---: | --- | --- | --- | --- | --- |
| 1 | P0 | `Smart lists (v2)` navigates to a compatibility route that redirects back to this page. | A prominent action is circular and erodes trust. | S | Remove the button. Bring smart-list capabilities into the canonical page. Do not revive a versioned UI. |
| 2 | P0 | Add/edit contact uses a hand-rolled overlay without `role="dialog"`, `aria-modal`, labelled dialog wiring, focus trap/restore, or visible Escape handling. | Keyboard and screen-reader users can lose context or interact behind the modal. | M | Use the shared accessible dialog primitive; move initial focus, trap focus, close on Escape, and restore focus to the trigger. Use `type="tel"` for phone. |
| 3 | P0 | Sortable table headers are clickable `<th>` elements without a focusable control, keyboard handler, or `aria-sort`. | Sorting is not keyboard-operable or announced. | M | Put a button inside each sortable header and expose active sort direction with `aria-sort`. Preserve table-row semantics rather than assigning `role="button"` to `<tr>`. |
| 4 | P1 | Search, filters, and the table begin after the healthy-source alert, six stats, three outreach cards, and five readiness cards. | The primary job—find and act on a contact—is below the fold on desktop and several screens down on mobile. | M | Place view tabs, search, quick filters, and the table immediately after a compact header. Collapse insights or move outreach/readiness to their owning route. |
| 5 | P1 | There is no row selection or contextual bulk toolbar. | Reps must repeat actions contact by contact. | L | Add selection checkboxes and a sticky toolbar: Assign, Tag, Add to workflow/list, Email/SMS, Export, and More. Keep destructive actions under More with undo where possible. |
| 6 | P1 | Saved-view behavior is split between the canonical page and an unreachable `ContactsPageV2`. | Useful capability exists but the product presents a fragmented model. | M | Reuse the V2 saved-view CRUD and `SmartListFilterBuilder` in the canonical page, then retire the duplicate page after parity. |
| 7 | P1 | Row click navigates away; there is no preview/split view. | Users lose their scan position and filter context to inspect every record. | L | Open a right-side preview drawer on row click. Keep the contact name as the explicit link to the full record. |
| 8 | P1 | Visible columns and density are local state; sort and custom-field filters are not fully URL/view persisted. | A reload or return visit discards the workspace a rep configured. | M | Save filters, sort, column order/visibility, and density with the saved view; keep per-user defaults for unsaved views. |
| 9 | P1 | Healthy data provenance is always a large info banner. | Operational metadata competes with the contact task and is especially costly on mobile. | S | Show source and last-refresh status as compact metadata beside Refresh. Reserve a banner for stale, partial, or failed data. |
| 10 | P1 | The empty state only says no contacts are available. | Users cannot recover from a zero-result filter or start from a truly empty CRM. | S | For filtered zero results, offer `Clear filters` and show active constraints. For a truly empty CRM, offer `Add contact` and `Import`. |
| 11 | P2 | Every row exposes six icon actions, including Delete. | Dense action chrome slows scanning and makes destructive action too prominent. | S | Keep one or two frequent actions visible based on role; place Enrich, Edit, and Delete in an overflow menu. |
| 12 | P2 | The mobile header actions wrap and KPI cards precede the list. | The first usable contact is far from the initial viewport. | M | Mobile starts with title/Add, search, view selector, and filter sheet trigger, then compact contact cards with Call, Email, and More. |

## Recommended desktop layout

```text
Contacts  3,638                                      [Import] [+ Add contact]
[All contacts] [My contacts] [Unassigned] [Hot leads] [+ View]
[Search contacts…………] [Owner] [Stage] [Source] [More filters] [Columns]

[ ] Contact        Company       Owner       Stage       Last activity   Next step
-----------------------------------------------------------------------------------
[ ] Amina Clarke   Ridgeline     Jordan      Qualified   2 hours ago     Call today
[ ] ...

12 selected   [Assign] [Tag] [Workflow] [Email] [More]

Row click → right-side preview drawer; contact name → full record
Insights ▸  data health · outreach readiness · source/snapshot details
```

## Recommended mobile layout

```text
Contacts                                             [+]
[Search contacts………………………………]
[All contacts ▾]                         [Filters 2]

Amina Clarke · Ridgeline
Qualified · Call today
[Call] [Email] […]
```

The filter experience should be a bottom sheet. Keep search and the selected
view sticky while the cards scroll. Selection mode replaces per-card actions
with a compact bulk toolbar.

## Implementation sequence

### Phase 1 — make the existing page list-first

1. Remove the circular `Smart lists (v2)` action.
2. Move views, search, filters, and table directly below the page header.
3. Compress healthy source metadata; collapse insights/outreach/readiness.
4. Add recovery actions to both empty-state variants.
5. Reduce row actions to the frequent actions plus overflow.
6. Fix sortable-header and dialog accessibility.

This phase is mostly composition and shared-component correction; it delivers
the largest usability improvement without a data-model change.

### Phase 2 — make it a high-throughput workspace

1. Merge V2 saved-view CRUD and advanced AND/OR filter builder.
2. Persist sort, columns, density, and filters with each view.
3. Add row selection and the contextual bulk-action toolbar.
4. Add the preview drawer while preserving the explicit full-record link.

### Phase 3 — refine role and device behavior

1. Let users pin/reorder views and set team/private visibility where permissions allow.
2. Add column drag/reorder and per-user defaults.
3. Tune mobile selection and filter-sheet interactions with real rep workflows.
4. Run accessibility, browser, and Core Web Vitals proof on populated and large datasets.

## Source map

- Route ownership: `apps/crm-app/src/app/crm-route-manifest.ts:575`.
- Header, dashboard sections, filters, table, and empty state:
  `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx:1165`.
- Non-persisted local layout state:
  `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx:408`.
- Contact modal:
  `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx:307`.
- Shared table sorting and row semantics:
  `apps/crm-app/crm_components/CrmDataTable.tsx:245`.
- Existing saved-view and advanced-filter capability to reuse:
  `apps/crm-app/src/features/people/pages/list/ContactsPageV2.tsx:203` and
  `apps/crm-app/src/features/people/pages/list/ContactsPageV2.tsx:791`.

## Proof limits

- This is a review and recommendation artifact; no CRM product code changed.
- Empty, fatal-error, permission-denied, and very-large-dataset states were not
  forced in the browser. Their assessment is source-based.
- Keyboard and screen-reader findings are based on rendered markup/source, not a
  full assistive-technology session.
- Performance remains unmeasured until Chrome DevTools tracing is available.
