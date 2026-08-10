<!-- bucket 0053 -->

#### apps/product-app/src/app/standalone-imports/offer-creation

### App (offer-creation)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-creation/App.tsx`
- **Kind:** react
- **Purpose:** Root standalone app shell for the offer-creation tool; wires theme/DnD/router providers and defines routes for dashboard, funnel builder, revenue simulator, analytics, AI optimization, and settings screens.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** next-themes ThemeProvider, react-dnd DndProvider, react-router BrowserRouter/Routes, `@wa-aas/ui-kit/primitives` Toaster, local DashboardLayout + screen components (Dashboard, FunnelBuilder, RevenueSimulator, AnalyticsHub, AIOptimization, Settings)

### NextApp (offer-creation)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-creation/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-boundary wrapper that mounts the offer-creation `App` inside a Next.js page ("use client").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `App`

#### apps/product-app/src/app/standalone-imports/offer-management

### App (offer-management)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-management/App.tsx`
- **Kind:** react
- **Purpose:** Standalone "Media Planning" dashboard app: sidebar-navigated tool for content calendar, niches, campaigns, brands, products, services, locations, analytics, and team management, with in-memory seeded mock state and a notification panel.
- **Props:** `none`
- **Variants/State:** Local state for currentUser, users, niches, brands, products, services, contentPosts, locations, campaigns, comments, notifications, activeTab, showNotifications; also exports domain types (Niche, User, Comment, Notification, Brand, Product, ContentPost, Campaign).
- **Uses:** lucide-react icons, local managers (BrandsManager, ProductsManager, ServicesManager, ContentCalendar, LocationsManager, AnalyticsDashboard, CampaignManager, TeamManager, NotificationsPanel, NicheManager)

### NextApp (offer-management)
- **Path:** `apps/product-app/src/app/standalone-imports/offer-management/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-boundary wrapper that mounts the offer-management `App` inside a Next.js page ("use client").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `App`

#### apps/product-app/src/app/standalone-imports/tracking-app

### App (tracking-app)
- **Path:** `apps/product-app/src/app/standalone-imports/tracking-app/App.tsx`
- **Kind:** react
- **Purpose:** Root standalone app shell for the tracking-app tool; renders whatever routes are defined in the local `router` config via react-router's data router.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** react-router RouterProvider, local `router` from `./routes`

### NextApp (tracking-app)
- **Path:** `apps/product-app/src/app/standalone-imports/tracking-app/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-boundary wrapper that mounts the tracking-app `App` inside a Next.js page ("use client").
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `App`

#### apps/product-app/src/next

### ClientRoot
- **Path:** `apps/product-app/src/next/ClientRoot.tsx`
- **Kind:** react
- **Purpose:** Top-level client entry for the product-app Next.js host; bootstraps the sub-app (tracking/lifecycle metadata) once on mount and wraps the main `App` in a React Query provider.
- **Props:** `none`
- **Variants/State:** `bootstrappedRef` guards a single bootstrapSubApp call in a useEffect.
- **Uses:** `@tanstack/react-query` QueryClientProvider, `@wa-aas/app-shell/bootstrap/subApp` bootstrapSubApp, `@wa-aas/app-shell/tracking/next` buildNextPublicTrackingConfig, local `App` and `queryClient`
