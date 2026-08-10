# Lead Caravan Page Index - 2026-07-21

Scope: every built page route for `sites/leadcarvan`.

Command flag: `/index-site ~leadcarvan`
Project/site URL: https://leadcaravan.com/
Index artifact: `.agents/knowledge-base/Scrolls/indexes/leadcarvan-page-index-2026-07-21.md`

## Source Of Truth

- Site id: `leadcarvan`.
- Canonical source root: `sites/leadcarvan`.
- Primary domains: `leadcaravan.com`, `www.leadcaravan.com`.
- Deployment status: `live`.
- Runtime owner: `product-growth`.
- Edge: `dedicated-cloudflare-tunnel`.
- Route metadata source: `src/data/sitemap-page-index.generated.ts` when present; otherwise built `dist/**/*.html`.
- Page source root: `src/pages`.
- Built output root: `dist`.

This is a source/built-artifact index. It does not claim public-host, browser, backend, payment, or DNS proof.

## Coverage Summary

- Built routes indexed: 136.
- Astro source files under `sites/leadcarvan/src/pages`: 87.
- Built HTML files under `sites/leadcarvan/dist`: 136.
- Route kind split: 56 generated, 80 static.
- Robots split: 59 indexable/default, 77 noindex.

## Category Counts

| Category | Routes |
| --- | ---: |
| Auth handoff | 9 |
| Booking | 2 |
| Careers | 8 |
| Checkout and offers | 10 |
| Core marketing | 9 |
| Design reference | 14 |
| Docs and content | 16 |
| Legal | 3 |
| Niches and templates | 45 |
| Tools and capture | 10 |
| Utility and parity | 4 |
| Video and webinar | 6 |

## Complete Route Index

### Auth handoff (9)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/auth/callback` | static | `sites/leadcarvan/src/pages/auth/callback.astro` | `sites/leadcarvan/dist/auth/callback.html` | Complete the secure account callback. | noindex |
| `/confirm-email` | static | `sites/leadcarvan/src/pages/confirm-email.astro` | `sites/leadcarvan/dist/confirm-email.html` | Confirm your account email. | noindex |
| `/create-account` | static | `sites/leadcarvan/src/pages/create-account.astro` | `sites/leadcarvan/dist/create-account.html` | Create your Lead Caravan account securely. | noindex |
| `/forgot-password` | static | `sites/leadcarvan/src/pages/forgot-password.astro` | `sites/leadcarvan/dist/forgot-password.html` | Get back to your launchpad. | noindex |
| `/login` | static | `sites/leadcarvan/src/pages/login.astro` | `sites/leadcarvan/dist/login.html` | Welcome back to the launchpad. | noindex |
| `/onboarding` | static | `sites/leadcarvan/src/pages/onboarding.astro` | `sites/leadcarvan/dist/onboarding.html` | Pick up right where you left off. | noindex |
| `/reset-password` | static | `sites/leadcarvan/src/pages/reset-password.astro` | `sites/leadcarvan/dist/reset-password.html` | Choose a new password through WA-AAS. | noindex |
| `/sign-in` | static | `sites/leadcarvan/src/pages/sign-in.astro` | `sites/leadcarvan/dist/sign-in.html` | Sign in and return to Lead Caravan. | noindex |
| `/verify-email` | static | `sites/leadcarvan/src/pages/verify-email.astro` | `sites/leadcarvan/dist/verify-email.html` | Verify your email code. | noindex |

### Booking (2)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/booking` | static | `sites/leadcarvan/src/pages/booking.astro` | `sites/leadcarvan/dist/booking.html` | Pick a real calendar slot once the fit is clear. | indexable/default |
| `/booking/confirmed` | static | `sites/leadcarvan/src/pages/booking/confirmed.astro` | `sites/leadcarvan/dist/booking/confirmed.html` | Your call is confirmed. | noindex |

### Careers (8)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/careers` | static | `sites/leadcarvan/src/pages/careers.astro` | `sites/leadcarvan/dist/careers.html` | Build the connected acquisition system with us. | indexable/default |
| `/careers/apply` | static | `sites/leadcarvan/src/pages/careers/apply.astro` | `sites/leadcarvan/dist/careers/apply.html` | Apply to Lead Caravan. | noindex |
| `/careers/roles` | static | `sites/leadcarvan/src/pages/careers/roles.astro` | `sites/leadcarvan/dist/careers/roles.html` | Open roles at Lead Caravan. | noindex |
| `/careers/roles/acquisition-operator` | generated | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/acquisition-operator.html` | Acquisition Operator | noindex |
| `/careers/roles/frontend-engineer-sites` | generated | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/frontend-engineer-sites.html` | Frontend Engineer, Sites | noindex |
| `/careers/roles/funnel-analyst` | generated | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/funnel-analyst.html` | Funnel Analyst | noindex |
| `/careers/roles/lifecycle-marketer` | generated | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/lifecycle-marketer.html` | Lifecycle Marketer | noindex |
| `/careers/roles/operations-coordinator` | generated | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/operations-coordinator.html` | Operations Coordinator | noindex |

### Checkout and offers (10)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/cart` | static | `sites/leadcarvan/src/pages/cart.astro` | `sites/leadcarvan/dist/cart.html` | Review the payment path before checkout. | noindex |
| `/checkout` | static | `sites/leadcarvan/src/pages/checkout.astro` | `sites/leadcarvan/dist/checkout.html` | Choose the right payment path. | indexable/default |
| `/checkout_test` | static | `sites/leadcarvan/src/pages/checkout_test.astro` | `sites/leadcarvan/dist/checkout_test.html` | Square pipeline test | noindex |
| `/checkout-custom` | static | `sites/leadcarvan/src/pages/checkout-custom.astro` | `sites/leadcarvan/dist/checkout-custom.html` | Pay an invoice or quoted amount. | indexable/default |
| `/checkout-deposit` | static | `sites/leadcarvan/src/pages/checkout-deposit.astro` | `sites/leadcarvan/dist/checkout-deposit.html` | Reserve your kickoff slot. | indexable/default |
| `/checkout-launch-kit` | static | `sites/leadcarvan/src/pages/checkout-launch-kit.astro` | `sites/leadcarvan/dist/checkout-launch-kit.html` | Unlock the Caravan Launch Kit templates for $1. | indexable/default |
| `/checkout-packages` | static | `sites/leadcarvan/src/pages/checkout-packages.astro` | `sites/leadcarvan/dist/checkout-packages.html` | Choose your package and start securely. | indexable/default |
| `/checkout/success` | static | `sites/leadcarvan/src/pages/checkout/success.astro` | `sites/leadcarvan/dist/checkout/success.html` | Thanks. Keep your payment confirmation handy. | noindex |
| `/launch-kit` | static | `sites/leadcarvan/src/pages/launch-kit.astro` | `sites/leadcarvan/dist/launch-kit.html` | Get the system that fills your calendar - for a dollar. | indexable/default |
| `/launch-kit/access` | static | `sites/leadcarvan/src/pages/launch-kit/access.astro` | `sites/leadcarvan/dist/launch-kit/access.html` | Your Caravan Launch Kit is ready. | noindex |

### Core marketing (9)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/` | static | `sites/leadcarvan/src/pages/index.astro` | `sites/leadcarvan/dist/index.html` | Your acquisition leaks at the seams. Run it as one system instead. | indexable/default |
| `/about` | static | `sites/leadcarvan/src/pages/about.astro` | `sites/leadcarvan/dist/about.html` | You get one marketing system. You keep your sales process. | indexable/default |
| `/case-studies` | static | `sites/leadcarvan/src/pages/case-studies.astro` | `sites/leadcarvan/dist/case-studies.html` | See how a number gets made before you trust it. | indexable/default |
| `/contact` | static | `sites/leadcarvan/src/pages/contact.astro` | `sites/leadcarvan/dist/contact.html` | Request a funnel audit when the fit is real. | indexable/default |
| `/faq` | static | `sites/leadcarvan/src/pages/faq.astro` | `sites/leadcarvan/dist/faq.html` | Pick your FAQ style. | indexable/default |
| `/features` | static | `sites/leadcarvan/src/pages/features.astro` | `sites/leadcarvan/dist/features.html` | The public feature map for Lead Caravan. | indexable/default |
| `/pricing` | static | `sites/leadcarvan/src/pages/pricing.astro` | `sites/leadcarvan/dist/pricing.html` | Pick the level of marketing system your team needs right now. | indexable/default |
| `/products` | static | `sites/leadcarvan/src/pages/products.astro` | `sites/leadcarvan/dist/products.html` | Find where to start - from a $1 kit to a full-funnel pod. | indexable/default |
| `/services` | static | `sites/leadcarvan/src/pages/services.astro` | `sites/leadcarvan/dist/services.html` | Stop losing leads in the gaps between your tools. | indexable/default |

### Design reference (14)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/animations` | static | `sites/leadcarvan/src/pages/animations.astro` | `sites/leadcarvan/dist/animations.html` | Animations - everything that moves on this site, in one place. | noindex |
| `/backgrounds` | static | `sites/leadcarvan/src/pages/backgrounds.astro` | `sites/leadcarvan/dist/backgrounds.html` | Backgrounds - every backdrop the site paints, in one place. | noindex |
| `/carousels` | static | `sites/leadcarvan/src/pages/carousels.astro` | `sites/leadcarvan/dist/carousels.html` | Carousels - built in layers, so they can't break. | noindex |
| `/charts` | static | `sites/leadcarvan/src/pages/charts.astro` | `sites/leadcarvan/dist/charts.html` | Every design-system chart shape, rendered live on one page. | noindex |
| `/fonts` | static | `sites/leadcarvan/src/pages/fonts.astro` | `sites/leadcarvan/dist/fonts.html` | Every typeface, size, and weight the site uses - on one page. | noindex |
| `/footer-gallery` | static | `sites/leadcarvan/src/pages/footer-gallery.astro` | `sites/leadcarvan/dist/footer-gallery.html` | Footer gallery - every variant, side by side. | noindex |
| `/header-variants` | static | `sites/leadcarvan/src/pages/header-variants.astro` | `sites/leadcarvan/dist/header-variants.html` | The header, in three variants. | noindex |
| `/hero-sections` | static | `sites/leadcarvan/src/pages/hero-sections.astro` | `sites/leadcarvan/dist/hero-sections.html` | Hero sections - every above-the-fold template, in one place. | noindex |
| `/icons` | static | `sites/leadcarvan/src/pages/icons.astro` | `sites/leadcarvan/dist/icons.html` | Icons - every icon the site uses, in one place. | noindex |
| `/image-gallery` | static | `sites/leadcarvan/src/pages/image-gallery.astro` | `sites/leadcarvan/dist/image-gallery.html` | Image gallery - every image asset, in one place. | noindex |
| `/integrations-marketplace` | static | `sites/leadcarvan/src/pages/integrations-marketplace.astro` | `sites/leadcarvan/dist/integrations-marketplace.html` | Integration planning for the acquisition system. | indexable/default |
| `/masking` | static | `sites/leadcarvan/src/pages/masking.astro` | `sites/leadcarvan/dist/masking.html` | Masking - every way to hide part of an element, in one place. | noindex |
| `/pop-ups` | static | `sites/leadcarvan/src/pages/pop-ups.astro` | `sites/leadcarvan/dist/pop-ups.html` | Pop-ups - every overlay pattern, in one place. | noindex |
| `/section-gallery` | static | `sites/leadcarvan/src/pages/section-gallery.astro` | `sites/leadcarvan/dist/section-gallery.html` | Section gallery - every section shape, in one place. | noindex |

### Docs and content (16)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/api` | static | `sites/leadcarvan/src/pages/api.astro` | `sites/leadcarvan/dist/api.html` | Public API boundaries, without invented SDK claims. | indexable/default |
| `/changelog` | static | `sites/leadcarvan/src/pages/changelog.astro` | `sites/leadcarvan/dist/changelog.html` | Public updates for Lead Caravan. | indexable/default |
| `/community` | static | `sites/leadcarvan/src/pages/community.astro` | `sites/leadcarvan/dist/community.html` | Community paths for acquisition operators. | indexable/default |
| `/docs` | static | `sites/leadcarvan/src/pages/docs.astro` | `sites/leadcarvan/dist/docs.html` | Public docs for working with Lead Caravan. | indexable/default |
| `/guides` | static | `sites/leadcarvan/src/pages/guides/index.astro` | `sites/leadcarvan/dist/guides.html` | Everything we'd tell you before you hired anyone. | indexable/default |
| `/guides/agency-vs-in-house` | generated | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/agency-vs-in-house.html` | Agency, in-house, freelancer, or DIY: how to choose. | indexable/default |
| `/guides/lead-generation-cost` | generated | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/lead-generation-cost.html` | What lead generation costs, and why nobody will quote you a number. | indexable/default |
| `/guides/lead-generation-glossary` | generated | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/lead-generation-glossary.html` | The lead generation glossary. | indexable/default |
| `/guides/lead-qualification` | generated | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/lead-qualification.html` | Lead qualification: MQL, SQL, and what actually deserves a call. | indexable/default |
| `/guides/speed-to-lead` | generated | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/speed-to-lead.html` | Speed to lead: why the first hour decides the deal. | indexable/default |
| `/guides/what-is-lead-generation` | generated | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/what-is-lead-generation.html` | What lead generation actually is - and what it isn't. | indexable/default |
| `/help` | static | `sites/leadcarvan/src/pages/help.astro` | `sites/leadcarvan/dist/help.html` | Route the question to the right public path. | indexable/default |
| `/press` | static | `sites/leadcarvan/src/pages/press.astro` | `sites/leadcarvan/dist/press.html` | Press and brand-resource routing. | indexable/default |
| `/security` | static | `sites/leadcarvan/src/pages/security.astro` | `sites/leadcarvan/dist/security.html` | Security posture and route boundaries. | indexable/default |
| `/shopify/editions/winter2026` | static | `sites/leadcarvan/src/pages/shopify/editions/winter2026.astro` | `sites/leadcarvan/dist/shopify/editions/winter2026.html` | Ecommerce acquisition notes for Shopify teams. | indexable/default |
| `/status` | static | `sites/leadcarvan/src/pages/status.astro` | `sites/leadcarvan/dist/status.html` | Public status, scoped to what this site can prove. | indexable/default |

### Legal (3)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/cookies` | static | `sites/leadcarvan/src/pages/cookies.astro` | `sites/leadcarvan/dist/cookies.html` | Cookie Policy | indexable/default |
| `/privacy` | static | `sites/leadcarvan/src/pages/privacy.astro` | `sites/leadcarvan/dist/privacy.html` | Privacy Policy | indexable/default |
| `/terms` | static | `sites/leadcarvan/src/pages/terms.astro` | `sites/leadcarvan/dist/terms.html` | Terms of Service | indexable/default |

### Niches and templates (45)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/niches` | static | `sites/leadcarvan/src/pages/niches/index.astro` | `sites/leadcarvan/dist/niches.html` | Lead funnels built for your industry - not a generic template. | indexable/default |
| `/niches/cabinet-maker` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/cabinet-maker.html` | Turn project browsers into measured-and-quoted clients. | indexable/default |
| `/niches/digital-product` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/digital-product.html` | Sell your course on autopilot, from click to checkout. | indexable/default |
| `/niches/electrician` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/electrician.html` | Fill the schedule with the electrical jobs you want. | indexable/default |
| `/niches/hvac` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/hvac.html` | Book more HVAC jobs without chasing every lead. | indexable/default |
| `/niches/landscaping` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/landscaping.html` | Book the season before your competitors return the call. | indexable/default |
| `/niches/mergers-acquisitions` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/mergers-acquisitions.html` | Source qualified seller conversations, confidentially. | indexable/default |
| `/niches/plumbing` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/plumbing.html` | Stop losing emergency plumbing calls to voicemail. | indexable/default |
| `/niches/real-estate` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/real-estate.html` | Capture motivated sellers before they call another agent. | indexable/default |
| `/niches/roofing` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/roofing.html` | Catch roof leads the moment a storm rolls through. | indexable/default |
| `/niches/solar` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/solar.html` | Turn solar shoppers into booked consultations. | indexable/default |
| `/niches/supplement` | generated | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/supplement.html` | Turn first-time buyers into subscribe-and-save regulars. | indexable/default |
| `/templates/astro/cabinet-maker` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/cabinet-maker.html` | Cabinet Maker Astro site preview | noindex |
| `/templates/astro/digital-product` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/digital-product.html` | Digital Product Astro site preview | noindex |
| `/templates/astro/electrician` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/electrician.html` | Electrical Astro site preview | noindex |
| `/templates/astro/hvac` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/hvac.html` | HVAC Astro site preview | noindex |
| `/templates/astro/landscaping` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/landscaping.html` | Landscaping Astro site preview | noindex |
| `/templates/astro/ma-advisory` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/ma-advisory.html` | M&A Advisory Astro site preview | noindex |
| `/templates/astro/plumbing` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/plumbing.html` | Plumbing Astro site preview | noindex |
| `/templates/astro/real-estate` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/real-estate.html` | Real Estate Astro site preview | noindex |
| `/templates/astro/roofing` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/roofing.html` | Roofing Astro site preview | noindex |
| `/templates/astro/solar` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/solar.html` | Solar Astro site preview | noindex |
| `/templates/astro/supplement` | generated | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/supplement.html` | Supplement Astro site preview | noindex |
| `/templates/cabinet-maker` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/cabinet-maker.html` | The Cabinet Maker template | noindex |
| `/templates/digital-product` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/digital-product.html` | The Digital Product template | noindex |
| `/templates/electrician` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/electrician.html` | The Electrical template | noindex |
| `/templates/hvac` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/hvac.html` | The HVAC template | noindex |
| `/templates/landscaping` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/landscaping.html` | The Landscaping template | noindex |
| `/templates/mergers-acquisitions` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/mergers-acquisitions.html` | The M&A Advisory template | noindex |
| `/templates/plumbing` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/plumbing.html` | The Plumbing template | noindex |
| `/templates/real-estate` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/real-estate.html` | The Real Estate template | noindex |
| `/templates/roofing` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/roofing.html` | The Roofing template | noindex |
| `/templates/solar` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/solar.html` | The Solar template | noindex |
| `/templates/supplement` | generated | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/supplement.html` | The Supplement template | noindex |
| `/templates/vite/cabinet-maker` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/cabinet-maker.html` | Cabinet Maker Vite site preview | noindex |
| `/templates/vite/digital-product` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/digital-product.html` | Digital Product Vite site preview | noindex |
| `/templates/vite/electrician` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/electrician.html` | Electrical Vite site preview | noindex |
| `/templates/vite/hvac` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/hvac.html` | HVAC Vite site preview | noindex |
| `/templates/vite/landscaping` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/landscaping.html` | Landscaping Vite site preview | noindex |
| `/templates/vite/ma-advisory` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/ma-advisory.html` | M&A Advisory Vite site preview | noindex |
| `/templates/vite/plumbing` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/plumbing.html` | Plumbing Vite site preview | noindex |
| `/templates/vite/real-estate` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/real-estate.html` | Real Estate Vite site preview | noindex |
| `/templates/vite/roofing` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/roofing.html` | Roofing Vite site preview | noindex |
| `/templates/vite/solar` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/solar.html` | Solar Vite site preview | noindex |
| `/templates/vite/supplement` | generated | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/supplement.html` | Supplement Vite site preview | noindex |

### Tools and capture (10)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/calendars` | static | `sites/leadcarvan/src/pages/calendars.astro` | `sites/leadcarvan/dist/calendars.html` | Calendars - every scheduling surface, in one place. | noindex |
| `/estimate/cost-per-lead` | static | `sites/leadcarvan/src/pages/estimate/cost-per-lead.astro` | `sites/leadcarvan/dist/estimate/cost-per-lead.html` | What will your leads actually cost? | indexable/default |
| `/estimate/quote` | static | `sites/leadcarvan/src/pages/estimate/quote.astro` | `sites/leadcarvan/dist/estimate/quote.html` | Estimate your engagement investment | indexable/default |
| `/estimate/roi` | static | `sites/leadcarvan/src/pages/estimate/roi.astro` | `sites/leadcarvan/dist/estimate/roi.html` | What's a better funnel worth to you? | indexable/default |
| `/forms` | static | `sites/leadcarvan/src/pages/forms.astro` | `sites/leadcarvan/dist/forms.html` | Forms - every input the visitor fills in, in one place. | noindex |
| `/quiz/niche-fit` | static | `sites/leadcarvan/src/pages/quiz/niche-fit.astro` | `sites/leadcarvan/dist/quiz/niche-fit.html` | Find the funnel playbook for your niche | indexable/default |
| `/quiz/package-fit` | static | `sites/leadcarvan/src/pages/quiz/package-fit.astro` | `sites/leadcarvan/dist/quiz/package-fit.html` | Which Lead Caravan package fits you? | indexable/default |
| `/quiz/readiness` | static | `sites/leadcarvan/src/pages/quiz/readiness.astro` | `sites/leadcarvan/dist/quiz/readiness.html` | How ready is your funnel to scale? | indexable/default |
| `/surveys` | static | `sites/leadcarvan/src/pages/surveys.astro` | `sites/leadcarvan/dist/surveys.html` | Surveys - every scored quiz & scorecard, in one place. | noindex |
| `/tools` | static | `sites/leadcarvan/src/pages/tools.astro` | `sites/leadcarvan/dist/tools.html` | Score it, find it, estimate it. | indexable/default |

### Utility and parity (4)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/404` | static | `sites/leadcarvan/src/pages/404.astro` | `sites/leadcarvan/dist/404.html` | This page took a wrong turn. | noindex |
| `/custom-hostname` | static | `sites/leadcarvan/src/pages/custom-hostname.astro` | `sites/leadcarvan/dist/custom-hostname.html` | Custom hostname requests route through WA-AAS publishing. | noindex |
| `/site-map` | static | `sites/leadcarvan/src/pages/site-map.astro` | `sites/leadcarvan/dist/site-map.html` | Every public Lead Caravan page, grouped by use. | indexable/default |
| `/site-preview/example` | generated | `sites/leadcarvan/src/pages/site-preview/[shareToken].astro` | `sites/leadcarvan/dist/site-preview/example.html` | Dynamic previews are handled by WA-AAS. | noindex |

### Video and webinar (6)

| Route | Kind | Source | Build output | Headline | Robots |
| --- | --- | --- | --- | --- | --- |
| `/videos` | static | `sites/leadcarvan/src/pages/videos.astro` | `sites/leadcarvan/dist/videos.html` | Videos - every video placement, in one place. | noindex |
| `/vsl` | static | `sites/leadcarvan/src/pages/vsl.astro` | `sites/leadcarvan/dist/vsl.html` | If your leads go cold, it's not your offer - it's the gap after the click. | indexable/default |
| `/vsl/thank-you` | static | `sites/leadcarvan/src/pages/vsl/thank-you.astro` | `sites/leadcarvan/dist/vsl/thank-you.html` | You're on the list - here's what happens next. | noindex |
| `/webinar` | static | `sites/leadcarvan/src/pages/webinar.astro` | `sites/leadcarvan/dist/webinar.html` | See the exact system we use to fill a calendar with booked calls. | indexable/default |
| `/webinar/confirmed` | static | `sites/leadcarvan/src/pages/webinar/confirmed.astro` | `sites/leadcarvan/dist/webinar/confirmed.html` | Your seat is saved. Here's how to get the most from it. | noindex |
| `/webinar/watch` | static | `sites/leadcarvan/src/pages/webinar/watch.astro` | `sites/leadcarvan/dist/webinar/watch.html` | The capture-to-booked-call system, start to finish. | noindex |
