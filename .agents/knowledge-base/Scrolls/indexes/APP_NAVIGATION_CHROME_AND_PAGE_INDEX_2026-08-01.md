# App Navigation Chrome & Page Index

Per-app inventory of the **sidebar menu**, **top menu / header**, and **page shell**
(the content outlet) across every surface under `apps/**`, joined to the pages each
sidebar can reach.

- Generated: 2026-08-01 (hand-authored from source; not a generated artifact).
- Classification spine: `apps/app-shell-app/platform/app-shell/src/components/workspace-chrome-contract.md`.
- Page-count source: `.agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv`
  (content stamp 2026-07-15, mtime 2026-07-24). Counts below are **as of that CSV**,
  not re-derived today — see [Freshness](#freshness).
- Exhaustive route rows live in the generated index family, not here:
  `.agents/knowledge-base/Scrolls/indexes/ROUTE_MASTER_INDEX.md`.

## Scope decision — what this index does and does not enumerate

The repo already generates an exhaustive route index (1370 rows) via
`bun run route:index:refresh`. Re-transcribing it by hand would guarantee drift, so
this index does **not** duplicate it. What it adds is the join that did not exist:
**chrome component → sidebar section → reachable pages**, plus the delta between
*pages a user can navigate to from the sidebar* and *routes that exist*.

Two numbers per app, and the gap between them is the point:

| Column | Meaning |
| --- | --- |
| **Nav items** | Entries authored into the app's sidebar/nav model — what is *linked*. |
| **Route rows** | `app-page` rows in the route CSV — what is *reachable*. |

## Part A — Chrome matrix

`Family` uses the three buckets defined verbatim in `workspace-chrome-contract.md`.

### A1. Workspace Frame Bundle (shared chrome; baseline consumers)

These apps compose `WorkspaceAppFrame` + `WorkspaceSidebar` from `@wa-aas/app-shell`.

| App | Sidebar (source of truth) | Top menu / header | Page shell (outlet) | Route registry |
| --- | --- | --- | --- | --- |
| **CRM** | `apps/crm-app/crm_components/navigation.ts` (896 lines) → `WorkspaceSidebar` | `apps/crm-app/crm_components/CrmHeader.tsx` | `apps/crm-app/crm_components/Layout.tsx` | `apps/crm-app/src/app/routes.ts` + `src/next-routing/routeMatcher.ts` |
| **Customer Success** | inline `WorkspaceSidebarSection[]` in `Layout.tsx` | composed in `Layout.tsx` (`WorkspaceHeaderSearchTrigger` + `WorkspaceThemeToggle`) | `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx` | `.../customer_succes_components/routes.tsx` |
| **Legal** | `apps/legal-app/src/app/navigation.ts` (`legalWorkspaceNavItems`) | composed in `Layout.tsx` | `apps/legal-app/src/app/Layout.tsx` | `apps/legal-app/src/app/routes.tsx` (+ `route-visibility.ts`) |
| **Product** (promoted shell) | `apps/product-app/src/app/route-registry.ts` (`productNavigationGroupDefinitions`) | composed in `Layout.tsx` | `apps/product-app/src/app/Layout.tsx` | `apps/product-app/src/app/routes.tsx` |
| **Tech** (promoted shell) | `techNavSections`, declared **inline** in `src/app/App.tsx:521` (`sidebar-model.ts` is unused — see Finding 8) | composed in `App.tsx` | `apps/tech-app/src/app/App.tsx` | routes declared inline in `App.tsx` (40 `path: "/tech…"`) |

### A2. Local Exception Bundle (app-owned sidebar; shared header pieces)

The contract permits an app-owned sidebar when the rail is a domain/editor/conversation/
section rail rather than a route list. Each still owes `WorkspaceSelector`, `LaunchpadBrand`,
and `data-sidebar-slot="workspace"`.

| App | Sidebar | Top menu / header | Page shell (outlet) | Rail kind (per contract) |
| --- | --- | --- | --- | --- |
| **Chat** | `apps/chat-app/chat_components/Sidebar.tsx` | `apps/chat-app/chat_components/ChatHeader.tsx` | `apps/chat-app/chat_components/layout.tsx` | conversation + channel rail |
| **Creative** | `apps/creative-app/creative_components/Sidebar.tsx` + `sidebar-model.ts` | `apps/creative-app/creative_components/TopBar.tsx` | `apps/creative-app/creative_components/Layout.tsx` | folders / groups / editor workflow rail |
| **Finance** | `apps/finance-app/src/app/finance-navigation.ts` (`financeNavigationGroupDefinitions`) | `apps/finance-app/src/app/finance_components/FinanceHeader.tsx` | `apps/finance-app/src/app/finance_components/layout.tsx` | permission / readiness / query-preserving rail |
| **Project Management** | `apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx` + `src/app/navigation.ts` (772 lines) | `.../project_mangement_components/ProjectsHeader.tsx` | `.../project_mangement_components/Layout.tsx` | favorites / pinned / task-stats / read-only rail |
| **Game** | `apps/game-app/src/app/game_components/Sidebar.tsx` + `game_components/navigation.ts` | `apps/game-app/src/app/game_components/GameHeader.tsx` | single-page; sections scrolled via `targetId` | in-page section rail |

### A3. Explicit Non-Baseline shells (inventoried, outside parity gates)

| Surface | Sidebar | Header | Page shell | Note |
| --- | --- | --- | --- | --- |
| **App Shell host** | `apps/app-shell-app/platform/app-shell/src/navigation.ts` (6 entries) + `platform/app-shell/src/components/workspace-sidebar.tsx` | `platform/workspace-ui/src/Header.tsx`, `MobileHeader.tsx`, `LandingHeader.tsx`, `HomePageHeader.tsx` | `src/app/layout.tsx`, `src/app/workspace/layout.tsx`, `src/app/[locale]/layout.tsx` | Host, not a workspace app. Owns the shared bundle. |
| **App Shell sandbox** | `apps/app-shell-app/src/sandbox/sandbox_components/AppSidebar.tsx` | `.../sandbox_components/SandboxHeader.tsx`, `MobileHeader.tsx` | `.../sandbox_components/Layout.tsx`, `src/app/sandbox/layout.tsx` | 525 sandbox-page rows; prototype lane. |
| **Front-end (public)** | none (public marketing routes) | `platform/public-ui/src/frontend/FrontendHeader.tsx`, `HomePageV2Navbar.tsx` | `apps/front-end/src/…` | 36 `public-app-page` rows. |
| **Product legacy tracking shell** | `apps/product-app/product_components/tracking-app/sidebar.tsx` | `.../tracking-app/page-header.tsx` | `.../tracking-app/layout.tsx` | Generated/legacy; **not** the live shell. |
| **Tech legacy shell** | `apps/tech-app/tech_components/AppSidebar.tsx` | — | `apps/tech-app/tech_components/Layout.tsx` | Superseded by `src/app/App.tsx`; only `PageLoader` still imported. |
| **Desktop (Electron)** | `apps/desktop/src/…` | — | — | Separate shell category; no `app-page` rows. |
| **Mobile companion (Expo)** | `apps/app-shell-app/mobile-app/src/app/src/lib/shellRegistry.ts` | — | — | Separate shell category. |

## Part B — The shared chrome bundle

Owned by `apps/app-shell-app/platform/app-shell/src/components/`, consumed via
`@wa-aas/app-shell`:

| Component | File | Role |
| --- | --- | --- |
| `WorkspaceAppFrame` | `workspace-app-frame.tsx` | Page shell: sidebar rail + header + content outlet |
| `WorkspaceSidebar` | `workspace-sidebar.tsx` | Shared sidebar (`WorkspaceSidebarSection[]`) |
| `WorkspaceSelector` | `workspace-selector.tsx` | App/workspace switcher (required in **both** bundles) |
| `WorkspaceHeaderSearchTrigger` | `workspace-header-search-trigger.tsx` | Top-menu search affordance |
| `GlobalSearchPalette` | `global-search-palette.tsx` | Federated ⌘K palette |
| `WorkspaceThemeToggle` | `workspace-theme-toggle.tsx` | Top-menu theme control |
| `WorkspaceNotificationBell` | `workspace-notification-bell.tsx` | Top-menu notifications |
| `WorkspaceSnapshotBadge` | `workspace-snapshot-badge.tsx` | Top-menu data-freshness status |
| `WorkspaceRouteDataState` | `route-data-state.tsx` | Empty / stale / error / degraded route states |
| `WorkspaceShellLoadingLayout` | `workspace-shell-loading.tsx` | App loading gate |
| `WorkspaceCommandPalette` | `workspace-command-palette.tsx` | Shared palette primitive |

Contract tests: `workspace-chrome-contract.test.ts`, `workspace-frame-crm-parity.test.ts`,
`workspace-frame-variants.test.ts`, `apps/app-shell-app/src/app-shell/global-navigation-consumers.test.ts`.

**Import boundary:** apps may consume shared chrome from `@wa-aas/app-shell` / `@wa-aas/ui-kit`,
but must **not** import another app's local `Sidebar`, `Header`, `Layout`, or `TopBar`.

## Part C — Sidebar → page map

### App Shell host — 6 nav entries, 26 route rows
`platform/app-shell/src/navigation.ts`

- **Global surface:** Launchpad · Workspace · Dashboards · Tools
- **Account surface:** Profile · Team

### CRM — 7 workspace sections, 127 distinct routes linked, 103 route rows
`crm_components/navigation.ts` → `allCrmWorkspaceSections`

| Section | Landing route | Nested groups |
| --- | --- | --- |
| Dashboard (`home`, rendered as a link) | `crmRoutes.dashboard` | — |
| Contacts | `crmRoutes.contacts` | Audiences · Account Management · Territory & Assets |
| Sales | `crmRoutes.offers` | Sales Workspace · People Matrix |
| Payments | `crmRoutes.invoices` | — |
| Marketing | `crmRoutes.salesColdOutreach` | Lead Magnet Library |
| Documents | `crmRoutes.documents` | Document Tools · Deck Library · Legal |
| Admin | `crmRoutes.integrations` | Manager · Research · Legacy Admin |

Section order is deliberate (customer → revenue → growth → workspace) and documented
inline. Settings lives in the sidebar **footer** (`crmSidebarUtilityItems`), not under Admin.
Mobile: `crmMobilePrimaryWorkspaces` (Dashboard, Contacts, Sales, Marketing) render in
`MobileBottomNav.tsx`; the rest fall into `crmMobileMoreSections`.

Non-live entries are **not** dropped — `createCrmWorkspaceNavSections()` annotates them
`preview: true` so deferred surfaces stay discoverable while routes still guard/redirect.
That is why CRM shows 47 implementation-only / missing-contract rows.

### Creative — 5 sidebar groups, 59 registry entries, 101 route rows
`creative_components/sidebar-model.ts` + `src/app/route-registry.ts`

Groups: **Workspace · Library · Measurement · Operations · Labs**
(two-level: group → folder → item; `buildCreativeSidebarGroups()` derives folders from
route metadata). Nav visibility is runtime-gated via `getCreativeNavigationSections()` /
`shouldExposeCreativePreviewNavigation()`.

### Tech — sections inline, 40 routes, 40 route rows
`src/app/App.tsx:521` → `techNavSections` (same shape as CRM's: `id` / `label` /
`description` / `icon` / `renderMode` / `entries`), first group `Workspace` ("Runtime
posture"). Items resolve through `getPromotedTechNavItem(path)`, which throws on a missing
promoted item — so the rail and the route table cannot silently diverge. Routes are also
declared inline (40 × `path: "/tech…"`); promoted routes render mirrored
`@sandbox/pages/*` components.

`src/app/sidebar-model.ts` exports the Creative-style 5-group taxonomy
(Workspace · Library · Measurement · Operations · Labs) but **nothing outside its own test
imports it** — see Finding 8.

### Project Management — 34 nav paths, 59 route rows
`src/app/navigation.ts`

- **Primary rail:** Dashboard · Tasks · Schedule · Scrolls · Swarms
- **Admin accordion** (`SIDEBAR_ADMIN_NAV_GROUPS`), split into labelled subgroups rather
  than one flat dump: **Collaboration** (Team, Workload, Whiteboards, Mind Maps, Approvals,
  Docs, Integrations, SLAs, Email-In) · **Manager** · **Team** · **Data**
- **Operations** (`OPERATIONS_NAV_ITEMS`): Deals · Conversations · Agents · Time Log
- Visibility gated by `isProjectsRouteDiscoverable()` / `isProjectsDirectAccessDenied()`;
  cross-app deep links to Chat via `getProjectChatPath()`.

### Product — 6 nav groups, 17 registry nav entries, 53 route rows
`src/app/route-registry.ts` → `productNavigationGroupDefinitions`

Groups: **Overview · Catalog · Inventory & Supply · Commerce · Offers · Insights**

Items: Dashboard · Overview · Management · Catalog · Inventory · Pricing · Categories ·
Suppliers · Orders · Reviews · …

### Finance — 5 nav groups, ~20 nav items, 44 route rows
`src/app/finance-navigation.ts` → `financeNavigationGroupDefinitions`

Groups: **Overview · Cash & Treasury · Accounting · Working Capital · Planning**

Groups are filtered per session by `filterAvailableFinanceRoutes()` (`route-access.ts`,
`route-visibility.ts`) and empty groups are dropped, so the rendered rail is
permission-dependent. Nav links preserve the runtime query string via
`withFinanceRuntimeSearch()` — the reason Finance stays a Local Exception.

### Legal — 7 nav items in 3 sections, 13 route rows
`src/app/navigation.ts` → `legalWorkspaceNavItems`

| Section | Items |
| --- | --- |
| Overview | Dashboard (`Legal Operations`) |
| Contracts | Contracts · Builder · Preview |
| Risk & Compliance | Compliance · IP · Litigation |

### Customer Success — 9 nav entries, 10 route rows
Inline in `customer_succes_components/Layout.tsx`

- **Sidebar links:** Overview · Accounts · Onboarding · Renewals · Escalations · Client Portal
- **Header groups:** Command Center · Portfolio Health · Risk Response · Client Workspace

### Chat — conversation rail, 1 route row
`chat_components/Sidebar.tsx`

Rail sections: **Inbox** · **Directory** · **Departments** · **Rooms**, with per-section
collapse state persisted (`chat-sidebar-{team,coaching,channels}-section-open-v2`).
One route row because Chat is a single-route app whose navigation is in-page.

### Game — 5 in-page sections, 1 route row
`game_components/navigation.ts` → `gameNavItems`

Titles (`game-studio-catalog`) · Studio (`game-studio-overview`) · Controls
(`game-studio-controls`) · Playback (`game-studio-playback`) · Live Play (`game-studio-live`).
Items target DOM anchors (`targetId`), not routes.

## Part D — Page totals

`app-page` rows per surface, from the route CSV:

| Surface | Nav items (linked) | Route rows | Canonical | Redirects | Impl-only / missing contract |
| --- | ---: | ---: | ---: | ---: | ---: |
| crm | **127** | 103 | 46 | 10 | **47** |
| creative | 59 | 101 | 54 | 47 | 0 |
| projects | 34 | 59 | 45 | 14 | 0 |
| product | 17 | 53 | 43 | 10 | 0 |
| finance | ~20 | 44 | 21 | 23 | 0 |
| tech | 40 | 40 | 39 | 1 | 0 |
| app-shell | 6 | 26 | 22 | 4 | 0 |
| legal | 7 | 13 | 7 | 6 | 0 |
| success | 9 | 10 | 8 | 2 | 0 |
| game | 5 (in-page) | 1 | 1 | 0 | 0 |
| chat | 4 (in-page) | 1 | 1 | 0 | 0 |

Adjacent non-baseline surfaces: `front-end` 36 · `sandbox` 525 · app-shell `sandbox-page` 1 ·
tool pages (`app-shell` 11, `finance` 3, `product` 9, `sandbox` 67).

Nav-item counts are **heuristic** (pattern counts of distinct route references in each nav
model — `to:` / `path:` / `targetId:` entries); route-row counts are from the generated CSV.
Treat the nav column as an order-of-magnitude comparison, not an exact figure.

**CRM is the one row where nav items exceed route rows** (127 > 103). That is the
`preview: true` superset described above — the sidebar deliberately links surfaces the
route table does not yet carry a canonical contract for. Every other app links a subset of
its routes, which is the expected direction (routes include redirects, detail routes, and
deep links that were never meant to appear in a rail).

Full per-app page lists:

- `.agents/knowledge-base/Scrolls/indexes/ALL_ROUTE_INDEX.md` (all 1370 rows)
- `.agents/knowledge-base/Scrolls/indexes/CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026-07-16.md` (306)
- `.agents/knowledge-base/Scrolls/indexes/SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026-07-16.md` (125)
- `.agents/knowledge-base/Scrolls/indexes/SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md` (371)
- `.agents/knowledge-base/Scrolls/indexes/TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md` (250)

## Part E — Findings and drift

1. **`page.tsx` globs do not enumerate pages here.** Only `app-shell-app` (35 `page.tsx`)
   is meaningfully file-routed. The 10 other workspace apps are a single catch-all
   `src/app/[[...path]]/page.next.tsx` → `src/next/ClientRoot.tsx` → an in-app React Router
   registry. `creative-app` is **hybrid** — it has both a catch-all *and* 10 `page.tsx`
   files. Any page inventory built from `find -name page.tsx` will undercount by ~10×.

2. **`apps/crm-app/src/app/crm_components/` is a re-export shim, not divergent drift.**
   28 of its 29 files are <200-byte stubs (`export * from "../../../crm_components/…"`).
   A plain `diff -rq` reports every file as differing, which reads as a duplicated
   component tree — it is not. The live implementation is the root
   `apps/crm-app/crm_components/`, reached via `src/next/ClientRoot.tsx:35`.

3. **Two in-flight frame migrations exist as spikes**, matching the contract's
   "until migrated" wording — neither is wired into the live shell:
   - `apps/finance-app/src/app/finance_components/workspace-frame-spike.tsx`
   - `apps/creative-app/creative_components/workspace-frame-spike.tsx` (+ `-model.ts`)

4. **Superseded shells still on disk.** `apps/tech-app/tech_components/{AppSidebar,Layout}.tsx`
   and `apps/product-app/product_components/{Layout.tsx,tracking-app/sidebar.tsx}` are the
   pre-promotion shells; the live shells are `tech-app/src/app/App.tsx` and
   `product-app/src/app/Layout.tsx`. Tech's legacy tree is not fully dead — `App.tsx:26`
   still imports `../../tech_components/PageLoader`.

5. **CRM's 47 implementation-only / missing-contract rows are by design**, not a defect:
   the sidebar deliberately renders the annotated superset so deferred surfaces stay
   discoverable while routes guard or redirect. Do not "fix" this by dropping the entries
   without reading `createCrmWorkspaceNavSections()` first.

6. **Two apps are majority-or-near-majority redirect rows** — worth a pass to confirm these
   are intentional aliases rather than accumulated renames:
   Finance 23 redirects / 44 rows (52%) and Creative 47 / 101 (47%). Every other app is
   under 25%.

7. **Two apps have no route-level sidebar by design** (Chat, Game). Their 1 route row each
   is correct, not missing data.

8. **`apps/tech-app/src/app/sidebar-model.ts` is dead code.** It exports a full
   Creative-style 5-group model (`buildTechSidebarGroups`, `flattenTechSidebarGroups`,
   `isTechSidebarItemActive`, …, 179 lines), but no non-test file imports it — the live
   shell declares `techNavSections` inline in `App.tsx:521`. It appears to be a copy of
   `creative_components/sidebar-model.ts` left behind when Tech was promoted to
   `WorkspaceAppFrame`. `sidebar-model.test.ts` still tests it, so it looks live to a
   coverage check. Candidate for deletion, or for adoption if the inline sections should
   converge on the Creative taxonomy.

9. **`data-sidebar-slot="workspace"` compliance is clean.** The contract requires it on all
   app-owned workspace sidebars; all five Local Exception apps carry it —
   `game-app/…/Sidebar.tsx:84`, `finance-app/…/layout.tsx:673`,
   `project-management-app/…/Sidebar.tsx:627`, `chat-app/…/Sidebar.tsx:447`,
   `creative-app/…/Sidebar.tsx:207` — alongside the shared
   `workspace-sidebar.tsx:748`. No gap found.

10. **`apps/scripts/` is not an app surface.** It is a script and inventory lane
    (`SCRIPT_INVENTORY.md`, `bun-run-scripts.md`, per-domain script folders) with no
    chrome, no routes, and no rows in the route CSV. Listed here only so its absence from
    Parts A–D reads as deliberate.

### Freshness — the route counts are STALE (verified 2026-08-01)

A drift check run on 2026-08-01 reports **all 15 route-index outputs stale**, including
every CSV and markdown index the Part D counts derive from:

```
Changed files reviewed: 4359
Drift:
  - .agents/knowledge-base/Scrolls/indexes/ALL_ROUTE_INDEX.md: content drift
  - .agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv: content drift
  … (15 total)
15 route-index output(s) are stale. Run bun run route:index:refresh with the same selection.
```

**Treat Part D as a 2026-07-15 snapshot, not current state.** To refresh:

```bash
# NOTE: the plain `bun run route:index:check` currently EXITS 1 for an unrelated reason —
# it builds sites/wa-aas, which fails type-check on a pre-existing error:
#   src/app/(auth)/auth/callback/page.tsx
#   Cannot find module 'next/dist/lib/metadata/types/metadata-interface.js'
# That is a site-build failure, NOT route drift. Use the site-skipping form:

cd services/App-Shell/platform-ops
bun --no-install scripts/quality/route-index-master.mjs --check --skip-site-builds
bun --no-install scripts/quality/route-index-master.mjs --skip-site-builds   # regenerate
```

Chrome-matrix rows (Parts A–C: file paths, families, section names) were read from source
on 2026-08-01 and are current as of that read.

## Related

- `apps/app-shell-app/platform/app-shell/src/components/workspace-chrome-contract.md` — the contract this index classifies against
- `.agents/knowledge-base/Scrolls/indexes/ROUTE_MASTER_INDEX.md` — generated route index family
- `.agents/Scrolls/checklists/sidebar-structural-standardization-checklist-2026-07-07.md`
- `.agents/Scrolls/checklists/app-shell-navigation-classification-checklist-2026-07-16.md`
- `.agents/Scrolls/checklists/five-apps-backend-link-sidebar-2026-07-04.md`
- `.agents/Scrolls/checklists/creative-menu-sidebar-layout-fix-2026-07-21.md`
- `apps/crm-app/scrolls/strategies/CRM_SIDEBAR_LINKED_PAGES_REVIEW_2026-06-29.md`
