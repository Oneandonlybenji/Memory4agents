---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/thin-apps.md
source-basename: thin-apps.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/THIN_APPS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# THIN_APPS — execution checklist

Source report: `thin-apps.md` (`.agents/reports/strategy-and-assessments/business-logic-review/thin-apps.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — thin apps (game-app, legal-app, front-end) — sections: Scope & Coverage; game-app  (REAL); legal-app  (REAL — the substantive app in this batch); front-end  (STATIC — placeholder shell); Summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/thin-apps.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — game-app  (REAL)

- [ ] Assess & close: **`game/api.ts`** — thin typed client over `fetchBackendData` + `@wa-aas/game-contracts` `GAME_API_ENDPOINTS`: `generateEngine`, `simulate`, `createSessionFromScene`, `getSession`, `step`. No hand-rolled contracts.
- [ ] Assess & close: **`game/presets.ts`** — three static `GameDefinition` presets (platformer, top-down driver, physics sandbox). Pure data + `findPreset` (safe fallback to `PRESETS[0]`).
- [ ] Assess & close: **`App.tsx`** — all the real state logic: preset selection, tick slider, run/capture/playback. `captureAndRun` records held keys at 60fps into per-tick `MOVE` commands (`buildDriveInputs`), then simulates. rAF playback loop and a 500ms poll for live `ONGOING` sessions. Clean effect cleanup.
- [ ] Assess & close: **`api/backend-proxy/[...path]/route.next.ts`** — dev reverse-proxy: forwards GET/POST/PUT/PATCH/DELETE to a backend origin, copying `accept/content-type/cookie/x-csrf-token`, `redirect: "manual"`, strips `content-encoding`/`content-length`.
- [ ] Assess & close: **`ClientRoot.tsx`** — `bootstrapSubApp({ appId: "game", releaseLevel: "production", mode: "tools" })`.
- [ ] Assess & close: **INFO — proxy forwards cookies to an env-configured origin** (`api/backend-proxy/[...path]/route.next.ts:9-15,28-39`). Backend origin comes only from env vars (`GAME_DEV_BACKEND_TARGET`/`NEXT_PUBLIC_*`), not user input, so no SSRF. It forwards the session `cookie` and `x-csrf-token` verbatim — auth is correctly delegated to the backend; the proxy itself performs no authz, which is fine for a dev passthrough. No action needed; flagging only because it touches auth headers.
- [ ] Assess & close: No correctness bugs found. No hardcoded secrets, no TODO/FIXME, no stubbed-as-real surfaces.

### Phase 3 — legal-app  (REAL — the substantive app in this batch)

- [ ] Assess & close: **Read path:** `useLegalWorkspaceModel` (`hooks/`) → TanStack Query → `fetchLegalOverview` (`api.ts`) → `/backend/legal/overview`. `createLegalWorkspaceModel` is the derivation engine: builds filtered slices (active/high-risk contracts, blocked compliance, open litigation), a unified `searchRecords` index across ~18 entity types, a `privilegedRecords` projection, and a large `summary` count object. Pure and well-structured.
- [ ] Assess & close: **Validation:** `contract.ts` is a thorough hand-written runtime validator — `assertLegalOverviewResponse`/`assertLegalMutationResponse` recursively assert every field of every entity (incl. `assertAccessMetadata` enforcing `confidential`/`privileged`/`accessPolicy`). Strong inbound type-safety.
- [ ] Assess & close: **Write path:** `api.ts` exposes ~11 `submitLegal*Write` functions (requests, matters, contract-draft, compliance controls, IP assets, litigation matters/hearings/documents/docket/settlements, ops records) + `submitLegalRuntimeMutation`. Each POSTs to a hardcoded `/backend/legal/*` path and asserts the response (`assertLegalWriteResponse` / `assertLegalContractDraftWriteResponse`). Callers wired across all feature pages (litigation, IP, compliance, contract-builder, contract-preview).
- [ ] Assess & close: **Seed/empty data:** `data.ts` + `models/legal.ts` provide `legalSeedOverviewResponse` (rich seed, ~10 ops records etc.) used as dev placeholder data (`runtime-env.ts` gates on `NODE_ENV !== "production"`).
- [ ] Assess & close: **Observability:** `platform-events.ts` reports backend-miss / stale-data / mutation-failed events.
- [ ] Assess & close: **LOW–MED — "Send for signature" can fire with a null contractId and does not persist the draft first** (`features/legal/pages/contract-builder.tsx:116`, `:503-526`, send button `:670/:1224` has no `disabled` guard). `contractId = searchParams.get('id')` is `string | null`. `handleSaveDraft` carefully persists a durable draft and round-trips server ids, but `handleSendForSignature` uses the raw `contractId` and posts `SEND_FOR_SIGNATURE` with `contractId: null` and `versionId: activeVersion?.id ?? ''` when the user is on a brand-new unsaved contract (no `?id=`). Impact: backend almost certainly rejects, but the UI offers no guard and silently relies on the catch→toast; a new contract is never auto-saved before "send", unlike the save-draft path. Recommend disabling the send action until a draft is persisted (or reusing the save-draft persistence first).
- [ ] Assess & close: **LOW — clause `riskLevel` is hardcoded to `'low'` on every saved clause** (`features/legal/pages/contract-builder.tsx:447`, `riskLevel: 'low'`). The builder UI does not capture per-clause risk, so all persisted contract-version clauses are written as low risk regardless of content. Data-fidelity gap, not a crash; affects any downstream "high-risk clause" reporting.
- [ ] Assess & close: **LOW — outbound write payloads are typed but not runtime-validated** (`api.ts:42-250` payload interfaces; `postLegalWrite` at `:256-273` JSON-stringifies and POSTs without asserting required fields). Free-form `string` fields (`status`, `priority`, etc.) are sent as-is; validation is entirely server-side. Acceptable for a frontend that trusts a validating backend, but there is an asymmetry: inbound responses are rigorously asserted while outbound requests are not.

### Phase 4 — front-end  (STATIC — placeholder shell)

- [ ] Assess & close: **No business logic to review.** No data fetching, no forms, no auth, no validation, no state — pure string-titling and static JSX. The `humanizePath` titlecasing is sound. The `next.config.ts` backend rewrite is declared but **unused** (nothing in the app calls `/backend`); harmless.
- [ ] Assess & close: Honestly classified: this is a public-routes placeholder shell, not a real surface. No findings manufactured.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/thin-apps.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
