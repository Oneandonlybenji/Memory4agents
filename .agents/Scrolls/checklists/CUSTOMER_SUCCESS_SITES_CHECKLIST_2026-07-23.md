---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/customer-success-sites.md
source-basename: customer-success-sites.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CUSTOMER_SUCCESS_SITES_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# CUSTOMER_SUCCESS_SITES — execution checklist

Source report: `customer-success-sites.md` (`.agents/reports/strategy-and-assessments/business-logic-review/customer-success-sites.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — customer-success-app /sites (Active/*) — sections: Scope & Coverage (per-site); Per-Site Business Logic Map; Findings (severity-tagged); Gaps & Risks; Summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/customer-success.md` — 1/508 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md` — 70/99 done (71%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md` — 29/44 done (66%), name-overlap score 2
  - `.agents/Scrolls/checklists/DS-checklists/app-components/customer-success-components.md` — 35/39 done (90%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/customer-success.md` — 33/36 done (92%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/customer-success-sites.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Per-Site Business Logic Map

- [ ] Assess & close: **Lead inquiry form** (`public/app.js`): collects name/email/phone/company + qualification fields, appends optional booking metadata, POSTs JSON to `/backend/front-end/public/lead-caravan/inquiries`. Client-side required-field guard mirrors backend; **honeypot field `companyWebsite`**; UTM capture; 429 handling. Config/limits in `public/site-config.js` mirror the Kotlin contract (`LeadCaravanInquiryModels.kt`).
- [ ] Assess & close: **"Booking" sub-flow** is informational only: radio bookingType + day/time written to hidden fields and prepended to the message. No calendar, no availability, no double-booking surface (correct — it's a request, resolved by humans).
- [ ] Assess & close: **Square checkout** (`public/checkout.js`): four kinds (`test`/`fixed`/`tier`/`custom`). GETs public config from `/backend/.../payments/config`, tokenizes card via Square Web SDK, POSTs to `/backend/.../payments/charge`. **Browser never sets the charged amount** — server resolves it; custom amount clamped client- AND server-side; honeypot parity. Solid design.
- [ ] Assess & close: Deploy: `.deploy/leadcarvan-nginx.conf` proxies `/backend` to the gateway; static otherwise.
- [ ] Assess & close: `public/site.js`: renders date chips (next N business days, excludes weekends) + static time slots from `window.BOOKWITHBENJI_CONFIG`, then builds a **`mailto:` handoff**. On submit it `preventDefault`s, stashes the request in `localStorage`, and the user must click the mailto link. **No backend submission, no real availability, no double-booking concept.** Slots are static config, not a calendar.
- [ ] Assess & close: This is NOT the tenant-keyed booking backend described in repo memory — that lives in `services/` and is not wired into this static site.
- [ ] Assess & close: **Auth reverse-proxy** (`src/app/api/auth/[...path]/route.ts`): forwards `/api/auth/*` (GET/POST) to `APP_SHELL_ORIGIN`, passing through cookie/origin/accept/content-type, `redirect: "manual"`, strips hop-by-hop headers. Auth itself is delegated to app-shell.
- [ ] Assess & close: **Published-site preview / multi-tenancy** (`src/lib/backend.ts`, `custom-hostname/page.tsx`, `site-preview/[shareToken]/page.tsx`): resolves a tenant site by **`shareToken`** or by **normalized hostname** (`x-forwarded-host`/`host`, lowercased, port/trailing-dot stripped) against `/backend/front-end/public/...`. Tenancy keying is delegated to the backend; the site just forwards the host/token.

### Phase 3 — Findings (severity-tagged)

- [ ] Assess & close: `yoursolarinfo/src/lib/site.mjs:1306` — installer-partner application `<form ... method="post" action="/contact/">` collecting company PII (name, license numbers, insurance status, **compliance contact email**, consent checkboxes). Same pattern: `:1073`, `:1137` (quick-quote, `method="get"`).
- [ ] Assess & close: `yourhvacinfo/src/lib/site.mjs:478`, `:655` — same quick-quote and contact forms.
- [ ] Assess & close: **What's wrong:** sites are `output: "static"` (nginx web root). A `POST` to a static `/contact/` has no handler → 405 / no capture; the `GET` quick-quote forms merely navigate to `/contact/` with query params that no page reads. `analytics.js` fires `partner_application_submit` into dataLayer, so analytics will report "submissions" that **never reach any store or webhook**. No `_worker.js`/`functions`/serverless and no nginx config for these two sites in-tree.
- [ ] Assess & close: **Impact:** every solar/HVAC lead and partner application is silently dropped (and a POST likely shows the user a 405). For affiliate/referral lead-gen properties this is the primary conversion path. Could be intentional pre-launch placeholder, but as committed it is non-functional. *Distinguish:* verified non-functional given static output; intent (placeholder vs bug) unconfirmed.
- [ ] Assess & close: `bookwithbenji/public/site.js:88-114, 207-240`. Time slots are static config (`["10:00 AM", ...]`), not real availability; "submission" just builds a `mailto:`. No double-booking protection because nothing is booked server-side.
- [ ] Assess & close: **Impact:** acceptable for a request-only flow, but the UI implies live scheduling. No data integrity risk. Note the hardcoded fallback recipient `benji@oneandonlybenji.com` (`site.js:7`) — owner email, not a secret.
- [ ] Assess & close: `leadcarvan/public/app.js:124, 192-247` — `bookingConfirmed` flag gates form visibility/submit client-side; trivially bypassable via devtools.
- [ ] Assess & close: **Impact:** minimal — backend independently requires name/email/message, and booking fields are informational metadata, not authorizing anything.

### Phase 4 — Gaps & Risks

- [ ] Assess & close: **F1 is the material risk:** two production-shaped lead-gen sites that cannot capture a lead. Decide placeholder-vs-bug and either wire a real endpoint (mirror leadcarvan's `/backend/.../inquiries` pattern) or remove the form affordance.
- [ ] Assess & close: **Backend not reviewed:** leadcarvan inquiry/charge and wa-aas preview/tenancy correctness (rate-limit enforcement, amount clamping, host→tenant resolution, RLS) live in `services/App-Shell/...` and `services/...` and were out of scope. The clients are well-built but server-side validation/tenancy is unverified here.
- [ ] Assess & close: **Template scaffolds** (`*/templates/*`) carry their own lead-capture/webhook logic; if any are ever promoted to a live build, re-audit (localStorage-only persistence + client-side lead scoring in the Integrated Factoring scaffold).

### Phase 5 — Summary

- [ ] Assess & close: **HIGH — F1:** solar/HVAC lead + installer-partner forms submit to a static route (`yoursolarinfo/src/lib/site.mjs:1306`, `:1073`; `yourhvacinfo/src/lib/site.mjs:478`, `:655`) with no backend/serverless handler — all submissions (incl. partner PII) silently lost; analytics still reports them.
- [ ] Assess & close: **LOW — F2:** bookwithbenji "booking" (`bookwithbenji/public/site.js`) is mailto-only with static, non-authoritative time slots — UI implies live scheduling.
- [ ] Assess & close: **INFO — F4:** wa-aas falls back to `localhost:3000`/`localhost:8080` with no guard if `APP_SHELL_ORIGIN`/`INTERNAL_API_BASE_URL` are unset in prod (`route.ts:3`, `backend.ts:11`).

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/customer-success-sites.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
