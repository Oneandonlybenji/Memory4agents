# SANDBOX.final — Sandbox App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Sandbox-app checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

Sandbox is an **admin/ops experimental lab** — registry-enabled for admin/ops use only, no
customer money path. "Ship" here means *internally usable through the App Shell, proven in a
real runtime, with internal/seeded lab tools safely gated away from customer surfaces*. The
priority bands below are calibrated to that internal-admin reality.

- **P0 — Ship-blockers.** Sandbox cannot be called "working as intended in production" until these close: aggregate build resolves, the app boots and smokes in a real runtime, and non-admins are provably denied so lab/seeded tools never leak into a customer surface.
- **P1 — Core capability & experience.** The near-complete internal-usability proof push. Real remaining work, but backed by existing unit/proxy proof, so it is last-mile live evidence, not a hard release gate.
- **P2 — Hygiene, polish, mechanical, and closed.** Tokenization, component inventory, and already-complete review checklists kept for the record. None among the directly-tracked Sandbox checklists — see *Related lanes* for the DS-owned P2-equivalents.

Generated 2026-07-11 from live checklist state. All links are relative to this
`checklists/` directory. Counts are `done/total` over checkbox rows only
(`^\s*[-*] \[.\]`); refresh by re-running the grep in each file.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [SANDBOX_APP_COMPLETION_CHECKLIST.md](./SANDBOX_APP_COMPLETION_CHECKLIST.md) | 9/39 | 30 open — build drift, Playwright smoke, admin-only access proof |
| **P1** | [SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md](./SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md) | 57/68 | 11 open — built-runtime proof + browser admin-denial/allow (stopped at user request) |

Totals across active checklists: **66 done / 107 tracked** (~41 open).

---

## P0 — Ship-blockers

Sandbox is not "working as intended in production" until the aggregate build stops erroring,
the app boots and smokes through a real App Shell runtime, and non-admins are provably locked
out so internal/seeded lab tools never surface to a customer.

### [SANDBOX_APP_COMPLETION_CHECKLIST.md](./SANDBOX_APP_COMPLETION_CHECKLIST.md) — 9/39
The active canonical completion gate (`Status: Active`, last checked 2026-06-11). Baseline app typecheck, app build, `profile:sandbox` build, and the tool style/class contracts are green. The 30 open rows are the actual blockers, in three tiers:
- **P0 command/test/smoke** — resolve aggregate root-build drift (`Scope all resolved to unknown workspace filter(s): game, sandbox`); fix Bun test resolution for shared App Shell aliases (`@wa-aas/app-shell/operating-mode/shared`); fix micro-tool style-contract offenders; repoint the Playwright `webServer` at `apps/sandbox/src/app` and re-run `test:e2e:sandbox`.
- **P1 runtime/access** — Sandbox profile support in the runtime doctor; prove `dev:sandbox` / `start:sandbox`; reconcile the admin-only vs `session-required` policy across readiness doc, route contract, and manifest; **browser proof for denied non-admin and allowed admin access**.
- **P2 data/UX** — classify seeded/mock data, audit `localStorage`/`sessionStorage`, replace hard `window.location` navigation, and keep lab-only tools out of customer recommendations.

The admin-denial + "lab tools stay internal" rows are the production-safety spine that keeps this at P0 despite Sandbox being an internal app.

---

## P1 — Core capability & experience

The near-complete internal-usability proof push. Its remaining rows are real but backed by
existing unit/proxy proof, so they are last-mile live evidence rather than a hard release gate.

### [SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md](./SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md) — 57/68
`Status: Stopped at user request` (2026-06-06), 84% done. The app/test/browser-smoke/dev-profile gates were all proven — focused Bun tests, typecheck, app + `profile:sandbox` build, Playwright smoke (`6 passed`), runtime doctor, and `dev:sandbox` route reachability (`/sandbox/`, `/sandbox/tools`, `/sandbox/activity/todo` all `200`). The 11 open rows are the last-mile proofs that overlap the P0 completion checklist: **built-runtime proof** (`start:sandbox` + re-verify the three routes against the built app) and **browser-level admin-denial/allow proof** (proxy/unit proof already exists; a captured browser run does not). The exact `test:e2e:sandbox` wrapper was also never rerun to completion (an equivalent Playwright command passed). Finish these in lockstep with the P0 access rows above.

---

## P2 — Hygiene, polish, mechanical & closed

None among the directly-tracked Sandbox checklists. The P2-equivalent tokenization and
component-inventory work for Sandbox lives in the DS-owned lanes (see *Related lanes* below):
`by-source/design_system/base/checklists/app-tokenization/apps/sandbox.md` (8/19),
`.../app-components/sandbox-components.md` (53/3), and `.../app-pages/apps/sandbox.md`.

---

## Legacy / superseded (do not burn down here)

Under [`./legacy/`](./legacy/) — kept for history; superseded by the active checklists above and **not** folded into the totals.
- [legacy/roadmap/browser/DEPLOY-CHECKLIST.md](./legacy/roadmap/browser/DEPLOY-CHECKLIST.md) — 0/145. Standalone "Ethereal Browser" PWA deploy checklist; unrelated to the current App-Shell-hosted Sandbox runtime.
- [legacy/niches/zzz-niche-template/post-copy-checklist.md](./legacy/niches/zzz-niche-template/post-copy-checklist.md) — reference doc, no checkboxes (bare-dash template steps).
- [legacy/niches/zzz-niche-template/localization-governance-checklist.md](./legacy/niches/zzz-niche-template/localization-governance-checklist.md) — reference doc, no checkboxes.

## Related lanes (in-tree, not scored here)

Per-micro-app **go-to-market / completion** checklists, one `market-checklist.md` per tool — a different shape (per-tool "make it real") from the app-level burn-down above, so they are listed but not scored into the P0/P1/P2 totals.
- [`./tools/`](./tools/) — 32 `*/market-checklist.md` (agent-builder, ai-studio, airtable-crm-sync/intake, camera, characters, creative-builder, crypto-analyzer, currency-commodities(-desk), dev, direct-mail, event-management, finance, hiring-signal-monitor, housing-analyzer, lead-scoring, macro-recorder, metahuman-studio, responsive-qa-lab, screen/short-key, social-accounts, trigger-links, ubuntu-server-access, utilities-status, video-editor, voice-assistant, workflow-builder, world-builder, plus `_template`/`micro-app-template`). Aggregate ~7/160 open — most micro-tools are functional-mocks needing real backends. Source: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.
- [`./micro-apps/tokeneyesyou-com/market-checklist.md`](./micro-apps/tokeneyesyou-com/market-checklist.md) — 2/5.

Sandbox-adjacent lanes owned elsewhere (in `.agents/Scrolls/checklists/`, tracked in `CHECKLIST_RYG_INDEX.md`):
- Tokenization: `by-source/design_system/base/checklists/app-tokenization/apps/sandbox.md` — 8/19.
- Components: `by-source/design_system/base/checklists/app-components/sandbox-components.md` — 53/3.
- Pages: `tool/landing-page-design-system-inventory/checklists/app-pages/apps/sandbox.md`.
- CTO burndown: `cto-move-8-sandbox-baseline-burndown-checklist.md` — 2/22.

---

## Suggested burn-down order

1. **P0 build spine** — resolve the aggregate root-build drift (`game`/`sandbox` filters) and Bun test-alias resolution; these unblock every downstream proof.
2. **P0 smoke** — repoint the Playwright `webServer` to `apps/sandbox/src/app`, fix the micro-tool style-contract offenders, and land `test:e2e:sandbox` green.
3. **P0 access gate** — reconcile the admin-only vs `session-required` policy, then capture **browser proof** for both denied non-admin and allowed admin access. This is the production-safety line that keeps lab/seeded tools off customer surfaces — do not call Sandbox shippable until it is captured.
4. **P1 built-runtime proof** — `start:sandbox`, re-verify the three smoke routes against the built app, and rerun the exact `test:e2e:sandbox` wrapper; these close out `SANDBOX_INITIAL_STAGE_FINISH` alongside the P0 access rows.
5. **P2 hygiene** — fold the seeded-data / storage / navigation cleanups and the DS-owned tokenization + component lanes into whatever surface you are already touching; don't schedule standalone.
