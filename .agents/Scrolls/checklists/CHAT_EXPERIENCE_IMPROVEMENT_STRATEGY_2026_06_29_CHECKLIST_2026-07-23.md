---
status: active
source-report: .agents/reports/app-chat/CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md
source-basename: CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026_06_29_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026_06_29 — execution checklist

Source report: `CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md` (`.agents/reports/app-chat/CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat Experience — Improvement Strategy — sections: Verified starting state (don't strategize against stale reports); The strategy in one picture; Track 0 — Lock in build/type integrity (foundation, ~0.5 sprint); Track 1 — Agentic capability layer (headline value) → deferred to the omni-orchestration doc; Track 2 — Surface the latent domains in the inbox (breadth, ~1–2 sprints); Track 3 — Revive-or-kill the dead plumbing (~0.5–1 sprint); Track 4 — Decompose the monolith(s); make the registry the seam (long pole, ongoing); Sequencing & dependencies.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md` — 11/54 done (20%), name-overlap score 3
  - `.agents/Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md` — 20/132 done (15%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md` — 6/51 done (12%), name-overlap score 2
  - `.agents/Scrolls/checklists/stylesheet-improvement-strategy-checklist.md` — 19/44 done (43%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Track 0 — Lock in build/type integrity (foundation, ~0.5 sprint)

- [ ] Assess & close: Confirm `apps/chat-app` `check-types` + `build` run in the repo CI lane (Turborepo pipeline), not just locally. Per `CLAUDE.md` there's no root `bun run test`; wire the app-local `check-types`/`test` into the chat profile so a regression fails CI.
- [ ] Assess & close: Keep `ignoreBuildErrors:false` and `typescript.ignoreBuildErrors` out of `next.config.ts` — add a structure/lint guard if one doesn't already cover it.
- [ ] Assess & close: Add the chat Playwright smoke (`playwright.chat.config.ts`) to the gated set behind the documented `CHAT_PRODUCTION_SMOKE` envs so the runtime path has one always-on check.

### Phase 3 — Track 1 — Agentic capability layer (headline value) → deferred to the omni-orchestration doc

- [ ] Assess & close: **Track A** — a typed `CapabilityRegistry` (`crm.contacts.search`, `projects.task.create`, …) wrapping existing service beans per domain.
- [ ] Assess & close: **Track B** — a bounded Kotlin orchestration loop on the async `ServiceRunWorker` path, streaming progress over Ably, with per-capability scope checks + dry-run-first safety.

### Phase 4 — Track 2 — Surface the latent domains in the inbox (breadth, ~1–2 sprints)

- [ ] Assess & close: Add the domain's read routes to `apps/chat-app/src/app/api/backend/route-policy.ts` (allowlist).
- [ ] Assess & close: Add a live-data adapter mirroring `src/features/crm/shared/liveCrmData.ts` → a `ChatDataSnapshot` slice.
- [ ] Assess & close: Add a lazy-loaded side panel mirroring the CRM panels in `ChatApp.tsx`.
- [ ] Assess & close: Register the same reads as Track-1 capabilities in one pass.

### Phase 5 — Track 3 — Revive-or-kill the dead plumbing (~0.5–1 sprint)

- [ ] Assess & close: If event-driven cross-app updates are wanted → add the first consumer: a gateway listener that republishes relevant `ChatPlatformEvent`s to the right **Ably** room channel, so a CRM/Project change pushes into an open inbox instead of waiting for the next poll. This is the highest-value use of the already-wired bus and directly improves the cross-app *experience*.
- [ ] Assess & close: If not → mark the publisher explicitly experimental/off and stop implying an event architecture that nothing consumes.

### Phase 6 — Track 4 — Decompose the monolith(s); make the registry the seam (long pole, ongoing)

- [ ] Assess & close: Extract each domain surface (the Track-2 panels) into its own lazy feature module under `src/features/<domain>/` with a thin registration into `ChatApp`. Treat `ChatApp` as a *router/shell*, not a god-component. Do this **as** you add Track-2 panels, not as a separate refactor.
- [ ] Assess & close: **Don't try to split services now.** Instead, make Track 1's `CapabilityRegistry` the clean interface (typed `Capability` + handler binding) so that when a domain later splits into a real HTTP service, only the handler binding changes — not the model contract or the inbox panel. The strategy is: *converge all cross-domain access onto the registry first; the eventual service split becomes a handler swap.* This is the single most important constraint to keep the monolith from becoming permanent.

### Phase 7 — Risks & guardrails (must stay visible)

- [ ] Assess & close: **Don't entrench the monolith.** Every cross-domain reach goes through the capability registry / `/backend/*` proxy, never a new direct import. The registry is what makes the future service split cheap (Track 4b).
- [ ] Assess & close: **Authz is a real expansion.** Surfacing more domains in chat — and especially letting the model act (Track 1) — widens chat's blast radius. Per-capability scope checks (`requiredScope`), dry-run-first on writes, full audit. See `security-secrets` skill.
- [ ] Assess & close: **`boundaries.yml` holds.** Frontend → domains only via proxy + allowlist; no `services/**` import.
- [ ] Assess & close: **Keep the green green.** Land every track behind Track 0's checks; never reintroduce `ignoreBuildErrors:true`.
- [ ] Assess & close: **Decide, don't defer, on zombies.** Airtable and Redpanda should each exit limbo in a named sprint; a half-wired pipeline reads as a working one and misleads the next engineer.

### Phase 8 — First concrete steps

- [ ] Assess & close: **Track 0:** verify chat `check-types`+`build` are in the CI/Turbo chat profile; add a guard against `ignoreBuildErrors:true`. (1 day)
- [ ] Assess & close: **Track 3a:** open a decision — keep snapshots (Postgres-native refresh) or delete the dead Airtable path + snapshot read. Recommend delete. (1–2 days)
- [ ] Assess & close: **Track 2 #1 + Track 1 seed:** scaffold a Customer Success inbox panel via the CRM precedent (`liveCrmData.ts` → panel) and register its reads as the first non-CRM capabilities. (1 sprint)
- [ ] Assess & close: **Track 3b:** prototype one `@KafkaListener`/event consumer that republishes a `ChatPlatformEvent` to its Ably room channel — prove poll→push. (few days)
- [ ] Assess & close: Track this in a checklist under `.agents/apps/Chatscrolls/checklists/` (e.g. `CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md`); cross-link the existing `CHAT_OMNI_ORCHESTRATION_CHECKLIST.md` so Track 1 work isn't duplicated.

### Phase 9 — Cross-references

- [ ] Assess & close: Agentic/capability deep-dive: `CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md`
- [ ] Assess & close: Current wiring map: `CHAT_EXPERIENCE_ACROSS_APPS_2026-06-29.md`, `CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md`
- [ ] Assess & close: Surface/readiness baselines (note: partially superseded — see verified-state table above): `CHAT_APP_SURFACE_REVIEW_2026-06-25.md`, `CHAT_APP_PRODUCTION_READINESS_REPORT.md`
- [ ] Assess & close: Provider degradation: `PROVIDER_FALLBACK_RUNBOOK.md`
- [ ] Assess & close: Skills to use when executing: `security-secrets` (authz), `claude-api` (LLM tool-use, Track 1), `saas-page-review` (UX lens, out of scope here), `checklist-discipline` (track the work).

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
