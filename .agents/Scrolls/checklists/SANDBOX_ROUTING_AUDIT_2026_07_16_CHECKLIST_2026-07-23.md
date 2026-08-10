---
status: active
source-report: .agents/reports/frontend-and-design/SANDBOX_ROUTING_AUDIT_2026-07-16.md
source-basename: SANDBOX_ROUTING_AUDIT_2026-07-16.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/SANDBOX_ROUTING_AUDIT_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# SANDBOX_ROUTING_AUDIT_2026_07_16 — execution checklist

Source report: `SANDBOX_ROUTING_AUDIT_2026-07-16.md` (`.agents/reports/frontend-and-design/SANDBOX_ROUTING_AUDIT_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Sandbox Routing Audit — App Shell `/sandbox` — sections: Executive summary; Follow-up status update; Scope; Intended routing flow; Evidence; Runtime evidence and limitation; Findings; Recommended repair sequence.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/SANDBOX_ROUTING_AUDIT_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive summary

- [ ] Assess & close: The shell manifest registers `sandbox` at `/sandbox`.
- [ ] Assess & close: The App Shell proxy matches `/sandbox` and `/sandbox/:path*`.
- [ ] Assess & close: The proxy keeps Sandbox in-process instead of rewriting it to a separate subapp origin.
- [ ] Assess & close: The Next optional catch-all mounts the Sandbox client application for every `/sandbox/**` path.
- [ ] Assess & close: The client-side React Router uses `/sandbox` as its basename.
- [ ] Assess & close: Sandbox's app-local route contract and tests cover its internal routes and cross-app redirects.
- [ ] Assess & close: The App Shell's own canonical route contract did not document its filesystem route `/sandbox/:path*`. This was resolved by a later concurrent worktree change and is now covered by the passing App Shell route-contract test.
- [ ] Assess & close: The route-generation guard still treats Sandbox as a standalone `apps/sandbox` workspace even though the manifest declares it as a `shell-segment`.

### Phase 3 — Follow-up status update

- [ ] Assess & close: `/dashboards`
- [ ] Assess & close: `/sandbox/:path*`
- [ ] Assess & close: `/workspace/admin/view-as`
- [ ] Assess & close: `/:locale/i18n-example`

### Phase 4 — Scope

- [ ] Assess & close: Sandbox ownership and placement.
- [ ] Assess & close: Manifest and app-registry registration.
- [ ] Assess & close: App Shell proxy matching, auth gating, permission gating, and rewrite behavior.
- [ ] Assess & close: Next App Router catch-all mounting.
- [ ] Assess & close: React Router basename behavior.
- [ ] Assess & close: Sandbox and App Shell route-contract tests.
- [ ] Assess & close: Shell manifest and route-generation guards.
- [ ] Assess & close: Local HTTP behavior on ports `3000` and `13000`.

### Phase 5 — Evidence

- [ ] Assess & close: `apps/app-shell-app/src/app/sandbox`
- [ ] Assess & close: `apps/app-shell-app/src/sandbox`
- [ ] Assess & close: App id: `sandbox`
- [ ] Assess & close: Base path: `/sandbox`
- [ ] Assess & close: Auth policy: `admin-only`
- [ ] Assess & close: Frontend runtime: `shell-segment`
- [ ] Assess & close: Runtime port metadata: `3000`, shared with App Shell rather than a standalone Sandbox process
- [ ] Assess & close: `platform.admin`

### Phase 6 — Runtime evidence and limitation

- [ ] Assess & close: Port `3000` is serving another checkout.
- [ ] Assess & close: Its `307` and `200` responses cannot be attributed to the source inspected in this report.
- [ ] Assess & close: Browser-visible runtime proof remains open for the `/030b...` checkout.

### Phase 7 — Recommended repair sequence

- [ ] Assess & close: Recreate or reconfigure `wa-aas-app-shell` from the `/030b...` checkout.
- [ ] Assess & close: Verify the bind mount before route testing:
- [ ] Assess & close: Confirm `/workspace` resolves to the exact checkout path named at the top of this report.
- [ ] Assess & close: Repeat the following probes:
- [ ] Assess & close: Unauthenticated `/sandbox` should redirect to login with `returnTo=/sandbox`.
- [ ] Assess & close: Authenticated non-admin `/sandbox/**` should redirect to `/workspace/sandbox`.
- [ ] Assess & close: Platform-admin or explicitly enabled local lab access should render `/sandbox/**` in-process.
- [ ] Assess & close: A nested path such as `/sandbox/tools/dev` should load without an external subapp rewrite.

### Phase 8 — Acceptance criteria for closure

- [ ] Assess & close: Docker serves the exact `/030b...` checkout.
- [ ] Assess & close: `/sandbox` and a representative `/sandbox/**` nested path are proven live from that checkout.
- [ ] Assess & close: Unauthenticated, non-admin, and platform-admin route decisions are verified.
- [ ] Assess & close: The App Shell canonical route contract documents `/sandbox/:path*`.
- [ ] Assess & close: Sandbox no longer appears as a fake standalone-workspace violation in route-generation checks or their baseline.
- [ ] Assess & close: Sandbox route-contract tests and focused proxy tests pass.
- [ ] Assess & close: Remaining unrelated shell guard failures are reported separately rather than folded into Sandbox status.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/SANDBOX_ROUTING_AUDIT_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
