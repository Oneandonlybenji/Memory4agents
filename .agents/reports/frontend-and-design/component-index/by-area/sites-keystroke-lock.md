# Component index — `sites/keystroke-lock`

_12 source files across 1 bucket(s); 12 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0108 -->

#### sites/keystroke-lock/src/components

### CTA
- **Path:** `sites/keystroke-lock/src/components/CTA.astro`
- **Kind:** astro
- **Purpose:** Bottom-of-page call-to-action section with a shield icon, heading, body copy, and a primary button, sourced from `site.cta`.
- **Props:** `none`
- **Variants/State:** `data-reveal` scroll-reveal on the card; `—`
- **Uses:** `../data/site` (site content)

### FAQ
- **Path:** `sites/keystroke-lock/src/components/FAQ.astro`
- **Kind:** astro
- **Purpose:** Renders an FAQ section as a list of native `<details>` accordion items built from `site.faq.items`.
- **Props:** `none`
- **Variants/State:** staggered `data-reveal` per item (`--reveal-delay` increments of 60ms); optional eyebrow/intro
- **Uses:** `../data/site`

### Features
- **Path:** `sites/keystroke-lock/src/components/Features.astro`
- **Kind:** astro
- **Purpose:** Feature grid of icon/title/body cards sourced from `site.features.items`.
- **Props:** `none`
- **Variants/State:** staggered `data-reveal` per card (`--reveal-delay` increments of 80ms); optional eyebrow/intro
- **Uses:** `../data/site`

### Hero
- **Path:** `sites/keystroke-lock/src/components/Hero.astro`
- **Kind:** astro
- **Purpose:** Page hero with eyebrow/headline/subhead, primary and optional secondary CTA buttons, and an optional split image.
- **Props:** `none`
- **Variants/State:** `hero--split` modifier applied when `image` is present; `data-reveal` on inner container
- **Uses:** `../data/site`

### Pricing
- **Path:** `sites/keystroke-lock/src/components/Pricing.astro`
- **Kind:** astro
- **Purpose:** Pricing section rendering plan cards (name, price, blurb, feature list, CTA) from `site.pricing.plans`.
- **Props:** `none`
- **Variants/State:** `plan--featured` modifier + "Most protected" badge on the featured plan; staggered `data-reveal`; optional footnote
- **Uses:** `../data/site`

#### sites/keystroke-lock/src/layouts

### BaseLayout
- **Path:** `sites/keystroke-lock/src/layouts/BaseLayout.astro`
- **Kind:** layout
- **Purpose:** Document shell — `<head>` with vendored tokens/motion/styles CSS (never cross-repo `@import`), JSON-LD `@graph` (Organization + WebSite + SecurityApplication + FAQPage), sticky header/nav, footer, skip link, and a deferred reveal-on-scroll `app.js` script.
- **Props:** `{ title?: string; description?: string }` plus `<slot name="head">` and default `<slot>`
- **Variants/State:** builds JSON-LD offers from `site.pricing.plans` and FAQ entities from `site.faq.items`
- **Uses:** `../data/site`; vendored `tokens.css`/`motion.css`/`styles.css`/`app.js` from `public/`

#### sites/keystroke-lock/src/pages

### 404
- **Path:** `sites/keystroke-lock/src/pages/404.astro`
- **Kind:** page-level
- **Purpose:** Not-found page with a short message and a "Back home" button, wrapped in `BaseLayout`.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `../layouts/BaseLayout`

### Checkout
- **Path:** `sites/keystroke-lock/src/pages/checkout.astro`
- **Kind:** page-level
- **Purpose:** Checkout funnel page (plan selection, account fields, disabled/fake payment section, live order summary) with an inline client script that updates the summary on plan change. Payment is intentionally not wired to a real processor.
- **Props:** `none`
- **Variants/State:** default plan preselected via `plan.featured`; `co-plan`/`co-summary` update reactively via `data-summary`/`data-plan` attributes and a `define:vars` inline script
- **Uses:** `../layouts/BaseLayout`, `../data/site`

### Download
- **Path:** `sites/keystroke-lock/src/pages/download.astro`
- **Kind:** page-level
- **Purpose:** Post-checkout "get the app" page listing Windows/iOS/Android download tiles (rendered as disabled "coming soon" placeholders until real store URLs are supplied) plus a 3-step install guide.
- **Props:** `none`
- **Variants/State:** each platform tile becomes a real `<a>` vs. a disabled placeholder `<span>` depending on whether `href` is set
- **Uses:** `../layouts/BaseLayout`, `../data/site`

### Index
- **Path:** `sites/keystroke-lock/src/pages/index.astro`
- **Kind:** page-level
- **Purpose:** Marketing home page composing Hero, Features, Pricing, FAQ, and CTA sections inside `BaseLayout`.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `../layouts/BaseLayout`, `../components/Hero`, `../components/Features`, `../components/Pricing`, `../components/FAQ`, `../components/CTA`

### Privacy
- **Path:** `sites/keystroke-lock/src/pages/privacy.astro`
- **Kind:** page-level
- **Purpose:** Draft Privacy Policy legal page (data collected, usage, choices, contact) pending business/legal review.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `../layouts/BaseLayout`, `../data/site`

### Terms
- **Path:** `sites/keystroke-lock/src/pages/terms.astro`
- **Kind:** page-level
- **Purpose:** Draft Terms of Service legal page (agreement, membership, acceptable use, coverage disclaimers, contact) pending business/legal review.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `../layouts/BaseLayout`, `../data/site`
