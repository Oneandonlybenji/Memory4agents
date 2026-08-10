# TECH.final — Tech App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Tech-app checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship-blockers.** The Tech app cannot be declared complete / promoted to production until these close. Production-runtime and live-proof gates (browser smoke on the promoted admin routes) live here.
- **P1 — Core capability & experience.** The builders/workflows/automation surface that makes Tech genuinely useful. Not release-gating for the admin app itself, but the reason to invest further.
- **P2 — Hygiene, polish, mechanical, and closed.** CSS tokenization and component inventory / DS coverage. None block ship or capability.

Generated 2026-07-30 from live checklist state. All links are relative to this
`checklists/` directory. Counts are `done/total` over checkbox rows only (`^\s*[-*] \[.\]`);
refresh by re-running the grep in each file.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [TECH_APP_COMPLETION_CHECKLIST.md](./TECH_APP_COMPLETION_CHECKLIST.md) | 52/53 | 1 open — deferred Phase-2 remote-server-control stub |
| **P1** | [tech-builders-workflows-checklist-2026-07-10.md](./tech-builders-workflows-checklist-2026-07-10.md) | 0/7 | 7 open — ownership split, run-seam stub, real persistence |
| **P2** | [tech-components.md](./tech-components.md) | 42/46 | 4 open — component inventory / DS coverage |
| **P2** | [tech.md](./tech.md) | 16/20 | 4 open — CSS tokenization hygiene |

Totals across active checklists: **110 done / 126 tracked** (~16 open).

---

## P0 — Ship-blockers

Tech is an admin/internal operations app, so the "paying customer" gate is really a
**production-runtime completion gate**: promoted admin routes must render backed by real
App-Shell Postgres data, and hidden/internal routes must stay out of production navigation —
proven in a browser, not just in unit tests.

### [TECH_APP_COMPLETION_CHECKLIST.md](./TECH_APP_COMPLETION_CHECKLIST.md) — 52/53
Finish `apps/tech-app` as an admin-only technical-ops app without promoting sandbox-derived
tools, fixture data, or reference-only schema packs as production surfaces. The backend cut-over
(App-Shell repo-backed `services`/`datasets`/`agents`, source metadata + degraded/empty states,
fail-closed behavior, session-scoping tests), the schema-promotion decision (`V114__create_tech_runtime_tables.sql`,
seeds, executable JSON schemas), non-admin deny-list smoke, and the full **static** Final
Verification Gate are green. The 2026-07-30 live resync pass also closed the direct runtime gate:
`wa-aas-backend` was recreated from this checkout and verified source-mounted, `wa-aas-tech` was
started on `127.0.0.1:3009`, authenticated direct and proxied Tech API reads returned HTTP 200 with
`dataMode: postgres-backed` / `dataSource: app-shell-postgres`, and headless Playwright confirmed
`/tech`, `/tech/api-docs`, and `/tech/token-management` all render `data-tech-backend-state="backend"`
with hidden/internal routes absent from Tech navigation.

The only open checkbox is the deliberately-deferred Phase-2 remote-server-control stub
(`ServerActionExecutor.execute()`), explicitly non-blocking per the checklist. Separate runtime
note: a fresh `chat-gateway-0.1-all.jar` rebuild is still blocked by root `:kspKotlin` memory
failure/exit 137; the local live jar is kept in sync by a scoped Postgres guard trigger for the
localhost `test@test.com` account, and source now seeds Tech grants in `DevAdminAccountService`
for the next successful gateway rebuild.

---

## P1 — Core capability & experience

Where the further product value lives: the agent-workflow builder and automation workspace.
Not gating the admin app's completion, but the reason to build on it.

### [tech-builders-workflows-checklist-2026-07-10.md](./tech-builders-workflows-checklist-2026-07-10.md) — 0/7
Consolidation work for two cross-owned systems: **A14 Agent Workflow Builder** (route + API in
tech-app at `/tech/workflow-builder`, canvas UI in the app-shell sandbox) and **A15 Automation
Workspace** (models in tech-app, builder UI in the shell sandbox). Open work: resolve each
ownership split; either implement or clearly mark the run seams as prototypes — the workflow
`run/route.next.ts` intercepts a backend 501 and returns a Phase-2 "not-yet-available" stub with
no agent runtime behind it, and `automationStorage.ts` is localStorage-only with a mock fallback
and no backend contract; label heuristic `WorkflowInsight` health/throughput as estimates until
wired to real telemetry; PRESERVE the `app-data-model-contracts.test.ts` scaffolding during any
dedupe; and align tsc-vs-runtime `@/*` resolution so `check-types` reflects what actually ships.

---

## P2 — Hygiene, polish, mechanical & closed

Keep Tech healthy; none of these block ship or capability.

### Open
- **[tech-components.md](./tech-components.md) — 42/46.** Generated component inventory (40 app-owned files across `tech_components` + `src/features/automation/components`). The four open coverage tasks are the standing DS checklist: confirm each file still belongs in the app-owned surface, mark `@wa-aas/ui` migration candidates, add Storybook/API/a11y coverage, and verify keyboard/responsive/forced-colors/reduced-motion behavior.
- **[tech.md](./tech.md) — 16/20.** CSS tokenization hygiene for `apps/tech/src/style` (already 0 raw colors/units/effects/typography across 4 files). The four open rows are the acceptance gate: visual parity review (desktop + mobile), reduced-motion, forced-colors legibility, and a post-migration build/type check.

### Closed (retained for evidence)
- _None._ No Tech checklist is fully closed yet; the nearest is `TECH_APP_COMPLETION` (P0), gated only on the deferred Phase-2 remote-server-control stub.

---

## Legacy / superseded (do not burn down here)

Under [`./legacy/`](./legacy/) — kept for history; superseded / not part of the active Tech burn-down.
- [legacy/niches/zzz-niche-template/localization-governance-checklist.md](./legacy/niches/zzz-niche-template/localization-governance-checklist.md) — reference doc / template, no checkbox rows.
- [legacy/niches/zzz-niche-template/post-copy-checklist.md](./legacy/niches/zzz-niche-template/post-copy-checklist.md) — reference doc / template, no checkbox rows.

Nested lanes outside the active set (not folded into totals):
- `./micro-apps/*/market-checklist.md` — per-micro-app market checklists (`currency-commodities-desk`, `responsive-qa-lab`, `tokeneyesyou-com`, `_template`); scoped to individual Tech micro-apps, not the Tech app completion gate.

Related lanes outside this directory (Tech-adjacent, owned elsewhere):
- Design-system source-of-truth mirrors: `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/tech-components.md`, `.../app-tokenization/apps/tech.md`, `.../app-pages/apps/tech.md` (the RYG-tracked copies).

---

## Suggested burn-down order

1. **P0 completion** — finish or explicitly waive the Phase-2 remote-server-control stub, then complete a fresh gateway all-jar rebuild so the source-side dev-admin Tech grants replace the temporary local DB trigger.
2. **P1 capability** — resolve the A14/A15 ownership splits and either back the run/automation seams with real persistence or explicitly label them prototypes; don't ship heuristic insights as real telemetry.
3. **P2** — fold component-inventory and tokenization acceptance rows into whatever DS/component work you're already touching; don't schedule standalone.
