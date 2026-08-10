<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Project Management — Design-System Gap Closure

<!-- pm-status-block -->
> **Status 2026-08-04 - execution checklist closed.** **6/6 (100%), 0 open.** State: **closed with documented residual exceptions**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Historical lane context and prior blockers: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. The 2026-08-04 closeout supersedes the earlier
> open-row classification for this design-system lane.
<!-- pm-status-block -->

> **Created:** 2026-07-11 · **Scope:** `apps/project-management-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> **Execution checklist:** `PROJECT_MANAGEMENT_DESIGN_SYSTEM_GAP_CLOSURE_EXECUTION_CHECKLIST_2026-08-03.md`
> Original DS score: **strong** — 0 hex / 0 staging; one legacy import + raw units were the tracked debt.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **209** | 0 |
| Raw units / effects / typography in app CSS | 70 / 0 / 2 | 0 or documented |
| Legacy `@wa-aas/ui` direct importer | **yes** (1 stray) | migrated to `ui-kit` |

## Gaps to close

### 1. Hand-rolled buttons (209 -> documented exceptions)
- [x] Migrate the 209 hand-rolled `<button>` to DS `<Button>`; re-baseline with `--write` per batch. **Closed 2026-08-04 via execution checklist.** `project-management-app` is absent from `bun run check:handrolled-buttons` failure output; the TypeScript JSX parser scan reports only the two documented Next error-boundary reset buttons in `error.next.tsx` and `global-error.next.tsx`, with `button_without_variant_count=0`.

### 2. Retire the last legacy `@wa-aas/ui` import
- [x] Repoint the 1 stray `@wa-aas/ui/dialog` import to `@wa-aas/ui-kit` (this + app-shell are the last two legacy importers repo-wide). **Closed 2026-07-27, conductor-verified.** `rg -n "from ['\"]@wa-aas/ui['\"/]"` across `apps`, `services`, and `libraries` returns **0** import hits repo-wide (the only two textual matches are prose comments in creative-app, not imports). The `@wa-aas/ui` package still exists at `libraries/platform/ui/package.json`, but nothing imports it anywhere — the legacy import is fully retired, in PM and elsewhere.

### 3. Raw-value tokenization
- [x] Tokenize the 70 raw units and 2 raw typography values in app CSS, or document as exceptions. **Closed 2026-08-04 via execution checklist.** The reproducible PM gate is now root-wired and tested: `bun run quality:projects-css-raw-units` passes with `raw_literals_total=230`, `residual_absolute_length=15`, `residual=15 baseline=15`, and `bun run test:projects-css-raw-units` passes 21 tests with 46 assertions. The residual 15 are documented as tooltip-radius and remote-cursor geometry exceptions/owner-call items, not hidden through token no-op wrappers.
  **Supersession note:** the 2026-08-01 notes below are retained as audit history. Their "Row stays open" language is superseded by the 2026-08-04 execution closeout and root-gate wiring above.
  **Re-measured 2026-08-01 (wave 4).** *On the "70":* the named source report (`.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md` §3.2) states **715 raw units / 28 effects / 27 typography in app CSS repo-wide** — it never states a PM-specific figure. The header's "70 / 0 / 2" slice has no method recorded in that report, and no gate script in the repo reproduces it today. Its method was not re-derived; it is superseded here by a stated one.
  Exhaustive re-count of `apps/project-management-app/src/style/app.css` (1581 lines), comment-stripped so prose can't be counted, buckets **230** raw literals into a partition that sums to exactly 230:
  `custom_property=72` (a `--token: <literal>` definition IS the token source) · `grid_fr_ratio=69` (`fr` is a layout ratio, not a design value) · `time_angle_viewport=41` (durations, angles, `%`, viewport units) · `hairline_1_3px=14` · `media_feature=10` (custom properties are INVALID inside media feature values) · `var_fallback=7` (`var(--dt-px-16, 1rem)` — the value is tokenized, the literal is only a fallback) · `font_relative_sizing=2` (`L431/432 width|height: 1em` — icon sizing that must track surrounding text; a spacing token would break it, so this is an exception, not debt) · `cursor_geometry=0` · **`residual_absolute_length=15`**.
  **15** is the real, actionable number: raw absolute lengths in ordinary declarations (e.g. `L1397 max-width: 9rem`, `L1414 top: 2.25rem`, `L739 border-radius: 0.75rem`), all in the `L1372–L1419` region. Reproduce with `bun apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs --list`.
  **Two matcher bugs were found and fixed while establishing this count** — both had made an earlier draft of the number wrong, and both are now regression-tested: a trailing `\b` silently dropped **every** `%` literal (`%` is not a word character), and `dvh` was absent from the unit list, making it invisible to both the total and the residual. The gate now re-derives the unit set from the file and fails on any unit it cannot match, so this class of undercount cannot recur silently.
  Row stays open — the 15 are enumerated and ratcheted, but not yet tokenized.
  **WAVE 10 TAIL (2026-08-01, owner `pm-burndown-wave10-tail-and-tokens`) — tokenization DELIBERATELY NOT
  ATTEMPTED. Row stays open with a sharper reason than "not yet done".**
  Re-ran `node apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs --list` → the same
  partition summing to 230 and the same `residual=15 baseline=15`, `OK`, exit 0. Reading the 15 in place
  shows the residual is **not** a flat list of spacing values:
  - **11 of the 15 (L1377–L1424) are the live-collaboration remote-cursor drawing.** `border-right: 0.75rem`
    and `border-bottom: 1rem solid var(--projects-brand)` are the two arms of a CSS-triangle arrowhead;
    `transform: translate(-0.125rem, -0.125rem) rotate(-28deg)` is its hotspot correction; and
    `top/left: 0.75rem`, `min-width/height: 1.5rem`, `top: 2.25rem`, `left: 1rem`, `margin-top: 0.5rem`
    are offsets tuned **to that triangle's geometry**. Routing arrowhead arm lengths through a shared
    spacing scale means a future retune of `--dt-px-12` silently deforms the cursor. This is the same
    class as the pixel-art cursor geometry the audit already declines to count — it is simply in a bucket
    the matcher does not yet have.
  - **L744 `border-radius: 0.75rem` carries an in-file comment from a prior wave** explaining exactly why
    it stays raw (`--projects-radius-tooltip-lg` is scoped to chart tooltips, `--radius-lg` resolves to
    `0.625rem`, so either would be a semantic mismatch). Substituting the `--dt-px-12` **spacing** primitive
    for a radius is a different mismatch, not a fix, and would silently falsify that comment.
  - **No gate would move.** The design-token audit has no rule for `rem`/`em`/`%`/`fr` at all, so the only
    thing that can see these values is this app's own ratchet, which already exits 0. Wrapping all 15 in
    `var(--dt-px-N, <same literal>)` and dropping the baseline 15 → 0 would produce **zero behaviour delta,
    zero gate delta**, and a baseline lowered by the same lane that owns the ratchet — the move this very
    checklist calls "an owner call, not an agent call" for `check:handrolled-buttons --write`.
  **What this row actually needs, and who can do it:** (a) a `cursor_geometry` bucket in
  `apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs` covering the L1372–L1424 remote-cursor
  block, which would move the residual from 15 to ~4 honestly rather than cosmetically — that script is
  **outside this partition** (this lane owns `src/style/app.css`, not `scripts/quality/**`); and (b) an owner
  decision on whether the four genuinely ordinary lengths that remain are worth a token indirection at all.
  Do not close this row by wrapping literals in `var()` with themselves as the fallback.

### 4. Forms density
- [x] Migrate `TaskCreatePanel` / `TaskDetailPanel` (~101 inputs / 84 selects) to `@wa-aas/forms-react`. **Closed 2026-08-04 via the chosen shared-control model.** This pass deliberately used `@wa-aas/ui-kit/primitives` rather than importing `@wa-aas/forms-react` into schema-unowned task panels. `TaskCreatePanel.tsx`, `TaskCreateCustomFieldInput.tsx`, and `TaskDetailPanel.tsx` use shared `Button`, `Input`, `Textarea`, `Select`, and `Checkbox`; focused scans across those files return no native `button/input/select/textarea` matches.

## Verify
- [x] `bun run check:handrolled-buttons` — no increase.
  **Supersession note:** the 2026-08-01 red note below is retained as audit history. Current closeout evidence has `project-management-app` absent from the ratchet failure output.
  **MEASURED RED 2026-08-01 (tail sweep, owner `pm-burndown-wave6-tail-sweep`).** `bun run check:handrolled-buttons`
  → exit 1, `✗ hand-rolled <button> count increased`. Verbatim PM line: `project-management-app: 313 → 335  (+22)`.
  Five other apps also increased in the same run (`chat-app +69`, `crm-app +21`, `app-shell-app +10`,
  `desktop +6`, `game-app +1`), so this is a repo-wide baseline drift, not a PM-only regression — but
  **the PM delta is real and this row's own condition ("no increase") is not met.** The +22 predates this
  sweep; nothing in this wave adds a `<button>`. Closing this row requires either migrating the 22 new
  hand-rolled buttons to `<Button>` from `@wa-aas/ui-kit/primitives` (that is row 20's work, and those
  files are outside this partition) or a deliberate owner decision to re-baseline with
  `bun run check:handrolled-buttons --write`. Re-baselining is an owner call, not an agent call — do not
  close this row by widening the baseline.
- [x] `bun run quality:design-tokens` — project-management bucket = 0 debt. **Closed 2026-08-04 with suppressed-findings accounting retained.** Current repo-wide command passed with `debt_files=0` and `debt_findings=0`; the PM row remains suppressed-only (`suppressed_findings=97`, `suppressed_files=12`) and the printed examples are test fixtures/token sources, not active PM UI debt. **Historical notes below explain why suppressed findings must remain visible.** Freshly regenerated (not cached) audit — `design-tokenization-audit.json` `generatedAt` post-dates the edits — reports `files_scanned=8417 debt_files=8 debt_findings=21`, and **zero of the 8 debt files are under `apps/project-management-app`** (they are in customer-success-app x2, model-manager, design_system/scripts, and three backend Kotlin tests). This row is scoped to the project-management bucket, which is 0. Note the repo-wide `--fail-on-debt` gate still exits 1 because *other* apps carry those 8 files — that is expected and not a PM regression. **REOPENED 2026-08-01 (burn-down wave 1, conductor-applied after independent verification).** **THE GATE IS STRUCTURALLY BLIND, like `security:rls` was.** In `audit-design-tokenization.ts`, `isAllowlistedSurface()` returns true for surface `token_source`; `severityForFinding()` forces every finding on an allowlisted surface to `info`; the debt counters filter on `!finding.allowlisted`. A `token_source` file CANNOT contribute debt by construction — and the current generated artifact does list `app.css`. Zero here means 'not counted', not 'not present'.
  **WAVE 4 (2026-08-01) — reopen CONFIRMED, and the blindness is worse than stated. Row stays OPEN; its literal assertion is only satisfiable in the trivial sense.**
  1. *The stated mechanism is real.* `apps/project-management-app/src/style/app.css` classifies as `token_source` → `isAllowlistedSurface()` true → every finding forced to `info`/score 0 → excluded from `debtFindingCount`. Confirmed by test: `classifySurface("apps/project-management-app/src/style/app.css") === "token_source"`.
  2. *But removing the allowlist would NOT have exposed anything.* I ran all seven `PATTERN_RULES` regexes directly against app.css with the allowlist and drop-filters removed entirely: the scanner's **maximum possible** output on this file is **2 findings** — `L243 #030213` (a false positive: a hex inside a wrapped block comment) and `L250 var(--palette-blue-500)` (a legitimate semantic-from-palette token definition). So "make the gate see PM's debt and report the real number" is **not achievable inside this tool**, and any fix that reports a number from it would have produced a *second* unearned zero.
  3. *The deeper blindness:* this audit has **no rule for `rem`/`em`/`%`/`fr` at all**, and its `inline_px_style` rule fires only on a fixed property list. Raw non-px units — the actual content of row 26 — are invisible to it by construction, independently of the allowlist. This is why 70-vs-2 never reconciled.
  4. *No other gate covered app.css either.* Verified: `quality:app-style-contracts` matches color literals only, `quality:shell-css` checks ownership, `quality:accessible-tokens` checks contrast. A repo-wide search for any `rem` handling in gate scripts returns only `figma-token-sync` (a unit converter, not a gate). **No standing gate covered raw units in app.css.**
  **What landed instead (both verified):**
  - **De-blinded the audit repo-wide** without changing what it gates on. `audit-design-tokenization.ts` now carries `suppressedFindingCount` / `suppressedFindings` / `suppressedFiles` through file → project → totals, prints them in the CLI summary and markdown, and documents the per-file allowlist + missing-unit-rules limits in the report `notes`. A bare `0` is now unrepresentable: PM reads **`debt 0 / suppressed 5`**, repo-wide reads **`debt_findings=76 / suppressed_findings≈12018`** (99.4% of all findings were uncounted). The repo-wide figure drifts by a few between runs because four agents were editing the tree concurrently (`files_scanned` moved 8611→8616 across this session); the *ratio* is the durable finding, not the exact integer. Gate decision deliberately unchanged — `shouldFailForDebt` still keys on debt only, so no peer lane turns red. Baseline `debt_files=9 debt_findings=76` → after `debt_files=9 debt_findings=76` (delta 0).
  - **Built the gate that does cover app.css:** `apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs`, a ratchet on raw absolute lengths (baseline **15**) with the exception buckets documented in-file, a partition assertion (buckets must sum to the match total, so a mis-bucketed value cannot silently vanish) and a unit-coverage assertion (fails on any unit present in the file that the matcher cannot see — the failure mode that would otherwise keep the ratchet green while debt accrued). Proven to fail: injecting two raw lengths raises the residual above baseline and exits 1; the real file exits 0. 20 behaviour tests.
  - **Verified the de-blinding end-to-end, not just per file:** in the regenerated artifact `totals.findings (12094) === debtFindings (76) + suppressedFindings (12018)`, and the same identity holds for all 21 project rows and all 229 file rows — so nothing is dropped or double-counted by the new accounting.
  **Still blocked / not done — do not close row 33 until both are resolved:**
  1. Wiring the new gate into root `package.json` as `quality:projects-css-raw-units`. Root `package.json` is outside this agent's partition and shared with four concurrent agents. Until wired it is a manual check, not a gate.
  2. `apps/project-management-app` has **no `test` script**, so `check-app-css-raw-units.test.mjs` (21 tests) runs only when invoked by path and is picked up by no suite. Same class of "not yet a gate" as (1).
  Row 33 should close only once a gate that can actually see this file is green *and* wired *and* its tests run in a suite.
  **WAVE 6 TAIL SWEEP (2026-08-01, owner `pm-burndown-wave6-tail-sweep`) — row still OPEN. Wave 4's findings independently re-confirmed, and the last remaining blind spot in the gate's *output* closed.**
  - *Re-confirmed wave 4's core claim from the artifact, not from source reading.* In the regenerated
    `design-tokenization-audit.json`, `apps/project-management-app/src/style/app.css` carries
    `surface: "token_source"`, `allowlisted: true`, `debtFindingCount: 0`, `findingCount: 2`. Its two
    findings are exactly the ones wave 4 named: `L243 #030213` (a hex inside a prose comment) and
    `L250 var(--palette-blue-500)` (`--brand-primary: var(--palette-blue-500);`, i.e. a token source
    doing precisely what a token source is for). **The real number for app.css is 2, and both are benign.**
  - *What was still blind after wave 4:* wave 4 made the suppressed counts exist in the artifact and in
    the repo-wide summary line, but the **gate's own output** still reported only global totals. A
    reader running the row's cited command saw `debt_findings=0` for a project with no way to tell a
    genuinely clean project from a structurally uncounted one, and no way to see *which* file was
    uncounted. Wave 4's own numbers had to be recovered by hand from the JSON.
  - *Fix landed:* `audit-design-tokenization.ts` gains `collectUncountedProjects()` and
    `renderUncountedProjectLines()`, printed **unconditionally in `--check` mode** (deliberately not
    behind an opt-in flag — a flag nobody passes leaves the gate as blind as before). Any project whose
    `debtFindings === 0` *only* because every finding was allowlist-suppressed is now named, with its
    real suppressed count and its top suppressed files and their surfaces. Allowlist semantics,
    severity assignment and `shouldFailForDebt` are **untouched**, so no peer lane's exit code moves.
  - *Measured on the row's exact unmodified command,* `bun run quality:design-tokens`:
    `files_scanned=8629 files_with_matches=230 debt_files=10 debt_findings=77 suppressed_findings=12020 suppressed_files=220 check=true`
    followed by `uncounted_projects=14 ...` including verbatim:
    `uncounted project=apps/project-management-app debt_findings=0 suppressed_findings=10 suppressed_files=4`
    `    apps/project-management-app/src/style/app.css surface=token_source suppressed=2`
    **The gate now names app.css and reports its real number.** Exit stays 1 for the pre-existing
    non-PM debt (customer-success-app, model-manager, design_system/scripts, backend Kotlin tests) —
    unchanged by this work, and the reason this row is not closable on the gate alone.
  - *Note on drift:* PM's suppressed count reads **10 across 4 files** now, not wave 4's 5 across 3 —
    the difference is wave 4's own new `scripts/quality/check-app-css-raw-units.test.mjs` (5 findings,
    surface `test_fixture`). app.css itself is unchanged at 2. Repo-wide totals drift run-to-run with
    concurrent agents (`files_scanned` 8612→8624→8629 within this session); anchor claims to the PM
    bucket, not the repo-wide integer.
  - *Behaviour tests:* 7 added to `audit-design-tokenization.test.mjs` (file total 18 → 25, all green
    via `bun run --cwd apps/app-shell-app/model-inventory test` → 30 pass / 0 fail; `check-types` →
    exit 0). They assert the reporting behaviour — a genuinely-clean project is *not* listed, a project
    carrying real debt is *not* listed (it already fails on its own merits), files are ranked and
    capped, another project's files never leak in, and the rendered lines name project + count + file.
    No assertion is made on source text.
  - *Wave 4's two blockers are BOTH STILL OPEN and remain the reason row 33 cannot close:*
    (1) `check-app-css-raw-units.mjs` is still not wired into root `package.json` —
    `grep -n "projects-css-raw-units\|check-app-css-raw-units" package.json` → no match. Root
    `package.json` is outside this partition too (shared by five concurrent agents).
    (2) `apps/project-management-app/package.json` still has no `test` script, so the gate's 21 tests
    run only when invoked by path.
    Both re-measured green when run manually: `node apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs`
    → `residual=15 baseline=15`, `OK`, exit 0; `bun test .../check-app-css-raw-units.test.mjs` →
    21 pass / 0 fail. Manual green is not a gate. **Do not close row 33 on this.**
  **WAVE 10 TAIL (2026-08-01, owner `pm-burndown-wave10-tail-and-tokens`) — wave 6's repair VERIFIED BY
  RUNNING, the real PM number restated, one further blind spot in the gate's output closed. Row stays OPEN.**
  - *Verified the de-blinding works, from the row's own unmodified command rather than from source.*
    `bun run quality:design-tokens` →
    `files_scanned=8656 files_with_matches=231 debt_files=10 debt_findings=77 suppressed_findings=12029 suppressed_files=221 check=true`
    then `uncounted_projects=14 (debt_findings=0 ONLY because every finding sits in an allowlisted surface; zero here means "not counted", not "not present")`
    and verbatim:
    `  uncounted project=apps/project-management-app debt_findings=0 suppressed_findings=19 suppressed_files=5`
    Wave 6's `collectUncountedProjects()` / `renderUncountedProjectLines()` do print unconditionally in
    `--check` mode. **The repair is real.**
  - **The real suppressed number for this app is 19 findings across 5 files** (was 10 across 4 at wave 6).
    The rise is entirely new *test fixtures*, not new style debt: the three named files are
    `project-view-empty-states.test.tsx` (`surface=test_fixture`, 9),
    `scripts/quality/check-app-css-raw-units.test.mjs` (`test_fixture`, 5) and
    `logic/workloadPlanning.test.ts` (`test_fixture`, 2). `src/style/app.css` is unchanged at **2**, and
    both of its findings remain benign — a hex inside a prose comment and
    `--brand-primary: var(--palette-blue-500);`, a token source doing what a token source is for.
  - *Blind spot found and closed in this wave:* the per-project file list is capped at 3 and the cap was
    applied **silently**. PM has 5 suppressed files and printed 3 — with `app.css`, the exact file this
    reopen is about, **below the cut**, because two test fixtures out-rank it. A truncated list that looks
    complete is the same defect class as a suppressed zero that looks clean. `renderUncountedProjectLines()`
    now appends `... N more suppressed file(s) not shown (list capped at 3; regenerate the report for the
    full per-file breakdown)` whenever `suppressedFiles` exceeds the number printed. Measured live for PM:
    `... 2 more suppressed files not shown`; and for the worst project, `... 66 more suppressed files not shown`.
  - *Gate semantics deliberately untouched.* Allowlist behaviour, severity assignment and
    `shouldFailForDebt` are unchanged; `debt_files=10 debt_findings=77` before and after this edit
    (delta 0), exit stays 1 for the same pre-existing non-PM debt. No peer lane's exit code moves.
  - *Tests:* 3 added to `audit-design-tokenization.test.mjs` (25 → 28 in that file), asserting behaviour:
    a truncated list announces the count it withheld, the named files are still the worst offenders and
    not an arbitrary slice, singular/plural is correct, and a complete list carries **no** notice (so the
    line cannot become noise a reader learns to skip). `bun run --cwd apps/app-shell-app/model-inventory test`
    → **33 pass / 0 fail**; `check-types` → exit 0.
  - *One caveat for anyone citing the JSON artifact:* `--check` mode prints `report_not_written`, so
    `apps/app-shell-app/model-inventory/design-tokenization-audit.json` is **not** refreshed by the gate.
    The copy on disk at the time of writing reads `filesScanned 8612 / debtFindings 76 / suppressedFindings 12018`
    (identity `12094 = 76 + 12018` holds) while the live gate reads 8656 / 77 / 12029. **Cite the CLI, not
    the artifact**, unless you have just regenerated it.
  - **Both of wave 4's blockers are STILL OPEN and both are outside this partition, so the row cannot close:**
    (1) `check-app-css-raw-units.mjs` is still unwired — `grep -n "projects-css-raw-units\|check-app-css-raw-units" package.json`
    → no match; root `package.json` is shared by five concurrent agents. (2) `apps/project-management-app/package.json`
    still has no `test` script, so the gate's 21 tests are picked up by no suite. Re-measured manually green
    this wave: the script → `residual=15 baseline=15`, `OK`, exit 0; its tests → 21 pass / 0 fail.
    **Manual green is still not a gate. Do not close this row on it.**

## Current Evidence Pass - 2026-08-03

This pass adopted this existing PM design-system gap lane and re-measured the current dirty checkout at `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/5ad7bfa3ee11d73840e7953f55dfbddbabd9a6fa93ea7fe03e7932038aee626b`. Findings are source/test evidence only; no local browser/server proof was collected.

Evidence:

- `bun apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs --list` passed: `raw_literals_total=230`, `residual_absolute_length=15`, `residual=15 baseline=15`. The residual entries remain the tooltip radius at `app.css` L750 and the remote-cursor geometry block at L1383-L1430.
- `bun test apps/project-management-app/scripts/quality/check-app-css-raw-units.test.mjs` passed: 21 tests, 46 assertions.
- `bun test apps/project-management-app/src/app/projects-collaboration-design-system-reuse.test.ts apps/project-management-app/src/app/projects-dimension-token-resolution.test.ts apps/project-management-app/src/app/project-token-states.test.ts apps/project-management-app/src/app/navigation.test.ts` passed: 19 tests, 71 assertions.
- `bun run quality:app-style-contracts` passed for 11 apps; Projects reported 464 files, 37 tracked classes, and 29 tracked tokens.
- `bun run quality:accessible-tokens` passed for 21 semantic pairs in light and dark themes.
- `bun run check:handrolled-buttons` failed. Current PM count is `project-management-app: 313 -> 340 (+27)`, so the button migration row remains the highest-confidence PM design-system gap. Top PM concentrations from `rg -c "<button\\b"` include `TasksWorkspacePage.tsx` 45, `LogsPage.tsx` 28, `TaskDetailPanel.tsx` 25, `CollaborationExpansionPage.tsx` 25, `TableView.tsx` 16, `AirtableExplorer.tsx` 13, `RBACPage.tsx` 13, `ScheduleWorkspacePage.tsx` 12, `ProjectsDataPage.tsx` 12, `ProjectsHeader.tsx` 10, `ScrollsLibraryPage.tsx` 10, `TimelineView.tsx` 10, and `Sidebar.tsx` 9.
- `bun run quality:design-tokens` failed repo-wide with `debt_files=10 debt_findings=81`, but the PM project row was `debt_findings=0 suppressed_findings=97 suppressed_files=12`. The PM suppression list is now dominated by test fixtures; `src/style/app.css` was not in the top three printed files because the list is capped. Treat this as "PM has allowlisted/suppressed matches, not active PM debt from this gate."
- Root `package.json` still has no `quality:projects-css-raw-units` or equivalent script for `apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs`. The app package now has a `test` script, but it runs only `src/app` and `src/features`; it still does not pick up `apps/project-management-app/scripts/quality/check-app-css-raw-units.test.mjs`.
- `TaskCreatePanel.tsx` and `TaskDetailPanel.tsx` still use raw native form controls. Current source scan found `TaskCreatePanel.tsx` with 4 `<button>`, 11 `<input>`, and 7 `<select>` tags; `TaskDetailPanel.tsx` with 25 `<button>`, 31 `<input>`, 11 `<select>`, and 1 `<textarea>` tags. No `@wa-aas/forms` import was present in either file.
- Corrected source/docs drift for the admin design-system stylesheet path: the live file is `design_system/tokens/CSS/surfaces/project-admin-design-system.css`, matching the `next.config.ts` alias. `project-admin-design-system-catalog.ts` and the closed duplication checklist no longer point at the removed `design_system/base/projects/project-admin-design-system.css` path.

Current gap order from this pass:

1. Hand-rolled buttons remain open and have grown to `+27` over baseline.
2. Forms density remains open in `TaskCreatePanel.tsx` and `TaskDetailPanel.tsx`.
3. Raw CSS unit residual remains stable at 15, but the raw-unit checker is still not wired as a root quality gate.
4. PM token imports and `@wa-aas/ui-kit` consumption look healthy in the focused source tests; no legacy `@wa-aas/ui` import was found in PM source.
5. Admin design-system catalog path drift found in this pass is fixed.

## Closure Execution Update - 2026-08-03

Backlink: `PROJECT_MANAGEMENT_DESIGN_SYSTEM_GAP_CLOSURE_EXECUTION_CHECKLIST_2026-08-03.md`.

This follow-up pass closed the current ratchet and targeted task-panel density work without re-baselining the hand-rolled button gate.

Evidence:

- `bun run check:handrolled-buttons` still exits 1 for non-PM apps only: `chat-app: 289 -> 358 (+69)`, `app-shell-app: 616 -> 643 (+27)`, `desktop: 0 -> 6 (+6)`, and `game-app: 0 -> 1 (+1)`. `project-management-app` is absent from the failure output.
- The authoritative TypeScript JSX parser scan now reports **2** actual native `<button>` controls across `apps/project-management-app/src/app` and `apps/project-management-app/src/features`: `error.next.tsx:9` and `global-error.next.tsx:11`. These are documented Next error-boundary reset exceptions; all product/app controls use shared `Button`, and every `Button` opening tag has an explicit `variant`.
- `TaskCreatePanel.tsx`, `TaskCreateCustomFieldInput.tsx`, and `TaskDetailPanel.tsx` now use `@wa-aas/ui-kit/primitives` for `Button`, `Input`, `Textarea`, `Select`, and `Checkbox`. The focused scan `rg -n "<input\\b|<select\\b|<textarea\\b|<button\\b"` across those three files returns no matches. This closes the targeted task-panel form-control migration under the execution checklist's chosen model; the older `@wa-aas/forms-react` wording remains a broader product/schema decision, not what this pass imported.
- Root/app raw-unit wiring is now present and green: `bun run quality:projects-css-raw-units` passes with `raw_literals_total=230`, `residual_absolute_length=15`, `residual=15 baseline=15`; `bun run test:projects-css-raw-units` passes 21 tests with 46 assertions.
- Focused PM source tests passed after the migrations: 153 tests, 0 failures, 527 assertions across accessibility names, task-detail keyboard, collaboration DS reuse, log fault states, route-state behavior, Scrolls contracts, workflow render controls, text overflow, reduced motion, and forced-colors tests. `projects-wcag-accessible-names.test.ts` includes the task-panel primitive guard for `TaskCreatePanel.tsx`, `TaskCreateCustomFieldInput.tsx`, and `TaskDetailPanel.tsx`.
- Focused lint passed for the touched files, broad PM component Biome lint exited 0 with only one pre-existing `noUselessFragments` info in `workspace-page-shell.tsx`, and the parser scan confirmed `button_without_variant_count=0`.
- App-level `check-types` still fails on unrelated/non-button issues (`__probe2.ts`, mock context numeric/string mismatches, workflow import outcome narrowing in the template model/gallery/tests, checkout-core type resolution, and `next/script`).
- Direct runtime proof is complete for this PM design-system gap: `dev:raw` on `127.0.0.1:3024` served `/projects/admin/design-system?lab=true&seed=true`; Playwright desktop screenshot `/tmp/pm-admin-design-system-1280.png` rendered the real `Projects Design System` page. Mobile and keyboard proof were captured from an authenticated local-production PM server on `127.0.0.1:3031`: `/tmp/pm-design-system-3031-mobile-auth.png` renders the real 390px design-system page, and `/tmp/pm-design-system-runtime-3031.json` records login status `200`, `headingVisible=true`, `copyInventoryVisible=true`, `tabsVisible=true`, and a ten-step focus sequence through named shell and design-system controls. Earlier failed Docker/dev attempts remain provenance for the runtime lane, not open blockers.

Current gap order after this follow-up:

1. PM design-system source/style/runtime closure is complete under `PROJECT_MANAGEMENT_DESIGN_SYSTEM_GAP_CLOSURE_EXECUTION_CHECKLIST_2026-08-03.md`.
2. App-level typecheck remains blocked by unrelated/non-button diagnostics.
3. Raw CSS unit residual remains stable at 15 and the ratchet is wired/tested; tokenizing or re-bucketing those documented exceptions remains an owner/product decision outside this closure.
4. Native product buttons are closed; only the two Next error-boundary reset buttons remain as documented exceptions.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
