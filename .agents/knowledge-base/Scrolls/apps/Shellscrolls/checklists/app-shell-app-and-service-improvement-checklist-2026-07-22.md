# App Shell App + App-Shell Service Improvement Checklist (2026-07-22)

Executable gap-closure items from the [2026-07-22 report](../reports/app-shell-app-and-service-report-2026-07-22.md); lane rationale in the [strategy](../strategies/app-shell-app-and-service-strategy-2026-07-22.md). Mark items `[x]` as they are verified done, not in a batch.

## Lane 1 — Source-of-truth honesty (module-catalog.yml)

- [x] Fix the `notifications` catalog entry to point at `services/App-Shell/notifications` (currently `services/notifications`, which does not exist); update the stale path in `services/App-Shell/notifications/README.md` in the same change. (Done 2026-07-22; `rg services/notifications` returns nothing.)
- [x] Add a `module-catalog.yml` entry for `services/App-Shell/model-management` (owner + status), or record a deliberate exclusion note where the catalog documents scope. (Added id `app-shell-model-management`, platform-backend, experimental.)
- [x] Resolve the double-mapping of `services/App-Shell/platform/app-registry`: ids `app-registry-platform` (platform-ui) and `security-platform` (platform-security) both point at the same path — pick a primary owner or split the path. (app-registry-platform marked primary owner of the path; security-platform's notes scoped to the two policy JSON files.)
- [x] Run `bun run memory:refresh` after catalog edits so `.agents/MEMORY.md` reflects them. (Run 2026-07-22; stale sandbox-apps metadata rows also dropped out.)

## Lane 2 — Broken / misleading artifacts

- [x] Fix `services/App-Shell/shell-visible-services.test.ts`: relocate so its `./App-Shell/...` / `./tech/...` imports resolve, and drop or replace the imports whose targets don't exist (`App-Shell/organizations/src`, `App-Shell/webhooks/src`). Verify with `bun test services/App-Shell/shell-visible-services.test.ts` (or its new path). (Rewired to relative imports into `libraries/platform/control-plane-services/src/*` — the facades all functions moved to; `bun test` 4/4 pass.)
- [x] Remove the empty `services/App-Shell/db/` placeholder or drop a README pointing at the real migration root `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/`. (README added.)
- [x] Decide the fate of `services/App-Shell/experience/` (mirror of canonical `services/experience/experience-service`): delete the mirror or add an ADR/README explaining why both exist. (Finding reversed on close inspection: `services/experience/` did not exist; the untracked tree under App-Shell WAS the real `chat.gateway.experience.*` source that chat-gateway's srcDir `../../experience/experience-service` and its tracked tests expect. Moved it to `services/experience/experience-service`.)
- [x] Resolve `services/App-Shell/model-management/package.json.real` vs `package.json` — keep one, delete or document the shadow. (Documented in new `model-management/README.md`: `.real` is the deliberately-parked npm-workspaces manifest from c76f526c4.)

## Lane 3 — sandbox-apps residue sweep (`wa-aas-sandbox-ownership-move` skill)

- [x] Remove the `sandbox-apps/` transitional-surface line from `apps/app-shell-app/README.md:18`. (Row now notes the removal instead of listing the dir.)
- [x] Clean "Referenced path does not exist" `sandbox-apps` entries from `apps/app-shell-app/platform-ops/scripts/quality/app-service-boundary-baseline.json` (regenerate via its owning script, don't hand-edit). (Done 2026-07-26; regenerated with `bun --no-install apps/app-shell-app/platform-ops/scripts/quality/check-app-service-boundaries.mjs --write-baseline apps/app-shell-app/platform-ops/scripts/quality/app-service-boundary-baseline.json`; direct guard then passed with `status=pass`, `unapprovedViolationCount=0`, and baseline `violationCount=1363`; JSON scan found `sandboxAppsHits=0`.)
- [x] Regenerate `apps/app-shell-app/model-inventory/out/model-inventory.json` so stale `sandbox-apps/admin-dashboard/...` package roots disappear. (`bun run inventory:models`; 0 refs remain.)
- [x] Drop dead `sandbox-apps` ignore-list entries from `platform-ops/scripts/quality/{check-scripts.mjs,script-inventory.mjs,check-handrolled-components.mjs,check-handrolled-buttons.mjs,report-ds-handrolled.mjs}`. (Removed dead path entries `apps/app-shell-app/sandbox-apps` + `apps/tech-app/sandbox-apps`; kept `apps/chat-app/sandbox-apps` (still exists) and generic dirname ignores in the handrolled scripts (still guard chat-app); `node --check` passed. Also cleaned 3 dead regexes found in `model-inventory/src/audit-design-tokenization.ts`.)
- [x] Update `apps/app-shell-app/contracts/sandbox/src/index.test.ts` assertions that still reference `roadmap/sandbox-apps/...` source paths; re-run `bun test contracts/sandbox`. (Sample path now `apps/app-shell-app/src/sandbox/src/example`; 1/1 pass.)
- [x] Delete the now-empty `apps/app-shell-app/sandbox-apps/` directory once nothing references it (`rg -l "sandbox-apps" apps/app-shell-app` returns only deliberate mentions). (Directory was already gone; remaining mentions are deliberate: historical provenance in `src/sandbox/src/lib/prototype-library-index.ts` + README/STRUCTURE_OWNERSHIP notes + live chat-app ignores.)

## Lane 4 — Gate promotion (manual → CI)

- [x] Wire `bun run quality:shell` into CI for the shell branch family; needs a CI-workflow owner decision (human-gated). (Resolved by verification, not wiring: it was ALREADY live — `.github/workflows/ci.yml` "Boundary policy gates" step runs `bun run repo:run quality:shell` on every PR. The "manual-only" claim was doc drift.)
- [x] Wire the "P2" structure gates from `apps/app-shell-app/README.md` (`check:repo-structure`, `node design_system/scripts/check-app-component-boundaries.mjs`, ui-kit drift + `check-types` in `design_system/base/mirrored-components`, app-local `check-types`/`build`) into CI or a pre-merge hook. (Also already live: "Repository structure", "Mirrored component drift gate" (`check:ui-drift` includes `check:ui-boundaries`), and "Full typecheck" cover all but the full app build, which runs changed-scope via "Changed build checks". README section rewritten to match.)
- [x] Update the 🟢/🟡/🔴 flags in `.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md` (and `CODE-QUALITY-AND-CI.md` if touched) in the same change as any wiring (`update-guardrail-flag` skill). (Status table now 🟢 for five gates, 🟡 changed-scope for the app build; Verified 2026-07-22 header added. No wiring changed, so CODE-QUALITY-AND-CI.md untouched.)
- [x] Schedule or explicitly re-defer the backend `CapabilityRegistry` projection leg of `check-registry-drift.mjs` ("Phase 3/4" known-gap in `services/App-Shell/app-shell-guards/README.md`). (Explicitly re-deferred 2026-07-22 in that README — no Phase 3/4 owner scheduled yet.)

## Lane 5 — Docs & tree hygiene

- [x] Create `apps/app-shell-app/STRUCTURE_OWNERSHIP.md` (the README cites it twice) or repoint the README at the real ownership source. (Created with per-directory owner table + removed-surfaces note.)
- [x] Add a top-level `services/App-Shell/README.md` with the subdir map (per the [index](../indexes/APP_SHELL_APP_AND_SERVICE_INDEX_2026-07-22.md)) and a pointer to the real migration root. (Created; also added `services/App-Shell/db/README.md` and `model-management/README.md`.)
- [x] Stop tracking build clutter at the app root: `.next-build.log`, `.next-build-exit`, `tsconfig*.tsbuildinfo`, stray `mnt/` — gitignore or remove. (`.next-build.log`/`*.tsbuildinfo` were already ignored; untracked `.next-build-exit` (`git rm --cached`) and added `**/.next-build-exit` to `.gitignore`; deleted stray `mnt/` (6 orphan `.nft.json` build traces). Also removed a stray EMPTY `apps/app-shell-app/.git/` dir that was silently breaking repo-root detection in platform-ops scripts, plus the phantom `apps/app-shell-app/apps/` tree it caused.)
- [x] Fix Shellscrolls README app path (`apps/app-shell-next` → `apps/app-shell-app`) and create the declared `indexes/` folder. (Done with this doc set, 2026-07-22.)

## Verification per lane

```bash
bun run quality:shell && bun run quality:app-shell-data
cd apps/app-shell-app/src/app && bun run check-types && bun test
rg -l "sandbox-apps" apps/app-shell-app          # residue scan
rg -n "services/notifications" module-catalog.yml # should return nothing after Lane 1
```
