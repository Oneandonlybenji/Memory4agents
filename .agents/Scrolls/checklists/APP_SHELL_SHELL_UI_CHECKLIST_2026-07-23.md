---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/app-shell-shell-ui.md
source-basename: app-shell-shell-ui.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_SHELL_UI_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# APP_SHELL_SHELL_UI — execution checklist

Source report: `app-shell-shell-ui.md` (`.agents/reports/strategy-and-assessments/business-logic-review/app-shell-shell-ui.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — app-shell-app (shell UI) — sections: Scope & Coverage; Business Logic Map; Findings; Gaps & Risks; Summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-shell-ui.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scope & Coverage

- [ ] Assess & close: **`mobile-app/` (Expo) — FULL read.** Every business-logic file: `lib/shellRegistry.ts`, `lib/workspaceCards.ts`, `lib/config.ts`, `lib/auth.ts`, `hooks/useShellRegistry.ts`, `hooks/useAuth.ts`, `data/workspaces.ts`, and the wiring file `src/App.tsx`. This is the **only substantial LIVE business logic in scope** and was reviewed end to end.
- [ ] Assess & close: **`shell_components/` — logic files read in full**, presentational primitives skimmed. Read: `AccountSwitcher.tsx`, `launchpad-brand.tsx`, `OnboardingMilestoneLink.tsx`, `WorkspaceWelcomeCard.tsx`, `AppRouteStatusNotice.tsx`, `index.ts`, `README.md`. The remaining ~80 files (`button`, `card`, `dialog`, charts, etc.) are the Radix/design-system primitive source for `@wa-aas/ui-kit` and are **purely presentational** — not reviewed line-by-line, no business logic expected or found.
- [ ] Assess & close: **`shell_pages/` — SAMPLED + provenance established.** Read `README.md`, `ViewOptionsPage.tsx`, `ViewOptionsRedirect.tsx`, `CacheBustRedirect.tsx`; grepped TODO/FIXME/deprecated and routing references across all ~93 files. I did **not** read every page. Justification below: the directory is documented and verified **LEGACY/UNWIRED**.
- [ ] Assess & close: **`content/` — SAMPLED, not exhaustive.** Read `integrations/src/cohorts.ts` + `integrations/src/index.ts` deeply, glanced at `schema-core`. The other ~10 content packages (audiences, campaigns, notifications, tracking, decks, offers, etc.) were **not** reviewed; they are JSON-backed content packages with their own `index.ts`/tests.
- [ ] Assess & close: **`desktop/` — FULL read** of the small surface: `main.cjs`, `_shared/main.cjs`, `_shared/create-next-desktop-main.cjs`, `electron-builder.json`.

### Phase 3 — Business Logic Map

- [ ] Assess & close: **Auth (PKCE).** `lib/auth.ts` runs an OAuth/PKCE flow: generates `code_verifier`, derives S256 challenge, opens the shell's `/auth/mobile/callback` in an in-app auth browser, receives a one-time `code` on the `waaas://auth` deep link, exchanges it at `/api/auth/mobile-token`, stores the session token in the device keychain. `hooks/useAuth.ts` exposes `{token,status,error,busy,signIn,signOut}`.
- [ ] Assess & close: **Registry fetch + connection state.** `hooks/useShellRegistry.ts` fetches the registry with the bearer token, modeling `checking | online | offline | unauthorized` (401 → `unauthorized` via `RegistryAuthError`), with abort-on-refresh. `lib/shellRegistry.ts` normalizes envelopes and exposes `registryLaunchHref` (prefers `ln` → `href` → `path`).
- [ ] Assess & close: **Gating → cards.** `lib/workspaceCards.ts#buildWorkspaceCards` is the gating rule: when `online`, the registry is sole source of truth — filters `accessGranted !== false`, excludes `admin`, maps to cards with tone from `accessGranted`/`effectiveEnabled`/`runtimeStatus`. When **not** online, returns static `fallbackWorkspaces` (5 hardcoded workspaces) so the screen isn't blank. `data/workspaces.ts` holds presentation-only metadata (label/category/summary/accent) + static fallback launch paths.
- [ ] Assess & close: **Launch.** `src/App.tsx` opens workspace/action launch paths via `Linking.openURL(buildLaunchUrl(path))` into the web shell.
- [ ] Assess & close: `launchpad-brand.tsx#resolveLaunchpadHref` — nav rule: rewrites a local-dev `/launchpad` href to the dev shell on port 3000 when on `localhost/127.0.0.1/::1` and a non-3000 port (so subapp dev servers link back to the real launchpad).
- [ ] Assess & close: `AccountSwitcher.tsx` — agency client-account switcher; **purely presentational** (container owns data + `onSwitch`). No logic to verify.
- [ ] Assess & close: `OnboardingMilestoneLink.tsx`, `WorkspaceWelcomeCard.tsx` — **orphaned duplicates** of the canonical onboarding components (see Findings F1).
- [ ] Assess & close: `AppRouteStatusNotice.tsx` — one-line re-export of `@wa-aas/app-shell/offline/AppRouteStatusNotice` (logic lives out of scope).

### Phase 4 — Findings

- [ ] Assess & close: **Behavioral drift (verified):** the shell_components copy of `OnboardingMilestoneLink.tsx` is missing the `first_action.completed` branch that the canonical version has — i.e. it does **not** call `reportShellFirstActionCompleted(...)` or `void activateOnboarding(...)` (`diff` against `src/app-shell/onboarding/OnboardingMilestoneLink.tsx` confirms the canonical file adds these; shell_components copy ends at `reportAppOnboardingMilestone`). `WorkspaceWelcomeCard.tsx` also differs (token values). Anyone who "fixes" the shell_components copy is editing dead, behind code.
- [ ] Assess & close: **Boundary violation (verified):** these two files import app-internal paths into the design-system primitive source — `WorkspaceWelcomeCard.tsx:4` `import { getShellAppById } from "../routes"` and `OnboardingMilestoneLink.tsx:4-8` `@/app-shell/...`, `@/app/observability/...`, `@/app/components/...`. The README states primitives must be importable via `@wa-aas/ui-kit` with no `apps/**` coupling.
- [ ] Assess & close: **Mirror propagation (verified):** `tooling/generate-kit.mjs` walks **all** files (`walk(ROOT)`), so both orphans ARE copied into `design_system/base/mirrored-components/apps/app-shell-app/shell_components/` (confirmed present, dated 2026-06-26). The generator shims `@/`-style aliases (so `OnboardingMilestoneLink`'s imports get a host-shim), but it explicitly skips **relative** imports (`isRelative` filter), so `WorkspaceWelcomeCard.tsx`'s `../routes` is a **dangling relative import in the mirror** — `apps/app-shell-app/routes` does not exist there.
- [ ] Assess & close: **Severity hinges on (not verified, needs a build run):** whether the `@wa-aas/ui-kit` package type-checks/bundles non-exported mirrored files. Neither orphan is exported by `shell_components/index.ts` (only `launchpad-brand` is), so if the package compiles only its barrel surface this is confined cruft + drift (MEDIUM). If it type-checks all mirrored files, the dangling `../routes` is a build break (HIGH).
- [ ] Assess & close: **Impact:** divergent onboarding logic in two places (the live one in `src/`, a stale one in the shared kit source), a boundary the README promises is clean, and a latent ui-kit build hazard. **Recommendation:** delete both from `shell_components/` (canonical versions already live in `src/app-shell/onboarding/`) and regenerate the mirror.
- [ ] Assess & close: Four overlapping "cache-bust / view-options" artifacts: `ViewOptionsPage.tsx` (self-described "EMERGENCY CACHE-BUSTING REDIRECT ... DO NOT MODIFY", line 5-11), `ViewOptionsPageNew.tsx` (766 lines, the real one), `ViewOptionsRedirect.tsx`, `CacheBustRedirect.tsx`.
- [ ] Assess & close: `shell_pages/CacheBustRedirect.tsx:5` imports `"../../lib/route-loader"` → resolves to `apps/app-shell-app/lib/route-loader`, but **there is no top-level `lib/`** (verified; the real loader is `src/sandbox/src/lib/route-loader.ts`). It also imports `useNavigate` but never uses `navigate` (uses `window.location.href`).
- [ ] Assess & close: `ViewOptionsPage.tsx:102` says "Redirecting ... in 3 seconds" but the redirect (`window.location.href`, line 27) fires immediately with no timer — copy/behavior mismatch.

### Phase 5 — Gaps & Risks

- [ ] Assess & close: **F1 final severity is unverified** — resolving it needs a `bun run --cwd design_system/base/mirrored-components` build / ui-kit `check-types` to see if non-exported mirrored files are compiled. I did not run builds (read-only review).
- [ ] Assess & close: **`content/` is sampled, not exhaustive** — ~10 packages (audiences, campaigns, notifications, tracking, decks, offers, outbound, paid-traffic, posts, lead-magnets, etc.) were not opened; a config-drift bug there could exist undetected.
- [ ] Assess & close: **`shell_pages/` not read page-by-page** — justified by the verified UNWIRED status; if any page is later re-wired during redistribution, its logic should be re-reviewed at that time.
- [ ] Assess & close: **mobile-app token expiry UX:** registry 401 surfaces "Session expired. Sign out and sign in again." (`App.tsx:144`) but there's no auto-refresh/re-auth — acceptable for the current scope, noting as a known limitation, not a bug.

### Phase 6 — Summary

- [ ] Assess & close: **F1 (MEDIUM, suspected HIGH):** `shell_components/{OnboardingMilestoneLink,WorkspaceWelcomeCard}.tsx` are stale duplicates of the canonical `src/app-shell/onboarding/*` (the shell_components copy of `OnboardingMilestoneLink` is missing the `first_action.completed` reporting/activation logic), they leak `@/...` and `../routes` app-internal imports into the ui-kit primitive source, and the mirror generator copies them into `@wa-aas/ui-kit` where `WorkspaceWelcomeCard`'s `../routes` dangles. Delete and regenerate.
- [ ] Assess & close: **F4/F5 (LOW):** `desktop/` template leftovers — `_shared/main.cjs` has a broken `require` (`./_shared/_shared/...`) and is a dead Tech-app variant, and `electron-builder.json` is branded "WA-AAS Tech" while the live entry ships the Sandbox.
- [ ] Assess & close: **F2 (LOW):** mobile `mobileActions` (incl. `admin → /workspace/admin`) render unconditionally, bypassing the registry gating used for workspace cards; not a real bypass (server enforces) but a UX/consistency wart.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-shell-ui.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
