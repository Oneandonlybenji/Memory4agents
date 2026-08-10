# Chat App — Severity Confirmation Report

_Generated 2026-06-15. Scope: `apps/chat-app`. Re-verifies every finding in [`CHAT_APP_PRODUCTION_READINESS_REPORT.md`](./CHAT_APP_PRODUCTION_READINESS_REPORT.md) (2026-06-08) against **current** code via a 20-agent fan-out (one verifier per finding). Each verdict was grounded by locating the code in today's tree — not by trusting the week-old description — with empirical command runs for the type-check and lint findings._

## How to read this

- **Status** — `present` (issue fully exists), `partial` (partially addressed), `fixed` (resolved since 2026-06-08), `not-real` (original claim was wrong/overstated).
- **Confirmed** — re-rated severity; may **raise**, **lower**, or **hold** vs the original. `N/A` for `fixed`/`not-real`.
- Verdicts cite **current** `file:line` evidence. Where the original cited a stale path (`src/features/...`, `proxy.ts` line numbers), the current location is quoted instead.

## Bottom line

- **20 findings reviewed. 15 hold at their original severity, 5 changed.**
- **Both P0s confirmed present** — `check-types` still validates ~0 app files, and real type errors remain hidden behind it. These still invalidate the green checkmarks. **No production-readiness change since 2026-06-08.**
- **All four P1s confirmed present** (assistant/proxy timeouts, no server-side auth on the data proxy, spoofable forwarded IP headers).
- **Changes:** 2 resolved/false (P2.3, P3.6 → `not-real`; P3.3 → `fixed`), 1 downgraded (P2.5 → P3), 1 **upgraded** (P3.7 → P2).

## Summary table

| ID | Finding | Original | Confirmed | Status | Δ |
| --- | --- | :---: | :---: | --- | --- |
| P0.1 | `check-types` validates nothing (false green) | P0 | **P0** | present | hold |
| P0.2 | Real type errors hidden behind P0.1 | P0 | **P0** | present | hold |
| P1.1 | Assistant hangs forever on slow provider; fallback never fires | P1 | **P1** | present | hold |
| P1.2 | Backend facade proxy has no timeout | P1 | **P1** | present | hold |
| P1.3 | Facade performs no server-side auth | P1 | **P1** | present | hold |
| P1.4 | Client-controlled `x-forwarded-for`/`x-real-ip` forwarded | P1 | **P1** | present | hold |
| P2.1 | Origin check trusts client-controllable forwarded headers | P2 | **P2** | present | hold |
| P2.2 | Localhost CSRF bypass enableable in prod via env | P2 | **P2** | present | hold |
| P2.3 | No segment-level `error.tsx` | P2 | **N/A** | not-real | ✅ false alarm |
| P2.4 | `SettingsContext` value not memoized | P2 | **P2** | present | hold |
| P2.5 | `OutreachWorkspacePanel` dialogs lack focus trap | P2 | **P3** | partial | ⬇ downgrade |
| P2.6 | Critical logic modules untested | P2 | **P2** | partial | hold |
| P2.7 | `strict: false` | P2 | **P2** | present | hold |
| P3.1 | Plugin route hardening gaps | P3 | **P3** | present | hold |
| P3.2 | Assistant rate limiter per-process | P3 | **P3** | present | hold |
| P3.3 | Animations not gated by `prefers-reduced-motion` | P3 | **N/A** | fixed | ✅ resolved |
| P3.4 | `ChatApp.tsx` god component | P3 | **P3** | present | hold |
| P3.5 | Biome lint warnings | P3 | **P3** | present | hold |
| P3.6 | `@wa-aas/ui` used sparingly | P3 | **N/A** | not-real | ✅ false alarm |
| P3.7 | Offline reconnect refetch gap | P3 | **P2** | partial | ⬆ **upgrade** |

**Net open issues:** 2× P0, 4× P1, 6× P2 (P2.1, P2.2, P2.4, P2.6, P2.7, **P3.7→P2**), 5× P3 (P3.1, P3.2, P3.4, P3.5, **P2.5→P3**). Resolved/false: P2.3, P3.3, P3.6.

---

## Confirmed present — P0 (blocking)

### P0.1 — `check-types` validates nothing (false green) · **HOLD P0**
**Current evidence:** `apps/chat-app/src/app/tsconfig.json:101-102` — `include` glob `"src/**/*.ts"`, `"src/**/*.tsx"` resolves from `baseUrl "."` (`apps/chat-app/src/app/`) to the nonexistent `src/app/src/**`. Empirical run: `tsc --listFilesOnly` processes **2** app files (`next-env.d.ts`, `next.config.ts`) vs **162** actual `.ts/.tsx` in the tree — exit code 0 despite 160 files unchecked. Script is `tsc --noEmit` (`src/app/package.json:22`).
**New detail:** `src/app/next.config.ts:94` sets `ignoreBuildErrors: true`, so **neither** `check-types` nor `next build` enforces types. The original `ignoreDeprecations: "5.0"` was changed to `"6.0"` (now valid under TS 6.0.3) — but this *removes* the only error that was making the script exit non-zero, so it now silently exits 0 while checking nothing.
**Rationale:** Core claim (check-types is fictitious) is airtight and unaddressed. Severity holds.

### P0.2 — Real type errors hidden behind P0.1 · **HOLD P0**
**Current evidence (errors surface under strict checking):**
- `src/app/logic/chatRooms.ts:125` — `TS2322` `ChatRoomBehavior` not assignable to `Channel.roomBehavior` union (`'sandbox'` missing from union).
- `src/app/logic/chatRooms.ts:374` — `TS2367` `'team'` vs `'sandbox'` comparison "no overlap".
- `src/app/hooks/useChatDirectoryData.tsx:162` — `TS2322` `'sandbox'` not assignable to room-kind union.
- `src/app/chat-config.ts:323` — `TS2345` `string | readonly string[] | undefined` not assignable to `string | null | undefined`.
- `src/app/logic/projectInbox.ts:181,184,187,190,193…` — `TS18046` `.id` access on `unknown`.
**Rationale:** Genuine structural mismatches, not false positives. Holds.

---

## Confirmed present — P1 (high)

### P1.1 — Assistant hangs forever; fallback never fires · **HOLD P1**
`apps/chat-app/src/features/assistant/llm-plugin.ts:320` — `await fetch(assistantToolEndpoint, { method:'POST', headers, credentials:'include', body:… })` with **no `signal`**. `src/app/hooks/useChatMessageActions.ts:208` appends `localReply` only inside `.then()` — a hang (never-settling promise) yields silence. No `AbortController`/`AbortSignal.timeout` added since the report.

### P1.2 — Backend facade proxy has no timeout · **HOLD P1**
`src/app/api/backend/proxy.ts:225-239` — `requestInit` passed to `fetch(targetUrl, requestInit)` has no `signal`; only `{ method, headers, cache }` (+ `body, duplex` for unsafe methods). A gateway that accepts but never responds holds the Next worker open. Unaddressed.

### P1.3 — Facade performs no server-side auth · **HOLD P1**
`src/app/api/backend/proxy.ts:136-154` — `buildForwardedHeaders` reads the session token from cookie (`:138`) and forwards it (`:141`) **without validating it**. `proxyChatBackendFacadeRequest` (`:203-255`) validates method, route allowlist, and CSRF only — no session check. No `middleware.ts` in chat-app. `/backend/session/check` is allowlisted (`route-policy.ts:14`) but never invoked by the proxy (the OpenAI route *does* call `validateSession`). All authn/authz/tenant isolation delegated implicitly to the backend. **Confirm every allowlisted backend route independently enforces auth + tenant scoping, or add a facade session check.**

### P1.4 — Client-controlled `x-forwarded-for`/`x-real-ip` forwarded · **HOLD P1**
`src/app/api/backend/proxy.ts:26-27` includes both headers in `FORWARDED_REQUEST_HEADERS`; `:144-150` forwards each verbatim. `proxy.test.ts:84` asserts `x-real-ip='203.0.113.10'` from the client is forwarded unchanged. A client can spoof its IP to the backend (rate-limit/audit/allowlist bypass).

---

## Confirmed present — P2 (medium)

### P2.1 — Origin check trusts client-controllable forwarded headers · **HOLD P2**
`proxy.ts:73-80` — `getRequestOrigin` derives proto/host from `x-forwarded-proto`/`x-forwarded-host` (both client-controllable); `:102` compares against the browser `origin`. The real protection is the timing-safe double-submit CSRF token (`:115`, `timingSafeStringEqual`). Origin check is weaker than it looks but the CSRF token holds → P2.

### P2.2 — Localhost CSRF bypass enableable in prod via env · **HOLD P2**
`proxy.ts:38-40` — `LOCALHOST_CSRF_BYPASS_ENABLED = process.env.NODE_ENV !== "production" || process.env.AUTH_CSRF_LOCALHOST_BYPASS_ENABLED === "true"`. The `||` means `AUTH_CSRF_LOCALHOST_BYPASS_ENABLED=true` enables the bypass **even in production** (`:90-95`). Listed as an optional prod secret in `DEPLOYMENT_SECRET_MANIFEST.md:605`. Hard-gate to non-production.

### P2.4 — `SettingsContext` value not memoized · **HOLD P2**
`src/app/contexts/SettingsContext.tsx:808-874` — a 70+-field object literal passed to the Provider with no `useMemo`; new object every render → all subscribers re-render. Unaddressed.

### P2.6 — Critical logic modules untested · **PARTIAL, HOLD P2**
`chatChannelExperience.ts` (944 LOC) now has smoke coverage in `releaseSmoke.test.ts:286-371` (11 channel samples) — but **6 of 8** cited modules remain with zero tests: `SettingsContext.tsx` (886), `assistantOnboarding.ts` (482), `chat-memory.ts` (394), the plugin route (365), `useInboxController.ts` (347), `useChatMessageActions.ts` (345), `AblyChatContext.tsx` (216). `offline-data.test.ts:1-66` still tests only fixture shapes. ~75% of the gap remains → holds P2.

### P2.7 — `strict: false` · **HOLD P2**
`apps/chat-app/tsconfig.json:11` and `src/app/tsconfig.json:11` both `"strict": false`, no `extends`, no `noUncheckedIndexedAccess` or compensating strict-family flags. Latent-quality gap; P2 appropriate.

### P3.7 → **UPGRADE to P2** — Offline reconnect refetch gap · PARTIAL
`apps/app-shell-app/platform/static-server/src/query-client.ts:10` sets `refetchOnReconnect: false` **globally**, disabling react-query's native reconnect refetch. A `window 'online'` handler now exists (`ChatApp.tsx:4060`) — so the original "relies only on Ably" framing was partly inaccurate — but it is gated to offline-mode queue flushing (`:4052`, `if (!isOffline || queuedConversationStateCount === 0) return;`), so plain transient network blips leave queries stale.
**Why upgraded:** a global `QueryClient` misconfiguration affects every query across surfaces, not a single chat path — more systemic than the original P3 framing.

---

## Confirmed present — P3 (low / polish)

### P3.1 — Plugin route hardening gaps · **HOLD P3**
`src/app/api/openai/chat-plugin/tools/route.next.ts`: (1) `:229-231` client-controlled `model` interpolated into the Gemini URL with only a `models/` prefix check; (2) `:336-351` dry-run plan leaks `endpoint` (`:339`) and `envKey` (`:341`) to the client; (3) `:287` provider `fetch` has no timeout; (4) `:42` in-process `rateLimits` Map grows unbounded (no eviction). All four sub-claims present.

### P3.2 — Assistant rate limiter per-process · **HOLD P3**
Same route, `:42` module-scope in-memory `Map`; `:170-186` `enforceRateLimit` never evicts expired entries; `:56` `runtime = 'nodejs'` → per-process memory. Unbounded growth + no cross-instance sharing.

### P3.4 — `ChatApp.tsx` god component · **HOLD P3**
`apps/chat-app/chat_components/ChatApp.tsx` — 5,854 lines, 22 `useState`, 31 `useEffect` (was 23/32). Essentially unchanged; maintainability smell.

### P3.5 — Biome lint warnings · **HOLD P3**
Empirical lint run: **45** warnings in the targeted categories — 13 `noExplicitAny` (incl. the originally cited `useInboxController.ts:120:16` `(incoming: any)`), 19 `noUnusedImports`, 13 `useImportType` (e.g. `AgentHomeView.tsx` unused icon imports, `CommunicationMatrixEditorPage.tsx:88` `any`). Count is **up** from the original 22; non-blocking. Holds P3.

### P2.5 → **DOWNGRADE to P3** — `OutreachWorkspacePanel` dialogs lack focus trap · PARTIAL
`OutreachWorkspacePanel.tsx:271,283` — two `role="dialog" aria-modal="true"` sections still don't use `useAccessibleOverlay`. **But** the dialogs are unreachable in production: the component is rendered with no props (`ChatApp.tsx:5494`), `activeModal` defaults to `null` (`:155`), and the conditionals (`:269,281`) only match `'identity-detail'`/`'channel-account'`, set only in tests. Code defect exists but isn't user-facing → P3. **Re-escalate to P2 if these modals are ever wired to render.**

---

## Resolved / not-real (don't re-flag)

### P3.3 — Animations not gated by `prefers-reduced-motion` · **FIXED**
`libraries/platform/app-shell/src/style/baseline.css:93-103` now has a universal reset: `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition-duration: 0.001ms !important; animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; } }`. Present in compiled chat-app CSS (`apps/chat-app/.next/static/css/cb281b51f2f815ea.css`); file mtime 2026-06-09 (post-report). The original "no universal reset in shell baseline" claim is no longer true.

### P2.3 — No segment-level `error.tsx` · **NOT-REAL**
`src/app/next.config.ts:80` sets `pageExtensions: ["next.tsx","next.ts","next.jsx","next.js"]` — `.next.tsx` is this repo's intentional convention (cf. `page.next.tsx`, `layout.next.tsx`). `src/app/error.next.tsx:5-9` is a **styled** segment error component, and Next compiled it as the active boundary (`.next/static/chunks/app/error.next-*.js`). The original concern that the `.next` suffix might prevent emission was unfounded. Global error is also styled.

### P3.6 — `@wa-aas/ui` used sparingly · **NOT-REAL**
The finding conflated package names. Literal `@wa-aas/ui` imports: **0**. The app imports primitives from `@wa-aas/ui-kit/primitives` extensively — 20 files / 525+ statements (e.g. `chat_pages/ConversationLogPage.tsx:3-10` pulls Card/Badge/Button/Input/Select/ScrollArea/Separator/Skeleton; `ChatApp.tsx:10-11`). No hand-rolled Button/Card/Input found. The "most primitives hand-rolled" claim is factually inverted.

---

## Method & caveats

- **Fan-out:** 20 verifier agents (read-only `Explore`), one per finding, ~20 min wall-clock, ~740k subagent tokens, 493 tool calls. Each located code by symbol/content in the current tree, quoted current `file:line`, and adjudicated status + severity bidirectionally.
- **Empirical (ran commands, not just read):** P0.1 (`tsc --listFilesOnly` file count), P0.2 (strict-mode `tsc` error surfacing), P3.5 (scoped biome lint).
- **Scope:** re-confirmation of the existing 20 findings only — not a fresh discovery sweep. The one incidental new detail surfaced (`next.config.ts ignoreBuildErrors: true`) reinforces P0.1 rather than opening a new finding.
- **P0.2 line drift:** `projectInbox.ts` error lines now report `181,184,187,190,193…` vs the report's `760,770` — same class of `unknown`-access error, shifted location.
