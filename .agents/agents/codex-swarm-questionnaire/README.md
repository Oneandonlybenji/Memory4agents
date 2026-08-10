# Codex Swarm Questionnaire How To

Folder path: `.agents/agents/codex-swarm-questionnaire`

Use this guide when you want a bounded Codex swarm plan before launching any worker sessions. The questionnaire asks the conductor the required planning questions, writes a reviewable plan, and deliberately does not spawn workers.

## Source Artifacts

- Strategy: [agentic-swarm-daily-usage-strategy-2026-06-30.md](../../knowledge-base/Scrolls/strategies/agentic-swarm-daily-usage-strategy-2026-06-30.md)
- Completion checklist: [agentic-swarm-question-script-checklist-2026-06-30.md](../../knowledge-base/Scrolls/checklists/agentic-swarm-question-script-checklist-2026-06-30.md)
- Script: [codex-swarm-questionnaire.js](../../../services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js)
- Test: [codex-swarm-questionnaire.test.js](../../../services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js)
- Default report: [codex-swarm-questionnaire.md](../../Scrolls/reports/codex-swarm-questionnaire.md)
- Default report JSON: [codex-swarm-questionnaire.json](../../Scrolls/reports/codex-swarm-questionnaire.json)

## What It Does

The questionnaire creates a conductor-owned plan with:

- daily strategic focus
- usage model: provider reset windows, Codex 5.5 `med/high/xhigh`, Spark plus Codex, or manual budget
- trusted selector commands
- one target checklist per lane
- accepted or rejected selector picks
- proof lane per worker
- allowed edit surface per lane
- stop conditions
- handoff format
- token reservation and actual-token recording guidance

It does not start Codex, tmux, worker terminals, browser proof, backend proof, DB proof, or public-route proof.

## Quick Start

From repo root, preview the default strategy-backed plan:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js --defaults --json
```

Write the markdown and JSON reports through the launch package:

```sh
bun run --cwd launch checklists:codex:swarm:questions -- --defaults --write
```

Expected primary outputs:

```text
.agents/Scrolls/reports/codex-swarm-questionnaire.md
.agents/Scrolls/reports/codex-swarm-questionnaire.json
```

If the shell is sandboxed and cannot write `.agents/Scrolls/reports`, the script falls back to:

```text
services/App-Shell/repo-markdown-ingestor/reports/codex-swarm-questionnaire.md
services/App-Shell/repo-markdown-ingestor/reports/codex-swarm-questionnaire.json
```

For acceptance proof that specifically requires `.agents/Scrolls/reports`, rerun the exact launch command with write access to `.agents`.

## Custom Answers

Pass inline JSON:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js \
  --answers '{"dailyStrategicFocus":"security/guardrails","usageModel":"manual budget","qaReservePercent":25}' \
  --json
```

Or pass a repo-relative JSON file:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js \
  --answers .agents/agents/codex-swarm-questionnaire/example-answers.json \
  --write
```

The answers file must stay inside the repo. Absolute paths and `../` parent traversal are rejected.

## Daily Flow

1. Run the preflight selector commands:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --stdout --scan-files 20 --tail-bytes 1048576
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --json --profile all
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js --json
```

2. Generate the questionnaire report:

```sh
bun run --cwd launch checklists:codex:swarm:questions -- --defaults --write
```

3. Read the report and approve, reject, or replace each lane.

4. Reserve planned profile usage only after conductor approval:

```sh
bun run --cwd launch checklists:codex55:<profile>:reserve -- --note "approved swarm lane"
```

5. Launch worker sessions manually only after approval, using the existing Codex launch surface:

```sh
codex --cd "$PWD" "$(cat .agents/models/codex/agents/<role>/prompt.md)"
```

6. Record actual token use when it materially differs from the estimate:

```sh
bun run --cwd launch checklists:codex55:<profile> -- --record-tokens <n> --note "completed swarm lane"
```

## Verification

Run these after script changes:

```sh
node --check services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js
node --check services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js
node services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/smoke-test.js
git diff --check -- services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js
```

Sanity-check report output:

```sh
node -e "const r=JSON.parse(require('node:fs').readFileSync('.agents/Scrolls/reports/codex-swarm-questionnaire.json','utf8')); console.log(r.swarmPolicy.workerSpawnAllowed, r.lanes.length, r.qaReservePercent)"
```

Expected values:

```text
false 3 20
```

## Troubleshooting

- `Interactive questionnaire requires a TTY`: use `--defaults` or `--answers <json|path>` in automation.
- `--source-strategy must be a repo-relative path`: remove absolute paths and parent traversal.
- Report writes to `services/App-Shell/repo-markdown-ingestor/reports`: `.agents/Scrolls/reports` was not writable in the current shell; rerun with `.agents` write access if the primary lane is required.
- A worker tries to spawn more workers: stop the run. The questionnaire policy is one conductor and one bounded worker per selected lane.
- A report claims runtime, browser, backend/API, database, or public proof is already complete: treat it as invalid. The questionnaire only plans proof lanes; those proof lanes must be verified separately.

## Related Commands

```sh
bun run --cwd launch checklists:codex:usage
bun run --cwd launch checklists:codex55
bun run --cwd launch checklists:spark53
bun run --cwd launch checklists:codex:swarm:questions -- --defaults --write
```
