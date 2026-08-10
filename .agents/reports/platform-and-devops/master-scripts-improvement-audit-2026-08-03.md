# Master Scripts Improvement Audit - 2026-08-03

Status: audit complete; no generator behavior changed in this pass.

Checklist: `.agents/Scrolls/checklists/master-scripts-audit-2026-08-03.md`

## Scope

This audit reviews the repo-owned master and refresh scripts that maintain the `.agents` control surfaces, report indexes, strategy indexes, checklist RYG surfaces, and memory index. It focuses on command contracts, dependency order, check modes, write safety, and test gaps.

Out of scope for this pass:

- Rewriting generated outputs by hand.
- Rerunning broad write generators after the audit artifacts are written.
- Changing checklist state or archiving checklist files.

## Script Family

| Surface | Package alias | Script | Primary output |
| --- | --- | --- | --- |
| Memory index | `memory:refresh` | `services/project-management/project-mangement-service/memory-refresh/src/index.js` | `.agents/MEMORY.md` |
| Master Chief report | `report:master-chief` | `apps/app-shell-app/platform-ops/scripts/quality/master-chief-report.mjs` | `.agents/reports/index-reports/MASTER_CHIEF_REPORT.md` |
| Master index | `index:refresh` | `scripts/quality/refresh-indexes.mjs` | multiple index and inventory artifacts, ending with `.agents/INDEX.md` |
| Master index check | `index:check` | `scripts/quality/check-index-accuracy.mjs` | link-integrity report, optional `.agents/INDEX.md` write |
| Strategy verification | `strategy:verify` | `scripts/quality/strategy-verify.mjs` | strategy verification report and snapshots when `--write` is used |
| Master Strategist re-roll | `strategy:reroll` | `scripts/quality/strategy-reroll.mjs` | timestamped strategy re-roll artifact plus Master Strategist attachment |
| Report-doc index | `strategy:report:index` | `scripts/quality/strategy-report-index.mjs` | `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md` and JSON |
| Checklist RYG index | `checklists:refresh` | `services/project-management/project-mangement-service/checklist-refresh/src/index.js` | `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` and JSON |

The root `scripts/quality/*.mjs` copies inspected for this family are byte-identical to the App-Shell platform-ops copies today. That reduces immediate drift risk, but the duplication still needs an ownership rule.

## Findings

### P1 - There is no single master orchestrator

Evidence:

- `package.json:135-136` exposes the Master Chief report as a separate command.
- `package.json:250-252` exposes the master index refresh as a separate command.
- `package.json:271-280` exposes strategy verification, strategy re-roll, and report-doc indexing as separate commands.
- `package.json:314-317` exposes checklist refresh commands separately.
- `refresh-indexes.mjs:8-154` refreshes index and inventory artifacts, but does not run `strategy:verify:write`, does not run a Master Strategist re-roll, and does not run `report:master-chief`.

Impact:

The user has to remember and manually sequence multiple "master" commands. That makes successful local runs easy to confuse with full freshness, especially because `index:refresh` sounds broader than it is.

Recommended improvement:

Add a top-level orchestrator, for example `master:refresh` and `master:refresh:check`, with a dependency graph and an explicit task list. A conservative write sequence would be:

1. `checklists:refresh`
2. `strategy:verify:write`
3. `strategy:reroll --all --write --section all --main-report .agents/Scrolls/indexes/MASTER_STRATEGIST.md`
4. `strategy:report:index index`
5. `report:master-chief`
6. `index:reports:refresh`
7. `index:refresh` or a scoped final pass for the refreshed surfaces
8. `memory:refresh` after the stale memory path issues below are fixed

The orchestrator should support `--check`, `--dry-run`, `--only`, `--continue-on-error`, and `--json`.

### P1 - Several check modes are existence checks, not freshness checks

Evidence:

- `master-chief-report.mjs:406-413` only checks that `MASTER_CHIEF_REPORT.md` and upstream `REPORT_DOC_INDEX.json` exist.
- `refresh-indexes.mjs:105-135` declares `check: null` for the script-test index, checklist RYG index, and report-doc index tasks.
- `refresh-indexes.mjs:293-320` falls back to output existence checks for tasks without a check command.
- `strategy-reroll.mjs:539-547` verifies only that a selected output exists and is linked from the main report.
- `strategy-reroll.mjs:577-580` requires an explicit `--output` for check mode, so there is no canonical latest-artifact check.

Impact:

`--check` can pass while generated content is stale, internally inconsistent, or based on an outdated upstream JSON file. This weakens CI usefulness and makes master-script runs hard to trust.

Recommended improvement:

Define a shared check contract:

- Existence of all expected outputs.
- Parseability of JSON sidecars.
- Markdown and JSON generatedAt consistency.
- Upstream generatedAt consistency where one output depends on another.
- Expected count or content-hash comparison for deterministic generators.
- Clear stale/fresh status in `--json` output.

### P1 - `.agents` write preflight is inconsistent

Evidence:

- `check-index-accuracy.mjs:648-650` writes `.agents/INDEX.md` directly when `--write` is passed.
- `master-chief-report.mjs:449-451` writes report markdown and JSON directly.
- `strategy-reroll.mjs:597-600` writes the timestamped artifact and updates the Master Strategist report directly.
- The current Docker checkout exposes `.agents` through a read-only 9p mount, so writes require the matching host checkout path.

Impact:

Scripts fail late with filesystem errors in this workspace class. A late failure after upstream steps can leave partial outputs or force the operator to repeat expensive scans.

Recommended improvement:

Add a shared write-target preflight before any master script starts mutating:

- Check every planned output directory for writability.
- Detect `EROFS` and print the current mount source from `findmnt -T .agents` when available.
- Offer a documented host-checkout workflow or `--output-root /tmp/...` for check/dry-run comparison.
- Fail before running expensive upstream generators when outputs cannot be written.

### P2 - Some generated command text and smoke tests point at stale paths

Evidence:

- `strategy-report-index.mjs:404` renders "regenerate with `bun run report:index`", but `package.json` exposes `strategy:report:index`.
- `strategy-report-index.mjs:694-696` usage text documents only direct `node` calls.
- `memory-refresh/src/index.js:69-80` prints help for the old `services/sandbox/memory-refresh` path.
- `services/project-management/project-mangement-service/memory-refresh/scripts/smoke-test.js:21-35` still requires `services/sandbox/memory-refresh/...`.

Impact:

Operators following generated instructions run commands that do not exist or inspect the wrong service path. The stale memory smoke test can fail even though the active generator exists.

Recommended improvement:

Centralize command labels for generated prose and tests, then update:

- Report-doc generated footer to `bun run strategy:report:index -- index`.
- Strategy report-index usage text to include package aliases.
- Memory refresh help text to the current project-management service path.
- Memory refresh smoke test required paths to the current location.

### P2 - Master Strategist re-rolls are not idempotent by default

Evidence:

- `strategy-reroll.mjs:573-574` creates a new timestamped output path by default.
- `strategy-reroll.mjs:491-517` appends a new managed attachment bullet unless the exact link already exists.
- `strategy-reroll.mjs:597-600` writes the new file and updates the main report.

Impact:

Every broad re-roll creates another timestamped artifact and another Master Strategist attachment. That is useful for history, but it makes "refresh latest state" noisy and produces untracked files unless the operator intentionally tracks or prunes them.

Recommended improvement:

Add an explicit latest mode:

- `--latest` writes to a stable path such as `.agents/reports/strategy-reroll-latest.md`.
- `--archive` or `--snapshot` keeps the current timestamped behavior.
- `--check-latest` validates that the stable artifact is linked and matches the current selection.

### P2 - `index:refresh` task order needs a sharper dependency boundary

Evidence:

- `refresh-indexes.mjs:81-85` runs the companion reports for index documents before later index outputs are regenerated.
- `refresh-indexes.mjs:115-135` regenerates checklist RYG and report-doc index later in the same task list.
- `refresh-indexes.mjs:148-152` regenerates the master `.agents` index last.

Impact:

If companion reports are meant to summarize the final index state, they can lag behind files generated later in the same run. If they are intentionally a pre-pass, the command name and task order do not explain that boundary.

Recommended improvement:

Either move `index-companion-reports` after the index outputs it summarizes, or split the orchestration into named phases such as `pre-index-report-refresh`, `index-generation`, and `post-index-report-refresh`.

### P2 - Machine-readable output is not normalized

Evidence:

- `check-index-accuracy.mjs:38-42` supports `--json`.
- `strategy-reroll.mjs:520-530` and `strategy-reroll.mjs:584-585` support JSON in list/report paths.
- `master-chief-report.mjs:406-413` has no JSON check output.
- `checklists:refresh --dry-run` prints markdown, while the write path emits both markdown and a JSON sidecar at `checklist-refresh/src/index.js:2120-2125`.

Impact:

CI, delegated agents, and higher-level orchestrators cannot consume all master-script results the same way. They have to parse human logs or infer state from file existence.

Recommended improvement:

Adopt a common result shape for master scripts:

```json
{
  "status": "ok",
  "mode": "check",
  "generatedAt": "2026-08-03T00:00:00.000Z",
  "outputs": [],
  "changed": [],
  "warnings": [],
  "failures": []
}
```

### P2 - Test coverage does not match the master-script risk surface

Evidence:

- Strategy re-roll has focused tests.
- Checklist refresh has smoke and surface gate tests.
- Memory refresh smoke coverage points at stale paths.
- No focused tests were found for Master Chief freshness checks, `refresh-indexes.mjs` task graph/order, `.agents` write preflight, or generated command label drift.

Impact:

The highest-value failure modes are orchestration and stale-output problems, but the current tests mostly cover leaf behavior.

Recommended improvement:

Add targeted tests before broad orchestration changes:

- Memory refresh smoke test for the current path.
- Report-doc generated command label test.
- Master Chief `--check` stale-upstream test.
- Refresh-indexes task graph snapshot test.
- Shared write-preflight unit test using a temporary read-only output directory.

### P3 - Root and App-Shell script copies need an ownership rule

Evidence:

- The inspected root `scripts/quality/*.mjs` files are byte-identical to their App-Shell platform-ops copies today.
- Package aliases call a mix of root scripts and App-Shell platform-ops scripts.

Impact:

The duplication is currently harmless, but it is easy for one copy to drift without test coverage or a copy-sync check.

Recommended improvement:

Choose one of these patterns:

- Keep root scripts as stable CLI shims that import the App-Shell implementation.
- Keep byte copies, but add a copy-sync check and document the source of truth.
- Move package aliases to one owning location and leave compatibility wrappers for old paths.

### P3 - Some generated diffs are volatile

Evidence:

- The master index script reports generatedAt age and file mtime notes.
- Recent master index runs changed age text even when the linked documents were otherwise unchanged.

Impact:

Volatile age text makes committed diffs noisy and can hide meaningful generated-output changes.

Recommended improvement:

For committed index surfaces, separate volatile runtime observations from stable generated catalogs. Keep exact ages in JSON/check output, but prefer stable dates or stale/fresh buckets in committed markdown.

## Recommended Implementation Order

1. Fix stale command/path text for report-doc index and memory refresh.
2. Fix memory refresh smoke coverage.
3. Add shared write-target preflight and reuse it from Master Chief, Master Strategist, and Master Index writes.
4. Strengthen `--check` for Master Chief and strategy re-roll.
5. Add a stable latest mode for strategy re-roll.
6. Add a top-level `master:refresh` orchestrator with dry-run/check/json modes.
7. Revisit `index:refresh` task order after the orchestrator establishes the intended dependency graph.
8. Add a copy-sync or wrapper strategy for duplicated root/App-Shell quality scripts.

## Verification Notes

- Repo instructions and `.agents` mount mode were checked before writing audit artifacts.
- Script contracts were inspected from current workspace source files.
- No generated master outputs were hand-edited.
- The audit checklist tracks implementation follow-ups separately so no unimplemented script changes are marked complete.

