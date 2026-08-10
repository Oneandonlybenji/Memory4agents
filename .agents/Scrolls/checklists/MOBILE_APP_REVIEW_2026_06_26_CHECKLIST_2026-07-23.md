---
status: active
source-report: .agents/reports/frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md
source-basename: MOBILE_APP_REVIEW_2026-06-26.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/MOBILE_APP_REVIEW_2026_06_26_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# MOBILE_APP_REVIEW_2026_06_26 — execution checklist

Source report: `MOBILE_APP_REVIEW_2026-06-26.md` (`.agents/reports/frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Mobile App Review — WA-AAS Mobile — sections: Summary; Architecture; What it does; Findings; Recommendations; Files reviewed.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — What it does

- [ ] Assess & close: generates a code verifier, derives an S256 challenge, opens the shell's `/auth/mobile/callback?code_challenge=…` in an in-app auth browser (`expo-web-browser`);
- [ ] Assess & close: the shell route (`apps/app-shell-app/src/app/auth/mobile/callback/route.ts`) bounces through `/login` if no session, then mints a one-time code bound to the challenge and deep-links back to `waaas://auth?code=…`;
- [ ] Assess & close: the app exchanges code + verifier at `POST /api/auth/mobile-token`, which re-validates the session against the backend before returning the `sessionToken`;
- [ ] Assess & close: token is persisted to the device keychain via `expo-secure-store`.

### Phase 3 — Recommendations

- [ ] Assess & close: **Fix the registry field mismatch** — map `ln` (the actual payload field) in `src/lib/shellRegistry.ts` so launch paths come from the shell. Low effort, unblocks the only dynamic behavior the screen was designed for.
- [ ] Assess & close: **Wire cards/metrics to live registry data** — render the workspace list and counts from `registry.apps` (with the static array as a fallback only), replacing the hardcoded metrics.
- [ ] Assess & close: **Clarify the web target's purpose** — decide whether the web build is a shipped surface or a dev convenience, and document it.
- [ ] Assess & close: **(Optional hardening)** Add a server-side single-use nonce store for mobile auth codes, as already noted in the route's own comments.

### Phase 4 — Files reviewed

- [ ] Assess & close: `apps/app-shell-app/mobile-app/src/app/` — `app.json`, `package.json`, `index.ts`, `README.md`, `src/App.tsx`, `src/data/workspaces.ts`, `src/hooks/{useAuth,useShellRegistry}.ts`, `src/lib/{auth,config,shellRegistry}.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/auth/mobile/callback/route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/auth/mobile-token/route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/app/api/registry/route.ts`
- [ ] Assess & close: `apps/app-shell-app/src/lib/workspaceRegistry.ts` (payload `ln` field confirmation)

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
