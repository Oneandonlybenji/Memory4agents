# Site Builder & `/sites` — State and Gaps

_Report date: 2026-07-10 · Scope: the standalone marketing-site lane (`sites/**`) and the tooling that builds it (`/new-site`, `site-builder` subagent, `_starter-template`)._

> **Update 2026-07-10 — all gaps closed.** The gap-closure checklist
> (`.agents/Scrolls/checklists/sites-builder-gaps-closure-checklist-2026-07-10.md`)
> is complete. Highlights:
> - **Launch docs:** `sites/HOW-TO-LAUNCH-A-SITE-AND-ATTACH-A-DOMAIN.md` and
>   `sites/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md` were not truly
>   missing — they exist in git and were deleted-in-worktree by the uncommitted
>   mass-move restructure; both **restored from the canonical commit** (`e5a31cfa2`).
>   New: `sites/README.md` (site registry + one-deploy-model + manifest policy).
> - **keystroke-lock:** dead `href="#"` download buttons → non-navigating "coming
>   soon" cards; orphan `template.manifest.json` deleted; domain-status reconciled
>   (README + `astro.config.mjs`).
> - **README drift fixed** on bookwithbenji, oneandonlybenji, yoursolarinfo,
>   yourhvacinfo (Astro `src/` reality; tunnel-tenant deploy, not Cloudflare Pages).
> - **Manifest policy = template-only** (no `apps/**`/`services/**` consumer of a
>   site-root manifest); starter manifest marked `reviewed`.
> - **Deploy model:** there is **one** — tunnel + tenant registry; the "two models"
>   premise was a README artifact (bookwithbenji/oneandonlybenji are tunnel tenants).
> - **checkout_test** (leadcarvan) kept — it's the load-bearing, `noindex`/unlisted
>   Square live-verification page (item downgraded from "stop shipping").
> - **wa-aas deprecated trees** kept — load-bearing for tests + already under an
>   explicit README Deprecation Plan.
> - **Ad-pixel consent-gating** routed to the compliance lane (legal-weight,
>   already tracked as a follow-up; recommended pattern = leadcaravan's GA4 Consent
>   Mode v2). This is the one item deliberately handed off rather than edited.

## TL;DR

The `/sites` lane is a **mature, working Astro-static system**: every customer site builds to a non-empty `dist/`, ships real JSON-LD + `robots.txt` + `sitemap.xml`, uses env-gated analytics, and follows the vendored-token design-system rule. The **build tooling is coherent** (`/new-site` interview → copy `_starter-template` → fill `tokens.css` + `src/data/site.ts` → attach domain via the tenant registry).

The gaps are **consistency and finishing debt**, not architecture:
- **Manifests** are missing on 5 of 7 sites and stale/generic on the 2 that have them.
- **README/architecture drift** — 3 site READMEs still describe the old plain-HTML `projects/…` model.
- **Un-wired placeholders and test pages shipped to prod** (keystroke-lock download buttons; leadcarvan `checkout_test`).
- **Two deploy models coexist unreconciled** (Cloudflare Pages vs app-shell tunnel/tenant).
- **A referenced launch doc doesn't exist** (`sites/HOW-TO-LAUNCH-A-SITE-AND-ATTACH-A-DOMAIN.md`).

## The build system (what "the site builder" is)

| Piece | Path | Role |
| --- | --- | --- |
| `/new-site` command | `.agents/models/claude/commands/new-site.md` | Interview → scaffold → fill copy/tokens |
| `site-builder` subagent | `.agents/models/claude/agents/site-builder.md` | Executes builds; pins the `sites-*` skills |
| Starter template | `sites/_starter-template/` | `cp -r` source for every new site |
| Skills | `sites-design-system`, `sites-animation`, `sites-graphics`, `sites-images`, `sites-structured-data`, `copywriting`, `hallmark` | Per-surface rules |
| Deploy | tenant registry `apps/app-shell-app/src/config/tenants.ts` + `cf:tunnel:generate`; Cloudflare Pages for some | Domain attach |

**Stack:** Astro `^6.3.7`, `output: "static"`, hand-written CSS **vendored into `public/`** (tokens → motion → styles), no Tailwind/React. `dist/` is the nginx web root. Hard rule: never `@import` `design_system/**` (404s in prod → unstyled).

`_starter-template` also carries two large sidecar assets used by the WA-AAS product/lead engines (not part of a copied site): `templates/` (11 niche templates × astro/vite variants + registry manifests) and `Niches/` (market-research playbooks). These are healthy but worth knowing they're not "the starter."

## Per-site state

| Site | Purpose | Built (`dist`) | Manifest | JSON-LD files | Notable gap |
| --- | --- | --- | --- | --- | --- |
| **leadcarvan** | LC agency marketing (`leadcaravan.com`) | ✅ 128 | ❌ none | 104 | Most complete. `checkout_test.astro` ships to dist; page-count docs stale |
| **yoursolarinfo** | Affiliate solar education | ✅ 215 | ❌ none | 39 | README "Files" describes old `build-site.mjs`/`index.html`; config duplication |
| **yourhvacinfo** | HVAC education/lead-gen | ✅ 18 | ❌ none | 12 | Thinnest content; README is analytics-only |
| **keystroke-lock** | Anti-keylogger app | ✅ 15 | ⚠️ generic/stale | 4 | `download.astro` ships live `href="#"` placeholder buttons; domain-attach ambiguity |
| **bookwithbenji** | Booking microsite | ✅ 21 | ❌ none | 3 | README describes obsolete `projects/…` HTML model (2 refs) |
| **oneandonlybenji** | Personal brand | ✅ 24 | ❌ none | 8 | README references old `projects/oneandonlybenji` path 15× |
| **wa-aas** | Platform public runtime (**Next.js, not a static site**) | n/a (Next) | n/a | n/a | Carries deprecated Astro POC + `legacy-flat-app-routes`; ad pixels not consent-gated |
| **_starter-template** | Scaffold | (empty by design) | ⚠️ `needs-review` | — | Not installed/built (expected) |
| **.deploy** | Deploy artifacts | — | — | — | Lead-Caravan-only; no other site has committed artifacts |

## Cross-cutting gaps

1. **Manifest inconsistency.** Only `_starter-template` and `keystroke-lock` have a root `template.manifest.json`; the latter still holds generic `"Starter"` default values (never customized after copy). 5 sites have none. There is no single registry of "what sites exist / which domain / which tenant / which deploy model."
2. **README/architecture drift.** `bookwithbenji`, `oneandonlybenji`, and `yoursolarinfo` READMEs describe a pre-Astro plain-HTML architecture at old `projects/…` paths that no longer matches their `src/`.
3. **Un-wired placeholders + test pages in prod output.** `keystroke-lock/src/pages/download.astro` ships `is-placeholder` `href="#"` download buttons ("not wired up yet"); `leadcarvan/src/pages/checkout_test.astro` → `dist/checkout_test.html`.
4. **Missing launch doc.** `_starter-template/README.md` and the starter point to `sites/HOW-TO-LAUNCH-A-SITE-AND-ATTACH-A-DOMAIN.md` — **the file does not exist** at the `sites/` root.
5. **Deploy-model split, unreconciled.** Cloudflare Pages Direct-Upload (bookwithbenji, oneandonlybenji) vs app-shell tunnel + tenant registry / nginx (starter, leadcarvan `.deploy/`, yoursolarinfo). No doc states which site uses which and why.
6. **Domain-attach state ambiguity.** `keystroke-lock` README says "no domain attached yet" while `astro.config.mjs` already hardcodes `keystrokelock.com`.
7. **wa-aas deprecated trees.** Live Astro POC (`src/.astro`), `front_end_pages/`, `legacy-flat-app-routes/` still present; README flags ad pixels loading unconditionally (consent-gating follow-up).

## Consistent strengths (don't regress these)

Every customer site builds successfully, ships real structured data, env-gates analytics, emits `robots.txt` + `sitemap.xml`, and vendors tokens (no cross-repo `@import`).

## Related open checklists (do not duplicate)

- `.agents/Scrolls/checklists/cto-marketing-sites-style-regression-checklist.md` — 19 open (style/CSS regressions).
- `.agents/Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md` — 41 open (broader prod-readiness).
- `.agents/Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md` — sites run/serve.

**This report's gap-closure work is tracked in:** `.agents/Scrolls/checklists/sites-builder-gaps-closure-checklist-2026-07-10.md`.
