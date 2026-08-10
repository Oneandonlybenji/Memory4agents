# Claude RYG Command Implementation How-To

Last updated: 2026-06-30
Status: implementation strategy
Owner lane: agent operations / checklist execution
Scope: `.agents/models/claude/commands/{red,yellow,green}.md`, `.agents/models/claude/workflows/{ryg-scout,green-execute}.js`, and repo script aliases that make those commands repeatable.

## Goal

Make the Claude `/red`, `/yellow`, and `/green` checklist commands operational from both Claude Code slash commands and repo-owned Bun scripts.

The current command docs and Workflow files are present and discoverable. The missing piece is a deterministic repo runner that resolves RYG buckets into checklist lists, validates paths, emits Workflow arguments, writes a plan/report, and exposes stable `checklists:claude:*` aliases.

## Current State

Claude discovery is wired:

- `.claude/commands` is a symlink to `.agents/models/claude/commands`.
- `.claude/workflows` is a symlink to `.agents/models/claude/workflows`.

Existing slash commands:

- `/red` resolves `Roadmap Milestone 1` through `Roadmap Milestone 5` from `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`, then launches Workflow `ryg-scout`.
- `/yellow` resolves `Yellow 1 - active`, `Yellow 2 - stalled`, `all`, or a Yellow-2 category, then launches Workflow `ryg-scout`.
- `/green` resolves execution modes (`easy-wins`, `catch-up`, `focus`, `focus-fire`, `new`) and launches Workflow `green-execute` for real implementation work.

Existing Workflow scripts:

- `.agents/models/claude/workflows/ryg-scout.js` expects `args.checklists`, `args.bucketLabel`, and `args.root`.
- `.agents/models/claude/workflows/green-execute.js` expects `args.checklists`, `args.mode`, `args.policy`, `args.owner`, `args.lockRoot`, and `args.root`.
- These files rely on Claude Workflow runtime globals such as `args`, `log`, `agent`, `parallel`, and `pipeline`. Treat them as Claude runtime assets, not direct Node/Bun CLIs.

Existing runnable repo scripts:

- `services/App-Shell/repo-markdown-ingestor/package.json` exposes `checklists:claude`, `checklists:claude:plan`, and Claude model throttle aliases.
- `launch/package.json` exposes the Claude model throttle aliases, but not the general `checklists:claude` coordinator aliases.
- `.agents/models/claude/commands/checklist:claude.md` documents `bun run checklist:claude`, while the package scripts currently use `checklists:claude`.

The RYG index labels currently match the slash command docs:

- `Yellow 1 - active`
- `Yellow 2 - stalled`
- `Roadmap Milestone 1` through `Roadmap Milestone 5`
- `Roadmap 2 - verifying & filtering`

The JSON index has checklist metrics, but not rendered group memberships. The runner should parse markdown section membership from `CHECKLIST_RYG_INDEX.md` and join against `CHECKLIST_RYG_INDEX.json` for `open`, `done`, `ease`, `status`, and estimates.

## Implementation Shape

Add one shared resolver/runner script:

`services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js`

Script contract:

```bash
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js --command red --target 1 --json
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js --command yellow --target product --json
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js --command green --mode easy-wins --json
```

Required options:

- `--command red|yellow|green`
- `--target <value>` for red/yellow selection
- `--mode easy-wins|catch-up|focus|focus-fire|new` for green selection

Useful options:

- `--index .agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`
- `--json-index .agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json`
- `--root .`
- `--limit <n>`
- `--owner <id>`
- `--lock-root <absolute path>`
- `--allow-large`
- `--write-report`
- `--json`

Outputs:

- A resolved checklist list: `{ key, path, status, open, done, ease }`.
- A `workflow` object ready for Claude Workflow invocation.
- A human report with guard warnings and next steps.
- Optional report files under `.agents/Scrolls/reports/claude-ryg-command-plan.{md,json}`.

Do not make this runner flip checkboxes or implement work directly. The first implementation should be a deterministic resolver and safety gate. Mutating checklist files stays inside the existing Claude Workflow runtime until a separate verified apply engine exists.

## Red Implementation

Inputs:

- `--command red --target 1|2|3|4|5|all`

Behavior:

1. Parse `CHECKLIST_RYG_INDEX.md`.
2. Extract checklist links from `### Roadmap Milestone N` sections.
3. Dedupe paths for `all`.
4. Drop missing checklist files and report index drift.
5. Emit:

```json
{
  "workflow": {
    "name": "ryg-scout",
    "args": {
      "checklists": [],
      "bucketLabel": "Roadmap Milestone 1",
      "root": "."
    }
  }
}
```

Safety gates:

- Stop if no paths resolve.
- Warn if a target path is missing.
- Do not call `checklist-refresh` automatically. Print the dry-run command after Workflow edits:

```bash
node services/project-management/checklist-refresh/src/index.js --dry-run
```

## Yellow Implementation

Inputs:

- `--command yellow --target 1|2|all|product|design|platform|security|data`

Behavior:

1. Parse `### Yellow 1 - active`.
2. Parse `### Yellow 2 - stalled`.
3. For category targets, parse the exact `####` category heading.
4. Dedupe paths.
5. Join JSON metrics for open count and ease.
6. Emit Workflow `ryg-scout` args with `bucketLabel`.

Category map:

- `product` -> `App & Product Completion`
- `design` -> `Design System & UI Quality`
- `platform` -> `Platform, Runtime & Infrastructure`
- `security` -> `Security, Auth & Compliance`
- `data` -> `Data, Automation & Integrations`

Safety gates:

- Warn when more than 20 checklists resolve.
- Warn when any path contains `/runtime-source/`.
- Require `--allow-large` before returning an executable Workflow plan for large selections; otherwise return a plan-only result.

## Green Implementation

Inputs:

- `--command green --mode easy-wins|catch-up|focus`

Candidate rules:

- `easy-wins`: parse `Yellow 1 - active`, sort by open count ascending, then ease descending, skip `/runtime-source/`, default limit 8.
- `catch-up`: parse Yellow-2 categories, take the top 2 to 3 per category by ease descending and open count ascending, skip `/runtime-source/`.
- `focus`: parse `Yellow 1 - active`, pick a bounded subset, use `policy: "inplace-sequential"`.

Lock rules:

- Generate an owner if not provided: `green-<timestamp>-<pid>`.
- Require an absolute lock root. Default should be `<repo-root>/.agents/Scrolls/checklists/.swarm-locks`.
- Validate the lock script before execution:

```bash
bash -n .agents/models/claude/green-lock.sh
bash .agents/models/claude/green-lock.sh list
```

Workflow output:

```json
{
  "workflow": {
    "name": "green-execute",
    "args": {
      "checklists": [],
      "mode": "easy-wins",
      "policy": "worktree-parallel",
      "owner": "green-...",
      "lockRoot": "/abs/path/.agents/Scrolls/checklists/.swarm-locks",
      "root": "."
    }
  }
}
```

Keep `focus-fire` and `new` as slash-command guided flows until the target object is better specified. They need extra human input and should not be reduced to bucket parsing.

## Package Aliases

Add aliases in `services/App-Shell/repo-markdown-ingestor/package.json`:

```json
{
  "checklists:claude:ryg": "bun --no-install scripts/claude-ryg-command-runner.js",
  "checklists:claude:red": "bun --no-install scripts/claude-ryg-command-runner.js --command red",
  "checklists:claude:yellow": "bun --no-install scripts/claude-ryg-command-runner.js --command yellow",
  "checklists:claude:green": "bun --no-install scripts/claude-ryg-command-runner.js --command green"
}
```

Add matching path-forwarding aliases in `launch/package.json`:

```json
{
  "checklists:claude:ryg": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js",
  "checklists:claude:red": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js --command red",
  "checklists:claude:yellow": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js --command yellow",
  "checklists:claude:green": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js --command green"
}
```

Also choose one of these fixes for the existing singular/plural drift:

1. Update `.agents/models/claude/commands/checklist:claude.md` to use `checklists:claude`.
2. Add compatibility aliases named `checklist:claude` and `checklist:claude:plan`.

Prefer option 2 if backwards compatibility matters for existing Claude command habits.

## Slash Command Updates

After the runner exists, reduce drift in the command docs:

- `/red`: call the runner to resolve `--target`, print the returned plan, then invoke Workflow with the returned `workflow` object.
- `/yellow`: call the runner to resolve `--target`, preserve the large-selection guard, then invoke Workflow with the returned `workflow` object.
- `/green`: call the runner to resolve mode candidates and lock metadata, then invoke Workflow with the returned `workflow` object.

Keep the current command docs as UX guidance. The runner should own parsing and candidate selection.

## Test Plan

Add:

- `services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.test.js`

Test cases:

- Red `1` resolves only `Roadmap Milestone 1`.
- Red `all` dedupes across all five milestones.
- Yellow `1` resolves only `Yellow 1 - active`.
- Yellow `product` resolves the `App & Product Completion` subsection.
- Yellow large selection returns a guard warning without `--allow-large`.
- Green `easy-wins` sorts by low open count and skips `/runtime-source/`.
- Green lock root is absolute.
- Missing checklist paths are reported as drift and excluded.
- Workflow JSON has the expected `name` and `args` for each command.

Focused verification commands:

```bash
node --check services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.js
node services/App-Shell/repo-markdown-ingestor/scripts/claude-ryg-command-runner.test.js
bash -n .agents/models/claude/green-lock.sh
node --check services/App-Shell/repo-markdown-ingestor/scripts/claude-model-usage-throttle.js
node --check services/App-Shell/repo-markdown-ingestor/scripts/claude-checklist-coordinator.js
```

Manual smoke examples:

```bash
bun run --cwd services/App-Shell/repo-markdown-ingestor checklists:claude:red -- --target 1 --json
bun run --cwd services/App-Shell/repo-markdown-ingestor checklists:claude:yellow -- --target product --json
bun run --cwd services/App-Shell/repo-markdown-ingestor checklists:claude:green -- --mode easy-wins --json
```

## Execution Checklist

- [ ] Create `claude-ryg-command-runner.js`.
- [ ] Parse markdown headings from `CHECKLIST_RYG_INDEX.md`.
- [ ] Join path metrics from `CHECKLIST_RYG_INDEX.json`.
- [ ] Implement red target resolution.
- [ ] Implement yellow target resolution and large-selection guard.
- [ ] Implement green `easy-wins`, `catch-up`, and `focus` candidate resolution.
- [ ] Emit Workflow-ready JSON for `ryg-scout` and `green-execute`.
- [ ] Write optional markdown and JSON plan reports under `.agents/Scrolls/reports`.
- [ ] Add service package aliases.
- [ ] Add launch package aliases.
- [ ] Fix or alias the singular `checklist:claude` command drift.
- [ ] Update `/red`, `/yellow`, and `/green` docs to delegate parsing to the runner.
- [ ] Add runner unit tests.
- [ ] Run focused syntax and unit checks.
- [ ] Smoke all three command families against the live RYG index.

## Known Risks

- The Workflow files are Claude runtime assets, so a repo script should not try to execute them with Node/Bun.
- Worktree-parallel behavior depends on Claude Workflow isolation support; prove it with one easy-win before running a wider swarm.
- `.agents/Scrolls` can be ignored by git, so use direct path checks instead of relying only on broad git status.
- The generated RYG index should not be hand-edited. Use `checklists:refresh` or the checklist-refresh script after Workflow edits.
