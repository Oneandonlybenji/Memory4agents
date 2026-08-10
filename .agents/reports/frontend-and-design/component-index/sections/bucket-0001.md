<!-- bucket 0001 -->

#### apps/app-shell-app/platform/public-ui/browser-smoke

### CreativeLeadFormEnhancer (browser entry)
- **Path:** `apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLeadFormEnhancer.browser-entry.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Browser-test bundling entry point that mounts `CreativeLeadFormEnhancer` into a DOM root and flags a global once mounted, for headless smoke testing.
- **Props:** `none` (script, not a component)
- **Variants/State:** —
- **Uses:** `CreativeLeadFormEnhancer`

### CreativeLeadFormEnhancer browser smoke test
- **Path:** `apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLeadFormEnhancer.browser.test.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Bun test that bundles the browser entry with esbuild-style `Bun.build` and drives it with Playwright/chromium to verify lead-form pixel submission behavior in a real browser.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** Playwright `chromium`, the bundled `CreativeLeadFormEnhancer` entry

#### apps/app-shell-app/platform/public-ui (root)

### component-coverage.stories (CoverageMatrix)
- **Path:** `apps/app-shell-app/platform/public-ui/component-coverage.stories.tsx`
- **Kind:** react
- **Purpose:** Storybook coverage-matrix page listing `@wa-aas/public-ui` marketing/legal/public-flow component groups for visual/a11y coverage tracking.
- **Props:** `none`
- **Variants/State:** Static grouped list (Marketing Pages, Legal Pages, Public Flow) rendered as inline-styled cards.
- **Uses:** —

#### apps/app-shell-app/platform/public-ui/src — content/renderer components

### NextContentSiteRenderer (ContentSiteRenderer)
- **Path:** `apps/app-shell-app/platform/public-ui/src/ContentSiteRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders a published content-site template by id, filling in resolved variables/assets/CSS module styles; includes helper `ImageSlot`/`LogoSlot` sub-renderers and a `ctaHref` helper.
- **Props:** `{ templateId: string; variables: FrontEndResolvedVariables; assets: FrontEndResolvedAssetSlots; mode?: "desktop" | "mobile" }`
- **Variants/State:** desktop/mobile mode; image-vs-placeholder fallback slots.
- **Uses:** `@wa-aas/content-site-templates` helpers, `ContentSiteRenderer.module.css`

### CookiePage
- **Path:** `apps/app-shell-app/platform/public-ui/src/CookiePage.tsx`
- **Kind:** react
- **Purpose:** Full legal "Cookie Policy" marketing page built from a static `Section[]` data list, rendered inside `LegalPageLayout`; includes local `CheckItem`/`ChevronItem` list-row helpers.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### CreativeLanderAnalytics
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLanderAnalytics.tsx`
- **Kind:** react
- **Purpose:** Consent-gated wrapper that mounts the lander tracking pixel and cookie-consent banner for a published creative landing page, re-mounting on consent change.
- **Props:** `{ landerId: string; landerSlug: string }`
- **Variants/State:** `analyticsEnabled` boolean state driven by consent event.
- **Uses:** `LanderCookieConsentBanner`, `LanderTrackingPixel`, `landerConsent` helpers

### CreativeLandingPageRenderer test
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.test.tsx`
- **Kind:** react
- **Purpose:** Bun/SSR test asserting `CreativeLandingPageRenderer` renders builder payload values, assets, responsive styles, and production sections correctly.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `CreativeLandingPageRenderer`, `PublicSitePreviewPage`

### CreativeLandingPageRenderer
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders a Creative-builder landing-page JSON payload (pages/elements/design tokens/responsive styles/animations) into live markup for published creative landers.
- **Props:** `{ payload: <builder payload type: currentPageId, customValues, assets, designTokens, pages, ...> }`
- **Variants/State:** Element-type driven rendering (navbar, sections, etc.), responsive style breakpoints (mobile/tablet/desktop/wide), per-element animation config.
- **Uses:** lucide icons, `CreativeLandingPageRenderer.module.css`

### CreativeLeadFormEnhancer
- **Path:** `apps/app-shell-app/platform/public-ui/src/CreativeLeadFormEnhancer.tsx`
- **Kind:** react
- **Purpose:** Client-only enhancer that instruments a creative lander's lead form to emit pixel tracking events (visitor/session ids, UTM, submission metadata) to the tracking endpoint.
- **Props:** `{ landerId: string; landerSlug: string }`
- **Variants/State:** —
- **Uses:** `useEffect`; talks to `/backend/tracking/pixel/events` indirectly via shared payload shape

### HeroBackdrop
- **Path:** `apps/app-shell-app/platform/public-ui/src/HeroBackdrop.tsx`
- **Kind:** react
- **Purpose:** Absolute-positioned decorative hero background image + gradient overlay, driven by CSS custom properties for theming.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** local `lander-backdrop.jpeg` asset

### HomePageHeroParallax
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageHeroParallax.tsx`
- **Kind:** react
- **Purpose:** Scroll-driven parallax hero stage for the marketing home page, computing scroll progress (respecting reduced-motion) and forwarding it to a Three.js scene.
- **Props:** `none`
- **Variants/State:** `progress` (0-1 scroll-derived state), reduced-motion short-circuit.
- **Uses:** `HomePageThreeScene`, `HomePageV2Landing.module.css`

### HomePageThreeScene
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageThreeScene.tsx`
- **Kind:** react
- **Purpose:** react-three-fiber `Canvas` scene rendering animated app nodes/particles representing Chat/CRM/Projects/Finance/Creative for the home hero; includes local `useReducedMotion` hook.
- **Props:** (component further down file — likely takes scroll `progress`; not shown in excerpt) `{ progress?: number }` (inferred)
- **Variants/State:** Reduced-motion detection via `matchMedia`.
- **Uses:** `@react-three/fiber`, `three`

### HomePageV2
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageV2.tsx`
- **Kind:** react
- **Purpose:** Main marketing home page (v2): hero, per-app graphic tiles, proof stats, activity feed, header/nav, CTAs.
- **Props:** `none`
- **Variants/State:** Per-shell-app graphic mapping (chat/crm/success/projects/finance/creative/product/legal/sandbox/tech/game); activity tone variants (success/info/etc.).
- **Uses:** `FrontendHeader`, `HomePageHeroParallax`, `HomePageV2ClientEnhancements`, `PublicLink`, `PublicVisualIcon`, `publicProofStats`

### HomePageV2ClientEnhancements
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageV2ClientEnhancements.tsx`
- **Kind:** react
- **Purpose:** Consent-gated client wrapper mounting the home page's tracking pixel and cookie-consent banner (same pattern as `CreativeLanderAnalytics`, scoped to `wa-aas-home`).
- **Props:** `none`
- **Variants/State:** `analyticsEnabled` boolean.
- **Uses:** `LanderCookieConsentBanner`, `LanderTrackingPixel`

### HomePageV2Navbar
- **Path:** `apps/app-shell-app/platform/public-ui/src/HomePageV2Navbar.tsx`
- **Kind:** react
- **Purpose:** Sticky marketing navbar with theme toggle (light/dark), dropdown nav groups, and mobile menu.
- **Props:** `none`
- **Variants/State:** `theme` (light/dark), `mobileMenuOpen` boolean.
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme`, `publicNavigation`, `PublicLink`, lucide icons

### HvacPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/HvacPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting HVAC lander page content/CTAs/links render correctly.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `HvacPage`

### HvacPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/HvacPage.tsx`
- **Kind:** react
- **Purpose:** Lead Caravan HVAC vertical landing page: hero, services nav, feature cards, visual tiles, lead CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### LanderCookieConsentBanner
- **Path:** `apps/app-shell-app/platform/public-ui/src/LanderCookieConsentBanner.tsx`
- **Kind:** react
- **Purpose:** Bottom-fixed cookie-consent banner for landers; on accept/decline saves consent and dispatches a consent-accepted custom event.
- **Props:** `none`
- **Variants/State:** `visible` boolean; consent `action` (accepted_all/etc.).
- **Uses:** `PublicLink`, `landerConsent` helpers, lucide `Cookie`/`X`

### LanderTrackingPixel
- **Path:** `apps/app-shell-app/platform/public-ui/src/LanderTrackingPixel.tsx`
- **Kind:** react
- **Purpose:** Client-only component that fires a pixel tracking event (visitor/session/UTM/page metadata) to `/backend/tracking/pixel/events` on mount for a given lander.
- **Props:** `{ landerId: string; landerSlug: string }`
- **Variants/State:** —
- **Uses:** `landerConsent` helpers

### LeadCaravanHeroParallax
- **Path:** `apps/app-shell-app/platform/public-ui/src/LeadCaravanHeroParallax.tsx`
- **Kind:** react
- **Purpose:** Scroll-driven parallax hero stage specific to Lead Caravan pages (mirrors `HomePageHeroParallax` but without the Three.js scene).
- **Props:** `none`
- **Variants/State:** `progress` scroll-derived state, reduced-motion short-circuit.
- **Uses:** `LeadCaravanPage.module.css`

### LeadCaravanPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/LeadCaravanPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting Lead Caravan marketing page content, CTAs, inquiry form fields, and nav links render.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `LeadCaravanPage`

### LeadCaravanPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/LeadCaravanPage.tsx`
- **Kind:** react
- **Purpose:** Main Lead Caravan marketing/product page: hero, process steps, feature cards, and an inquiry lead-capture form with local form state.
- **Props:** `none`
- **Variants/State:** Form state via `useState`/`FormEvent` for inquiry submission fields (serviceNeed, currentLeadVolume, timeline, crmStack).
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### LegalPageLayout
- **Path:** `apps/app-shell-app/platform/public-ui/src/LegalPageLayout.tsx`
- **Kind:** react
- **Purpose:** Shared chrome for legal pages (Privacy/Terms/Cookie/Security): back link, TOC rendering (desktop + mobile), theme toggle; includes `renderTocMarker`/`metaItemKey` helpers.
- **Props:** `{ backHref?: string; backLabel?: string; children: React.ReactNode; ... }` (additional TOC/meta props per `LegalPageLayoutProps`)
- **Variants/State:** TOC marker styles (number/check/chevron).
- **Uses:** `LegalPageMobileToc`, `PublicLink`, `ThemeModeToggle`

### LegalPageMobileToc
- **Path:** `apps/app-shell-app/platform/public-ui/src/LegalPageMobileToc.tsx`
- **Kind:** react
- **Purpose:** Collapsible mobile table-of-contents drawer for legal pages.
- **Props:** `{ items: LegalTocItem[]; marker?: LegalTocMarker; title?: string }`
- **Variants/State:** `tocOpen` boolean; marker style (number/check/chevron).
- **Uses:** `ThemeModeToggle`, lucide `Menu`/`X`

### PublicLink test
- **Path:** `apps/app-shell-app/platform/public-ui/src/Link.test.tsx`
- **Kind:** react
- **Purpose:** Verifies `PublicLink` renders a plain framework-neutral anchor and strips routing-only props (`prefetch`).
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `PublicLink`

### PublicLink / navigatePublicPath
- **Path:** `apps/app-shell-app/platform/public-ui/src/Link.tsx`
- **Kind:** react
- **Purpose:** Framework-neutral `<a>` wrapper that swallows Next-router-only props (`prefetch`/`replace`/`scroll`); plus a `navigatePublicPath` helper for programmatic navigation.
- **Props:** `{ href: string; prefetch?: boolean; replace?: boolean; scroll?: boolean } & AnchorHTMLAttributes`
- **Variants/State:** —
- **Uses:** —

### PricingPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/PricingPage.tsx`
- **Kind:** react
- **Purpose:** Marketing pricing page listing plans (name/price/features/CTA), with consent-gated analytics.
- **Props:** `none`
- **Variants/State:** Plan `popular` flag; monthly/yearly billing per plan definition.
- **Uses:** `LanderCookieConsentBanner`, `LanderTrackingPixel`, `PublicLink`, `publicProofStats`, lucide icons

### PrivacyPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/PrivacyPage.tsx`
- **Kind:** react
- **Purpose:** Full legal "Privacy Policy" page rendered from a static `Section[]` data list inside `LegalPageLayout`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### PublicFlowPrimitivesFixture
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicFlowPrimitives.fixture.tsx`
- **Kind:** react
- **Purpose:** Storybook/dev fixture demonstrating `PublicFlowPage`/`PublicFlowCard` usage with sample copy and CTA button.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `PublicFlowCard`, `PublicFlowPage`, lucide `ArrowRight`

### PublicFlowPage / PublicFlowCard
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicFlowPrimitives.tsx`
- **Kind:** react
- **Purpose:** Shared presentation-chrome primitives for public preview/auth/checkout flows: a page shell (`PublicFlowPage`) and a bordered card (`PublicFlowCard`).
- **Props:** `PublicFlowPageProps { children; className?; footerProps?; headerProps?; variant?: "centered" | "standard" }`; `PublicFlowCardProps { as?: "aside"|"div"|"section"; children; className? }`
- **Variants/State:** Page `variant` (centered/standard); card `as` polymorphic element.
- **Uses:** `FrontendLayout`

### PublicSitePreviewPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicSitePreviewPage.tsx`
- **Kind:** react
- **Purpose:** Renders a published site preview by dispatching to either the Creative landing-page renderer or the generic content-site template renderer, with optional analytics suppression for internal preview routes; includes `resolveCreativeLanderIdentity` helper.
- **Props:** `{ preview: FrontEndPublishedPreview; suppressAnalytics?: boolean }`
- **Variants/State:** Renderer selection based on `preview.templateId`.
- **Uses:** `NextContentSiteRenderer`, `CreativeLanderAnalytics`, `CreativeLeadFormEnhancer`, `CreativeLandingPageRenderer`

### PublicVisualIcon
- **Path:** `apps/app-shell-app/platform/public-ui/src/PublicVisualIcon.tsx`
- **Kind:** react
- **Purpose:** Renders a themed decorative/semantic icon from a CSS custom-property-driven background image, with optional accessible label.
- **Props:** `{ variable: string; className?: string; size?: CSSProperties["width"]; label?: string }`
- **Variants/State:** Decorative (`aria-hidden`) vs labeled (`role="img"`) mode.
- **Uses:** `PublicVisualIcon.module.css`

### RoofingPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/RoofingPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting the roofing vertical lander page content/CTAs/links render.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `RoofingPage`

### RoofingPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/RoofingPage.tsx`
- **Kind:** react
- **Purpose:** Lead Caravan roofing vertical landing page: hero, services nav, feature cards, visual tiles, lead CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### SecurityPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/SecurityPage.tsx`
- **Kind:** react
- **Purpose:** Legal/trust "Security" page describing practices, rendered from a static `Section[]` list inside `LegalPageLayout`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### SolarPage test
- **Path:** `apps/app-shell-app/platform/public-ui/src/SolarPage.test.tsx`
- **Kind:** react
- **Purpose:** SSR test asserting the solar vertical lander page content/CTAs/links render.
- **Props:** `none` (test file)
- **Variants/State:** —
- **Uses:** `SolarPage`

### SolarPage
- **Path:** `apps/app-shell-app/platform/public-ui/src/SolarPage.tsx`
- **Kind:** react
- **Purpose:** Lead Caravan solar vertical landing page: hero, services nav, feature cards, visual tiles, lead CTA.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `FrontendLayout`, `HeroBackdrop`, `LeadCaravanHeroParallax`, lucide icons

### TermsOfServicePage
- **Path:** `apps/app-shell-app/platform/public-ui/src/TermsOfServicePage.tsx`
- **Kind:** react
- **Purpose:** Full legal "Terms of Service" page rendered from a static `Section[]` data list inside `LegalPageLayout`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `LegalPageLayout`, `legalPolicyMetadata`, `PublicLink`, lucide icons

### ThemeModeToggle
- **Path:** `apps/app-shell-app/platform/public-ui/src/ThemeModeToggle.tsx`
- **Kind:** react
- **Purpose:** Light/dark theme toggle button syncing with shared app-shell theme state across tabs (storage events) and custom theme-change events.
- **Props:** `{ className?: string }`
- **Variants/State:** `theme` (light/dark).
- **Uses:** `@wa-aas/app-shell/theme/sharedTheme`, lucide `Moon`/`Sun`

#### apps/app-shell-app/platform/public-ui/src/frontend

### CompanyPage (CompanyPages)
- **Path:** `apps/app-shell-app/platform/public-ui/src/frontend/CompanyPages.tsx`
- **Kind:** react
- **Purpose:** Multi-variant company/marketing page (about/careers/press/community/contact) selected by a `page` key, including a contact form with local submit state.
- **Props:** `{ page: "about" | "careers" | "press" | "community" | "contact" }`
- **Variants/State:** Five `CompanyPageKey` variants; contact form `useState`/`FormEvent` handling.
- **Uses:** `HeroBackdrop`, `PublicLink`, `publicProofStats`, `FrontendLayout`, `publicCompanyNavLinks`, lucide icons
