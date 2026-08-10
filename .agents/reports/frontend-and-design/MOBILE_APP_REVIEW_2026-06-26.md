# Mobile App Review — WA-AAS Mobile

**Date:** 2026-06-26
**Scope:** `apps/app-shell-app/mobile-app/src/app` (Expo / React Native companion app)
**Type:** Code review / assessment (read-only — no code changed)

---

## Summary

WA-AAS Mobile is an **Expo / React Native companion app** that builds for **iOS, Android, and web** from one codebase (scheme `waaas://`, bundle id `com.waaas.mobile`). It is **not** a native re-implementation of the product surfaces — it is a thin **launcher / "command center"**: one screen that authenticates against the web shell, shows a status panel and workspace cards, then **hands off to the web shell by opening URLs**.

The **auth flow is the substantive, working part** and is well-built (PKCE S256, secure keychain storage, server endpoints implemented). The **dashboard is largely a placeholder** (static mock metrics), and the one piece meant to make it dynamic — registry-driven launch paths — is **broken by a field-name mismatch**.

Module status in `module-catalog.yml`: `transitional`, owner `platform-ui`. A committed `dist/` (exported Expo build) exists; no evidence of store deployment.

---

## Architecture

~9 small source files: one screen (`src/App.tsx`), two hooks (`useAuth`, `useShellRegistry`), three lib modules (`auth`, `config`, `shellRegistry`), one static data file (`data/workspaces.ts`).

Config: `EXPO_PUBLIC_WEB_ORIGIN` (default `http://localhost:3000`) — the reachable app-shell origin. On a physical phone this must be the machine's LAN address.

The app does **not** embed or re-render the shell. Tapping a card calls `Linking.openURL(buildLaunchUrl(path))`, opening the workspace in the device browser against the configured origin.

---

## What it does

### 1. Auth — real and reasonably hardened (PKCE)
`src/lib/auth.ts` runs a proper OAuth-style PKCE S256 flow:
- generates a code verifier, derives an S256 challenge, opens the shell's `/auth/mobile/callback?code_challenge=…` in an in-app auth browser (`expo-web-browser`);
- the shell route (`apps/app-shell-app/src/app/auth/mobile/callback/route.ts`) bounces through `/login` if no session, then mints a one-time code bound to the challenge and deep-links back to `waaas://auth?code=…`;
- the app exchanges code + verifier at `POST /api/auth/mobile-token`, which re-validates the session against the backend before returning the `sessionToken`;
- token is persisted to the device keychain via `expo-secure-store`.

Both server endpoints exist and the design documents its residual gap honestly: single-use is enforced by a 60s TTL + PKCE binding, **not** a server-side nonce store.

### 2. Registry sync
`useShellRegistry` calls `GET /api/registry` with `Authorization: Bearer <token>`. That route (`apps/app-shell-app/src/app/api/registry/route.ts`) resolves the bearer through `runWithSessionToken` — the same backend access check the browser session uses. It drives the connection badge (checking / online / offline / unauthorized), the "Registry" count, and pull-to-refresh.

### 3. Launching
Cards and quick actions open `buildLaunchUrl(path)` against `EXPO_PUBLIC_WEB_ORIGIN` via `Linking.openURL`. Hand-off to the browser; the shell is not embedded.

---

## Findings

> **Update 2026-06-26 — Tiers 1–3 implemented** (see `.agents/apps/Shellscrolls/checklists/MOBILE_APP_REGISTRY_WIRING_CHECKLIST.md`). Verified by `bun run check-types:mobile` (green). **Runtime is unverified in this environment** — Expo can't run here and `/api/registry` needs an authenticated, running backend. The findings below are retained for history with their resolution noted.

### 🟢 (was 🔴) Registry → launch override was dead code (field-name mismatch) — FIXED
The mobile client's `ShellRegistryApp` read `app.launchHref || app.path`, but the shell's registry payload uses **`ln`** for the launch href (confirmed in `apps/app-shell-app/src/lib/workspaceRegistry.ts`, `app/workspace/page.tsx`, and `workspaceRegistry.test.ts`, e.g. `ln: "/chat?dataSource=backend"`). Neither `launchHref` nor `path` existed on the payload, so `registry.launchPaths` was **always empty** and launches silently fell back to the hardcoded path.
**Fix:** `ShellRegistryApp` now mirrors the real payload (`ln`/`href`/`path`/`accessGranted`/`effectiveEnabled`/`runtimeStatus`); `registryLaunchHref()` resolves `ln || href || path`. The empty `launchPaths` map was removed — cards carry their own resolved launch path.

### 🟢 (was 🟡) Dashboard mock data — FIXED
The fabricated `metric` ("18 active deals", "$12.4k pending", …) and `nextAction` CTAs were removed from `src/data/workspaces.ts` and the card UI. Cards now render from `registry.apps` (filtered by `accessGranted`), decorated with static presentation metadata (label/category/summary/accent) keyed by id; status/tone derive from `runtimeStatus` + `accessGranted`. The static list is used only as an offline/signed-out fallback. Ready/Watch/Registry counts come from the live card set. **Note:** real numeric KPIs (deal counts, $ pending) are intentionally gone rather than faked — surfacing them needs a backend metrics endpoint that does not yet exist.

### 🟡 Web target overlaps the shell
It builds for web and just deep-links to the same shell origin, so the web build is largely redundant with the shell itself. Worth confirming it's intended as a dev convenience rather than a shipped surface.

### 🟢 Code quality (good for its size)
Clean separation (lib / hooks / screen), abort-controller'd registry fetch, dark-mode theming, accessibility roles + labels on pressables, and honest inline security comments.

---

## Recommendations

1. **Fix the registry field mismatch** — map `ln` (the actual payload field) in `src/lib/shellRegistry.ts` so launch paths come from the shell. Low effort, unblocks the only dynamic behavior the screen was designed for.
2. **Wire cards/metrics to live registry data** — render the workspace list and counts from `registry.apps` (with the static array as a fallback only), replacing the hardcoded metrics.
3. **Clarify the web target's purpose** — decide whether the web build is a shipped surface or a dev convenience, and document it.
4. **(Optional hardening)** Add a server-side single-use nonce store for mobile auth codes, as already noted in the route's own comments.

---

## Files reviewed
- `apps/app-shell-app/mobile-app/src/app/` — `app.json`, `package.json`, `index.ts`, `README.md`, `src/App.tsx`, `src/data/workspaces.ts`, `src/hooks/{useAuth,useShellRegistry}.ts`, `src/lib/{auth,config,shellRegistry}.ts`
- `apps/app-shell-app/src/app/auth/mobile/callback/route.ts`
- `apps/app-shell-app/src/app/api/auth/mobile-token/route.ts`
- `apps/app-shell-app/src/app/api/registry/route.ts`
- `apps/app-shell-app/src/lib/workspaceRegistry.ts` (payload `ln` field confirmation)
