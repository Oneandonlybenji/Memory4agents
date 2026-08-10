# Chat App — Production Readiness Report

_Generated 2026-06-08. Scope: `apps/chat-app` (Next.js subapp, served at `/chat`). Read-only audit across four dimensions: API/security, resilience, build/types/tests, frontend quality._

## Executive summary

The chat app is, surprisingly, in **good shape on the surface** — virtualized message list, accessible composer, tokenized styling, real error boundary, deterministic assistant fallback, robust route allowlisting, 236 passing tests. Clean tech-debt metrics (1 TODO, 0 `console.log`, 0 `eslint-disable`).

But there are **two production-blocking issues that invalidate the green checkmarks**, plus a handful of high-priority resilience/security gaps:

1. **Type checking is a false green** — `tsc --noEmit` checks ZERO app source files (broken `include` glob), and the tsconfig doesn't even parse under the installed TypeScript. Real type errors are hidden.
2. **The assistant hangs forever on a slow provider** — no timeout on the LLM fetch, so the "safe deterministic fallback" never fires on a hang (only on settle).

Fix the P0/P1 items below before calling this production-ready.

---

## P0 — Blocking (fix first)

### P0.1 — `check-types` validates nothing (false green)
- **File:** `apps/chat-app/src/app/tsconfig.json`
- `include` is `["src/**/*.ts", "src/**/*.tsx", ...]`, resolved relative to the tsconfig dir (`src/app/`) → `src/app/src/**`, **which does not exist**. Real source sits directly under `src/app/` (`logic/`, `contexts/`, `hooks/`, …). `tsc --listFilesOnly` processes only 3 chat-app files (next config + generated types). **"0 errors" means tsc skipped the entire application.**
- Also: `"ignoreDeprecations": "5.0"` is invalid under the installed TS 6.0.3 → `error TS5101`, so the script **exits non-zero before checking anything** as committed.
- Also: most `paths` aliases point at `../../packages/libraries/contracts/...`, a tree the repo CLAUDE.md says **does not exist** (real shared libs live under `libraries/`). These mappings are stale/broken.
- **Fix:** (a) set `"ignoreDeprecations": "6.0"`; (b) correct `include` to the real layout (`"*.ts", "*.tsx", "logic/**/*", "contexts/**/*", "hooks/**/*", "api/**/*", "data/**/*", "models/**/*", "utils/**/*", "settings/**/*", "memory/**/*", "observability/**/*", "notifications/**/*", ".next/types/**/*.ts"`) — or move source under an actual `src/` dir; (c) repoint `paths` to `libraries/...`; (d) plan to drop `baseUrl` (removed in TS 7).

### P0.2 — Real type errors hidden behind P0.1
Once the glob is fixed, genuine errors surface, e.g.:
- `logic/chatRooms.ts:125` — `ChatRoomBehavior` not assignable to room-kind union; `:374` dead branch (`"team"` vs `"sandbox"` "no overlap").
- `hooks/useChatDirectoryData.tsx:162` — `"sandbox"` not in the room-kind union.
- `logic/projectInbox.ts:760,770` — `.id` access on `unknown`.
- `chat-config.ts:237,281,323,374` — flag-source mismatch, `string | readonly string[]`, untyped `window.__CHAT_APP_ERROR_REPORT_URL__`.
- **Fix:** get the true count by running the corrected script inside the Next build env, then fix.

---

## P1 — High (resilience & correctness)

### P1.1 — Assistant hangs forever on a slow/hung provider; fallback never fires
- **Files:** `src/features/assistant/llm-plugin.ts:320,380`; consumed in `src/app/hooks/useChatMessageActions.ts:135–208`
- `requestLlmAssistantReply` does `fetch(...)` with **no AbortController / timeout**. The deterministic `localReply` is appended only inside `.then`/`.catch` — i.e. only when the promise **settles**. A hang → no fallback ever → user sees their prompt followed by silence. Contradicts the README's "deterministic fallback is the safe default" (a hang isn't a "failure").
- **Fix:** wrap both assistant fetches in `AbortController` + timeout (the codebase already uses 4s in `offline-query.ts:76–81` and `runtimeDiagnostics.ts:74–86`); on timeout return `failureReason: 'timeout'` so the existing fallback branch renders `localReply`.

### P1.2 — Backend facade proxy has no timeout
- **File:** `src/app/api/backend/proxy.ts:237–248`
- `fetch(targetUrl, requestInit)` to the Kotlin gateway catches connection failure (→502) but has **no timeout**. A gateway that accepts but never responds holds the Next worker open — the server-side half of P1.1, affecting **every** proxied chat call.
- **Fix:** add `AbortSignal.timeout(...)` to `requestInit.signal`; on abort return the existing 502.

### P1.3 — Facade performs no server-side auth (delegated implicitly to backend)
- **Files:** `src/app/api/backend/proxy.ts:203–255`, `[...backendPath]/route.next.ts`; no `middleware.ts` exists in chat-app or the host shell.
- The facade checks method/allowlist/CSRF, then forwards with whatever session cookie the client sent — it never validates the session on the data-proxy path. **All authn/authz/tenant-isolation is delegated implicitly to the backend.** Acceptable ONLY if every allowlisted backend route independently enforces auth + tenant scoping.
- **Fix:** verify (and document) that the backend rejects unauthenticated/cross-tenant requests for every allowlisted route; or add a session check / middleware in the facade (the assistant route already does this via `/backend/session/check`).

### P1.4 — Client-controlled `x-forwarded-for` / `x-real-ip` forwarded to backend
- **File:** `src/app/api/backend/proxy.ts:20–28,144–150`
- These headers are copied verbatim from the inbound client request. If the backend uses them for rate-limiting / audit / IP allowlisting, a client trivially spoofs them.
- **Fix:** don't forward client-supplied forwarding headers; let the trusted edge set them, or overwrite with the real connection IP.

---

## P2 — Medium

### P2.1 — Origin check trusts client-controllable `x-forwarded-host`/`-proto`
`proxy.ts:73–80,102` derives the "expected" origin from forwarded headers. The double-submit CSRF token (timing-safe, `:115`) is the real protection; the origin check is weaker than it looks. **Fix:** derive expected origin from a trusted hostname allowlist, or strip `x-forwarded-*` from clients at the edge.

### P2.2 — Localhost CSRF bypass can be enabled in prod via env
`proxy.ts:38–40` — `AUTH_CSRF_LOCALHOST_BYPASS_ENABLED=true` enables bypass even when `NODE_ENV=production`. Combined with P2.1, a misconfig → full CSRF bypass. **Fix:** hard-gate to `NODE_ENV !== "production"`.

### P2.3 — No segment-level `error.tsx`; only `global-error.tsx` — ✅ NOT-REAL (closed 2026-06-15)
~~A throw during server render escapes to `global-error.tsx`, which replaces the entire document with a bare unstyled message. (`error.next.tsx` exists but the `.next` suffix means it may not be emitted as the active `error.tsx` — verify the build-rename step.) **Fix:** add a styled segment `error.tsx` under `[[...path]]/`.~~
**Closed:** `.next.tsx` is this repo's intentional convention — `next.config.ts:80` sets `pageExtensions: ["next.tsx", …]`, so `src/app/error.next.tsx` (a styled component) **is** the active segment error boundary (Next compiled it: `.next/static/chunks/app/error.next-*.js`). `global-error.tsx` is also styled. The original concern about the `.next` suffix was unfounded. See [confirmation report](./CHAT_APP_SEVERITY_CONFIRMATION_2026-06-15.md#p23--no-segment-level-errortsx--not-real).

### P2.4 — `SettingsContext` value not memoized → whole-tree re-render
`src/app/contexts/SettingsContext.tsx:808,874` — a ~70-field object literal is passed to the Provider with no `useMemo`, wrapping the entire 4,900-line `ChatApp`. Blast radius is bounded (message list is virtualized; most consumers are leaves), hence High-but-not-Critical. **Fix:** `useMemo` the value, or split into stable state + setters contexts.

### P2.5 — `OutreachWorkspacePanel` dialogs lack focus trap / Escape / scroll-lock
`chat_components/OutreachWorkspacePanel.tsx:271,283` — two `role="dialog" aria-modal="true"` sections don't use the shared `useAccessibleOverlay` hook the app's other 8 dialogs use. Keyboard/AT trap. **Fix:** adopt `useAccessibleOverlay`.

### P2.6 — Critical logic modules untested
236 tests pass (0 skipped), but the largest modules are bare: `chatChannelExperience.ts` (944 LOC), `SettingsContext.tsx` (886), `assistantOnboarding.ts` (482), `chat-memory.ts` (394), the plugin route (365), `useInboxController.ts`, `useChatMessageActions.ts`, `AblyChatContext.tsx` (realtime transport). Most hooks and both contexts are untested. `offline-data.test.ts` tests only fixture shape, not the 1,332-line module's transform logic. **Fix:** add behavioral tests for the assistant/message-action path, channel experience, and the realtime context first.

### P2.7 — `strict: false`
`tsconfig.json` has `strict: false`, no base config, `noUncheckedIndexedAccess` off → implicit any + unchecked null flow freely (and today nothing is even checked, see P0.1). **Fix:** enable `strict` incrementally after P0.1; expect a backlog.

---

## P3 — Low / polish

- **P3.1** Plugin route (`api/openai/chat-plugin/tools/route.next.ts`): client-controlled `model` string interpolated into the Gemini URL (`:229`) with only a `models/` prefix check — validate against `^[\w.\-/]+$`. Dry-run plan leaks `endpoint`/`envKey` to client (`:336–351`) — omit. Provider `fetch` (`:287`) has no timeout. In-process rate limiter (`:42`) doesn't scale across instances and grows unbounded.
- **P3.2** Assistant rate limiter (live route) is per-process, keyed on session hash — back with Redis for multi-instance; add TTL eviction.
- **P3.3** — ✅ FIXED (closed 2026-06-15). ~~App-authored animations (~223 raw `transition-*`/`animate-spin` utilities) aren't gated by `prefers-reduced-motion` — add a universal reduced-motion reset to the shell baseline.~~ A universal reset now exists in `libraries/platform/app-shell/src/style/baseline.css:93-103` (`@media (prefers-reduced-motion: reduce)` zeros transition/animation durations + iteration count for `*, *::before, *::after`) and is live in compiled CSS. (forced-colors was already handled via `baseline.css`.)
- **P3.4** `ChatApp.tsx` is a 5,854-line god component (23 `useState`, 32 `useEffect`) — extract layout regions into memoized components; compounds P2.4.
- **P3.5** Lint: 22 biome warnings (non-blocking) — ~8 `noExplicitAny` (notably `useInboxController.ts:120` `(incoming: any)`), fixable `useImportType`/unused imports. Run `lint:fix`.
- **P3.6** — ✅ NOT-REAL (closed 2026-06-15). ~~`@wa-aas/ui` used sparingly (8 imports) — most primitives hand-rolled on tokens; opportunistically converge.~~ Claim was inverted (conflated `@wa-aas/ui` with the real package). Literal `@wa-aas/ui` imports: **0**; the app pulls primitives from `@wa-aas/ui-kit/primitives` across **22 files** (Card/Badge/Button/Input/Select/ScrollArea/…). No hand-rolled Button/Card/Input found — convergence already done.
- **P3.7** Offline reconnect refetch relies on Ably-driven custom path (`refetchOnReconnect:false`); a plain network blip that doesn't trip Ably could leave queries stale — wire manual refresh to `window` `online` event too.

---

## Done well (don't re-flag)
- **Route allowlisting** is robust against SSRF/path-traversal: segments rebuilt via `encodeURIComponent`, anchored + method-scoped rules, fixed target host, good negative tests (`route-policy.test.ts`).
- **No secrets leak to client bundle** — provider keys read server-side only; `NEXT_PUBLIC_*` are flags/URLs only; no hardcoded secrets.
- **CSRF** double-submit token with `timingSafeEqual`; response header allowlist; cookie hardening (HttpOnly/Secure/SameSite, Domain stripped).
- **Error sanitization** — generic 502/401/503, no stack traces or upstream bodies forwarded.
- **Resilience** — real `ChatAppErrorBoundary`, tiered loading/error/empty gate with retry + runtime diagnostics, offline SW correctly bypasses all API requests, assistant fallback telemetry (dry-run/failed/fallback-used events), zero non-null assertions on member access, query results default to `[]`.
- **Frontend** — virtualized message list (`@tanstack/react-virtual`), `role="log"` + `aria-live` announcements, textbook accessible combobox composer, shared focus-trap hook across 8 dialogs, aggressive code-splitting (20 `React.lazy` panels), fully tokenized styling + FOUC-free dark mode, server/client state cleanly separated (react-query vs context).

---

## Suggested sequencing
1. **P0.1 + P0.2** — fix tsconfig, get real type checking, fix surfaced errors. _Everything else is unverifiable until this is done._
2. **P1.1 + P1.2** — add timeouts (one shared pattern, two call sites) so the safe fallback actually triggers.
3. **P1.3 + P1.4** — confirm backend auth/tenant enforcement; stop forwarding client IP headers.
4. **P2** batch — error.tsx, SettingsContext memo, dialog focus trap, strict mode, priority tests.
5. **P3** polish.
