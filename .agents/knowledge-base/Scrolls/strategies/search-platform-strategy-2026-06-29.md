# Search Platform Strategy

Last updated: 2026-07-16
Status: active remediation strategy (foundation landed; cross-app adoption and runtime proof incomplete)
Owner lane: app-shell platform + per-app frontend teams
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/search-platform-rollout-checklist-2026-06-29.md`
Companion audit: `.agents/reports/frontend-and-design/APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md`

## Goal

Turn search from a fragmented, mostly-client-side feature into a **unified search platform**: one shared command palette across every app surface, one backend search contract that any app can implement, and a shell-level global search that can query every app's data and route the user to it. End-state-led: this doc defines the target architecture first, then sequences the work back from it.

## Audit reset — current state (2026-07-16)

The original Phases 0–4 delivered a substantial foundation: a pure search contract, async shared palette support, seven federated backend domains, Postgres FTS for six of them, shell fan-out, recents, analytics scaffolding, and a palette guard. The implementation audit shows that this is not yet a search platform available throughout all apps.

Current truth:

- The shell federator is mounted only in the App Shell Next.js root. Proxied subapps return their own HTML and do not inherit it.
- CRM is the only subapp currently mounting its shared backend provider. Chat has a mature but separate hybrid search path. Finance, Product, Legal, Customer Success, and Projects have provider adapters that their owning UIs do not use.
- Projects' app-owned adapter constructs `/undefined?query=...` because `PROJECTS_API_ENDPOINTS.search` is missing from both route-contract copies.
- Browser recents are not namespaced by user or workspace and retain result titles/subtitles without expiry or logout cleanup.
- Provider rejection is silently treated as no results; the fan-out has no timeout or cancellation and cannot show partial failure.
- Sandbox has a second mock search dialog with a raw `mod+k` listener, so two search surfaces can compete on the same in-process route.
- Chat shell results navigate to a query parameter the Chat app does not consume to open the matched conversation.
- Shared local filtering has only three production adopters; most list searches remain hand-written and semantically inconsistent.
- Runtime/browser, live migration, index-use, tenancy, deep-link, and session-switch proof remain open.

The durable evidence and full per-app matrix are in the companion audit. The companion checklist is the execution record; this strategy defines order and exit gates.

## Why now — original baseline (survey 2026-06-29)

Search today is a partial shared core surrounded by per-app re-rolls. Verified facts:

- **Shared client palette exists but is under-adopted.** `WorkspaceCommandPalette` lives at `apps/app-shell-app/platform/app-shell/src/components/workspace-command-palette.tsx`, wrapping the `cmdk` primitives in `apps/app-shell-app/platform/ui/src/command.tsx` (exported via `@wa-aas/ui-kit`). Filtering is a pure client-side substring match (`itemSearchText(item).includes(normalizedQuery)`).
  - **Adopters (3):** CRM (`apps/crm-app/crm_components/CommandPalette.tsx`), finance (`apps/finance-app/src/app/finance_components/command-palette.tsx`), project-management (`apps/project-management-app/src/app/project_mangement_components/project-command-palette.tsx`).
- **Two apps re-roll their own palette:**
  - creative — `apps/creative-app/creative_components/CreativeCommandPalette.tsx` (uses `cmdk` primitives directly + `@tanstack/react-query`, does not use the shared wrapper). A second builder palette: `apps/creative-app/src/app/features/landing-page-builder/components/builder/CommandPalette.tsx`.
  - tech — `apps/tech-app/tech_components/GlobalSearch.tsx` (bespoke Cmd/Ctrl+K dialog, `useDebounce` 300ms, filtering a **hardcoded mock `allItems` array** — not data-driven).
- **Only one app has real server-side full-text search:** chat. Client logic `apps/chat-app/src/app/logic/chatSearch.ts` → `/backend/chat/search` (allow-listed in `apps/chat-app/src/app/api/backend/route-policy.ts`) → `services/chat/chat-gateway/.../ChatController.kt` `@Get("/search")` → `ChatService.searchChats` → `ChatRepository.searchChatsForUser` (SQL `ILIKE` across message content, sender, chat name/description, participant email). RLS/visibility-scoped.
- **app-shell** has an operator-catalog search API: `apps/app-shell-app/src/app/api/admin/search_route.ts` → `apps/app-shell-app/platform/control-plane-services/src/search.ts` (`searchOperatorCatalog`, in-process substring filter — not a standalone service).
- **Ad-hoc per-page filters, no shared hook:** product (~26 files), customer-success (~7), legal (~5), and the heavy adopters still roll their own list filters too (CRM ~55, creative ~51, app-shell ~42, project-management ~32, tech ~25, finance ~9). Each page hand-writes `searchQuery`/`.includes()`.
- **No fuzzy-search library anywhere** in production code (no Fuse.js / fuzzysort / match-sorter). Only `cmdk`'s built-in scorer.
- **No search at all:** game-app (`apps/game-app`), front-end (`apps/front-end`).
- **DB-level FTS exists but is not user-facing search:** project-management uses `to_tsvector`/`ILIKE` in `apps/project-management-app/db/postgres-schema/*collaboration_foundation.sql` and `*scrolls_markdown_documents.sql` for scrolls/doc ingestion.

Net: **fragmented, with a partial shared core.** Inconsistent UX (different shortcuts, different result shapes), duplicated palette code, one app searching mock data, and no path to cross-app search.

## End-state architecture (the target)

Four layers. Apps only depend on the contract + the shared UI; nothing app-specific leaks into the platform.

### Layer 1 — Shared search contract (`libraries/`)

A single TypeScript contract package (e.g. `@wa-aas/search-contract`) defining the result shape every provider returns and every UI consumes:

```ts
SearchResult {
  id, type,            // 'conversation' | 'contact' | 'deck' | 'invoice' | 'project' | 'nav' | 'action' | ...
  title, subtitle?,
  appId,               // owning app surface
  href?, action?,      // navigate or run
  score?, icon?, keywords?, group?
}
SearchQuery { q, scope?, appId?, limit?, cursor? }
SearchProvider { id, label, search(query): Promise<SearchResult[]> }  // client OR server-backed
```

This is the contract chat's hybrid search and the palette's static items both collapse into. Lives in `libraries/` (pure — no app/service imports, per `launch/boundaries.yml`).

### Layer 2 — Shared UI (extend `@wa-aas/ui-kit` + app-shell)

- Promote `WorkspaceCommandPalette` into the **single** palette every app uses. Extend it to accept **async `SearchProvider[]`** in addition to the existing static `items[]`, with built-in debounce, loading/empty/error states, keyboard nav, and grouped results.
- Add a shared **`useSearchProvider` / `useEntitySearch` hook** in `@wa-aas/ui-kit` (or a `@wa-aas/search-react` package) so the ~200 ad-hoc per-page list filters collapse onto one debounced, accessible primitive returning the contract shape.
- Standardize the shortcut (Cmd/Ctrl+K) and result rendering everywhere.

### Layer 3 — Backend search providers (`services/`)

Generalize chat's pattern into a reusable per-app server search:

- Each app that owns queryable data exposes a `/search` endpoint returning the contract shape, RLS/visibility-scoped, allow-listed in that app's backend route-policy (mirror `apps/chat-app/src/app/api/backend/route-policy.ts`).
- Back it with Postgres FTS (`to_tsvector` + GIN index) rather than raw `ILIKE` where volume justifies it — project-management already has `to_tsvector` infrastructure to model from. `ILIKE` is fine for low-cardinality catalogs.
- Decision point (ADR): **per-app `/search` endpoints** (federated) vs **one standalone search-service** that indexes across apps. Recommended start: **federated per-app endpoints behind the shared contract** (respects `apps/** must not import services/**` and RLS ownership), with a shell-side **aggregator** for global search rather than a monolith index. Revisit a dedicated search-service only if cross-app ranking/latency demands it.

### Layer 4 — Shell-level global search (the platform payoff)

A shell-owned global palette that fans out a `SearchQuery` to every registered app provider (client static items + server `/search` endpoints) in parallel, merges + ranks results, groups by app, and routes the user across app boundaries. Built on the app-registry the shell already maintains. Adds recents, ranking, and (later) search analytics.

## Sequencing (back from the end-state)

Phased so each phase ships value and de-risks the next. End-state-led, not quick-win-led — but early phases are deliberately cheap.

- **Phase 0 — Contract + UI foundation.** Define `@wa-aas/search-contract`; extend `WorkspaceCommandPalette` to accept async providers; add the shared search hook. No app behavior changes yet. *(Unblocks everything; low risk.)*
- **Phase 1 — Consolidate the palette.** Migrate creative and tech onto the shared palette; **delete tech's mock `allItems`** and wire it to real data. Convert the worst ad-hoc page filters to the shared hook. *(Kills fragmentation + the mock-data embarrassment.)*
- **Phase 2 — Backend providers.** Refactor chat's search to emit the contract shape (reference implementation). Add `/search` endpoints for the next 2 high-value data apps (CRM, project-management) with Postgres FTS + GIN indexes, RLS-scoped, route-policy allow-listed. *(ADR for federated-vs-service decided here.)*
- **Phase 3 — Shell global search.** Build the shell aggregator palette over the app-registry; fan-out to all providers, merge/rank/group, cross-app routing. Add recents.
- **Phase 4 — Coverage + intelligence.** Remaining apps (finance, product, customer-success, legal) adopt providers; backfill game-app/front-end if/when they gain searchable data; add ranking signals and search analytics (PostHog).

## Remediation sequence (audit-driven, 2026-07-16)

The original phase labels remain useful history. Finish the platform through these dependency-ordered remediation lanes:

1. **Safety and canonical contracts.** Namespace/minimize/expire recents and clear them on identity or workspace transitions. Add Projects search to the owned route contract and make shell/app providers derive endpoints from one canonical capability source. These are release blockers because they address data retention and a confirmed broken adapter.
2. **Placement and shortcut ownership.** Decide one cross-app placement model for proxied runtimes, provide a visible trigger, define whether app-local and all-app search share a control or separate shortcuts, and remove the Sandbox mock/raw-listener fork. Do not call search global until every in-scope owning frame can render it.
3. **Owning-app adoption and deep links.** Use CRM as the reference to mount provider-backed search in Projects and Finance, then Product, Legal, and Customer Success. Reconcile Chat with the shared result contract and make every result href open the intended record.
4. **Resilience and observability.** Return per-provider outcome metadata, bound each request with timeout/cancellation, render partial-failure affordances, and emit privacy-safe performed/latency/zero-result/outcome telemetry.
5. **Local-filter convergence.** Inventory high-value filters, migrate by user volume to the shared primitive, preserve URL state where views are shareable, and explicitly document where local filtering should differ from remote retrieval.
6. **Runtime and data proof.** Exercise authenticated searches in every owning app, cross-app fan-out, permissions/tenancy, partial outage, recents isolation, deep links, and empty states. Apply migrations in disposable Postgres and use `EXPLAIN` to confirm intended GIN index use.

Each lane closes only with source, test, runtime/browser, and—where applicable—database proof recorded in the checklist. A source mount assertion or passing string-based test is not runtime proof.

## Architecture guardrails (do not cross)

- Contract package stays pure — `libraries/`/`domains/` must not import `apps`/`services` (`launch/boundaries.yml`).
- Apps call their own backend via the route-policy allow-list pattern; **`apps/** must not import `services/**`** directly.
- Every server provider is RLS/visibility-scoped — search must never widen data access. Mirror chat's `searchChatsForUser` scoping.
- One shared component, not per-app forks — new palettes are a regression. Add a guardrail flag (`.agents/knowledge-base/guardrails/`) once enforced.

## Decisions and owner gates

Already decided:

- Federated per-app endpoints with a shell aggregator, not a standalone index service.
- Shared React behavior lives with the App Shell component layer for now.
- Server ranking uses Postgres `ts_rank`; do not add a client fuzzy library without measured need.
- Game and marketing frontends remain out of scope until they own meaningful searchable data.

Still requiring owner sign-off:

1. **Cross-app placement:** a shared search surface mounted by every subapp frame versus an SDK/control each owning app composes locally. Recommended: shared package/SDK with app-owned mounting so proxied runtimes remain isolated but behavior stays consistent.
2. **Shortcut model:** one control with app/all-app scopes versus separate shortcuts. Recommended: one visible control, defaulting to the current app with an explicit all-app scope; reserve `mod+k` through the hotkey registry only.
3. **Recent-result retention:** locator-only storage duration and whether recents may persist across browser restarts. Recommended: user+workspace namespace, minimum locator fields, short TTL, transition cleanup, and access revalidation.
4. **Legal sensitivity:** whether org/workspace scope alone is sufficient or confidential/privileged records need an additional record-level predicate before wider search rollout.

## Success criteria

- One governed search component/SDK and hotkey path; no competing top-level mock or raw-listener search dialogs.
- Every in-scope proxied app exposes a visible search entry and can invoke its own provider; the all-app scope is available from every intended authenticated app frame.
- All provider routes come from canonical contracts/capabilities; no duplicated literal registry can drift into `/undefined` or a stale endpoint.
- Recents are identity/workspace-isolated, minimized, expiring, cleared on transitions, and access-revalidated.
- Partial provider failure, timeout, cancellation, retry, and privacy-safe operational telemetry are observable.
- Every result type has route-level and browser proof that it opens the intended record.
- High-value local filters converge on the shared primitive with documented query semantics and URL-state rules.
- All seven backend providers have executed authorization/tenancy tests; migrations apply cleanly and intended GIN index use is demonstrated.
- Focused search tests, `check:palettes`, `check:hotkeys`, contract checks, and relevant shell/app guards are green without search-related exceptions.
