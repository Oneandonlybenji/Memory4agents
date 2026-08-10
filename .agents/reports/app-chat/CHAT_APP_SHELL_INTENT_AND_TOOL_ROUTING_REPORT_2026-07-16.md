# Chat → App Shell → App/Tool Routing — Current-State Inspection Report

Date: 2026-07-16
Phase: 0 (documentation and decisions) of `.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md`
Method: read-only source trace with `path:symbol` citations. Every claim below is grounded in a file this report's author actually read on 2026-07-16; anything not found is called out explicitly rather than assumed.
Companion strategy (to publish next): `.agents/knowledge-base/Scrolls/strategies/chat-app-shell-intent-and-tool-routing-strategy-2026-07-16.md`
Prior artifacts consulted for continuity: `.agents/reports/app-chat/CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md`, `.agents/reports/app-chat/CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md`, `.agents/knowledge-base/Scrolls/strategies/search-platform-strategy-2026-06-29.md`

> **⚠ Implementation delta (added 2026-07-16, after Phases 1–8 were built).** This document is a **pre-implementation snapshot**. Several "does not exist yet" findings below are now **out of date** — Phases 1–8 of the checklist have since been implemented in the working tree (uncommitted). In particular, the `/backend/shell` **resolver** (`ShellIntentController`/`ShellIntentResolver`) and **dispatcher** (`ShellDispatchController`/`ShellCommandDispatcher`), the Kotlin **`ShellCapabilityRegistry`** projection, the canonical **command registry** (`app-command-registry.json`, 30 commands), and the typed cross-app navigation now all exist under `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/` and `apps/app-shell-app/platform/app-shell/src/`. Read the findings below as "state before this build." Full reconciliation of this report against the delivered code is Phase 12 (closure). See the checklist for per-row status.

## Executive summary — the one finding that changes the plan

**A `ShellIntent` contract already exists in the working tree** — `apps/app-shell-app/contracts/platform/src/shell-intent.ts` (+ `shell-intent.test.ts`) — and it already carries almost the exact shape the checklist's Phase 1 asks for: `version`, `requestId`, `sourceAppId`, `actorContext`, `query`, `commandId`, a typed `ShellEntityRef` (`entityRef`), `contextRef`, `input`, and a three-variant `returnTo` (`ShellReturnTarget`: `chat` / `app` / `shell-activity`). It is exported from the package barrel (`apps/app-shell-app/contracts/platform/src/index.ts:9` — `export * from "./shell-intent";`, confirmed via `git diff` as a real, uncommitted modification) and has a full passing-shape unit test suite.

Two things make this a finding, not a completed task:

1. **It is untracked and uncommitted.** `git status --porcelain` shows both files as `??` (never `git add`ed). This is not yet part of repo history — the person running Phase 0 needs to decide whether to keep it, and if kept, it needs an owner and a commit.
2. **It has zero consumers.** `rg` across the repo for `ShellIntent` outside the contract's own package and its own test file returns nothing. No resolver, no dispatcher, no `ShellCommandDefinition` extension, and no Chat code imports or builds one. The file's own top-of-file comment documents an unresolved placement tension: it's a pure contract that must be import-safe from `services/**`, but it currently lives under `apps/**` (`@wa-aas/platform-contracts`) — the comment explicitly names this as blocked on "the Phase 0 ADR ('shell as cross-app intent boundary')," i.e. exactly the ADR this checklist's item 0 asks for.

**Recommendation carried into the strategy doc:** treat this file as a draft/spike to review and either adopt-and-relocate (to `libraries/contracts`, per its own comment) or discard, rather than a foundation to build on unreviewed. Do not assume it reflects a team decision — no ADR references it, and no checklist item was checked off for it.

Verified per the checklist's explicit ask: there is **no** `/backend/shell/intents/resolve` endpoint, **no** `/backend/shell/commands/execute` endpoint, and **no** `CapabilityRegistry` implementation anywhere in the codebase (`rg` for all three across the full tree, excluding `build/`, returned nothing in source; `CapabilityRegistry` appears only as a *proposed, unchecked* item in three prior Chat strategy checklists under `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/` — aspiration, not code).

---

## 1. Current Chat route parsing

Canonical parsing lives in **`apps/chat-app/src/app/hooks/useChatRouteSearch.ts:useChatRouteSearch()`**, which reads `window.location.search` (patched via `pushState`/`replaceState`/`popstate`/`hashchange` listeners, not Next.js `useSearchParams` — chat-app has no `useSearchParams`/`page.tsx` App Router page for this; it's a client SPA reading the raw location). It parses, via `URLSearchParams`:

| Param | Constant | Notes |
|---|---|---|
| `channel` | inline literal `'channel'` | also read standalone by `apps/chat-app/src/app/logic/chatApp.ts:loadRequestedChannel()` |
| `projectId` | `CHAT_PROJECT_ID_QUERY_PARAM` (`chatApp.ts:33`) | only read when `channel === ASSISTANT_PROJECT_CHANNEL_ID` |
| `projectName` | `CHAT_PROJECT_NAME_QUERY_PARAM` (`chatApp.ts:34`) | same gate |
| `entityType` | `CHAT_ENTITY_TYPE_QUERY_PARAM` (`chatApp.ts:35`) | validated against a fixed `routeEntityTypes` set (`useChatRouteSearch.ts:14-25`) |
| `entityId` | `CHAT_ENTITY_ID_QUERY_PARAM` (`chatApp.ts:36`) | free string |
| `intent` | inline literal `'intent'` | lower-cased, free string — **this is a raw string, not the contract `ShellIntent`** |
| `phoneNumber` / `phone` | inline literals | `phoneNumber` takes precedence |
| `email` | inline literal | |
| `niche` | `CHAT_NICHE_QUERY_PARAM` (`chatApp.ts:37`) | lower-cased |
| `nicheId` | `CHAT_NICHE_ID_QUERY_PARAM` (`chatApp.ts:38`) | |
| `site` | `CHAT_SITE_QUERY_PARAM` (`chatApp.ts:39`) | consumed by `chatApp.ts:buildSolarNicheChatTargetDescriptor()` to build a `https://` URL |

Gap vs. target: this is nine independently-parsed, app-specific query params with a hand-rolled entity-type allowlist — exactly the "app-specific query-string conventions" item 5 of the checklist wants replaced by typed shell adapters. No structured intent object crosses this boundary today; `intent` is a bare lower-cased string with no schema.

## 2. Entity targets (`chatEntityTargets`, `ChatCrmLinks`)

**`apps/chat-app/src/app/logic/chatEntityTargets.ts:buildChatTargetRequestForEntity()`** is the single dispatcher from a `{ entityType, entityId }` pair (the `ChatSelectableEntity` shape used by the query-param parsing above) to a `ChatTargetRequest`. It:
- First checks for an existing channel/team descriptor (`getChatTargetDescriptor`) and an existing chat target already tagged with that entity (`findExistingEntityChatTarget`, matching on `target.metadata.raw.chatEntity`).
- Otherwise switches on a fixed union of entity types — `contact | company | property | offer | location | unit | research | project | task | teamMember` — each with its own `build*Request()` function (`buildContactRequest`, `buildCompanyRequest`, `buildPropertyRequest`, `buildOfferRequest`, `buildLocationRequest`, `buildUnitRequest`, `buildResearchRequest`, `buildProjectRequest`, `buildTaskRequest`, `buildProjectTeamMemberRequest`).
- Every builder attaches a `ChatCrmLinks` payload (`primaryContactId`/`primaryCompanyId`/`primaryPropertyId`, plus arrays of `contacts`/`companies`/`properties`/`offers`/`deals`/`sources`) via `buildMetadata()` → `ChatModelMetadata.crmLinks`. Project/task builders derive `ChatCrmLinks` from Projects-domain data (`buildProjectCrmLinks()`, filtered through `PROJECT_CRM_LINK_REF_TYPES`), so CRM linkage flows from **both** CRM-native entities and Projects entities that reference CRM records.
- Test coverage: `apps/chat-app/src/app/logic/chatEntityTargets.test.ts` covers contact, company, and project/task-with-coaching-context builders (3 `describe` blocks, all currently green per the file's assertions — not re-run in this Phase 0 pass, per the checklist's "don't close from source inspection alone" rule; this is source-and-test-shape proof only).

Gap vs. target: `ChatEntityTargets`'s local `EntityLabel`/`toEntityRef()` shape is structurally close to the *already-drafted* `ShellEntityRef` (§ Executive summary) — `{ id, type, label, subtitle }` vs. `{ appId, entityType, entityId, display }` — but nothing here imports or is imported by the shell contract. Checklist item 5's "migrate `buildChatTargetRequestForEntity()` to consume the shared entity reference without losing `ChatCrmLinks`" is unstarted; the two shapes would need an explicit adapter, not a rename.

## 3. Backend allowlist — how Chat tool routes are gated today

Two independent allowlist layers exist, neither of which is a shared shell registry:

**Layer A — frontend proxy regex allowlist.** `apps/chat-app/src/app/api/backend/route-policy.ts:CHAT_BACKEND_ROUTE_RULES` is a flat array of `{ methods, pattern: RegExp, label }` rules (~50+ entries covering all of Chat's backend surface, not just tools). The four tool-relevant rules:
```
{ methods: ["GET"],  pattern: /^\/backend\/chat\/tools\/status$/ }
{ methods: ["POST"], pattern: /^\/backend\/chat\/tools\/llm\/ask$/ }
{ methods: ["POST"], pattern: /^\/backend\/chat\/tools\/communication-matrix\/analyze$/ }
{ methods: ["POST"], pattern: /^\/backend\/chat\/tools\/external-integrations\/(?:plan|create|test|manage|improve|catalog)$/ }
```
This is enforced in `apps/chat-app/src/app/api/backend/proxy.ts` before forwarding to `INTERNAL_API_BASE_URL`.

**Layer B — backend capability + operation allowlist.** `services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunController.kt` (`@Controller("/backend/chat/tools")`) exposes exactly four endpoints — `GET /status`, `POST /llm/ask`, `POST /communication-matrix/analyze`, `POST /external-integrations/{operation}` — each gated by `requireChatCapability(session, ChatCapability.READ|SEND|MANAGE_INTEGRATIONS)`, a **small fixed enum**, not a per-command or per-app permission model. For the external-integrations route, `ChatToolRunService.kt:runExternalIntegration()` further gates the path-variable `operation` against a hardcoded `EXTERNAL_COMMANDS` map keyed off `EXTERNAL_OPERATIONS: Set<String> = setOf("plan", "create", "test", "manage", "improve", "catalog")` (`ChatToolRunService.kt:485`), rejecting anything else with `ApiBadRequestException`. Each allowed operation maps 1:1 to a `ServicePackageCommand` that shells out to `services/chat/external-mcp-handler/src/index.js` (Node script runner) via `ChatToolPackageRunner`.

Gap vs. target: this is a real, working allowlist — but it is Chat-specific, hand-maintained in two places (route-policy regex + Kotlin enum/map) that must be kept in sync by hand, and has no relationship to `ShellCommandDefinition`, `requiredPermissions`, or any cross-app command catalog. It is the "existing `/backend/chat/tools/*` operations" the checklist's item 8 wants classified (Chat-owned model/message tools: `llm/ask`; shared/cross-app-shaped: `communication-matrix/analyze`, `external-integrations/*` — these are prime candidates for "shared platform" reclassification since they don't touch Chat's own message/conversation data model).

## 4. Shell command contract — `ShellCommandDefinition` shape today

**`apps/app-shell-app/platform/app-shell/src/commands/shellCommandContract.ts`** defines the current, live contract:
```ts
interface ShellCommandDefinition {
  id: string; label: string;
  kind: "route" | "action" | "search" | "external";
  scope: "global" | "workspace" | "route";
  source: "shell" | "app" | "integration" | "plugin";
  group: string; appId?: string; routePattern?: string; href?: string;
  description?: string; keywords?: string[]; shortcut?: string[]; priority?: number;
  permission?: string; mutates?: boolean; dangerous?: boolean; disabledReason?: string;
}
```
Plus pure ranking/matching helpers: `matchShellCommand()`, `rankShellCommands()`, `resolveShellCommandAvailability()` (single-string `permission`, `readOnly`/`mutates`/`dangerous` gating), `groupShellCommands()`. `apps/app-shell-app/platform/app-shell/src/integrations/shellIntegrationContract.ts:createIntegrationCommandDefinitions()` shows the one place `ShellCommandDefinition`s are synthesized today — from integration `actions` (`connect`/`test`/`manage`/`run`/`review`), stamping `mutates` heuristically off the action kind.

Gap vs. target: **no execution-target field exists at all.** `href` is the only dispatch mechanism (a route string); there is no `navigate | backend-command | service-run | workflow` variant (checklist item 1), no input/output schema references, no `requiredPermissions` (plural), confirmation policy, idempotency policy, or timeout class. `permission` is a single optional string, not a list. This file is real, small (164 lines), well-tested (`shellCommandContract.test.ts` exists per the earlier `rg` listing), and is the correct extension point — but today it can only describe "go to this route," not "run this command."

## 5. Shell search providers / federated search

This is more built than the checklist's phrasing implies. **`apps/app-shell-app/platform/app-shell/src/components/shell-search-providers.ts`** implements "search-platform Phase 3" per its own header comment, referencing `.agents/Scrolls/architecture/adrs/adr-2026-06-29-search-platform-federated-providers.md` (confirmed to exist). Concretely:
- `SHELL_SEARCH_PROVIDERS: readonly SearchProvider[]` registers 7 federated providers, one per app, each pointing at a `/backend/<app>/search` endpoint, via `createRemoteSearchProvider()`.
- **Backend existence independently verified per app** (Kotlin `@Controller`/`@Get("/search")`, not just the frontend provider config or its comments): `chat` (`ChatController.kt` per the 2026-06-26 connectivity map trace), `crm` (`services/crm/crm-service/crm/search/CrmSearchController.kt` — `@Controller("/backend/crm")`, explicitly self-documented as "Mirrors chat's `GET /backend/chat/search`... ADR adr-2026-06-29-search-platform-federated-providers"), `projects` (`services/project-management/project-mangement-service/projects/ProjectsSearchController.kt`), `customer-success`/`success` (`.../customer-success-service/.../CustomerSuccessSearchController.kt`), `product` (`.../product-service/.../ProductSearchController.kt`), `legal` (`.../legal-service/.../LegalSearchController.kt`). That is **6 of 7 confirmed real**, each with its own `*SearchModels.kt`/`*SearchRepository.kt`/`*SearchService.kt`.
- **`finance` is the one provider without a found backend implementation.** `services/finance/finance-service/` has no Kotlin controllers of any kind (it is Node/TS: `bill-boy`, `front-man`, `spreadsheet_2_Logic`, `token-manager` — a different runtime shape entirely) and no file matching `*Search*` was found anywhere under `services/finance/`. The shell still registers a `/backend/finance/search` provider (`shell-search-providers.ts:242-246`) that, on current evidence, has nothing to call — consistent with the 2026-06-29 search-platform-strategy doc's framing of finance/product/legal/customer-success as "Phase 4" (product/legal/customer-success turned out to already be delivered; finance has not).
- Results conform to the shared `@wa-aas/search-contract` package (`libraries/search-contract/package.json` — confirmed a pure `libraries/**` package, not app-rooted), consumed by `use-search-providers.ts:useSearchProviders()` and rendered by `global-search-palette.tsx`.
- Chat is the one non-conformant backend (`chatHitToSearchResult()` adapts its `{chat, matchedMessage}` shape), and the file's own comment documents *why* the shell can't import chat's own adapter directly (`apps/chat-app/.../chatSearchProvider.ts` — app→app import is banned by `launch/boundaries.yml`), so the mapping is duplicated by hand in the shell.
- `SEARCH_ENABLED_APP_IDS` (a hardcoded 7-entry constant, `shell-search-providers.ts:39`) is explicitly called out in its own comment as **not** sourced from `apps.yml` because "the app-registry has no `search` capability field yet" — this is itself evidence for checklist item 2 (registry overlap/drift): the app registry is not the source of truth even for a feature the registry conceptually owns.

Gap vs. target: search discovery (parallel fan-out, ranked, grouped by app) is real and working end-to-end for 6 of 7 registered providers (the 7th, finance, is a registered-but-unimplemented stub on current evidence). It answers "what/who matches this query" but not "what command should run" — there is no bridge from a `SearchResult` to a `ShellCommandDefinition`/`ShellIntent` execution. This is the closest existing piece to the checklist's "fan out discovery to registered search/capability providers in parallel" (item 3) — the resolver work is substantially building on top of this, not starting from zero.

## 6. App registries — inventory and overlaps

Confirmed **five independent, non-identical sources of app identity/inventory** (three registries proper, plus two ad hoc inventories that duplicate registry-owned information), exactly as checklist item 2 anticipates:

| Registry | Path | Shape | App count / notable IDs |
|---|---|---|---|
| Shell frontend manifest | `apps/app-shell-app/platform/app-shell/src/manifest/subapps.json` | `id, platformAppId, packageName, basePath, port, frontendRuntime, authPolicy, offlinePolicy, backendCapabilities, maturity` | 12: `front-end, chat, crm, projects, success, finance, creative, product, legal, sandbox, tech, game` (no `admin`) |
| Backend platform registry | `services/App-Shell/platform/app-registry/apps.yml` | `id, name, path (/workspace/*), category, requiredPermissions, launchHref, featureFlag` | 12: `admin, chat, crm, success, finance, projects, creative, product, legal, tech, sandbox, game` (no `front-end`) |
| Backend domain catalog | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/appdomains/AppDomainApiService.kt` behind `AppDomainCatalogController.kt` (`@Controller("/backend/app-domains")`, session-authenticated `GET`) | `appId, appName, backendMount, frontendBasePath, status, dataMode, capabilities, workflows, implementedRoutes` | seen: `chat, crm, customer-success, …` (full enumeration not re-read line-by-line here; distinct field shape confirmed) |
| Shell-owned tools inventory | `apps/app-shell-app/src/app/components/ToolsPage.tsx` (596 lines) | hand-written `ToolCategory[]` of `{ path?, href?, icon, label }` literals, one array per category (icons imported individually from `@/lib/lucide-react`) | not registry-backed at all — pure JSX data |
| Search-enabled app allowlist | `shell-search-providers.ts:SEARCH_ENABLED_APP_IDS` | flat `readonly string[]` | 7, self-admittedly out of sync with `apps.yml` (see §5) |

Concrete, citable overlap: `subapps.json` has `front-end` (public, unauthenticated) with no counterpart in `apps.yml`; `apps.yml` has `admin` with no counterpart in `subapps.json`. Both claim to be authoritative for the same 11 shared apps (`chat, crm, success/customer-success, finance, projects, creative, product, legal, tech, sandbox, game`) using **different key vocabularies** (`path: /workspace/chat` vs. `basePath: /chat`; `requiredPermissions` vs. `authPolicy`). `ToolsPage.tsx` is not derived from either — it is the exact "hard-coded Tools page inventory" checklist item 2 names for retirement.

Gap vs. target: no single canonical registry; four systems must currently be updated by hand in lockstep whenever an app's identity, route, or permission changes, with no diff/drift check between them (confirmed no such check exists — none of these files reference or validate against each other in code).

## 7. Service-run APIs

**`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunsController.kt`** (`@Controller("/backend/service-runs")`) is the platform-admin service-run surface: `GET /status`, `GET /recent`, and more — every read endpoint calls `operatorAccessService.requireReadAccess(session)` **and** `requirePlatformAdminMfa(session)` (MFA-enrollment-gated, via `MfaEnrollmentLookup`). This is a distinct, already-separate surface from Chat's user-scoped `/backend/chat/tools/*` (§3) — confirming checklist item 4's "keep platform-admin service-run controls separate from user-scoped command execution" is **already true today by construction**, not something that needs to be newly built; the risk is a future dispatcher accidentally routing user commands through this admin-scoped controller instead of building a parallel user-scoped run surface.

The Chat tool-run path (`ChatToolRunService` → `ChatToolPackageRunner` → `services/chat/external-mcp-handler/src/index.js`) is a **separate, synchronous** "service-run-shaped" mechanism scoped to Chat's own `ChatCapability` checks, not the admin `ServiceRunsController`. The prior omni-orchestration strategy doc (`CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md`) already names both paths as "sync tool-run plumbing" (Chat's) vs. "async tool-run plumbing" (`ServiceRunWorker`/`ServiceRunHandlers.kt`, not independently re-verified in this pass) and treats them as two dispatch lanes the future orchestrator would need to choose between per command — directly relevant to checklist item 4's `navigate | backend-command | service-run | workflow` execution-target variants.

## 8. Chat tool endpoints

Enumerated in full in §3 (Layer B): **exactly four** endpoints under `/backend/chat/tools`, all in `ChatToolRunController.kt` — `status`, `llm/ask`, `communication-matrix/analyze`, `external-integrations/{operation}` (6 sub-operations: plan/create/test/manage/improve/catalog). Every response is wrapped in `ChatToolRunEnvelope` (`ChatToolModels.kt:6` — `runId, status, mode, result, artifactRefs, warnings, auditEventId`), which already carries an audit-event reference and artifact references — i.e. the envelope shape the checklist's item 8 ("reuse durable service artifacts," "add result references … add workflow progress events with correlation IDs") is asking for already exists structurally for Chat's own tools; it is not yet shared with or reused by any cross-app dispatcher because no cross-app dispatcher exists.

Frontend consumer: `apps/chat-app/src/features/assistant/llm-plugin.ts:assistantToolEndpoint` (`${CHAT_BASE_PATH}/api/backend/chat/tools/llm/ask`), which unwraps `ChatToolRunEnvelope` via `isAssistantToolGatewayEnvelope()`/`readAssistantToolResponse()` — confirming the envelope is a real, load-bearing contract on the frontend side too, imported as `ChatToolRunEnvelope` from `@wa-aas/chat-contracts` (`apps/app-shell-app/contracts/chat/src/tool-runs.ts`).

---

## Cross-cutting confirmations (explicit checklist asks)

- **No `ShellIntent` contract previously existed as committed/reviewed code** — one exists now, uncommitted, unreviewed, unwired (see Executive summary). Treat as a draft to adjudicate, not a baseline.
- **No `/backend/shell/intents/resolve` endpoint exists.** Verified at the Micronaut annotation-fragment level, not just as a contiguous path string (a real controller would split the mount across `@Controller("/backend/shell")` + `@Post("/intents/resolve")`): `rg '@Controller\("/backend/shell'` and `rg '"/intents/resolve"'` across all of `services/**` (`*.kt`, excluding `build/`) both return zero matches — no `/backend/shell`-mounted controller of any kind exists yet.
- **No `/backend/shell/commands/execute` endpoint exists.** Same verification; `rg '"/commands/execute"'` across `services/**` also returns zero matches.
- **No `CapabilityRegistry` implementation exists.** The term appears only in three *proposed, unchecked* checklist items under `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/` (`CHAT_OMNI_ORCHESTRATION_CHECKLIST.md`, `CHAT_EXPERIENCE_IMPROVEMENT_CHECKLIST.md`, `CHAT.final.md`) — all aspirational language from the 2026-06-26/06-29 strategy work, not code.
- **Federated search discovery (§5) already does real parallel fan-out** across 7 apps with a shared contract package (`libraries/search-contract`) — this is materially further along than "no discovery layer exists."
- **Platform-admin vs. user-scoped separation (§7) already holds** for the two service-run-shaped paths that exist today, by virtue of being built independently rather than by a shared policy.

## Drift and follow-ups not fixed in this pass

- The untracked `shell-intent.ts`/`shell-intent.test.ts`/`index.ts` diff is **left in the working tree as-is** — this report does not commit, delete, or move it; that decision belongs to the ADR item in Phase 0 and to whoever owns Phase 1. Flagging here so it isn't silently lost or silently adopted.
- `AppDomainApiService.kt`'s full domain list was not re-enumerated line-by-line beyond the `chat`/`crm`/`customer-success` entries read; a complete cross-reference against `apps.yml`/`subapps.json` for all 12 apps is Phase 0/2 follow-up work, not done here (time-boxed inspection).
- `ServiceRunWorker`/`ServiceRunHandlers.kt` (the "async tool-run plumbing" named by the prior strategy doc) was not independently re-read in this pass; cited only via the prior report's claim. Re-verify before relying on it in the implementation strategy.

## Verify next

- `bun run lint` / `check-types` scoped to `apps/app-shell-app/contracts/platform` and `apps/chat-app` if the uncommitted `shell-intent.ts` is kept.
- `rg -n "ShellIntent|CapabilityRegistry|/backend/shell/intents|/backend/shell/commands" --hidden -g '!node_modules' -g '!.git' -g '!*/build/*'` before Phase 1 starts, to re-confirm nothing landed between this report and implementation.
- Re-run this report's `rg` scans if `git status` shows the untracked contract files were removed or committed elsewhere before Phase 1 begins.
