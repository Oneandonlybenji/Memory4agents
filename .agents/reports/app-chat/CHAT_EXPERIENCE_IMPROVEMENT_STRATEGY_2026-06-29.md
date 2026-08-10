# Chat Experience — Improvement Strategy

**Date:** 2026-06-29
**Status:** Strategy proposal, grounded in a fresh source trace. Not code.
**Goal:** Improve the chat experience *as the cross-app surface* — make every app reachable inside the inbox, kill the zombie plumbing, keep the now-green build green, and break up the monolith — without entrenching the in-process monolith as the permanent design.
**Builds on (does not repeat):**
- `CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md` — how it works today (the map this strategy improves).
- `CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md` — the **agentic capability layer + LLM loop**. That is the deep-dive for Track 1 below; this doc references it and does not duplicate it.

**Scope note:** This strategy is *engineering/architecture* of the cross-app experience. End-user UX/product polish of the inbox itself (assistant answer quality, conversion, visual design) is a separate lens — run `saas-page-review` on the `/chat` surface for that.

---

## Verified starting state (don't strategize against stale reports)

The older reports in this lane disagree by age. I re-checked the load-bearing items against the current tree on 2026-06-29 before writing:

| Item (older report claim) | Current reality | Source |
|---|---|---|
| Facade proxy has no timeout (P1.2, 06-08) | **Fixed** — `AbortSignal.timeout(CHAT_FACADE_TIMEOUT_MS)` | `apps/chat-app/src/app/api/backend/proxy.ts:238` |
| Assistant hangs forever, fallback never fires (P1.1, 06-08) | **Fixed** — `AbortSignal.timeout(ASSISTANT_REQUEST_TIMEOUT_MS)`, `failureReason:'timeout'` | `src/features/assistant/llm-plugin.ts:338,365` |
| `check-types` is a false green / tsconfig won't parse (P0.1, 06-08) | **Fixed** — `bun run check-types` → `tsc --noEmit` exits **0**; `ignoreDeprecations:"6.0"`, real `include` | `apps/chat-app/src/app/{tsconfig.json,—}` |
| Build hides type errors (`ignoreBuildErrors:true`, 06-25) | **Fixed** — `ignoreBuildErrors: false` | `apps/chat-app/src/app/next.config.ts:89` |
| Airtable snapshot sync dead (HTTP 410) | **Still open** — returns `HttpStatus.GONE` | `…/integrations/airtable/AirtableSyncController.kt:37` |
| Redpanda event bus has no consumers | **Still open** — zero `@KafkaListener` beans anywhere in `services/**` | grep |

**Implication:** the chat surface's *reliability/security* posture is much healthier than the 06-08 readiness report implies. The real improvement headroom is **cross-app reach, dead plumbing, monolith decomposition, and the agentic layer** — not facade hardening.

---

## The strategy in one picture

```
Track 0  Lock in build/type integrity (now green) → CI gate    [foundation, cheap, do first]
Track 1  Agentic capability layer + LLM loop  → SEE omni-orchestration doc   [headline value]
Track 2  Surface the latent domains in the inbox (Legal/Product/Tech/Game/CS) [breadth]
Track 3  Revive-or-kill dead plumbing (Airtable 410, Redpanda publish-only)   [stop the rot]
Track 4  Decompose the 5,854-line ChatApp; capability registry = the seam     [maintainability + future split]
```

Tracks 0 and 3 are cheap and unblock confidence. Track 1 is the headline (already speced separately). Track 2 is the most *visible* "chat with all the apps" win. Track 4 is the long pole and should reuse Track 1's registry as its boundary.

---

## Track 0 — Lock in build/type integrity (foundation, ~0.5 sprint)

**Where it stands:** `check-types` is green and `ignoreBuildErrors:false`. The risk is no longer that it's broken — it's that nothing *enforces* it, so it can silently regress back to a false green (it already did once between 06-08 and 06-25).

**Do:**
1. Confirm `apps/chat-app` `check-types` + `build` run in the repo CI lane (Turborepo pipeline), not just locally. Per `CLAUDE.md` there's no root `bun run test`; wire the app-local `check-types`/`test` into the chat profile so a regression fails CI.
2. Keep `ignoreBuildErrors:false` and `typescript.ignoreBuildErrors` out of `next.config.ts` — add a structure/lint guard if one doesn't already cover it.
3. Add the chat Playwright smoke (`playwright.chat.config.ts`) to the gated set behind the documented `CHAT_PRODUCTION_SMOKE` envs so the runtime path has one always-on check.

**Why first:** every other track ships behind these checks; a false green makes all of them unverifiable. Cheap insurance.

---

## Track 1 — Agentic capability layer (headline value) → **deferred to the omni-orchestration doc**

The single biggest "improve the chat experience across apps" lever is letting the model **read and act across every domain** instead of the user hand-navigating panels. That work is already fully speced in `CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md`:
- **Track A** — a typed `CapabilityRegistry` (`crm.contacts.search`, `projects.task.create`, …) wrapping existing service beans per domain.
- **Track B** — a bounded Kotlin orchestration loop on the async `ServiceRunWorker` path, streaming progress over Ably, with per-capability scope checks + dry-run-first safety.

**This strategy's only addition to that doc:** sequence it *after* Track 0 and *interleaved with* Track 2 — every domain you surface as a panel in Track 2 should register its READ capabilities at the same time, so one adapter pass serves both the human inbox and the model. Don't build the panel and the capability as two separate efforts.

---

## Track 2 — Surface the latent domains in the inbox (breadth, ~1–2 sprints)

**The gap:** Legal, Product, Tech, Game, and Customer-Success all run *on the same gateway* (`/backend/legal|product|tech|game|customer-success`) but are **not surfaced in the chat experience** — only CRM, Projects, Calendar, Phone, Billing are. The runtime cost to add them is near-zero (same process, same DB); the missing pieces are a frontend panel + a route-policy allowlist entry, following the CRM precedent.

**Do, per domain (mechanical, repeatable):**
1. Add the domain's read routes to `apps/chat-app/src/app/api/backend/route-policy.ts` (allowlist).
2. Add a live-data adapter mirroring `src/features/crm/shared/liveCrmData.ts` → a `ChatDataSnapshot` slice.
3. Add a lazy-loaded side panel mirroring the CRM panels in `ChatApp.tsx`.
4. Register the same reads as Track-1 capabilities in one pass.

**Prioritize by user value, not by ease:**

| Priority | Domain | First panel | Rationale |
|---|---|---|---|
| 1 | **Customer Success** | account/health + ticket context | Highest conversational relevance — CS *is* inbound conversations; it already serves `/backend/customer-success` and is conspicuously absent. |
| 2 | **Finance** (close the gap) | finance snapshot / txns | No `/backend/finance` ↔ chat path exists at all today; revenue context in-thread is high-leverage. (Note: finance backend split — confirm route root before wiring.) |
| 3 | **Product** | catalog / order lookup | Order/product context next to a customer thread. |
| 4 | **Legal** | doc/clause lookup | Useful in contract-adjacent threads. |
| 5 | **Tech** | workflow/agent-run status | Narrower audience. |
| 6 | **Game** | state read | Lowest conversational relevance. |

**Guardrail:** the frontend must reach these only via `/backend/*` proxy + allowlist — never an import of `services/**` (`launch/boundaries.yml`). Keep panels lazy-loaded; `ChatApp.tsx` is already oversized (Track 4).

---

## Track 3 — Revive-or-kill the dead plumbing (~0.5–1 sprint)

Two zombie systems make the architecture look more capable than it is. Each needs a **decision**, then either wiring or removal — not indefinite limbo.

**3a. Airtable ingestion is retired (returns 410) — but the snapshot is NOT dead.** Correction after source trace (2026-06-29): the original "nothing refills the snapshots" premise was wrong. `/backend/chat-app` reads **live from Postgres** (`PostgresChatAppFrontendRepository.loadChatAppModel()` + live CRM enrichment in `ChatAppFrontendReadService`); `POST /backend/chat-app/sync` writes the directory snapshot via `ChatAppDirectorySyncService` (gated `chatapp.datasource.enabled`). The 410 `AirtableSyncController` is an intentional tombstone — Airtable was already replaced by the Postgres-native path. **Do not delete the snapshot read path (it is the live bootstrap).** Remaining action is low-risk cleanup only: remove the Airtable 410 tombstone + genuinely-unused legacy Airtable ingestion classes, and optionally rename the misleadingly-named `integrations/airtable/frontend` package. Not a pipeline rebuild.

**3b. Redpanda/Temporal event bus (publish-only, zero consumers).** `RedpandaPlatformEventPublisher` fans `platform_event_log` to Kafka only when config-gated on; **no `@KafkaListener` exists**. This is the missing piece behind Track 2's biggest weakness: **CRM/Projects panels are poll-only (15s/60s), not event-driven.** Decide:
- If event-driven cross-app updates are wanted → add the first consumer: a gateway listener that republishes relevant `ChatPlatformEvent`s to the right **Ably** room channel, so a CRM/Project change pushes into an open inbox instead of waiting for the next poll. This is the highest-value use of the already-wired bus and directly improves the cross-app *experience*.
- If not → mark the publisher explicitly experimental/off and stop implying an event architecture that nothing consumes.

**Recommendation:** kill Airtable (3a), and stand up *one* consumer (3b) to prove the bus and upgrade cross-app freshness from poll to push.

---

## Track 4 — Decompose the monolith(s); make the registry the seam (long pole, ongoing)

Two monoliths cap velocity and entrench coupling:

**4a. Frontend — `ChatApp.tsx` is 5,854 LOC** (+ `SettingsContext.tsx` ~1,009 LOC), owning inbox, panels, assistant, CRM/project surfaces, call/voice, offline, settings. Every Track-2 panel makes it worse.
- Extract each domain surface (the Track-2 panels) into its own lazy feature module under `src/features/<domain>/` with a thin registration into `ChatApp`. Treat `ChatApp` as a *router/shell*, not a god-component. Do this **as** you add Track-2 panels, not as a separate refactor.

**4b. Backend — the in-process domain coupling is debt, explicitly flagged transitional.** CRM/Creative/Projects are pulled in via `kotlin.srcDirs`; Legal/Product/Tech/Game/CS via `implementation(project(...))`. The boundary guard (`bun run quality:backend-boundaries`) holds the line at the package level only.
- **Don't try to split services now.** Instead, make Track 1's `CapabilityRegistry` the clean interface (typed `Capability` + handler binding) so that when a domain later splits into a real HTTP service, only the handler binding changes — not the model contract or the inbox panel. The strategy is: *converge all cross-domain access onto the registry first; the eventual service split becomes a handler swap.* This is the single most important constraint to keep the monolith from becoming permanent.

---

## Sequencing & dependencies

```
Sprint 1:  Track 0 (CI gate) ──┐
           Track 3a (kill Airtable) │  both cheap, parallel, de-risk everything
Sprint 2:  Track 1 Phase 0–1 (registry + loop, CRM+Projects)  ← omni-orchestration doc
           Track 2 #1 Customer Success panel + capability (same pass)
Sprint 3:  Track 3b (first Redpanda→Ably consumer; poll→push)
           Track 2 #2–3 Finance + Product (panel + capability)
Sprint 4+: Track 2 #4–6 fan-out; Track 4a extraction rides each panel;
           Track 1 Phase 2 capability fan-out; Track 4b registry-as-seam enforced
```

**Critical-path rule:** Tracks 1, 2, and 4a converge — a domain gets a panel (2), a capability (1), and an extracted feature module (4a) in **one** adapter pass per domain. Resist doing them as three separate sweeps.

---

## Risks & guardrails (must stay visible)

- **Don't entrench the monolith.** Every cross-domain reach goes through the capability registry / `/backend/*` proxy, never a new direct import. The registry is what makes the future service split cheap (Track 4b).
- **Authz is a real expansion.** Surfacing more domains in chat — and especially letting the model act (Track 1) — widens chat's blast radius. Per-capability scope checks (`requiredScope`), dry-run-first on writes, full audit. See `security-secrets` skill.
- **`boundaries.yml` holds.** Frontend → domains only via proxy + allowlist; no `services/**` import.
- **Keep the green green.** Land every track behind Track 0's checks; never reintroduce `ignoreBuildErrors:true`.
- **Decide, don't defer, on zombies.** Airtable and Redpanda should each exit limbo in a named sprint; a half-wired pipeline reads as a working one and misleads the next engineer.

---

## First concrete steps

1. **Track 0:** verify chat `check-types`+`build` are in the CI/Turbo chat profile; add a guard against `ignoreBuildErrors:true`. (1 day)
2. **Track 3a:** open a decision — keep snapshots (Postgres-native refresh) or delete the dead Airtable path + snapshot read. Recommend delete. (1–2 days)
3. **Track 2 #1 + Track 1 seed:** scaffold a Customer Success inbox panel via the CRM precedent (`liveCrmData.ts` → panel) and register its reads as the first non-CRM capabilities. (1 sprint)
4. **Track 3b:** prototype one `@KafkaListener`/event consumer that republishes a `ChatPlatformEvent` to its Ably room channel — prove poll→push. (few days)
5. Track this in a checklist under `.agents/apps/Chatscrolls/checklists/` (e.g. `CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md`); cross-link the existing `CHAT_OMNI_ORCHESTRATION_CHECKLIST.md` so Track 1 work isn't duplicated.

---

## Cross-references

- Agentic/capability deep-dive: `CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md`
- Current wiring map: `CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md`, `CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md`
- Surface/readiness baselines (note: partially superseded — see verified-state table above): `CHAT_APP_SURFACE_REVIEW_2026-06-25.md`, `CHAT_APP_PRODUCTION_READINESS_REPORT.md`
- Provider degradation: `PROVIDER_FALLBACK_RUNBOOK.md`
- Skills to use when executing: `security-secrets` (authz), `claude-api` (LLM tool-use, Track 1), `saas-page-review` (UX lens, out of scope here), `checklist-discipline` (track the work).
