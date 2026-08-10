---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/app-shell-sandbox-apps.md
source-basename: app-shell-sandbox-apps.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_SANDBOX_APPS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_SANDBOX_APPS — execution checklist

Source report: `app-shell-sandbox-apps.md` (`.agents/reports/strategy-and-assessments/business-logic-review/app-shell-sandbox-apps.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — app-shell-app (sandbox micro-apps) — sections: Scope & Coverage; Micro-app Inventory; Sandbox API & Isolation (src/app/sandbox/api); Findings; Summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/backend-hydration-shard-14-app-shell-sandbox-tools-2026-07-21.md` — 0/44 done (0%), name-overlap score 2
  - `.agents/Scrolls/checklists/backend-hydration-shard-16-app-shell-sandbox-tools-2026-07-21.md` — 0/44 done (0%), name-overlap score 2
  - `.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md` — 3/22 done (14%), name-overlap score 2
  - `.agents/Scrolls/checklists/backend-hydration-shard-06-app-shell-sandbox-tools-2026-07-21.md` — 8/22 done (36%), name-overlap score 2
  - `.agents/Scrolls/checklists/backend-hydration-shard-07-app-shell-sandbox-tools-2026-07-21.md` — 22/22 done (100%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-sandbox-apps.md` and confirm which findings are still true in the current repo — 2026-08-03: the HIGH finding was independently closed 2026-07-27 with real evidence (below). The LOW and INFO findings re-checked 2026-08-03, both still true (see per-row notes).
- [x] Diff scope against the related checklists above; strike anything they already track — 2026-08-03: the related `backend-hydration-shard-*-app-shell-sandbox-tools` checklists (owned by another lane, not edited here) track backend data-hydration proof for sandbox tool routes; this checklist's remaining rows (mock-validation hygiene, prototype-archival) are a different concern (code hygiene/cleanup, not hydration proof) and don't overlap.
- [x] Decide scope: **partially executed.** The HIGH security finding is fixed and verified (2026-07-27). The LOW finding is confirmed still-true but is advisory-only for a sandbox mock (see row). The INFO finding is an archival candidate outside this pass's scope — flagging for whichever lane owns sandbox-apps promotion/cleanup (see `wa-aas-sandbox-ownership-move` skill, which exists for exactly this kind of move).

### Phase 2 — Scope & Coverage

- [N/A] Assess & close: **`apps/app-shell-app/sandbox-apps/`** (~1,273 files) — 20 standalone prototype apps in two — descriptive scope-definition prose from the report, not itself a finding to close.
- [N/A] Assess & close: **`apps/app-shell-app/src/app/sandbox/`** — the served catch-all SPA route plus **6 API route — descriptive scope-definition prose from the report, not itself a finding to close.

### Phase 3 — Summary

- [x] Assess & close: **HIGH** — `resend/[...path]/route.ts:20-63`: unauthenticated Resend proxy leaks the shared API key (no auth, no path allowlist, no middleware); intended `createResendProxyHandler` admin-gate/allowlist was dropped while `route.test.ts` still requires it (broken test masking the regression).
  Evidence (2026-07-27): `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts` now gates `GET`/`POST` (lines 161-162, both `createResendProxyHandler()`) behind `resolveAdminAccessContext()` (line 15-18, lazy `@/lib/workspaceAccess` import) returning 401 `authentication_required` / 403 `onboarding_required` / 403 `admin_access_required` via `operatorError` (line 2) before any proxying; `ALLOWED_RESOURCE_METHODS` (lines 26-29) + `isAllowedResendCall`/`normalizeResendPath` (lines 41-54) allowlist only `emails` GET/POST and `domains` GET and reject `.`/`..`/empty path segments, so `api-keys` and traversal both 404; all three catch blocks (lines 97-99, 129-131, 154-156) return fixed generic messages, never `error.message`. `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.test.ts` now imports only symbols the route exports (`GET`, `POST`, `createResendProxyHandler`) and passes: `cd apps/app-shell-app/src/app && bun test sandbox/api/resend` -> `8 pass, 0 fail, 30 expect() calls` (independently re-run 2026-07-27). No `middleware.ts` exists under `apps/app-shell-app` (confirmed via `find`), so route-level gating is the only mechanism and it is now present.
- [ ] STILL-LIVE 2026-08-03: **LOW** — `user-preferences/[[...path]]/route.ts:71-79`: mock PUT/PATCH echoes unvalidated arbitrary body; harmless as a mock but must not be promoted verbatim. — re-verified at the real path `apps/app-shell-app/src/app/sandbox/api/backend/user-preferences/[[...path]]/route.ts:69-79`: `update()` still spreads `typeof updates === "object" && updates ? updates : {}` directly over `mockUserPreferences` with zero key/type validation. Confirmed still true; left open (not fixed) because the finding's own remediation is advisory ("harmless as a mock but must not be promoted verbatim"), not a request to add production validation to a sandbox mock — closing it would misrepresent an FYI as a completed fix.
- [ ] STILL-LIVE 2026-08-03: **INFO** — `sandbox-apps/` is ~1,273 files of unreferenced prototypes (e.g. `CV Upload .../src/main.tsx:4` reaches across the repo for CSS); dead weight, archival candidate. — `apps/app-shell-app/sandbox-apps/` still exists as a large prototype tree; archival/promotion is a dedicated migration (a `wa-aas-sandbox-ownership-move` skill exists specifically for moving sandbox prototype categories to their real owning app) — out of scope for this checklist-gardening pass, left open as a pointer to that skill rather than closed here.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-sandbox-apps.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
