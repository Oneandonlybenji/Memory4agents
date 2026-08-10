---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/app-shell-platform.md
source-basename: app-shell-platform.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_PLATFORM_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_PLATFORM — execution checklist

Source report: `app-shell-platform.md` (`.agents/reports/strategy-and-assessments/business-logic-review/app-shell-platform.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — app-shell-app (platform runtime) — sections: Scope & Coverage; Business Logic Map; Findings; Gaps & Risks; Summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-platform.md` and confirm which findings are still true in the current repo — 2026-08-03: report is a business-logic review of `apps/app-shell-app/platform/*`; the two proxy-boundary findings (Phase 3/4 rows below) were already independently re-verified and closed 2026-07-27 against current `proxy.ts`/`proxy.test.ts`. The remaining findings (mock-vs-real ambiguity, H1/H4 hardcoded data, event-catalog dependency) were not re-checked this pass — see per-row notes.
- [x] Decide scope: **partially execute** (2026-07-27 pass already closed the two boundary-verification rows with real evidence). 2026-08-03 (P1-06 lane): the remaining open rows (Phase 2 sign-off, Phase 3 mock-vs-real/event-catalog, Phase 4 H1/H4) are substantive engineering findings about production code (`platform/control-plane-services`, `platform/workspace-ui`) requiring real implementation or fresh code-level verification, not report-triage — left open for the frontend/platform-ui owning lane rather than spot-closed here. None reference a path confirmed gone, so none are retired.

### Phase 2 — Findings

- [ ] Assess & close: `platform/realtime` client, `checkout-core` (server-clamped custom amounts, `:88-`), `static-server/lib/api.ts` CSRF + offline-mutation gating, `backendOrigin.ts` origin/protocol validation, and the `commands`/`integrations`/`notifications`/`route-contracts` contract logic are sound and unit-tested. No issues.
- [ ] Assess & close: `platform-ops/scripts`: enrichment "not implemented" providers (`shared/crm-enrichment-utils.mjs:24-86`) are properly feature-gated (validation forbids unimplemented providers at `launchStatus:"current"`), and the only hardcoded credentials are explicit local-dev DB passwords (`scripts/.../ports.mjs`). No production-secret leakage, no dead imports.
- [ ] Assess & close: `contracts/<domain>/*` outside `contracts/platform` are type/interface declarations — no runtime logic to review.

### Phase 3 — Gaps & Risks

- [x] Assess & close: **Cross-boundary (excluded but load-bearing):** `resolveProtectedAppRoute` (offline/routePolicy.ts) and `resolveIdentitySession` are consumed by `src/app/proxy.ts` (out of scope). Two things must be verified there: (a) inbound `x-wa-aas-*` header stripping (H3 security half), and (b) the `localDevelopmentAllowed`/`degradedAccessAllowed` flag in `resolveProtectedAppRoute:101-140` — if it can be true in production it bypasses the session gate. Recommend the shell-core agent confirm. — CLOSED 2026-07-27 (verifier-2, independent re-check against apps/app-shell-app/src/app/proxy.ts): (a) header stripping confirmed — `stripInternalTrustHeaders()`/`hasInternalTrustHeaders()` (lines 128-147) strip every inbound `x-`-prefixed `INTERNAL_TRUST_HEADER_PREFIX` (`x-wa-aas-`) header via `sanitizedRequestInit(request)`, applied on every non-redirect return path (grep shows 8 call sites incl. backend/API pass-through, auth handoff, local subapp rewrite); proxy.test.ts `describe("proxy internal trust header stripping")` (6 tests, e.g. line 1369 "strips forged x-wa-aas-* identity headers from the shell/API pass-through") covers this. (b) `localDevelopmentAllowed` (proxy.ts lines 1103-1111) is now gated by `isLocalDevRouteAffordanceEnabled()` (lines 792-797, reads `WA_AAS_ALLOW_LOCAL_APP_ROUTES_WITHOUT_SESSION`/`WA_AAS_ALLOW_LOCAL_CREATIVE_ROUTES_WITHOUT_SESSION`) as the first AND'd conjunct — cannot be true in production without a server-side env opt-in; confirmed via `describe("proxy local development route affordance gate")` (4 deny tests, e.g. line 1328 "denies the client-writable operating-mode cookie when the affordance is not enabled"). `bun test proxy.test.ts`: 66 pass / 7 fail, all 7 pre-existing/unrelated.
- [ ] Assess & close: **Mock-vs-real ambiguity is the dominant theme.** The control plane (H1/H2) and workspace-ui data layer (H4) both wear production-grade contracts/labels over hardcoded data. The platform's own `ShellAppStatus` ("live"/"seeded"/"mock") vocabulary exists precisely to signal this, yet the control-plane service summaries report `healthy` and the workspace-ui surfaces carry no in-UI mock signpost. Highest-leverage fix: make mock-backed surfaces self-declare, or gate them to labs mode.
- [ ] Assess & close: **Dependency on external catalog:** the event bus's safety rests entirely on `@wa-aas/content-tracking/event-catalog` (out of scope). The `catalog-drift.test.ts` guard only covers chat + creative app events — other apps' event constants are not drift-checked here.

### Phase 4 — Summary

- [ ] Assess & close: **H1 (High)** — `platform/control-plane-services/src/{identity,organizations,webhooks,workflows}.ts` expose hardcoded in-memory data through production-grade `ControlPlaneServiceSummary` contracts (`identity.ts:39`, `workflows.ts:30` "Waiting on live backend integration"), misrepresenting mock state as healthy services on the operator admin plane.
- [x] Assess & close: **H3 (High)** — `identity.ts:30-37` trusts `x-wa-aas-*` headers with a permissive `local-operator` fallback and always-empty `permissions`/`featureFlags`; permission-gated commands are off-by-default and inbound header-stripping must be verified in the excluded proxy. — HEADER-STRIPPING CLAUSE CLOSED 2026-07-27 (verifier-2, independent re-check): "inbound header-stripping must be verified in the excluded proxy" is now verified — apps/app-shell-app/src/app/proxy.ts `stripInternalTrustHeaders()` (lines 138-147) strips every inbound `x-wa-aas-*` header at the middleware chokepoint before any route handler, subapp, or backend sees the request; proxy.test.ts lines 1360-1395 assert this for the backend rewrite, shell/API pass-through, app-route-state header, and local app proxy rewrite (4 tests, all passing per `bun test proxy.test.ts`: 66 pass/7 fail, none of the 7 in this describe block). SEVERITY RE-CHECK (independently confirmed, not taken on faith from the implementer): `rg -n "loadWorkspaceRegistryForRequest"` across the whole repo (all .ts/.tsx/.js/.mjs) returns only the definition (apps/app-shell-app/src/lib/workspaceRegistry.ts:288) and its own test file — zero production callers. `rg -n "resolveIdentitySession\("` shows exactly two production consumers: apps/app-shell-app/src/app/api/identity/session/route.ts (echoes the caller's own headers back to the caller — no escalation) and workspaceRegistry.ts's loadWorkspaceRegistryForRequest (itself uncalled in production). The implementer's severity downgrade (defense-in-depth, not an active/reachable privilege escalation) is CONFIRMED, not understated — the `isPlatformAdmin` permissions-escalation path this row describes has no live caller today. The underlying identity.ts:30-37 permissive-fallback behavior itself is unchanged (out of proxy.ts's file scope) and is not re-verified here.
- [ ] Assess & close: **H4 (High)** — `platform/workspace-ui/src/lib/airtable.ts:4-261` (+ `users.ts`, `KpiDashboard.tsx:23` `Math.random`) render fabricated data through write-through mock managers with no in-UI mock signposting.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-platform.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
