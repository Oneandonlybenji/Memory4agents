# Component index — `sites/bookwithbenji`

_7 source files across 1 bucket(s); 7 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0107 -->

#### sites/bookwithbenji/src/components

### BookingScheduler
- **Path:** `sites/bookwithbenji/src/components/BookingScheduler.astro`
- **Kind:** astro
- **Purpose:** Static shell for a live day/time picker + intake form; runtime day/slot grid is rendered by `public/booking-engine.js` from real availability, so this markup hard-codes no schedule data.
- **Props:** `{ honeypotField?: string; submitLabel?: string; showConsent?: boolean }`
- **Variants/State:** Optional consent line toggled by `showConsent`; honeypot spam field name configurable to match site config.
- **Uses:** `public/booking-engine.js` (runtime enhancement), `window.BOOKWITHBENJI_CONFIG.booking`; vendored/adapted from `sites/leadcarvan/src/components/BookingScheduler.astro`.

### SiteHeader
- **Path:** `sites/bookwithbenji/src/components/SiteHeader.astro`
- **Kind:** astro
- **Purpose:** Site header with brand lockup, one contextual link (internal back-arrow or external arrow-out), and the theme toggle.
- **Props:** `{ linkHref: string; linkLabel: string; isExternal?: boolean }`
- **Variants/State:** `isExternal` swaps link icon/rel (external-link arrow + `rel="noopener"` vs back-arrow).
- **Uses:** `ThemeToggle`.

### ThemeToggle
- **Path:** `sites/bookwithbenji/src/components/ThemeToggle.astro`
- **Kind:** astro
- **Purpose:** Light/dark switch button (sun/moon SVG icons); `app.js` owns persisted theme state and syncs `aria-checked`/label at runtime.
- **Props:** none
- **Variants/State:** `role="switch"` with `aria-checked`, toggled client-side via `data-theme-toggle` hook.
- **Uses:** — (inline SVGs only)

#### sites/bookwithbenji/src/layouts

### BaseLayout
- **Path:** `sites/bookwithbenji/src/layouts/BaseLayout.astro`
- **Kind:** layout
- **Purpose:** Shared HTML shell for the Book With Benji microsite: head meta/OG/canonical, single self-contained JSON-LD `@graph` (site-level Person + WebSite plus per-page `pageNodes`), pre-CSS theme bootstrap script, conditional analytics tag injection (GA4/Clarity/Meta/TikTok/Reddit/LinkedIn/Bing), and a shared footer.
- **Props:** `{ title: string; description: string; canonical: string; ogTitle?: string; ogImage?: string; pageNodes?: object[] }`
- **Variants/State:** Analytics scripts only emit when the corresponding env var is set and passes strict ID validation regex.
- **Uses:** `<slot name="head">`, `<slot />`; loads `styles.css`, `site-config.js`, `site.js`, `app.js`, `/assets/analytics.js`.

#### sites/bookwithbenji/src/pages

### BookingPage (default export)
- **Path:** `sites/bookwithbenji/src/pages/booking.astro`
- **Kind:** page-level
- **Purpose:** Booking page with hero, live scheduler panel, and a session-types summary sidebar (Clarity call / Build review / Strategy session); builds a Service + OfferCatalog JSON-LD node.
- **Props:** none (Astro page)
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `BookingScheduler`.

### BookingConfirmedPage (default export)
- **Path:** `sites/bookwithbenji/src/pages/booking/confirmed.astro`
- **Kind:** page-level
- **Purpose:** Post-booking confirmation page (noindex); renders the booked time client-side from `?t=`/`&label=` query params appended by `booking-engine.js` on redirect, plus "what happens next" steps.
- **Props:** none (Astro page)
- **Variants/State:** Inline script parses `label`/`t` query params, falls back to locale-formatted date if `label` absent.
- **Uses:** `BaseLayout`, `SiteHeader`.

### HomePage (default export)
- **Path:** `sites/bookwithbenji/src/pages/index.astro`
- **Kind:** page-level
- **Purpose:** Landing/hero page for Book With Benji with a CTA into the booking flow and a cross-link section to the OneAndOnlyBenji personal brand site.
- **Props:** none (Astro page)
- **Variants/State:** `data-reveal` / `data-reveal-group` scroll-reveal hooks on hero and highlights list.
- **Uses:** `BaseLayout`, `SiteHeader`.
