# Business Logic Review — app-shell-app (sandbox micro-apps)

## Scope & Coverage

Two areas in scope:

1. **`apps/app-shell-app/sandbox-apps/`** (~1,273 files) — 20 standalone prototype apps in two
   buckets (`admin-dashboard` ×5, `public-frontend` ×15). Per `sandbox-apps/README.md`, these are
   *"archived reference material / roadmap prototypes"* — Figma-Make / community Vite exports, each
   self-contained (its own `index.html`, `package.json`, `vite.config.ts`). **Confirmed not imported
   by the shell**: `grep -rl "sandbox-apps" apps/app-shell-app/src libraries` returns nothing, and
   only 1 of 1,273 files touches `localStorage`/`process.env` (a `ThemeContext`).
2. **`apps/app-shell-app/src/app/sandbox/`** — the served catch-all SPA route plus **6 API route
   files**. This is the security-sensitive boundary; all 6 routes were read in full.

**Coverage method:** full directory inventory + per-app file counts + repo-wide greps for secrets,
external network calls, storage/cookie/postMessage usage; targeted full reads of all 6 API routes,
the route handler, and sampled the form-heavy prototypes (CV Upload, DBS Multi-Step Form). Did **not**
read every prototype `.tsx` (infeasible and unnecessary — they are static template exports).

Note: the *actually-served* sandbox SPA source lives at `apps/app-shell-app/src/sandbox/src/`
(`micro-apps/` = `_micro-app-kit` + `tokeneyesyou-com` only), loaded via `@sandbox/next/ClientRoot`.
The `sandbox-apps/` folder in scope is the archived-prototype lane, *not* what renders at `/sandbox`.

## Micro-app Inventory

All 20 `sandbox-apps/` entries are client-only Vite prototypes with no backend, no network calls
(the single `https://api...` hit is documentation text in `DocsApp.tsx:444`), and no real secrets.

| Name (bucket) | Classification | Logic summary |
| --- | --- | --- |
| AI - Traffic (admin) | STATIC | Traffic-monitoring dashboard mockup; charts on hardcoded data. |
| AI CCTV Dashboard Design (admin) | STATIC | CCTV grid/dashboard presentational layout. |
| All-in-One Productivity Tool (admin) | STUB | Multi-pane productivity shell; mock Docs/Settings panels; only file in the set using a ThemeContext (localStorage). |
| CV Upload and Processing Interface (admin) | STATIC | CV upload screen with `FileReader`/`useState` file handling; **upload is simulated client-side**, no submit/backend. |
| Smart City Dashboard UI (admin) | STATIC | Smart-city KPI dashboard mockup. |
| 6. Before/After Image Slider (public) | STATIC | Image-comparison slider widget. |
| Cart Offer Progress Bar (public) | STATIC | E-commerce "spend more to unlock" progress bar; pure UI math on props. |
| DBS Multi-Step Form Application (public) | STATIC | UK DBS-check multi-step form; rich client validation + step state, **no submit handler / no backend**. |
| Digital magazine generator (public, 181 files) | STATIC | Largest prototype; magazine-layout templating, all static content. |
| Draincore Youth Website Homepage (public) | STATIC | Marketing homepage template. |
| Film Strip Photo Template (public) | STATIC | Photo-strip presentational template. |
| Glassmorphism Website Showcase (public) | STATIC | Glassmorphism component showcase (modal labels include "password" field — UI only). |
| Glassy Blue Crystal Search Bar (public) | STATIC | Styled search-bar component. |
| Google Play Feature Graphic (public) | STATIC | Static graphic/asset template. |
| Instagram Profile Mockup (public) | STATIC | IG profile UI mockup. |
| Language Selector Dropdown Design (public) | STATIC | i18n dropdown UI; no actual i18n wiring. |
| Newspaper Cuttings Template (public) | STATIC | Newspaper-clipping layout template. |
| Phone Number Login Design (public) | STATIC | Phone-login screen mockup; no auth logic (DesignRationale.tsx references "OTP/token" as copy). |
| QR Code Scanning Animation (public) | STATIC | QR-scan animation; no real scanning. |
| Tooltip Onboarding Flow (public) | STATIC | Onboarding tooltip walkthrough; local step state. |
| تطبيق جديد ("New App") (public) | STUB | Untitled/template starter export. |

**Net:** 0 REAL, 2 STUB, 18 STATIC. The two most "real-looking" (CV Upload, DBS form) have form
state + validation but **no data flow** — uploads/submits are simulated, so they classify STATIC.

## Sandbox API & Isolation (`src/app/sandbox/api`)

The served route is a force-dynamic catch-all (`[[...path]]/page.tsx` → `SandboxClientRoot.tsx` →
`@sandbox/next/ClientRoot`, `ssr:false`) handing every `/sandbox/**` path to a client `BrowserRouter`.
There is **no `middleware.ts` in `apps/app-shell-app`**, so these routes have no shared auth gate.

Six API routes:

| Route | Behavior | Auth/Isolation |
| --- | --- | --- |
| `backend/platform-events/route.ts` | Returns `{mode:"mock"}`; POST/PUT → 204 | Mock, no side effects — OK |
| `backend/platform-events/strategy/route.ts` | Returns `{strategy:"mock"}` | Mock — OK |
| `backend/user-preferences/[[...path]]/route.ts` | GET returns hardcoded prefs; PUT/PATCH echo merged body | Mock, no persistence — OK |
| `wcag/latest-report/route.ts` | Reads newest `../../reports/wcag/wcag-audit-*.json` off disk via `node:fs` | Path is regex-allowlisted (`wcag-audit-*.json`), no user input in path — OK |
| `resend/[...path]/route.ts` | **Open proxy to `https://api.resend.com/<path>`** using server `RESEND_API_KEY` | **NO auth, NO path allowlist** — see Finding 1 |
| `resend/[...path]/route.test.ts` | Tests assert admin-gating + resource allowlist | **References code that doesn't exist** — see Finding 1 |

## Findings

### 1. HIGH — Unauthenticated Resend proxy leaks the shared API key; impl regressed below its own test
`apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts:20-63`

`proxyRequest` forwards **any** `GET`/`POST` to `https://api.resend.com/<path>` with
`Authorization: Bearer ${process.env.RESEND_API_KEY}`. There is no auth check, no caller identity, no
path/method allowlist, and no middleware gating `/sandbox/api/*`. Anyone who can reach this Next route
can send email as the tenant and — because the path is unrestricted (`buildResendUrl` just joins the
catch-all) — hit privileged Resend resources such as `/api-keys` using the server's key.

The companion test (`route.test.ts:3,12-30`) imports **`createResendProxyHandler`** and asserts the
route *"requires admin access before forwarding the shared Resend key"* and *"allowlists the Resend
resources and methods"* (blocks `POST /api-keys` with 404, allows `POST /emails`). **`createResendProxyHandler`
does not exist in `route.ts`** (`grep` confirms it appears only in the test). So the secure factory was
either removed or never merged, leaving the insecure proxy in production while the test (a) documents
the intended controls and (b) cannot even import its dependency — it would fail/error at run, masking
the regression. Restore the admin-gated, allowlisted `createResendProxyHandler` the test expects.

### 2. LOW — Mock user-preferences PUT echoes arbitrary input
`apps/app-shell-app/src/app/sandbox/api/backend/user-preferences/[[...path]]/route.ts:71-79`

`update()` spreads the unvalidated request body over the mock object and returns it. No persistence and
clearly a mock, so impact is nil today, but if this stub is ever promoted as-is it accepts arbitrary
keys/values with no schema validation. Acceptable for a mock; flagged so it isn't promoted verbatim.

### 3. INFO — Archived prototypes reach across the repo for styles; not isolated builds
`apps/app-shell-app/sandbox-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/main.tsx:4`

`main.tsx` imports CSS via a deep `../../../../../../design_system/apps/roadmap/sandbox-apps/...` path.
Not a security issue (these prototypes aren't served), but it's a style-ownership/boundary smell if any
prototype is ever promoted. The `sandbox-apps/` tree as a whole is dead weight (~1,273 files, not
imported) — candidate for archival outside the app build path.

## Summary

The in-scope `sandbox-apps/` directory is **archived, presentational prototypes** — 18 STATIC + 2 STUB,
0 with real business logic, no secrets, no network calls, and **not imported by the shell** (dead weight,
not a live attack surface). The live boundary is the six `src/app/sandbox/api` routes; five are harmless
mocks, but the **Resend proxy is an unauthenticated open proxy that forwards the server's `RESEND_API_KEY`
to any `api.resend.com` path**, and its own test file expects an admin-gated, allowlisted handler
(`createResendProxyHandler`) that no longer exists in the route — a security regression that also breaks
the test's import. Fix that one route and the sandbox boundary is sound.

**Top 3 findings:**
1. **HIGH** — `resend/[...path]/route.ts:20-63`: unauthenticated Resend proxy leaks the shared API key (no auth, no path allowlist, no middleware); intended `createResendProxyHandler` admin-gate/allowlist was dropped while `route.test.ts` still requires it (broken test masking the regression).
2. **LOW** — `user-preferences/[[...path]]/route.ts:71-79`: mock PUT/PATCH echoes unvalidated arbitrary body; harmless as a mock but must not be promoted verbatim.
3. **INFO** — `sandbox-apps/` is ~1,273 files of unreferenced prototypes (e.g. `CV Upload .../src/main.tsx:4` reaches across the repo for CSS); dead weight, archival candidate.
