# App Shell Completion Priority Checklist - 2026-08-03

Purpose: route the remaining App Shell completion work into priorities without
mixing agent-closeable work with human/provider/deploy blockers.

This is a derived execution map, not the source of truth for individual rows.
Close rows in the owning checklist first, then update
[shell.final.md](shell.final.md). Human blockers are deliberately grouped in
P3; do not use P3 rows to block agent-closeable P0/P1/P2 burn-down.

## Source Baseline

- Master rollup: [shell.final.md](shell.final.md)
- Human blocker rollup: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md)
- Frontend owner: `apps/app-shell-app`
- Backend owner: `services/App-Shell/app-shell`
- Current master count: 95 files, 1582/3117 checked, 1535 open.
- Planning convention: P0-P2 are agent/code-closeable unless a row explicitly
  depends on a P3 owner decision or external environment. P3 rows need a human
  decision, credentials, provider account, deployed HTTPS host, production
  control plane, or manual first-user evidence.

## P0 - Agent-Closeable Release Spine

These are the non-human blockers that must be closed first to make the App Shell
release lane trustworthy. Some rows may still require a local/integrated runtime,
but they do not require public credentials or manual first-user evidence.

- [x] P0-01: Repair the checklist machinery before broad burn-down. **CLOSED
  2026-08-03** — all three clauses met; both the fix and the replacement landed.
  Source: [shell.final.md](shell.final.md), [APP_LOADING_EXPERIENCE_CHECKLIST.md](APP_LOADING_EXPERIENCE_CHECKLIST.md).
  Done when `checklists:refresh` no longer hangs or the accepted direct-count
  replacement is scripted, documented, and repeatable; the 40 hidden table-cell
  checkbox rows in `app-shell-next.md` and `sandbox.md` are normalized or
  explicitly excluded; source checklist totals can be re-derived without manual
  guesswork.
  - **Clause 1 — hang fixed.** `bun run checklists:refresh:dry-run` now **exits 0
    in 128s** (was exit 124 at 600s). Root cause was NOT `index.js`: it was an
    unbounded search in `checklist-refresh/src/verify.js`. `which rg` exits 1 on
    this host (`rg` is only a shell function, not a binary), so
    `resolveTermSearchTool()` fell back to `grep` and ran **one full-repo
    `grep -r` per search term, sequentially**. Caught live: a `grep -r … --
    notifications <repo root>` child in `D` state while bun sat idle (0.8s user
    CPU over 120s wall — which also rules out regex backtracking). One full-repo
    grep alone does not finish in 100s on this WSL2 bind mount. Control
    experiment `CHECKLIST_VERIFY_TERM_TIMEOUT_MS=1` → exit 0 in 243s, isolating
    the search as the sole cause. Fix: batched single-pass search, a lazily
    started global budget (`CHECKLIST_VERIFY_SEARCH_BUDGET_MS`, default 90s),
    SIGTERM→SIGKILL escalation with a guarded `finish()` so a child parked in
    uninterruptible I/O can no longer leave an unsettled promise, and graceful
    degradation to counts-only. Separately, `collectRows` was re-walking and
    re-parsing ~1015 markdown files 9+ times per run; memoising it cut the full
    run from >420s to ~130s.
  - **Clause 2 — direct-count replacement scripted and documented.** New
    `checklist-refresh/src/count.js` (277 lines) + README, wired as root
    `checklists:count` / `checklists:count:json`. Determinism proven: two
    `--json` runs byte-identical (32,192 bytes). Totals **match the generator
    exactly** rather than merely by construction — generator scoped index gives
    `app-shell-next.md | 15 | 5 | 75.0%`, `checklists:count` gives `15 / 20 done
    (75%), 5 open`; same for `sandbox.md`; `game.md` cross-check confirms table
    cells are excluded from generator totals (20 counted, not 22).
  - **Clause 3 — hidden rows resolved: exactly 40, as predicted.**
    `app-shell-next.md` **36** (27 `[x]` / 9 `[ ]`), `sandbox.md` **4** (3 `[x]` /
    1 `[ ]`) — all in the `| Done |` column of the `## CSS File Inventory`
    tables. Resolved by **documented exclusion**, not normalization: these cells
    are a derived per-file inventory restating their own row's Raw
    Colors/Units/Effects/Typography columns, not independent tasks. Promoting
    them would inflate `app-shell-next.md` from 20 to 56 counted rows without
    adding one unit of work, and would import two `⚠ STALE ORPHAN ROW` entries
    plus one known-false open row into the lane's headline numbers. Each file now
    carries a machine-readable marker
    (`<!-- checklist-count:table-cell-rows excluded=36 done=27 open=9 verified=2026-08-03 -->`)
    and `checklists:count --table-cells` lists every one with `file:line`, so
    they are no longer invisible.
  - Tests: `checklist-refresh` suite 5 pass / 0 fail; `smoke` exit 0 in 10s.
  - **Follow-up, not a blocker:** with no real `rg` binary on `PATH`, whole-repo
    code-evidence verification cannot complete within any sane budget on this
    bind mount, so refresh runs are **counts-only** and will not auto-archive or
    auto-demote. Installing a real `rg` binary restores it (47s vs grep's >100s).
    This is now printed on stderr and documented rather than failing silently.
  - **Residue for other lanes:** the Shellscrolls lane has **43** table-cell rows
    total; the 3 outside this lane's ownership are in `front-end.md` (1) and
    `game.md` (2) and want the same treatment.
- [x] P0-02: Reconcile stale path assumptions from `apps/app-shell-next` to the
  current `apps/app-shell-app` ownership. **CLOSED 2026-08-03.** All three
  dispositions the row allows were applied across the full 19-file scope: live
  claims re-pointed (with the target verified to exist before re-pointing),
  historical evidence rewritten as explicitly historical with its original date
  preserved, and stale references retired. Docs-only; zero code impact.
  **Final state:** 8 files edited, 7 verified as already correctly reconciled by
  earlier passes, 2 archival snapshots (`.previous.md`, `.pre-merge.md`)
  deliberately excluded — `shell.final.md:337` itself rules the `.previous`
  snapshot out of the RYG count, and rewriting history inside an archival
  snapshot would be wrong. The 2 orchestrator-owned files were checked and need no
  change: their mentions are links to
  `tool/landing-page-design-system-inventory/.../app-shell-next.md`, a file that
  genuinely still carries that name, plus reconciliation prose.
  **100 occurrences deliberately remain** and must NOT be "fixed": dated
  historical evidence bracketed with reconciliation banners, references to the
  one genuinely-still-named file, and the explanatory prose itself. Removing them
  would destroy the provenance this row exists to preserve.
  Two real drifts were found and corrected as a side effect: `libraries/platform/ui`
  → `apps/app-shell-app/platform/ui` (verified via `readlink -f`), and
  `design_system/base/checklists/...` → `design_system/checklists/...` (the `base/`
  segment was dropped in a rename).
  Verified no row was accidentally flipped or bullet-syntax broken:
  `checklists:count` totals identical pre/post-edit on every file
  (`current-source/` and `src/app/` mirrors both still `14/22 done, 8 open`,
  matching `shell.final.md`'s tracked snapshot exactly).
  Original scoping notes retained below for provenance.
  Source: [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md),
  [APP_SHELL_NEXT_WORKING_CHECKLIST.md](APP_SHELL_NEXT_WORKING_CHECKLIST.md),
  [user-profile-page-benchmark-checklist.md](user-profile-page-benchmark-checklist.md).
  Done when historical `apps/app-shell-next` rows are either rerun against
  `apps/app-shell-app`, rewritten as historical evidence, or retired as stale.
  - **The path does not exist.** `ls apps/` returns `app-shell-app` and no
    `app-shell-next`. Confirmed independently by three lanes.
  - **Zero live source references.** `git grep -n "app-shell-next" -- apps
    services launch scripts libraries env` finds no live source path — only three
    deliberate backward-compat *string* aliases for the renamed telemetry app id
    (`PlatformEventCatalog.kt:104`, its generator mirror, and the test that locks
    the alias). Those are correct and must NOT be "fixed".
  - **All nine test files** cited by historical `apps/app-shell-next/...` evidence
    exist 1:1 under `apps/app-shell-app/...`, so the historical evidence is
    re-pointable rather than lost.
  - **Remaining scope is exactly 416 occurrences across 19 checklist files**
    (measured by `grep -ro 'apps/app-shell-next' <Shellscrolls lane>`). The only
    non-checklist hits are generated index artifacts
    (`CHECKLIST_RYG_INDEX.json`, `scrolls-search-index.json`,
    `scrolls-task-index.json`, `scrolls-manifest.json`) plus stale copies inside
    `.claude/worktrees/*` — all of which regenerate from the checklists, so they
    resolve themselves once the source rows are fixed. **Do not hand-edit them.**
  - **Closed in-file this session:** `APP_SHELL_FINISH_WORKING_CHECKLIST.md`
    (rows re-pointed, P0-02 declared closed for that file) and
    `user-profile-page-benchmark-checklist.md` (rows 53, 57 re-pointed to
    `apps/app-shell-app/src/app/profile/page.tsx` → `ProfilePage.tsx`; not
    retired, because the underlying claims were live and only the path string was
    stale).
  - **Still open:** the other 17 files, notably `GAP_COVERAGE_CHECKLIST.md`,
    `app-shell-app-and-service-improvement-checklist-2026-07-22.md`,
    `projects-url-gap-checklist-2026-06-03.md`, and the `.previous`/`.pre-merge`
    snapshots (which are archival — decide whether they are in scope at all
    before rewriting history in them).
  - **Warning against the obvious shortcut:** do not blanket `sed` all 416
    occurrences. Rows recording what was *historically* verified against
    `apps/app-shell-next` should be rewritten as dated historical evidence, not
    silently relabelled as if they had been run against `apps/app-shell-app`.
- [x] P0-03: Review the current dirty App Shell component delta before runtime
  proof. **CLOSED 2026-08-03 — reviewed, tested, and the one outstanding fix
  applied. Verdict: KEEP.**
  Source: [shell.final.md](shell.final.md).
  Done when `apps/app-shell-app/src/app/components/LaunchpadToolsSection.tsx`
  is reviewed, tested or reverted by owner intent, and no release proof relies on
  unreviewed local changes.
  - **The diff is not merely safe — it is REQUIRED by a committed test.**
    `apps/app-shell-app/src/app/components/tools/tool-catalog.test.ts:143` asserts
    the file's source contains `"isToolVisibleForRuntime"`. Reverting it would
    turn that test red. That is the strongest form of "keep".
  - The one open item from the review (a pending Biome formatting fix the
    reviewing lane was blocked from applying) is now **applied**: purely
    indentation/wrapping of a `.filter(` call, semantically neutral.
    `biome check` on the file → **clean, no findings**, and
    `bun test ./components/tools/tool-catalog.test.ts` → **11 pass / 0 fail,
    2315 expect()** after the change.
  - **This row's premise was stale and is corrected.** It assumed a single-file
    dirty delta. The working tree actually began this session with **3891
    modified paths**, of which **936** are under `apps/app-shell-app`. That
    baseline was captured to `scratchpad/baseline-git-status.txt` before any swarm
    edit, so swarm output stays attributable — and it earned its keep: it later
    showed that a −379/+78 diff on `ToolsPage.tsx`, which read as a rogue rewrite,
    was overwhelmingly pre-existing work rather than a lane's doing.
  - "No release proof relies on unreviewed local changes" is satisfied for this
    file specifically. It is NOT a claim about the other 935 modified App Shell
    paths, which were never in this row's scope.
- [ ] P0-04: Rebuild and prove the local integrated App Shell target from this
  checkout before any browser/runtime row is closed.
  Source: [shell.final.md](shell.final.md),
  [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md),
  [APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md](APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md).
  Done when mount provenance, build freshness, App Shell listener, backend
  listener, route-state proxy, and local runtime URL catalog are recorded for
  the exact checkout.
- [ ] P0-05: Restore the current App Shell quality baseline.
  Source: [shell.final.md](shell.final.md), [apps/app-shell-app README](../../../../../../apps/app-shell-app/README.md).
  Done when the smallest current checks pass or have source-scoped blockers:
  `bun run quality:shell`, `cd apps/app-shell-app/src/app && bun run check-types`,
  `bun run check:repo-structure`, `bun run quality:app-shell-data --json`, and
  focused App Shell package tests from `apps/app-shell-app/src/app`.
  **Command correction 2026-08-03:** this row previously named
  `bun run shell:check-types`, which **does not exist** — `grep -c
  'shell:check-types' package.json` → `0`; the real script is `check-types` in
  `apps/app-shell-app/src/app/package.json:26`. Any prior pass that reported this
  row's typecheck as green did not run a typecheck.
  **Baseline measured 2026-08-03** (full detail in the run log below):
  `quality:shell` FAILS exit 134 at step 2/6; sub-checks
  boundaries/manifest/registry PASS, `quality:shell-cross-app` OOMs at both 4GB
  and 8GB heap (real script defect, see P0-05a), `quality:shell-css` and
  `quality:shell-routes` fail on one shared root cause (see P0-05b);
  `check-types` FAILS exit 2 (2 errors);
  **`check:repo-structure` RESOLVED 2026-08-03 — it terminates and exits 1. It is
  SLOW, not broken.** Run on a quiet host (load ~20) it completed in roughly 10
  minutes and returned real findings: `tracked-whitespace-path` violations for
  files under `tool/XX.&5. Creative Management - Plugin - Video/` (paths
  containing spaces and `&`). These are **pre-existing vendored prototype
  directories**, the same family as the `apps/creative-app/XX.&4. Creative
  Manager Plugin - Figma` tree flagged in the P0-08 audit; nothing added this
  session sits on such a path.
  **Why four lanes reported it differently, and which reading to trust:** three
  lanes killed it at 400s/900s/1800s and recorded SIGTERM (their own kill, not a
  script fault); one lane reported exit 0. The exit-0 reading is unreliable — it
  came from a `| tail` pipeline, so it captured *`tail`'s* exit code rather than
  the script's, a trap another lane explicitly called out. The verdict above used
  `${PIPESTATUS[0]}` and is the one to trust.
  While it runs it sits in state `D`/`Dl` (uninterruptible disk sleep) having
  burned only ~38s of CPU over 8+ minutes — blocked on I/O, not computing, which
  matches the diagnosed cause: `collectLocalGeneratedArtifactDrift`
  (`check-repo-structure.mjs:98-141`) does a full recursive `readdirSync` of the
  repo over a WSL bind mount. Same defect class as P0-01's generator hang: an
  unbounded full-repo walk. Worth bounding or scoping to `git ls-files` dirs, but
  it is a performance defect, not a correctness one — and **do not budget under
  ~10 quiet minutes for it**; `quality:app-shell-data --json`
  `ok:false`, 5/24 checks failing (registry-policy state, not a code defect);
  focused package tests 369 pass / 18 fail / 8 errors across 387 tests.
- [x] P0-05a: `quality:shell-cross-app` OOM — **ROOT-CAUSED AND FIXED 2026-08-03**
  by the P1-07 lane. The cross-app boundary guard had been silently
  **non-functional**, so cross-app enforcement was not running at all.
  - **Root cause, pinned to one line.** `summarizeLine()` in
    `services/App-Shell/app-shell-guards/check-cross-app-dependencies.mjs`
    normalized the **entire line for every match** before slicing to 500 chars:
    `line.trim().replace(/\s+/g, " ").slice(0, 500)`.
    `apps/project-management-app/public/scrolls-task-index.json` is a single
    **9,958,370-byte line** (confirmed: `wc -c` 9958370, `awk END{NR}` = 1 line)
    containing 2,420 `apps/<x>-app/` mentions → roughly **24 GB transient
    allocation**. Isolated by running the exported
    `findCrossAppDependencyFindings` against that one file, which OOM'd even at a
    3 GB cap. Fixed by bounding the source window before normalizing; the same
    input now completes in **235 ms at 66 MB RSS**.
  - Also added `isIgnoredGeneratedPath()` + a generated-output prefix list, and 3
    regression tests (`check-cross-app-dependencies.test.mjs` → 8 pass / 0 fail,
    4015 expects) — including one asserting a multi-MB single-line JSON stays
    bounded, so this cannot silently regress.
  - **Orchestrator correction — an earlier version of this row was wrong and is
    retracted.** I recorded that the OOM was "intermittent" and that "contention
    ruled out" did not hold, on the strength of my own `quality:shell` run
    exiting 1 rather than 134. That inference was invalid: the guard file was
    fixed at **12:16:47** and my run finished at **12:46:59**, so I was measuring
    the already-fixed guard and comparing it against the pre-fix observation. The
    original P0-05 quality-lane finding was correct — the OOM was real,
    deterministic, and caused by the line above, not by host memory pressure. The
    lesson worth keeping: in a concurrent swarm, a "contradicting" measurement may
    simply be measuring a different artifact; check mtimes before concluding
    non-determinism.
- [x] P0-05a-1: **CLOSED 2026-08-03 — `bun run quality:shell` now exits 0, all 6
  steps green.** Independently re-verified by the orchestrator: `CHAIN_EXIT=0`
  (boundaries 10 / cross-app 24 / manifest 13 apps / CSS / routes + redirects /
  registry), and `bun test services/App-Shell/app-shell-guards` → **27 pass / 0
  fail, 4048 expect() across 16 files**.
  - **Fixed by narrowing the guard, NOT by baselining** — all 20 findings were
    legitimate declarative metadata, zero genuine violations.
    `shouldInspectLine()` was inspecting *every line of every `.json`* under
    `apps/**`, and ownership registries are made of paths:
    `contracts/desktop/data-ownership.json:17` naming
    `apps/desktop/src/database/schema.ts` as `contractOwner` **is that file's
    entire purpose**. Three of the hits weren't even module specifiers — they were
    the CLI string `bun run --cwd apps/game-app/src/app check-types`. One more was
    an English-prose artifact: the T1 evidence-table row tripped
    `dependencyLinePattern` only because its sentence contains the word "from",
    while the T6 row in the same file carrying the identical link was never
    flagged.
  - New `isResolutionConfigJson()`: JSON is inspected line-by-line only when it is
    a module-resolution config (`tsconfig*.json`, `jsconfig*.json`,
    `package.json`); all other JSON goes through the same keyword filter as source.
    `dependencyLinePattern` deliberately left unchanged — tightening its loose
    `from` keyword would have lost real `{ from: "../other-app/src/x" }` build
    configs and `} from "…";` import continuations.
  - **Loss quantified by full set-diff, not asserted:** disallowed findings
    196 → 24; **172 removed, all `.json`, 0 non-JSON lost, 0 added.**
  - **Adversarial proof with a negative control** — this is what makes the
    narrowing trustworthy. Four probes injected outside sandbox/test/migration
    paths: a relative import, a build-config `from`, and a `tsconfig.json` `paths`
    alias were all caught (3 unapproved, exit 1) — including the resolution-config
    JSON class the narrowing deliberately kept. The fourth probe, a non-config
    JSON with a bare `"path"` string, was correctly **not** flagged. That negative
    control proves the change lost exactly what was intended and nothing else.
    Probe removed → exit 0, `git status` clean, no residue.
  - Baseline regenerated 460 → 24, decomposed: **−284 already-stale** debt fixed
    by earlier work (256 of the old entries were `src/sandbox/**.tsx`, vs 1 today),
    −154 baselined JSON metadata, −18 of the unapproved, **+2** new (1 unique
    key). Subset-proved against the old baseline, and regenerated *before* the
    adversarial probe was injected, never with it present.
  - **Intentional, stated loss:** a bare cross-app path string inside a
    *non-config* JSON is no longer reported. Anything creating a real resolution
    edge still is. Known limitation to widen deliberately later: the allowlist is
    by basename, so a future resolution-config JSON under another name (e.g.
    shadcn `components.json` `aliases`) would escape inspection. No current
    findings of that shape.
  - Also corrected stale documentation that claimed impossible evidence:
    `.agents/knowledge-base/guardrails/ARCHITECTURE-AND-BOUNDARIES.md` cited "1274
    cross-app baseline violations" and a green local `quality:shell` proof that
    could not have happened while the guard was OOM'ing with no output.
  - ⚠️ `cross-app-dependency-baseline.json` is a **tracked** file regenerated
    against a tree with 3891 modified paths. Direction is safe — over-strict,
    never over-permissive: if other lanes' work is reverted, previously-known debt
    reappears as a **failure**, not a silent pass.
- [ ] P0-05a-4: Repo-wide `<Button>` migration — `bun run check:handrolled-buttons`
  fails and cannot be fixed from App Shell alone. The script fails if **any** app's
  count increases: chat-app +69, app-shell-app +27, project-management-app +27,
  desktop +6, game-app +1. The app-shell-app +27 is **not concentrated** — spread
  across 15+ files (top offenders +5 each: `CompanySettingsPanel.tsx`,
  `ToolWorkbenchPage.tsx`, `ShellNotificationCenter.tsx`), all from other lanes'
  uncommitted in-flight work, so migrating now would collide with live editors.
  Needs its own cross-app migration lane. **Do not resolve by re-baselining** —
  that is the same move this whole item rejected.
- [ ] P0-05a-2: Genuine cross-app peer violations found during the P1-07 audit
  (remediation belongs to the tech-app and creative-app lanes, not App Shell):
  `apps/tech-app/tech_components/MiscModal.tsx:10` and `:11`,
  `apps/creative-app/browser-smoke/BuilderPublicParity.browser-entry.tsx:10`,
  and `apps/tech-app/src/app/sidebar-model.test.ts:2` — the last is **not
  guard-catchable**, because `isTestFile()` early-returns on `*.test.*`.
  Separately, the `@wa-aas/ui-kit/apps/*` alias is itself a hole:
  `apps/chat-app/tsconfig.json:128-130` maps it to `../*`, i.e. any sibling app,
  disguised as a design-system specifier. 96 imports currently use it; all 96
  resolve to `apps/app-shell-app/shell_components/chart`, so nothing is abusing
  it today — but nothing prevents it either.
- [ ] P0-05a-3: `boundaries.yml`'s peer rule is vacuous.
  `node scripts/quality/check-boundaries-stale.mjs` reports
  `[STALE] subapps-cannot-import-each-other — from apps/subapps/*/** (0 matches)`
  because **`apps/subapps/` does not exist**. The real peer boundary
  (`apps/<x>-app` ⊥ `apps/<y>-app`) is enforced only by the app-shell guard and
  never by `boundaries.yml`. 4 of 6 rules in that file are stale. Note this
  contradicts the repo CLAUDE.md's stated boundary
  ("`apps/subapps/*/**` must not import other subapps directly"), which describes
  a path that no longer exists.
- [x] P0-05b: Fix the `apps/tech-app` CSS entrypoint ownership violation.
  **CLOSED 2026-08-03 — fix applied and verified by re-running both guards.**
  Fix: `apps/tech-app/src/app/layout.next.tsx:3` now imports
  `@wa-aas/app-shell/style/tech/index.css` via the package specifier like every
  peer app, and the redundant deep relative `@import` was removed from
  `apps/tech-app/src/style/index.css:2` (replaced with a comment explaining why
  it must not come back). Resolution verified before editing:
  `libraries/platform/app-shell` is a symlink to
  `apps/app-shell-app/platform/app-shell`, the guard's `packageStylesRoot` is
  `libraries/platform/app-shell/src/style`, the package export map declares
  `"./style/*": "./src/style/*"`, the target file exists, and
  `apps/tech-app/src/app/package.json:28` already depends on
  `@wa-aas/app-shell: workspace:*`.
  Verification (re-run after the fix):
  - `bun run quality:shell-routes` → **PASSES** outright. "App shell route
    generation guard passed. Checked 11 manifest apps… Known baseline: 3
    violation(s)." plus "Top-level compatibility redirect guard passed." Was 1
    unapproved violation before.
  - `bun run quality:shell-css` → unapproved violations **2 → 1**. The tech-app
    violation is gone; the sole remainder is unrelated
    (`libraries/platform/app-shell/src/style/sandbox is not a manifest-owned
    style directory`), now assigned to the P1-01 components/DS lane.
- [ ] P0-05c: Resolve the orphaned `libraries/platform/app-shell/src/style/sandbox`
  style directory — the last unapproved `quality:shell-css` violation.
  There is no `sandbox` app id in
  `libraries/platform/app-shell/src/manifest/subapps.json`, so the directory is
  unowned by the manifest. Resolution options: add the manifest entry, move the
  directory to its real owner, or approve it into the guard baseline. Assigned to
  the P1-01 lane. **Do not resolve by deleting it** without first proving nothing
  imports it. Done when `quality:shell-css` reports 0 unapproved violations.
  Source: P0-05 baseline run 2026-08-03.
  `apps/tech-app/src/app/layout.next.tsx:3` imports `../style/index.css`, which
  reaches the shell stylesheet only via a deep relative `@import`
  (`apps/tech-app/src/style/index.css:2` → `../../../app-shell-app/platform/app-shell/src/style/tech/index.css`),
  while the manifest (`libraries/platform/app-shell/src/manifest/subapps.json:378`)
  declares `@wa-aas/app-shell/style/tech/index.css`. Every peer app imports the
  package specifier directly (`apps/chat-app` layout.next.tsx:3,
  `apps/crm-app`:3, `apps/product-app`:3). This single mismatch is the root cause
  of the unapproved violations in BOTH `quality:shell-css` and
  `quality:shell-routes`. Done when tech-app imports the package specifier like
  its peers and both guards return to their approved baselines.
- [ ] P0-06: Make the authenticated runtime data gate pass on the integrated
  local target.
  Source: [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md),
  [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md).
  Done when session, profile, onboarding activity, app domains, Chat, CRM,
  Projects overview/summary/tasks/state, disabled app redirects, degraded
  states, and first-action activity are proven through the shell path with an
  authenticated session.
- [ ] P0-07: Prove entitlement, direct URL denial, and cross-tenant denial in an
  integrated runtime.
  Source: [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md),
  [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md),
  [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md).
  Done when route-level proxy denial, backend object/API denial, disabled app
  denial, unpaid/suspended/inactive/unentitled denial, and cross-organization or
  cross-workspace non-leakage are all covered by tests plus runtime readback.
- [ ] P0-08: Keep App Shell as the only auth, session, onboarding, billing, and
  app-registry owner. **AUDITED 2026-08-03 — 4 violations found, 1 fixed, 3 open.
  Not closed.**
  Source: [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md),
  [APP_SHELL_NEXT_WORKING_CHECKLIST.md](APP_SHELL_NEXT_WORKING_CHECKLIST.md).
  Done when downstream apps have no parallel login, checkout, billing portal,
  subscription, or entitlement system, and Projects consumes shell session,
  onboarding, registry, and permission claims instead of owning them.
  - **Absence proof (the strong half):** `find apps -name 'route.ts' | grep -v
    app-shell-app | wc -l` → **0**. No non-shell app owns a single API route
    handler, so no parallel login, checkout, webhook, session, or billing
    *endpoint* exists anywhere outside App Shell.
  - **V1 — parallel login, OPEN.**
    `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/AuthScreen.tsx:13`
    is an email+password form (`// Mock login - in production, this would
    validate with Supabase`, `:20`) gating the surface at `.../src/app/App.tsx:9`.
    It matches the root workspace glob `apps/*/*/src/app` and has its own `next
    dev`/`next build`. Registered only as a vendored prototype
    (`scripts/tools/generate-prototype-library-index.mjs:37`); no `launch/`
    planner references it. Not fixed — needs an owner decision on whether the
    vendored prototype stays in the workspace at all.
  - **V2 — divergent entitlement resolution, FIXED.** Chat's
    `ACTIVE_BILLING_ACCESS_STATUSES` was `{active, trial, trialing, workspace,
    verified}` against App Shell's `{active, trialing, grace, comped}`. Real
    consequence: a `grace` or `comped` workspace was **entitled by App Shell but
    denied paid-channel sends by Chat**, while Chat's *second* evaluator
    (`features/billing/gate.ts:199`) passed the same session as `ready` — two
    Chat-local evaluators disagreeing with each other AND with the owner. Fixed
    by introducing a canonical
    `apps/app-shell-app/platform/static-server/src/entitlements.ts` with
    provider-alias normalization (`trial`→`trialing`, `past-due`→`past_due`,
    `cancelled`→`canceled`); shell, Chat, and launchpad blockers now all delegate
    to it. Verified: `bun test src/entitlements.test.ts` → **9 pass / 56
    expect()**; Chat suite → 40 pass across 5 files.
  - **V3 — hand-mirrored plan catalog, OPEN.** `apps/chat-app/src/features/billing/plans.ts:39-110`
    mirrors `apps/app-shell-app/src/lib/products.ts:24-48`. Prices match exactly
    today (2_900/29_000, 9_900/99_000, 29_900/299_000 cents vs $29/$290,
    $99/$990, $299/$2990) but **nothing enforces it**. Not fixed: Chat adds a
    `free` tier and usage limits App Shell does not model — product decision.
  - **V4 — stub surfaces on shell-owned paths, OPEN.**
    `apps/front-end/src/app/PublicRoute.tsx:23-33` claims `/login`, `/checkout`,
    `/checkout/success`, `/cart` and renders title-only placeholders;
    `next.config.ts` redirects only `/workspace`, `/tools/*` and app prefixes
    back to the shell. No auth/checkout *logic* (so it passes the literal test)
    but it is a dead end on shell-owned routes.
  - **Cleared as compliant, with the negatives recorded:** chat's
    `api/backend/proxy.ts` (forwarding facade — forwards shell cookies, never
    mints), `chat-app/src/features/billing/page.ts:68-76` (all 7 actions →
    `APP_SHELL_BILLING_ACTION_HREFS`), `creative-app/src/app/billing-scope.ts:1-6`,
    `product-app/src/app/route-registry.ts:608-612`, finance/legal stripe hits
    (tenant's-customers product data, not our billing), `project-management-app/**`.
  - **Registry gap closed:** `services/App-Shell/platform/app-registry/permissions.yml`
    held **zero** of the tenancy/membership/billing claims the backend actually
    mints (`.../access/AccessModels.kt:74-86`) and gates on
    (`OrganizationBillingService.kt:625`). 16 permission ids added, each traced to
    a real minting or gating site — none invented.
    `check-permission-catalog.mjs` → passed for 58 required entries, exit 0.
  - **Behaviour widening, deliberately disclosed:** routing shell's
    `hasProjectsPlanEntitlement` through the canonical predicate applies the
    aliases, so `accessStatus: "trial"` now grants Projects entitlement where it
    previously did not. Shell was the outlier (Chat and `checklist-blockers.ts`
    both already accepted it) and no pre-existing test covered the case; it is
    now pinned by `entitlements.test.ts`.
- [ ] P0-08a: No payment-provider webhook receiver exists anywhere.
  Found during the P0-08 audit 2026-08-03:
  `grep -rn 'fun.*[Ww]ebhook' services/App-Shell/.../billing/` → **no matches**;
  the provider directories contain only `checkout/route.ts`. This is real missing
  implementation work, NOT a P3 credential blocker — the receiver, signature
  verification, and idempotency handling can all be built and tested locally
  against fixtures. Provider credentials (P3-06) are only needed to prove it
  end-to-end against a live provider.
- [ ] P0-09: Finish App Shell auth/session/onboarding proof against current
  source and local runtime.
  Source: [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md),
  [onboarding-completeness-checklist-2026-06-03.md](onboarding-completeness-checklist-2026-06-03.md).
  Done when create account/sign in/reset/resend/verify/MFA/sign out, safe return
  URLs, verified-email policy, MFA/fresh-auth policy, onboarding resume, org and
  workspace creation/join, launchpad return, and selected-workspace routing have
  current source tests plus local runtime proof where applicable.
- [ ] P0-10: Finish activation, first-action, team invite, and support/admin
  onboarding state work.
  Source: [onboarding-completeness-checklist-2026-06-03.md](onboarding-completeness-checklist-2026-06-03.md),
  [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md).
  Done when first-action events use one backend source, launchpad/admin/support
  read the same source, invite emails prefill Team flows, seat/permission
  blockers surface in follow-up, and unit/browser tests cover deferred,
  profile-completed, activated, reset, resume, and mobile paths.
- [ ] P0-11: Finish profile/account page baseline for current App Shell paths.
  Source: [user-profile-page-benchmark-checklist.md](user-profile-page-benchmark-checklist.md).
  Done when account identity, verification, session visibility, MFA, destructive
  account states, preferences, org/workspace/role context, integrations, billing
  ownership, validation, save/error/loading/degraded states, and remediation
  links are implemented or explicitly split into a post-v0.1 row.
- [ ] P0-12: Finish local App Shell checkout/entitlement code paths for the
  selected v0.1 policy without requiring provider proof.
  Source: [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md),
  [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md).
  Done when the admin-granted path or checkout-visible path is implemented
  consistently in pricing/cart/checkout/success/order helpers, registry claims,
  session entitlement claims, billing settings, and backend tests. Provider
  credentials and public payment evidence remain P3.
- [ ] P0-13: Finish Projects production-feature integration behind App Shell.
  Source: [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md).
  Done when Projects permissions catalog, cross-tenant tests, migrations,
  create/edit/archive/favorite/status/owner/budget/timeline persistence, task
  CRUD, schedule/workload/time/team/GitHub/automation/operations behavior, live
  or hidden route decisions, realtime workspace identity, and 401/403/404/409/429
  error states are proven without standalone Projects auth/billing.
- [ ] P0-14: Finish visible app data truth for the v0.1 shell app set.
  Source: [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md),
  [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md).
  Done when Chat, CRM, and Projects either use real backend data through App
  Shell or show explicit unavailable/degraded states; non-v0.1 apps stay disabled
  or admin-gated until their backend state is proven.
- [ ] P0-15: Finish CRM App Shell real-data or unavailable-state proof.
  Source: [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md).
  Done when CRM core boot, contacts, companies, documents, document detail,
  enrichment, automation, signing paths, APIs, and browser-visible routes are
  proven with authenticated App Shell runtime and database evidence, or hidden
  with explicit unavailable copy.
- [ ] P0-16: Finish Projects workflow-depth runtime proof.
  Source: [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md),
  [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md).
  Done when service-run artifact resolution, GitHub sync/action with
  `projects.github.enabled=true`, Scrolls approvals, and one real delivery
  workflow round trip are proven beyond seeded or mocked state.
- [ ] P0-17: Finish mock/seed/lab/offline leakage guardrails.
  Source: [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md),
  [APP_LOADING_EXPERIENCE_CHECKLIST.md](APP_LOADING_EXPERIENCE_CHECKLIST.md).
  Done when all production-user flows either use backend data or clearly label
  draft/offline/degraded states, and local/dev-only query/cookie lab modes cannot
  activate on non-loopback production hosts.
- [ ] P0-18: Finish App Shell loading experience source and browser proof for
  protected routes.
  Source: [APP_LOADING_EXPERIENCE_CHECKLIST.md](APP_LOADING_EXPERIENCE_CHECKLIST.md),
  [APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md](APP_LOADING_EXPERIENCE_STRATEGY_EXECUTION_CHECKLIST_2026-06-30.md).
  Done when desktop/mobile screenshots and route-exit proof exist for Chat, CRM,
  Projects, Success, Finance, Creative, Product, Legal, Sandbox, Tech, and Game;
  no route stays blank; denied/unpaid/admin/unsupported states do not look like
  product loading; slow/stalled/retry/offline behavior is proven.
- [ ] P0-19: Finish loading accessibility, layout, motion, and copy honesty.
  Source: [APP_LOADING_EXPERIENCE_CHECKLIST.md](APP_LOADING_EXPERIENCE_CHECKLIST.md).
  Done when loaders reserve stable dimensions, avoid overflow, respect
  reduced-motion and forced-colors, expose readable status semantics, do not trap
  focus, do not look like clickable controls, and copy does not claim live data
  for mock/seed/read-model/lab/offline states.
- [x] P0-20: Add the loading registry and loader audit gates. **CLOSED
  2026-08-03 — built, wired, and adversarially verified by the orchestrator.**
  Source: [APP_LOADING_EXPERIENCE_CHECKLIST.md](APP_LOADING_EXPERIENCE_CHECKLIST.md).
  Done when a machine-readable app loading registry exists and guards fail when
  protected apps lack `src/app/loading.tsx`, bypass `WorkspaceSubAppLoading`, or
  bypass shared App Shell route-loading components.
  - **Registry:** `scripts/repo/app-loading-registry.json` — 13 surfaces (the 11
    protected apps P0-18 names, plus `app-shell-app` and `front-end`), each with
    `appId`, `basePath`, `packageDir`, `appLoadingFile`, `routeLoadingFile`,
    `owner`, `offlinePolicy`, `maturity`.
  - **Guard:** `scripts/repo/check-app-loading-registry.mjs`, wired as
    `bun run check:app-loading-registry`.
  - **Positive run:** `✓ App loading registry gate passed (13 surfaces checked:
    chat, crm, projects, success, finance, creative, product, legal, sandbox,
    tech, game, app-shell-app, front-end)`.
  - **Negative run — this is the part that makes the gate meaningful.** A gate
    that only ever passes proves nothing, so the orchestrator deliberately broke
    one registry entry (pointed `chat`'s `routeLoadingFile` at a nonexistent
    file) and re-ran it. Result: `✗ App loading registry gate failed: - chat
    (/chat, owner: messaging-team): missing route-level loader at
    apps/chat-app/chat_components/__DOES_NOT_EXIST__.tsx` / `1 registry entrie(s)
    failed; 12 passed`, exit 1. The registry was then restored from a scratchpad
    backup and confirmed byte-identical by `diff`, and the positive run re-passed.
    The gate demonstrably fails closed on a real bypass.
  - Note: the guard deliberately overlaps the pre-existing
    `check-app-loaders.mjs` at the app level rather than replacing it.
- [ ] P0-21: Finish security and accessibility source proof that does not need
  public signoff.
  Source: [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md),
  [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md).
  Done when no-store/token stripping/referrer/log safety, password-manager
  fields, focus/status/error/mobile behavior, secure cookie, CORS, CSRF, proxy
  origin, backend origin, request origin, and forwarded-header behavior are
  covered locally. Public/security reviewer signoff remains P3.
- [ ] P0-22: Finish observability/support/rollback implementation evidence that
  is code-testable locally.
  Source: [APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md](../../../../../Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md),
  [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md).
  Done when structured events, redaction, alert definitions, support lookup, and
  rollback runbook tests are current in `apps/app-shell-app`/`services/App-Shell`.
  Live alert wiring and rollback rehearsal remain P3.
- [ ] P0-23: Sweep all mechanical verifier rows before assigning bespoke agents.
  **LARGELY CLOSED 2026-08-03 — and the sweep proved the verifier rows were
  mostly LYING, which is the important part.**
  Source: [shell.final.md](shell.final.md) row-composition section.
  Done when the deterministic path/token existence checks are scripted and run
  over the open `Recheck verifier ...` rows, with residue split into true source
  fixes, runtime proof rows, or retired stale references.
  - **The headline result: 180 "Recheck verifier Missing" rows in
    `.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md`
    were ALL false positives.** Root cause was a link-depth mismatch, not missing
    files: the checklist had been relocated from a depth-3 location
    (`design_system/checklists/`) to a depth-5 Scrolls location without updating
    its `../../../` prefixes, so every relative path resolved to nothing. A
    deterministic script resolved and confirmed **all 180 paths exist on disk**
    (6 spot-checked independently). File went **189/370 → 370/370**.
  - **Why this matters beyond one file:** a "verifier says missing" row reads like
    a real gap and invites an agent to go build something that already exists.
    180 of them in a single file means the mechanical-sweep step in this item was
    not optional busywork — skipping it would have sent bespoke agents chasing
    phantom work. Any remaining `Recheck verifier ...` rows elsewhere should be
    re-resolved the same way (resolve the path from the checklist's CURRENT
    location) before anyone treats them as findings.
  - Other mechanical sweeps completed in the same pass:
    `app-shell-navigation-classification-checklist-2026-07-16.md` 17/18 → **18/18**;
    `tool/landing-page-design-system-inventory/.../app-shell-next.md` 5/6 → **6/6**;
    `APP_SHELL_COMPONENTS_CHECKLIST_2026-07-23.md` retired wholesale as a
    word-for-word duplicate re-generation of the file above;
    `by-source/.../app-tokenization/apps/app-shell-next.md` retired wholesale —
    every path is under the deleted `apps/app-shell-next/`, with the live
    successor confirmed via `bun run index:app-tokenization:check`.
  - **Residue, honestly split:** ~41 bespoke architecture rows in
    `by-source/.agents/agents/APP_SHELL_FRONTEND_HUB_CHECKLIST.md` are real
    feature work, not verifier noise, and stay open. Four large files were
    explicitly deferred rather than half-swept
    (`APP_SHELL_APP_MULTI_AGENT_REVIEW_...` 57 open, `..._STRUCTURE_PLAN_...` 49,
    `..._SHELL_UI_...` 33, `..._COLOR_TOKEN_CLEANUP_...` 31 — one row of which
    alone cites 16,410 findings across 593 files).
  - **Durability warning:** several swept files are untracked or gitignored
    (`.gitignore:252` matches `.agents/Scrolls/`), including the 370/370
    components file and the whole `tool/landing-page-design-system-inventory/`
    tree. Those edits will not survive `git clean` or a fresh checkout unless
    deliberately `git add -f`'d. Nothing was staged.
- [ ] P0-24: Burn down current P0 owner checklists to either complete or explicit
  P3-blocked status.
  Source: [shell.final.md](shell.final.md) P0 table.
  Done when the open rows in data, finish-working, next-working, v0.1 production
  user, loading, onboarding, profile, production feature, and Auto-Meet parent
  checklists are either closed in source or linked to P3.

## P1 - Agent-Closeable Bulk Completion

P1 rows are not first-spine blockers, but they still need to close before the
App Shell master can be green without hiding real work.

- [ ] P1-01: Reconcile App Shell component and design-system mirrors.
  Source: [app-shell-components.md](app-shell-components.md),
  [APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md](APP_SHELL_DS_GAP_CLOSURE_2026-07-11.md),
  [COMPONENT_STATE_COVERAGE_CHECKLIST.md](COMPONENT_STATE_COVERAGE_CHECKLIST.md),
  generated design-system checklists linked from [shell.final.md](shell.final.md).
  Done when source component rows, generated mirrors, UI-kit drift checks, token
  gaps, state coverage, and duplicate component rows agree.
- [ ] P1-02: Finish App Shell page audits and lint backlog.
  Source: [APP_SHELL_NEXT_WORKING_CHECKLIST.md](APP_SHELL_NEXT_WORKING_CHECKLIST.md),
  [app-shell-next.md](app-shell-next.md).
  Done when remaining page audit rows, Biome warnings, a11y button types,
  non-null assertions, `!important`, array-index keys, ARIA misuse, and
  controller browser smoke are resolved or explicitly deferred.
- [ ] P1-03: Finish ToolShell design-system migration for App Shell-owned tools.
  Source: [tool-shell-design-system-migration-2026-07-30.md](tool-shell-design-system-migration-2026-07-30.md).
  Done when the tools catalog and sandbox tool pages either compose the approved
  ToolShell architecture or have owner-approved exceptions; replacements exist
  before old UI is deleted or redirected.
- [ ] P1-04: Finish builder/workflow and canvas-stack App Shell tool rows.
  Source: [app-shell-builders-workflows-checklist-2026-07-10.md](app-shell-builders-workflows-checklist-2026-07-10.md),
  [tools/workflow-builder/canvas-stack-implementation-checklist.md](tools/workflow-builder/canvas-stack-implementation-checklist.md).
  Done when builder surfaces are routed to the correct owner, backend save/run
  contracts are used where required, and sandbox-only builders are labeled or
  gated.
- [ ] P1-05: Triage and close backend hydration shards.
  Source: backend-hydration shard checklists linked from [shell.final.md](shell.final.md).
  Done when each open shard row is classified as backend-data, explicit
  unavailable, N/A, retired, or port-candidate with owner follow-up, and no
  app-shell:sandbox-tools route presents fixture success as production data.
- [ ] P1-06: Close global generated/report-shaped App Shell checklists.
  Source: generated/global and report-shaped rows linked from [shell.final.md](shell.final.md).
  Done when each report is re-read, live rows are implemented or moved to owner
  checklists, obsolete rows are marked `[RETIRED]`/`[N/A]`, and generated outputs
  are refreshed through their owner scripts rather than hand-edited.
- [ ] P1-07: Finish chat/app-shell intent and tool routing rows.
  Source: [chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md](../../../../../Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md).
  Done when shell-owned command routing, Chat-owned intent behavior, and
  cross-app/tool boundaries are enforced without direct app-to-app coupling.
- [ ] P1-08: Finish App Shell motion implementation.
  Source: [app-shell-motion-implementation-checklist-2026-07-31.md](../../../../../Scrolls/checklists/app-shell-motion-implementation-checklist-2026-07-31.md).
  Done when motion is scoped, reduced-motion aware, non-blocking, and verified
  across shell routes without creating layout or accessibility regressions.
- [x] P1-09: Finish Experience service move tail. **CLOSED 2026-08-03 — 3/3
  assigned rows closed with the full five-part evidence the row demands (source,
  catalog, ownership, build, guard). No code changes were needed: the catalog
  (`module-catalog.yml:251-256`) and ownership (`launch/ownership.yml:11`) were
  already correct, which was itself the finding.**
  - source: 33 `.kt` at `services/App-Shell/experience-service`, `services/experience`
    gone, `rg` finds no stale copy anywhere.
  - **Corrected stale prior evidence:** the 2026-07-30 row cited
    `./gradlew :app-shell:compileKotlin --dry-run`, but `settings.gradle.kts` shows
    `:app-shell` is a *separate subproject* while experience is a srcDir on the
    **root** project (`services/chat/chat-gateway/build.gradle.kts:229`) — so that
    command never touched the moved code. Correct target `:compileKotlin --dry-run`
    resolves clean.
  - guard: `check-app-shell-boundaries.mjs` exit 0; no `apps/**` importer;
    `launch/boundaries.yml` names neither path.
  - **Follow-up opened by that lane, tracked separately below as P1-09a** — it is a
    genuine discovery, not an unfinished move row.
- [ ] P1-09a: `services/App-Shell/experience-service` is **untracked in git and not
  ignored** (`git check-ignore` exits 1; `--untracked-files=all` expands to 33 `??`
  entries), while `services/chat/chat-gateway/build.gradle.kts:229` points a compile
  srcDir at it. Every peer srcDir is tracked (creative 97 files, crm 174, legal 11,
  product 15; experience 0), and neither the old nor the new path has git history —
  so this predates the move. It matters because **a fresh clone would not have the
  directory the build compiles from.** Deliberately not `git add`ed: whether it
  should be committed or is intentionally local is unverified and is an owner call.
  Source: [experience-service-app-shell-move-2026-07-30.md](../../../../../Scrolls/checklists/experience-service-app-shell-move-2026-07-30.md).
  Done when the remaining move rows have source, catalog, ownership, build, and
  guard evidence.
- [ ] P1-10: Finish Auto-Meet local architecture that does not require provider
  accounts.
  Source: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md),
  [tools/auto-meet](tools/auto-meet).
  Done when local contracts, safe fallback states, CRM writeback shape,
  confirmation steps, consent gates, route day builder interfaces, map/list UI,
  and post-meeting workflow scaffolds exist. Provider credentials remain P3.

## P2 - Non-Blocking Product Polish And Later Expansion

P2 rows can wait until P0/P1 are either complete or explicitly blocked. They
should not be used to delay the agent-closeable release spine.

- [ ] P2-01: Expand post-v0.1 browser/device smoke coverage beyond the first
  app set.
  Source: [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md).
- [ ] P2-02: Add first-week activation dashboards, D1/D7 retention, welcome and
  recovery messaging, lifecycle scoring, and richer route-latency dashboards.
  Source: [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md),
  [onboarding-completeness-checklist-2026-06-03.md](onboarding-completeness-checklist-2026-06-03.md).
- [ ] P2-03: Add guided first-task templates, role/goal/workspace-aware
  onboarding, self-serve workspace migration guidance, and production-safe demo
  workspaces.
  Source: [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md).
- [ ] P2-04: Expand profile/account benchmark improvements that are not needed
  for the first production-user path after P0 profile basics are complete.
  Source: [user-profile-page-benchmark-checklist.md](user-profile-page-benchmark-checklist.md).
- [ ] P2-05: Complete cross-app reference rows that are not part of the v0.1
  first-user path.
  Source: [cross-app/projects-url-gap-checklist-2026-06-03.md](cross-app/projects-url-gap-checklist-2026-06-03.md),
  current-source mirrors linked from [shell.final.md](shell.final.md).

## P3 - Human, Provider, Deploy, And Manual Blockers

P3 rows are intentionally excluded from P0/P1/P2 agent burn-down. They need an
owner decision, external credential, provider account, deployed public host,
production/staging control plane, or manual first-user evidence. Close the
source checklist row named by each blocker, not this derived map.

- [ ] P3-01: Populate and validate production/staging secret stores.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B0,
  [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md),
  [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md).
  Includes app/API hosts, origins, database, SSH, Caddy, auth, webhook, provider,
  integration, rotation entries, env contract decisions, and no frontend exposure
  of backend/provider secrets.
- [ ] P3-02: Stand up the public HTTPS App Shell host and deploy controls.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B1.
  Includes real hostnames, production approval rules, process supervision,
  health checks, rollback commands, clean production build reruns, and redeploying
  App Shell to pick up proxy fixes.
- [ ] P3-03: Confirm account-security policy decisions and public proof.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B2,
  [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md).
  Includes verified-email enforcement, MFA opt-in/required behavior, and
  fresh-auth/step-up approval for account-security changes.
- [ ] P3-04: Confirm onboarding/workspace semantics.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B3.
  Includes approving the workspace picker set and proving onboarding returns to
  Launchpad in integrated smoke.
- [ ] P3-05: Confirm the first-user app set and entitlement path.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B4,
  [APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md](APP_SHELL_V0_1_PRODUCTION_USER_CHECKLIST.md).
  Includes approving the app set, deciding promote/park/delete for sandbox
  automation surfaces, and confirming whether Legal remains disabled.
- [ ] P3-06: Obtain checkout, billing, and payment-provider evidence.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B5,
  [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md).
  Includes sandbox credentials, pricing, checkout, order lookup, checkout
  success, billing state, customer portal or provider-managed billing handoff,
  webhook signatures, idempotency, replay tolerance, failures, cancellations,
  restoration, unpaid, suspended, and provider/backend entitlement updates.
- [ ] P3-07: Provide deployed-shell backend runtime evidence.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B6.
  Includes `/backend/session/check`, `/backend/profile`, auth flows, app proxy,
  mock/seed/lab/unavailable states, real backend data, proxy origin, backend
  origin, request origin, cookie, CORS, CSRF, and forwarded headers across local,
  staging, and production.
- [ ] P3-08: Sign off observability, support lookup, and rollback in the live
  environment.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B7.
  Includes redacted structured logging, live alerts, support lookup for user/org/
  workspace/entitlement/onboarding/activation, and rollback rehearsal for shell,
  backend, routing/proxy config, and bad entitlement state.
- [ ] P3-09: Run the manual first-user smoke on the public host.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B8,
  [APP_SHELL_FINISH_WORKING_CHECKLIST.md](APP_SHELL_FINISH_WORKING_CHECKLIST.md).
  Includes tester identity, environment, build SHA, route map, app set,
  browser/device, screenshots, request IDs, logs, backend state, auth,
  onboarding, entitlement, app entry, refresh, deep link, back/forward, sign out,
  sign back in, and negative direct URL cases.
- [ ] P3-10: Complete security and accessibility review signoff.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B9.
  Includes token-bearing pages, no-store behavior, analytics/log/referrer token
  safety, password-manager behavior, mobile layout, focus handling, status
  messages, and auth-page accessibility.
- [ ] P3-11: Provide the integrated shell e2e target for public plus subapp
  surfaces.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B10.
  Includes `playwright.app-shell.config.ts` target setup with App Shell proxy,
  public front-end routes, subapp surfaces, port reuse control, and stale-build
  guard.
- [ ] P3-12: Choose Auto-Meet providers and obtain required credentials.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B11,
  [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md),
  [tools/auto-meet](tools/auto-meet).
  Includes geocoding, calendar free/busy, route matrix, map provider, outreach
  consent, SMS/email/phone/social compliance, and keeping provider secrets out
  of App Shell code.
- [ ] P3-13: Make small content, tone, tooltip, and app-scope decisions that
  unblock implementation.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B12,
  [APP_LOADING_EXPERIENCE_CHECKLIST.md](APP_LOADING_EXPERIENCE_CHECKLIST.md).
  Includes loading tone selectors for Success/Legal/Product, deeper Legal
  loading profiles, Creative loading copy maturity, secret-safe loading copy, and
  post-purchase tooltip policy.
- [ ] P3-14: Decide mock-vs-real ownership for control-plane and workspace-ui
  data layers.
  Source: [HUMAN_SHELL_BLOCKERS.md](../../../../../blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md) B13.
  Includes deciding whether hardcoded in-memory control-plane contracts and the
  workspace-ui data layer are implemented for production or gated/labeled as demo.
- [ ] P3-15: Prove staging/production Projects deployment specifics.
  Source: [APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md](APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md).
  Includes server-capable Next runtime, clean and representative staging
  migrations, public URL env, auth secrets, payment provider keys, email provider
  DNS/credentials, Postgres backups/restore/replay access, staging e2e, provider
  replay tests, and production acceptance on HTTPS.

## 2026-08-03 Swarm Burn-Down Results

A 22-lane parallel burn-down ran on 2026-08-03. Each lane held **exclusive
ownership of its source checklist file** so concurrent agents could not clobber
each other's markdown, and every lane ran under one rule: a row flips to `[x]`
only with a citation (`file:line`, command output, or a passing test name);
blocked rows stay open annotated with their specific P3 id; retired rows get
`[RETIRED]`/`[N/A]` and never `[x]`.

### Measured row movement (per-file, counted before and after)

| Checklist | Open before → after | Done before → after |
| --- | ---: | ---: |
| user-profile-page-benchmark | 37 → 4 | 0 → 33 |
| APP_LOADING_EXPERIENCE | 59 → 29 | 19 → 49 |
| chat-intent-and-tool-routing | 113 → 86 | 75 → 107 |
| DATA_FULLY_WORKING_GAP_CLOSURE | ~46 → 36 | ~53 → 71 |
| APP_SHELL_PRODUCTION_FEATURE | 65 → 57 | 13 → 24 |
| V0_1_PRODUCTION_USER | 59 → 53 | 48 → 54 |
| onboarding-completeness | 25 → 19 | 55 → 61 |
| FINISH_WORKING | 24 → 23 | 38 → 40 |
| AUTO_MEET (parent + 10 shards) | 103 → 50 | — → 53 flipped |
| experience-service-move | 3 → 0 (+1 new) | 9 → 12 |
| tool-shell-ds-migration | 37 → 35 | 18 → 20 |
| app-shell-motion | 14 → 7 | 0 → 7 |

Whole-lane totals via the new `checklists:count`: Shellscrolls **908/1952 done
(47%), 1044 open across 55 files**; table-cell rows (excluded from the counted
total) 33/43.

### 2026-08-04 mock→live wiring wave (5 apps) — the blocker is DATA, not code

Owner decided "enable all the apps"; five apps sat at `maturity.status: "mock"`.
Five lanes investigated. **Headline: all five are already wired to real
Postgres-backed backends. Not one needs backend work built. `maturity: mock` was
masking a data-provenance problem plus two access-control gaps.**

**The manifest was lying about two of them.** `product` and `tech` both declared
`backendOwner: "none"`. False: `services/product/product-service` has 43 Kotlin
files / 25 repositories, `services/tech/tech-service` has 28 / 14, both are
registered Gradle subprojects (`settings.gradle.kts:23-26`), and their routes
answer **401** (exists, auth-gated) not 404. Both corrected to `"mixed"`.
The orchestrator initially mis-scoped these as "build a backend from scratch" —
checking `settings.gradle.kts` first would have avoided that.

| App | Wiring | Real blocker |
| --- | --- | --- |
| customer-success | 22 routes / 16 tables, all 20 mutations behind rendered dialogs | **0 rows in all 16 `success_*` tables repo-wide.** Also: `test@test.com` lacks `customer-success:write`, so it cannot seed via UI |
| product | Every `/backend/product` route consumed via `fetchBackendData` | Data exists but **in other orgs** (544 seasonal-offer rows under another owner); test org has 0 |
| legal | All 7 pages trace to real `LegalOverviewResponse` fields | **Bootstrap-seed data only** — see below |
| game | Reads real & per-tenant | **No role grants `game:play`/`game:write`/`game:admin`** anywhere |
| tech | Partly; `/backend/tech/servers` genuinely live | Fabricated data under a real-data banner — see below |

**The most instructive result: `legal` flipped to `live`, was challenged, and
reverted itself on evidence.** The lane flipped the manifest, broke
`subapps-data-mode.test.ts`, was asked to substantiate or roll back, then ran the
SQL: every one of the 19 `legal_*` tables holds **1-3 rows, all in a single
organization**, matching row-for-row the deterministic UUIDs
(`00000000-...-0000000002XX`) in
`apps/legal-app/schema_legal/postgres/3008_legal_030_legal_bootstrap_seed.sql`.
So `GET /backend/legal` returning 200 with **non-empty** collections was still not
live data — it was one seed script. It reverted all four edits; test back to 2/2.
**Keep this as the standard: a 200 with rows is not proof. Check row counts, org
diversity, and whether the UUIDs match a seed file.** CRM earns `live` because its
data is a genuine Airtable import at a different order of magnitude.

- [ ] DATA-01: `success_*` tables are empty repo-wide. Needs a seeding/backfill or
  data-origin decision. Blocks `success` → live.
- [ ] DATA-02: `product_*` rows exist only in orgs we lack credentials for. Needs
  either credentials for an org with rows, or seeding into the test org.
- [ ] DATA-03: `legal_*` holds bootstrap-seed rows only (1 org). Needs real usage
  or an import comparable to CRM's.
- [ ] RBAC-01: **No role bundle grants `game:play`/`game:write`/`game:admin`** —
  verified, `grep -c` in `AccessModels.kt` returns **0**, and `GameAccessPolicy`
  does not consult `isPlatformAdministrator()` either. Every mutating Game action
  (Run, Create title, Publish, Take control) **403s for every user including org
  owner/admin** — proven end to end with CSRF solved. Sits directly beside the
  role-scoping change made 2026-08-03; same owner decision.
- [ ] HONESTY-01: **`TokenManagementPage` seeds 90 days of `Math.random()` LLM
  cost/usage data into `localStorage` and renders it beneath a banner reading
  "Tech data loaded from app-shell-postgres"** — fabricated numbers under an
  explicit provenance claim. A disclosure notice was added but the finding is
  **NOT closed**: `TechPromotedRouteDataBoundary.tsx:17-81` still asserts Postgres
  provenance for a page that reads zero backend rows. The banner conflates
  "backend reachable" with "this page's content is real". Four sibling pages
  (`AutomationRulesPage`, `DatasetsPage`, `EventsManager`,
  `IntegrationManagerPage`) carried fixtures dressed with liveness cues — named
  people, "3 hours ago", fake masked API keys and costs — now disclosed.
- [ ] HONESTY-02: **`EngineGameView` silently fell back to a local client-only
  physics loop rendering through the identical `<canvas>`** when a live session
  failed — visually indistinguishable from real server output, failure reason
  swallowed. Fixed with an honest `role="status"` banner. Worth noting as the most
  deceptive shape seen: not mislabelled data, but a *simulation impersonating live
  output*.
- [ ] CRASH-01: **Kotlin DTO constructor defaults are omitted from JSON entirely.**
  A field like `warnings: List<String> = emptyList()` serializes as an **absent
  key**, so `GET /backend/game/sessions` returns literally `{}`, not
  `{"sessions":[]}` — confirmed independently by the orchestrator. Any frontend
  doing `.length`/`.map` on such a field throws on the **successful-but-empty**
  path, the case least likely to be exercised in testing. One live instance fixed
  (`App.tsx:490`); `product` survived only by defensive `?? []` in
  `contract.ts:73-85`. **A repo-wide guard sweep is warranted** — this is a crash
  class, not a one-off.

### Final gate status (orchestrator sweep, end of pass 2026-08-03)

Re-run after all lanes finished, so this supersedes any individual lane's
mid-session reading:

| Gate | Result |
| --- | --- |
| `check:app-loading-registry` | **PASS** (13 surfaces) — new this session, and adversarially proven to fail closed |
| `quality:shell-css` | **PASS** — was 2 unapproved violations at session start |
| `quality:shell-routes` | **PASS** — was 1 unapproved violation at session start |
| `quality:shell-registry` | **PASS** |
| `quality:shell-manifest` | **PASS** |
| `quality:app-style-contracts` | **PASS** (11 apps) |
| `check:component-coverage` | **PASS** 57/57 |
| `check-permission-catalog` | **PASS** — 58 required entries |
| `:app-shell:compileKotlin` | **BUILD SUCCESSFUL** 22m 17s |
| `checklist-refresh` suite | **11 pass / 0 fail** (was 5; `count.test.js` added and wired into the package `test` script) |
| `checklists:refresh:dry-run` | **exit 0 in 128s** — was a 600s hang |
| `quality:shell` (full chain) | **FAILS** at `quality:shell-cross-app`, exit 1, 20 real findings — see P0-05a-1 |
| `check:repo-structure` | **exit 1** — terminates in ~10 quiet minutes; pre-existing whitespace-path violations in vendored `tool/XX.&…` dirs |
| `check-handrolled-buttons` | **FAILS** — cross-app regression (chat +69, app-shell +27, PM +27, desktop +6, game +1); needs a migration lane |
| `:chat-gateway:compileTestKotlin` | **Main sources COMPILE — the CRM `loadEvents` fix is verified.** Task-level failure is pre-existing and unrelated: all **7** errors are in `chat/gateway/crm/paymentlinks/CrmPaymentLinkReconciliationTest.kt`, **0** name any file this session touched. That the task ran at all proves `:kspKotlin` and `:compileKotlin` (main, which contains the fix) both succeeded. |

**Why that test file's failure is not ours** (checked, not assumed): it is
**untracked** (`??`), its mtime is **2026-08-02 07:14** — the day before this
session — and it references `RecordingPlatformEventPublisher` /
`testPlatformEventService`, which live in
`services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/` — the
**`:app-shell` subproject's** test source set, not the root chat-gateway's. A
root-project test cannot see another module's test sources, so the file was
structurally broken when written. Fixing it means either moving the test into
`:app-shell` or promoting the helper into a shared test fixture — a separate
lane's call, and it currently blocks `:chat-gateway:compileTestKotlin` for
everyone.
**Consequence for the new CRM test:** `CrmDocumentsListReadRepositoryTest.kt`
drew zero errors, but Kotlin compiles a test source set as a unit, so its own
compilation is *not* independently proven while a sibling file fails. Resolve the
pre-existing breakage above, then re-run to execute it.

### P0-FIXTURES: test personas now exist — CLOSED 2026-08-03

The single biggest blocker of the first wave is gone. Three separate lanes had
stalled on "the only obtainable session is a platform admin."

- [x] **Standard non-admin persona** — `fixture.standard@wa-aas.test`,
  `globalRole: user`, plan `pro` / access `active`, with an **explicit narrowed
  `permissions_json`** holding only `app.chat.access` of the nine app claims.
- [x] **Pre-onboarding persona** — `fixture.preonboarding@wa-aas.test`, paid and
  billing-ready but parked at `onboarding_status='new'`.
- [x] **Playwright auth-state setup** —
  `apps/app-shell-app/platform-ops/scripts/testing/playwright.app-shell-auth.config.ts`
  + `scripts/e2e/app-shell-auth.setup.ts`. Verified: 34 fixture tests pass,
  11 passed / 4 skipped / 0 failed on the Playwright run.
- Reset is re-running the seeder (proved: a second run printed `(reset)` and
  flipped the entitlement). A Kotlin reset endpoint was deliberately NOT built —
  it would have been unprovable without a container rebuild, and a script adds
  zero production-reachable surface.
- **Production safety, two guards, and the honest reasoning behind them:**
  `assertLocalOnlyTarget` (loopback URL + allowlisted container + no prod/staging
  env var) is **not sufficient alone** — run *on* a prod host, `--base-url
  http://127.0.0.1:3000` is loopback and the compose service could also be named
  `wa-aas-postgres`, leaving only env vars that an ad-hoc shell often lacks. So
  `assertDevDatabase` was added: the target DB must contain
  `DevAdminAccountService`'s own marker row, which exists only where the server
  permitted itself to create it (`DevAdminAccountService.kt:37-44`). The lane
  flagged that it nearly shipped the weaker claim.

**The denial proof** (this is what the fixtures exist for):
`GET /backend/crm/admin/permissions` → admin **200**, standard **403
FORBIDDEN**. `GET /api/registry` with `effectiveEnabled` identical → admin
`grantedAppIds [chat, crm, projects, game]`, standard `[chat]`. Onboarding gate →
`403 onboarding_required` for the pre-onboarding persona only. Both non-admin
personas sit at `pro`/`active`, so plan and billing are held constant and
onboarding/entitlement is the only varying input.

- [ ] **SECURITY FINDING — workspace role does not restrict app access at all.**
  This corrects the orchestrator's own diagnosis, which assumed a role-downgraded
  user would suffice. It would have unblocked **zero** rows.
  `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt:80-87`
  (`defaultWorkspacePermissionsByRole`) appends the full
  `baselineWorkspaceAppAccessPermissions` bundle — **all nine `app.*.access`
  claims** — to *every* workspace role: owner, admin, manager, member, editor,
  **and `viewer`**. Verified by reading the map directly. So by default a
  workspace `viewer` may enter Chat, CRM, Success, Finance, Projects, Creative,
  Product, Legal and Game.
  (The *organization* map at `:73-78` is stricter — `manager`/`member` do not get
  the bundle — so the two maps disagree, which is itself worth an owner decision.)
  `AccessRepository.kt:264,277` resolve `permissions_json ?: defaultForRole(role)`,
  so an explicit `permissions_json` is the **only** lever that narrows app access.
  Decide whether this is intended (app entry is free; per-app authorization
  happens downstream) or a real over-grant. If intended, document it loudly,
  because it makes "role" useless as an app-access control and every P0-07
  entitlement row rests on it.

### Kotlin test compile unblocked — both security fixes now TEST-VERIFIED

- [x] `:compileTestKotlin` went **FAILED (10 errors, 35m 37s) → BUILD SUCCESSFUL
  (1m 38s)** with a **one-line** change:
  `testImplementation(testFixtures(project(":app-shell")))` in
  `services/chat/chat-gateway/build.gradle.kts`. Nothing was moved, deleted,
  stubbed, or weakened.
  **The orchestrator's diagnosis of this blocker was wrong on every particular**
  and is corrected here so nobody re-follows it: it was 10 errors not 7; the
  helpers are not in `.../test/kotlin/chat/gateway/events/RecordingPlatformEventPublisher.kt`
  (that file is tracked, dated Jun 2, and declares a *different* class); the
  failing test imports `chat.gateway.testsupport`, which lives in the
  **`testFixtures`** source set at
  `services/App-Shell/app-shell/src/testFixtures/kotlin/chat/gateway/testsupport/PlatformEventTestSupport.kt`;
  and `java-test-fixtures` was **already applied**
  (`services/App-Shell/app-shell/build.gradle.kts:7`) with **five** sibling
  modules already declaring the same dependency (customer-success:45, game:48,
  legal:45, product:45, tech:45). The root project was the lone consumer missing
  it. Also: **`:chat-gateway:test` does not exist** — `rootProject.name` is
  `chat-gateway` with no `include(...)`, so the root task is `:test`.
  Second fix in the same file: `CrmPaymentLinkReconciliationTest.kt:53-54`
  `event.sessionContext` → `event.session` (`session` is the property on
  `PlatformEventEnvelope` at `PlatformEventModels.kt:123`; `sessionContext` is
  only the *parameter* name inside `createEnvelope`).
- [x] **MFA `/totp/setup` bypass — CLOSED and verified, independently twice.**
  `MfaFactorReplacementGuardTest` → **4 tests, 0 failures**.
  **Orchestrator re-ran both security-fix test filters in a single fresh
  invocation** (`:app-shell:test --tests "*MfaFactorReplacementGuardTest*"` plus
  `:test --tests "*CrmDocumentsListReadRepositoryTest*"`, `--offline
  --no-parallel --max-workers=1`, 10g heap) → **BUILD SUCCESSFUL in 41m 45s,
  exit 0**. Gradle fails the build when a selected test fails, so a green build
  across both filters is independent confirmation of the lane's report rather
  than a restatement of it. Green tests alone
  would not prove the bypass closed, so the call path was traced too:
  `SessionController.kt:222-224` computes `replacingEnrolledFactor` from real
  state via `hasTotpEnabled` and calls `requireStepUp(session,
  MFA_TOTP_REPLACE_ACTION, …)` **before** delegating; `MfaService.kt:59-62` runs
  the guard **before** the write at `:64`; `MfaService.kt:116` derives
  `hasEnrolledFactor` from `mfaRepository.findSettings(...)`, not a
  caller-supplied field.
  Also verified: `:app-shell:compileKotlin --rerun` **BUILD SUCCESSFUL, task
  executed** — so the post-compile 2-line constant-import edit to
  `SessionController.kt` is directly proven, not inferred.
  **Comment-accuracy defect (not a bypass):** `SessionController.kt:218-220`
  claims "the service re-checks the same condition as a second fail-closed gate."
  On the controller-routed path that guard is trivially satisfied, since the
  controller passes `replacingEnrolledFactor = hasTotpEnabled(...)`. Sole
  enforcement is the controller's `requireStepUp`; the service guard only
  protects *other* callers that forget the flag. **Fix the comment, not the code.**
- [x] **CRM documents `StackOverflowError` — verified.**
  `CrmDocumentsListReadRepositoryTest` → **3 tests, 0 failures**.
  The new testFixtures dependency was proven not to shadow anything at runtime:
  `:app-shell` testFixtures ships a `JdbcFakes` whose `RecordingDataSource` /
  `RecordedStatement` **diverge** from chat-gateway's local copy, and resolution
  was confirmed to stay local by reading line numbers out of real stack traces
  (`JdbcFakes.kt:60`, `:220` — the local file's numbers), with
  `ChatRepositoryTest` + `ProjectsStateRepositoryTest` (the only tests using the
  local-only API) passing 11/11 as a control.
- [ ] **PRODUCTION BUG found while verifying — platform-wide metadata redaction is
  too broad.** `PlatformEventService.kt:447` `SENSITIVE_METADATA_KEY_PATTERN` is a
  broad **substring** regex containing `payment` and `provider`, so
  `sanitizeMetadata` (`:413-435`) silently strips `payment_link_id`, `provider`,
  `provider_checkout_id` and `provider_payment_id` from **every emitted event
  envelope**, platform-wide. CRM payment-link events therefore ship without the
  identifier that makes them useful downstream, and
  `CrmPaymentLinkReconciliationTest:55` fails on it.
  Deliberately **not** fixed: loosening a platform-wide redaction guard to
  word-boundary matching changes what every event on the platform emits, and it is
  `security:secrets` territory. Two non-security options for the payment-links
  owner: rename the metadata key (e.g. `link_record_key`), or accept the redaction
  and assert it. The failing assertion was left failing rather than silenced.
- [ ] **`CrmDocumentsGlueTest` 5/65 failures — another lane's in-flight work, not
  the StackOverflow fix.** `CrmDocumentsWriteRepository.kt` carries **1119
  uncommitted insertions** plus three untracked new files; `insertEvent` now calls
  `findPreviousAuditEnvelope(...)`, an extra SELECT, so the write path issues 5
  statements where the test queues 4 and the queue drains. Exact remedy for the
  owning lane: add `enqueueQuery(emptyList())` before each
  `// crm_document_events insert` at `CrmDocumentsGlueTest.kt:444, 482, 533` and in
  the `sendDocument` block near `:727`; the `:310` failure is separate (asserts
  `"low-risk"` in a message the production path no longer emits). Not applied
  because that lane is mid-flight and any enqueue count would be stale on landing.
  **The detail/read path the StackOverflow fix covers is 3/3 green.**

- [ ] GATE-01: **`check-types` passes VACUOUSLY for at least 3 apps — it matches zero
  source files.** Found 2026-08-04 while wiring the MasterSchemaPage; the lane could
  have claimed its green `check-types` as verification and instead traced *why* it
  passed. Verified independently by the orchestrator.
  `apps/tech-app/src/app/tsconfig.json` has `include: ["next-env.d.ts",
  "next.config.ts", "src/**/*.ts", "src/**/*.tsx", ".next/types/**/*.ts", …]` — but
  **there is no `apps/tech-app/src/app/src/` directory**. The real code sits directly
  at `apps/tech-app/src/app/*.tsx` (`App.tsx`, `TechCommandPalette.tsx`,
  `TechPromotedRouteDataBoundary.tsx`, …).
  Measured for tech-app: **24 root-level + 11 nested `.ts`/`.tsx` files matched by
  nothing; 0 files matched by the `src/**` glob.**
  **`apps/legal-app` and `apps/game-app` carry the identical glob and also have no
  `src/` directory** — same vacuous result. (`chat-app` and `crm-app` use a different
  config and appear unaffected; verify the rest of the fleet.)
  Consequence: `bun run check-types` in those apps is a **green that proves nothing** —
  a type error anywhere in their real source passes the gate. Note this sits beside
  the other false-green gates found this session: `tail`'s exit code being read as a
  script's, the cross-app boundary guard that was dead for months, and
  `boundaries.yml`'s peer rule matching `apps/subapps/**` which does not exist.
  Fix: point `include` at the real layout (e.g. `**/*.ts`, `**/*.tsx` with proper
  excludes) per app, then expect a burst of previously-hidden type errors — that
  burst is the point, not a regression.

### 2026-08-04 data-tier inventory — measured facts and three corrected claims

- [ ] DATA-04: **`scheduled_job_runs` holds 39,895,902 rows / 22 GB and is never
  pruned.** The next-largest table in `wa_aas` is `crm_locations` at 53,352 — so one
  table is ~750x larger than all product data combined. No `DELETE`, no retention
  logic exists anywhere (grepped Kotlin, SQL, scripts). The cold tier holds only
  **729** of these rows, so warm/cold tiering is not archiving it either. Written by
  at least `ProjectRecurringTaskSweepScheduler` and `ProjectsCollaborationSyncDrain`;
  schema at `db/migration/shared/V75__add_scheduled_job_runs.sql`.
  **This is a plausible contributor to the load/build problems that dominated this
  session** — 22 GB of unbounded job history in the same Postgres the apps query, on
  a host where load reached 122 and Gradle repeatedly died on memory and lock
  contention. Needs a retention policy decision.
  **Orchestrator error worth recording:** an earlier pass reported the primary
  database as "~166k rows". That was wrong by ~240x because the domain query filtered
  on app-name prefixes (`^(crm|creative|project|…)_`) and silently excluded every
  table not following that convention — including the largest one in the system.
  When inventorying, enumerate ALL tables and then classify; never let the filter
  define the universe.
- [x] DATA-05: Warm/cold tiering is **deliberate architecture**, documented in
  `launch/compose.yaml` and `application.yml:434-443`. `wa_aas` (warm) is
  *"the canonical app DB the backend uses"*; `wa_aas_cold` is the archive tier
  (195 tables). The backend health-gates on cold and genuinely reads from it.
  **`COLD_DATA_RETENTION_DAYS: 28` is DECLARED, NOT ENFORCED** — it is read only by
  `backup-cold-data.mjs`, which records a cutoff row in `cold_storage.backup_runs`
  and **deletes nothing**. No pruner exists. Any copy saying records "are deleted
  after N days" is false; say "retention is configured at N days".
- [x] DATA-06: **Cold's CRM tables are ~5x warm's**, which caused a real
  misattribution: `crm_contacts` 36,380 (cold) vs **7,391** (warm); `crm_companies`
  120,980 vs **33,943**. The 2026-08-04 legal lane justified CRM's `live` status
  citing "~36k contacts / ~121k companies imported from Airtable" — **those are
  cold's numbers.** Its conclusion (CRM is genuinely live) still holds on warm's own
  146k rows across 41 non-empty tables, but every comparison drawn against those
  figures overstated the gap by ~4x. **State the tier whenever quoting a row count.**
- [x] DATA-07: **43 of 44 tool Postgres containers are empty** (0 tables, 0 rows),
  measured 2026-08-04 with each container's own env credentials. Corrections to
  earlier orchestrator claims: it is **44** tool containers, not 47 (`wa-aas-postgres`,
  `wa-aas-cold-postgres`, `wa-aas-postgres-exporter` are not tool DBs), and they are
  **TCP-reachable but DNS-isolated** from the backend (tools on `172.23.0.0/16`,
  backend on `172.24.0.0/16`; no `docker.sock` to enumerate credentials) — so they
  are unusable as a *live* source but were never "unreachable". Proven with negative
  controls (closed port + dead IP both timed out). Consider shutting the idle ones
  down; they are running instances with zero tables on a memory-constrained host.

### Backend build environment — findings worth hours to the next agent

Several lanes burned 10-22 minutes each on backend builds that failed for
environmental reasons. Three distinct causes, all diagnosed 2026-08-03:

1. **`org.gradle.jvmargs=-Xmx2g` starves KSP.**
   `services/chat/chat-gateway/gradle.properties:2` caps the Gradle daemon at
   **2g**, while line 14 sets `kotlin.daemon.jvmargs=-Xmx4g`. That second setting
   looks like it covers Kotlin work but does **not** apply here: KSP's
   `KspAAWorkerAction` runs **inside the Gradle daemon**, so it is bounded by the
   2g figure. Result on the root `:kspKotlin` (whole chat-gateway source set):
   `e: [ksp] java.lang.OutOfMemoryError: Java heap space`, `BUILD FAILED in
   13m 32s`, with Gradle warning "Daemon will be stopped at the end of the build
   after running out of JVM heap space".
   `:app-shell:compileKotlin` succeeds at 2g only because that module is smaller.
   **Workaround that got past it:** pass
   `-Dorg.gradle.jvmargs="-Xmx10g -XX:MaxMetaspaceSize=1g --enable-native-access=ALL-UNNAMED"`
   on the command line. Deliberately NOT written into `gradle.properties` —
   raising a committed heap default is an owner decision, not a side effect of
   verifying one fix. Consider making it one.
2. **Stale `build/generated/ksp` produces errors that blame innocent files.**
   On `:app-shell` this surfaced first as `NoSuchFileException` on
   `chat.gateway.access.$AccessControlService$Definition` and later as
   `MfaService.kt:18 FirDeclaration was not found ... fir is null`. The second
   reading was actively misleading — `MfaService.kt` was being edited by another
   lane at that moment, which made it look like the obvious culprit. It was not.
   Deleting `services/App-Shell/app-shell/build/generated/ksp` cleared both, and
   `:app-shell:compileKotlin` then succeeded in 22m 17s.
   **Rule: on a `fir is null` / missing-`$Definition` KSP failure, delete the
   generated KSP directory before investigating the named source file.**
3. **Concurrent gradle runs corrupt the build directory.** Lanes running builds in
   parallel left `services/chat/chat-gateway/build/` partially regenerated (one
   lane measured experience classes dropping 212 → 78) and Gradle reported
   "Detected multiple Kotlin daemon sessions". Run backend builds **serially**,
   and `./gradlew --stop` first if a prior run was interrupted.

### P1 lane outcomes

| Item | Outcome |
| --- | --- |
| P1-01 components/DS mirrors | 3 flipped, 2 stale sections retired. `quality:shell-css` and `quality:app-style-contracts` now **exit 0**; `check:component-coverage` 57/57. Restored a missing `notApplicable: ["invalid"]` on `calendar` that the checklist claimed was recorded. Baselined the orphaned sandbox style dir **by hand, not `--write-baseline`** (which would have blanket-approved everything). Recorded `brand.css:54,56` shadowing DS motion primitives (120→160ms, 260→700ms) document-wide as an owner-visible row rather than silently changing a 3× timing shift that can't be visually verified against stale containers. |
| P1-02 page audits / lint | Dispatched; see its checklist. |
| P1-03 ToolShell migration | 2 flipped + 1 unlisted page migrated (`FrontEndWorkspaceClient`). **Argued against** migrating the 33 sandbox tool pages — they are already token-compliant on their own `micro-app-kit` layer (0 raw hex/px across all 33), so forcing `ToolShell` would duplicate a compliant shell. Correctly remapped 35 rows to **P3-05** (promote/park/delete decision), not P3-13. |
| P1-04 builders/canvas | 4 flipped, 2 retired, 2 N/A. Fixed the Tools-grid→mock routing bug. Gated 2 sandbox-only builders at the single existing predicate (`isToolVisibleForRuntime`) so no other lane's render surface had to change. Corrected two checklist premises that were factually wrong. |
| P1-05 hydration shards | 2 flipped, **29 retired** (22 `shell_pages/**` rows with zero runtime importers). Fixture-leak audit fixed 11 routes; ~22 benign local-CRUD cases enumerated and disclosed, not silently left. |
| P1-06 global/generated | 8 files fully closed or triaged-to-retirement, 6 partially. Root-caused the 180 false-positive verifier rows (see P0-23). Found the `count.js` retirement-marker bug (see P0-05 note). Declined to run `architecture:surface-drift --write` because it would rewrite ~50 unrelated tool checklists. |
| P1-07 chat intent/routing | 29 existing + 3 new flipped. **Root-caused and fixed the dead cross-app boundary guard** (see P0-05a). Audited Chat→shell as contract-clean. Refused to baseline the 20 surfaced findings. |
| P1-08 motion | 7 flipped, 3 left open honestly (described features don't exist). Fixed a real layout-shift bug: mobile sidebar used `transition-all`, animating `width` on every desktop collapse toggle. Now `transform`-only, token-driven, `motion-reduce:` guarded. |
| P1-09 experience-service move | **3/3 closed, lane complete.** No code changes needed — catalog and ownership were already correct, which was the finding. Corrected stale prior evidence: the old row used `:app-shell:compileKotlin --dry-run`, but experience is a srcDir on the **root** project, so that command never touched the moved code. |
| P1-10 Auto-Meet | **53 flipped.** Killed the fabricated-geodata bug. Consent gate made unsatisfiable-by-construction via a module-private `unique symbol` brand. 9 rows correctly held at **P3-12**; explicitly did NOT mislabel the CRM booking endpoint and contract work as P3, since those need a lane, not a credential. |

### Defects found and FIXED (each verified)

1. **Exploitable open redirect** — `normalizeAuthReturnTo` rejected only a `//`
   prefix, so `/\evil.example.com` and tab/LF/CR variants resolved off-origin;
   `api/auth/login/route.ts:182` would emit `Location: https://evil.example.com/`
   on a 303 **after successful sign-in**. Fixed with an origin backstop. 13 tests.
2. **Cross-tenant billing rewrite** — `repairBillingState` took `organizationId`
   from the request body with no ownership check, guarded only by
   `session.role == "admin"`, which every freshly signed-up tenant owner holds.
   Fixed with `requireSupportRepairOrganizationScope` (fails closed).
   ⚠️ Kotlin, compile pending — see the Open Risks below.
3. **Production lab-mode data leak** — CRM, Finance, Creative and Tech had **no
   host gate**; `?lab=true&labData=seed` on a production host would have served
   seeded data to real users, and `isLabModeRequested()` latched a 30-day
   `wa_aas_operating_mode=labs` cookie **on any host**. Fixed at the shared
   source, host check before the query/cookie read. 14 tests + 46 consumer tests.
4. **Cross-app boundary guard was dead** — exited 134 with no output, so
   enforcement had silently not been running. One-line root cause (24 GB
   transient on a 9,958,370-byte single-line JSON). Now 235 ms / 66 MB. See P0-05a.
5. **Tools grid routed to a mock** — "Automations" and "Workflows" used `path:`
   instead of `href:`, so `getToolHref` sent both through `mapToSandboxPath` to
   the localStorage mock instead of the backend-wired builder. See P1-04.
6. **Auto-Meet fabricated geodata** — `mapCrmLocationsToProspects` added synthetic
   offsets to the operator's GPS origin and then computed real-looking miles/ETAs
   from the invented coordinates, *and radius-filtered on them*, silently dropping
   real prospects. Offsets deleted; distances now render "Distance unavailable".
7. **Divergent entitlement vocabularies** — a `grace`/`comped` workspace was
   entitled by App Shell but denied paid sends by Chat, whose two internal
   evaluators also disagreed with each other. Single-sourced. See P0-08 V2.
8. **Referer token leakage** on reset/verify pages; **`account-security-policy.test.ts`
   silently failing** on a retired runbook path (so every gate it asserts had been
   unverified); **tech-app CSS entrypoint** violation (see P0-05b).
9. **Reduced-motion was not actually enforced app-wide — a cascade hole.**
   `apps/app-shell-app/src/style/theme.css` had a `prefers-reduced-motion` block
   using a bare `*` selector, which **73 component-scoped `transition:` /
   `animation:` rules could out-specify**, silently re-enabling motion for users
   who asked for less. Closed by adding `!important` to `transition-duration` /
   `animation-duration` inside that block, with a justification comment (this is a
   legitimate `!important` — an accessibility override that must win).
   **This partially corrects an earlier claim in this session.** The P1-08 motion
   lane cited the global reduced-motion blocks in `baseline.css`/`theme.css` as
   evidence that reduced-motion was handled. Those blocks existed, but did not
   reliably win the cascade — so "a global block exists" was not the same as
   "reduced motion is enforced." Verify specificity, not just presence.
10. **`CrmDocumentsReadRepository.loadEvents` infinite self-recursion** — an
   overload taking `limit: Int = 50` whose body called `loadEvents(...)`; Kotlin
   binds `Int` to the `Int` overload in preference to `Int?`, making the intended
   delegation an unconditional self-call → `StackOverflowError`. This is why
   `listDocuments` (passes `Int`) returned 500 while `findDocumentDetail` (passes
   `Int?`) returned 200 — and why the body read `Internal Server Error: null`:
   `StackOverflowError` is an `Error`, not an `Exception`, so the runtime
   exception handler never saw it. See P0-15.

### Open risks and honest gaps

- ~~**The two Kotlin security fixes are uncompiled.**~~ **RESOLVED 2026-08-03 —
  `BUILD SUCCESSFUL in 22m 17s`.** `./gradlew :app-shell:compileKotlin --offline`
  from `services/chat/chat-gateway` (the gradle root, which includes `:app-shell`
  via `project(":app-shell").projectDir = file("../../App-Shell/app-shell")`) ran
  **both `:app-shell:kspKotlin` and `:app-shell:compileKotlin` to completion**,
  2 actionable tasks executed, exit 0. So the cross-tenant billing scope guard and
  the `timestamptz`→`Instant` repository fix both compile.
  **The KSP crash was stale generated state, not a source defect.** Two lanes hit
  it — first as `NoSuchFileException` on
  `build/generated/ksp/.../chat.gateway.access.$AccessControlService$Definition`,
  later as `MfaService.kt:18 FirDeclaration was not found ... fir is null`. The
  second reading was misleading: `MfaService.kt` was being edited concurrently by
  another lane, which made it look like the culprit. Deleting the regenerable
  `services/App-Shell/app-shell/build/generated/ksp` directory cleared both.
  **If `kspKotlin` fails again with a `fir is null` or missing-`$Definition`
  error, delete that directory first** rather than hunting the named source file.
  Only warning emitted: `CsrfProtectionConfiguration.kt:19:5 Redundant annotation
  target 'param'` — cosmetic.
- ~~**Runtime evidence is dated.**~~ **FRONTEND REBUILT 2026-08-03 — resolved for
  the shell, still open for the backend.**
  `BUILD_ID` moved **`tzXXc_7whw5SvLpmIZkqy` → `iOyTcbIFM8rEVqkLLseZl`** (read via
  `docker exec` from inside the container, not the host — `.next` is a named
  volume `services_app_shell_next`, so the host copy is not what is served).
  Post-rebuild health check, all clean, no 500s: `/` 200, `/login` 200,
  `/launchpad` `/onboarding` `/tools` → **307 → `/login?returnTo=…&proxyAlert=no_session`**
  (correct denial with a safe return URL), `/workspace/{chat,projects,crm}` 200
  (shell renders, auth gated client-side), `/backend/session/check` and
  `/backend/profile` → **401** (correct proxy denial).
  **Consequences:** frontend runtime evidence captured *after* this rebuild is
  valid for current source and may drop the `re-verify after rebuild` caveat —
  but only if the evidence cites `BUILD_ID iOyTcbIFM8rEVqkLLseZl`. Anything
  date-stamped against `tzXXc_…` still needs re-running.
  **Still stale — do NOT drop the caveat for these:**
  - **Backend.** The jar is prebuilt by design (`launch/compose.yaml:179-210`), so
    today's Kotlin work — the cross-tenant billing scope guard, the
    `timestamptz`→`Instant` fix, the CRM `loadEvents` recursion fix, and the MFA
    `/totp/setup` guard — is **compiled but not live**. No runtime probe can
    confirm any of them yet.
  - **CRM container.** `http://127.0.0.1:3002/` still returns **500 on every
    path**, independent of the shell. Root cause is a corrupt build artifact in
    the separate `apps_crm_next` volume: `docker logs wa-aas-crm` shows
    `Could not find the module … in the React Client Manifest` for Next's *own*
    framework modules. `/crm` 500s were therefore never the shell's fault and
    never the documents endpoint's — the shell relayed the subapp's failure
    faithfully. Needs its own container rebuild.
- **Container mount identity — settled, and one lane got it wrong.** The
  containers bind from oddly-hashed paths (`f52571e0ca…`, `f03bf72e2b…`,
  `15a6000949…`) that differ from this checkout's own (`5ad7bfa3ee…`). A lane
  concluded these were **three foreign checkouts** and that no runtime probe here
  is evidence about this source. **That is false.** All four paths return
  identical `stat -c '%d:%i'` on `CLAUDE.md` (`118:3377699721140965`) and
  identical `git rev-parse HEAD` (`c40c91263`) — they are Docker Desktop WSL2
  per-mount aliases for one drvfs source. Test filesystem identity, never infer
  from the hash string.
- **A second false alarm from the same lane, also disproven:**
  `apps/app-shell-app/src/app/node_modules` was reported as having "vanished
  mid-session", blocking every App Shell test. It is present,
  `node_modules/next/package.json` resolves, and `bun test proxy.test.ts` (which
  imports `next/server`) runs at 66 pass / 7 fail — those 7 being the
  long-standing pre-existing "proxy lab routing" failures. Most likely a transient
  window during a concurrent `bun install`.
- **The only obtainable local session is a platform admin** (`test@test.com` via
  `DevAdminAccountService.kt:36`). No standard-user entitlement or
  registry-hiding row can be closed by runtime probe from this stack — that needs
  a seeded non-admin user. This single gap blocks ~15 rows.
- **No resettable pre-onboarding fixture user** — the seeded account is already
  `activated`, so `/onboarding` redirects it away, blocking all 5 browser-smoke
  onboarding rows.
- **CRM is a live P0-14/P0-15 violation**: `/crm` returns a bare `500` with
  `x-wa-aas-app-route-state: live` — a visible app that neither serves data nor
  shows an unavailable state. Narrowed to `GET /backend/crm/documents` (list);
  detail, contacts, companies and automations all return `200` on real rows.
- **Registry drift**: `check-app-shell-data-readiness.mjs:8` declares
  `APPROVED_VISIBLE_APP_IDS = ["chat","projects"]` while `apps.yml` enables chat,
  crm, projects, legal and game. Needs the P3-05 app-set decision, not a code fix.
- **`services/App-Shell/experience-service` is untracked and not ignored** (33
  `??` entries) while `build.gradle.kts:229` points a compile srcDir at it — a
  fresh clone would not have it. Intent unverified; deliberately not `git add`ed.
- **Durable test data left in the shared local DB** from proving cross-tenant
  denial: org `9a499205-…`, user `a3523d48-…`, service run `8544583e-…`, artifact
  `73a18891-…` containing `TENANT-A-SECRET-2026-08-03`.
- **Nothing was committed.** The working tree began this session with 3891
  modified paths; that pre-existing baseline is recorded so swarm output stays
  attributable.

## P3-16 - Credential-Gated Work Reclassified Out Of P0/P1 (2026-08-03)

Owner request 2026-08-03: **anything that needs credentials is P3.** These rows
were sitting inside P0/P1 items while being impossible for an agent to close
without a secret. They are listed here so the P0/P1 lane means what it says —
agent-closeable — and so a burn-down of it cannot be blocked by work no agent may
perform.

Each entry names the *specific* credential required, so an owner can supply one
thing and unblock a known set of rows rather than facing an undifferentiated
"needs secrets" wall.

- [ ] P3-16a: **GitHub App / personal access token + `projects.github.enabled=true`.**
  Blocks the GitHub sync/action rows inside **P0-13** and **P0-16**. Also needs a
  backend restart after the flag flip. Without it, "one real delivery workflow
  round trip" and "GitHub sync/action proven beyond seeded or mocked state" cannot
  be evidenced at all. Everything else in P0-13/P0-16 (permissions catalog,
  cross-tenant tests, persistence, task CRUD, error states) remains agent-closeable
  and stays in P0.
- [ ] P3-16b: **Payment-provider sandbox credentials.** Blocks the checkout webhook
  row inside **P0-12**, and end-to-end proof of the webhook receiver in **P0-08a**.
  Note the split, which matters: *building* the receiver, its signature
  verification, and its idempotency handling is **real local work and stays in
  P0-08a** — it can be built and unit-tested against fixtures. Only proving it
  against a live provider is P3. Do not let this entry become an excuse to leave
  the receiver unwritten.
- [ ] P3-16c: **Auto-Meet provider credentials** — geocoding, calendar free/busy,
  route matrix, map provider, SMS/email outreach. 9 rows in **P1-10**, already
  correctly annotated `BLOCKED P3-12` by that lane; recorded here for one-glance
  visibility. The local contracts, null-adapter fallbacks, consent gates and
  confirmation steps were all completed without credentials — this is only the
  live-provider leg.
- [ ] P3-16d: **Email provider DNS + credentials.** Blocks invite-email delivery
  proof in **P0-10**. The invite *prefill* wiring and its tests were completed
  without credentials; only actual send/receipt proof is gated.

**Explicitly NOT credential-gated, and deliberately left in P0/P1** — recording
these because they look like they need secrets and do not:
- Standard-user and pre-onboarding **test personas**: solved 2026-08-03 with a
  local seeder, no credentials (see the P0-FIXTURES section). This had been the
  single largest perceived blocker.
- **Authenticated local runtime proof**: `test@test.com` / `test` via
  `DevAdminAccountService.kt:36` is a committed dev default, not a secret.
- **Cross-tenant denial**: proven by creating a second tenant through the public
  signup endpoint.
- **Unpaid / suspended entitlement denial**: was blocked by a *bug* (the
  `timestamptz`→`Instant` 500 that took down the whole organization-billing
  surface), now fixed. It needs a working grant path, not a credential.

## Completion Rule

- P0 complete means all agent-closeable release-spine rows are closed in their
  source checklist or explicitly linked to a P3 blocker.
- P1 complete means all remaining agent-closeable App Shell rows are closed,
  retired, or moved to an owning app/service checklist.
- P2 complete means post-v0.1 polish has either landed or been deferred by an
  owner-approved checklist row.
- P3 complete means a human owner has supplied the required decision, credential,
  provider proof, public-host evidence, security/accessibility signoff, or manual
  smoke record in the source checklist.
