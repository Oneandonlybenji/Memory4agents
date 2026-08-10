<!-- bucket 0115 -->

#### sites/wa-aas/src/app/_components

### PreviewFallbackPage
- **Path:** `sites/wa-aas/src/app/_components/PreviewFallbackPage.tsx`
- **Kind:** react
- **Purpose:** Renders a branded fallback screen for pending/unavailable custom-hostname or site-preview routes, with a retry action and help/back links.
- **Props:** `{ kind: "custom-hostname" | "site-preview"; label?: string | null; status: "pending" | "unavailable"; retryHref: string }`
- **Variants/State:** Copy varies by `kind` × `status` via a lookup table; retry link renders as `<a>` for external hrefs or Next `<Link>` for internal ones.
- **Uses:** `PublicFlowCard`, `PublicFlowPage` from `@wa-aas/public-ui`; `lucide-react` icons; `next/link`.

### PreviewFallbackPage.test
- **Path:** `sites/wa-aas/src/app/_components/PreviewFallbackPage.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test suite asserting the fallback page renders branded copy/actions and uses a client-side Link for internal retry hrefs.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PreviewFallbackPage`; mocks `next/link` and `next/navigation`.

### PublicInfoPage
- **Path:** `sites/wa-aas/src/app/_components/PublicInfoPage.tsx`
- **Kind:** react
- **Purpose:** Generic marketing/info page template with hero icon, eyebrow/title/description, primary CTA, and a 3-column card grid.
- **Props:** `{ eyebrow: string; title: string; description: string; icon: LucideIcon; cards: readonly { title: string; description: string }[]; primaryHref?: string; primaryLabel?: string }`
- **Variants/State:** —
- **Uses:** `FrontendLayout` from `@wa-aas/public-ui`; `lucide-react` icons; `next/link`.

#### sites/wa-aas/src/app (root)

### FrontEndError (default export)
- **Path:** `sites/wa-aas/src/app/error.tsx`
- **Kind:** react
- **Purpose:** Next.js App Router error boundary; reports a `front_end.route.load_failed` platform event on mount and shows a minimal "This page could not load" screen with a retry button.
- **Props:** `{ error: Error & { digest?: string }; reset: () => void }`
- **Variants/State:** Uses `useEffect` to fire the error report once per `error` change.
- **Uses:** dynamic import of `@wa-aas/app-shell/platform-events/helpers`.

### RootLayout (default export)
- **Path:** `sites/wa-aas/src/app/layout.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout; injects an inline theme-bootstrap script (avoids flash of unstyled theme, forces dark theme for leadcaravan.com hosts), JSON-LD structured data, and mounts the platform-events bootstrap plus page children.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** `generateMetadata` builds metadata from request headers; `dynamic = "force-dynamic"`.
- **Uses:** `FrontEndPlatformEventsBootstrap`; `buildPublicStructuredData`/`getPublicRouteMetadata`/`getPublicSiteOrigin*` from local `./publicContent`.

### publishing-pages.test
- **Path:** `sites/wa-aas/src/app/publishing-pages.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Test suite for the custom-hostname/site-preview publishing page flows, mocking `next/headers`, `next/link`, `next/navigation`, and `@wa-aas/public-ui` (`PublicFlowPage`/`PublicFlowCard`).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontEndPublishedPreview` type from `@wa-aas/content-site-templates`.

#### sites/wa-aas/src/app/fe_components (barrel re-exports)

- **AuthPages** `sites/wa-aas/src/app/fe_components/AuthPages.tsx` — one-line re-export of `../_components/AuthPages` _(mirror/variant copy)_
- **CheckoutPages** `sites/wa-aas/src/app/fe_components/CheckoutPages.tsx` — one-line re-export of `../_components/CheckoutPages` _(mirror/variant copy)_
- **FrontEndPlatformEventsBootstrap** `sites/wa-aas/src/app/fe_components/FrontEndPlatformEventsBootstrap.tsx` — one-line re-export of `../_components/FrontEndPlatformEventsBootstrap` _(mirror/variant copy)_
- **PageLoadingFallback** `sites/wa-aas/src/app/fe_components/PageLoadingFallback.tsx` — one-line re-export of `../_components/PageLoadingFallback` _(mirror/variant copy)_
- **PreviewFallbackPage** `sites/wa-aas/src/app/fe_components/PreviewFallbackPage.tsx` — one-line re-export of `../_components/PreviewFallbackPage` _(mirror/variant copy)_

#### sites/wa-aas/src/layouts + src/pages (Astro proof-of-concept surface)

### PublicLayout
- **Path:** `sites/wa-aas/src/layouts/PublicLayout.astro`
- **Kind:** astro
- **Purpose:** Base HTML shell for the Astro proof-of-concept pages; injects theme-bootstrap script, optional build-time analytics/ad-pixel tags (GA4, Clarity, Meta, TikTok, Reddit, LinkedIn, Bing UET) gated by validated env vars, a theme toggle island, and a cookie-consent banner.
- **Props:** `{ description?: string; title?: string }`
- **Variants/State:** Tracking tags are conditionally emitted only if their env var matches a strict regex; ad pixels load unconditionally in `<head>` (not consent-gated, noted as a compliance follow-up).
- **Uses:** `LanderCookieConsentBanner`, `ThemeModeToggle` from `@wa-aas/public-ui/*`.

### custom-hostname (page)
- **Path:** `sites/wa-aas/src/pages/custom-hostname.astro`
- **Kind:** page-level
- **Purpose:** Server-rendered (non-prerendered) route that resolves the request hostname, loads a published preview for it, and renders either `PublicSitePreviewPage` or a "setup pending" fallback.
- **Props:** none (page)
- **Variants/State:** `prerender = false`; branches on whether a preview was found.
- **Uses:** `PublicSitePreviewPage` (`@wa-aas/public-ui/preview`), `PublicLayout`, `loadPublishedPreviewForHost`/`normalizedHostFromHeaders` from `../lib/backend`.

### docs (page)
- **Path:** `sites/wa-aas/src/pages/docs.astro`
- **Kind:** page-level
- **Purpose:** Static docs marketing page.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `MarketingPage` (`@wa-aas/public-ui/marketing`), `PublicLayout`.

### features (page)
- **Path:** `sites/wa-aas/src/pages/features.astro`
- **Kind:** page-level
- **Purpose:** Static product-features marketing page.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `MarketingPage`, `PublicLayout`.

### index (page)
- **Path:** `sites/wa-aas/src/pages/index.astro`
- **Kind:** page-level
- **Purpose:** Site homepage.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `HomePageV2` (`@wa-aas/public-ui/home`), `PublicLayout`.

### integrations-marketplace (page)
- **Path:** `sites/wa-aas/src/pages/integrations-marketplace.astro`
- **Kind:** page-level
- **Purpose:** Static integrations-marketplace marketing page.
- **Props:** none
- **Variants/State:** `prerender = true`.
- **Uses:** `MarketingPage`, `PublicLayout`.

### pricing (page)
- **Path:** `sites/wa-aas/src/pages/pricing.astro`
- **Kind:** page-level
- **Purpose:** Fully static pricing page with a hardcoded three-tier plan array (Starter/Professional/Enterprise), rendered as plain Astro markup (no React island) for first-load performance; each plan links to `/checkout` with data-event attributes.
- **Props:** none
- **Variants/State:** `prerender = true`; "Professional" plan flagged `featured`.
- **Uses:** `FrontendLayout` (`@wa-aas/public-ui/frontend`), `PublicLayout`.

### site-preview/[shareToken] (page)
- **Path:** `sites/wa-aas/src/pages/site-preview/[shareToken].astro`
- **Kind:** page-level
- **Purpose:** Server-rendered route that loads a published preview by share token and renders `PublicSitePreviewPage`, or a 404 "Preview not found" fallback if none exists.
- **Props:** none (page)
- **Variants/State:** `prerender = false`; sets `Astro.response.status = 404` when no preview is found.
- **Uses:** `PublicSitePreviewPage`, `PublicLayout`, `loadPublishedPreview` from `../../lib/backend`.
