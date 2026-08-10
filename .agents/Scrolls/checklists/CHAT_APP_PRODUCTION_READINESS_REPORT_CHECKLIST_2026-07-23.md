---
status: active
source-report: .agents/reports/app-chat/CHAT_APP_PRODUCTION_READINESS_REPORT.md
source-basename: CHAT_APP_PRODUCTION_READINESS_REPORT.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/CHAT_APP_PRODUCTION_READINESS_REPORT_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CHAT_APP_PRODUCTION_READINESS_REPORT — execution checklist

Source report: `CHAT_APP_PRODUCTION_READINESS_REPORT.md` (`.agents/reports/app-chat/CHAT_APP_PRODUCTION_READINESS_REPORT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat App — Production Readiness Report — sections: Executive summary; P0 — Blocking (fix first); P1 — High (resilience & correctness); P2 — Medium; P3 — Low / polish; Done well (don't re-flag); Suggested sequencing.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` — 111/128 done (87%), name-overlap score 2
  - `.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md` — 39/87 done (45%), name-overlap score 2
  - `.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` — 58/67 done (87%), name-overlap score 2
  - `.agents/Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md` — 1/42 done (2%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/legacy/PRODUCTION_READINESS_CHECKLIST.md` — 29/41 done (71%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/CHAT_APP_PRODUCTION_READINESS_REPORT.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive summary

- [ ] Assess & close: **Type checking is a false green** — `tsc --noEmit` checks ZERO app source files (broken `include` glob), and the tsconfig doesn't even parse under the installed TypeScript. Real type errors are hidden.
- [ ] Assess & close: **The assistant hangs forever on a slow provider** — no timeout on the LLM fetch, so the "safe deterministic fallback" never fires on a hang (only on settle).

### Phase 3 — P0 — Blocking (fix first)

- [ ] Assess & close: **File:** `apps/chat-app/src/app/tsconfig.json`
- [ ] Assess & close: `include` is `["src/**/*.ts", "src/**/*.tsx", ...]`, resolved relative to the tsconfig dir (`src/app/`) → `src/app/src/**`, **which does not exist**. Real source sits directly under `src/app/` (`logic/`, `contexts/`, `hooks/`, …). `tsc --listFilesOnly` processes only 3 chat-app files (next config + generated types). **"0 errors" means tsc skipped the entire application.**
- [ ] Assess & close: Also: `"ignoreDeprecations": "5.0"` is invalid under the installed TS 6.0.3 → `error TS5101`, so the script **exits non-zero before checking anything** as committed.
- [ ] Assess & close: Also: most `paths` aliases point at `../../packages/libraries/contracts/...`, a tree the repo CLAUDE.md says **does not exist** (real shared libs live under `libraries/`). These mappings are stale/broken.
- [ ] Assess & close: **Fix:** (a) set `"ignoreDeprecations": "6.0"`; (b) correct `include` to the real layout (`"*.ts", "*.tsx", "logic/**/*", "contexts/**/*", "hooks/**/*", "api/**/*", "data/**/*", "models/**/*", "utils/**/*", "settings/**/*", "memory/**/*", "observability/**/*", "notifications/**/*", ".next/types/**/*.ts"`) — or move source under an actual `src/` dir; (c) repoint `paths` to `libraries/...`; (d) plan to drop `baseUrl` (removed in TS 7).
- [ ] Assess & close: `logic/chatRooms.ts:125` — `ChatRoomBehavior` not assignable to room-kind union; `:374` dead branch (`"team"` vs `"sandbox"` "no overlap").
- [ ] Assess & close: `hooks/useChatDirectoryData.tsx:162` — `"sandbox"` not in the room-kind union.
- [ ] Assess & close: `logic/projectInbox.ts:760,770` — `.id` access on `unknown`.

### Phase 4 — P1 — High (resilience & correctness)

- [ ] Assess & close: **Files:** `src/features/assistant/llm-plugin.ts:320,380`; consumed in `src/app/hooks/useChatMessageActions.ts:135–208`
- [ ] Assess & close: `requestLlmAssistantReply` does `fetch(...)` with **no AbortController / timeout**. The deterministic `localReply` is appended only inside `.then`/`.catch` — i.e. only when the promise **settles**. A hang → no fallback ever → user sees their prompt followed by silence. Contradicts the README's "deterministic fallback is the safe default" (a hang isn't a "failure").
- [ ] Assess & close: **Fix:** wrap both assistant fetches in `AbortController` + timeout (the codebase already uses 4s in `offline-query.ts:76–81` and `runtimeDiagnostics.ts:74–86`); on timeout return `failureReason: 'timeout'` so the existing fallback branch renders `localReply`.
- [ ] Assess & close: **File:** `src/app/api/backend/proxy.ts:237–248`
- [ ] Assess & close: `fetch(targetUrl, requestInit)` to the Kotlin gateway catches connection failure (→502) but has **no timeout**. A gateway that accepts but never responds holds the Next worker open — the server-side half of P1.1, affecting **every** proxied chat call.
- [ ] Assess & close: **Fix:** add `AbortSignal.timeout(...)` to `requestInit.signal`; on abort return the existing 502.
- [ ] Assess & close: **Files:** `src/app/api/backend/proxy.ts:203–255`, `[...backendPath]/route.next.ts`; no `middleware.ts` exists in chat-app or the host shell.
- [ ] Assess & close: The facade checks method/allowlist/CSRF, then forwards with whatever session cookie the client sent — it never validates the session on the data-proxy path. **All authn/authz/tenant-isolation is delegated implicitly to the backend.** Acceptable ONLY if every allowlisted backend route independently enforces auth + tenant scoping.

### Phase 5 — P3 — Low / polish

- [ ] Assess & close: **P3.1** Plugin route (`api/openai/chat-plugin/tools/route.next.ts`): client-controlled `model` string interpolated into the Gemini URL (`:229`) with only a `models/` prefix check — validate against `^[\w.\-/]+$`. Dry-run plan leaks `endpoint`/`envKey` to client (`:336–351`) — omit. Provider `fetch` (`:287`) has no timeout. In-process rate limiter (`:42`) doesn't scale across instances and grows unbounded.
- [ ] Assess & close: **P3.2** Assistant rate limiter (live route) is per-process, keyed on session hash — back with Redis for multi-instance; add TTL eviction.
- [ ] Assess & close: **P3.3** — ✅ FIXED (closed 2026-06-15). ~~App-authored animations (~223 raw `transition-*`/`animate-spin` utilities) aren't gated by `prefers-reduced-motion` — add a universal reduced-motion reset to the shell baseline.~~ A universal reset now exists in `libraries/platform/app-shell/src/style/baseline.css:93-103` (`@media (prefers-reduced-motion: reduce)` zeros transition/animation durations + iteration count for `*, *::before, *::after`) and is live in compiled CSS. (forced-colors was already handled via `baseline.css`.)
- [ ] Assess & close: **P3.4** `ChatApp.tsx` is a 5,854-line god component (23 `useState`, 32 `useEffect`) — extract layout regions into memoized components; compounds P2.4.
- [ ] Assess & close: **P3.5** Lint: 22 biome warnings (non-blocking) — ~8 `noExplicitAny` (notably `useInboxController.ts:120` `(incoming: any)`), fixable `useImportType`/unused imports. Run `lint:fix`.
- [ ] Assess & close: **P3.6** — ✅ NOT-REAL (closed 2026-06-15). ~~`@wa-aas/ui` used sparingly (8 imports) — most primitives hand-rolled on tokens; opportunistically converge.~~ Claim was inverted (conflated `@wa-aas/ui` with the real package). Literal `@wa-aas/ui` imports: **0**; the app pulls primitives from `@wa-aas/ui-kit/primitives` across **22 files** (Card/Badge/Button/Input/Select/ScrollArea/…). No hand-rolled Button/Card/Input found — convergence already done.
- [ ] Assess & close: **P3.7** Offline reconnect refetch relies on Ably-driven custom path (`refetchOnReconnect:false`); a plain network blip that doesn't trip Ably could leave queries stale — wire manual refresh to `window` `online` event too.

### Phase 6 — Done well (don't re-flag)

- [ ] Assess & close: **Route allowlisting** is robust against SSRF/path-traversal: segments rebuilt via `encodeURIComponent`, anchored + method-scoped rules, fixed target host, good negative tests (`route-policy.test.ts`).
- [ ] Assess & close: **No secrets leak to client bundle** — provider keys read server-side only; `NEXT_PUBLIC_*` are flags/URLs only; no hardcoded secrets.
- [ ] Assess & close: **CSRF** double-submit token with `timingSafeEqual`; response header allowlist; cookie hardening (HttpOnly/Secure/SameSite, Domain stripped).
- [ ] Assess & close: **Error sanitization** — generic 502/401/503, no stack traces or upstream bodies forwarded.
- [ ] Assess & close: **Resilience** — real `ChatAppErrorBoundary`, tiered loading/error/empty gate with retry + runtime diagnostics, offline SW correctly bypasses all API requests, assistant fallback telemetry (dry-run/failed/fallback-used events), zero non-null assertions on member access, query results default to `[]`.
- [ ] Assess & close: **Frontend** — virtualized message list (`@tanstack/react-virtual`), `role="log"` + `aria-live` announcements, textbook accessible combobox composer, shared focus-trap hook across 8 dialogs, aggressive code-splitting (20 `React.lazy` panels), fully tokenized styling + FOUC-free dark mode, server/client state cleanly separated (react-query vs context).

### Phase 7 — Suggested sequencing

- [ ] Assess & close: **P0.1 + P0.2** — fix tsconfig, get real type checking, fix surfaced errors. _Everything else is unverifiable until this is done._
- [ ] Assess & close: **P1.1 + P1.2** — add timeouts (one shared pattern, two call sites) so the safe fallback actually triggers.
- [ ] Assess & close: **P1.3 + P1.4** — confirm backend auth/tenant enforcement; stop forwarding client IP headers.
- [ ] Assess & close: **P2** batch — error.tsx, SettingsContext memo, dialog focus trap, strict mode, priority tests.
- [ ] Assess & close: **P3** polish.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/CHAT_APP_PRODUCTION_READINESS_REPORT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
