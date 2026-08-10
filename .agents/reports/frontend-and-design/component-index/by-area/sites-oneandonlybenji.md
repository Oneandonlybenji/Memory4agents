# Component index — `sites/oneandonlybenji`

_12 source files across 1 bucket(s); 12 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0111 -->

#### sites/oneandonlybenji/src/components

### SiteFooter
- **Path:** `sites/oneandonlybenji/src/components/SiteFooter.astro`
- **Kind:** astro
- **Purpose:** Site-wide footer with a founder-facing brand note, privacy/terms links (tagged with `data-oob-event` analytics attrs), and a copyright line with a dynamically-set current year.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### SiteHeader
- **Path:** `sites/oneandonlybenji/src/components/SiteHeader.astro`
- **Kind:** astro
- **Purpose:** Sticky/elevated site header with brand mark ("OABJ") and primary nav links (Signal, Bio, Point of view, Media kit, Projects, Contact) plus the theme toggle.
- **Props:** `none`
- **Variants/State:** `data-elevate` attribute for scroll-elevation styling.
- **Uses:** `ThemeToggle`

### ThemeToggle
- **Path:** `sites/oneandonlybenji/src/components/ThemeToggle.astro`
- **Kind:** astro
- **Purpose:** Light/dark theme switch button (role="switch") rendering sun/moon inline SVG icons; actual persisted state and aria sync handled by app.js.
- **Props:** `none`
- **Variants/State:** `aria-checked`/label toggle between light and dark (managed externally by app.js); `data-theme-toggle` hook.
- **Uses:** —

#### sites/oneandonlybenji/src/layouts

### BaseLayout
- **Path:** `sites/oneandonlybenji/src/layouts/BaseLayout.astro`
- **Kind:** layout
- **Purpose:** Shared HTML document shell for all OneAndOnlyBenji pages — builds head meta/canonical/OG/Twitter tags, assembles a single JSON-LD `@graph` (Person/WebSite + per-page nodes), content-hashes and cache-busts vendored design-system CSS, inlines a pre-CSS theme-flash-prevention script, and conditionally injects analytics/pixel tags (GA4, Clarity, Meta, TikTok, Reddit, LinkedIn, Bing) from validated env vars.
- **Props:** `{ title: string; description: string; canonical: string; prefix?: string; bodyClass?: string; ogImage?: string; pageNodes?: object[] }`
- **Variants/State:** prefix controls relative asset path depth (root vs subpages); default theme is dark.
- **Uses:** `<slot name="head" />`, `<slot />` for page content

#### sites/oneandonlybenji/src/pages

### BioPage
- **Path:** `sites/oneandonlybenji/src/pages/bio.astro`
- **Kind:** astro | page-level
- **Purpose:** Founder bio page; wraps BaseLayout with ProfilePage JSON-LD (mainEntity = shared #person) and OG/Twitter meta for the bio route.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### ContactPage
- **Path:** `sites/oneandonlybenji/src/pages/contact.astro`
- **Kind:** astro | page-level
- **Purpose:** Contact routing page; ContactPage JSON-LD, routes collaboration/media requests to appropriate destinations.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### IndexPage
- **Path:** `sites/oneandonlybenji/src/pages/index.astro`
- **Kind:** astro | page-level
- **Purpose:** Home page for oneandonlybenji.com; ProfilePage JSON-LD, full OG/Twitter meta, `bodyClass="site-brand-body"`, root-level asset prefix.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### MediaPage
- **Path:** `sites/oneandonlybenji/src/pages/media.astro`
- **Kind:** astro | page-level
- **Purpose:** Media kit page with bio, topics, speaking, and collaboration info; ProfilePage JSON-LD.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### PointOfViewPage
- **Path:** `sites/oneandonlybenji/src/pages/point-of-view.astro`
- **Kind:** astro | page-level
- **Purpose:** Editorial/opinion page presenting Benji's operating theses and principles; CollectionPage JSON-LD, `og:type="article"`.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### PrivacyPage
- **Path:** `sites/oneandonlybenji/src/pages/privacy.astro`
- **Kind:** astro | page-level
- **Purpose:** Privacy/tracking-disclosure page; WebPage JSON-LD; states the site stores no personal information and event signals are local console-only.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### ProjectsPage
- **Path:** `sites/oneandonlybenji/src/pages/projects.astro`
- **Kind:** astro | page-level
- **Purpose:** Public index of projects/collaborations with routing to brand, booking, and agency surfaces; CollectionPage JSON-LD.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`

### TermsPage
- **Path:** `sites/oneandonlybenji/src/pages/terms.astro`
- **Kind:** astro | page-level
- **Purpose:** Terms-of-use page; WebPage JSON-LD; states content is provided as-is and doesn't create agency contracts.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `BaseLayout`, `SiteHeader`, `SiteFooter`
