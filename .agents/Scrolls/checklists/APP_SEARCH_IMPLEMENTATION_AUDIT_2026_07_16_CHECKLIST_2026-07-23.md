---
status: active
source-report: .agents/reports/frontend-and-design/APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md
source-basename: APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/APP_SEARCH_IMPLEMENTATION_AUDIT_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# APP_SEARCH_IMPLEMENTATION_AUDIT_2026_07_16 — execution checklist

Source report: `APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md` (`.agents/reports/frontend-and-design/APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Search Implementation Audit — 2026-07-16 — sections: Executive summary; Scope and definitions; Architecture as implemented; Per-app implementation matrix; Federated backend coverage; Cross-cutting findings; Verification performed; Recommended execution order.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive summary

- [ ] Assess & close: A framework-free `@wa-aas/search-contract`, shared provider hook, shared command palette, and shell federator exist.
- [ ] Assess & close: Seven backend domains are registered in the shell federator: Chat, CRM, Projects, Finance, Product, Legal, and Customer Success.
- [ ] Assess & close: Six of those domains use Postgres full-text search with `websearch_to_tsquery`, `ts_rank`, and GIN expression indexes. Chat remains a visibility-scoped `ILIKE` search.
- [ ] Assess & close: The shell federator is now mounted once in App Shell's root layout in the current working tree. That is newer than the 2026-07-05 rollout note which called it unmounted.
- [ ] Assess & close: The mount is **shell-route global, not app global**. `/chat`, `/crm`, `/creative`, `/finance`, `/projects`, and the other subapps are independently rendered proxy/rewrite targets; App Shell's root layout does not wrap their HTML.
- [ ] Assess & close: CRM is the only subapp that currently mounts its server provider in its own command palette. Chat uses its own hybrid UI path. The other server-backed providers are available from shell-owned pages through the federator, but are not mounted in their owning app UI.
- [ ] Assess & close: Search behavior is still fragmented between server retrieval, static/dynamic command menus, local substring filters, mock search, and a separate Desktop SQLite implementation.
- [ ] Assess & close: The user cannot invoke the shell federator from most subapp routes because the shell root does not wrap proxied apps and the federator has no visible trigger.

### Phase 3 — Scope and definitions

- [ ] Assess & close: App Shell, Front End, Front End Astro, App Shell Mobile, Desktop Media Organizer
- [ ] Assess & close: Chat, Creative, CRM, Customer Success, Finance, Legal, Product, Projects, Tech, Game
- [ ] Assess & close: merged App Shell Sandbox surface
- [ ] Assess & close: **Federated search:** a query fans out to multiple app-owned backend providers and merges results.
- [ ] Assess & close: **App entity search:** server-backed retrieval of records owned by one app.
- [ ] Assess & close: **Command palette:** searchable navigation/actions; it may or may not retrieve backend records.
- [ ] Assess & close: **Local filter:** client-side substring filtering over already-loaded rows.
- [ ] Assess & close: **Operator search:** the separate App Shell admin/control-plane catalog search.

### Phase 4 — Architecture as implemented

- [ ] Assess & close: Remote shell providers start at two normalized characters.
- [ ] Assess & close: `useSearchProviders` debounces remote sets by 200 ms and race-guards state commits.
- [ ] Assess & close: The shell requests up to eight rows from each of seven providers, so one query can render up to 56 provider results; no global result cap is passed by `GlobalSearchPalette`.
- [ ] Assess & close: Providers run concurrently with `Promise.allSettled`.
- [ ] Assess & close: Scores are normalized per provider before global sorting. This prevents one provider's numeric scale from dominating, but it does not produce a calibrated cross-app relevance score.
- [ ] Assess & close: The shell then forces `group` to the app label, so presentation is grouped by app rather than backend entity group.
- [ ] Assess & close: Static palette items use simple lowercase substring matching.
- [ ] Assess & close: Users on shell-owned workspace/control-plane pages can federate across seven apps.

### Phase 5 — Cross-cutting findings

- [ ] Assess & close: owns a raw window `mod+k` listener,
- [ ] Assess & close: searches nine hardcoded mock rows,
- [ ] Assess & close: duplicates keyboard navigation,
- [ ] Assess & close: is reported by `check:hotkeys`.
- [ ] Assess & close: CRM `TagsPage`
- [ ] Assess & close: Creative `TeamManagement`
- [ ] Assess & close: Sandbox `WorkloadTeamPage`
- [ ] Assess & close: Chat: case-insensitive substring search with SQL wildcard escaping.

### Phase 6 — Recommended execution order

- [ ] Assess & close: **Choose and implement a real cross-app placement model.** Mount a shared search trigger/palette in every owning subapp frame or expose it through a shell SDK each app renders. Do not assume the App Shell root can wrap proxied HTML. Decide whether app search stays `mod+k` and federation gets a second shortcut, or whether one visible control offers both app and all-app scopes.
- [ ] Assess & close: **Harden recents before broader rollout.** Namespace by user and workspace, store the minimum non-sensitive locator, add TTL, clear on logout/workspace change, and revalidate access before rendering a recent result.
- [ ] Assess & close: **Make routes canonical.** Add Projects search to the generated/owned route contract and its tests. Derive shell provider endpoints and enabled capabilities from one registry/contract instead of duplicating literal strings.
- [ ] Assess & close: **Return provider outcomes.** Change fan-out to preserve per-provider success/error/timeout metadata; show partial-result warnings and retry controls. Add `AbortSignal` and a bounded timeout.
- [ ] Assess & close: **Finish owning-app adoption.** Use CRM's provider-backed palette as the reference for Finance and Projects, then Product, Legal, and Customer Success. Either make Chat emit the shared contract natively or put its mapper in a boundary-safe shared package. Add a real Creative provider if cross-app Creative entity search is desired.
- [ ] Assess & close: **Fix result navigation.** Make Chat consume conversation/message deep links and add route-level tests for every backend result type/href.
- [ ] Assess & close: **Remove the Sandbox mock fork.** Replace it with the shared palette or a static-nav provider and eliminate its raw listener. Ensure only one search dialog can own the dashboard shortcut.
- [ ] Assess & close: **Burn down local-filter drift by value.** Migrate high-volume lists first, keep filter state in URLs where users share/bookmark views, and separate local filter semantics from remote retrieval semantics.

### Phase 7 — Bottom line

- [ ] Assess & close: **one shell-only federated search surface,**
- [ ] Assess & close: **one fully provider-backed subapp palette (CRM),**
- [ ] Assess & close: **one mature but separate hybrid app search (Chat),**
- [ ] Assess & close: **several command palettes and many local filters,**
- [ ] Assess & close: **one independent Desktop database search,**
- [ ] Assess & close: **and multiple apps with no direct search entry.**

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
