# Chat Experience Improvement Checklist

Date: 2026-06-29
Owner: Chat app
Strategy: `.agents/reports/app-chat/CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md`
Map: `.agents/reports/app-chat/CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md`
Related: `CHAT_OMNI_ORCHESTRATION_CHECKLIST.md` (Track 1 lives there — do NOT duplicate), `OUTREACH_IDENTITY_ORCHESTRATION_CHECKLIST.md`

Goal: improve chat as the cross-app surface — keep the now-green build green, surface the latent domains in the inbox, kill the zombie plumbing, and decompose the monolith — without entrenching the in-process monolith. Engineering/architecture scope only; end-user UX is a separate `saas-page-review` pass.

Critical-path rule: Tracks 1+2+4a converge — give each domain its panel (T2) + capability (T1) + extracted feature module (T4a) in ONE adapter pass, not three sweeps.

## Verified starting state (re-checked 2026-06-29 — supersedes older reports)

- [x] Facade proxy timeout present (`proxy.ts:238`, `AbortSignal.timeout`) — was flagged open in 06-08 report; now FIXED.
- [x] Assistant request timeout present (`llm-plugin.ts:338,365`) — 06-08 "hangs forever" is FIXED.
- [x] `check-types` green (`tsc --noEmit` exit 0); `ignoreDeprecations:"6.0"`, real `include` — 06-08 false-green FIXED.
- [x] `next.config.ts` `ignoreBuildErrors: false` (line 89) — 06-25 "build hides errors" FIXED.
- [ ] OPEN: Airtable sync returns `410 GONE` (`AirtableSyncController.kt:37`) — see Track 3a.
- [ ] OPEN: zero `@KafkaListener` consumers in `services/**` (Redpanda publish-only) — see Track 3b.

## Track 0 — Lock in build/type integrity (foundation, do first)

- [x] Confirm `apps/chat-app` `check-types` runs in the CI / Turborepo chat profile. VERIFIED: `ci.yml` "Full typecheck" step runs `bun run check-types` → turbo `check-types` across every workspace defining the task; `chat-app` (`apps/chat-app/src/app`, matches `apps/*/src/app` workspace glob) defines `check-types: tsc --noEmit` and passes (exit 0). Already wired — no change needed.
- [x] Confirm `apps/chat-app` `build` runs in CI with `ignoreBuildErrors:false`. VERIFIED: `apps/chat-app/src/app/next.config.ts:89` is `ignoreBuildErrors: false`; CI builds changed packages via `changed:build`, so a chat change builds with real type errors failing the pipeline.
- [x] Add a guard that fails if `ignoreBuildErrors:true` / `ignoreDuringBuilds:true` is reintroduced. DONE: `scripts/quality/check-next-build-error-suppression.mjs` (ratchet + `next-build-error-suppression-baseline.json`), alias `check:next-build-errors`, wired into `ci.yml` "Anti-bloat guards" (both jobs). Verified: passes on current tree; negative test (chat flipped to `true`) correctly FAILS; restored. Guardrail doc updated.
- [ ] Add the chat Playwright smoke (`services/project-management/platform-ops/scripts/testing/playwright.chat.config.ts`) to the gated set behind the documented `CHAT_PRODUCTION_SMOKE` envs. OPEN — needs a decision on which workflow + CI secrets (live creds); not faking it.
- [x] Update guardrail flags. DONE: added 🟢 LIVE entry to `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`.

## Track 1 — Agentic capability layer → tracked in `CHAT_OMNI_ORCHESTRATION_CHECKLIST.md`

- [ ] Do NOT duplicate. Execute Track 1 from `CHAT_OMNI_ORCHESTRATION_CHECKLIST.md` (registry + bounded loop, CRM+Projects proof).
- [ ] Sequencing tie-in: register each Track-2 domain's READ capabilities in the SAME adapter pass as its panel (one pass serves human inbox + model).

## Track 2 — Surface the latent domains in the inbox (breadth)

Per-domain template (repeat for each, following the CRM precedent `src/features/crm/shared/liveCrmData.ts` + CRM panels in `ChatApp.tsx`):

- [ ] Add the domain's read routes to `apps/chat-app/src/app/api/backend/route-policy.ts` (allowlist).
- [ ] Add a live-data adapter mirroring `liveCrmData.ts` → a `ChatDataSnapshot` slice.
- [ ] Add a lazy-loaded side panel (extracted as its own feature module — see Track 4a).
- [ ] Register the same reads as Track-1 capabilities in the same pass.
- [ ] Verify frontend imports no `services/**` (`bun run quality:backend-boundaries`).

Priority order (by conversational relevance, not ease):

- [ ] #1 Customer Success — account/health + ticket context (`/backend/customer-success`; on gateway, absent from inbox).
- [ ] #2 Finance — snapshot / txns context (NO `/backend/finance`↔chat path exists today; confirm route root before wiring).
- [ ] #3 Product — catalog / order lookup (`/backend/product`).
- [ ] #4 Legal — doc / clause lookup (`/backend/legal`).
- [ ] #5 Tech — workflow / agent-run status (`/backend/tech`, `/backend/tech/agent-workflows`).
- [ ] #6 Game — state read (`/backend/game`, lowest relevance).

## Track 3 — Revive-or-kill the dead plumbing (decide, don't defer)

3a. Airtable snapshot sync (returns 410):
- [x] DECISION (2026-06-29, after source trace): **KEEP — the snapshot/bootstrap is NOT dead.** Corrected premise: `/backend/chat-app` reads live from Postgres via `PostgresChatAppFrontendRepository.loadChatAppModel()` enriched with live CRM fields (`ChatAppFrontendReadService.getChatAppModel`), and `POST /backend/chat-app/sync` writes the directory snapshot via `ChatAppDirectorySyncService` (gated `chatapp.datasource.enabled`). Only the **Airtable ingestion** was retired; the 410 `AirtableSyncController` is an intentional tombstone. The `integrations/airtable/frontend` package is now Postgres-backed (legacy name). Report Gap #1 + strategy Track 3a "no pipeline refilling snapshots" was inaccurate and is corrected in both docs.
- [x] Do NOT delete the snapshot read path — it is the live bootstrap. (The strategy's "recommended: delete" option would have broken `/backend/chat-app`.)
- [ ] OPTIONAL low-risk cleanup (needs a gateway gradle compile to verify references): remove the `AirtableSyncController` 410 tombstone + any genuinely-unused legacy Airtable ingestion classes; optionally rename `integrations/airtable/frontend` to reflect Postgres backing. Not a pipeline rebuild. Deferred — couldn't compile-verify the gateway in this session.
- [x] Verify `/backend/chat-app` bootstrap source: confirmed live Postgres + CRM enrichment (source trace, not runtime).

3b. Redpanda/Temporal bus (publish-only, zero consumers):
- [ ] DECISION: build the first consumer (poll→push) OR mark the publisher explicitly experimental/off.
- [ ] If build: add one gateway `@KafkaListener` that republishes a relevant `ChatPlatformEvent` to its Ably room channel.
- [ ] Prove poll→push: a CRM/Project change pushes into an open inbox instead of waiting for the 15s/60s poll.
- [ ] Add a test for the consumer (event in → Ably publish out).

## Track 4 — Decompose the monolith; registry = the seam (long pole)

4a. Frontend (`ChatApp.tsx` ~5,854 LOC; `SettingsContext.tsx` ~1,009 LOC):
- [ ] Extract each Track-2 domain surface into its own lazy feature module under `src/features/<domain>/`.
- [ ] Reduce `ChatApp.tsx` to a router/shell that registers feature modules (do this AS Track-2 panels land, not as a separate refactor).
- [ ] Split high-blast-radius `SettingsContext.tsx` into scoped providers where feasible.

4b. Backend (in-process domain coupling, flagged transitional):
- [ ] Do NOT split services yet.
- [ ] Make Track 1's `CapabilityRegistry` the clean interface (typed `Capability` + handler binding) for ALL cross-domain access.
- [ ] Confirm each domain adapter wraps a clean handler so a future service split changes only the handler binding — not the model contract or the inbox panel.
- [ ] Keep `bun run quality:backend-boundaries` green; shrink (never grow) the allowlisted package overlaps.

## Sequencing (recommended)

- [ ] Sprint 1: Track 0 (CI gate) + Track 3a (kill Airtable) — cheap, parallel, de-risk everything.
- [ ] Sprint 2: Track 1 Phase 0–1 (omni checklist) + Track 2 #1 Customer Success (panel + capability, one pass).
- [ ] Sprint 3: Track 3b (first consumer, poll→push) + Track 2 #2–3 Finance + Product.
- [ ] Sprint 4+: Track 2 #4–6 fan-out; Track 4a extraction rides each panel; Track 1 Phase 2 fan-out; enforce Track 4b registry-as-seam.

## Risks & guardrails (keep visible)

- [ ] Every cross-domain reach goes through the capability registry / `/backend/*` proxy — never a new direct import (don't entrench the monolith).
- [ ] Surfacing more domains + model action widens chat's blast radius: per-capability scope checks, dry-run-first writes, full audit (see `security-secrets`).
- [ ] `boundaries.yml` holds: frontend → domains only via proxy + allowlist; no `services/**` import.
- [ ] Never reintroduce `ignoreBuildErrors:true`; land every track behind Track 0's checks.
- [ ] Airtable + Redpanda each exit limbo in a named sprint — a half-wired pipeline misleads the next engineer.

## Verification gates (run as items complete)

- [ ] `bun run --cwd apps/chat-app/src/app check-types`
- [ ] `bun run lint`
- [ ] `bun run check:repo-structure`
- [ ] `bun run quality:backend-boundaries`
- [ ] gateway/chat tests for any new consumer/adapter/capability
- [ ] chat Playwright smoke (gated) for the runtime path
