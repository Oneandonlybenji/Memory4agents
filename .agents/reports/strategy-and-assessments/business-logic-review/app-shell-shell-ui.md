# Business Logic Review — app-shell-app (shell UI)

Scope owner: shell UI surface of `apps/app-shell-app` — `shell_pages/`, `shell_components/`, `content/`, `mobile-app/`, `desktop/`. Read-only review. Repo root: `/mnt/wsl/.../app-shell-structure` branch.

## Scope & Coverage

Verified-vs-suspected is tagged per finding. What I actually read:

- **`mobile-app/` (Expo) — FULL read.** Every business-logic file: `lib/shellRegistry.ts`, `lib/workspaceCards.ts`, `lib/config.ts`, `lib/auth.ts`, `hooks/useShellRegistry.ts`, `hooks/useAuth.ts`, `data/workspaces.ts`, and the wiring file `src/App.tsx`. This is the **only substantial LIVE business logic in scope** and was reviewed end to end.
- **`shell_components/` — logic files read in full**, presentational primitives skimmed. Read: `AccountSwitcher.tsx`, `launchpad-brand.tsx`, `OnboardingMilestoneLink.tsx`, `WorkspaceWelcomeCard.tsx`, `AppRouteStatusNotice.tsx`, `index.ts`, `README.md`. The remaining ~80 files (`button`, `card`, `dialog`, charts, etc.) are the Radix/design-system primitive source for `@wa-aas/ui-kit` and are **purely presentational** — not reviewed line-by-line, no business logic expected or found.
- **`shell_pages/` — SAMPLED + provenance established.** Read `README.md`, `ViewOptionsPage.tsx`, `ViewOptionsRedirect.tsx`, `CacheBustRedirect.tsx`; grepped TODO/FIXME/deprecated and routing references across all ~93 files. I did **not** read every page. Justification below: the directory is documented and verified **LEGACY/UNWIRED**.
- **`content/` — SAMPLED, not exhaustive.** Read `integrations/src/cohorts.ts` + `integrations/src/index.ts` deeply, glanced at `schema-core`. The other ~10 content packages (audiences, campaigns, notifications, tracking, decks, offers, etc.) were **not** reviewed; they are JSON-backed content packages with their own `index.ts`/tests.
- **`desktop/` — FULL read** of the small surface: `main.cjs`, `_shared/main.cjs`, `_shared/create-next-desktop-main.cjs`, `electron-builder.json`.

Cross-references into `src/**` and `platform/**` (other reviewers' scope) were read only to confirm wiring (e.g. `src/app-shell/routes.ts`, `src/app-shell/onboarding/*`, the ui-kit mirror generator).

## Business Logic Map

**Live business logic in this scope is concentrated in `mobile-app/`.** Everything else is either presentational, content-config, thin bootstrap, or dead.

### 1. mobile-app/ — registry-driven launchpad (LIVE)
The Expo app is a mobile launchpad over the shell's `GET /api/registry`:
- **Auth (PKCE).** `lib/auth.ts` runs an OAuth/PKCE flow: generates `code_verifier`, derives S256 challenge, opens the shell's `/auth/mobile/callback` in an in-app auth browser, receives a one-time `code` on the `waaas://auth` deep link, exchanges it at `/api/auth/mobile-token`, stores the session token in the device keychain. `hooks/useAuth.ts` exposes `{token,status,error,busy,signIn,signOut}`.
- **Registry fetch + connection state.** `hooks/useShellRegistry.ts` fetches the registry with the bearer token, modeling `checking | online | offline | unauthorized` (401 → `unauthorized` via `RegistryAuthError`), with abort-on-refresh. `lib/shellRegistry.ts` normalizes envelopes and exposes `registryLaunchHref` (prefers `ln` → `href` → `path`).
- **Gating → cards.** `lib/workspaceCards.ts#buildWorkspaceCards` is the gating rule: when `online`, the registry is sole source of truth — filters `accessGranted !== false`, excludes `admin`, maps to cards with tone from `accessGranted`/`effectiveEnabled`/`runtimeStatus`. When **not** online, returns static `fallbackWorkspaces` (5 hardcoded workspaces) so the screen isn't blank. `data/workspaces.ts` holds presentation-only metadata (label/category/summary/accent) + static fallback launch paths.
- **Launch.** `src/App.tsx` opens workspace/action launch paths via `Linking.openURL(buildLaunchUrl(path))` into the web shell.

### 2. shell_components/ — ui-kit primitive source (mostly presentational)
Source-of-truth for `@wa-aas/ui-kit` primitives (per `shell_components/README.md`), mirrored into `design_system/base/mirrored-components/...` by `tooling/generate-kit.mjs`. Business-logic-bearing items:
- `launchpad-brand.tsx#resolveLaunchpadHref` — nav rule: rewrites a local-dev `/launchpad` href to the dev shell on port 3000 when on `localhost/127.0.0.1/::1` and a non-3000 port (so subapp dev servers link back to the real launchpad).
- `AccountSwitcher.tsx` — agency client-account switcher; **purely presentational** (container owns data + `onSwitch`). No logic to verify.
- `OnboardingMilestoneLink.tsx`, `WorkspaceWelcomeCard.tsx` — **orphaned duplicates** of the canonical onboarding components (see Findings F1).
- `AppRouteStatusNotice.tsx` — one-line re-export of `@wa-aas/app-shell/offline/AppRouteStatusNotice` (logic lives out of scope).

### 3. content/ — content-config packages
`content/integrations/` is a real config map: `cohorts.ts` defines `INTEGRATION_EVENT_NAMES`, `INTEGRATION_COHORT_DEFINITIONS`, and a provider credential matrix (required/optional fields, env vars, profile/team/backend support flags) driven by `data/credential-matrix.json`; `index.ts` layers a capability taxonomy (api/sdk/mcp/webhook/oauth/...) on `@wa-aas/content-schema-core`. Has tests (`credential-matrix.test.ts`, `index.test.ts`). Other packages not reviewed.

### 4. desktop/ — Electron bootstrap (thin)
`desktop/main.cjs` is the live entry (per `tool/package.json` `desktop:dev` → `apps/sandbox sandbox 4124 /sandbox`); `_shared/create-next-desktop-main.cjs` spawns the Next standalone server on `127.0.0.1:<port>` and `loadURL`s it. No app-switching logic; one window, one base path.

### 5. shell_pages/ — LEGACY / UNWIRED (dead)
`shell_pages/README.md` declares the ~93 pages **not wired into the app** (no barrel, not in `route-contract.ts`, imported nowhere). Verified independently: zero non-test imports; the live sandbox routes import the **identical** files from `src/sandbox/src/pages/**` (358 tsx; `diff` of `ViewOptionsPageNew.tsx` = IDENTICAL). A redistribution plan exists (`.agents/reports/frontend-and-design/SHELL_PAGES_REDISTRIBUTION_STRATEGY.md`).

## Findings

### F1 — MEDIUM (suspected HIGH): stale onboarding duplicates leak app-internal imports into the ui-kit primitive source
`shell_components/OnboardingMilestoneLink.tsx` and `shell_components/WorkspaceWelcomeCard.tsx` are **divergent stale copies** of the canonical `src/app-shell/onboarding/*` components (which are the ones actually consumed by `src/app/launchpad/page.tsx` and `src/app/components/LaunchpadPage.tsx`).
- **Behavioral drift (verified):** the shell_components copy of `OnboardingMilestoneLink.tsx` is missing the `first_action.completed` branch that the canonical version has — i.e. it does **not** call `reportShellFirstActionCompleted(...)` or `void activateOnboarding(...)` (`diff` against `src/app-shell/onboarding/OnboardingMilestoneLink.tsx` confirms the canonical file adds these; shell_components copy ends at `reportAppOnboardingMilestone`). `WorkspaceWelcomeCard.tsx` also differs (token values). Anyone who "fixes" the shell_components copy is editing dead, behind code.
- **Boundary violation (verified):** these two files import app-internal paths into the design-system primitive source — `WorkspaceWelcomeCard.tsx:4` `import { getShellAppById } from "../routes"` and `OnboardingMilestoneLink.tsx:4-8` `@/app-shell/...`, `@/app/observability/...`, `@/app/components/...`. The README states primitives must be importable via `@wa-aas/ui-kit` with no `apps/**` coupling.
- **Mirror propagation (verified):** `tooling/generate-kit.mjs` walks **all** files (`walk(ROOT)`), so both orphans ARE copied into `design_system/base/mirrored-components/apps/app-shell-app/shell_components/` (confirmed present, dated 2026-06-26). The generator shims `@/`-style aliases (so `OnboardingMilestoneLink`'s imports get a host-shim), but it explicitly skips **relative** imports (`isRelative` filter), so `WorkspaceWelcomeCard.tsx`'s `../routes` is a **dangling relative import in the mirror** — `apps/app-shell-app/routes` does not exist there.
- **Severity hinges on (not verified, needs a build run):** whether the `@wa-aas/ui-kit` package type-checks/bundles non-exported mirrored files. Neither orphan is exported by `shell_components/index.ts` (only `launchpad-brand` is), so if the package compiles only its barrel surface this is confined cruft + drift (MEDIUM). If it type-checks all mirrored files, the dangling `../routes` is a build break (HIGH).
- **Impact:** divergent onboarding logic in two places (the live one in `src/`, a stale one in the shared kit source), a boundary the README promises is clean, and a latent ui-kit build hazard. **Recommendation:** delete both from `shell_components/` (canonical versions already live in `src/app-shell/onboarding/`) and regenerate the mirror.

### F2 — LOW (informational): mobile static `mobileActions` are not registry-gated
`mobile-app/src/app/src/App.tsx:150` renders all of `mobileActions` (`data/workspaces.ts:73` — `admin → /workspace/admin`, `dashboard → /`, `sandbox → /sandbox`) **unconditionally**, regardless of `auth.status` or registry `accessGranted`. The deliberate registry gating in `buildWorkspaceCards` (which *excludes* `admin` via `EXCLUDED_IDS` and filters `accessGranted`) is bypassed for these quick-actions. **Not a security bypass** (verified mechanism): the action only `Linking.openURL`s the web shell path; access control is enforced server-side when the web shell loads `/workspace/admin`. Impact is a UX wart — an "Admin" button (tone `blocked`) is shown to every user including signed-out, and will deep-link them to a page they may not be allowed into. Suspected intentional; flagging for confirmation.

### F3 — LOW: `content/integrations` gating-relevant data lives in shell scope but is consumed cross-app
`content/integrations/src/cohorts.ts` + `index.ts` define an integration credential/capability matrix and cohort rules (`profilePageSupport`, `teamPageSupport`, `backendRuntimeSupport`, capability `status: available|partial|planned`). This is content-config, well-structured and test-backed, but it carries product-gating semantics (which integrations are usable where) inside `apps/app-shell-app/content/` while being designed for cross-app consumption. No correctness bug found (sampled only); noting as a placement/ownership observation for the consolidated review.

### F4 — LOW: `desktop/_shared/main.cjs` has a broken `require` and is stale/dead
`desktop/_shared/main.cjs:1` does `require("./_shared/create-next-desktop-main.cjs")`, which from inside `_shared/` resolves to `desktop/_shared/_shared/create-next-desktop-main.cjs` — **does not exist** (verified). The file is also a stale Tech-app variant (`workspaceDir: apps/tech-app`, port 4123) while the live entry `desktop/main.cjs` launches the Sandbox (port 4124). No code references `_shared/main.cjs` (verified), so it's dead — but it's a broken, misleading template leftover.

### F5 — LOW: `desktop/electron-builder.json` branding contradicts the entry it ships
`electron-builder.json` declares `"appId": "com.waaas.tech"`, `"productName": "WA-AAS Tech"`, while `desktop/main.cjs` bootstraps the **Sandbox** surface (`windowTitle: "WA-AAS Sandbox"`, `/sandbox`, port 4124). Config drift: a packaged desktop build would be branded "Tech" but run the Sandbox app. Verified by reading both files.

### F6 — LOW (within already-dead code): cache-bust page cluster + broken import in `shell_pages/`
All inside the verified **UNWIRED** `shell_pages/` tree (see Map §5), so these are tech-debt within acknowledged dead code, not live bugs — listed for the redistribution effort:
- Four overlapping "cache-bust / view-options" artifacts: `ViewOptionsPage.tsx` (self-described "EMERGENCY CACHE-BUSTING REDIRECT ... DO NOT MODIFY", line 5-11), `ViewOptionsPageNew.tsx` (766 lines, the real one), `ViewOptionsRedirect.tsx`, `CacheBustRedirect.tsx`.
- `shell_pages/CacheBustRedirect.tsx:5` imports `"../../lib/route-loader"` → resolves to `apps/app-shell-app/lib/route-loader`, but **there is no top-level `lib/`** (verified; the real loader is `src/sandbox/src/lib/route-loader.ts`). It also imports `useNavigate` but never uses `navigate` (uses `window.location.href`).
- `ViewOptionsPage.tsx:102` says "Redirecting ... in 3 seconds" but the redirect (`window.location.href`, line 27) fires immediately with no timer — copy/behavior mismatch.
- Duplicate page pairs: `AgentsPage.tsx` (531) / `AgentsPage2.tsx` (799), `ViewOptionsPage` / `ViewOptionsPageNew`.
- `EventsManager.tsx` carries hardcoded "deprecated" sample events; `HooksManagementPage.tsx` hardcodes `Deprecated` hook status — all static demo data.

## Gaps & Risks

- **F1 final severity is unverified** — resolving it needs a `bun run --cwd design_system/base/mirrored-components` build / ui-kit `check-types` to see if non-exported mirrored files are compiled. I did not run builds (read-only review).
- **`content/` is sampled, not exhaustive** — ~10 packages (audiences, campaigns, notifications, tracking, decks, offers, outbound, paid-traffic, posts, lead-magnets, etc.) were not opened; a config-drift bug there could exist undetected.
- **`shell_pages/` not read page-by-page** — justified by the verified UNWIRED status; if any page is later re-wired during redistribution, its logic should be re-reviewed at that time.
- **mobile-app token expiry UX:** registry 401 surfaces "Session expired. Sign out and sign in again." (`App.tsx:144`) but there's no auto-refresh/re-auth — acceptable for the current scope, noting as a known limitation, not a bug.

## Summary

The only substantial *live* business logic in this shell-UI scope is the **mobile-app Expo launchpad**, and it is genuinely well-built: a correct PKCE auth flow, keychain token storage, and a clean registry-as-source-of-truth gating model (`buildWorkspaceCards`) with sensible offline/unauthorized fallbacks — no correctness bugs found there beyond a minor UX wart (F2). Most of the rest of the scope is presentational (the `shell_components` ui-kit primitives), content-config (`content/integrations`), thin bootstrap (`desktop/`), or **dead**: `shell_pages/` (~93 files) is documented and verified UNWIRED, an exact duplicate of `src/sandbox/src/pages/**`, so its cache-bust cruft and broken imports (F6) are tech-debt inside already-dead code, not live defects. The one finding that touches a live, shared surface is the onboarding-component drift (F1).

**Top 3 findings:**
1. **F1 (MEDIUM, suspected HIGH):** `shell_components/{OnboardingMilestoneLink,WorkspaceWelcomeCard}.tsx` are stale duplicates of the canonical `src/app-shell/onboarding/*` (the shell_components copy of `OnboardingMilestoneLink` is missing the `first_action.completed` reporting/activation logic), they leak `@/...` and `../routes` app-internal imports into the ui-kit primitive source, and the mirror generator copies them into `@wa-aas/ui-kit` where `WorkspaceWelcomeCard`'s `../routes` dangles. Delete and regenerate.
2. **F4/F5 (LOW):** `desktop/` template leftovers — `_shared/main.cjs` has a broken `require` (`./_shared/_shared/...`) and is a dead Tech-app variant, and `electron-builder.json` is branded "WA-AAS Tech" while the live entry ships the Sandbox.
3. **F2 (LOW):** mobile `mobileActions` (incl. `admin → /workspace/admin`) render unconditionally, bypassing the registry gating used for workspace cards; not a real bypass (server enforces) but a UX/consistency wart.
