<!-- Hallmark · audit · target: sites/yoursolarinfo · pre-emit critique: P5 H4 E5 S5 R5 V4 -->

# YourSolarInfo — Design Upgrade Index

**Audited:** 2026-06-20 · **Target:** `sites/yoursolarinfo` (Astro, template-driven) · **Verb:** `hallmark audit`

## How to read this

The whole site is generated from **one file** — `src/lib/site.mjs` renders every route, and **one stylesheet** — `public/styles.css` (plus `design-system-project-sheet.css` tokens). So all 39 pages collapse into **6 visual archetypes**. A design fix made at the CSS/template level lands on every page in that archetype at once. The index below maps each route to its archetype, then findings are grouped **global → per-archetype**, by severity (`critical` = ships as unfinished/slop · `major` = reads AI-generated · `minor` = taste).

**Headline:** the bones are solid (clean tokens, real photography in key slots, good a11y/responsive scaffolding, honest copy). Two things hold it back across the board: **(1) ~120 placeholder "diagram" SVGs shipping as if they were final art**, and **(2) a monotonous full-width-card rhythm** that makes every page read as the same long pale column. Fix those two and the site jumps a tier.

---

## Page index (39 routes → archetype)

| # | Route | Archetype | Top upgrade for this page |
|---|-------|-----------|---------------------------|
| 1 | `/` | **Home** | Differentiate the 7 stacked bands; real trust-strip icons |
| 2 | `/solar/` | **Hub** | 17 link-cards in one flat grid — segment + add hierarchy |
| 3 | `/solar-debt-relief/` | **Hub** | Lead with reassurance; replace complaint-routing placeholder |
| 4 | `/partners/solar-installers/` | **Hub** | Replace lead-handoff placeholder; surface the QA scorecard visually |
| 5 | `/solar/is-solar-worth-it-2026/` | Homeowner article | Real "savings factors" diagram; stat callout for the 30% credit |
| 6 | `/solar/solar-panel-cost-cash-loan-lease-ppa/` | Homeowner article | Turn the financing table into the page's hero visual |
| 7 | `/solar/compare-solar-quotes/` | Homeowner article | Make the checklist interactive/scannable, not a paragraph |
| 8 | `/solar/solar-financing-options/` | Homeowner article | Cash/Loan/Lease/PPA/PACE as iconned cards, not prose |
| 9 | `/solar/net-metering-utility-bill-credits/` | Homeowner article | Diagram the export-credit flow (real, not stencil) |
| 10 | `/solar/solar-savings-estimator/` | Homeowner article | This *should* be an interactive estimator, not a checklist |
| 11 | `/solar/roof-solar-readiness-checklist/` | Homeowner article | Real checklist UI (checkboxes), not a `<ul>` of boxes |
| 12 | `/solar/homeowner-solar-project-tracker/` | Homeowner article | Render the milestones as a real timeline component |
| 13 | `/solar/solar-scam-checklist/` | Homeowner article | Red-flag cards with severity; reuse the warning style |
| 14 | `/solar/arizona/` | **State article** | Snapshot stats → stat strip; real utility/county maps |
| 15 | `/solar/california/` | State article | Same; this is the flagship state page — invest here first |
| 16 | `/solar/florida/` | State article | Same; storm/resilience visual angle |
| 17 | `/solar/massachusetts/` | State article | Same |
| 18 | `/solar/nevada/` | State article | Same |
| 19 | `/solar/new-jersey/` | State article | Same |
| 20 | `/solar/new-york/` | State article | Same |
| 21 | `/solar/texas/` | State article | Same |
| 22 | `/solar-debt-relief/misled-about-solar-loan/` | Debt article | Escalation timeline; stronger document-collection UI |
| 23 | `/solar-debt-relief/solar-loan-payment-jump-after-tax-credit/` | Debt article | Before/after payment diagram (real) |
| 24 | `/solar-debt-relief/hidden-dealer-fees-solar-loans/` | Debt article | Cash-vs-financed price comparison visual |
| 25 | `/solar-debt-relief/pace-solar-liens-property-tax-payments/` | Debt article | Lien/property-tax flow diagram (real) |
| 26 | `/solar-debt-relief/installer-went-out-of-business/` | Debt article | "Who still owns what" responsibility matrix |
| 27 | `/solar-debt-relief/file-solar-complaints/` | Debt article | Issue→agency routing as a real decision diagram |
| 28 | `/solar-debt-relief/solar-contract-document-checklist/` | Debt article | Real checklist UI |
| 29 | `/partners/solar-installers/program/` | Partner article | Replace program video placeholder; funnel diagram |
| 30 | `/partners/solar-installers/lead-qualification-standards/` | Partner article | Field-map table polish |
| 31 | `/partners/solar-installers/compliance-requirements/` | Partner article | Prohibited-claims callout styling |
| 32 | `/partners/solar-installers/territory-routing-response-sla/` | Partner article | SLA/scorecard as a real metric panel |
| 33 | `/partners/solar-installers/sample-consumer-journey-lead-handoff/` | Partner article | Journey as a real horizontal flow |
| 34 | `/partners/solar-installers/partner-fit-review/` | Partner article | Good-fit / poor-fit two-column compare |
| 35 | `/partners/solar-installers/apply/` | **Form page** | Polish the application form; replace 3 preflight placeholders |
| 36 | `/disclosure/` | **Policy page** | Lighter template; brand-trust placeholder is filler |
| 37 | `/privacy/` | Policy page | Same |
| 38 | `/terms/` | Policy page | Same |
| 39 | `/contact/` | Policy page | **Worst placeholder offender** — 3 stencils + fake video, no real form |

---

## Global findings (CSS + template level — these touch every page)

### Critical

**C1 · Placeholder diagrams ship as final art.** `diagramSlot()` (`site-config.mjs:239`) auto-generates **129 near-identical stencil SVGs** — each a rounded card + amber sun-circle + a generic icon (envelope / grid / arrows) + three horizontal lines + a label. Verified: **129/129 use `Arial`** (the site body is Inter) and a hard-coded blue `#2563eb` / amber `#facc15` palette that clashes with the teal-700/emerald brand tokens. Captions literally read *"Visual support for …"*; video posters read *"Click to play explainer."* On article, hub, contact, and application pages these are the **dominant visual**, and they read as unfinished wireframes.
*Fix:* treat these slots as **pending real assets**. Either commission a small, coherent diagram set drawn in brand tokens (Inter, `--accent`/`--sun`), or remove the slot from the template until real art exists — don't ship the stencils as final. This single change is ~70% of the perceived quality gain. *(Where: `site-config.mjs:239-251`, every `mediaSlot(...)` call in `site.mjs`.)*

**C2 · One rhythm for the whole site (AI-template fingerprint).** Every page is the same vertical stack of full-width white/pale cards on a `sky→emerald` gradient (`styles.css:15-18`), with near-zero contrast between sections (`.content-band` just adds top margin + padding, `styles.css:423-427`). Hub and state pages read as one undifferentiated 4,000px column. No alternating section bands, no full-bleed anchor moment, no asymmetry.
*Fix:* introduce 2–3 **section treatments** that alternate (e.g. a tinted `surface-soft` band, a dark teal band reusing the footer color, a plain band) and assign them down the page so the eye gets landmarks. Add one asymmetric/full-bleed moment per long page.

### Major

**M1 · Cool palette fights a warm category.** The brand is teal-950/emerald-heavy — cool, "eco-finance." The one warm token, `--ysi-color-sun` (amber-400), appears only as tiny finance-pill badges (`styles.css:510-522`) and a review-note border. For a **solar** brand, the sun/energy anchor is missing above the fold.
*Fix:* promote amber/sun to a real secondary accent — hero accents, section dividers, stat highlights — without losing teal as primary.

**M2 · Sub-page heroes are low-energy.** Article and hub heroes (`site.mjs:1070-1076`, `1181-1189`) are eyebrow + H1 + one very wide paragraph (`.direct-answer`, max-width 57.5rem, `styles.css:244-250`) + a date. No stat bar, no trust signals, no hierarchy. The home hero is the only strong one.
*Fix:* add a compact stat/trust strip to hubs and state heroes (state pages already carry real `snapshot` numbers — surface them).

**M3 · Every card looks identical.** `comparison-card`, `trust-item`, `finance-option-card`, `source-card` share one white-box-border-shadow recipe (`styles.css:448-459`) with no icon differentiation, no hover lift, no numbering.
*Fix:* give each card family a distinct signature (icon, accent edge, or step number) and a `transform: translateY(-2px)` hover.

**M4 · Wall-of-text body.** `.article-main section` blocks (`styles.css:559-561`, padding `space-8`) are long paragraphs, tables, and 2-col check-grids with no pull quotes, callouts, or stat highlights to break the gray.
*Fix:* add a callout/aside component and a stat-highlight component; pull one key sentence per section into a quote/lead style.

**M5 · Tables force horizontal scroll on mobile.** `min-width: 42.5rem`–`47.5rem` (`styles.css:582-642`) guarantees horizontal scroll on phones; `th` is uppercase, no zebra, no emphasis column.
*Fix:* responsive card-stack for tables under 40rem, or at least zebra rows + a sticky first column.

**M6 · CTA bands don't read as conversion moments.** `.cta-band` / `.disclosure-band` are pale `surface-soft` boxes (`styles.css:644-655`) that blend into the page; long article pages have no sticky/persistent CTA.
*Fix:* give the primary CTA band real contrast (dark teal or sun accent) and consider a sticky "Compare quotes" bar on long pages.

### Minor

- **m1 · Single type family, zero personality.** Inter everywhere, `letter-spacing: 0` on all headings (`styles.css:44-64`). A display face for H1/H2 would add character. *(Hallmark: 2+1 pairing.)*
- **m2 · Light-only.** `color-scheme: light` (`design-system-project-sheet.css:4`) — no dark mode.
- **m3 · Almost no motion.** Only smooth-scroll + a lottie hover-scale. Card hover-lift and a subtle reveal would help (respect `prefers-reduced-motion`, already wired).
- **m4 · Breadcrumb separators** are plain cramped `/` spans (`site.mjs:1032`).
- **m5 · Footer is the textbook Ft3** (4 link columns + legal row, `site.mjs:979-1019`) — recognizable template footer; the solid teal-950 anchor is good, but the columns are dense.

---

## Per-archetype upgrades

### Home (`/`)
Strongest page, but: the trust-strip icons (`home.trust.*`) and finance-card icons are the C1 stencils; **7 content-bands** stack with identical rhythm (C2). **Upgrade:** alternate band backgrounds; replace trust-strip icons with real iconography; lean into the `.quick-quote-form` as the hero's anchor (it already is the best element). The two `warning-card` / `partner-criteria` colored cards (`styles.css:625-638`) work — extend that "colored card" idea elsewhere.

### Hubs (`/solar/`, `/solar-debt-relief/`, `/partners/solar-installers/`)
The `.comparison-grid` of link cards is good IA but visually flat — `/solar/` dumps **17 link cards** (9 guides + 8 states) into one 3-col grid (`site.mjs:1376-1379`), which overwhelms. **Upgrade:** segment into labeled groups ("Guides" / "By state"), add a hero stat bar, replace the hub hero/support placeholders (the hub heroes already use *real* NREL/DOE photos — keep those, kill the stencil support slots).

### Homeowner articles (9, under `/solar/`)
Sticky `.side-panel` is a nice touch (`styles.css:563-568`). But every page's primary visual is a C1 placeholder, and bodies are wall-of-text (M4). **Upgrade per page** in the index table above — most want a *real* version of the diagram they already gesture at (savings factors, financing comparison, export-credit flow, project timeline). `solar-savings-estimator` and `homeowner-solar-project-tracker` especially imply **interactive components** the static page doesn't deliver.

### State articles (8: AZ, CA, FL, MA, NV, NJ, NY, TX)
Longest, most table-heavy pages. Each carries `utility-map` and `county-map` slots that render as stencils, plus repeated `message` text filling every row of the "SEO answer targets" table (`site.mjs:1130`). **Upgrade:** real state/utility maps; turn the `snapshot` sentence (real MW/jobs/%) into a **stat strip**; vary or drop the duplicated table column. Do **California first** as the template proof, then the rest inherit it.

### Debt articles (7, under `/solar-debt-relief/`)
The `.notice` (red left-border) and `warning-card` styles give these pages the right serious tone (`styles.css:618-633`). **Upgrade:** a real **document-checklist UI** (the `sharedDebtChecklist` `<ul>` at `site.mjs:1166` wants checkboxes/progress), an **escalation timeline**, and real before/after and routing diagrams instead of stencils.

### Partner pages (6 + `/apply/`)
`partner-criteria` blue card works; the application form (`styles.css:703-780`) is a clean 2-col. **Upgrade:** replace the 3 preflight placeholders on `/apply/` (`site.mjs:1476-1478`) and the program video placeholder; render the QA scorecard (`sharedPartnerStandards`, `site.mjs:1170`) and the consumer journey as real metric/flow components; good-fit vs poor-fit as a two-column compare.

### Policy pages (`/disclosure/`, `/privacy/`, `/terms/`, `/contact/`)
These reuse the article-hero + content-band shell with a `legal.brand-trust` placeholder that's pure filler. **`/contact/` is the worst offender** — three large stencils + a fake "explainer video" and **no actual contact form** (`site.mjs:1523-1526`); it's the page most likely to convert and it's all placeholder art. **Upgrade:** strip the decorative placeholders from policy pages (legal pages want clean type, not filler diagrams), and give `/contact/` a real, styled intent→form flow.

---

## Prioritized punch list (effort → impact)

1. **Kill or replace the placeholder diagrams (C1).** Highest impact by far. Start by removing them from policy/contact pages, then commission a brand-token diagram set for the article/state/partner primary slots. *One template change, whole-site effect.*
2. **Add alternating section bands (C2)** in `styles.css` and assign them in `site.mjs` band-by-band. *Breaks the monotony everywhere.*
3. **Promote the amber/sun accent (M1)** and add a **stat-strip + callout component (M2, M4)** — feed them the real numbers state pages already carry.
4. **Differentiate card families + hover lift (M3)**, **responsive tables (M5)**, **stronger CTA band (M6)**.
5. **Contact page real form**, then policy-page cleanup.
6. Minor taste passes: display face (m1), dark mode (m2), card/reveal motion (m3).

**Count: 2 critical · 6 major · 5 minor.**

> Note: this is an advisory audit — no files were changed. Because the site is fully template-driven, items 1–4 are a handful of edits to `site.mjs` + `styles.css` + the asset pipeline, not 39 separate page edits. Want me to `hallmark redesign sites/yoursolarinfo` and implement the top items?
