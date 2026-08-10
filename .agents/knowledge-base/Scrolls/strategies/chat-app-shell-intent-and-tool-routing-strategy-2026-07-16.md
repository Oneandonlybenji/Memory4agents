# Chat → App Shell → App/Tool Routing — Implementation Strategy

Last updated: 2026-07-16
Status: proposed strategy — sequences the checklist's Phases 1–12 against verified current state
Owner lane: App Shell platform, Chat, owning app teams, backend orchestration
Companion checklist: `.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md`
Companion report (read this first — every claim below cites it): `.agents/reports/app-chat/CHAT_APP_SHELL_INTENT_AND_TOOL_ROUTING_REPORT_2026-07-16.md`
Phase-0 ADRs (this strategy's decisions, recorded formally):
- `.agents/Scrolls/architecture/adrs/adr-2026-07-16-app-shell-cross-app-intent-boundary.md`
- `.agents/Scrolls/architecture/adrs/adr-2026-07-16-parallel-discovery-single-owner-dispatch.md`
- `.agents/Scrolls/architecture/adrs/adr-2026-07-16-canonical-command-registry.md`
- `.agents/Scrolls/architecture/adrs/adr-2026-07-16-canonical-app-identifier-mapping.md`
- `.agents/Scrolls/architecture/adrs/adr-2026-07-16-shell-intent-contract-adoption-and-placement.md`
Prior artifacts consulted for continuity: `.agents/reports/app-chat/CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md` (the `CapabilityRegistry` proposal, Track A/B phasing), `.agents/reports/app-chat/CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md`, `.agents/knowledge-base/Scrolls/strategies/search-platform-strategy-2026-06-29.md` (the federated-search precedent this strategy reuses)

## Goal

Turn Chat into a conversational **origin** for cross-app actions, with App Shell as the single policy boundary that discovers, ranks, authorizes, and dispatches those actions to the owning app — without rebuilding what already works (federated search, the platform-admin/user-scoped split) and without letting a fifth app-identity source join the four the report already found.

## Why now — current-state proof (report 2026-07-16, not restated here)

The report's one load-bearing finding: **the checklist's Phase 1 target contract already exists in the working tree**, uncommitted — `apps/app-shell-app/contracts/platform/src/shell-intent.ts` plus the `ShellCommandDefinition` extension in `apps/app-shell-app/platform/app-shell/src/commands/shellCommandContract.ts`. It has zero consumers and is explicitly flagged, in its own top-of-file comment, as blocked on this Phase 0 ADR set (`shell-intent.ts:1-8`). ADR `adr-2026-07-16-shell-intent-contract-adoption-and-placement.md` converts that spike into a decision.

Four other report findings reshape the sequencing below and must not be re-derived by whoever executes Phases 1–8:

1. **Federated search discovery is materially built** — 7 registered providers (`SHELL_SEARCH_PROVIDERS` in `apps/app-shell-app/platform/app-shell/src/components/shell-search-providers.ts`), 6 confirmed real backend `*SearchController.kt`s (chat, crm, projects, customer-success, product, legal), one registered-but-unimplemented stub (finance — no Kotlin controller anywhere under `services/finance/`). Phase 3's "fan out discovery to registered search/capability providers in parallel" is **substantially this pattern already**, not new infrastructure.
2. **Platform-admin vs. user-scoped separation already holds** — `ServiceRunsController.kt` (`/backend/service-runs`, MFA-gated, `operatorAccessService.requireReadAccess`) and Chat's own `/backend/chat/tools/*` (`ChatCapability`-gated) are already two non-overlapping surfaces, "by construction" rather than by shared policy (report §7). Phase 4 must preserve this, not merely aspire to it.
3. **Five disagreeing app-identity sources**, not the checklist's presumed few: `subapps.json`, `apps.yml`, `AppDomainApiService.kt`, the hard-coded `ToolsPage.tsx`, and `SEARCH_ENABLED_APP_IDS` (report §6). Phase 2 must converge these five, and the canonical mapping (ADR `adr-2026-07-16-canonical-app-identifier-mapping.md`) is the reference table for that convergence.
4. **The ShellIntent contract's shape already matches the checklist's Phase 1 ask closely** — `version`, `requestId`, `sourceAppId`, `actorContext`, `query`, `commandId`, `entityRef` (as `ShellEntityRef`), `contextRef`, `input`, and a three-variant `returnTo` are all present and tested (`shell-intent.test.ts`). `ShellCommandDefinition` now carries `executionTarget` (`navigate | backend-command | service-run | workflow`), `inputSchema`/`outputSchema`, `requiredPermissions`, `confirmation`, `idempotency`, `timeoutClass`, `resultPresentation`, and a `getShellCommandExecutabilityIssues()` guard — while preserving legacy `href`/single `permission` behavior via `shellCommandExecutableTarget()`'s fallback. Phase 1 is largely drafted; it is not committed or consumed.

## Phase-by-phase sequencing (mapped onto verified current state)

### Phase 1 — Shared intent and command contracts: **largely done, needs adoption + first consumer**

- Contract shape matches spec (see finding 4). Remaining checklist work: schema/version compatibility tests exist in shape (`getShellIntentIssues`, `isShellIntentVersionSupported`) — extend with a rejection-path test per future version bump, not new infrastructure. The "guard that rejects commands with no owning app or executable target" is done (`getShellCommandExecutabilityIssues`/`isExecutableShellCommand`).
- Not done: committing the files (ADR-gated, this pass does **not** `git add` them — see the placement ADR), and wiring a single real consumer. Recommend the first consumer be Phase 3's resolver stub or Phase 5's typed-navigation adapter — whichever lands first — so the contract has real usage before Phase 2 registry work references its shapes.
- Blocked follow-up carried to Phase 3: the contract's own comment says a `services/**` resolver cannot cleanly import an `apps/**`-rooted package. ADR `adr-2026-07-16-shell-intent-contract-adoption-and-placement.md` records ADOPT-now, relocate-before-Phase-3 (to `libraries/contracts`, or consume via a generated projection).

### Phase 2 — Canonical registry and catalog generation: **net new, but the inventory is done**

- The overlap inventory the checklist's item 2 asks for is now the mapping table in ADR `adr-2026-07-16-canonical-app-identifier-mapping.md` (five sources, not three) — reuse it rather than re-surveying.
- Registry-model decision recorded: ADR `adr-2026-07-16-canonical-command-registry.md` — one canonical registry, two synchronized *projections* (the shell command catalog for humans, the backend `CapabilityRegistry` from the 2026-06-26 omni-orchestration strategy for model tool-calling), not two independently maintained registries.
- Concrete remaining work: pick/extend the literal canonical source file (recommend growing `subapps.json` — it is shell-owned, already carries the closest-to-canonical `id`, and `ShellCommandDefinition.appId`/`shellCommandOwningAppId()` already treat shell IDs as canonical); generate/validate `ShellCommandDefinition` registrations and backend-mount/route-base data from it; retire `ToolsPage.tsx`'s hand-written `ToolCategory[]` JSX in favor of registry-backed definitions; add a duplicate-ID/duplicate-route-owner/unknown-app-ID/drift validation script (pattern-match `apps/app-shell-app/platform-ops/scripts/quality/index-refresh-coverage.mjs`'s style of check, not this doc's business).
- Backfill order: Chat and CRM/Projects first (they already have the most real backend surface to register against — search controllers, tool-run controllers), then Finance/Creative/Customer Success/Product/Legal, then Tech/Sandbox/Game last (admin-scoped or isolated per Phase 7).

### Phase 3 — Shell intent resolution: **reuses federated search; net-new is the resolver endpoint + ranking + state machine**

- **Reuse, do not rebuild:** the parallel fan-out to per-app providers described by checklist item 3 ("fan out discovery to registered search/capability providers in parallel") is what `shell-search-providers.ts` already does for 6-of-7 apps via `libraries/search-contract`. The resolver's discovery step should call the *same* provider registry (extended to also return matching commands, not just entities), not stand up a second fan-out mechanism.
- **Landmine to close, not silently inherit:** finance is registered as a search provider with no backend to call. The resolver must not surface a finance "candidate" that 500s — either finance's search/command backend ships first, or the provider is excluded/flagged until it does.
- Net new: the `POST /backend/shell/intents/resolve` controller itself (zero code exists — report confirms via `rg` at the Micronaut-annotation-fragment level), ranking that spans both entities (from search) and commands (from the catalog), and the explicit `not-found | ambiguous | forbidden | confirmation-required | ready` state machine (checklist item 3) — none of which the search aggregator currently returns (it returns ranked/grouped results, not an authorization-aware resolution decision).
- Blocked on Phase 1's placement ADR: a Kotlin resolver cannot import the TypeScript `ShellIntent` type directly; it needs either a mirrored Kotlin DTO generated from the (relocated) canonical contract, or hand-kept parity validated by a contract test — decide the mechanism when this phase starts, following this repo's existing contract-generation conventions.

### Phase 4 — Shell command dispatch: **preserves an existing separation, doesn't invent one**

- `POST /backend/shell/commands/execute` is net new (zero code exists, same `rg` verification as Phase 3).
- Preserve, don't merge: `ServiceRunsController.kt` (platform-admin, MFA-gated) and Chat's `/backend/chat/tools/*` (user-scoped, `ChatCapability`-gated) are already separate by construction (report §7). The new user-scoped dispatcher must build its **own** user-scoped run surface for cross-app command execution — it must not route through `ServiceRunsController`, and must not become a second admin-scoped surface either.
- Execution-target variants (`navigate | backend-command | service-run | workflow`) are already typed in `ShellCommandExecutionTarget` (Phase 1 work) — the dispatcher's job is to actually route each variant, not to invent the taxonomy.
- Confirmation/idempotency/timeout policy fields (`confirmation`, `idempotency`, `timeoutClass` on `ShellCommandDefinition`) already exist as data; the dispatcher must enforce them (require confirmation before dangerous/mutating dispatch, dedupe via idempotency keys) rather than trust the client.

### Phase 5 — Typed cross-app navigation: **adapter, not rename, over real existing entity plumbing**

- `apps/chat-app/src/app/logic/chatEntityTargets.ts:buildChatTargetRequestForEntity()` and its `ChatCrmLinks` payload are real, tested, and load-bearing (report §2) — this phase must add a `ShellEntityRef` ↔ `{entityType, entityId}`/`ChatCrmLinks` adapter, not restructure the existing dispatcher. The two shapes are structurally close (`{id, type, label, subtitle}` vs. `{appId, entityType, entityId, display}`) but not identical, so an explicit mapping function is required.
- Backward-compat requirement (checklist item 5) is concrete and enumerable: the 9 query params in `useChatRouteSearch.ts` (`channel`, `projectId`/`projectName`, `entityType`/`entityId`, `intent`, `phoneNumber`/`phone`, `email`, `niche`/`nicheId`, `site`) must keep parsing after the typed adapter lands.
- Owning-app adapters (CRM contacts/companies, Projects projects/tasks/team members, Chat conversations) follow the same per-entity-type builder pattern `chatEntityTargets.ts` already uses — extend, don't replace, that switch.

### Phase 6 — Chat integration: **UI/state work on top of Phases 3–5, reuse the tool-run envelope**

- Chat submitting structured `ShellIntent`s for cross-app actions depends on Phase 3 (resolver) existing to submit to.
- Progress/result rendering should reuse `ChatToolRunEnvelope`'s existing shape (`runId, status, mode, result, artifactRefs, warnings, auditEventId` — `ChatToolModels.kt:6`, already consumed frontend-side via `@wa-aas/chat-contracts`) rather than inventing a second run/result contract, per checklist item 6's "stream or poll command progress using a shared run/result contract." This envelope already carries an audit-event reference and artifact references — most of what's needed structurally is there; it's just not yet reused outside Chat's own tools.
- Ambiguity UI and confirmation UI are net new Chat surfaces, gated on the resolver returning `ambiguous`/`confirmation-required` states (Phase 3).

### Phase 7 — Owning-app command onboarding: **straightforward given the registration template, sequenced by existing backend maturity**

- CRM and Projects are the correct pilot pair — both already have real backend search controllers (report §5) to model command controllers on, and CRM already has the omni-orchestration strategy's reference-implementation status for capability wrapping (`CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md`: "CRM | Connected... Promote existing to registry; done as reference").
- Finance reads before finance mutations (checklist's own ordering) also closes the finance search-stub gap noted in Phase 3 — the same backend work (a real Finance Kotlin/TS search+command surface) unblocks both.
- Tech/Sandbox stay admin-scoped, Game stays isolated from business-app permissions/entities — these mirror existing `apps.yml` `requiredPermissions: [platform.admin, ...]` entries for tech/sandbox already in the registry today, so onboarding here is largely "don't grant more than the registry already implies," not new policy.

### Phase 8 — Tool and workflow convergence: **classification is scoped by the report, reuse the envelope**

- The four existing `/backend/chat/tools/*` endpoints classify cleanly per report §3: `llm/ask` is genuinely Chat-owned (model/message tooling); `communication-matrix/analyze` and `external-integrations/*` (6 sub-operations) are shared/cross-app-shaped candidates for reclassification behind the shell dispatcher, since neither touches Chat's own conversation/message data model.
- `ChatToolRunEnvelope` (see Phase 6) is the artifact/result/audit shape to generalize, not reinvent, for "reuse durable service artifacts" and "add result references… from Chat, Projects, and the shell activity surface."
- Retire legacy direct routes only after compatibility traffic reaches zero (checklist's own rule) — do not retire the Chat-owned `llm/ask` path; it stays Chat-local per the classification above.

### Phase 9 — Security and safety: **authorable alongside Phases 3/4/6, not blocked on deployment**

Threat-modeling Chat as a cross-app actor, schema validation, dry-run defaults, and audit logging are design/implementation decisions written directly into the resolver (Phase 3), dispatcher (Phase 4), and Chat UI (Phase 6) as they're built — they do not require a running deployed environment to author or unit-test. Only the **proof rows** under checklist §11 ("Authenticated backend proof": permission removal between resolve/execute denied, cross-workspace references denied) require the resolver + dispatcher to exist and be running with a real session — a Phase 3/4 code dependency, not a deploy dependency.

### Phase 10 — Observability and operations: **same shape as Phase 9 — build-time, not deploy-time, for the authoring; proof needs the code to exist**

Correlation IDs, structured metrics, and feature flags are threaded through the resolver/dispatcher/Chat code as those phases are built (a plumbing decision made once, at the top of Phase 3). The operator view and user-facing activity view are UI layered on top of the dispatcher's persisted command records (Phase 4) — they cannot be built before Phase 4 lands, but nothing here requires a deployed environment, only Phases 3/4 to exist in the working tree.

### Phase 11 — Verification evidence: **the genuinely blocked-until-live phase**

- **Not blocked on deployment:** "Source and contract proof" (contract tests, registry validation, typecheck/build gates, boundary checks) — these run as each earlier phase lands, in CI, today's environment.
- **Blocked until the resolver/dispatcher exist (code dependency, Phases 3–4):** "Route-state proof" and most of "Authenticated backend proof" need a real resolver + dispatcher + session to exercise, but not a deployed origin — local/staging is sufficient.
- **Blocked until live (deployment dependency):** the "Live/public proof" subsection explicitly requires "the deployed origin" and "live telemetry" — this cannot be produced before there is a running deployment to test against, and is the correct place to say "blocked" in the literal sense the checklist uses it. Do not attempt to pre-satisfy these rows from source inspection.

### Phase 12 — Closure: **sequenced last, mechanical given the above**

Update the report/strategy with deltas as each phase actually lands (not speculatively now), add the completed command/app coverage matrix to the Scrolls index once Phase 2's registry is real, and record any rows still blocked with owner/blocker/next-action — most likely the Phase 11 live/public rows if the initiative pauses before deployment.

## Recommended execution order (collapsing the above)

1. **Finish + commit Phase 1** (adopt the contract per its ADR, land one real consumer).
2. **Phase 2** (canonical registry) — must land before Phase 3, since the resolver needs a real registry to rank against, not five disagreeing ones.
3. **Phase 3** (resolver, reusing federated search) — closes the finance-stub landmine as a side effect of forcing every registered provider to be real.
4. **Phase 4** (dispatcher) — depends on Phase 3's resolved-command shape.
5. **Phases 5, 6, 7 in parallel** once 3–4 exist: typed navigation (5), Chat UI (6), and owning-app onboarding (7) do not block each other.
6. **Phase 8** (tool/workflow convergence) — folds in once 6/7 have real cross-app commands to converge.
7. **Phases 9–10 threaded throughout 3–8**, not deferred to the end — author security/observability decisions as each piece is built.
8. **Phase 11** — source/contract proof continuously; route-state and most authenticated-backend proof once 3–4 exist; live/public proof only after a real deployment.
9. **Phase 12** — closure bookkeeping, last.

## What changed from the checklist's provisional framing

- Phase 3 is not "build a discovery layer" — it is "extend the discovery layer that already exists in production shape" (federated search). The checklist's own phrasing ("fan out discovery to registered search/capability providers") reads as if this were greenfield; it is not.
- Phase 4's "keep platform-admin service-run controls separate from user-scoped command execution" is not a target to build toward — it is a property that already holds and must be preserved through the new dispatcher, which is a materially easier bar (don't break it) than building the separation from scratch.
- Phase 2's inventory scope is five sources, not the three-ish implied by the checklist's item list (`subapps.json`, `app-registry/*.yml`, `/backend/app-domains`, search providers, shell commands, integrations, `ToolsPage.tsx` — the checklist names six candidates in one bullet; the report resolves them into five actual identity sources plus the search-allowlist ad hoc constant, see the mapping ADR).

## Guardrails (do not cross)

- `apps/** must not import services/**` (`launch/boundaries.yml`) — this is the exact reason Phase 3's resolver cannot import the current `apps/**`-rooted `ShellIntent` contract without the relocation in ADR `adr-2026-07-16-shell-intent-contract-adoption-and-placement.md`.
- `apps/subapps/*/** must not import other subapps directly` — Chat must never call CRM's or Projects' backend directly; every cross-app action goes through the shell resolver/dispatcher.
- No new bespoke search/discovery mechanism — Phase 3 extends `libraries/search-contract`'s federated model, per the search-platform ADR (`adr-2026-06-29-search-platform-federated-providers.md`), not a parallel one.
- Platform-admin service-run controls (`ServiceRunsController.kt`) stay off-limits to the new user-scoped dispatcher (Phase 4).

## Open decisions still needing owner sign-off before Phase 2 starts

1. Literal canonical-registry source file/format (recommend: grow `subapps.json`; see Phase 2).
2. Mechanism for Kotlin resolver ↔ TypeScript contract parity (generated DTO vs. hand-kept + contract test; decide at Phase 3 start).
3. Whether `admin` (apps.yml-only today, no `subapps.json` entry) becomes a real shell subapp or stays shell-owned-only outside the subapp manifest — affects whether it needs a canonical shell app ID at all (see the mapping ADR's open row).
