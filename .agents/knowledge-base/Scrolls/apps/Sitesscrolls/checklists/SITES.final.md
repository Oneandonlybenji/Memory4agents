# SITES.final — Standalone Marketing Sites Master Index & P0/P1/P2 Priority

Single source of truth linking **every** checklist that changes what renders or runs on a
standalone marketing site under [`/sites`](../../../../../../sites/README.md), ranked P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole list as a unit); the remaining
open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship / money / correctness on a live domain.** These block a site from going live, or affect a page that already takes real traffic or **real payments** (Lead Caravan is the only site taking live money). Go-live, checkout, payment providers, conversion attribution, public-route correctness, and don't-regress-production guards live here.
- **P1 — Core experience & brand.** Makes each site genuinely good and on-brand — design upgrades, header/footer systems, per-site redesigns, booking flow, SEO/AEO depth, structural builder gaps. Not go-live-gating, but the reason a visitor trusts and converts.
- **P2 — Hygiene, mechanical & closed.** Token renames, dev-tooling, and already-complete lists kept for the record.

**Scope rule (why some `leadcaravan-*` lists are here and others aren't):** a checklist is
in-scope if the work changes an Astro/Next site under `sites/**` (its pages, styling, checkout,
or conversion wiring). Work that only touches the **app-shell platform** merely *served at* the
same hostname (login, `/launchpad`, workspace, profile/team, subdomain routing under `apps/**`)
is **out of scope** and lives in the app-lane finals instead — e.g.
`leadcaravan-create-account-onboarding-*` (18 app-shell refs vs 7 site refs) is app-shell work,
not a site checklist.

Generated 2026-07-11 from live checklist state. Counts are `done/total` over checkbox rows only
(line-anchored `^\s*[-*] \[.\]`; done = `[x]`/`[X]`), matching the RYG generator's rule; refresh
by re-running the grep. Links are relative to this `checklists/` directory (sources are scattered
across the general lane, the knowledge-base lane, and `archive/`, so paths traverse up).

Lead Caravan now has a site-specific master burn-down at
[LEADCARAVAN.final.md](LEADCARAVAN.final.md). Use that file for current Lead Caravan checklist
counts and burn-down order; this cross-site index remains the multi-site priority map.

Current per-site final docs added/confirmed 2026-07-25:

| Site | Final checklist |
| --- | --- |
| `leadcarvan` | [LEADCARAVAN.final.md](LEADCARAVAN.final.md) |
| `bookwithbenji` | [BOOKWITHBENJI.final.md](BOOKWITHBENJI.final.md) |
| `keystroke-lock` | [KEYSTROKE_LOCK.final.md](KEYSTROKE_LOCK.final.md) |
| `oneandonlybenji` | [ONEANDONLYBENJI.final.md](ONEANDONLYBENJI.final.md) |
| `wa-aas` | [WA_AAS.final.md](WA_AAS.final.md) |
| `yourhvacinfo` | [YOURHVACINFO.final.md](YOURHVACINFO.final.md) |
| `yoursolarinfo` | [YOURSOLARINFO.final.md](YOURSOLARINFO.final.md) |
| `_starter-template` | [STARTER_TEMPLATE.final.md](STARTER_TEMPLATE.final.md) |

---

## Site registry snapshot (source of truth for state)

Mirrors [`sites/README.md`](../../../../../../sites/README.md) + `apps/app-shell-app/src/config/tenants.ts`.
"Attached?" = registered/routable in the tenant registry, not necessarily live DNS.

| Site | Purpose | Stack | Public hostname | Attached? | Checklist state |
| --- | --- | --- | --- | --- | --- |
| `leadcarvan` | Lead Caravan agency marketing **+ live checkout** | Astro static (+Three.js) | `leadcaravan.com` | ✅ primary platform host | **Most active** — go-live, payments, design, footer/header, booking (see P0/P1) |
| `yoursolarinfo` | Affiliate solar education / lead-gen | Astro static (renderer) | `yoursolarinfo.com` | ✅ tenant → `:3011` | Deep SEO/AEO build (264/303); cross-app + finish lists ✅ closed |
| `oneandonlybenji` | Personal brand | Astro static (+Three.js) | `oneandonlybenji.com` | ✅ tenant → `:4173` | Bronze-Luxe redesign in flight (3/20) + match-look restyle |
| `bookwithbenji` | Booking microsite | Astro static | `bookwithbenji.com` | ✅ tenant → `:4174` | Match-leadcaravan-look restyle (shared list) |
| `wa-aas` | Platform public runtime | **Next.js** | `wa-aas.com` / core host | serves via app-shell | Public-page best-practices (101/108); domain separation ✅ |
| `yourhvacinfo` | HVAC education / lead-gen | Astro static (renderer) | `yourhvacinfo.com` (intended) | ❌ not in registry | No dedicated checklist — covered only by cross-site lane lists |
| `keystroke-lock` | Anti-keylogger app | Astro static | `keystrokelock.com` (intended) | ❌ not in registry | No dedicated checklist; orphaned manifest removed 2026-07-10 |
| `_starter-template` | Scaffold for new sites | Astro static | — | n/a | Not deployed; sidecar `templates/` + `Niches/` live here |

---

## Snapshot (all active checklists)

| Priority | Checklist | Site(s) | Done/Total | State |
| --- | --- | --- | --- | --- |
| **P0** | [leadcaravan-site-completion-checklist-2026-07-01.md](../../../../../Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md) | leadcarvan | 3/23 | 20 open — bring `leadcaravan.com` fully live (marketing + checkout + login→launchpad), land checkout-kit migration |
| **P0** | [leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md](../../../../../Scrolls/checklists/leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md) | leadcarvan | 24/51 | 27 open — Authorize.Net + NMI providers alongside Square; sandbox charge + finance mirror proof |
| **P0** | [leadcaravan-conversion-tracking-fix-2026-06-23.md](../../../../../Scrolls/checklists/leadcaravan-conversion-tracking-fix-2026-06-23.md) | leadcarvan | 31/36 | 5 open — fire real `lead`/`booking_submit` on `response.ok` only, dedup ids, GA4 consent |
| **P0** | [leadcaravan-checkout-ux-improvements-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-checkout-ux-improvements-2026-07-10.md) | leadcarvan | 9/19 | 10 open — checkout hub/deposit/packages/custom/launch-kit UX (**active branch**) |
| **P0** | [wa-aas-public-page-best-practices-completion-checklist.md](../../../../../Scrolls/checklists/wa-aas-public-page-best-practices-completion-checklist.md) | wa-aas | 101/108 | 7 open — 33 canonical public routes: source-backed copy, CTAs, forms/checkout, runtime proof |
| **P0** | [cto-marketing-sites-style-regression-checklist.md](../../../../../Scrolls/checklists/cto-marketing-sites-style-regression-checklist.md) | all (guard) | 2/21 | 19 open — keep fixed marketing sites from regressing to broken production styling |
| **P1** | [LEADCARVAN_DESIGN_UPGRADES.md](../../../../../Scrolls/checklists/LEADCARVAN_DESIGN_UPGRADES.md) | leadcarvan | 52/59 | 7 open — design-upgrade execution (`public/*.css` + `src/**`) |
| **P1** | [leadcaravan-niche-booking-calendar-checklist-2026-06-20.md](../../../../../Scrolls/checklists/leadcaravan-niche-booking-calendar-checklist-2026-06-20.md) | leadcarvan | 52/59 | 7 open — niche-aware booking/calendar → CRM (solar first) |
| **P1** | [leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md) | leadcarvan | 20/45 | 25 open — header/footer roadmap (build green: 104 pages, 56 tests) |
| **P1** | [leadcaravan-footer-strategy-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-footer-strategy-checklist-2026-07-10.md) | leadcarvan | 14/27 | 13 open — journey-stage × site-map-category footer system |
| **P1** | [SEO_AEO_AVATAR_COMPLETION_CHECKLIST.md](../../../../../Scrolls/checklists/SEO_AEO_AVATAR_COMPLETION_CHECKLIST.md) | yoursolarinfo | 264/303 | 39 open — SEO/AEO avatar + state-cluster depth |
| **P1** | [ONEANDONLYBENJI_BRONZE_LUXE_REDESIGN_2026-06-27.md](../../../../../Scrolls/checklists/ONEANDONLYBENJI_BRONZE_LUXE_REDESIGN_2026-06-27.md) | oneandonlybenji | 3/20 | 17 open — Bronze-Luxe brand identity (off borrowed Netflix-red look) |
| **P1** | [SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md](../../../../../Scrolls/checklists/SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md) | oneandonlybenji, bookwithbenji | 15/34 | 19 open — restyle both to the leadcaravan product family |
| **P1** | [sites-builder-gaps-closure-checklist-2026-07-10.md](../../../../../Scrolls/checklists/sites-builder-gaps-closure-checklist-2026-07-10.md) | all (lane) | 20/32 | 12 open — structural/builder/finishing gaps in the `/sites` lane |
| **P2** | [leadcaravan-token-teal-rename-checklist-2026-07-10.md](../../../../Scrolls/checklists/leadcaravan-token-teal-rename-checklist-2026-07-10.md) | leadcarvan | 3/13 | 10 open — `--lead-site-teal`→`--lead-site-brand` incremental call-site migration (~140 refs) |
| **P2** | [bun-run-start-sites-checklist-2026-07-03.md](../../../../../Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md) | all (tooling) | 6/8 | 2 open — `bun run start` also serves the standalone sites |
| **P2** | [leadcaravan-header-category-theming-checklist-2026-07-10.md](../../../../Scrolls/checklists/leadcaravan-header-category-theming-checklist-2026-07-10.md) | leadcarvan | 23/23 | ✅ closed — per-category header theming |
| **P2** | [leadcaravan-product-gallery-checklist-2026-07-10.md](../../../../Scrolls/checklists/leadcaravan-product-gallery-checklist-2026-07-10.md) | leadcarvan | 19/19 | ✅ closed — product gallery |
| **P2** | [wa-aas-leadcaravan-domain-separation-checklist.md](../../../../../Scrolls/checklists/wa-aas-leadcaravan-domain-separation-checklist.md) | wa-aas, leadcarvan | 15/20 | Complete (2026-07-02) — repo-side separation done; 5 open rows are operator runbook |
| **P2** | [duplicate-site-cleanup-checklist-2026-06-27.md](../../../../Scrolls/checklists/duplicate-site-cleanup-checklist-2026-06-27.md) | all (lane) | 28/28 | ✅ closed — duplicate `/sites` copies removed |

Totals across active checklists: **704 done / 948 tracked** (~244 open).

---

## P0 — Ship / money / correctness on a live domain

Lead Caravan is the **only** site taking live payments, so its go-live + checkout + payment +
conversion lists dominate this bucket. `wa-aas` public-page correctness and the cross-site
style-regression guard round it out. Nothing here is substituted for by green unit tests — the
common thread is a real visitor on a real domain, paying real money.

### [leadcaravan-site-completion-checklist-2026-07-01.md](../../../../../Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md) — 3/23
The literal go-live gate for `leadcaravan.com`: marketing + checkout + login→`/launchpad`,
land the in-flight checkout-kit migration, and close launch-gated externals (DNS/tunnel/secrets).
Most rows are ops/proof — the code is largely there; the domain, live proof, and externals are not.

### [leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md](../../../../../Scrolls/checklists/leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md) — 24/51
Authorize.Net + NMI as selectable providers alongside Square (one server-chosen active provider),
with charges mirrored into finance. Code-complete + build-verified; open rows are **sandbox charge
proof with real creds** and the finance-tagging/mirror verification. Gates any non-Square go-live.

### [leadcaravan-conversion-tracking-fix-2026-06-23.md](../../../../../Scrolls/checklists/leadcaravan-conversion-tracking-fix-2026-06-23.md) — 31/36
Stops click-intent from colliding with real conversions: fire `lead`/`booking_submit` only on
`response.ok`, add `transaction_id`/`event_id` for platform dedup, GA4 Consent Mode. 5 open rows
are the last verification/dedup passes. P0 because broken attribution corrupts every ad decision.

### [leadcaravan-checkout-ux-improvements-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-checkout-ux-improvements-2026-07-10.md) — 9/19
**This is the active branch (`leadcaravan/checkout-ux-improvements`).** UX pass over the LC payment
pages (hub + deposit/packages/custom/launch-kit, shared `CheckoutShell.astro`, adapter
`leadcarvan-checkout.ts`). On the money path, so P0. 10 open rows are the remaining UX fixes.

### [wa-aas-public-page-best-practices-completion-checklist.md](../../../../../Scrolls/checklists/wa-aas-public-page-best-practices-completion-checklist.md) — 101/108
Finish the 33 canonical `wa-aas.com` public routes to best-practice per page type: source-backed
copy, accurate CTAs, working forms/checkout paths, legal/trust ownership, runtime proof. Nearly
done (7 open) — the tail is runtime proof on the last routes.

### [cto-marketing-sites-style-regression-checklist.md](../../../../../Scrolls/checklists/cto-marketing-sites-style-regression-checklist.md) — 2/21
A **don't-regress guard**: keep the fixed customer-success/marketing sites from sliding back to
broken production styling (the recurring broken-CSS-import / undefined-token failure mode). P0
because a silent style regression ships an unstyled live site. 19 open rows are the guard/checks
to wire.

---

## P1 — Core experience & brand

Where each site becomes good and on-brand. Not go-live-gating, but the reason a visitor trusts
and converts.

### [LEADCARVAN_DESIGN_UPGRADES.md](../../../../../Scrolls/checklists/LEADCARVAN_DESIGN_UPGRADES.md) — 52/59
Design-upgrade execution against `sites/leadcarvan` (edit `public/*.css` + `src/**`, never `dist/`).
Nearly done; 7 polish rows remain.

### [leadcaravan-niche-booking-calendar-checklist-2026-06-20.md](../../../../../Scrolls/checklists/leadcaravan-niche-booking-calendar-checklist-2026-06-20.md) — 52/59
A niche-aware booking/calendar flow on the LC site that creates a CRM record (solar first). The
site's headline conversion feature beyond raw checkout. 7 open rows.

### [leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md) — 20/45
Header/footer improvement roadmap; build green (104 pages `Complete!`, 56 site tests pass). The 25
open rows are accepted-deviation / deferred items from the 28-agent workflow.

### [leadcaravan-footer-strategy-checklist-2026-07-10.md](../../../../../Scrolls/checklists/leadcaravan-footer-strategy-checklist-2026-07-10.md) — 14/27
The footer system itself: journey-stage (outer switch) × site-map-category (primary links). 13 open.
Pairs with the header/footer roadmap above.

### [SEO_AEO_AVATAR_COMPLETION_CHECKLIST.md](../../../../../Scrolls/checklists/SEO_AEO_AVATAR_COMPLETION_CHECKLIST.md) — 264/303
The deep SEO/AEO + avatar build for `yoursolarinfo` (consumer + state + debt-relief + partner
clusters — see [`SITE_MAP.md`](../../../../../Scrolls/indexes/SITE_MAP.md)). Largest single site
list; 39 open rows are the long tail of state pages / structured data / internal-link depth.

### [ONEANDONLYBENJI_BRONZE_LUXE_REDESIGN_2026-06-27.md](../../../../../Scrolls/checklists/ONEANDONLYBENJI_BRONZE_LUXE_REDESIGN_2026-06-27.md) — 3/20
Full redesign of `sites/oneandonlybenji` off the borrowed Netflix-red / generic-dark look into a
distinct **Bronze Luxe** identity. Early (3/20) — mostly greenfield brand work.

### [SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md](../../../../../Scrolls/checklists/SITES_MATCH_LEADCARVAN_LOOK_2026-06-23.md) — 15/34
Restyle `oneandonlybenji` + `bookwithbenji` to read as the same product family as
`leadcaravan.com` (user chose match-palette-exactly). Note this partly overlaps the Bronze-Luxe
redesign above — if oneandonlybenji goes its own Bronze-Luxe way, its rows here are superseded;
`bookwithbenji` is the remaining consumer of this list.

### [sites-builder-gaps-closure-checklist-2026-07-10.md](../../../../../Scrolls/checklists/sites-builder-gaps-closure-checklist-2026-07-10.md) — 20/32
Structural / builder / finishing gaps across the whole `/sites` lane (source report:
`SITES_AND_SITE_BUILDER_STATE_AND_GAPS_2026-07-10.md`). Explicitly excludes style regressions
(P0 guard above) and broad prod-readiness. 12 open.

---

## P2 — Hygiene, mechanical & closed

Keep the lane healthy and the record straight; none block ship or brand.

### Open
- **[leadcaravan-token-teal-rename-checklist-2026-07-10.md](../../../../Scrolls/checklists/leadcaravan-token-teal-rename-checklist-2026-07-10.md) — 3/13.** Canonical `--lead-site-brand` + back-compat `--lead-site-teal` alias landed; ~140 call-site references still on the alias, migrating incrementally. Pure mechanical.
- **[bun-run-start-sites-checklist-2026-07-03.md](../../../../../Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md) — 6/8.** `bun run start` now also foreground-supervises the standalone sites (they aren't bun workspaces / turbo packages). Dev-tooling; 2 open.

### Closed / complete (retained for evidence)
- **[leadcaravan-header-category-theming-checklist-2026-07-10.md](../../../../Scrolls/checklists/leadcaravan-header-category-theming-checklist-2026-07-10.md) — 23/23 ✅.** Per-category header theming.
- **[leadcaravan-product-gallery-checklist-2026-07-10.md](../../../../Scrolls/checklists/leadcaravan-product-gallery-checklist-2026-07-10.md) — 19/19 ✅.** LC product gallery.
- **[wa-aas-leadcaravan-domain-separation-checklist.md](../../../../../Scrolls/checklists/wa-aas-leadcaravan-domain-separation-checklist.md) — 15/20 (Complete).** Repo-side `wa-aas.com` ↔ `leadcaravan.com` tunnel/domain separation done + verified 2026-07-02; the 5 "open" rows are a deliberately-not-done operator runbook.
- **[duplicate-site-cleanup-checklist-2026-06-27.md](../../../../Scrolls/checklists/duplicate-site-cleanup-checklist-2026-06-27.md) — 28/28 ✅.** Duplicate `/sites` copies removed (see `indexes/duplicate-site-audit-2026-06-27.md`).

---

## Legacy / superseded (do not burn down here)

Under [`../../../../../Scrolls/archive/checklists/`](../../../../../Scrolls/archive/checklists/) —
kept for history, fully closed, superseded by the active `yoursolarinfo` list above.
- [SOLAR_WEBSITE_FINISH_CHECKLIST.md](../../../../../Scrolls/archive/checklists/SOLAR_WEBSITE_FINISH_CHECKLIST.md) — 167/167 ✅
- [YOUR_SOLAR_INFO_CROSS_APP_LINKAGE_CHECKLIST.md](../../../../../Scrolls/archive/checklists/YOUR_SOLAR_INFO_CROSS_APP_LINKAGE_CHECKLIST.md) — 69/69 ✅

**Out of scope (app-shell platform served at a site hostname, tracked in the app-lane finals, not here):**
`leadcaravan-create-account-onboarding-cleanup-*`, `leadcaravan-login-launchpad-diagnosis-*`,
`app-leadcaravan-subdomain-launchpad-*`, `leadcaravan-profile-team-backend-gap-*` — these edit
`apps/**`, not `sites/**`.

---

## Suggested burn-down order

1. **P0 go-live spine (Lead Caravan)** — `leadcaravan-site-completion` externals/DNS/proof → verify `authnet-nmi` with real sandbox creds → close `conversion-tracking` dedup so attribution is trustworthy the moment money flows → finish the active `checkout-ux` branch.
2. **P0 correctness elsewhere** — `wa-aas-public-page` last 7 runtime proofs; wire the `cto-marketing-sites-style-regression` guard so no live site silently unstyles.
3. **P1 brand & experience** — `LEADCARVAN_DESIGN_UPGRADES` + `niche-booking-calendar` tails (near done); header/footer roadmap + footer strategy together; then per-site redesigns (`oneandonlybenji` Bronze-Luxe, `bookwithbenji` match-look) and the `yoursolarinfo` SEO long tail; `sites-builder-gaps` structural closure alongside whatever site you're already in.
4. **P2** — fold `token-teal-rename` into any leadcarvan file you already touch; leave the rest as record.

> **Reconcile before trusting boxes.** Like the app-lane finals, these boxes drift — several
> "open" rows (esp. in `header-footer-roadmap` and `site-completion`) are done-in-code but never
> ticked, and others are runtime/ops proofs that can't be ticked from a local checkout. Verify the
> P0 bucket against live code/routes before handing it to anyone as a literal to-do list.
