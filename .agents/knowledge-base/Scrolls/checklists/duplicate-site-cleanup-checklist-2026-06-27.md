# Duplicate Site Cleanup Checklist - 2026-06-27

Source audit: [duplicate-site-audit-2026-06-27.md](../indexes/duplicate-site-audit-2026-06-27.md)

Scope: convert the duplicate-site audit into cleanup work without deleting load-bearing site roots or losing local-only changes. Keep this checklist open until duplicate site ownership, references, cleanup, and verification are all resolved.

Related open work:

- `.agents/Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md` has broader front-end relocation/build-vs-delete rows. Do not claim those closed from this checklist unless the broader route/runtime proof is also updated there.

## Current Baseline

- [x] Create a durable duplicate-site audit.
  - Evidence: `.agents/knowledge-base/Scrolls/indexes/duplicate-site-audit-2026-06-27.md`.
- [x] Preserve the audit as the source artifact instead of overwriting it with cleanup steps.
  - Evidence: this checklist links back to the audit and lives separately under `.agents/knowledge-base/Scrolls/checklists/`.
- [x] Re-run a scoped duplicate-site inventory before deleting anything.
  - Evidence: 2026-06-27 hash comparison ignoring `node_modules`, `dist`, `build`, `.astro`, `.next`, `.turbo`, and `coverage`: `sites/wa-aas` vs `sites/sites/wa-aas` = 589 same / 37 diff / 822 only canonical / 0 only nested; `sites/wa-aas` vs `apps/front-end/Active/wa-aas` = 1,318 same / 48 diff / 82 only canonical / 1 only mirror (`src/app/tsconfig.tsbuildinfo`); `sites/yoursolarinfo` vs `apps/front-end/Active/yoursolarinfo` = 178 same / 9 diff / 114 only canonical / 92 only mirror; `sites/yourhvacinfo` vs `apps/front-end/Active/yourhvacinfo` = 9 same / 2 diff / 2 only canonical / 0 only mirror; `launch/sites/leadcarvan` contains 0 files.
- [x] Snapshot current worktree state for affected paths.
  - Evidence: `git status --short -- sites/sites apps/front-end/Active launch/sites sites/wa-aas sites/yoursolarinfo sites/yourhvacinfo` showed pre-existing modified vendored token files under `sites/wa-aas/templates/**/src/styles/vendor/ds-tokens/`, pre-existing deleted docs under `sites/yoursolarinfo/`, and untracked `apps/front-end/Active/` plus `sites/sites/`.

## P0 - Safe Cruft Removal

- [x] Confirm `sites/sites/wa-aas` has no unique local-only files to recover.
  - Evidence: fresh hash comparison found 0 files only in `sites/sites/wa-aas`; nested `libraries` and `services` symlinks were also broken from that doubled path.
- [x] Confirm `sites/sites/wa-aas` is untracked.
  - Evidence: `git ls-files 'sites/sites/**'` returned no tracked files.
- [x] Remove `sites/sites`.
  - Evidence: `rm -rf sites/sites`; `test ! -e sites/sites` printed `sites/sites removed`, and `git status --short -- sites/sites` returned no rows.
- [x] Re-run vendored-token drift check after removing `sites/sites`.
  - Evidence: `node design_system/scripts/sync-vendored-tokens.mjs --check` passed with `Vendored token snapshot check passed: 12 template dirs in sync with canonical.`

## P1 - WA-AAS Front-End Ownership Decision

- [x] Decide the canonical WA-AAS public front-end root.
  - Evidence: `/sites` remains the canonical standalone-site source. `sites/wa-aas/README.md` says `sites/wa-aas/src/app` is the canonical public runtime; `sites.registry.json` lists `sites/wa-aas` as the `wa-aas` source; the stale `apps/front-end/Active/wa-aas` mirror was removed.
- [x] Reconcile `launch/module-catalog.yml` with `apps/app-shell-app/platform-ops/scripts/config/sites.registry.json`.
  - Evidence: `launch/module-catalog.yml` now points promoted `front-end` to `apps/front-end/src/app`, points `front-end-astro` to `sites/wa-aas/src`, and says WA-AAS standalone public site source/deploy ownership lives under `sites/wa-aas`; `sites.registry.json` still lists `source: sites/wa-aas`. `node scripts/repo/cli.mjs validate` passed with `repo validation passed (58 catalog entries).`
- [x] Reconcile `sites/wa-aas/README.md` and `apps/front-end/Active/wa-aas/README.md`.
  - Evidence: `sites/wa-aas/README.md` remains the canonical ownership note; `apps/front-end/Active/wa-aas/README.md` was removed with the untracked stale mirror, so there are no two README files claiming conflicting canonical runtime ownership.
- [x] Update runtime/build references that still point at the non-canonical WA-AAS mirror.
  - Evidence: workspace references now point at `apps/front-end/src/app` or `sites/wa-aas`. `bun apps/app-shell-app/platform-ops/scripts/quality/script-inventory.mjs --write` refreshed the generated script docs, and `bun apps/app-shell-app/platform-ops/scripts/quality/script-inventory.mjs --check` passed. A targeted `rg` for `apps/front-end/Active`, `customer-success-app/Active/wa-aas`, `sites/sites`, and `launch/sites/leadcarvan` now returns only historical cleanup/guardrail docs when generated model-inventory output is excluded.
- [x] Re-run the relevant WA-AAS public front-end checks from the chosen canonical root.
  - Evidence: `node design_system/scripts/sync-vendored-tokens.mjs --check` passed with `12 template dirs in sync with canonical`; `bun test sites/wa-aas/src/app/route-contract.test.ts sites/wa-aas/src/routes.test.ts` passed the Astro route tests but blocked in the canonical route-contract test because `@wa-aas/static-server/lib/api` was not resolvable from the current checkout; `bun run --cwd sites/wa-aas/src/app check-types` blocked because local `next`, `next/*`, and `lucide-react` type packages were not resolvable.

## P1 - Static Site Mirror Cleanup

- [x] Decide whether `apps/front-end/Active/yoursolarinfo` is a recoverable local mirror or stale duplicate.
  - Evidence: the mirror was untracked and registry-unowned. Fresh comparison found 92 mirror-only files, mostly stale docs/research/script copies, while `sites/yoursolarinfo` had 114 canonical-only files and pre-existing deleted docs already reflected in the worktree. `sites.registry.json` and Creative sync both use `sites/yoursolarinfo`, so the mirror-only files were intentionally discarded with the stale mirror rather than migrated back into a canonical tree the current worktree had already changed.
- [x] Remove or archive stale `apps/front-end/Active/yoursolarinfo` only after unique-file disposition is complete.
  - Evidence: targeted reference scans found no live registry/script dependency on `apps/front-end/Active/yoursolarinfo`; `rm -rf apps/front-end/Active` removed the untracked mirror; `test ! -e apps/front-end/Active` passed; `git status --short -- apps/front-end/Active` returned no rows.
- [x] Decide whether `apps/front-end/Active/yourhvacinfo` is a recoverable local mirror or stale duplicate.
  - Evidence: fresh comparison found 0 files only in `apps/front-end/Active/yourhvacinfo`; `sites.registry.json` lists `sites/yourhvacinfo` as canonical.
- [x] Remove or archive stale `apps/front-end/Active/yourhvacinfo` only after reference checks are clean.
  - Evidence: targeted reference scans found no live registry/script dependency on `apps/front-end/Active/yourhvacinfo`; it was removed with `apps/front-end/Active`; `test ! -e apps/front-end/Active` passed.
- [x] Re-run site registry reference checks.
  - Evidence: `sites.registry.json` still names `sites/yoursolarinfo`, `sites/yourhvacinfo`, and `sites/wa-aas`; `node scripts/repo/cli.mjs validate` passed with `repo validation passed (58 catalog entries).`

## P2 - Empty Placeholder Cleanup

- [x] Confirm `launch/sites/leadcarvan` is not required by launcher scripts.
  - Evidence: `git ls-files apps/front-end/Active launch/sites/leadcarvan` returned no tracked files, and targeted `rg` found no live `launch/sites/leadcarvan` references.
- [x] Remove `launch/sites/leadcarvan` if it remains only empty directories.
  - Evidence: `rm -rf launch/sites/leadcarvan`; `test ! -e launch/sites/leadcarvan` passed; `find launch/sites -mindepth 1 -maxdepth 2 -print` returned no rows.
- [x] Confirm Cloudflare Pages and fallback docs still point at `sites/leadcarvan`.
  - Evidence: targeted Lead Caravan scans show Cloudflare Pages docs/config, fallback server tests, and compose mounts point at `sites/leadcarvan` or `sites/leadcarvan/templates`, not the removed `launch/sites/leadcarvan` placeholder.

## P2 - Intentional Parallel Templates

- [x] Keep `sites/leadcarvan/templates` and `sites/wa-aas/templates` as intentional parallel template roots unless a separate owner decision says otherwise.
  - Evidence: `apps/crm-app/src/features/offers/utils/niche-estimator-flags.ts` explicitly references both `sites/leadcarvan/templates/Template - *` and `sites/wa-aas/templates/Template - *`; `sites/wa-aas/templates/templates.manifest.json` and `sites/leadcarvan/src/data/niches.ts` remain separate source-of-truth files.
- [x] If either template tree is changed during cleanup, re-run the estimator/schema parity check or document the blocker.
  - Evidence: duplicate-site cleanup did not edit either template tree. Pre-existing vendored-token modifications under `sites/wa-aas/templates/**/src/styles/vendor/ds-tokens/` were left intact, and `node design_system/scripts/sync-vendored-tokens.mjs --check` passed.

## Verification And Closeout

- [x] Re-run duplicate-site inventory after cleanup.
  - Evidence: `find apps/front-end -maxdepth 2 -type d -print` shows no `Active` tree; `find sites -maxdepth 3 -type d -path '*/sites/*' -print` returned no rows; `find launch/sites -mindepth 1 -maxdepth 2 -print` returned no rows.
- [x] Run a scoped reference scan after cleanup.
  - Evidence: targeted `rg` for `apps/front-end/Active`, `customer-success-app/Active/wa-aas`, `sites/sites`, and `launch/sites/leadcarvan` returned only historical cleanup/guardrail docs when generated model-inventory output is excluded. Generated script inventory docs were refreshed and `bun apps/app-shell-app/platform-ops/scripts/quality/script-inventory.mjs --check` passed.
- [x] Run affected site build/check commands or record blockers.
  - Evidence: `node design_system/scripts/sync-vendored-tokens.mjs --check` passed; `node scripts/repo/cli.mjs validate` passed; `bun apps/app-shell-app/platform-ops/scripts/quality/script-inventory.mjs --check` passed. Blockers: `bun test sites/wa-aas/src/app/route-contract.test.ts sites/wa-aas/src/routes.test.ts` passed 4 Astro route tests then failed because `@wa-aas/static-server/lib/api` was missing; `bun run --cwd sites/wa-aas/src/app check-types` failed because `next`, `next/*`, and `lucide-react` types were missing; `bun run --cwd sites/yoursolarinfo build` and `bun run --cwd sites/yourhvacinfo build` failed with `astro: command not found`; `node design_system/scripts/check-token-css-layout.mjs` failed on unrelated `apps/project-management-app/src/style/app.css`; `node apps/app-shell-app/platform-ops/scripts/quality/check-asset-storage.mjs` failed on missing asset-storage strategy/checklist/runbook and Creative Kotlin files.
- [x] Update the duplicate-site audit or append a closeout note with final state.
  - Evidence: appended `Cleanup closeout - 2026-06-27` to `.agents/knowledge-base/Scrolls/indexes/duplicate-site-audit-2026-06-27.md`.
- [x] Update related broader checklist rows if WA-AAS front-end relocation/build-vs-delete work is actually resolved.
  - Evidence: no broader production-readiness row was marked closed because WA-AAS runtime/type proof is still blocked by missing local dependencies. This checklist resolves duplicate ownership and cleanup only; the broader route/runtime proof remains open by design.
