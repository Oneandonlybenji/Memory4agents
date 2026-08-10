# Hand-Rolled Component Clustering → Promotion Targets

**Date:** 2026-06-19
**Input:** the 167 hand-rolled (outside-DS) components from `COMPONENT_MIRROR_MATRIX.md`, clustered by normalized name/shape across apps.
**Goal:** rank what to promote into `@wa-aas/ui-kit` / a platform package by **reuse breadth** (how many apps reinvent the same shape).

## Method

Each hand-rolled component's name was normalized (strip app/domain prefix, split camel/kebab, take the trailing "kind" word: panel/card/toast/context/…) and grouped. Clusters are ranked by **# of distinct apps** first (the strongest dedup signal), then # of files. Pure app/route scaffolding shapes (`App`, `NextApp`, `*.browser-entry`, `step`, `tab`, `page`) are listed but **excluded** as non-promotable — they're app destinations, not shared primitives.

---

## Tier 1 — Cross-cutting infra every app reinvents (promote first)

| Rank | Target | Apps | Evidence (files) | Recommendation |
| --- | --- | --- | --- | --- |
| 1 | **Toast / notification bridge** | **7+** (App Shell, Chat, Creative, Finance, Legal, Tech, CRM) | `chat-toast`, `creative-toast`, `finance-toast-bridge`, `legal-toast`, `sandbox-toast` (app-shell + tech + workspace-ui), `crm-toast` | Every app hand-rolls a toast bridge over Sonner. Promote one `@wa-aas/ui` toast adapter (DS already ships `sonner.tsx`); apps import it. **Highest leverage, lowest risk.** |
| 2 | **ImageWithFallback** | already in DS, copied **~75×** | DS source: `apps/app-shell-app/shell_components/ImageWithFallback.tsx`. Copies in creative figma-plugins, games, templates, sandbox-apps. | This component **is already in the design system.** Most copies are in excluded scaffold trees (templates/sandbox/roadmap/game = Figma-export boilerplate), but the in-scope creative-app copies should import the DS export. Add a `check-drift` GAP rule and stop the figma-export scaffold from re-emitting it. |
| 3 | **Date-range provider + selector** | **3** (Chat, Creative, Finance) | `creative-app/.../date-range-context`, `finance-app/.../date-range-context` + `date-range-selector`, chat date-range usage | Same "pick a date range, share it via context" shape rebuilt 3×. Promote a `DateRangeProvider` + `DateRangeSelector` pair to a platform package. |

---

## Tier 2 — UI primitives reinvented in 3+ apps

| Rank | Target | Apps | Evidence | Recommendation |
| --- | --- | --- | --- | --- |
| 4 | **SlideOut / Info Panel shell** | 4 (App Shell, Chat, Creative, Product) | 23 `*Panel` files: `SlideOutPanel`, `ContactInfoPanel`, `EntityInfoPanel`, `ChannelInfoPanel`, `SettingsPanel`, `NotificationsPanel`, `CommentsPanel`, `MicroAppPanel`, … | The *contents* are feature-specific, but the **slide-out/side-panel chrome** (header, close, scroll, width, a11y focus trap) is identical. Promote a generic `SidePanel`/`SlideOutPanel` shell; feature panels compose it. `SlideOutPanel` (chat) is the natural seed. |
| 5 | **Metric / KPI card** | 3 (App Shell, Creative, Product) | `MicroAppMetricCard`, `CampaignKpiCard`, `metric-card` | Promote a `MetricCard` (label + value + delta + spark slot) on top of DS `card.tsx`/`mini-area-chart`. |
| 6 | **Empty / loading state** | 3 (Chat, Creative, Product) | `CreativeEmptyState`, `EmptyState`, `ChatListPanelLoadingState` | Promote `EmptyState` (icon + title + body + action) and a `LoadingState`/skeleton pattern. |
| 7 | **Bulk-actions / library toolbar** | 3 (App Shell, Creative, Product) | `MicroAppToolbar`, `CreativeLibraryToolbar`, `BulkActionsToolbar` | Promote a `Toolbar` / `BulkActionsBar` (selection count + action buttons). |
| 8 | **Theme context** | 3 (App Shell ×2, Finance) | `ThemeContext`, `sandbox-theme-context`, `finance-workspace-context` | DS already owns `ThemeSettings`/`ThemeConfiguration`. Consolidate app theme contexts onto the shell theme provider instead of per-sandbox copies. |

---

## Tier 3 — Reinvented in 2 apps (promote opportunistically)

| Target | Apps | Evidence |
| --- | --- | --- |
| **Loading skeletons** | Chat, Creative | `Skeletons`, `skeleton-loaders` (DS already ships `skeleton.tsx` — consume it) |
| **Page header** | Creative, Product | `CreativeLibraryHeader`, `CampaignDetailHeader`, `AudienceBuilderHeader`, `page-header` |
| **Page frame** | Finance, Product | `migrated-page-frame`, `ProductPageFrame` |
| **Filter panel** | Creative, Product | `AssetLibraryFilters`, `AdvancedFilters` |

---

## Considered but NOT promotion targets

These clusters are app-specific feature logic or route/scaffolding, not shared-primitive candidates — leave local:

- **Feature managers** (8, mostly Product): `BrandsManager`, `ProductsManager`, `CampaignManager`, `NicheManager`, … — domain CRUD screens.
- **Feature views** (6): `InboxView`, `AgentHomeView`, `Calendar*View` — app-specific compositions.
- **Wizard steps / tabs** (14, Creative): `AudienceStep`, `CampaignActivityTab`, `CreativeStudio*Tab` — feature-bound.
- **App/route scaffolding**: `App.tsx`, `NextApp.tsx`, `*.browser-entry.tsx`, `*-page.tsx`, `routes.tsx` — destinations, not components.
- **App-shell sandbox kit** (App Shell): `MicroApp*`, `AblyContext`, `SandboxChromeContext` — sandbox-local by design.

---

## Suggested sequence

1. **Toast adapter** (Tier 1 #1) — 1 shared module, deletes ~7 bridges, zero UX risk.
2. **ImageWithFallback drift rule** (Tier 1 #2) — wire `check-drift` GAP + repoint in-scope copies.
3. **DateRangeProvider/Selector** (Tier 1 #3) — 3 apps converge on one.
4. Then Tier 2 primitives (`SidePanel`, `MetricCard`, `EmptyState`, `Toolbar`) as capacity allows.

Each promotion: author/keep canonical in `apps/app-shell-app/shell_components/` (or the right platform package), run `node design_system/base/mirrored-components/tooling/generate-kit.mjs`, then repoint consumers and re-run the mirror matrix to watch `handrolled` drop.

**Refresh this analysis:** re-run `generate-app-component-mirror-matrix.mjs`, then the clustering pass over its handrolled tables.
