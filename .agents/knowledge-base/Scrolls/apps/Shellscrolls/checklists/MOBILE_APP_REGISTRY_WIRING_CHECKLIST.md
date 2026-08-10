# Mobile App — Registry Wiring & Honest Data Checklist

**Created:** 2026-06-26
**Scope:** `apps/app-shell-app/mobile-app/src/app` (Expo / React Native companion app)
**Source:** `.agents/reports/frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md`
**Owner:** platform-ui

Fixes the three findings from the mobile-app review: the dead registry→launch override
(field mismatch), the static-only card list, and the fabricated metrics.

## Verified payload contract (`GET /api/registry` → `apps[]`)
Each app object carries: `id`, `name`, `ln` (launch href incl. query, e.g. `/crm?dataSource=backend`),
`href` (basePath, e.g. `/crm`), `path` (`/workspace/<id>`), `enabled`, `effectiveEnabled`,
`accessGranted`, `runtimeStatus` (`"healthy" | "degraded" | "planned"`).
Source of truth: `apps/app-shell-app/src/lib/workspaceRegistry.ts` (build at the `.map`, ~L195–216)
+ `lib/workspaceAccess.ts` (`getWorkspaceAccessContext`).

## Tier 1 — Fix broken registry wiring
- [x] Update `ShellRegistryApp` in `src/lib/shellRegistry.ts` to the real payload fields (`ln`/`href`/`path`/`name`/`enabled`/`effectiveEnabled`/`accessGranted`/`runtimeStatus`), with a comment pointing at the shell source-of-truth type.
- [x] Resolve launch href as `ln || href || path` (fixes the empty `launchPaths` map).
- [x] Drive the "Registry"/"Ready"/"Watch" counts and online badge from live registry data, not the static array length.

## Tier 2 — Live card list
- [x] Extract pure logic (registry-app → card model, tone mapping, launch-href resolution) into a typed module `src/lib/workspaceCards.ts` so it type-checks and is reviewable.
- [x] Render workspace cards from `registry.apps` filtered by `accessGranted !== false`, decorated with static presentation metadata (label/category/summary/accent) keyed by `id`; unknown ids fall back to registry `name`.
- [x] Fallback to the static list ONLY when offline / checking / signed-out — when online, trust the registry (empty → empty state, not fake apps).

## Tier 3 — Remove fabricated data
- [x] Drop the fake `metric` ("18 active deals", "$12.4k pending", …) and fabricated `nextAction` CTAs from `src/data/workspaces.ts` and the card UI.
- [x] Derive card status/tone from `runtimeStatus` + `accessGranted` (healthy→ready, degraded/planned→watch, no access→blocked) instead of hardcoded `status`/`tone`.
- [x] Keep the card layout faithful — remove fabricated rows, do not invent new structure.

## Verify
- [x] `bun run check-types:mobile` passes (note: Expo runtime + `/api/registry` cannot be exercised in this env — type-check only).
- [x] Update `.agents/reports/frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md` so the 🔴 finding reflects the fix (type-checked, runtime unverified here).
