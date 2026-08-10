# Class/Style Agent Usage

This document covers the design-pipeline scripts that scan app styles, plan class attachment passes, estimate token usage, estimate USD spend, and require approval before writing run artifacts.

## Scripts

Run from the repo root:

```bash
bun run design:class-agent -- [options]
bun run design:sandbox-micro-agent -- [options]
```

Run the same commands directly:

```bash
node services/creative/design-pipeline/src/index.js class-agent [options]
node services/creative/design-pipeline/src/index.js sandbox-micro-agent [options]
```

Run from `services/creative/design-pipeline`:

```bash
bun run class-agent -- [options]
bun run sandbox-micro-agent -- [options]
```

## What Each Script Does

| Script | Scope | Main Use |
| --- | --- | --- |
| `class-agent` | App source under `apps/<app>/src` | Scan one or more apps, rank class/style risk, plan cleanup passes, estimate tokens and USD spend. |
| `sandbox-micro-agent` | Sandbox micro apps, tool docs, tool pages, and `_micro-app-kit` | Scan sandbox tool/micro-app surfaces with the same pass planner and cost controls. |

## Common Workflow

1. Estimate cost without writing artifacts:

```bash
bun run design:class-agent -- --apps chat-app --model gpt-5.3-codex --estimate-only
```

2. Approve a run under a dollar ceiling:

```bash
bun run design:class-agent -- --apps chat-app --model gpt-5.3-codex --max-approved-usd 3
```

3. Run non-interactively when the spend is already approved:

```bash
bun run design:class-agent -- --apps chat-app --model gpt-5.3-codex --approve-spend
```

4. Repeat after a cleanup pass and compare risk, tokens, and actual usage:

```bash
bun run design:class-agent -- --apps chat-app --model gpt-5.3-codex --usage-file reports/design-pipeline/class-pass-agent/usage.ndjson --max-approved-usd 3
```

## App-Level Controls

Use these with `class-agent`.

| Option | Required | Description |
| --- | --- | --- |
| `--apps <ids>` | No | Comma-separated app ids or package names. Examples: `chat-app`, `crm-tool`, `app-shell-app`, `finance-app`. Default scans manifest apps. |
| `--app <id>` | No | Alias for `--apps` when scanning one app. |
| `--input <manifest.json>` | No | Adds a design-pipeline request manifest as control context. This affects prompt context and token estimates. |
| `--output <dir>` | No | Report root. Default: `reports/design-pipeline/class-pass-agent`. |
| `--model <name>` | No | Model used for token budget and cost estimates. Default: `gpt-5.3-codex`. |
| `--max-pass-files <count>` | No | Maximum files per planned pass. Default: `8`. |
| `--max-pass-tokens <count>` | No | Maximum estimated tokens per pass. Default: model profile budget. |

Examples:

```bash
bun run design:class-agent -- --apps chat-app --estimate-only
bun run design:class-agent -- --apps crm-tool --model gpt-5.3-codex --max-approved-usd 10
bun run design:class-agent -- --apps app-shell-app --max-pass-files 5 --max-pass-tokens 70000 --approve-spend
bun run design:class-agent -- --apps chat-app,crm-tool --model gpt-5.5 --estimate-only
```

Known app selectors used by the current reports:

```text
chat-app
crm-tool
sandbox
app-shell-app
creative-app
finance-app
project-management
```

## Sandbox Micro-App Controls

Use these with `sandbox-micro-agent`.

| Option | Required | Description |
| --- | --- | --- |
| `--micro-apps <slugs>` | No | Comma-separated micro-app/tool slugs. Default scans all discovered sandbox micro apps. |
| `--micro-app <slug>` | No | Alias for `--micro-apps` when scanning one micro app. |
| `--output <dir>` | No | Report root. Default: `reports/design-pipeline/sandbox-micro-class-agent`. |
| `--model <name>` | No | Model used for token budget and cost estimates. Default: `gpt-5.3-codex`. |
| `--max-pass-files <count>` | No | Maximum files per planned pass. Default: `8`. |
| `--max-pass-tokens <count>` | No | Maximum estimated tokens per pass. Default: model profile budget. |

Examples:

```bash
bun run design:sandbox-micro-agent -- --estimate-only
bun run design:sandbox-micro-agent -- --model gpt-5.3-codex --max-approved-usd 2
bun run design:sandbox-micro-agent -- --micro-apps tokeneyesyou-com,hiring-signal-monitor --approve-spend
```

The sandbox micro scan discovers:

- `apps/sandbox/micro-apps/*/manifest.json`
- `apps/sandbox/tool/*/README.md`
- `apps/sandbox/src/pages/tools/*.tsx`
- `apps/sandbox/src/pages/tools/_micro-app-kit`

## Spend Approval Controls

These controls work on both scripts.

| Option | Behavior |
| --- | --- |
| `--estimate-only` | Prints token and USD estimates without writing run artifacts. Approval is not required because no run artifacts are written. |
| `--approve-spend` | Marks the estimated spend as approved and writes artifacts. Use this in non-interactive automation after the estimate has been reviewed. |
| `--max-approved-usd <amount>` | Auto-approves only when estimated cost is at or below the amount. Blocks if the estimate is higher. |
| `--no-spend-approval` | Disables the approval gate. Use only when another approval layer already controls the run. |

Default behavior:

- If estimated spend is zero, the run proceeds.
- If estimated spend is non-zero and the shell is interactive, the script asks for `APPROVE`.
- If estimated spend is non-zero and the shell is non-interactive, the script blocks unless one of the approval controls is provided.

Blocked non-interactive runs print the dollar value and the approval options to use.

## Usage Ledger Controls

These controls work on both scripts and roll actual token usage into `usage-summary.json`.

| Option | Description |
| --- | --- |
| `--usage-file <path>` | Reads JSON or NDJSON usage entries and summarizes actual usage by model. |
| `--used-model <name>` | Adds one quick usage entry for the run output. |
| `--used-input-tokens <count>` | Adds input tokens to the quick usage entry. |
| `--used-output-tokens <count>` | Adds output tokens to the quick usage entry. |
| `--used-total-tokens <count>` | Adds total tokens to the quick usage entry. If omitted, total is input plus output. |

Accepted JSON shapes:

```json
{
  "model": "gpt-5.3-codex",
  "usage": {
    "input_tokens": 42000,
    "output_tokens": 9000,
    "total_tokens": 51000
  }
}
```

```json
{
  "model": "gpt-5.3-codex",
  "inputTokens": 42000,
  "outputTokens": 9000,
  "totalTokens": 51000
}
```

NDJSON usage files should contain one JSON object per line.

Quick entry example:

```bash
bun run design:class-agent -- --apps chat-app --used-model gpt-5.3-codex --used-input-tokens 42000 --used-output-tokens 9000 --max-approved-usd 3
```

## Model And Cost Behavior

The planner estimates tokens locally with `ceil(characters / 4)` plus fixed pass overhead. It then uses the selected model profile to estimate USD cost from input and output tokens.

Configured model profiles:

| Model | Default Pass Budget | Pricing Notes |
| --- | ---: | --- |
| `gpt-5.3-codex` | 90,000 | Default for implementation passes. Uses configured GPT-5.3-Codex input/output rates. |
| `gpt-5.3-codex-spark` | 60,000 | Uses GPT-5.3-Codex fallback pricing until a dedicated spark rate is configured. |
| `gpt-5.2` | 90,000 | Uses configured GPT-5.2 rates. |
| `gpt-5.4-mini` | 80,000 | Lower-cost option for simpler passes. |
| `gpt-5.4` | 110,000 | Higher-capability option with short/long context pricing. |
| `gpt-5.5` | 140,000 | Reviewer/planner option with short/long context pricing. |

For models with long-context pricing, the planner applies the long-context rate to a pass when that pass estimate exceeds the configured threshold.

## Output Files

`class-agent` writes under:

```text
reports/design-pipeline/class-pass-agent/<request-id>/
```

Files:

| File | Contents |
| --- | --- |
| `class-pass-agent-plan.json` | Full machine-readable plan, summaries, findings, passes, token estimates, cost estimates, approval status, and usage summary. |
| `class-pass-agent-prompt.md` | Prompt/control packet for the agent that runs a pass. |
| `class-pass-agent-report.md` | Markdown summary for review. |
| `usage-summary.json` | Actual token usage by model when provided. |

`sandbox-micro-agent` writes under:

```text
reports/design-pipeline/sandbox-micro-class-agent/<request-id>/
```

Files:

| File | Contents |
| --- | --- |
| `sandbox-micro-class-agent-plan.json` | Full micro-app plan, findings, passes, token estimates, cost estimates, approval status, and usage summary. |
| `sandbox-micro-class-agent-prompt.md` | Prompt/control packet for the micro-app pass agent. |
| `sandbox-micro-class-agent-report.md` | Markdown summary for review. |
| `usage-summary.json` | Actual token usage by model when provided. |

## Recommended Accuracy Setup

Use the scripts in this order:

1. `--estimate-only` on the target app or micro-app scope.
2. Approve with `--max-approved-usd` instead of open-ended `--approve-spend` when possible.
3. Run one app or a small app group at a time.
4. Use `gpt-5.3-codex` for implementation passes.
5. Use `gpt-5.5` as a reviewer/planner only for the highest-risk passes.
6. After each pass, run app validation and then rerun the scanner to confirm risk decreased.
7. Record actual usage with `--usage-file` or the quick `--used-*` controls.

Recommended sequence for the current repo:

```text
chat-app pass 1-3
crm-tool pass 1-5
app-shell-app pass 1-10
creative-app
finance-app
project-management
sandbox micro-app audit/reconcile
```
