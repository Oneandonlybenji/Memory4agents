# Lead Caravan — State-of-the-Art Improvement Checklist

Audited from source: `apps/customer-success/Active/leadcarvan/` (Astro static site, served from `dist/`).
Live fetch of leadcarvan.com is blocked to bots (403/Cloudflare), so this is based on the built artifacts.

Baseline is genuinely solid: semantic HTML, skip link, JSON-LD, OG/Twitter tags, sitemap/robots,
accessible labeled form with honeypot, design tokens, progressive enhancement. The gaps below are what
separate "good small site" from "state of the art."

## P0 — Credibility blockers (fix before/at launch)

- [ ] **Resolve the brand ↔ domain spelling mismatch.** The brand is "Lead **Caravan**" but the entire
      site is wired to **leadcarvan.com** (no second "a") — tunnel ingress, nginx `server_name`, canonical,
      OG, JSON-LD, and the `hello@leadcarvan.com` email all use the one-"a" spelling (consistent internally,
      so *not* an off-host canonical bug). The correctly spelled **leadcaravan.com** (what people will type)
      is a different host. Acquire `leadcaravan.com` (+ `www`) and 301-redirect it to the canonical host, or
      decide deliberately which spelling is the brand and align all 11 in-repo references + the email.
- [ ] **Replace or remove the placeholder Proof section.** Three fake testimonial cards
      ("Add a real client outcome or quote here") and four "Client logo" chips render live
      (`src/pages/index.astro:154–184`). Visible placeholders read as unfinished/untrustworthy —
      populate with real, attributable results + logos, or delete the section until you have them.
- [ ] **Reframe the invented hero metric.** "284 / Qualified leads / Illustrative dashboard view"
      (`index.astro:74–78`) can read as a fabricated result. Make it an obvious product mock, swap for a
      real aggregate, or abstract it.
- [ ] **Add Privacy Policy + Terms pages and link them.** The form collects PII (name, email, phone,
      company) and the consent line claims "we don't sell your information," but no privacy policy exists.
      Needed for GDPR/CCPA and Google/Meta landing-page ad policies. Link in footer + near the submit button.
- [ ] **Turn on analytics + conversion tracking.** Cloudflare Web Analytics is commented out
      (`index.astro:238–243`) and the form fires no conversion event. An agency that sells "measurement"
      shipping with zero analytics is both a miss and ironic. Enable CF Web Analytics (or Plausible/GA4)
      and fire a conversion event on successful submit.

## P1 — Conversion & trust

- [ ] **Add bot protection to the form.** Only a honeypot today. Add Cloudflare Turnstile
      (repo has a `turnstile-spin` skill) to cut spam without hurting UX.
- [ ] **Add a dedicated thank-you page (`/thank-you`).** Today success is an inline status line only.
      A confirmation URL enables conversion tracking, retargeting, and a clearer next step.
- [ ] **Per-field form validation.** `novalidate` disables browser checks and all errors collapse into one
      status line. Add `aria-invalid` + `aria-describedby` and inline per-field error messages.
- [ ] **Add a pricing / engagement-model section.** No signal of how engagements are structured or priced.
      Even ranges or a "how we work / typical engagement" block filters unqualified inquiries.
- [ ] **Add real social proof / differentiation.** A case-study snippet, named clients, concrete outcomes,
      or a credible "why us vs. a generic retainer" beyond the current copy claim.
- [ ] **Self-host the brand font (Inter).** Tokens specify `Inter` but nothing loads it (no `@font-face`,
      preload, or Google Fonts), so most visitors see a system fallback, not the intended type.
      Self-host Inter woff2 + `<link rel=preload>`, or formally adopt the system stack.

## P1 — SEO

- [ ] **Enrich structured data.** `ProfessionalService` JSON-LD lacks `logo`, `telephone`, address/`areaServed`
      detail, `priceRange`, and `sameAs` (social profiles); no `Organization` or `FAQ` schema. Add
      `og:site_name`, `og:locale`, and `twitter:site`.
- [ ] **Verify the OG image.** Confirm `assets/social-preview.jpg` is 1200×630 and on-brand — it drives
      every social/link unfurl.
- [ ] **Add apple-touch-icon, web app manifest, and theme-color.** Only an SVG favicon exists; iOS/Android
      home-screen and browser chrome fall back to defaults.
- [ ] **Automate sitemap `lastmod`.** Currently hardcoded `2026-06-10`; regenerate at build so it stays honest.

## P2 — Content depth (a real marketing site, not a one-pager)

- [ ] **About / team / credibility page.** Founder, track record, operating philosophy — agencies convert on trust.
- [ ] **"How it works" / process page.** Onboarding → build → launch → iterate, with timelines and deliverables.
- [ ] **FAQ section (+ FAQ schema).** Handle objections: scope, exclusivity, what's *not* included, reporting cadence.
- [ ] **Resources/insights surface (optional).** Even 2–3 articles build authority + SEO surface + internal links.
- [ ] **Per-service detail pages.** Each of the 4 services could target its own keyword set.

## P2 — Accessibility & UX polish

- [ ] **Guard motion with `prefers-reduced-motion`.** Smooth-scroll + button transitions are unconditional today.
- [ ] **Fix mobile navigation.** On ≤40rem the Services/Approach links are hidden (`styles.css:394`), leaving
      only the CTA. Add a minimal menu or anchor row so secondary nav isn't lost on phones.
- [ ] **Confirm color contrast (WCAG AA).** Audit muted text (eyebrow, `metric-foot`, placeholder chips) and
      teal/cyan accents against the dark gradient.
- [ ] **Add a branded custom 404 page.**

## P2 — Performance & technical hardening

- [ ] **Inline critical CSS + preload assets.** Two render-blocking stylesheets today; inline above-the-fold
      CSS and preload fonts/CSS to improve LCP.
- [ ] **Use root-absolute asset paths** (`/assets/…`, `/tokens.css`). Relative paths are fragile across clean
      URLs; harden so `/contact` and any future nested route never 404 an asset.
- [ ] **Edge security headers.** CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy via
      nginx/Cloudflare.
- [ ] **Lighthouse / Core Web Vitals baseline.** Run Lighthouse (repo has a `web-perf` skill) and hold a budget:
      LCP < 2.5s, CLS < 0.1, INP < 200ms.

## P3 — Differentiators (premium feel)

- [ ] **Subtle, reduced-motion-aware scroll/entrance animations.**
- [ ] **Light/dark theme toggle** (currently dark-only).
- [ ] **Make the hero "dashboard" visual feel alive** (still mock-labeled) for a premium impression.
- [ ] **Optional secondary "book a call" CTA** — README keeps booking on bookwithbenji.com, but a second
      conversion path can lift response if positioning allows.
