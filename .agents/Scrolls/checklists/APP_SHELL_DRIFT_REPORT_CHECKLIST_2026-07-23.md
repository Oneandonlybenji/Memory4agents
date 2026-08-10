---
status: active
source-report: .agents/reports/frontend-and-design/APP_SHELL_DRIFT_REPORT.md
source-basename: APP_SHELL_DRIFT_REPORT.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_DRIFT_REPORT_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# APP_SHELL_DRIFT_REPORT — execution checklist

Source report: `APP_SHELL_DRIFT_REPORT.md` (`.agents/reports/frontend-and-design/APP_SHELL_DRIFT_REPORT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Retirement pass — 2026-07-27

Re-verified every open row against the current filesystem (post-rename repo: `apps/app-shell-next` →
`apps/app-shell-app`, `apps/crm-tool` → `apps/crm-app`, `apps/project-management` →
`apps/project-management-app`, `apps/customer-success` → `apps/customer-success-app`, `apps/tech` →
`apps/tech-app`, `apps/game` → `apps/game-app`, and standalone `apps/sandbox` was merged into
`apps/app-shell-app/src/sandbox`). The independent triage's "retire wholesale" hypothesis for this
file **did not hold** — most findings are still true after re-resolving the renamed path; only a
minority verifiably retired. Three markers used, decoded here (none of them is `[x]`/`[X]`, so none
inflate the done count — see `.agents/Scrolls/README.md` checkbox-counting rule):

| Marker | Meaning |
|---|---|
| `[RETIRED]` | Premise verifiably gone/superseded — the annotation cites the exact path checked and what it found (or didn't find) there. |
| `[N/A]` | Row has no filesystem premise to check — generator artifact from the report's descriptive/methodology prose ("How to read this", "Methodology"), or descriptive-and-still-accurate context, not a finding to act on. |
| `[ ]` (unchanged) | Still-live finding — the premise still holds; the annotation says what work remains. Where the finding's *path* was superseded by an app rename but the *substance* is unchanged, it stays open too, re-pointed at the current path. |

`[!]` was considered (existing repo convention for "blocked, tracked elsewhere") but rejected — these
rows aren't blocked, they're either genuinely still open or moot, so `[ ]`/`[N/A]`/`[RETIRED]` fit
better. No existing "retired premise" convention was found elsewhere in the checklist lanes (searched
`RETIRED`, `premise.*dead`, `premise.*gone`, `no longer exists` across `.agents/Scrolls` and
`.agents/knowledge-base/Scrolls`); `[RETIRED]`/`[N/A]` are proposed here for wave-2 consistency.

## Strategy

- **What the report covers:** App-Shell Drift Report — sections: How to read this; 1. Executive summary; 2. Methodology; 3. Layer 1 — Scaffolding / tooling; 4. Layer 2 — Service-layer coverage; 5. Layer 3 — Router / registration consistency; 6. Intent triage; 7. Appendix.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [N/A] Re-read `.agents/reports/frontend-and-design/APP_SHELL_DRIFT_REPORT.md` and confirm which findings are still true in the current repo — 2026-07-27: done, see Retirement pass note above.
- [N/A] Decide scope: execute / partially execute / retire the report (record the decision here) — 2026-07-27: **partial retire**. 8 of 47 rows verifiably retired (path gone/superseded); 22 still-live; 13 meta/N-A; 1 uncertain; 3 wrap-up rows left open (source-report update is out of this checklist's file scope — see Deferred in the agent handoff).

### Phase 2 — How to read this

- [N/A] Assess & close: **Severity** — magnitude of the divergence only: `HIGH` / `MEDIUM` / `LOW`. — descriptive prose defining the report's own rubric, not a filesystem claim; nothing to verify.
- [N/A] Assess & close: **Intent** — `drift` (genuine, unexplained), `owner-confirm` (plausibly deliberate but **no

### Phase 3 — 1. Executive summary

- [ ] STILL-LIVE 2026-07-27: **`finance-app` is missing its `schema_finance/` pack and it has landed in `apps/tech/`** — half retired: `apps/tech-app/` (renamed from `apps/tech/`) no longer has a stray `schema_finance/` (checked, absent). But `apps/finance-app/` still has no `schema_finance/` folder (only `db/`) — the core gap remains.
- [ ] STILL-LIVE 2026-07-27: **`project-management` carries an npm `package-lock.json` in a Bun-only monorepo**, plus a — half retired: `apps/project-management-app/package-lock.json` (renamed path) checked, does not exist — npm lockfile is gone. But the stub root `package.json` and misspelled `project_mangement_components/` (see Phase 8) both still exist.
- [RETIRED] 2026-07-27: **`crm-tool` has a duplicate root `package.json` pinning TypeScript `^5`** while every other — checked `apps/crm-app/package.json` (renamed from `apps/crm-tool/`): it now carries no `typescript` field at all (only `scripts`/`waAas` keys); `apps/crm-app/src/app/package.json:84` pins `^6.0.3`, matching every peer. The version skew is fixed.
- [RETIRED] 2026-07-27: **`sandbox` runs a completely different toolchain** (Vite + ESLint vs Next + Biome) and is — `apps/sandbox` no longer exists as a standalone app. `launch/module-catalog.yml:110-118` records it was merged into `apps/app-shell-app/src/sandbox` ("sandbox (Tools) was merged into app-shell-app… No longer [standalone]"), so the Vite/ESLint toolchain divergence has no separate `package.json` to diverge anymore.
- [ ] STILL-LIVE 2026-07-27: **`legal`, `customer-success`, `product` run on seed data — their backend isn't built.** — confirmed: no `LegalController`/`CustomerSuccessController`/`ProductController` anywhere under `services/chat/chat-gateway/src/main`.

### Phase 4 — 2. Methodology

- [N/A] 2026-07-27: **Canonical shape** derived from the two cleanest children, `legal-app` and `product-app`: — descriptive framing for the section below, not itself a checkable claim.
- [N/A] 2026-07-27: No root `package.json` — the real one lives at `src/app/package.json`. — re-verified today: `apps/legal-app/` and `apps/product-app/` (renamed, same content) still have no root `package.json`; also true of `apps/chat-app/`, `apps/finance-app/`, `apps/creative-app/`. Still an accurate description of the canonical/clean apps (the apps that *do* have a root `package.json` — `crm-app`, `project-management-app` — are exactly the ones the report calls drifted).
- [N/A] 2026-07-27: A `schema_<name>/` folder at app root. — re-verified: `apps/legal-app/schema_legal`, `apps/product-app/schema_product` both present. Still accurate.
- [N/A] 2026-07-27: A `<name>_components/` + `<name>_pages/` pair. — re-verified: `apps/product-app/product_components` + `product_pages` present; `apps/legal-app/legal_components` present (no separate `legal_pages` found, but this is descriptive baseline text, not a drift claim on its own).
- [N/A] 2026-07-27: `next.config.ts`, `tsconfig.json`, `next-env.d.ts`. — re-verified present in both baseline apps.
- [N/A] 2026-07-27: Versions: Next `16.2.4`, React `19.2.4`, TypeScript `^6.0.3`, `react-router 7.14.0`. — re-verified in `apps/legal-app/src/app/package.json` and `apps/product-app/src/app/package.json`: all four values match exactly.
- [N/A] 2026-07-27: **Biome** lint; build via `bun ../../../../scripts/dev/run-next-subapp.mjs <name> build`. — descriptive; not independently re-verified beyond the Phase 3/7 chat-app build-path finding (which shows this path is *not* uniform — see that row).
- [N/A] 2026-07-27: Full ~14-script set incl. `db:generate/migrate/push/studio`, `test`, `lint:fix`. — descriptive baseline claim, not re-counted; not a drift finding on its own.

### Phase 5 — 4. Layer 2 — Service-layer coverage

- [N/A] 2026-07-27: All four frontends fetch via the shared client `fetchBackendData` (`@wa-aas/static-server`), — descriptive architecture claim, not a defect; not independently re-verified line-by-line (not the point of this row).
- [ ] STILL-LIVE 2026-07-27: **The gap:** the gateway has **no Legal / CustomerSuccess / Product controller** (its domain — confirmed: `find services/chat/chat-gateway/src/main -iname "*LegalController*" -o -iname "*CustomerSuccessController*" -o -iname "*ProductController*"` returns nothing.
- [ ] STILL-LIVE 2026-07-27: **Un-built gateway controllers for `legal`, `customer-success`, `product`** (see the traced — same check as above, still true; duplicate of the row above.
- [ ] STILL-LIVE 2026-07-27: **`creative/*`** has pipelines but **no DB/runtime layer**. — confirmed: `services/creative/db` exists but contains only `.gitkeep` (`git ls-files services/creative/db` → only the `.gitkeep`), i.e. still a placeholder, not a real DB layer.
- [ ] STILL-LIVE 2026-07-27: **`project-management/projects-backend`** is a **README stub**, not implemented — yet generated — confirmed: `services/project-management/project-mangement-service/projects-backend/` contains only `README.md`.
- [ ] STILL-LIVE 2026-07-27: **Generator input not located:** `tools/model-inventory/out/inventory.json` (the TS→Kotlin — confirmed still not found: `apps/app-shell-app/model-inventory/out/` (renamed from `apps/app-shell-next/`) has `contracts/`, `generator-inventory/`, `prune/` subdirs but no `inventory.json` file.
- [ ] STILL-LIVE 2026-07-27: **README-only stubs:** `chat/integration-health`, `crm/review-queue`, — partially retired: `crm/review-queue` (now `services/crm/crm-service/review-queue`) now has real code (`src/index.js`, `scripts/smoke-test.js`) — no longer README-only. And `App-Shell/platform/{app-registry,assets,observability}` are no longer README-only stubs — all three now contain real `.ts` implementation + test files. But `chat/integration-health` (now `services/chat/chat-service/integration-health`) is still README-only, and `project-management/{artifact-store,service-run-console}` are still README-only (both checked, `README.md` is the only file in each dir).

### Phase 6 — 5. Layer 3 — Router / registration consistency

- [RETIRED] 2026-07-27: **`app-shell-next` identity mismatch:** registered as `admin` (path `/workspace/admin`) in — checked `services/App-Shell/platform/app-registry/apps.yml` (`id: admin`, `backendService: services/App-Shell/app-shell`) and `libraries/platform/app-shell/src/manifest/subapps.json` (`id: front-end`): these are now genuinely two different apps, not one surface with two identities. `launch/module-catalog.yml` has separate entries — `id: app-shell-app` at `apps/app-shell-app` ("Real shell-visible operator workspace and admin route owner") and `id: front-end` at `apps/front-end/src/app` ("Tracked compatibility front-end app shell") — and both `apps/app-shell-app/` and `apps/front-end/` exist as distinct directories on disk.
- [ ] UNCERTAIN 2026-07-27: **Ordering mismatch** between the `apps.yml` child list and the `subapps.json` child list — not fully re-verified; a quick count shows `apps.yml` has 12 top-level `id:` entries vs `subapps.json`'s 11 `"id"` fields today (both counts differ from whatever the report's original tally was), so some drift is plausible but the specific ordering claim wasn't re-diffed. Left open.
- [ ] STILL-LIVE 2026-07-27: **`crm-tool` is double-listed** in `module-catalog.yml` (two `promoted` entries, both — confirmed still true: `launch/module-catalog.yml` has `id: crm-tool` and `id: crm`, both `type: app`, both `path: apps/crm-app`, both `status: promoted`. The `id: crm` entry now carries an explanatory note ("Compatibility CRM workspace id; production CRM behavior is owned by apps/crm-app") — context, not removal; the two-entry structure the finding describes is unchanged.
- [ ] STILL-LIVE 2026-07-27: **`apps/game/` and `apps/scripts/` are misfiled under `apps/`** — neither is an app — split finding: the `game` half is now RETIRED — `apps/game-app` (renamed) is a real registered app with its own `apps/game-app/src/app/route-contract.ts` and a `module-catalog.yml` entry (`id: game`, `status: transitional`, backed by `services/game/game-service`). The `apps/scripts` half is still live: `apps/scripts` still exists at the top level with no `route-contract.ts` and no `module-catalog.yml` entry.

### Phase 7 — 6. Intent triage

- [ ] STILL-LIVE 2026-07-27: `finance-app` missing `schema_finance` + the stray copy in `apps/tech/schema_finance` — the stray copy is gone (`apps/tech-app/`, renamed, checked, no `schema_finance/`), but `apps/finance-app/` is still missing its own `schema_finance/`.
- [ ] STILL-LIVE 2026-07-27: `project-management` npm lockfile, stub root pkg, misspelled `project_mangement_components`, — npm lockfile is gone (retired) but `apps/project-management-app/package.json` (renamed) is still a devDeps-only stub and `apps/project-management-app/src/app/project_mangement_components/` is still misspelled (lint script still references it).
- [ ] STILL-LIVE 2026-07-27: `crm-tool` duplicate root `package.json` + TS `^5` skew + `module-catalog` double entry — TS `^5` skew is fixed (`apps/crm-app/package.json` no longer pins `typescript`). Root `package.json` still exists but is now a documented `"waAas": {"role": "command-wrapper"}` file. `module-catalog.yml` double entry (`crm-tool` + `crm`, both `path: apps/crm-app`) is still live.
- [ ] STILL-LIVE 2026-07-27: `customer-success` component/pages hyphen-vs-underscore naming split — confirmed, and compounded by a typo: `apps/customer-success-app/customer-success_pages` (hyphen) vs `apps/customer-success-app/src/app/customer_succes_components` (underscore, misspelled "succes").
- [ ] STILL-LIVE 2026-07-27: `customer-success` committed `services`/`libraries`/`scripts` symlinks to repo root (latent — confirmed: `apps/customer-success-app/{services,libraries,scripts}` are still git-tracked symlinks (mode `120000`) resolving to the repo root.
- [ ] STILL-LIVE 2026-07-27: **`legal`, `customer-success`, `product` gateway controllers un-built** — apps run on seed — confirmed (see Phase 5); no `LegalController`/`CustomerSuccessController`/`ProductController` in `services/chat/chat-gateway`.
- [RETIRED] 2026-07-27: `sandbox` Vite/ESLint toolchain + missing `test`/`lint:fix`/`db:*` (gated `admin-only`) — `apps/sandbox` no longer exists as a standalone app; merged into `apps/app-shell-app/src/sandbox` per `launch/module-catalog.yml:110-118`.
- [ ] STILL-LIVE 2026-07-27: `tech` Electron desktop toolchain (the stray `schema_finance` part is `drift`, above) — confirmed: `apps/tech-app/src/app/package.json` still has `electron`/`electron-builder` + `react-router-dom ^6.26.2`.

### Phase 8 — 7. Appendix

- [RETIRED] 2026-07-27: `apps/crm-tool/package.json:75` — `"typescript": "^5"` (vs `^6.0.3` everywhere else) — path renamed to `apps/crm-app/package.json`; checked, no `typescript` field present at all (skew fixed).
- [RETIRED] 2026-07-27: `apps/crm-tool/src/app/package.json:75` — `"typescript": "^6.0.3"` — path renamed to `apps/crm-app/src/app/package.json:84`; value still `^6.0.3`, but the old path no longer exists — superseded reference.
- [ ] STILL-LIVE 2026-07-27: `apps/project-management/package.json` — stub (devDeps only) — path renamed to `apps/project-management-app/package.json`; checked, content is `{"devDependencies": {"@types/node": ..., "@types/react": ...}}` — still a stub.
- [RETIRED] 2026-07-27: `apps/project-management/package-lock.json` — npm lockfile in a Bun repo — path renamed to `apps/project-management-app/package-lock.json`; checked, does not exist.
- [ ] STILL-LIVE 2026-07-27: `apps/project-management/src/app/package.json:19-20` — lint refs `app/project_mangement_components` — path renamed to `apps/project-management-app/src/app/package.json:21-22`; `lint`/`lint:fix` scripts still reference `app/project_mangement_components`.
- [ ] STILL-LIVE 2026-07-27: `apps/project-management/src/app/project_mangement_components/` — misspelled folder — path renamed to `apps/project-management-app/src/app/project_mangement_components/`; checked, still exists, still misspelled.
- [RETIRED] 2026-07-27: `apps/sandbox/src/app/package.json` — `vite 8.0.10`, `eslint ^8.57.0`, `react-router-dom ^6.26.2`; no `test`/`lint:fix`/`db:*` — `apps/sandbox` no longer exists; merged into `apps/app-shell-app/src/sandbox` per `launch/module-catalog.yml:110-118`.
- [ ] STILL-LIVE 2026-07-27: `apps/finance-app/` — no `schema_finance/` (has `db/{airtable-raw-postgres,postgres-schema}`) — checked, still true today.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks — n/a this pass (doc-only annotation, no product code touched); left open for whoever executes the still-live rows above.
- [ ] Update `.agents/reports/frontend-and-design/APP_SHELL_DRIFT_REPORT.md` so it reflects reality (or mark it retired) — **deferred**: this checklist agent's file scope is checklist markdown only, not `.agents/reports/**`. The source report is substantially stale (pre-rename paths throughout: `apps/app-shell-next`, `apps/crm-tool`, `apps/project-management`, `apps/customer-success`, `apps/tech`, `apps/sandbox`, `apps/game`) and needs an owner pass to re-point paths and fold in this pass's findings.
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪ — deferred with the row above; not run this pass (out of scope / conductor-owned generator).
