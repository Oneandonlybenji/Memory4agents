# Business Logic Review — customer-success-app /sites (Active/*)

Repo path: `apps/customer-success-app/Active/*`
Reviewed: 2026-06-26 · Read-only pass. Backend services (`/backend/...`) are out of scope; only the client/site code in this tree was reviewed.

## Scope & Coverage (per-site)

Six sites. Five are **Astro `output: "static"`** marketing sites; one (`wa-aas`) is a hybrid Astro + Next.js app surface. The bulk of the ~1,751 files is `node_modules` plus two large `templates/` trees (starter-kit scaffolds, see note).

| Site | Type | Real business logic? | Coverage |
| --- | --- | --- | --- |
| **leadcarvan** | Static Astro | YES — lead inquiry form + Square checkout (4 kinds) | High: read `public/app.js`, `public/checkout.js`, `public/site-config.js`, `contact.astro`, nginx conf |
| **bookwithbenji** | Static Astro | PARTIAL — client-only mailto "booking request" builder | High: read `public/site.js` (full), `booking.astro` |
| **wa-aas** | Astro + Next.js | YES — auth reverse-proxy + published-site preview loader (multi-tenant by host/shareToken) | High: read `api/auth/[...path]/route.ts`, `lib/backend.ts`, `custom-hostname/page.tsx` |
| **yoursolarinfo** | Static Astro | NO functional backend — lead/partner forms target a static route | Medium-High: read `lib/site.mjs` form blocks, `analytics.js`, pages list |
| **yourhvacinfo** | Static Astro | Same as solar (shared pattern) | Medium: read `lib/site.mjs` form blocks, confirmed shared pattern |
| **oneandonlybenji** | Static Astro | NO — pure static, CTA links route to bookwithbenji.com / media | Medium: grep (no forms/fetch/mailto), read `contact.astro` |

**`templates/` note:** Both `leadcarvan/templates/*` and `wa-aas/templates/*` (Cabinet Maker, HVAC, Solar, Real Estate, M&A, Integrated Factoring, etc.) are **standalone React starter-kit scaffolds**, not wired into either site's Astro build (no `templates` reference in `package.json`/`astro.config.mjs`). They contain their own lead-capture logic (e.g. `leadCapture.ts` with localStorage + webhook + lead-scoring), but they are template source, not deployed site logic. Sampled, treated as out-of-deployment. `leadcarvan/templates/Niches/` is **markdown research/strategy docs only** — not a live data model.

## Per-Site Business Logic Map

### leadcarvan — REAL LOGIC (best-built)
- **Lead inquiry form** (`public/app.js`): collects name/email/phone/company + qualification fields, appends optional booking metadata, POSTs JSON to `/backend/front-end/public/lead-caravan/inquiries`. Client-side required-field guard mirrors backend; **honeypot field `companyWebsite`**; UTM capture; 429 handling. Config/limits in `public/site-config.js` mirror the Kotlin contract (`LeadCaravanInquiryModels.kt`).
- **"Booking" sub-flow** is informational only: radio bookingType + day/time written to hidden fields and prepended to the message. No calendar, no availability, no double-booking surface (correct — it's a request, resolved by humans).
- **Square checkout** (`public/checkout.js`): four kinds (`test`/`fixed`/`tier`/`custom`). GETs public config from `/backend/.../payments/config`, tokenizes card via Square Web SDK, POSTs to `/backend/.../payments/charge`. **Browser never sets the charged amount** — server resolves it; custom amount clamped client- AND server-side; honeypot parity. Solid design.
- Deploy: `.deploy/leadcarvan-nginx.conf` proxies `/backend` to the gateway; static otherwise.

### bookwithbenji — PARTIAL (client-only mailto)
- `public/site.js`: renders date chips (next N business days, excludes weekends) + static time slots from `window.BOOKWITHBENJI_CONFIG`, then builds a **`mailto:` handoff**. On submit it `preventDefault`s, stashes the request in `localStorage`, and the user must click the mailto link. **No backend submission, no real availability, no double-booking concept.** Slots are static config, not a calendar.
- This is NOT the tenant-keyed booking backend described in repo memory — that lives in `services/` and is not wired into this static site.

### wa-aas — REAL LOGIC (thin proxy / tenancy)
- **Auth reverse-proxy** (`src/app/api/auth/[...path]/route.ts`): forwards `/api/auth/*` (GET/POST) to `APP_SHELL_ORIGIN`, passing through cookie/origin/accept/content-type, `redirect: "manual"`, strips hop-by-hop headers. Auth itself is delegated to app-shell.
- **Published-site preview / multi-tenancy** (`src/lib/backend.ts`, `custom-hostname/page.tsx`, `site-preview/[shareToken]/page.tsx`): resolves a tenant site by **`shareToken`** or by **normalized hostname** (`x-forwarded-host`/`host`, lowercased, port/trailing-dot stripped) against `/backend/front-end/public/...`. Tenancy keying is delegated to the backend; the site just forwards the host/token.
- Auth UX constants in `src/app/authFlow.ts` (`PASSWORD_MIN_LENGTH = 12`) mirror backend policy.

### yoursolarinfo / yourhvacinfo — STATIC, lead-capture NON-FUNCTIONAL
- Generated entirely from `src/lib/site.mjs` via `[...route].astro`. Page content is education/affiliate-referral copy.
- Forms are **native HTML with no JS interception** (`public/assets/analytics.js` only pushes dataLayer events; it does not submit). Quick-quote = `method="get" action="/contact/"`; installer-partner application = `method="post" action="/contact/"`. See Finding F1.

### oneandonlybenji — PURE STATIC
- Personal-brand site. No forms, no fetch, no mailto. `contact.astro` is link-routing only (CTA → `https://bookwithbenji.com`, `/media/`). JSON-LD `ContactPage`. Nothing to audit for business-logic correctness.

## Findings (severity-tagged)

### F1 — HIGH (verified): solar/HVAC lead-capture forms submit to a static route; submissions are lost
- `yoursolarinfo/src/lib/site.mjs:1306` — installer-partner application `<form ... method="post" action="/contact/">` collecting company PII (name, license numbers, insurance status, **compliance contact email**, consent checkboxes). Same pattern: `:1073`, `:1137` (quick-quote, `method="get"`).
- `yourhvacinfo/src/lib/site.mjs:478`, `:655` — same quick-quote and contact forms.
- **What's wrong:** sites are `output: "static"` (nginx web root). A `POST` to a static `/contact/` has no handler → 405 / no capture; the `GET` quick-quote forms merely navigate to `/contact/` with query params that no page reads. `analytics.js` fires `partner_application_submit` into dataLayer, so analytics will report "submissions" that **never reach any store or webhook**. No `_worker.js`/`functions`/serverless and no nginx config for these two sites in-tree.
- **Impact:** every solar/HVAC lead and partner application is silently dropped (and a POST likely shows the user a 405). For affiliate/referral lead-gen properties this is the primary conversion path. Could be intentional pre-launch placeholder, but as committed it is non-functional. *Distinguish:* verified non-functional given static output; intent (placeholder vs bug) unconfirmed.

### F2 — LOW (verified): bookwithbenji booking is mailto-only with no availability backing
- `bookwithbenji/public/site.js:88-114, 207-240`. Time slots are static config (`["10:00 AM", ...]`), not real availability; "submission" just builds a `mailto:`. No double-booking protection because nothing is booked server-side.
- **Impact:** acceptable for a request-only flow, but the UI implies live scheduling. No data integrity risk. Note the hardcoded fallback recipient `benji@oneandonlybenji.com` (`site.js:7`) — owner email, not a secret.

### F3 — LOW (verified): leadcarvan booking-confirmation gate is client-trust only
- `leadcarvan/public/app.js:124, 192-247` — `bookingConfirmed` flag gates form visibility/submit client-side; trivially bypassable via devtools.
- **Impact:** minimal — backend independently requires name/email/message, and booking fields are informational metadata, not authorizing anything.

### F4 — INFO (verified): wa-aas localhost fallbacks if env unset
- `src/app/api/auth/[...path]/route.ts:3` (`DEFAULT_APP_SHELL_ORIGIN = http://localhost:3000`) and `src/lib/backend.ts:11` (`http://localhost:8080`).
- **Impact:** if `APP_SHELL_ORIGIN` / `INTERNAL_API_BASE_URL` are unset in prod, auth and site-preview silently target localhost and fail. Env-driven; low, but no startup guard.

### Negative findings (verified clean)
- **No hardcoded secrets/API keys** in any live site (`public/`, `src/`). Square `applicationId`/`locationId` are fetched from the backend config endpoint, not embedded. Only matches were password-policy constants and test fixtures.
- leadcarvan inquiry + checkout handlers have honeypots, UTM capture, 429 handling, and server-authoritative amounts — no client-side price tampering surface.
- wa-aas auth proxy correctly forwards cookies and uses `redirect: "manual"` + `cache: "no-store"`.

## Gaps & Risks
- **F1 is the material risk:** two production-shaped lead-gen sites that cannot capture a lead. Decide placeholder-vs-bug and either wire a real endpoint (mirror leadcarvan's `/backend/.../inquiries` pattern) or remove the form affordance.
- **Backend not reviewed:** leadcarvan inquiry/charge and wa-aas preview/tenancy correctness (rate-limit enforcement, amount clamping, host→tenant resolution, RLS) live in `services/App-Shell/...` and `services/...` and were out of scope. The clients are well-built but server-side validation/tenancy is unverified here.
- **Template scaffolds** (`*/templates/*`) carry their own lead-capture/webhook logic; if any are ever promoted to a live build, re-audit (localStorage-only persistence + client-side lead scoring in the Integrated Factoring scaffold).

## Summary
Of the six Active sites, **leadcarvan** (lead inquiry + Square checkout) and **wa-aas** (auth proxy + multi-tenant published-site preview) carry real, well-engineered business logic with server-authoritative amounts, honeypots, and host/token-based tenancy delegated to the backend; **bookwithbenji** is a client-only mailto booking-request builder (no real availability); **oneandonlybenji** is pure static; and **yoursolarinfo/yourhvacinfo** are static education/referral sites whose lead and partner forms post to a static `/contact/` route and capture nothing. No hardcoded secrets were found in any live site. Top 3 findings:
1. **HIGH — F1:** solar/HVAC lead + installer-partner forms submit to a static route (`yoursolarinfo/src/lib/site.mjs:1306`, `:1073`; `yourhvacinfo/src/lib/site.mjs:478`, `:655`) with no backend/serverless handler — all submissions (incl. partner PII) silently lost; analytics still reports them.
2. **LOW — F2:** bookwithbenji "booking" (`bookwithbenji/public/site.js`) is mailto-only with static, non-authoritative time slots — UI implies live scheduling.
3. **INFO — F4:** wa-aas falls back to `localhost:3000`/`localhost:8080` with no guard if `APP_SHELL_ORIGIN`/`INTERNAL_API_BASE_URL` are unset in prod (`route.ts:3`, `backend.ts:11`).
