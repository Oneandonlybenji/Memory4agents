# Codex RYG Command Setup How-To

Last updated: 2026-07-26
Status: implemented - refreshed native-agent discovery smoke pending
Owner lane: agent operations / checklist execution
Scope: Codex equivalent setup for the Claude `/red`, `/yellow`, and `/green` checklist commands.

## Goal

Set up the red/yellow/green checklist workflow for Codex without pretending Codex uses the same command runtime as Claude.

Claude already has repo-discoverable command files under `.claude/commands` and Workflow files under `.claude/workflows`. Codex should use the repo's existing checklist coordinator, Git-lane worker model, and Codex skills/prompts surfaces instead.

## Current Repo State

Codex assets now exist:

- `.agents/models/codex/ORCHESTRATION.md`
- `.agents/models/codex/WORKFLOW_PARITY.md`
- `.agents/models/codex/commands/checklist:codex.md`
- `.agents/models/codex/commands/multi-agent:codex.md`
- `.agents/models/codex/agents/**`
- `.agents/models/codex/sync-agents.mjs`
- `.agents/models/codex/audit-harness.mjs`
- `.agents/models/codex/prompts/{red,yellow,green}.md`
- `.agents/models/codex/skills/codex-ryg-checklists/SKILL.md`
- `.agents/models/codex/sync-ryg-prompts.mjs`
- `services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js`
- `services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js`
- `services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js`
- `services/App-Shell/repo-markdown-ingestor/scripts/swarm-model-registry.js`
- `services/App-Shell/repo-markdown-ingestor/scripts/swarm-claim-ledger.js`
- `services/App-Shell/repo-markdown-ingestor/scripts/swarm-worker-runtime.js`
- `services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js`

Codex package aliases already exist in both `services/App-Shell/repo-markdown-ingestor/package.json` and `launch/package.json`:

- `checklists:codex`
- `checklists:codex:plan`
- `checklists:codex:usage`
- `checklists:codex:swarm:questions`
- `checklists:codex:throttle:{med,high,xhigh}` and matching `:reserve` aliases
- `checklists:claude` and `checklists:claude:plan` in both the service and launch packages
- `checklists:claude:throttle:{med,high,xhigh}` and matching `:reserve` aliases
- `checklists:swarm:models`, `checklists:swarm:claims`, and `checklists:swarm:test`

Model ids are discovered at launch. `med`, `high`, and `xhigh` are effort profiles and never stand in for a model identity.

Instruction discovery:

- The root `AGENTS.md` points Codex at `.agents/AGENTS.md` and the compact worker bootstrap.
- Orchestration, workflow parity, and this RYG implementation history are conditional references, not blanket startup reads.
- Codex discovers project instructions through `AGENTS.md`/`AGENTS.override.md` from the project root down to the working directory.

Important product/runtime difference:

- Codex custom prompts live under the local Codex home, for example `~/.codex/prompts`, and are invoked as `/prompts:<name>`.
- Codex custom prompts are deprecated in favor of skills for reusable instructions.
- Files under `.agents/models/codex/commands` are useful repo source files, but they are not automatically loaded as Codex CLI slash commands from that path.

Official Codex reference used: `https://developers.openai.com/codex/codex-manual.md` sections on `AGENTS.md`, Custom Prompts, and Slash commands in Codex CLI.

## Cross-Provider Swarm Controls

Codex and Claude now share the same launch controls:

- `swarm-model-registry.js` detects the active provider model at launch and attaches a separate `med`, `high`, or `xhigh` effort profile.
- Codex consumes the observed local rate-limit remaining percentage when pacing profile token limits.
- Claude requires `--usage-command`/`--usage-file` data, or the operator must pass `--allow-usage-unknown`; unknown usage does not launch silently.
- `swarm-worker-runtime.js` atomically claims every assigned checklist, records a planned reservation, launches the provider CLI, records observed completion usage, and releases its claims.
- Codex and Claude use the same writable `services/App-Shell/repo-markdown-ingestor/reports/.swarm-locks` claim ledger, so the providers cannot write the same checklist concurrently even when `.agents` is mounted read-only.
- Cohort selection re-reads the live checklist before launch and rejects closed, generated-only, stale, wrong-lane, externally blocked, or over-batch candidates.
- The topology is fixed at one conductor, at most two independent workers, and one QA verifier. A batch can contain at most five checklists, and all tasks from one checklist stay with one writer.

Fixed Yellow 1 examples:

```bash
bun run --cwd launch checklists:codex -- --cohort yellow1-2026-07-22 --lane bounded --profile high
bun run --cwd launch checklists:claude -- --cohort yellow1-2026-07-22 --lane verify-only --profile med --usage-command '<usage adapter>'
```

The valid phase lanes are `verify-only`, `bounded`, `large`, and `runtime`.

## Recommended Setup

Use three layers:

1. Repo instruction discovery: keep the root `AGENTS.md` shim short and selective.
2. Repo-owned execution: add deterministic Bun scripts and package aliases for red/yellow/green.
3. Codex UX: install local Codex prompts or a Codex skill that points at those scripts.

This keeps the source of truth in the repo while respecting how Codex actually loads reusable instructions.

## Layer 1 - Root `AGENTS.md` Shim

Keep `AGENTS.md` at the repo root as a short router, not a second copy of all guidance:

```md
# AGENTS.md

Before repo work, read `.agents/AGENTS.md`.

For Codex checklist or delegated-agent work, read
`.agents/models/codex/agents/CODEX_AGENT_BOOTSTRAP.md`.

Open the narrower reference only when it applies:

- native subagent routing: `.agents/models/codex/ORCHESTRATION.md`
- translating a Claude workflow: `.agents/models/codex/WORKFLOW_PARITY.md`
- selecting a red/yellow/green lane: `.agents/knowledge-base/Scrolls/strategies/codex-ryg-command-setup/README.md`

Follow the nearest nested `AGENTS.md` if one exists closer to the files being edited.
```

Verification:

```bash
codex --cd "$PWD" --ask-for-approval never "List the instruction files you loaded and summarize the repo setup rule."
```

If the session does not mention the root `AGENTS.md`, restart Codex from the repo root.

Generate and validate native project agents before a roster smoke:

```bash
bun run agents:sync:codex
bun run agents:sync:codex:check
bun run agents:audit:codex -- --local
```

## Layer 2 - Codex RYG Runner

Add one runner that resolves color/mode selection into Codex worker prompts and safe repo commands:

`services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js`

The runner should reuse the same RYG parsing rules documented for Claude, but output Codex-native execution plans instead of Claude Workflow objects.

Script contract:

```bash
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command red --target 1 --json
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command yellow --target product --json
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command green --mode easy-wins --json
```

Inputs:

- `--command red|yellow|green`
- `--target 1|2|3|4|5|recent|roadmap2|verifying|reverification|all|product|design|platform|security|data` (`recent` / `roadmap2` / `verifying` selects the recent Red verification lane; `3` / `reverification` selects Yellow 3 for the yellow command)
- `--mode easy-wins|catch-up|focus`
- `--profile med|high|xhigh`
- `--cohort yellow1-2026-07-22 --lane verify-only|bounded|large|runtime`
- `--limit <n>`
- `--allow-large`
- `--write-report`
- `--json`

Outputs:

- `checklists`: resolved paths with `open`, `done`, `ease`, `estimatedTokens.codex`, and category/milestone label.
- `codexPrompt`: ready-to-run prompt text for a Codex worker.
- `commands`: exact next commands for the conductor.
- `warnings`: large scope, missing checklist path drift, runtime-source paths, or missing profile reservation.
- Optional reports under `.agents/Scrolls/reports/codex-ryg-command-plan.{md,json}`.

Do not make this first runner edit checklist files directly. It should select, guard, and generate worker prompts. Actual edits stay with Codex worker sessions and the existing checklist verification discipline.

## Color Semantics For Codex

### Red

Purpose: scout never-touched roadmap checklists for work that is already done.

Codex behavior:

1. Parse `Roadmap Milestone N` from `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`, or use target `recent`, `roadmap2`, or `verifying` for `Roadmap 2 - verifying & filtering`.
2. Generate one read-only scout prompt per checklist or small batch.
3. Require concrete file/line evidence before proposing any checkbox flip.
4. Route verification through a separate Codex QA pass or conductor review before edits.

Recommended worker mode:

```bash
codex --cd "$PWD" "$(cat /tmp/<generated-red-scout-prompt>.md)"
```

### Yellow

Purpose: scout worked-on checklists for already-complete open rows.

Codex behavior:

1. Parse `Yellow 1 - active`, `Yellow 2 - stalled`, `Yellow 3 - failed archived-Green re-verification`, or a Yellow-2 category.
2. Warn on selections over 20 checklists.
3. Warn on `/runtime-source/` checklists.
4. Generate scout prompts that propose evidence-backed checkbox flips only.
5. Keep apply/verification separate.
6. Permit generated-only checklist rows only for sidecar entries explicitly marked `lane: yellow-3` when target `3`, `reverification`, or `all` includes that lane.

### Green

Purpose: do real implementation work to move checklists toward complete.

Codex behavior:

1. Use `checklists:codex:throttle:<profile>` to select and budget the detected model lane.
2. Use `checklist-codex.js` and `checklist-git-lane.js` patterns for branch/worktree isolation.
3. Generate implementation prompts that require:
   - using the assigned Git lane worktree before editing,
   - running the smallest relevant checks,
   - flipping only verified checklist rows,
   - reporting residual risk.

For green execution, prefer the existing coordinator before creating a custom launcher:

```bash
bun run --cwd launch checklists:codex:plan
bun run --cwd launch checklists:codex
```

Use the new RYG runner for color-specific candidate selection, then pass the selected checklist path into the existing coordinator or worker prompt.

## Layer 3 - Package Aliases

Add aliases in `services/App-Shell/repo-markdown-ingestor/package.json`:

```json
{
  "checklists:codex:ryg": "bun --no-install scripts/codex-ryg-command-runner.js",
  "checklists:codex:red": "bun --no-install scripts/codex-ryg-command-runner.js --command red",
  "checklists:codex:yellow": "bun --no-install scripts/codex-ryg-command-runner.js --command yellow",
  "checklists:codex:green": "bun --no-install scripts/codex-ryg-command-runner.js --command green"
}
```

Add matching path-forwarding aliases in `launch/package.json`:

```json
{
  "checklists:codex:ryg": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js",
  "checklists:codex:red": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command red",
  "checklists:codex:yellow": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command yellow",
  "checklists:codex:green": "bun --no-install ../services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js --command green"
}
```

Regenerate script indexes after adding aliases:

```bash
bun run checklists:refresh
bun run quality:scripts:check -- --json
bun run quality:scripts:inventory:check
bun run index:repo-scripts:check
```

## Layer 4 - Codex Prompt UX

Because Codex prompt files live in the local Codex home, keep repo source files under:

`.agents/models/codex/prompts/`

Suggested source files:

- `.agents/models/codex/prompts/red.md`
- `.agents/models/codex/prompts/yellow.md`
- `.agents/models/codex/prompts/green.md`

Install them into local Codex prompts with a small sync script:

`.agents/models/codex/sync-ryg-prompts.mjs`

Install target:

`~/.codex/prompts/red.md`

Expected invocation:

```text
/prompts:red TARGET=1
/prompts:yellow TARGET=product
/prompts:green MODE=easy-wins PROFILE=high
```

Prompt files should not duplicate parsing logic. They should call the repo script:

```md
---
description: Resolve and run Codex red RYG checklist scouting
argument-hint: TARGET=1|2|3|4|5|all|recent|roadmap2|verifying
---

Run:

`bun run --cwd launch checklists:codex:red -- --target "$TARGET" --write-report`

Review the generated plan, then launch only the Codex worker prompts it returns.
```

Codex custom prompts are explicitly local and deprecated in favor of skills, so treat this as a convenience layer, not the primary source of truth.

## Layer 5 - Codex Skill UX

For reusable Codex behavior, create a skill in the local Codex skill surface:

`~/.codex/skills/codex-ryg-checklists/SKILL.md`

The skill should explain:

- Use `checklists:codex:red` for already-done red scouting.
- Use `checklists:codex:yellow` for already-done yellow scouting.
- Use `checklists:codex:green` for implementation work.
- Use `checklists:codex:throttle:<profile>` before green worker launches.
- Use Git lanes/worktrees for implementation.
- Never hand-edit the generated RYG index.

If this should be repo-managed, add a repo source and sync script instead of editing the local home by hand.

## Verification Plan

Syntax checks:

```bash
node --check services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js
node --check services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js
node --check services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-throttle.js
node --check services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js
```

Unit tests:

```bash
node services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.test.js
node services/App-Shell/repo-markdown-ingestor/scripts/usage-throttle.test.js
node services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js
```

Manual smoke:

```bash
bun run --cwd launch checklists:codex:red -- --target 1 --json
bun run --cwd launch checklists:codex:yellow -- --target product --json
bun run --cwd launch checklists:codex:yellow -- --target 3 --json
bun run --cwd launch checklists:codex:green -- --mode easy-wins --profile high --json
bun run --cwd launch checklists:codex:throttle:high -- --json
bun run --cwd launch checklists:codex:yellow -- --target 1 --cohort yellow1-2026-07-22 --lane bounded --json
```

Instruction discovery smoke:

```bash
codex --cd "$PWD" --ask-for-approval never "List the active repo instruction sources and summarize the Codex RYG setup."
```

Prompt smoke after local prompt sync:

```text
/prompts:red TARGET=1
/prompts:yellow TARGET=product
/prompts:green MODE=easy-wins PROFILE=high
```

## Execution Checklist

- [x] Add root `AGENTS.md` shim that points Codex at `.agents/AGENTS.md` and Codex orchestration docs.
- [x] Create `codex-ryg-command-runner.js`.
- [x] Parse RYG markdown headings from `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`.
- [x] Join metrics from `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json`.
- [x] Implement red milestone resolution.
- [x] Implement yellow active/stalled/category resolution.
- [x] Implement green easy-wins/catch-up/focus candidate selection.
- [x] Generate Codex worker prompts instead of Claude Workflow args.
- [x] Add large-selection and `/runtime-source/` guards.
- [x] Add `checklists:codex:{ryg,red,yellow,green}` aliases in service and launch package manifests.
- [x] Add runner unit tests.
- [x] Add optional local prompt source files under `.agents/models/codex/prompts`.
- [x] Add a prompt sync script to copy source prompts into `~/.codex/prompts`.
- [x] Add or sync a Codex skill for reusable RYG behavior if prompt commands are not enough.
- [x] Regenerate script indexes and run focused checks.
- [ ] Smoke Codex instruction discovery from repo root.

## Stop Conditions

- Do not run green implementation workers without a selected checklist path, Git lane/worktree, and model/token budget.
- Do not treat `.agents/models/codex/commands/*.md` as active Codex slash commands until they are installed into `~/.codex/prompts` or moved into a skill.
- Do not hand-edit `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`; refresh it through the checklist refresh command.
- Do not auto-archive green checklists from the runner. Let the checklist refresh verification gate do that.
