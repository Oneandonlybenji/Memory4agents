# Wave 4 / Verifier 2

## Proxy verdicts
- MULTI_AGENT_REVIEW:58 — CONFIRMED, FLIPPED. `normalizedRequestHostname()` (proxy.ts ~692-706)
  only reads `x-forwarded-host` after the direct `Host` is already loopback; `localDevelopmentAllowed`
  (~1103-1111) AND-gates on `isLocalDevRouteAffordanceEnabled()` (~792-797, env opt-in). Tests
  `never lets a client-supplied x-forwarded-host promote...` (983) and `denies a spoofed
  x-forwarded-host...` (1340) exist and assert this. Ran `bun test proxy.test.ts`: 66 pass/7 fail,
  fails identical to implementer's report (pre-existing, unrelated sandbox/entitlement tests).
- PLATFORM:47 (both halves) — CONFIRMED, FLIPPED. (a) `stripInternalTrustHeaders`/`hasInternalTrustHeaders`
  (128-147) strip `x-wa-aas-*` via `sanitizedRequestInit`, applied on every non-redirect return.
  (b) `localDevelopmentAllowed` gated by the env-var affordance check. Both proven by dedicated
  test describe blocks.
- PLATFORM:54 — header-stripping clause CONFIRMED, FLIPPED with severity note (see below).

## PLATFORM:54 severity re-check
Independently ran `rg -n "loadWorkspaceRegistryForRequest"` across all .ts/.tsx/.js/.mjs repo-wide:
only hits are the definition (`apps/app-shell-app/src/lib/workspaceRegistry.ts:288`) and its own
test file — **zero production callers**. `rg -n "resolveIdentitySession\("` shows exactly two
production consumers: `apps/app-shell-app/src/app/api/identity/session/route.ts` (echoes caller's
own headers back — no escalation) and `workspaceRegistry.ts`'s `loadWorkspaceRegistryForRequest`
(itself uncalled). **Implementer's severity downgrade is CONFIRMED, not understated** — the
`isPlatformAdmin` escalation path has no live caller. Header-forgery surface is closed regardless
(defense-in-depth, as claimed).

## Retirement audit — rows checked + verdicts
All CONFIRMED correct, filesystem checked directly for each:
1. DRIFT:71 (crm typescript skew fixed) — `apps/crm-app/package.json` has no `typescript` field;
   `apps/crm-app/src/app/package.json:84` pins `^6.0.3`. CORRECT.
2. DRIFT:72/111/122 (sandbox merged) — `apps/sandbox` absent; `apps/app-shell-app/src/sandbox`
   present. CORRECT.
3. DRIFT:98 (app-shell-next identity mismatch retired) — `services/App-Shell/platform/app-registry/apps.yml`
   has `id: admin`; `libraries/platform/app-shell/src/manifest/subapps.json` has `id: front-end`;
   `launch/module-catalog.yml` lists `app-shell-app` (path apps/app-shell-app) and `front-end`
   (path apps/front-end/src/app) as separate entries; both dirs exist on disk. CORRECT — NOT resting
   on the rename-as-removal mistake (this row is about two distinct app identities, not path
   existence).
4. DRIFT:119 (project-management npm lockfile gone) — neither
   `apps/project-management-app/package-lock.json` nor the old path exists. CORRECT.
5. ADR_UI_KIT:53 (shell_components authoring home) — `apps/app-shell-app/shell_components/`
   populated (AccessibilityGuide.tsx etc). CORRECT.
6. ADR_UI_KIT:54 (@wa-aas/ui-kit consumption) — `design_system/base/mirrored-components/package.json`
   name is `@wa-aas/ui-kit`; `apps/crm-app/src/app/package.json` depends on it via `workspace:*`.
   CORRECT.
7. ADR_UI_KIT:55/56 (libraries/platform/ui shim, sandbox_components location) — both paths exist
   as described. CORRECT.

Cross-check for the rename-vs-removal trap: confirmed the retirement pass did NOT mark
CLEANUP_STRATEGY's `apps/app-shell-next/platform-ops/scripts/` finding or DRIFT's
`tools/model-inventory/out/inventory.json` finding as RETIRED — both correctly kept STILL-LIVE
with the rename noted. Also independently re-verified the pass's non-retirement correction that
`apps/customer-success-app/{services,libraries,scripts}` are still git-tracked symlinks
(`git ls-files -s` → mode 120000, confirmed) — reinforces the pass was rigorous, not just
retiring things wholesale. `[RETIRED]`/`[N/A]` markers use non-`[x]` text and do not inflate the
counted-done total.

## Rows flipped
- `.agents/Scrolls/checklists/APP_SHELL_APP_MULTI_AGENT_REVIEW_2026_06_15_CHECKLIST_2026-07-23.md:58`
- `.agents/Scrolls/checklists/APP_SHELL_PLATFORM_CHECKLIST_2026-07-23.md:47`
- `.agents/Scrolls/checklists/APP_SHELL_PLATFORM_CHECKLIST_2026-07-23.md:54`

`CORE:68` confirmed correctly left `- [ ]` (out of my edit scope, verifier 1 owns it).

## Corrections made
None — all sampled retirement decisions verified correct; no reversions needed.
