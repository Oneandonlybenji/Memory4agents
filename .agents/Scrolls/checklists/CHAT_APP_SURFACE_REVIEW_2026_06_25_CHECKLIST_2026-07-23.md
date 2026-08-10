---
status: active
source-report: .agents/reports/app-chat/CHAT_APP_SURFACE_REVIEW_2026-06-25.md
source-basename: CHAT_APP_SURFACE_REVIEW_2026-06-25.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/CHAT_APP_SURFACE_REVIEW_2026_06_25_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CHAT_APP_SURFACE_REVIEW_2026_06_25 — execution checklist

Source report: `CHAT_APP_SURFACE_REVIEW_2026-06-25.md` (`.agents/reports/app-chat/CHAT_APP_SURFACE_REVIEW_2026-06-25.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat App Surface Review — sections: Executive Summary; Verification Run; Surface Inventory; Findings; Fixed Since Earlier Chat Reports; Recommended Next Work Order; Evidence Pointers.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md` — 21/118 done (18%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/CHAT_APP_SURFACE_REVIEW_2026-06-25.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive Summary

- [ ] Assess & close: `apps/chat-app`: standalone Next app served at `/chat`, with the app UI re-exported from `chat_components`.
- [ ] Assess & close: `apps/chat-app/src/app/api`: same-origin facades for backend routes, assistant tools, and transcription.
- [ ] Assess & close: `services/chat/chat-gateway`: Micronaut backend for core chat, attachments, notifications, realtime tokening, integrations, and tool-run execution.
- [ ] Assess & close: `services/chat/chat-service`: local tool packages for LLM plugin, communication matrix, external MCP/API handling, integration health, and ChatGPT sync.
- [ ] Assess & close: `services/chat/db/chat`, `apps/chat-app/db/*`, and `libraries/artifacts/schema-packs/chat/postgres`: production and app-local database/schema-pack surfaces.
- [ ] Assess & close: `apps/app-shell-app/src/app/api/*/chat-plugin`: App Shell AI plugin proxies for OpenAI, Gemini, and Claude.
- [ ] Assess & close: `launch/cloudflared/leadcaravan-legacy.yml`: public route ownership for `leadcaravan.com/chat`.

### Phase 3 — Findings

- [ ] Assess & close: Dependency/module resolution fails for UI/runtime packages and shared aliases (`lucide-react`, `@tanstack/react-query`, `ably`, `motion/react`, `gsap`, checkout core aliases).
- [ ] Assess & close: Real app type errors appear in `apps/chat-app/chat_components/ChatApp.tsx`, including missing required `ChatContactCard` fields, `Map<unknown, unknown>` where typed maps are expected, and property access on `unknown`.
- [ ] Assess & close: `apps/chat-app/src/app/next.config.ts` keeps `typescript.ignoreBuildErrors: true`, so build can bypass TypeScript failures.
- [ ] Assess & close: Fix package/type resolution for the app-local `tsc` context.
- [ ] Assess & close: Fix the real `ChatApp.tsx` type errors without weakening contracts.
- [ ] Assess & close: Turn off `ignoreBuildErrors` only after the app-local and root chat build surfaces are green.
- [ ] Assess & close: Run local `/chat/` with App Shell + chat app + chat-gateway + Postgres.
- [ ] Assess & close: Verify `/chat/api/backend/chat-app`, `/chat/api/backend/chat/bootstrap`, `/chat/api/backend/ably/token`, message list/send, attachment upload/download, and one notification path with a real session.

### Phase 4 — Fixed Since Earlier Chat Reports

- [ ] Assess & close: Backend facade timeout exists via `AbortSignal.timeout(CHAT_FACADE_TIMEOUT_MS)`.
- [ ] Assess & close: Client-controlled `x-forwarded-for` and `x-real-ip` are no longer forwarded through the chat facade.
- [ ] Assess & close: Origin validation uses `request.nextUrl.origin`, not client-supplied forwarded host/proto.
- [ ] Assess & close: Localhost CSRF bypass is gated to non-production.
- [ ] Assess & close: Focused tests cover those proxy and route-policy behaviors and passed in this review.
- [ ] Assess & close: `check-types` no longer validates zero app files; it now fails on real source/dependency issues.

### Phase 5 — Recommended Next Work Order

- [ ] Assess & close: Make `bun run --cwd apps/chat-app/src/app check-types` green.
- [ ] Assess & close: Remove or gate `typescript.ignoreBuildErrors` after typecheck is green.
- [ ] Assess & close: Repair chat tool service path drift in module catalog/script metadata/observability docs.
- [ ] Assess & close: Create a backend proof command that isolates chat-gateway tests from unrelated sibling service test failures.
- [ ] Assess & close: Run live local `/chat/` proof with session, backend bootstrap, Ably token, message list/send, attachment upload/download, and notifications.
- [ ] Assess & close: Run public-host proof for `leadcaravan.com/chat` separately if this report is used for deploy readiness.
- [ ] Assess & close: Convert provider catalog support into explicit capability flags and align frontend gates with facade allowlist.

### Phase 6 — Evidence Pointers

- [ ] Assess & close: Route contract: `apps/chat-app/src/app/route-contract.ts`
- [ ] Assess & close: Next entry: `apps/chat-app/src/app/[[...path]]/page.next.tsx`
- [ ] Assess & close: Runtime bootstrap: `apps/chat-app/src/app/layout.next.tsx`
- [ ] Assess & close: Next config: `apps/chat-app/src/app/next.config.ts`
- [ ] Assess & close: Main UI: `apps/chat-app/chat_components/ChatApp.tsx`
- [ ] Assess & close: Backend facade: `apps/chat-app/src/app/api/backend/proxy.ts`
- [ ] Assess & close: Facade allowlist: `apps/chat-app/src/app/api/backend/route-policy.ts`
- [ ] Assess & close: Chat API client: `apps/chat-app/src/features/chat-runtime/api.ts`

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/CHAT_APP_SURFACE_REVIEW_2026-06-25.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
