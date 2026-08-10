# Lead Caravan — Design Upgrade Index

**Audited:** 2026-06-20 · **Method:** `hallmark audit` (structural + visual anti-pattern scan)
**Target:** `sites/leadcarvan` (Astro 5 static microsite, **41 routes** under `src/pages/`)
**Scope:** Design only. No code changed. Severity: `critical` (ships as slop / structural sameness) · `major` (reads AI-generated) · `minor` (taste).
**Implementation status (2026-06-20):** Executed as a checklist — `.agents/Scrolls/checklists/LEADCARVAN_DESIGN_UPGRADES.md`. **All of Part 1 (system) + Part 2 (template variant)** and the high-value Part 3 items (pricing featured tier + table, services pipeline, case-studies empty state, legal typography, onboarding steps, 404, index CTA) are **done and build-verified** (41 pages green). Backend-coupled checkout items and a few polish items are **deliberately deferred with rationale** in the checklist (not faked). See that file for per-item status.

**Method & limits:** Static read of the design system (`tokens.css`, `styles.css`), shared chrome, the shared template, and all 21 custom/template page sources — *not* the rendered browser output, so rhythm/spacing-in-practice and runtime states are inferred from markup + CSS, not seen. The industry mini-apps under `sites/leadcarvan/templates/` (Roofing/Solar/HVAC React demos) are **out of scope** — they're separate showcase builds, not the marketing site.

---

## How the site is built (so fixes land in the right place)

- **One stylesheet drives everything:** `public/tokens.css` (419 lines) + `public/styles.css` (3,453 lines). Almost every upgrade below is a *system* change — fix it once in CSS and it propagates to all pages.
- **Two shared chrome components:** `SiteHeader.astro`, `SiteFooter.astro`.
- **One shared body template:** `PublicRoutePage.astro` renders **21 of 41 routes** (api, careers, cart, changelog, community, docs, features, help, integrations-marketplace, press, security, status, `shopify/editions/winter2026`, + the email/auth/share stubs). They are **structurally identical**: eyebrow → h1 → subheadline → 2 paragraphs → card grid → 2 buttons.
- **20 custom pages:** index, pricing, about, services, contact, case-studies, login, forgot-password, create-account, onboarding, the 5 checkout flows, privacy/terms/cookies, site-map, 404.

**The single highest-leverage move:** the system-level fixes in Part 1 touch ~5 files and lift every page. Do those before per-page work.

---

# Part 1 — System-level upgrades (fix once, lifts all 40 pages)

| # | Tell | Severity | Where | Fix |
|---|------|----------|-------|-----|
| S1 | **Typography monoculture** — one font (Inter) carries display, body, and UI. No pairing = the most common "this was generated" signal. | major | `tokens.css:130`, `styles.css:372–395` | Add a **display face** for h1/h2 only (e.g. a tight grotesque or editorial serif via `@fontsource`), keep Inter for body/UI. One new `--font-display` token, two selector changes. |
| S2 | **Fake colour variety** — markup labels bars/cards `teal / cyan / blue / amber`, but every one of those tokens aliases to the *single* red accent (`--lead-auth-primary`). The page renders monochrome while pretending not to. | major | `tokens.css:197–226`, homepage pipeline bars `index.astro:102–106` | Either commit to a real **2nd accent** (give cyan/amber distinct hues) or rename the tokens honestly and lean into a disciplined mono-accent. Don't ship the gap between markup and render. |
| S3 | **Display type is undersized for a dark hero.** `--lead-type-display` is 3.55rem desktop and the headline sits left in a narrow column. Dark, premium sites carry the hero on type. | major | `styles.css:9`, `:380` | Push hero h1 to a `clamp(2.5rem, 6vw, 4.75rem)` and tighten tracking; let the homepage headline own the fold. |
| S4 | **Over-animated buttons (sheen sweep + gradient border + lift + glow).** Every `.button` — primary *and* secondary — runs a skewed shine sweep, animated gradient border, translateY, and coloured glow. The "shiny gradient button" is itself an AI tell; doubling it on secondary buttons reads as decoration, not hierarchy. | major | `styles.css:467–615` | Keep one expressive primary; make secondary a quiet outline/ghost button (no sheen, no glow). Restraint *is* the upgrade. |
| S5 | **Header has zero navigation.** `SiteHeader` is brand + theme toggle + Login only. A ~40-page marketing site with no top nav forces every journey through the footer. | major | `SiteHeader.astro:15–19` | Add a real primary nav (Services · Pricing · Case studies · About · Contact). Pick a non-default archetype — an inline group or a compact ⌘K-style pill — not the bare wordmark+button. |
| S6 | **Footer is the canonical 4-column link wall (Ft3)** — the single most-recognised templated-footer fingerprint. | minor | `SiteFooter.astro:7–62` | Restructure into a statement footer: one strong line of brand voice + a compact link set + the legal strip. Differentiate it from every other SaaS footer. |
| S7 | **Eyebrow tracking is off.** Uppercase eyebrows with `letter-spacing: 0` read cramped; uppercase wants positive tracking. | minor | `styles.css:363–370` | `letter-spacing: 0.08em` on `.eyebrow`. One line, every page benefits. |
| S8 | **Card-grid monotony** — `service-card` / `proof-card` / `plan-card` / `detail-card` are near-identical surfaces (gradient + sheen + hover lift) repeated on nearly every page. Structural sameness across the whole site. | critical | `styles.css` card blocks; used everywhere | Introduce **2–3 distinct section rhythms** (a stat/figure row, an editorial list, a split media block) so consecutive sections don't all resolve to "grid of equal cards." See per-page notes. |

---

# Part 2 — The shared template (`PublicRoutePage`) — fixes 20 pages at once

**Tell (critical, structural):** 20 pages render the exact same shape — eyebrow → h1 → subheadline → 2 paragraphs → grid of 3–4 equal cards → primary+secondary button. This is the textbook "AI template": centered-ish hero, equal feature cards, CTA. No asymmetry, no surprise, no per-page identity. `audit` flags identical macrostructure across a site as a critical finding.

**Where:** `src/components/PublicRoutePage.astro:67–107`

**Upgrades (in priority order):**
1. **Give the template 2–3 layout variants** (a `variant` prop): e.g. `list` (numbered editorial rows), `split` (copy left / supporting panel right), `stat` (figure-led). Pages pick the variant that fits their content instead of all defaulting to the card grid. — *critical*
2. **Vary card count & span.** Always-4-equal-cards is the tell. Allow a hero card + smaller supporting cards, or a 2-up asymmetric split. — *major*
3. **Many of these pages are placeholder-thin** (docs, api, changelog, status, security, help, community, press, careers, integrations-marketplace). They share copy depth *and* shape, so they feel like one page reskinned 12 times. Each needs either real content or a distinct treatment (e.g. `changelog` → timeline, `status` → status board, `docs` → doc index, `integrations` → logo/grid catalogue). — *major*

| Page | Quick distinct treatment to escape the template |
|------|--------------------------------------------------|
| `changelog` | Vertical timeline with dated entries, not cards |
| `status` | Live-style status board (component rows + state pills) |
| `docs` | Doc index / category list with search affordance |
| `integrations-marketplace` | Logo grid / filterable catalogue |
| `api` | Code-sample split layout (real `<pre>`, no fake chrome) |
| `careers` | Role list + culture statement, not 4 generic cards |
| `press` / `community` | Resource list + contact block |
| `security` | Trust-badge row + control checklist |
| `help` | Search bar + top-questions list |
| `shopify/editions/winter2026` | Seasonal ecommerce-acquisition landing — currently a plain template clone. As a campaign-referenced URL it should get a tailored ecommerce hero + the capture→campaign→lifecycle→review path as a visual, not 4 generic cards. |

---

# Part 3 — Custom pages, indexed

### Marketing & content

**`index.astro` (Homepage)** — *the strongest page; mostly polish*
- The richest layout (hero + 3D canvas, services, positioning split, proof ladder, CTA). Keep it.
- `minor` — Hero "metric/pipeline/checklist" visual cards are decorative and aria-hidden; the pipeline bars are the fake-colour issue (S2). Make them mean something or simplify.
- `major` — Three content sections (services / positioning / proof) all resolve to "3–4 equal cards." Apply S8: make one a stat row, one an editorial list.
- `minor` — Single hero CTA is good; consider a quiet secondary ("See pricing") for the considerers.

**`pricing.astro`** — *content-complete, design-flat*
- `major` — 4 equal tier cards + a featured flag is fine, but the **featured tier needs to physically break the grid** (scale up, lift, accent ring) — right now it's a class away from its neighbours.
- `minor` — Comparison `<table>` is plain; give it zebra rows, a sticky header, and accent on the recommended column.
- `minor` — FAQ reuses `proof-card`; an accordion would read more like a pricing page and save vertical space.

**`about.astro`** — follows the shared rhythm exactly (hero → plan-list → proof-grid → CTA).
- `major` — Structural clone of homepage's lower half. Differentiate: a founder/operator statement block or a process timeline instead of another proof-card trio.
- `minor` — Proof cards are text-only and talky; tighten copy, add a visual anchor.

**`services.astro`** — hero → 4 dense detail-cards → CTA.
- `major` — 4 checkmark-list cards are utilitarian. Consider a 4-step **connected** flow (capture → campaigns → lifecycle → measurement is literally a pipeline — show it as one).
- `minor` — Icon tiles + checkmark lists feel SaaS-generic; vary card sizes.

**`case-studies.astro`** — *deliberately empty; design should own that*
- `major` (content-shaped) — Verified: there are **no actual case studies** — by design. The page is a "proof standard" manifesto (no borrowed logos/quotes/invented figures; real cases appear as engagements complete). The stance is honest and good, but a visitor landing on "Case studies" still sees zero cases, which reads thin. Design *for* the empty state: a clearly-labelled "First verified case study lands here" placeholder card + the template a published case will follow, so the absence looks intentional, not unfinished. (Title already leans this way — "The proof standard your numbers will be held to".)
- `major` — Two sections separated only by DOM order, same proof-card design twice. Needs visual distinction.

**`contact.astro`** — *breaks the mold (good) but UX is dense*
- `major` — Two-stage flow (booking panel → 9-field lead form) has **no progress indication** and no field grouping. Add a 2-step indicator and group fields (About you / About your funnel).
- `minor` — Long optional form; use progressive disclosure or mark optional fields clearly.

**`site-map.astro`** — section-heading + 6 columns of link+description lists reusing `service-card` as a generic box.
- `minor` — Link lists in equal columns with uneven counts look ragged. Give each group an icon and a tighter card, or switch to a compact index layout.

### Auth flows

**`login.astro`** — split layout (form left, context panel right with launchpad preview + assurance grid).
- `major` — The context panel is decorative, not reassuring; the assurance grid (01/02/03) feels tacked on. Replace with genuine trust content (what happens after login, security posture).
- `minor` — Form uses h2 not h1, breaking the site's heading rhythm; fields are bare with no inline validation styling.

**`forgot-password.astro`** — split layout, single email field + 3-step route card.
- `minor` — Single-field form looks thin beside a full context panel; consider centering a single focused card instead of the split.
- `minor` — No inline validation feedback in markup.

**`create-account.astro` / `onboarding.astro`** — *near-duplicates*
- `major` — Both are passive handoff pages (eyebrow → h1 → subheadline → 2 buttons) that delegate to WA-AAS. They are visually indistinguishable from each other and from every template page. `onboarding` especially should show **onboarding progress / what's ahead**, not just two buttons.

**Template auth stubs** (`sign-in`, `confirm-email`, `verify-email`, `reset-password`) render through `PublicRoutePage` — bare hero + buttons. `minor` — These transactional moments deserve a focused single-card layout, not the marketing template.

### Checkout / commerce

**`checkout.astro`** (hub: 3 option cards → deposit/packages/custom)
- `major` — Option cards look static; nothing signals they're clickable paths, and no path is recommended. Add hover/press affordance + a "Most teams start here" marker.
- `minor` — Trust proof list is generic boilerplate.

**`checkout-packages.astro`** (radio tier selector + live summary, via `CheckoutShell`)
- `major` — Tier prices are **hardcoded in JSX** and radios ship pre-disabled with "Loading packages" — the page can render a broken/placeholder state. Bind to server data and design a real loading skeleton.
- `minor` — No visual progress for the multi-step purchase.

**`checkout-custom.astro`** (single $ amount field)
- `major` — Bare single input; min/max constraints come from the backend but **aren't shown**, and there's no order summary until submit. Show the allowed range and a live total.

**`checkout-deposit.astro`** (fixed price, no form)
- `major` — The exact charge amount isn't surfaced as a summary line before the user hits the Square form. Add an explicit order-summary row.

**`checkout_test.astro`** (internal Square link, noindex)
- `minor` — Disclaimer-heavy ("live charge", "internal verification only") and a bare `square.link` URL. It's an internal test page — fine, but keep it out of the polished set; the bare external link should at least be styled.

**Across all checkout pages:** `major` — **no consistent order-summary component** and **no progress indicator** on multi-step flows. A shared `CheckoutSummary` + step indicator in `CheckoutShell` would lift the entire commerce funnel and is the highest-value commerce upgrade.

### Legal & utility

**`privacy.astro` / `terms.astro` / `cookies.astro`** — *identical walls of text*
- `major` — Plain `legal-content` prose: h2 + paragraphs, no hierarchy beyond heading size, no callouts, no anchor/TOC, links buried in paragraphs. Long legal pages need design *more* than marketing pages do.
- **Fix (shared):** a `legal` layout with a sticky table-of-contents rail, callout boxes for the key disclosures, a "last updated" chip, and generous measure (~65ch). One layout, three pages fixed.

**`404.astro`** — eyebrow + h1 + one paragraph + 3 competing buttons.
- `minor` — Three buttons with equal weight fight for attention; make one primary ("Back home") and the rest quiet links. Add a touch of brand voice — a 404 is a personality moment.

---

# Part 4 — Recommended sequencing

1. **System (Part 1):** S1 display font · S4 button restraint · S5 header nav · S2/S8 colour + rhythm. ~5 files, lifts all 40 pages. *(Heaviest leverage.)*
2. **Template (Part 2):** add layout variants to `PublicRoutePage`; give the 12 placeholder pages distinct treatments. *(Fixes the structural-sameness critical.)*
3. **Commerce:** shared `CheckoutSummary` + step indicator in `CheckoutShell`; fix the hardcoded/placeholder pricing state.
4. **Legal layout:** one `legal` layout with TOC + callouts for privacy/terms/cookies.
5. **Per-page polish:** featured pricing tier, real case-studies treatment, contact-form steps, auth single-card focus, 404 voice.

---

## Tally

**3 critical · ~20 major · ~14 minor** across system, template, and 21 custom/template pages. (The two clean criticals are **S8 card-grid sameness** and the **Part 2 template-sameness**; case-studies is the borderline third, downgraded to major above since its emptiness is a deliberate stance, not a defect.)

The two findings that most make the site read "generated": **S8/Template structural sameness** (every section is a grid of equal cards; 20 pages share one shape) and **S1 typography monoculture**. Fixing those two — plus S4 button restraint and S5 header nav — changes the site's whole character before a single per-page redesign.

*No files were modified. This is an audit + recommendation index only.*
