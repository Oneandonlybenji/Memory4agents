# Lead Caravan — Footer Index

Reviewed: 2026-06-26 · Source: `sites/leadcarvan/src`

The Lead Caravan microsite ships **one footer component with four journey-keyed
variants**, consumed either directly or through two wrapper components. A
separate set of **per-niche template footers** lives in the demo template kits and
is *not* part of the live site chrome. Every one of the 63 `.astro` pages is
accounted for below.

---

## 1. Live site footer — `src/components/SiteFooter.astro`

One component, four variants keyed to where the user is in the journey. Defaults
to `full`. The legal bar (copyright + Back-to-top) renders on **all** variants;
the grid only renders for `full` / `payment`.

| Variant | Purpose | What renders |
| --- | --- | --- |
| `full` (default) | Evaluation / marketing / legal pages | Full grid (Brand+statement+CTA / Explore / Legal / Get-in-touch) + legal bar |
| `payment` | Checkout / conversion | Trimmed grid + **Payments** column + Square processing line (was `PaymentFooter.astro`) |
| `minimal` | Auth + campaign landers | Legal bar only (Privacy / Terms / Cookies + copyright), no exit-link grid |
| `next-step` | Post-conversion thank-you / confirmation | Brand + one optional forward CTA (`ctaHref` / `ctaLabel`) + legal bar |

### Wrappers that forward the variant
- **`src/components/PublicRoutePage.astro`** — generic page shell. Renders
  `<SiteFooter variant={footerVariant} ctaHref={footerCtaHref} ctaLabel={footerCtaLabel} />`.
  Default `footerVariant="full"`.
- **`src/components/CheckoutShell.astro`** — checkout shell. Hardcodes
  `<SiteFooter variant="payment" />`.

---

## 2. Page → variant map (63 pages)

### `full` (30 pages)
Direct `<SiteFooter />`:
`index`, `about`, `case-studies`, `404`, `products`, `tools`, `services`,
`pricing`, `contact`, `privacy`, `terms`, `cookies`, `site-map`,
`projects/integrated-factoring`, `niches/index`, `niches/[slug]` *(16)*

Via `PublicRoutePage` (default, no override):
`careers`, `security`, `press`, `help`, `features`, `changelog`, `api`, `docs`,
`community`, `integrations-marketplace`, `status`, `templates/[slug]`,
`site-preview/[shareToken]`, `checkout/success` *(14)*

> Note: `checkout/success.astro` is a thank-you page but inherits the `full`
> default — candidate for `next-step` if a forward CTA is wanted.

### `minimal` (20 pages)
Direct `<SiteFooter variant="minimal" />`:
`webinar`, `forgot-password`, `login`, `create-account`, `onboarding`, `booking`,
`vsl`, `quiz/readiness`, `quiz/package-fit`, `quiz/niche-fit`, `estimate/roi`,
`estimate/quote`, `estimate/cost-per-lead` *(13)*

Via `PublicRoutePage footerVariant="minimal"`:
`sign-in`, `reset-password`, `confirm-email`, `verify-email`, `custom-hostname`,
`auth/callback`, `shopify/editions/winter2026` *(7)*

### `payment` (9 pages)
Direct `<SiteFooter variant="payment" />`:
`checkout`, `checkout_test`, `launch-kit`, `launch-kit/access` *(4)*

Via `CheckoutShell` (hardcoded payment):
`checkout-deposit`, `checkout-packages`, `checkout-custom`, `checkout-launch-kit` *(4)*

Via `PublicRoutePage footerVariant="payment"`:
`cart` *(1)*

### `next-step` (4 pages)
Direct `<SiteFooter variant="next-step" ctaHref="/" ctaLabel="Back to home" />`:
`webinar/watch`, `webinar/confirmed`, `vsl/thank-you`, `booking/confirmed` *(4)*

**Totals:** full 30 · minimal 20 · payment 9 · next-step 4 = **63 pages** ✓

---

## 3. Template footers (demo kits — NOT live site chrome)

Separate React `Footer.tsx` components, one per niche template under
`sites/leadcarvan/templates/Template - <Niche>/src/app/components/`. They are
self-contained (own brand, social icons, 4-column grid via Tailwind/CSS vars,
`companyName` + `legalDisclaimer` props) and unrelated to `SiteFooter.astro`.

| Template | File |
| --- | --- |
| Solar | `Template - Solar/src/app/components/Footer.tsx` |
| Plumbing | `Template - Plumbing/src/app/components/Footer.tsx` |
| Electrician | `Template - Electrician/src/app/components/Footer.tsx` |
| Landscaping | `Template - Landscaping/src/app/components/Footer.tsx` |
| M&A | `Template - M&A/src/app/components/Footer.tsx` |
| Real Estate | `Template - Real Estate/src/app/components/Footer.tsx` |

> Other template dirs (Cabinet Maker, Digital Product, HVAC, Roofing, Supplement,
> Integrated Factoring) have no standalone `Footer.tsx`.

---

## 4. Notes / drift

- `SiteFooter.astro:3` references
  `.agents/reports/frontend-and-design/leadcarvan-header-footer-strategy.md` —
  **that file does not exist** (doc drift). This index is the current reference.
- `payment` variant absorbed the old `PaymentFooter.astro` (per the component
  header comment). No standalone PaymentFooter remains.
- See also the header counterpart and the variant strategy in repo memory
  (`leadcarvan-header-footer-variants`).
