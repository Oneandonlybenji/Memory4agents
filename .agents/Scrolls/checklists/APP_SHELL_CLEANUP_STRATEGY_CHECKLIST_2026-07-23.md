---
status: active
source-report: .agents/reports/frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md
source-basename: APP_SHELL_CLEANUP_STRATEGY.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_CLEANUP_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_CLEANUP_STRATEGY — execution checklist

Source report: `APP_SHELL_CLEANUP_STRATEGY.md` (`.agents/reports/frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Retirement pass — 2026-07-27

Re-verified every open row against the current filesystem, re-resolving renamed app paths
(`apps/app-shell-next` → `apps/app-shell-app`, `apps/customer-success` → `apps/customer-success-app`,
`apps/project-management` → `apps/project-management-app`, `apps/crm-tool` → `apps/crm-app`,
`apps/tech` → `apps/tech-app`). The independent triage's hypothesis ("premises dead: `apps/app-shell-next/`
no longer exists, customer-success stray files gone") **did not hold** for the load-bearing rows: the
directory was renamed, not removed, and the structural facts (real script home, symlink backdoor) both
survived the rename unchanged. Only one sub-finding (ST4, `Active/wa-aas`) is genuinely retired — it's
folded into its original compound row (Phase 3, "Then, each with sign-off: ST3, ST4") rather than split
into a new bullet, to keep this file's row count exactly matching the source checklist (no rows
added/removed). Two markers used, same convention proposed in `APP_SHELL_DRIFT_REPORT_CHECKLIST_2026-07-23.md`
(no existing repo precedent found for a "retired premise" marker):

| Marker | Meaning |
|---|---|
| `[RETIRED]` | Premise verifiably gone/superseded — annotation cites the exact path checked. |
| `[N/A]` | No filesystem premise to check — descriptive/procedural prose, not a finding. |
| `[ ]` (unchanged) | Still-live — premise holds (re-pointed at the renamed path where applicable); annotation says what remains. |

## Strategy

- **What the report covers:** App-Shell & Apps — File-Structure Cleanup Strategy — sections: 1. What the structure actually is (read this first); 2. SAFE track — low-risk, executing now; 3. STRUCTURAL track — high-risk, doc-only (needs sign-off); 4. Verification (safe track); 5. Recommended sequence.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [N/A] Re-read `.agents/reports/frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md` and confirm which findings are still true in the current repo — 2026-07-27: done, see Retirement pass note above.
- [N/A] Decide scope: execute / partially execute / retire the report (record the decision here) — 2026-07-27: **partial retire**. Of the 13 non-wrap-up rows: 1 sub-finding verifiably retired (ST4, folded into its compound row), 4 descriptive/N-A, 8 still-live. The report's premise ("`apps/app-shell-next/` no longer exists") is false for these purposes — it was renamed to `apps/app-shell-app/`, and every structural claim tied to that path still holds under the new name.

### Phase 2 — 1. What the structure actually is (read this first)

- [N/A] 2026-07-27: **Workspace members are `apps/*/src/app`** (and a few explicit extras), _not_ app roots — — re-verified: `package.json:359-360` workspaces still lists `"apps/*/src/app"` / `"apps/*/*/src/app"`. Descriptive, still accurate, not a defect.
- [ ] STILL-LIVE 2026-07-27: **The real home of platform/dev scripts is `apps/app-shell-next/platform-ops/scripts/`.** — path renamed to `apps/app-shell-app/platform-ops/scripts/`, still the real (non-symlink) home: `apps/chat-app/src/app/package.json` build scripts still call `../../../../apps/app-shell-app/platform-ops/scripts/dev/run-next-subapp.mjs` directly, and `readlink -f scripts/dev` still resolves to `apps/app-shell-app/platform-ops/scripts/dev`. **Triage called this dead because the literal `apps/app-shell-next` path 404s; it's a rename, not removal — the structural fact is unchanged.**
- [N/A] 2026-07-27: **Deliberate & documented (do NOT "clean up"):** root config symlinks into `launch/` — descriptive, still accurate (`module-catalog.yml`, `repo.manifest.json`, etc. are still root symlinks per `CLAUDE.md`). Not a defect to close.
- [ ] STILL-LIVE 2026-07-27: **Accidental & harmful (DO clean up):** `apps/customer-success/{services,libraries,scripts}` — path renamed to `apps/customer-success-app/{services,libraries,scripts}`; `git ls-files -s` confirms all three are still git-tracked symlinks (mode `120000`) resolving (`readlink -f`) to the repo root `services/`, `libraries/`, `scripts/`. **This is exactly the row the triage called "gone" — it is not; S1 below was never executed.**

### Phase 3 — 5. Recommended sequence

- [ ] STILL-LIVE 2026-07-27: **Now:** Safe track S1–S6 on `cleanup/app-shell-structure` → verify → PR. — partially done, no live branch found (`cleanup/app-shell-structure` does not exist in `git branch -a` today; a prior commit `c76f526c4 feat(app-shell): structure cleanup + asset/source consolidation` likely landed part of this). Per-item status verified: **S2 done** (`apps/project-management-app/package-lock.json` — gone). **S4 done** (`apps/crm-app/package.json` no longer pins `typescript`). **S5 done** (`apps/tech-app/schema_finance/` — gone). **S1 not done** (customer-success symlinks still present, see Phase 2 row above). **S3 not done** (`apps/chat-app` still spells its build path through `apps/app-shell-app/platform-ops/scripts/dev/…` instead of the peer-canonical `scripts/dev/…`). **S6 not done** (`apps/project-management-app/src/app/project_mangement_components/` still misspelled).
- [ ] STILL-LIVE 2026-07-27: **Next PR:** ST1 Option A (document alias graph + guard test) — cheap, high clarity payoff. — not done: no alias-graph doc or guard test found (`rg -l "alias.graph|aliasGraph"` across `launch/`, `scripts/`, `services/App-Shell/` returns nothing). The multi-hop chain ST1 is meant to document still exists (see ST3 below).
- [ ] STILL-LIVE 2026-07-27: **Then, each with sign-off:** ST3 (flatten chains), ST4 (Active/wa-aas decision). — split finding, one marker (majority still live): **ST3 still live** — confirmed multi-hop chain unchanged: `scripts/dev` → `services/App-Shell/scripts/dev` (symlink) → `services/App-Shell/platform-ops/scripts/dev` (symlink) → real dir `apps/app-shell-app/platform-ops/scripts/dev` (2 hops past the root alias). **ST4 is retired** — `apps/customer-success-app/Active` (renamed path) does not exist (checked with `find`); `launch/module-catalog.yml`'s `front-end` entry documents "do not recreate the removed Active mirror" — the decision this row asked for has already been made and executed (client site moved to `sites/wa-aas/`, thin shell at `apps/front-end/src/app`).
- [ ] STILL-LIVE 2026-07-27: **Last, dedicated migration:** ST2 (de-load mother app), ST1 Option B if still wanted. — not done: `apps/app-shell-app/` (renamed) still directly hosts `content/`, `desktop/`, `mobile-app/`, `model-inventory/`, `platform/`, `platform-ops/` — exactly the repo-wide concerns ST2 says should move to `services/App-Shell/*`/`design_system/`/`launch/`.
- [ ] STILL-LIVE 2026-07-27: **Parallel, separate owner:** ST5 backend controllers. — confirmed still unbuilt (see DRIFT_REPORT checklist Phase 5/7): no `LegalController`/`CustomerSuccessController`/`ProductController` in `services/chat/chat-gateway`.
- [N/A] 2026-07-27: After any structure/ownership change: `bun run memory:refresh` to regenerate `.agents/MEMORY.md`. — standing procedural instruction, not a finding to close; applies whenever a future owner executes S1/S3/S6/ST-track work above.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks — n/a this pass (doc-only annotation); left open for whoever executes the still-live rows above.
- [ ] Update `.agents/reports/frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md` so it reflects reality (or mark it retired) — **deferred**: out of this checklist agent's file scope (`.agents/reports/**` not owned here). The source report is stale on the `apps/app-shell-next` path throughout and needs an owner pass to re-point to `apps/app-shell-app` and fold in the S1/S3/S6/ST2/ST3/ST5-still-open, ST4-resolved findings above.
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪ — deferred with the row above; not run this pass.
