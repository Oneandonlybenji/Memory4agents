# App Search Implementation Audit — 2026-07-16

**Checkout:** `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f52571e0ca12f5866d0780d5b42223489121b1eee40ca363999d3ccd09ad495e`  
**Status:** Source audit complete; focused TypeScript proof is partial; browser, live backend, and Postgres execution are not proven in this report.  
**Companion strategy:** [Search Platform Strategy](../../knowledge-base/Scrolls/strategies/search-platform-strategy-2026-06-29.md)  
**Live checklist:** [Search Platform Rollout Checklist](../../knowledge-base/Scrolls/checklists/search-platform-rollout-checklist-2026-06-29.md)

## Executive summary

WA-AAS now has a credible search backend foundation, but it does **not yet have one search experience throughout all apps**.

- A framework-free `@wa-aas/search-contract`, shared provider hook, shared command palette, and shell federator exist.
- Seven backend domains are registered in the shell federator: Chat, CRM, Projects, Finance, Product, Legal, and Customer Success.
- Six of those domains use Postgres full-text search with `websearch_to_tsquery`, `ts_rank`, and GIN expression indexes. Chat remains a visibility-scoped `ILIKE` search.
- The shell federator is now mounted once in App Shell's root layout in the current working tree. That is newer than the 2026-07-05 rollout note which called it unmounted.
- The mount is **shell-route global, not app global**. `/chat`, `/crm`, `/creative`, `/finance`, `/projects`, and the other subapps are independently rendered proxy/rewrite targets; App Shell's root layout does not wrap their HTML.
- CRM is the only subapp that currently mounts its server provider in its own command palette. Chat uses its own hybrid UI path. The other server-backed providers are available from shell-owned pages through the federator, but are not mounted in their owning app UI.
- Search behavior is still fragmented between server retrieval, static/dynamic command menus, local substring filters, mock search, and a separate Desktop SQLite implementation.

The highest-risk gaps are:

1. The user cannot invoke the shell federator from most subapp routes because the shell root does not wrap proxied apps and the federator has no visible trigger.
2. Search recents persist result titles and subtitles in an unscoped, no-expiry `localStorage` key and are never cleared on logout or workspace/user change.
3. The Projects app-owned provider currently calls `/undefined?query=...`; its route contract is missing `PROJECTS_API_ENDPOINTS.search`.
4. Normal remote provider failures are silently dropped by `Promise.allSettled`, so the palette's error state does not tell users which app failed.
5. Sandbox still mounts a second, hardcoded mock `GlobalSearch` with a raw `mod+k` listener underneath the new shell-root palette.

## Scope and definitions

This audit reviewed all 15 unique `type: app` roots in `module-catalog.yml` (the two CRM catalog ids share one root), plus the merged Sandbox surface because it owns a live search UI:

- App Shell, Front End, Front End Astro, App Shell Mobile, Desktop Media Organizer
- Chat, Creative, CRM, Customer Success, Finance, Legal, Product, Projects, Tech, Game
- merged App Shell Sandbox surface

The audit also traced search-owned services, contracts, migrations, app-registry/proxy ownership, analytics, hotkey arbitration, and guardrails. Other standalone `sites/**` trees and starter templates are excluded unless they are the cataloged `front-end-astro` app root.

Terms in this report:

- **Federated search:** a query fans out to multiple app-owned backend providers and merges results.
- **App entity search:** server-backed retrieval of records owned by one app.
- **Command palette:** searchable navigation/actions; it may or may not retrieve backend records.
- **Local filter:** client-side substring filtering over already-loaded rows.
- **Operator search:** the separate App Shell admin/control-plane catalog search.

## Architecture as implemented

```mermaid
flowchart LR
    S[Shell-owned Next routes] --> G[GlobalSearchPalette]
    G --> H[useSearchProviders]
    H --> C[@wa-aas/search-contract runProviders]
    C --> CHAT[/backend/chat/search]
    C --> CRM[/backend/crm/search]
    C --> PM[/backend/projects/search]
    C --> FIN[/backend/finance/search]
    C --> PROD[/backend/product/search]
    C --> LEGAL[/backend/legal/search]
    C --> CS[/backend/customer-success/search]

    P[Proxied subapp routes] --> U[Each app's own search/filter UI]
    P -. not wrapped by .-> G

    D[Desktop Electron renderer] --> IPC[asset:list IPC]
    IPC --> SQL[Local SQLite LIKE query]
```

### Shared contract and merge behavior

`libraries/search-contract/src/index.ts` defines `SearchResult`, `SearchQuery`, and `SearchProvider`, plus normalization, substring matching, grouping, fan-out, and rank merging.

Current behavior:

- Remote shell providers start at two normalized characters.
- `useSearchProviders` debounces remote sets by 200 ms and race-guards state commits.
- The shell requests up to eight rows from each of seven providers, so one query can render up to 56 provider results; no global result cap is passed by `GlobalSearchPalette`.
- Providers run concurrently with `Promise.allSettled`.
- Scores are normalized per provider before global sorting. This prevents one provider's numeric scale from dominating, but it does not produce a calibrated cross-app relevance score.
- The shell then forces `group` to the app label, so presentation is grouped by app rather than backend entity group.
- Static palette items use simple lowercase substring matching.

Important reliability gap: rejected provider promises contribute zero results. `runProviders` does not return provider outcome metadata, so the UI cannot distinguish “no matches” from “Finance failed” or “Legal was unauthorized.” The normal remote failure path does not reach the palette's `role="alert"` branch.

The code comments mention cancellation/time-boxing, but the active hook/factory only race-guards late responses. It does not pass an `AbortSignal`, cancel obsolete requests, or enforce a provider timeout.

### Where the shell federator is actually available

The current working tree mounts `<GlobalSearchPalette />` in `apps/app-shell-app/src/app/layout.tsx`. It opens only through a shell-scope `mod+k` hotkey; there is no rendered trigger button.

This mount covers App Shell-owned App Router pages and the in-process `/sandbox` route. It does **not** wrap external subapp HTML. `apps/app-shell-app/src/app/proxy.ts` rewrites or proxies app routes to their owning runtimes, and `apps/app-shell-app/src/app/api/app-route-state/route.ts` returns the upstream response directly.

Consequences:

- Users on shell-owned workspace/control-plane pages can federate across seven apps.
- Users inside proxied subapps only get the search surface that app mounts itself.
- App-scope and surface-scope hotkeys outrank shell scope in `@wa-aas/hotkeys`, but that arbitration matters only where both registrations are actually co-mounted.
- The root palette is also present on shell-owned public/auth pages. It can open there, but backend provider requests will be unauthenticated and silently disappear.

## Per-app implementation matrix

| App / surface | User-facing search entry | Data searched | Execution model | Current assessment |
| --- | --- | --- | --- | --- |
| **App Shell** | Root `mod+k` palette; admin search endpoint; many page-local filters | Seven app providers; operator registry/services/runs/permissions/flags | Federated backend fan-out; separate in-process operator substring filter | Strong platform core, but root palette is shell-route-only and hotkey-only. Operator search is a separate contract. |
| **Sandbox (merged)** | Dashboard `GlobalSearch` button + raw `mod+k`; shell root palette is also mounted | Nine hardcoded page records in the local dialog; seven providers in shell palette | Mock client array plus real shell federator | Two search dialogs coexist on `/sandbox` dashboard. The local copy contradicts the July 5 “mock deleted” claim and fails the hotkey guard. |
| **Chat** | Header conversation search; `mod+k` focuses inbox search or message composer | Chat names/descriptions/addresses/participant email, sender name, message content | 250 ms UI debounce; inbox queries >=2 chars use `/backend/chat/search`; project/inbox fallbacks filter loaded conversations locally | Best complete app-owned search path. Backend uses a visible-chats CTE and `ChatCapability.READ`, but remains `ILIKE` rather than ranked FTS. Shell result deep links do not yet auto-select the conversation. |
| **Creative** | App command palette on `mod+k`; separate landing-builder palette | Navigation/actions plus cached campaigns, creatives, audiences, assets, conversion events, diagnostics; builder commands/elements | Client-side substring matching over loaded React Query data; bespoke builder keyword filter | Useful, data-aware local palette, but no federated backend provider. The builder keeps a separate palette implementation and search semantics. |
| **CRM** | App command palette on `mod+k` | Static routes/actions plus backend contacts, companies, deals, notes | Shared `WorkspaceCommandPalette` with `crmSearchProvider`; Postgres FTS endpoint | Only subapp currently following the desired local-provider pattern. Current wiring is uncommitted working-tree work. Many page filters remain hand-written. |
| **Customer Success** | Per-page filter fields; no app palette | Agent directory/performance/quality/schedules/teams/training rows; backend accounts, stakeholders, escalations, QBRs, feedback are shell-searchable | Mostly client substring filters; several reviewed pages filter lab seed/mock records; backend FTS provider is not mounted in the app | Backend capability exists, but owning-app discovery is weak and local filters do not share the server index. |
| **Finance** | Static app command palette on `mod+k`; page-local filters | Palette routes/highlights; local vendors/accounts/logs/merchants; backend accounts, journal entries, merchants | Static shared palette; hand-written local filters; backend FTS only through shell federator | App provider file exists but is unused. Finance search enforces `finance:view` and separately gates merchants. Registry guard cannot recognize its App-Shell-owned controller. |
| **Legal** | Page-local filters; no app palette | Contracts, matters, requests, litigation, IP assets, clauses through backend; loaded records locally | Hand-written local substring filters; backend FTS through shell federator | Server breadth is good, but the app cannot invoke it directly. Search mirrors org/workspace read scope and has no extra per-record confidential/privileged predicate. |
| **Product** | Many page-local search/filter fields; no app palette | Catalogs, SKUs, seasonal offers, reviews through backend; additional loaded commerce/operations assets locally | URL/state-driven and hand-written client filters; backend FTS through shell federator | Broad local coverage but no consistent shared search entry. Provider file is unused by the app. |
| **Projects** | Rich app command palette on `mod+k`; many page-local filters | In-memory projects/tasks/risks/routes/actions; backend projects, tasks, docs, whiteboards, approval requests | Dynamic client command palette; backend FTS through shell federator | App palette does not mount `projectsSearchProvider`. The provider's endpoint contract is broken (`/undefined`). Shell federator avoids the bug by using a literal route. |
| **Tech** | Per-table/page filters | Already-loaded technical records and tables | Hand-written client substring filters; generic `useDebouncedSearch`/`useFilters` helpers exist but adoption is inconsistent | No app-level palette or backend provider. Because `/tech` is proxied, the shell root palette is not present there. |
| **Game** | None | Gameplay state | Not applicable | No text-searchable app records in the current frontend. Exclusion is reasonable until catalogs/inventory gain meaningful text retrieval needs. |
| **Front End** | None | Public marketing content | None | No application search. Browser/find or site navigation is the practical behavior. |
| **Front End Astro** | None | Public WA-AAS marketing content | None | No application search in the cataloged Astro source. |
| **App Shell Mobile** | None | Launcher/workspace links | None | No in-app search or provider UI. |
| **Desktop Media Organizer** | Persistent top-bar search | Filename, absolute path, brand, campaign, platform, objective, notes | Renderer query state -> `asset:list` IPC -> paginated SQLite `LIKE` query | Real local-database search, separate from the web contract. Placeholder promises tags, but the SQL does not search tags; several rich asset fields are also omitted. No debounce, FTS, escaping, or ranking. |

## Federated backend coverage

| Domain | Endpoint | Indexed entities | Search engine | Access/scope |
| --- | --- | --- | --- | --- |
| Chat | `/backend/chat/search` | Chats and latest matching message | Escaped `%query%` `ILIKE` over chat/message fields | Session + `ChatCapability.READ`; rooms restricted to workspace; directs restricted to creator/participant |
| CRM | `/backend/crm/search` | Contacts, companies, deals, notes | English FTS + `ts_rank`; four GIN indexes in V237 | Session organization; workspace match or org-shared `workspace_id IS NULL` |
| Projects | `/backend/projects/search` | Projects, tasks, docs, whiteboards, approval requests | English FTS + `ts_rank`; V238 plus existing collaboration indexes | Existing `ProjectsScope` variants and archived-row exclusions |
| Finance | `/backend/finance/search` | Chart accounts, journal entries, merchants | English FTS + `ts_rank`; three GIN indexes in V240 | `finance:view`; strict organization/workspace; merchants require merchant-view capability |
| Product | `/backend/product/search` | Catalogs, SKUs, seasonal offers, reviews | English FTS + `ts_rank`; four GIN indexes in V241 | Organization plus active workspace or org-shared rows, mirroring Product reads |
| Customer Success | `/backend/customer-success/search` | Accounts, stakeholders, escalations, QBRs, feedback | English FTS + `ts_rank`; five GIN indexes in V242 | Strict organization/workspace account scope; child records scoped through visible parent accounts |
| Legal | `/backend/legal/search` | Contracts, matters, requests, litigation, IP assets, clause library | English FTS + `ts_rank`; six GIN indexes in V243 | Session organization and owning read-repository workspace rules; no separate record-level privilege predicate |

All services trim blank queries and clamp limits to 1–50. The shell normally asks each provider for eight results after two characters.

## Cross-cutting findings

### P1 — “Global” describes the data fan-out, not placement throughout the apps

The federator searches across apps, but its React mount only lives in App Shell's Next root. Proxied subapps do not inherit it. This is the central mismatch between the architecture's name and the user experience.

There is also no visible shell search trigger. Keyboard-only discovery is weak, and app-local `mod+k` conventions continue to mean different things: Chat focuses search/composer, Creative/CRM/Finance/Projects open local palettes, and shell pages open federation.

### P1 — Recents can cross user/workspace boundaries in the browser

`search-recents.ts` stores `id`, `type`, `title`, `subtitle`, `appId`, and `href` under one `wa-aas.shell.search.recents` key. `clearRecents()` has no call sites. There is no user/workspace namespace, expiry, logout cleanup, or permission revalidation before rendering.

That can retain chat message snippets, legal titles, customer names, or finance labels after logout or account/workspace switching on a shared browser. Analytics metadata is deliberately non-PII, but recents storage is not similarly minimized.

### P1 — Projects app provider is contract-broken

`apps/project-management-app/src/features/search/provider.ts` reads `PROJECTS_API_ENDPOINTS.search`, but both checked-in Projects `api-contract.ts` copies omit that key. The focused test received `/undefined?query=launch&limit=10`.

The shell path still uses a literal `/backend/projects/search`, so this bug is isolated to the app-owned adapter today. It will become user-facing as soon as Projects mounts that provider.

### P1 — Partial provider failure is indistinguishable from no results

`runProviders` intentionally drops rejected outcomes. The palette cannot identify which provider failed, retry one app, or distinguish authorization failure from outage. The shared `status: "error"` branch therefore overstates current failure visibility.

There is no request timeout or abort signal, so a slow provider can keep the palette loading while an obsolete request remains in flight.

### P1 — Sandbox has two competing global-search implementations

The in-process Sandbox dashboard renders `apps/app-shell-app/src/sandbox/sandbox_components/GlobalSearch.tsx`, while the root layout now also renders `GlobalSearchPalette`. The Sandbox copy still:

- owns a raw window `mod+k` listener,
- searches nine hardcoded mock rows,
- duplicates keyboard navigation,
- is reported by `check:hotkeys`.

Because the raw listener is outside the registry, scope arbitration cannot prevent both dialogs from opening.

### P1 — Chat search result navigation is incomplete

The shell adapter sends users to `/chat?conversationId=<chat.id>`. Both the shell adapter and Chat provider comments say the Chat SPA does not consume that parameter to select a conversation. A result can therefore navigate to Chat without opening the matched record/message.

The shell also duplicates Chat result mapping because app-to-app imports are forbidden. That duplicate uses `chat.id`, while the Chat app adapter has richer `getConversationIdForChat` logic.

### P2 — App-owned provider adapters are mostly dead code

CRM consumes its adapter. Chat's adapter is tested but its UI uses a separate React Query path. Finance, Product, Legal, Customer Success, and Projects export app providers that their UIs do not import.

Meanwhile, the shell defines a second generic provider registry with literal endpoint strings and a second Chat mapper. This creates three drift seams: app route contracts, app provider adapters, and shell literals.

### P2 — Shared local filtering has only three adopters

`useEntityFilter` is used in exactly three production locations:

- CRM `TagsPage`
- Creative `TeamManagement`
- Sandbox `WorkloadTeamPage`

The rest of the apps still contain many page-specific `useState + .filter + .includes` implementations with inconsistent fields, normalization, debounce, URL persistence, and empty states.

### P2 — Search semantics vary by surface

- Chat: case-insensitive substring search with SQL wildcard escaping.
- Six federated providers: English stemming and web-search syntax.
- Command palettes/local filters: lowercase substring matching.
- Creative builder: keyword-only substring matching.
- Desktop: SQLite `LIKE` over seven columns.

Users therefore get different results for the same term depending on where they search. There is no typo tolerance, result highlighting, query-syntax help, language selection, or shared relevance policy.

### P2 — Analytics only covers selection

`GlobalSearchPalette` emits `shell.search.result_selected` with privacy-safe `{appId, type}` metadata. `shell.search.performed` exists in the event catalog but is not emitted. There is no result count, latency, zero-result, provider-outage, or abandonment telemetry.

### P2 — Registry and ownership do not fully describe search

The app registry has no first-class `search` capability. `SEARCH_ENABLED_APP_IDS` and endpoint configuration are hand-maintained in the shell.

The shell registry guard passes, but carries a Finance search exception because its lookup expects a controller under the Finance service while the active controller is owned by the App-Shell Kotlin module. That is a guard/ownership blind spot, not proof that the endpoint is absent.

## Verification performed

| Check | Result | What it proves |
| --- | --- | --- |
| Focused Bun tests: contract, shell providers, palette grouping, recents, analytics, shell mount, Chat adapter, CRM adapter/integration, Projects adapter | **49 passed, 1 failed** | Pure merge/mapping behavior and source wiring; Projects endpoint test failed on `/undefined` |
| `bun run check:palettes` | **Pass** | No new non-allowlisted top-level bespoke palette according to the current ratchet |
| `bun run check:hotkeys` | **Fail** | Five files reported; search-relevant real violation is Sandbox `GlobalSearch`; CRM integration test is a scanner false-positive caused by asserting the listener string; three other files are outside this audit's search scope |
| `bun run --cwd libraries/search-contract check-types` | **Pass** | Shared framework-free contract type-checks |
| Projects app `check-types` | **Fail before search validation** | Existing mismatched JSX tags in `ProjectsDataPage.tsx` stop the run; does not clear the provider defect |
| App Shell package `check-types` | **Fail** | Broad pre-existing contract/dependency/Sandbox errors; not a clean search proof lane |
| `bun run quality:shell` | **Pass with documented baselines/exceptions** | Shell boundaries, cross-app dependencies, manifests, CSS, routes, command registry, and registry drift checks completed |

No browser interaction, authenticated provider fan-out, live Postgres migration application, `EXPLAIN`, result deep-link navigation, logout/session-switch recents behavior, or partial-backend outage was executed. Source tests that read files and assert strings prove wiring text, not that the UI renders or routes successfully.

## Recommended execution order

1. **Choose and implement a real cross-app placement model.** Mount a shared search trigger/palette in every owning subapp frame or expose it through a shell SDK each app renders. Do not assume the App Shell root can wrap proxied HTML. Decide whether app search stays `mod+k` and federation gets a second shortcut, or whether one visible control offers both app and all-app scopes.
2. **Harden recents before broader rollout.** Namespace by user and workspace, store the minimum non-sensitive locator, add TTL, clear on logout/workspace change, and revalidate access before rendering a recent result.
3. **Make routes canonical.** Add Projects search to the generated/owned route contract and its tests. Derive shell provider endpoints and enabled capabilities from one registry/contract instead of duplicating literal strings.
4. **Return provider outcomes.** Change fan-out to preserve per-provider success/error/timeout metadata; show partial-result warnings and retry controls. Add `AbortSignal` and a bounded timeout.
5. **Finish owning-app adoption.** Use CRM's provider-backed palette as the reference for Finance and Projects, then Product, Legal, and Customer Success. Either make Chat emit the shared contract natively or put its mapper in a boundary-safe shared package. Add a real Creative provider if cross-app Creative entity search is desired.
6. **Fix result navigation.** Make Chat consume conversation/message deep links and add route-level tests for every backend result type/href.
7. **Remove the Sandbox mock fork.** Replace it with the shared palette or a static-nav provider and eliminate its raw listener. Ensure only one search dialog can own the dashboard shortcut.
8. **Burn down local-filter drift by value.** Migrate high-volume lists first, keep filter state in URLs where users share/bookmark views, and separate local filter semantics from remote retrieval semantics.
9. **Add runtime proof.** Cover authenticated shell fan-out, each owning app's trigger, tenancy/permissions, provider partial failure, recents isolation, zero results, and deep links. Apply migrations to a disposable Postgres instance and use `EXPLAIN` to confirm GIN index usage.
10. **Complete privacy-safe telemetry.** Emit performed/zero-result/latency/provider-outcome events without query text or result content, then use the data to tune result limits and ranking.

## Bottom line

The repository has moved from “fragmented search experiments” to a real federated search foundation. The backend and contract work are substantially ahead of the product integration. Today, search is best described as:

- **one shell-only federated search surface,**
- **one fully provider-backed subapp palette (CRM),**
- **one mature but separate hybrid app search (Chat),**
- **several command palettes and many local filters,**
- **one independent Desktop database search,**
- **and multiple apps with no direct search entry.**

Closing placement, privacy, failure visibility, canonical routing, and deep-link gaps will deliver more value than adding another backend provider.
