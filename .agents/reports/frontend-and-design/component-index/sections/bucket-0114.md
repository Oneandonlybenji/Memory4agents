<!-- bucket 0114 -->

#### sites/wa-aas/src/app/(auth)

### Page (reset-password)
- **Path:** `sites/wa-aas/src/app/(auth)/reset-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry rendering `AuthRoutePage` in `reset-password` mode; exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`

### Page (sign-in)
- **Path:** `sites/wa-aas/src/app/(auth)/sign-in/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry rendering `AuthRoutePage` in `sign-in` mode.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`

### Page (verify-email)
- **Path:** `sites/wa-aas/src/app/(auth)/verify-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry rendering `AuthRoutePage` in `verify-email` mode.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`

#### sites/wa-aas/src/app/(commerce)

### Page (cart)
- **Path:** `sites/wa-aas/src/app/(commerce)/cart/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering `CartPage` inside a `Suspense` boundary with a loading fallback.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CartPage`, `RouteLoadingFallback`, `getPublicRouteMetadata`

### Page (checkout)
- **Path:** `sites/wa-aas/src/app/(commerce)/checkout/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering `CheckoutPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutPage`, `getPublicRouteMetadata`

### Page (checkout/success)
- **Path:** `sites/wa-aas/src/app/(commerce)/checkout/success/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry rendering `CheckoutSuccessPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutSuccessPage`, `getPublicRouteMetadata`

#### sites/wa-aas/src/app/(company)

### Page (about)
- **Path:** `sites/wa-aas/src/app/(company)/about/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CompanyPage` from `@wa-aas/public-ui` with `page="about"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (careers)
- **Path:** `sites/wa-aas/src/app/(company)/careers/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="careers"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (community)
- **Path:** `sites/wa-aas/src/app/(company)/community/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="community"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (contact)
- **Path:** `sites/wa-aas/src/app/(company)/contact/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="contact"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

### Page (help)
- **Path:** `sites/wa-aas/src/app/(company)/help/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `MarketingPage` from `@wa-aas/public-ui` with `page="help"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (press)
- **Path:** `sites/wa-aas/src/app/(company)/press/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="press"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` (`@wa-aas/public-ui`)

#### sites/wa-aas/src/app/(legal)

### Page (cookies)
- **Path:** `sites/wa-aas/src/app/(legal)/cookies/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CookiePage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CookiePage` (`@wa-aas/public-ui`)

### Page (privacy)
- **Path:** `sites/wa-aas/src/app/(legal)/privacy/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `PrivacyPage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PrivacyPage` (`@wa-aas/public-ui`)

### Page (security)
- **Path:** `sites/wa-aas/src/app/(legal)/security/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `SecurityPage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SecurityPage` (`@wa-aas/public-ui`)

### Page (terms)
- **Path:** `sites/wa-aas/src/app/(legal)/terms/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `TermsOfServicePage` from `@wa-aas/public-ui`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `TermsOfServicePage` (`@wa-aas/public-ui`)

#### sites/wa-aas/src/app/(marketing)

### Page (api)
- **Path:** `sites/wa-aas/src/app/(marketing)/api/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="api"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (changelog)
- **Path:** `sites/wa-aas/src/app/(marketing)/changelog/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="changelog"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (docs)
- **Path:** `sites/wa-aas/src/app/(marketing)/docs/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="docs"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### Page (features)
- **Path:** `sites/wa-aas/src/app/(marketing)/features/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="features"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### HvacMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/hvac/HvacMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper (`"use client"`) that renders the shared `HvacPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HvacPage` (`@wa-aas/public-ui`)

### Page (hvac)
- **Path:** `sites/wa-aas/src/app/(marketing)/hvac/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `HvacMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HvacMarketingPageClient`, `getPublicRouteMetadata`

### Page (integrations-marketplace)
- **Path:** `sites/wa-aas/src/app/(marketing)/integrations-marketplace/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="integrations"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

### LeadCaravanMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/lead-caravan/LeadCaravanMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper that renders the shared `LeadCaravanPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LeadCaravanPage` (`@wa-aas/public-ui`)

### Page (lead-caravan)
- **Path:** `sites/wa-aas/src/app/(marketing)/lead-caravan/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `LeadCaravanMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LeadCaravanMarketingPageClient`, `getPublicRouteMetadata`

### Page (marketing root/home)
- **Path:** `sites/wa-aas/src/app/(marketing)/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `HomePageV2` for the `/` route.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HomePageV2` (`@wa-aas/public-ui`)

### Page (pricing)
- **Path:** `sites/wa-aas/src/app/(marketing)/pricing/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `PricingPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PricingPage` (`@wa-aas/public-ui`)

### RoofingMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/roofing/RoofingMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper that renders the shared `RoofingPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `RoofingPage` (`@wa-aas/public-ui`)

### Page (roofing)
- **Path:** `sites/wa-aas/src/app/(marketing)/roofing/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `RoofingMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `RoofingMarketingPageClient`, `getPublicRouteMetadata`

### SolarMarketingPageClient
- **Path:** `sites/wa-aas/src/app/(marketing)/solar/SolarMarketingPageClient.tsx`
- **Kind:** react
- **Purpose:** Client-component wrapper that renders the shared `SolarPage` niche marketing page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SolarPage` (`@wa-aas/public-ui`)

### Page (solar)
- **Path:** `sites/wa-aas/src/app/(marketing)/solar/page.tsx`
- **Kind:** page-level
- **Purpose:** Route entry that renders `SolarMarketingPageClient` and exports route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SolarMarketingPageClient`, `getPublicRouteMetadata`

### Page (status)
- **Path:** `sites/wa-aas/src/app/(marketing)/status/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="status"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` (`@wa-aas/public-ui`)

#### sites/wa-aas/src/app/(publishing)

### CustomHostnamePage
- **Path:** `sites/wa-aas/src/app/(publishing)/custom-hostname/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that resolves the requesting hostname from headers, fetches a published front-end site preview for that custom domain from the backend, and renders either `PublicSitePreviewPage` or a `PreviewFallbackPage` (pending/unavailable). Also exports `generateMetadata` that builds preview or fallback metadata. Forces `dynamic = "force-dynamic"`.
- **Props:** `none`
- **Variants/State:** derives `hostname` from `x-forwarded-host`/`host` headers; fallback states `pending` vs `unavailable`
- **Uses:** `PublicSitePreviewPage` (`@wa-aas/public-ui`), `PreviewFallbackPage`, `getBackendApiUrl`, `buildPreviewUnavailableMetadata`, `buildPublishedPreviewMetadata`

### SitePreviewPage
- **Path:** `sites/wa-aas/src/app/(publishing)/site-preview/[shareToken]/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that loads a published front-end site preview by `shareToken` from the backend and renders `PublicSitePreviewPage`, or a `PreviewFallbackPage` on missing/failed fetch. Dynamic route, `force-dynamic`.
- **Props:** `params: Promise<{ shareToken: string }>`
- **Variants/State:** fallback `status` of `unavailable` vs `pending`
- **Uses:** `PublicSitePreviewPage` (`@wa-aas/public-ui`), `PreviewFallbackPage`, `getBackendApiUrl`, `buildPreviewUnavailableMetadata`, `buildPublishedPreviewMetadata`

#### sites/wa-aas/src/app/(showcase)

### ShopifyWinter2026LandingPage
- **Path:** `sites/wa-aas/src/app/(showcase)/shopify/editions/winter2026/page.tsx`
- **Kind:** page-level
- **Purpose:** Reads a captured HTML snapshot of the Shopify Editions Winter '26 page from disk (with a fallback HTML string) and renders it inside a full-viewport `<iframe srcDoc>`.
- **Props:** `none`
- **Variants/State:** falls back to `FALLBACK_HTML` if the snapshot file can't be read
- **Uses:** `getPublicRouteMetadata`, `node:fs`/`node:path`

#### sites/wa-aas/src/app (top-level)

### PublicInfoPage
- **Path:** `sites/wa-aas/src/app/PublicInfoPage.tsx`
- **Kind:** react
- **Purpose:** Generic reusable "info" page shell (eyebrow/title/description/icon + a 3-card grid + primary CTA link) built on `FrontendLayout`.
- **Props:** `{ eyebrow: string; title: string; description: string; icon: LucideIcon; cards: readonly { title: string; description: string }[]; primaryHref?: string; primaryLabel?: string }`
- **Variants/State:** none (stateless); `primaryHref`/`primaryLabel` default to "/create-account"/"Create account"
- **Uses:** `FrontendLayout` (`@wa-aas/public-ui`), lucide-react (`ArrowRight`, `CheckCircle2`), `next/link`

#### sites/wa-aas/src/app/_components

### AuthPage / AuthCard
- **Path:** `sites/wa-aas/src/app/_components/AuthPages.tsx`
- **Kind:** react
- **Purpose:** Large client-side auth flow component (904 lines) handling sign-in, create-account, password-reset, verify-email, and two-factor steps in one form: field validation, error messaging, redirect resolution, and rendering via the shared `AuthCard`/`PublicFlowCard`/`PublicFlowPage` shell.
- **Props:** `AuthPage({ mode: AuthMode })`; `AuthCard({ children: ReactNode; description: string; icon: LucideIcon; mode: AuthMode; title: string })`
- **Variants/State:** `AuthMode` union (sign-in / create-account / reset-password / verify-email / two-factor, etc.); local state for form fields (`email`, `firstName`, `lastName`, `password`, `token`), field errors, loading, password visibility; helper fns `buildAuthFieldErrors`, `hasFieldErrors`, `tokenLabel`, `tokenHelpText`, `navigateToAuthTarget`, `nextStepHint`, `readMessage`
- **Uses:** `PublicFlowCard`, `PublicFlowPage` (`@wa-aas/public-ui`), lucide-react icons (`ArrowRight`, `CheckCircle2`, `Eye`, `EyeOff`, `KeyRound`, `LoaderCircle`, `Mail`, `ShieldCheck`, `UserPlus`, `WifiOff`), `next/navigation` (`useRouter`, `useSearchParams`), `../authFlow` helpers, CSS modules `AuthPages.module.css` / `AuthPages.tokens.module.css`

### CartPage / CheckoutPage / CheckoutSuccessPage
- **Path:** `sites/wa-aas/src/app/_components/CheckoutPages.tsx`
- **Kind:** react
- **Purpose:** Client-side commerce flow (216 lines): cart summary reading a selected plan/billing-cycle from query params, checkout page linking through to account creation, and a post-checkout success page. Includes static `planCopy` pricing data and `checkoutTrustItems` copy list.
- **Props:** `CartPage()`, `CheckoutPage()`, `CheckoutSuccessPage()` — all take `none`; internal helpers `selectedPlanFromParams`, `billingCycleFromParams`, `planIdFromParams`, `priceForBillingCycle`, `createAccountHref` derive values from `URLSearchParams`
- **Variants/State:** plan id (`starter` | `professional` | `enterprise`), billing cycle (monthly/yearly) read from search params
- **Uses:** `PublicFlowCard`, `PublicFlowPage` (`@wa-aas/public-ui`), lucide-react (`ArrowRight`, `CheckCircle2`, `CreditCard`, `ShoppingCart`), `next/navigation` (`useSearchParams`), `next/link`

### FrontEndPlatformEventsBootstrap
- **Path:** `sites/wa-aas/src/app/_components/FrontEndPlatformEventsBootstrap.tsx`
- **Kind:** react
- **Purpose:** Headless client component that dynamically imports and bootstraps the `@wa-aas/app-shell` platform-event strategy for the "front-end" surface on mount; renders nothing.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `@wa-aas/app-shell/platform-events/runtime` (dynamic import), `useEffect`

### RouteLoadingFallback
- **Path:** `sites/wa-aas/src/app/_components/PageLoadingFallback.tsx`
- **Kind:** react
- **Purpose:** Simple full-screen centered loading indicator (spinner + message) shown while a route/Suspense boundary hydrates.
- **Props:** `{ message?: string }` (default `"Loading page"`)
- **Variants/State:** —
- **Uses:** `LoaderCircle` (lucide-react)
