# Duplicate Site Audit - 2026-06-27

## Scope

Audited site-like roots under:

- `sites/`
- `apps/front-end/Active/`
- `launch/sites/`
- `server-launcher/launch/sites/` (not present)

Comparison ignored generated/dependency directories: `node_modules`, `dist`, `build`, `.astro`, `.next`, `.turbo`, and `coverage`. File equality was checked by SHA-256 over relative paths.

## Findings

### 1. `sites/sites/wa-aas` is accidental duplicate cruft

Status: delete candidate after owner confirmation.

Evidence:

- `sites/sites/wa-aas` is untracked in the current worktree.
- Compared to `sites/wa-aas`: 589 identical files, 37 changed files, 822 files only in `sites/wa-aas`, 0 files only in `sites/sites/wa-aas`.
- Its `libraries` and `services` symlinks are broken from the nested path.
- Existing guardrail notes already flag this path as an accidental nested duplicate excluded from token sync.

Recommended action:

- Remove `sites/sites` after confirming no local-only work needs to be recovered.

### 2. `apps/front-end/Active/wa-aas` duplicates `sites/wa-aas` with drift

Status: decision-gated duplicate/mirror.

Evidence:

- `apps/front-end/Active/` is untracked in the current worktree.
- Compared to `sites/wa-aas`: 1,318 identical files, 48 changed files, 82 files only in `sites/wa-aas`, 1 file only in `apps/front-end/Active/wa-aas`.
- `launch/module-catalog.yml` still names `apps/front-end/Active/wa-aas` as promoted `front-end`.
- `apps/app-shell-app/platform-ops/scripts/config/sites.registry.json` says repo-root `/sites` is canonical as of 2026-06-24 and lists `sites/wa-aas` as the `wa-aas` source.
- `sites/wa-aas/README.md` says `sites/wa-aas/src/app` is canonical; the `apps/front-end/Active/wa-aas/README.md` mirror says the same thing about its own path.

Recommended action:

- Resolve the stale ownership conflict between `launch/module-catalog.yml` and `sites.registry.json`.
- If `sites/wa-aas` is canonical, update remaining `apps/front-end/Active/wa-aas` references before removing the mirror.

### 3. `apps/front-end/Active/yoursolarinfo` duplicates `sites/yoursolarinfo` with material drift

Status: decision-gated duplicate/mirror.

Evidence:

- `apps/front-end/Active/` is untracked in the current worktree.
- Compared to `sites/yoursolarinfo`: 178 identical files, 9 changed files, 114 files only in `sites/yoursolarinfo`, 92 files only in `apps/front-end/Active/yoursolarinfo`.
- `sites.registry.json` lists `sites/yoursolarinfo` as canonical.
- The Creative sync script reads `sites/yoursolarinfo/dist/index.html`, not the `apps/front-end/Active` mirror.

Recommended action:

- Treat `sites/yoursolarinfo` as the likely source of truth.
- Check whether any local scripts still require `apps/front-end/Active/yoursolarinfo` before removing it.

### 4. `apps/front-end/Active/yourhvacinfo` duplicates `sites/yourhvacinfo`

Status: likely removable mirror after reference check.

Evidence:

- `apps/front-end/Active/` is untracked in the current worktree.
- Compared to `sites/yourhvacinfo`: 9 identical files, 2 changed files, 2 files only in `sites/yourhvacinfo`, 0 files only in `apps/front-end/Active/yourhvacinfo`.
- `sites.registry.json` lists `sites/yourhvacinfo` as canonical.

Recommended action:

- Remove the `apps/front-end/Active/yourhvacinfo` mirror after confirming no scripts reference it.

### 5. `launch/sites/leadcarvan` is an empty placeholder

Status: cleanup candidate.

Evidence:

- `launch/sites/leadcarvan` contains only empty directories: `templates/Template - Solar`.
- The canonical Lead Caravan source is `sites/leadcarvan` per `sites.registry.json` and Cloudflare Pages docs under `launch/cloudflare/pages/leadcarvan`.

Recommended action:

- Remove the empty placeholder if no launcher script expects the directory to exist.

## Not duplicates to delete

- `sites/leadcarvan/templates` and `sites/wa-aas/templates` share same-named template directories, but they are not exact duplicate roots. Comparison found 632 identical files, 169 changed files, 546 files only in `leadcarvan`, and 455 files only in `wa-aas`.
- CRM estimator config explicitly treats the Lead Caravan and WA-AAS template trees as parallel sources with reconciled estimator schemas.
- `sites/_starter-template`, `sites/bookwithbenji`, `sites/keystroke-lock`, `sites/oneandonlybenji`, `sites/leadcarvan`, `sites/yoursolarinfo`, `sites/yourhvacinfo`, and `sites/wa-aas` are distinct site roots.

## Cleanup order

1. Remove `sites/sites` first. It has no unique files relative to `sites/wa-aas`, is untracked, and is already flagged as accidental nested cruft.
2. Reconcile ownership docs for `wa-aas`: `launch/module-catalog.yml` vs `sites.registry.json`.
3. If `/sites` remains canonical, clean stale references to `apps/front-end/Active/*`.
4. Remove the `apps/front-end/Active/*` mirrors only after the reference cleanup is complete.
5. Remove `launch/sites/leadcarvan` if launcher scripts do not require the empty placeholder.

## Working-tree note

This audit did not delete or modify candidate site trees. Before cleanup, the current worktree already showed modified files under `sites/wa-aas/templates/**/src/styles/vendor/ds-tokens/`, deleted files under `sites/yoursolarinfo/`, and untracked `apps/front-end/Active/` plus `sites/sites/`.

## Cleanup closeout - 2026-06-27

Follow-on checklist: [duplicate-site-cleanup-checklist-2026-06-27.md](../checklists/duplicate-site-cleanup-checklist-2026-06-27.md)

Final state:

- Removed untracked duplicate cruft: `sites/sites`.
- Removed untracked stale mirrors: `apps/front-end/Active/wa-aas`, `apps/front-end/Active/yoursolarinfo`, and `apps/front-end/Active/yourhvacinfo`.
- Removed the empty untracked placeholder: `launch/sites/leadcarvan`.
- Kept `/sites` as the canonical standalone-site source tree. `sites/wa-aas` owns the WA-AAS standalone public site; `apps/front-end/src/app` remains the tracked compatibility front-end app shell.
- Kept `sites/leadcarvan/templates` and `sites/wa-aas/templates` as intentional parallel template roots, with CRM estimator references still naming both trees.

Verification summary:

- `node scripts/repo/cli.mjs validate` passed with 58 catalog entries.
- `node design_system/scripts/sync-vendored-tokens.mjs --check` passed with 12 canonical template dirs in sync.
- `bun apps/app-shell-app/platform-ops/scripts/quality/script-inventory.mjs --write` refreshed generated script inventory docs, and `--check` passed.
- Targeted removed-path scan now returns only historical cleanup/guardrail docs when generated model-inventory output is excluded.
- Runtime/build proof remains partially blocked: WA-AAS route-contract/type checks need missing local packages, Astro site builds need the `astro` binary, and two broader quality checks fail on unrelated existing repo gaps.
