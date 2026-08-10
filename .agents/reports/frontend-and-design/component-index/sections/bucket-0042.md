<!-- bucket 0042 -->

#### apps/crm-app/src/features/sales-records/pages

### LiveDealDetailPage (and thin re-export wrappers)
- **Path:** `apps/crm-app/src/features/sales-records/pages/deal-detail.tsx`
- **Kind:** react
- **Purpose:** Re-exports `LiveDealDetailPage` from `live-sales-records.tsx` as this route module's default export.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LiveDealDetailPage` from `./live-sales-records`

- **manager-detail** `apps/crm-app/src/features/sales-records/pages/manager-detail.tsx` — re-exports `LiveManagerDetailPage` as default
- **region-detail** `apps/crm-app/src/features/sales-records/pages/region-detail.tsx` — re-exports `LiveRegionDetailPage` as default
- **regions** `apps/crm-app/src/features/sales-records/pages/regions.tsx` — re-exports `LiveRegionsPage` as default
- **salesperson-detail** `apps/crm-app/src/features/sales-records/pages/salesperson-detail.tsx` — re-exports `LiveSalespersonDetailPage` as default

### LiveDealDetailPage / LiveSalespersonDetailPage / LiveManagerDetailPage / LiveRegionsPage / LiveRegionDetailPage
- **Path:** `apps/crm-app/src/features/sales-records/pages/live-sales-records.tsx`
- **Kind:** react
- **Purpose:** Five live CRM detail/rollup page components (deal detail, salesperson rollup, manager rollup, regions list, region detail) all derived client-side from the shared CRM data hooks — no dedicated backend endpoints for these entities yet. Includes local helper components `InfoCard`, `RefList`, `NotFoundState`, and `DealInvoicesSection`.
- **Props:** each exported page component takes `none` (reads route params via `useParams`)
- **Variants/State:** loading/error/not-found states per page via `useCrmStatus`; `DealInvoicesSection` filters invoices client-side by `dealId`; `useRegionRecords` groups locations into synthetic "region" records via address parsing
- **Uses:** `CrmPageShell`, `CrmPageHeader`, `CrmPageStatusBanner`, `CrmPageStatusMeta`, `CrmStatStrip`, `CrmLoadErrorState`, `CrmPageLoadingState` (crm_components), `InvoiceStatusBadge`, `crmRoutes`, `useContactsData`/`useCrmFlowData`/`useCrmStatus`/`useLocationsData`, lucide-react icons

### LocationDetailPage
- **Path:** `apps/crm-app/src/features/sales-records/pages/location-detail.tsx`
- **Kind:** react (page-level, default export)
- **Purpose:** Live CRM location detail page showing address/status info, related properties/companies/contacts, and a "live relationship check" resolving ref counts against loaded data.
- **Props:** `none` (reads `locationId` via `useParams`)
- **Variants/State:** loading / error / not-found states; local `LocationStatusBadge` (active/inactive/pending tone variants) and `RefList` (companies/contacts/properties link targets)
- **Uses:** `CrmPageShell`, `CrmPageHeader`, `CrmPageStatusBanner`, `CrmPageStatusMeta`, `CrmStatStrip`, `CrmLoadErrorState`, `CrmPageLoadingState`, `crmRoutes`, `useCrmStatus`/`useLocationsData`, lucide-react icons

#### apps/crm-app/src/features/sandbox-crm

### Sandbox CRM route page bridges
- **Path:** `apps/crm-app/src/features/sandbox-crm/pages.tsx`
- **Kind:** react (barrel of wrapped page exports)
- **Purpose:** Re-exports ~28 sandbox-app-shell pages (account management, sales, research) wrapped via `wrapSandboxCrmRoutePage` so they can be mounted as CRM routes (Brand, Company, Location, Niche, Route management; Sales workspace/pipeline/matrices; Research overview/contact/region).
- **Props:** `none` (module has no local component definitions, only wrapped re-exports)
- **Variants/State:** —
- **Uses:** `wrapSandboxCrmRoutePage` (`@crm/app/pages/SandboxCrmRouteBridge`), ~28 page components from `@wa-aas/app-shell/sandbox/src/pages/*`

#### apps/crm-app/src/next-routing & src/next

### CrmNextRouterProvider / Link / NavLink / Outlet + router hooks
- **Path:** `apps/crm-app/src/next-routing/react-router.tsx`
- **Kind:** react (context/provider + hook/util module)
- **Purpose:** React-Router-compatible adapter layer built on Next.js App Router (`next/navigation`, `next/link`) so CRM feature code written against react-router APIs (`Link`, `NavLink`, `useNavigate`, `useLocation`, `useParams`, `useSearchParams`, `Outlet`) works unmodified inside Next; handles CRM `/crm` basePath stripping/adding.
- **Props:** `CrmNextRouterProvider({ children, outlet, params })`; `Link({ to?, href?, prefetch?, ...anchorProps })`; `NavLink` same plus `className`/`style` as functions of active state, `end?: boolean`
- **Variants/State:** `NavLink` active-state matching via `isActiveHref`; internal `CrmNextRouterContext` carries `{ outlet, params }`
- **Uses:** `next/link`, `next/navigation` (`usePathname`, `useRouter`, `useSearchParams`)

### ClientRoot
- **Path:** `apps/crm-app/src/next/ClientRoot.tsx`
- **Kind:** react (default export, top-level app shell/page-level)
- **Purpose:** Root client component for the CRM Next.js subapp — resolves the current route via a custom matcher, lazy-loads the matched route's component, bootstraps the subapp (analytics/lab runtime), syncs theme across tabs, wires global error/rejection reporting, and wraps everything in query/user/data providers plus the CRM `Layout` shell.
- **Props:** `none` (default-exported page-root component)
- **Variants/State:** `LoadedRouteState` union (`loading`/`ready`/`error`) via `useCrmRouteComponent`; `publicSigning` mode bypasses auth providers and `Layout`; deferred toaster mount after 300ms
- **Uses:** `WorkspaceShellLoadingLayout`, `CrmNextRouterProvider`, `CrmAppErrorBoundary`, `CrmPageLoadingState`, `CrmStartupErrorState`/`CrmStartupLoadingPanel`, `Layout`, `CrmCurrentUserProvider`, `CrmDataProvider`, `queryClient`, `bootstrapSubApp`, theme sync helpers from `@wa-aas/app-shell`
