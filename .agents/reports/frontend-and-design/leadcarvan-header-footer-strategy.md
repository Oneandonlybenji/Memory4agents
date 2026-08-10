# Lead Caravan — Header & Footer Strategy (by where the user is)

**Site:** `sites/leadcarvan` (Astro, `build.format: "file"`, dark-default)
**Scope:** all 63 pages under `src/pages`
**Date:** 2026-06-23

> "Where the user is" = **page / funnel context**, not a logged-in vs logged-out
> swap. These are statically built pages with a hardcoded login href and no
> per-request branching, so the strategy is a **page-bucket → chrome-variant**
> mapping. Chrome should change with *what the user came to do on that page*.

---

## Status

- **Header** — journey-stage variants (`full` / `focused` / `minimal`), shipped 2026-06-23.
- **Footer** — journey-stage **×** site-map-category variants, shipped 2026-07-10.
- **Roadmap (2026-07-10):** P0 decided **Option A** (zero-JS `<details>` mobile nav). P1 (mobile menu on `full`/`niche` <52rem), P2 (`chrome.ts` `PageKind` resolver, incl. `product`+`sitemap`), P3 (inline-`resolveChrome` adoption — the accepted deviation from single-wrapper consolidation), P4 (desyncs fixed), P5 (`sitemap` footer), P6 (contrast fixed) all shipped uncommitted on `leadcaravan/checkout-ux-improvements`; build 104pp green, tests 56/0.
- **P7/P8 (2026-07-19):** footer UX pass + `/section-gallery` drift closure. See the roadmap checklist.
- **P9 — header UX pass (2026-07-20, COMPLETE):** the header peer of P7. Nav breakpoint **52rem → 60rem** and the primary nav trimmed **8 → 6 links**, which together removed a real 833–1000px squeeze zone (the old cutoff was where the nav was *hidden*, not where it still *fit*); Esc / click-outside / `aria-expanded` / focus-return added in `public/app.js`; every `focused` bucket given a `headerCta` (the variant previously rendered brand + theme + Login and dead-ended), plus two self-referential CTAs removed; **P3 consolidation actually finished** — every page resolves from a bucket, new `gallery` PageKind for the 15 noindex design references, guarded by a per-page test. Build 127pp green, `chrome.test.ts` 103/0.
  - **P9.6 — the one that matters:** `@media (max-width: 40rem) { .site-nav .nav-link { display: none } }` predated the disclosure menu and also matched the menu panel's links *and* the focused CTA. **The P1 mobile menu had been shipping as a 25px empty box on every phone**, and focused pages lost their CTA below 640px. Three prior passes called P1 shipped from CSS-derived reasoning; a headless-browser geometry sweep found it in minutes. **Verify header breakpoints in a browser, not by reading the cascade.**
- **P11 — headbar menu UX + motion pass (2026-07-25):** `full` keeps the six buyer-order top-level entries, but Services/Niches/Products now open click-activated desktop disclosures backed by the same grouped data that powers the mobile menu. Phone topbars demote sound + Login into the opened menu, and the current-route marker is an animated accent dash with tokenized panel/stagger motion and `prefers-reduced-motion` coverage. The a11y model stays native site navigation: real links + `<details>/<summary>`, no ARIA app-menu roles. **Proof:** build green, 137 pages / `Complete!`; focused changed-file tests 14 pass / 0 fail; browser proof passed 320px mobile density, mobile open menu, desktop open disclosure, peer close, and Esc focus return. Full `bun test sites/leadcarvan/src` remains red on two footer-only guards, not headbar code.
- See the roadmap checklist + [[leadcarvan-chrome-resolver]].

> The **authoritative, current footer strategy is the next section**. Everything
> from "## TL;DR" downward is the original 2026-06-23 analysis plus the dated
> implementation logs, kept as rationale/history. Read the spec first; where prose
> and code disagree, trust `src/components/SiteFooter.astro`.

---

# Footer strategy — current spec (authoritative, 2026-07-10)

**Component:** `src/components/SiteFooter.astro` (one component, one `variant`
prop). Forwarded through `PublicRoutePage.astro` (`footerVariant`) and
`CheckoutShell.astro` (hardcoded `payment`).

## Principle — two orthogonal axes

The footer answers two questions about a page, in this order:

1. **Journey stage — what is the user *doing* here?** This is the outer switch and
   it wins. Mid-transaction, identity, and post-conversion pages get a deliberately
   trimmed footer so the page's own job keeps priority.
2. **Site-map category — what *section* are they browsing?** For pages that are
   just evaluating/wayfinding, the footer's primary column matches the section, so
   the exits are relevant to where they are.

A page is in the Payments *category* and the `payment` *journey stage* at the same
time — journey stage decides the footer, category only chooses the primary column
when the page is a full-grid wayfinding page. Category never overrides journey.

## Decision rule — picking a footer for a new page

```
Is the page mid-task or a confirmation?
  ├─ checkout / cart / paid-product offer …… variant="payment"
  ├─ auth / account / identity flow ………… variant="minimal"   (alias: "account")
  └─ post-conversion thank-you / confirmed … variant="next-step" (+ ctaHref/ctaLabel)

Else — is it a single-action campaign lander?
  ├─ free tool / quiz / estimator ………… variant="tools"     (focused)
  └─ funnel lander (booking/VSL/webinar) … variant="funnels"   (focused)

Else it's a wayfinding page — pick by site-map category:
  ├─ Core / Home ………………………… variant="core"   (alias: "full", the default)
  ├─ Niches ……………………………… variant="niches"
  ├─ Product reference ………………… variant="product"
  ├─ Company & support ………………… variant="company"
  └─ Legal / utility …………………… variant="legal"
```

## Variant catalog (10)

Three footer **shapes** back the ten variants:

**GRID** — brand statement + "Send inquiry" CTA, a category **primary column**,
then the constant **Legal** + **Get-in-touch** spine. Full wayfinding.

| Variant | Primary column | For |
| --- | --- | --- |
| `core` (alias `full`, default) | **Explore** (features/services/niches/pricing/docs/integrations/tools/webinar/vsl/case-studies/about) | Core-site + home |
| `niches` | **Niches** (All niches + first 6 from `niches.ts`) | Niche pages |
| `product` | **Product** (gallery/docs/integrations/API/tools/hostname) | Product-reference pages |
| `company` | **Company** (about/careers/press/community/changelog/case-studies) | Company & support pages |
| `legal` | **Explore** (same column as `core`; distinct name for intent + future divergence) | Legal / utility pages |

**FOCUSED** — brand blurb + **one** category cross-link column + the bottom legal
bar (inline Privacy/Terms/Cookies). No full spine — lighter chrome so the lander's
own CTA keeps priority.

| Variant | Cross-link column | For |
| --- | --- | --- |
| `tools` | **More free tools** (other quizzes + estimators) | Tools & calculators landers |
| `funnels` | **More free resources** (training / VSL / booking / tools) | Funnel landers |

**JOURNEY** (unchanged from 2026-06-23) — trimmed for focus.

| Variant | Contents | For |
| --- | --- | --- |
| `payment` | trimmed grid: short Explore + **Payments** column + Legal + Get-in-touch + PCI/Square line | checkout / conversion |
| `minimal` (alias `account`) | legal bar only (Privacy/Terms/Cookies + copyright) | auth / account |
| `next-step` | brand + one forward CTA (`ctaHref`/`ctaLabel`) + legal bar | post-conversion |

## The constant spine

Every **grid** footer (and, trimmed, `payment`) carries two fixed columns so legal
coverage and contact never depend on the category:

- **Legal** — Privacy · Terms · Cookies · Security · Contact · Site map
- **Get in touch** — Help · Send inquiry · Status · hello@leadcaravan.com

`Help` and `Status` live here permanently, so the `company` primary column does
**not** repeat them. Focused/minimal/next-step footers drop the spine and instead
show inline Privacy/Terms/Cookies in the bottom bar.

## Complete page → variant map (verified against source, 2026-07-10)

| Variant | Pages |
| --- | --- |
| `core` | index · features · services · pricing · case-studies · about · contact · templates/* (noindex) |
| `niches` | niches/index · niches/[slug] |
| `product` | products · docs · api · integrations-marketplace · site-preview/[shareToken] |
| `company` | help · status · changelog · careers · press · community |
| `legal` | privacy · terms · cookies · security · site-map · 404 |
| `tools` | tools · quiz/readiness · quiz/package-fit · quiz/niche-fit · estimate/roi · estimate/quote · estimate/cost-per-lead |
| `funnels` | booking · vsl · webinar |
| `payment` | checkout · checkout_test · cart · launch-kit · launch-kit/access · checkout-deposit · checkout-packages · checkout-custom · checkout-launch-kit *(last four via `CheckoutShell`)* |
| `minimal` | login · sign-in · create-account · forgot-password · reset-password · verify-email · confirm-email · onboarding · auth/callback · custom-hostname · shopify/editions/winter2026 |
| `next-step` | checkout/success · booking/confirmed · vsl/thank-you · webinar/confirmed · webinar/watch |

## Source of truth & maintenance

- **Primary-column link data** is inline in `SiteFooter.astro` (`CATEGORY_COLUMN`
  map + `EXPLORE_COLUMN`). The `niches` column derives from `src/data/niches.ts`.
- **Shape membership** is the `GRID_VARIANTS` / `FOCUSED_VARIANTS` arrays in
  `SiteFooter.astro`. The `PublicRoutePage.astro` `footerVariant` type must list
  every variant name.
- **The exhaustive index** users browse is `src/pages/site-map.astro`; the XML
  crawl index is `public/sitemap.xml`. Both are separate from the footer and only
  list public pages — keep them in sync by hand when routes change.
- **To add a category footer:** add its column to `CATEGORY_COLUMN`, add the name
  to `GRID_VARIANTS` (or `FOCUSED_VARIANTS`) and the `PublicRoutePage` type, then
  point the pages at it. `full`→`core` and `account`→`minimal` aliases keep old
  call sites working.
- **CSS:** `.footer-grid` (auto-fit spine grid) + `.footer-grid-focused`
  (brand-weighted 2-column) in `public/styles.css`.

## Decisions (resolved 2026-07-10)

*All four open items from this spec were actioned/decided — see
`.agents/Scrolls/checklists/leadcaravan-footer-strategy-checklist-2026-07-10.md`.*

- **✅ `checkout/success` → `next-step`.** Was on the `core` marketing footer;
  now renders the post-conversion footer (`footerVariant="next-step"`, "Back to
  home" CTA), consistent with the other confirmation pages.
- **✅ Kept `custom-hostname` and `shopify/editions/winter2026` on `minimal`.**
  Both are journey-focused (mid-task tenant flow / single-action seasonal lander),
  not wayfinding — `product`/`funnels` cross-links wouldn't serve either. Revisit
  only if either becomes an evergreen wayfinding page.
- **✅ Kept landers on the focused (1-column) footer.** It already surfaces
  category-relevant cross-links without a full exit grid, preserving the
  conversion-focus stance; no current SEO signal justifies grid shape. Revisit if
  cross-link SEO is later prioritized over focus.
- **✅ Fixed the stale `theme-toggle.test.ts`.** It asserted a literal
  `<ThemeToggle />` in each checkout surface — false since the 2026-06-23 header
  de-dup (they render it via `SiteHeader`). Repointed at `SiteHeader` + a
  "renders SiteHeader" check per surface; the site suite is now 41/41 green.

---

# History & rationale (2026-06-23 analysis + implementation logs)

*Everything below is preserved as the original analysis and dated change logs.
The spec above supersedes it for the current footer behavior.*

## TL;DR — the two real findings

The footer was **already context-aware** (`PaymentFooter` swapped in on checkout
routes). The header was **not**, and chrome was **duplicated** rather than
parameterized. Two problems, not one:

1. **Duplication, not a nav leak.** A closer read corrected the first-pass
   assumption: `checkout.astro` / `launch-kit.astro` did **not** carry the full
   marketing nav — their inline `<header>` was already a single contextual link
   (e.g. "Make a payment") + theme + login. The real issue was that this
   single-link header was **hand-copied across 9 surfaces** (`checkout`,
   `checkout_test`, `launch-kit`, `launch-kit/access`, `vsl/thank-you`,
   `webinar/confirmed`, `webinar/watch`, `booking/confirmed`, and
   `CheckoutShell.astro`) — guaranteed drift.
2. **Genuinely-wrong full nav on focus pages.** The pages that *did* render the
   full marketing nav when they shouldn't were the **campaign landers**
   (`vsl`, `webinar`, `booking`, `quiz/*`, `estimate/*`) and the **auth/account**
   pages (`login`, `onboarding`, `create-account`, `forgot-password`, plus the
   `sign-in` / `reset-password` / `verify-email` / `confirm-email` /
   `auth/callback` / `custom-hostname` routes via `PublicRoutePage`). Full
   wayfinding competes with the single action on a lander and is noise during an
   identity flow.

There were **three competing chrome sources**: `SiteHeader`/`SiteFooter` direct,
the `PublicRoutePage` wrapper, and the 9 inline `<header>` copies.

- **Resolution:** collapse to **one parameterized `SiteHeader` + one
  `SiteFooter`** taking a `variant` prop. No `CheckoutHeader.astro` — that would
  be a fourth source and deepen the duplication.

---

## The variant model

### Header variants

| Variant | Contents | Why |
| --- | --- | --- |
| `full` | Logo + full nav links + ThemeToggle + Login button (today's `SiteHeader`) | User is evaluating; maximize wayfinding. |
| `minimal` | Logo only (links home) + ThemeToggle. **No nav.** | User is mid-task (paying, authing). Remove exit ramps. |
| `focused` | Logo + **one** primary CTA, no nav links | Campaign landers: nav competes with the single action. |

`checkout` is just `minimal` **+ a "Secure checkout 🔒 Square" trust line** — a
sub-flag of `minimal`, not its own component.

### Footer variants

| Variant | Contents | Why |
| --- | --- | --- |
| `full` | Today's `SiteFooter` (Explore / Legal / Get-in-touch + statement + CTA) | Evaluation/legal pages; full wayfinding. |
| `payment` | Today's `PaymentFooter` (trimmed + payment-path links + Square line) | Checkout/conversion. |
| `minimal` | Brand + legal links (Privacy/Terms/Cookies) + copyright only | Auth & focused landers; legal coverage without distraction. |
| `next-step` | Brand + 1–2 "what's next" links + legal line | Post-conversion thank-you/confirmation pages. |

> `minimal` and `next-step` are **new** footer variants. `full` = existing
> `SiteFooter`; `payment` = existing `PaymentFooter`. Fold all four behind the
> `variant` prop on a single `SiteFooter` rather than keeping separate files.

---

## Buckets → every page assigned

### 1. Evaluation / marketing — `header: full`, `footer: full`
The buyer is comparing and researching; give maximum navigation.

`index` · `services` · `niches/index` · `niches/[slug]` · `products` ·
`pricing` · `tools` · `features` · `docs` · `case-studies` · `about` ·
`contact` · `api` · `integrations-marketplace` · `community` · `careers` ·
`press` · `changelog` · `help` · `projects/integrated-factoring`

### 2. Conversion / checkout — `header: minimal (checkout)`, `footer: payment`
Single job: complete the transaction. **No marketing nav.**

`checkout` ⚠️ *(today: full nav — fix)* · `checkout-deposit` ·
`checkout-packages` · `checkout-custom` · `checkout-launch-kit` ·
`launch-kit` ⚠️ *(today: full nav — fix)* · `launch-kit/access` ·
`cart` · `checkout_test` *(noindex)*

### 3. Auth / account — `header: minimal`, `footer: minimal`
User is transacting with their identity; already `noindex`. Strip nav so they
finish the auth step (or return home via the logo).

`login` ⚠️ *(today: full SiteHeader)* · `sign-in` · `create-account` ·
`forgot-password` · `reset-password` · `verify-email` · `confirm-email` ·
`onboarding` ⚠️ *(today: full SiteHeader)* · `auth/callback` · `custom-hostname`

### 4. Campaign landers — `header: focused`, `footer: minimal`
Paid/social traffic with one action. Logo + single CTA only; full nav splits
attention.

`vsl` ⚠️ *(today: full SiteHeader)* · `webinar` ⚠️ *(today: full SiteHeader)* ·
`booking` · `quiz/niche-fit` · `quiz/package-fit` · `quiz/readiness` ·
`estimate/roi` · `estimate/quote` · `estimate/cost-per-lead` ·
`shopify/editions/winter2026`

### 5. Post-conversion — `header: minimal`, `footer: next-step`
They converted; orient them to the next step, don't re-pitch.

`checkout/success` · `vsl/thank-you` · `webinar/confirmed` · `webinar/watch` ·
`booking/confirmed`

### 6. Legal / utility — `footer: full`, `header: full` (optional `minimal`)
Reference pages reached from the footer; keep full footer for cross-linking.

`privacy` · `terms` · `cookies` · `security` · `status` · `site-map` · `404` ·
`templates/[slug]` *(noindex placeholder)* · `site-preview/[shareToken]` *(noindex)*

---

## Current state vs target (the mismatches to fix)

| Page(s) | Today | Target | Issue |
| --- | --- | --- | --- |
| `checkout`, `launch-kit` | inline full nav header | `minimal` (checkout) | **Conversion leak — top priority** |
| `login`, `onboarding` | full `SiteHeader` | `minimal` | Marketing nav during auth |
| `vsl`, `webinar` | full `SiteHeader` | `focused` | Nav competes with the single CTA |
| `vsl/thank-you`, `webinar/confirmed`, `webinar/watch`, `booking/confirmed` | inline header | `minimal` + `next-step` footer | Duplicated chrome; no next-step guidance |
| 8 inline-`<header>` pages | hand-copied header | one parameterized `SiteHeader` | 3 chrome sources → drift risk |

Everything in Bucket 1 already matches target and needs no change.

---

## Implementation plan (if approved as a follow-up)

1. **Parameterize `SiteHeader.astro`** — add `variant: "full" | "minimal" | "focused"`
   (+ optional `secure` flag and `cta` for focused). Default `full` so existing
   pages are unchanged.
2. **Parameterize `SiteFooter.astro`** — add `variant: "full" | "payment" | "minimal" | "next-step"`;
   migrate `PaymentFooter` content into the `payment` branch, then delete
   `PaymentFooter.astro` (and update `payment-footer.test.ts`).
3. **Replace the 8 inline `<header>` blocks** with `<SiteHeader variant=… />`.
4. **Pass the right variant per bucket** — mechanical edit across the ~25
   non-Bucket-1 pages, using the table above.
5. **Verify:** `bun run lint && bun run check-types` in the site, plus
   `astro build` (note: `webinar.astro` has a known build-breaking
   `REGISTER_HREF` issue tracked separately — confirm before relying on a green
   build), and a manual pass on one page per bucket.

**Estimate:** Moderate (~60–100k tokens), Short wall-clock (one site build).
Risk is low and additive — variant props default to today's behavior.

---

## What was implemented (2026-06-23)

**Components**
- `SiteHeader.astro` — added `variant: "full" | "focused" | "minimal"` (default
  `full`), plus `cta` (focused single link), `login` (toggle the Login button;
  off by default on `minimal`), and `secondary` (override the trailing action,
  e.g. checkout-launch-kit's "Need help?" link).
- `SiteFooter.astro` — added `variant: "full" | "payment" | "minimal" |
  "next-step"` (default `full`), plus `ctaHref` / `ctaLabel` for the next-step
  forward action. The old `PaymentFooter.astro` content now lives in the
  `payment` branch.
- `PaymentFooter.astro` — **deleted**; folded into `SiteFooter` payment variant.
- `PublicRoutePage.astro` — forwards `headerVariant` / `headerCta` /
  `footerVariant` / `footerCtaHref` / `footerCtaLabel` to the shared components.
- `CheckoutShell.astro` — its inline header + `PaymentFooter` swapped for
  `<SiteHeader variant="focused" …>` + `<SiteFooter variant="payment" />`.
- `public/styles.css` — added `.footer-legal-links` styling for the inline legal
  links in the minimal / next-step footers.
- `payment-footer.test.ts` — updated to assert the payment content/usage against
  `SiteFooter variant="payment"` instead of the deleted component.

**Pages rewired**
- 9 inline single-link headers (8 pages + `CheckoutShell`) → `SiteHeader
  variant="focused"` (zero visual change; pure de-duplication).
- Checkout surfaces (`checkout`, `checkout_test`, `launch-kit`,
  `launch-kit/access`, + the 4 `CheckoutShell` pages, `cart`) → focused/minimal
  header + `payment` footer.
- Auth/account (`login`, `onboarding`, `create-account`, `forgot-password`,
  `sign-in`, `reset-password`, `verify-email`, `confirm-email`, `auth/callback`,
  `custom-hostname`) → `minimal` header + `minimal` footer.
- Campaign landers (`vsl`, `webinar`, `booking`, `quiz/*`, `estimate/*`,
  `shopify/editions/winter2026`) → `focused` header + `minimal` footer.
- Post-conversion (`vsl/thank-you`, `webinar/confirmed`, `webinar/watch`,
  `booking/confirmed`) → `focused` header + `next-step` footer (Back to home).

**Notes / deferred**
- The `secure` checkout trust badge floated in the original variant table was
  **not** added — checkout bodies already carry Square assurances, and it would
  have required new CSS. Easy follow-up if wanted.
- Lander focused headers were left **without** a per-page `cta` (logo + theme +
  login), since the conversion CTA already lives in the page body. Add `cta=` per
  lander if a header-level action is wanted.
- The `webinar.astro` `REGISTER_HREF` build-break noted earlier is **no longer
  present** in the file.

---

## Update 2026-07-10 — footer per site-map category (IMPLEMENTED)

The 2026-06-23 footer keyed chrome to **journey stage** (full / payment / minimal
/ next-step). This update adds a second axis — the **site-map category** the page
belongs to — so the footer's wayfinding content matches the section the visitor
is browsing. The two axes are orthogonal and journey stage stays the outer
switch: a checkout page is in the Payments *category* but still renders the
trimmed `payment` footer.

**Component (`SiteFooter.astro`)** — the `variant` prop gained category values on
top of the journey ones. `full` now aliases to `core`; `account` aliases to
`minimal`. Two footer shapes back them:

| Shape | Variants | Layout |
| --- | --- | --- |
| **grid** | `core`, `niches`, `product`, `company`, `legal` | brand statement + CTA, a **category-specific primary column**, then the constant Legal + Get-in-touch spine |
| **focused** | `tools`, `funnels` | brand blurb + **one category cross-link column** + legal bar — lighter chrome so the lander's own CTA keeps priority |
| journey (unchanged) | `payment`, `minimal`, `next-step` | as 2026-06-23 |

Primary column per category: `core`/`legal` → **Explore** (broad wayfinding);
`niches` → **Niches** (gallery + first 6 niches); `product` → **Product**
(gallery / docs / integrations / API / tools / hostname); `company` → **Company**
(about / careers / press / community / changelog / case-studies); `tools` →
**More free tools** (the other quizzes + estimators); `funnels` → **More free
resources** (training / VSL / booking / tools). `Help` and `Status` stay in the
constant Get-in-touch spine, so `company` doesn't duplicate them.

**Pages rewired (29)** — niches×2 → `niches`; products/docs/api/integrations/
site-preview → `product`; help/status/changelog/careers/press/community →
`company`; privacy/terms/cookies/security/site-map/404 → `legal`; tools + quiz/* +
estimate/* → `tools`; booking/vsl/webinar → `funnels`. Core, checkout (`payment`),
auth (`minimal`), and post-conversion (`next-step`) pages keep their journey
variant. `PublicRoutePage.astro`'s `footerVariant` type was widened to match.

**CSS** — added `.footer-grid-focused` (brand-weighted 2-column) in `styles.css`.

**Verify** — `bun run build` green (104 pages); `payment-footer.test.ts` passes.
Built-HTML spot check confirms the right primary column per category. (An
unrelated pre-existing failure in `theme-toggle.test.ts` — it asserts a literal
`ThemeToggle` string in `CheckoutShell.astro`, which renders the toggle via
`SiteHeader` — was red before this change and is untouched by it.)

**Notes / deferred**
- Scope was **full-footer + lander categories**; the transactional categories
  (Payments → `payment`, Account handoff → `minimal`) intentionally keep their
  trimmed journey footer rather than a grid, preserving conversion/auth focus.
- `custom-hostname` and `shopify/editions/winter2026` sit in the Product-reference
  site-map group but stay on `minimal` — they're a tenant flow and a seasonal
  lander, so journey focus wins over category. Move to `product`/`funnels` if that
  ever changes.

---

# Proposed roadmap — site-wide header/footer improvements (PARTIALLY IMPLEMENTED — 2026-07-10)

> **Status (updated 2026-07-10, 28-agent workflow): PARTIALLY SHIPPED.** P0 is
> **decided — Option A** (native `<details>`/`<summary>` disclosure menu, zero JS).
> **Shipped:** P1 mobile disclosure menu (`full`/`niche` headers, shown <52rem,
> `NAV_LINKS` + `aria-current` + `aria-label="Menu"` + `:focus-visible`); P2
> resolver (`src/lib/chrome.ts` — `PageKind` union + `PAGE_CHROME` + `resolveChrome`,
> `chrome.test.ts`, and `PublicRoutePage.astro` now accepts a `pageKind` prop); P3
> pages moved onto `resolveChrome` **inline** (not the single-wrapper consolidation
> originally specced); P5 footer `variant="sitemap"` (used by `site-map.astro`).
> Build/tests green (104 pages; 55 tests pass). **Still open:** P2 resolver omits
> the `product` bucket (5 pages still hardcode `footerVariant="product"`); P3
> consolidation goal unmet (chrome still wired per-page); P4 consistency audit
> unrun — confirmed header desyncs on `tools.astro` (`full` vs prescribed `focused`)
> and `checkout/success.astro` (defaults to `full`), plus 9 landers whose rendered
> footer variant changed vs prior with no test guard; P6 a11y deferred, including a
> **confirmed** dark-mode contrast fail (property-finance niche checkmark icon
> `--color-blue-700` ≈ 2.64:1 vs WCAG 1.4.11's 3:1) and the un-run responsive
> eyeball. Full item-by-item disposition + verbatim build gate:
> `.agents/Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md`.
> The original proposal text below is preserved unchanged as history/rationale.
> The spec earlier in this doc (and the code) remains the source of truth for live
> behavior. One item — reversing the "no hamburger" rule — was the **decision that
> needed sign-off** (resolved: Option A; see P1).

## Where the chrome stands today (grounded audit)

The system is mature on the axes it was designed for — journey stage (header:
`full`/`focused`/`minimal`; footer: `payment`/`minimal`/`next-step`) and site-map
category (footer grid/focused columns) — and category accent is auto-classified,
so every page gets a coherent desktop treatment. Current usage across the site:

| Page bucket | Header | Footer |
| --- | --- | --- |
| Home | `full` | `home` |
| Core / wayfinding (services, pricing, about, case-studies, niches hub, products, docs, api, integrations, site-preview) | `full` | `core` / `niches` / `product` |
| Niche landing (`/niches/[slug]`) | `full` + `niche=` eyebrow/accent | `niches` |
| Company & support (help, status, changelog, careers, press, community) | `full` | `company` |
| Legal / utility (privacy, terms, cookies, security, site-map, 404) | `full` | `legal` |
| Tools / quizzes / estimators | `focused` | `tools` |
| Funnel landers (vsl, webinar, booking) | `focused` | `funnels` |
| Checkout / payment | `focused` + `cta` | `payment` |
| Auth / account (9 pages) | `minimal` | `minimal` |
| Post-conversion (thank-you / confirmed / watch) | `focused` | `next-step` |

Two whole-site weaknesses fall out of this audit — they are the two pillars of
this roadmap:

- **A. There is no mobile/tablet-portrait navigation, anywhere.** Below **52rem**
  the header hides its nav links (`.site-nav-links { display:none }`) and there is
  **no hamburger, by deliberate design** ("no hamburger JS to maintain"). On
  iPad-portrait (768px) and phones, the only site nav is **scrolling to the
  footer.** The current strategy has *no mobile-nav story at all* — it relies
  entirely on the footer. On long pages that's a real cost, and it is the same on
  every non-`minimal` page.
- **B. The page-bucket → (header, footer) mapping is doctrine but unenforced.**
  The table above is exactly the mapping this doc prescribes, yet **36 of ~63
  pages hand-wire `<SiteHeader …>` + `<SiteFooter …>` inline** in `BaseLayout`
  (only 4 route pages go through `PublicRoutePage.astro`; checkout through
  `CheckoutShell.astro`). Nothing stops a new page from pairing, say, a `focused`
  header with a `core` footer. The mapping isn't *missing* — it's *unenforced*.

## Prioritized plan

| P | Improvement | Weakness | Impact | Effort | Needs sign-off? |
| --- | --- | --- | --- | --- | --- |
| **P1** | Mobile nav for `full`/`niche` headers | A | **High** | Med | **Yes — rule reversal** |
| **P2** | Codify the bucket→chrome mapping in one resolver | B | **High** | Med | No |
| **P3** | Consolidate the 36 hand-wired pages onto the resolver | B | Med | Med | No |
| **P4** | Consistency audit against the mapping | B | Med | Small | No |
| **P5** | Kill footer↔body duplication on index-like pages | — | Med | Small | No |
| **P6** | Accessibility pass across all variants (gated by P1) | A | Med | Small | No |

### P1 — Mobile navigation (the one decision that needs sign-off)

**This is a tradeoff the team owns, not a defect.** The "no hamburger" rule was a
deliberate maintenance choice; its cost is A above. Three ways forward:

- **Option A — `<details>`/`<summary>` disclosure menu (recommended).** The rule's
  real concern is *JS maintenance burden* — and a native `<details>` menu adds
  **zero JS**, so it honors the rule literally while closing the gap. `<summary>`
  is the menu button; the open panel lists `NAV_LINKS`. Reveal it only where the
  header actually has nav — i.e. **`full` and `niche` variants**, hidden ≥52rem
  (desktop keeps the inline nav), shown <52rem in place of the vanished links.
  `focused`/`minimal` headers (landers, checkout, auth) stay nav-less by design,
  so they get no menu — this targets the gap exactly where it hurts and respects
  the variant architecture.
- **Option B — small JS drawer.** More control (slide-in, backdrop, body-scroll
  lock) but reverses the no-JS stance and adds ~40 lines to `app.js`. Only worth
  it if the disclosure feels too plain.
- **Option C — do nothing / status quo.** Keep footer-only wayfinding. Legitimate
  if mobile analytics show footer nav is enough; documents the accepted cost.

> **A11y is the gate, not an afterthought (see the repo `accessibility` skill —
> lint does *not* catch keyboard/focus/SR flow).** `<details>` is accessible by
> default but NOT free: the `<summary>` needs an accessible name (`aria-label="Menu"`),
> `focus-visible` styling, and Esc-to-close / click-outside are **not native** (add
> the ~10 lines if wanted, or accept tap-summary-to-close). Ship P1 with this
> checklist, not after.

**Nuance that strengthens the case:** the 9 auth/`minimal` pages have a `minimal`
footer *and* would have no menu, so mobile users there have near-zero wayfinding —
but that's **intentional dead-end focus** (identity flows), so leaving them alone
is correct, not a miss.

**Bonus:** a mobile menu also dissolves the **832–980px dead zone** (where nav is
gone but grids are still multi-column) — there's always a menu, so the exact
collapse point stops mattering.

### P2 — Codify the mapping in one resolver

Turn the audit table into a single `pageKind` → `{ headerVariant, headerProps,
footerVariant }` map (a small `chrome.ts` beside the components). A page declares
intent once — `pageKind="funnel-lander"` — and the header/footer **cannot desync**.
This is the most durable whole-site improvement: it converts prose doctrine into
enforced code and makes new pages correct by construction.

### P3 — Consolidate hand-wired pages

Migrate the 36 pages that inline `<SiteHeader>`+`<SiteFooter>` onto
`PublicRoutePage.astro` (or a thin shared layout) driven by P2's resolver, so the
chrome is wired in exactly one place. Do it in bucket-sized batches (core, then
company, then legal, …) with a build between each.

### P4 — Consistency audit (action, not claims)

Once P2 exists, mechanically diff every page's actual `(header, footer)` pair
against the resolver's expected pair and reconcile the mismatches. Candidates to
*check* (not assert): `contact` (rendered `full`/wayfinding but functionally a
lead funnel), `sign-in` vs `login` duplication, `404`. Treat as a checklist, not
a verdict.

### P5 — De-duplicate footer vs body on index pages

Some pages get a full grid footer that reprints links their own body already
lists — most acutely `/site-map` (its body *is* the index). See the companion
[`leadcarvan-sitemap-header-footer-report.md`](./leadcarvan-sitemap-header-footer-report.md)
for the `variant="sitemap"` proposal; apply the same "does the footer duplicate
the body?" test to `404` and any future index-like page.

### P6 — Accessibility pass (gated by P1)

With a mobile menu in play, run one WCAG pass across all variants: focus order
in/out of the menu, `aria-expanded`/`aria-current` correctness, skip-link target,
accent-on-surface contrast in both themes. Use the repo `accessibility` skill;
don't trust `lint:apps:a11y` to cover keyboard/focus/SR flow (it doesn't).

## Suggested sequence

1. **Decide P1** (sign-off on the rule reversal — recommend Option A). *Gate.*
2. Ship **P2 + P3** together (resolver + consolidate) — the systemic pillar; no
   sign-off needed. Build + existing `route-parity.test.ts` / `payment-footer.test.ts`
   after each batch.
3. Ship **P1** (mobile disclosure menu) on the now-consolidated header, with the
   a11y checklist.
4. **P4 + P5 + P6** as cleanup, then update this doc's Status line and fold the
   mapping table into the live spec.

**Verify (all phases):** `bun run --cwd sites/leadcarvan build`; run the
`sites/leadcarvan/src/*.test.ts` suites; eyeball at **640 / 768 / 832 / 980 /
1280px** — confirm the mobile menu appears only on `full`/`niche` <52rem, no
`focused`/`minimal` page grew a menu, and no desktop regression. Screenshot pass
optional given the CSS-derived breakpoints (mind the known localhost/sandbox
friction on this host).

**Est. size:** P1 ≈ small (a `<details>` block in `SiteHeader.astro` + ~30 lines
CSS). P2 ≈ small (one map file). P3 ≈ medium (mechanical, 36 files, batched).
P4–P6 ≈ small each.
