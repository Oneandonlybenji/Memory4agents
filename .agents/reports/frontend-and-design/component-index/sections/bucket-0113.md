<!-- bucket 0113 -->

#### sites/wa-aas/front_end_pages

### WebinarPage
- **Path:** `sites/wa-aas/front_end_pages/WebinarPage.tsx`
- **Kind:** react
- **Purpose:** Full webinar landing/registration page — hero, registration form, "what you'll learn" list, bonus card, presenter bio, and an upcoming-sessions grid.
- **Props:** `none`
- **Variants/State:** local `upcomingSessions` array driving select options and session cards; no interactive state (form is static/uncontrolled).
- **Uses:** `@wa-aas/ui-kit/primitives` Button, Input, Card, Badge; `lucide-react` icons (Calendar, Clock, Users, Video, CheckCircle).

#### sites/wa-aas/legacy-flat-app-routes (Next.js route pages, mostly thin wrappers)

### AboutRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/about/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CompanyPage` with `page="about"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### ApiRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/api/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `MarketingPage` with `page="api"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### AuthCallbackRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/auth/callback/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `callback`) in a Suspense boundary with a loading fallback for auth finalization.
- **Props:** `none`
- **Variants/State:** Suspense fallback while auth resolves.
- **Uses:** local `AuthPage` (`_components/AuthPages`), `RouteLoadingFallback` (`_components/PageLoadingFallback`).

### CareersRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/careers/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="careers"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### CartRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/cart/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps local `CartPage` in Suspense with a "Loading cart page..." fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `CartPage` (`_components/CheckoutPages`), `RouteLoadingFallback`.

### ChangelogRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/changelog/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="changelog"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### CheckoutRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/checkout/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the local `CheckoutPage` component directly (no Suspense).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutPage` (`_components/CheckoutPages`).

### CheckoutSuccessRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/checkout/success/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the local `CheckoutSuccessPage` component.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CheckoutSuccessPage` (`_components/CheckoutPages`).

### CommunityRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/community/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="community"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### ConfirmEmailRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/confirm-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `confirm-email`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### ContactRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/contact/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="contact"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### CookiesRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/cookies/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `CookiePage` (cookie policy content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CookiePage` from `@wa-aas/public-ui`.

### CreateAccountRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/create-account/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `create-account`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### CustomHostnamePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/custom-hostname/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that resolves the request's forwarded hostname, fetches a published front-end preview for that custom domain from the backend, and renders either the live `PublicSitePreviewPage` or a pending/unavailable `PreviewFallbackPage`.
- **Props:** `none`
- **Variants/State:** dynamic (`force-dynamic`); fallback states `pending` vs `unavailable` depending on fetch outcome.
- **Uses:** `PublicSitePreviewPage`, `PreviewFallbackPage`, `getBackendApiUrl`, `FrontEndPublishedPreview` type from `@wa-aas/content-site-templates`.

### DocsRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/docs/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="docs"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### FeaturesRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/features/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="features"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### ForgotPasswordRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/forgot-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `forgot-password`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### HelpRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/help/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="help"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### IntegrationsMarketplaceRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/integrations-marketplace/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="integrations"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### LoginRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/login/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component with no rendered UI — sanitizes an optional `returnTo` search param and issues a redirect to `/sign-in` (preserving a safe `returnTo` query).
- **Props:** `{ searchParams: Promise<{ returnTo?: string | string[] }> }`
- **Variants/State:** —
- **Uses:** `redirect` from `next/navigation`; local `sanitizeReturnTo` helper guarding against open-redirect payloads.

### HomeRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `HomePageV2` marketing home page.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `HomePageV2` from `@wa-aas/public-ui`.

### PressRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/press/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `CompanyPage` with `page="press"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `CompanyPage` from `@wa-aas/public-ui`.

### PricingRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/pricing/page.tsx`
- **Kind:** page-level
- **Purpose:** Client-rendered wrapper (`"use client"`) around the shared `PricingPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PricingPage` from `@wa-aas/public-ui`.

### PrivacyRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/privacy/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `PrivacyPage` (privacy policy content).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PrivacyPage` from `@wa-aas/public-ui`.

### ResetPasswordRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/reset-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `reset-password`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### SecurityRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/security/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `SecurityPage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `SecurityPage` from `@wa-aas/public-ui`.

### ShopifyWinter2026LandingPage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/shopify/editions/winter2026/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders a full-viewport iframe showing a saved HTML snapshot of Shopify's "Editions Winter '26" page (reads a local report-asset HTML file, injecting a `<base>` tag so relative asset URLs resolve to shopify.com); falls back to a static notice HTML if the snapshot file is missing.
- **Props:** `none`
- **Variants/State:** exports `metadata` (title/description/canonical); local `getShopifySnapshotHtml` handles the file-read/fallback branch.
- **Uses:** Node `fs`/`path`; `next` `Metadata` type; plain `<iframe srcDoc>`.

### SignInRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/sign-in/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `sign-in`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

### SitePreviewPage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/site-preview/[shareToken]/page.tsx`
- **Kind:** page-level
- **Purpose:** Server component that fetches a published site preview by share token from the backend and renders `PublicSitePreviewPage`, or a pending/unavailable `PreviewFallbackPage` when the fetch fails or returns 404.
- **Props:** `{ params: Promise<{ shareToken: string }> }`
- **Variants/State:** dynamic (`force-dynamic`); fallback `status` of `pending` vs `unavailable`.
- **Uses:** `PublicSitePreviewPage`, `PreviewFallbackPage`, `getBackendApiUrl`, `FrontEndPublishedPreview` type.

### StatusRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/status/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `MarketingPage` with `page="status"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `MarketingPage` from `@wa-aas/public-ui`.

### TermsRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/terms/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders the shared `TermsOfServicePage`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `TermsOfServicePage` from `@wa-aas/public-ui`.

### VerifyEmailRoutePage
- **Path:** `sites/wa-aas/legacy-flat-app-routes/verify-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Wraps `AuthPage` (mode `verify-email`) in Suspense with a loading fallback.
- **Props:** `none`
- **Variants/State:** Suspense fallback.
- **Uses:** `AuthPage`, `RouteLoadingFallback`.

#### sites/wa-aas/src/app/(auth) (current App Router auth routes)

### AuthRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/AuthRoutePage.tsx`
- **Kind:** react
- **Purpose:** Shared wrapper that renders `AuthPage` for a given mode inside a Suspense boundary (no fallback UI); used by all auth route pages below.
- **Props:** `{ mode: AuthMode }`
- **Variants/State:** —
- **Uses:** local `AuthPage` (`../_components/AuthPages`), `AuthMode` type from `../authFlow`.

### AuthCallbackAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/auth/callback/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="callback"` and exports route metadata via `generateAuthRouteMetadata`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### ConfirmEmailAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/confirm-email/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="confirm-email"` and route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### CreateAccountAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/create-account/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="create-account"` and route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### ForgotPasswordAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/forgot-password/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="forgot-password"` and route metadata.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.

### AuthLayout
- **Path:** `sites/wa-aas/src/app/(auth)/layout.tsx`
- **Kind:** layout
- **Purpose:** Pass-through Next.js layout for the `(auth)` route group; forces dynamic rendering and simply returns `children`.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** exports `dynamic = "force-dynamic"`.
- **Uses:** —

### LoginAppRoutePage
- **Path:** `sites/wa-aas/src/app/(auth)/login/page.tsx`
- **Kind:** page-level
- **Purpose:** Renders `AuthRoutePage` with `mode="sign-in"` and route metadata for `/login`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `AuthRoutePage`, `generateAuthRouteMetadata`.
