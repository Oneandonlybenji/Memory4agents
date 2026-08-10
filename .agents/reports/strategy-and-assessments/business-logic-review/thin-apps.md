# Business Logic Review — thin apps (game-app, legal-app, front-end)

_Reviewed: 2026-06-26. Read-only review of business logic (route handlers, server logic, src/lib, validation, state)._

## Scope & Coverage

| App | Classification | Logic-bearing files covered |
| --- | --- | --- |
| `apps/game-app` | **REAL** (game studio, backend-engine driven) | api/backend-proxy route, `game/api.ts`, `game/presets.ts`, `App.tsx`, `ClientRoot.tsx`, `EngineGameView.tsx` (head), page/layout — full |
| `apps/legal-app` | **REAL** (legal workspace: contracts/compliance/IP/litigation/ops) | `api.ts`, `contract.ts` (validators), `data.ts`, `models/legal.ts`, `hooks/useLegalWorkspaceModel.ts`, `route-contract.ts`, `legal-routes.ts`, `runtime-env.ts`, `legal-route-data-state.ts`, `lib/db/*`, `drizzle.config.ts`, `App.tsx`, `contract-builder.tsx` (submit flow), write-callsite map across all 7 feature pages — full on data/contract layer, sampled on the 7 large page components |
| `apps/front-end` | **STATIC** (public-routes placeholder shell) | all source files (`PublicRoute.tsx`, pages, layout, next.config) — full |

No `'use server'` server actions exist in any of the three apps; all server I/O goes through `@wa-aas/static-server` `fetchBackendData` to `/backend/*` (correct — `apps/**` must not import `services/**`). Coverage is high; the only non-exhaustive reads are the 7 large legal feature page components (~1.3k lines each), of which I read the contract-builder submit/validation path in full and mapped every write callsite in the rest.

---

## game-app  (REAL)

### Map
A self-contained "Game Studio": author a 2D physics game definition, run a server-authoritative simulation against the backend game engine, replay the trajectory, or import a live auto-ticking session.
- **`game/api.ts`** — thin typed client over `fetchBackendData` + `@wa-aas/game-contracts` `GAME_API_ENDPOINTS`: `generateEngine`, `simulate`, `createSessionFromScene`, `getSession`, `step`. No hand-rolled contracts.
- **`game/presets.ts`** — three static `GameDefinition` presets (platformer, top-down driver, physics sandbox). Pure data + `findPreset` (safe fallback to `PRESETS[0]`).
- **`App.tsx`** — all the real state logic: preset selection, tick slider, run/capture/playback. `captureAndRun` records held keys at 60fps into per-tick `MOVE` commands (`buildDriveInputs`), then simulates. rAF playback loop and a 500ms poll for live `ONGOING` sessions. Clean effect cleanup.
- **`api/backend-proxy/[...path]/route.next.ts`** — dev reverse-proxy: forwards GET/POST/PUT/PATCH/DELETE to a backend origin, copying `accept/content-type/cookie/x-csrf-token`, `redirect: "manual"`, strips `content-encoding`/`content-length`.
- **`ClientRoot.tsx`** — `bootstrapSubApp({ appId: "game", releaseLevel: "production", mode: "tools" })`.

### Findings
- **INFO — proxy forwards cookies to an env-configured origin** (`api/backend-proxy/[...path]/route.next.ts:9-15,28-39`). Backend origin comes only from env vars (`GAME_DEV_BACKEND_TARGET`/`NEXT_PUBLIC_*`), not user input, so no SSRF. It forwards the session `cookie` and `x-csrf-token` verbatim — auth is correctly delegated to the backend; the proxy itself performs no authz, which is fine for a dev passthrough. No action needed; flagging only because it touches auth headers.
- No correctness bugs found. No hardcoded secrets, no TODO/FIXME, no stubbed-as-real surfaces.

---

## legal-app  (REAL — the substantive app in this batch)

### Map
A full legal workspace surface (React Router inside the Next shell) with 7 routes: dashboard/home, contracts, contract-builder, contract-preview, compliance, intellectual-property, litigation. All declared `authPolicy: "session-required"`, `dataPolicy: "backend"` in `route-contract.ts`.
- **Read path:** `useLegalWorkspaceModel` (`hooks/`) → TanStack Query → `fetchLegalOverview` (`api.ts`) → `/backend/legal/overview`. `createLegalWorkspaceModel` is the derivation engine: builds filtered slices (active/high-risk contracts, blocked compliance, open litigation), a unified `searchRecords` index across ~18 entity types, a `privilegedRecords` projection, and a large `summary` count object. Pure and well-structured.
- **Validation:** `contract.ts` is a thorough hand-written runtime validator — `assertLegalOverviewResponse`/`assertLegalMutationResponse` recursively assert every field of every entity (incl. `assertAccessMetadata` enforcing `confidential`/`privileged`/`accessPolicy`). Strong inbound type-safety.
- **Write path:** `api.ts` exposes ~11 `submitLegal*Write` functions (requests, matters, contract-draft, compliance controls, IP assets, litigation matters/hearings/documents/docket/settlements, ops records) + `submitLegalRuntimeMutation`. Each POSTs to a hardcoded `/backend/legal/*` path and asserts the response (`assertLegalWriteResponse` / `assertLegalContractDraftWriteResponse`). Callers wired across all feature pages (litigation, IP, compliance, contract-builder, contract-preview).
- **Seed/empty data:** `data.ts` + `models/legal.ts` provide `legalSeedOverviewResponse` (rich seed, ~10 ops records etc.) used as dev placeholder data (`runtime-env.ts` gates on `NODE_ENV !== "production"`).
- **Observability:** `platform-events.ts` reports backend-miss / stale-data / mutation-failed events.

### Findings
- **LOW–MED — "Send for signature" can fire with a null contractId and does not persist the draft first** (`features/legal/pages/contract-builder.tsx:116`, `:503-526`, send button `:670/:1224` has no `disabled` guard). `contractId = searchParams.get('id')` is `string | null`. `handleSaveDraft` carefully persists a durable draft and round-trips server ids, but `handleSendForSignature` uses the raw `contractId` and posts `SEND_FOR_SIGNATURE` with `contractId: null` and `versionId: activeVersion?.id ?? ''` when the user is on a brand-new unsaved contract (no `?id=`). Impact: backend almost certainly rejects, but the UI offers no guard and silently relies on the catch→toast; a new contract is never auto-saved before "send", unlike the save-draft path. Recommend disabling the send action until a draft is persisted (or reusing the save-draft persistence first).
- **LOW — clause `riskLevel` is hardcoded to `'low'` on every saved clause** (`features/legal/pages/contract-builder.tsx:447`, `riskLevel: 'low'`). The builder UI does not capture per-clause risk, so all persisted contract-version clauses are written as low risk regardless of content. Data-fidelity gap, not a crash; affects any downstream "high-risk clause" reporting.
- **LOW — outbound write payloads are typed but not runtime-validated** (`api.ts:42-250` payload interfaces; `postLegalWrite` at `:256-273` JSON-stringifies and POSTs without asserting required fields). Free-form `string` fields (`status`, `priority`, etc.) are sent as-is; validation is entirely server-side. Acceptable for a frontend that trusts a validating backend, but there is an asymmetry: inbound responses are rigorously asserted while outbound requests are not.
- **LOW — dead Drizzle/Postgres scaffold** (`lib/db/index.ts`, `lib/db/schema.ts`, `drizzle.config.ts`). `lib/db/index.ts` eagerly constructs a `postgres()` client at module load via `getDrizzleDatabaseUrl()`, but `schema.ts` is intentionally empty (`export {}`) and `rg` shows `db` is imported nowhere in the app (legal persistence is backend-owned per the schema.ts comment). `postgres-js` connects lazily so there is no live connection, but this is unused infrastructure that pulls in a DB-URL dependency and `drizzle.config.ts` hard-requires `DATABASE_URL` via zod. Either wire it or remove it; today it is inert scaffolding.
- No hardcoded secrets. No `TODO`/`FIXME` of concern. Auth is correctly declarative (`session-required` in `route-contract.ts`) and delegated to shell+backend, not enforced in-app — consistent with the `apps/** must not import services/**` boundary.

---

## front-end  (STATIC — placeholder shell)

### Map
9 source files, essentially one presentational component. `PublicRoute.tsx` maps a path to a human title via a static `ROUTE_TITLES` map (`normalizePath`/`humanizePath`) and renders a fixed marketing/nav hero with a "Route / Status: Ready" readout. Catch-all `[...path]/page.next.tsx` and root `page.next.tsx` both render `PublicRoute`. `next.config.ts` declares a `/backend/:path*` rewrite to an env origin.

### Findings
- **No business logic to review.** No data fetching, no forms, no auth, no validation, no state — pure string-titling and static JSX. The `humanizePath` titlecasing is sound. The `next.config.ts` backend rewrite is declared but **unused** (nothing in the app calls `/backend`); harmless.
- Honestly classified: this is a public-routes placeholder shell, not a real surface. No findings manufactured.

---

## Summary

Of the three, **front-end is a static placeholder** (no logic), **game-app is a small but genuinely real** server-authoritative game-studio surface with clean state/effect handling and no defects, and **legal-app is a substantial real workspace** with a notably rigorous inbound runtime-validation layer (`contract.ts`), a large pure derivation hook, and ~11 backend-delegated write endpoints. All three correctly respect the `apps/** ⇏ services/**` boundary (all server I/O via `fetchBackendData` to `/backend/*`); no secrets, no stubbed-as-real surfaces. Top findings: (1) **LOW–MED** legal contract-builder "Send for signature" fires with a possibly-null `contractId` and never persists the draft first, with no UI guard (`contract-builder.tsx:116/503-526`); (2) **LOW** legal clause `riskLevel` hardcoded `'low'` on save (`contract-builder.tsx:447`) — silent data-fidelity loss; (3) **LOW** legal outbound write payloads are unvalidated while inbound responses are rigorously asserted (asymmetry, `api.ts`); (4) **LOW** dead Drizzle/Postgres scaffold in legal `lib/db/*` that is imported nowhere; (5) **INFO** game-app dev backend-proxy forwards session cookies to an env-configured origin (no SSRF, authz delegated to backend).
