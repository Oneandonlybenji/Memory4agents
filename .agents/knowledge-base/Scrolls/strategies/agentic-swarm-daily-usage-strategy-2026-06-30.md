# Agentic Swarm Daily Usage Strategy

Last updated: 2026-06-30
Status: strategy draft
Owner lane: agent operations / developer tooling / checklist execution
Scope: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f6d57a3b8d30150c8808f5efb0ec4a73b5651053a10b1d4876a25d0eb6441b6a`
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/agentic-swarm-question-script-checklist-2026-06-30.md`

## Goal

Use the repo's existing agent and checklist system to spend allowed daily model usage on development acceleration without bypassing provider limits or producing unreviewable agent churn.

The practical target is one daily swarm cycle:

1. Pick three high-leverage lanes.
2. Run one bounded worker per lane.
3. Keep one conductor session responsible for scope, handoff, verification, and checklist truth.
4. Spend surplus tokens on verification, proof artifacts, and reducing future context load, not on larger unfocused prompts.

If "three usage limits" means three separate provider/account reset windows, map each reset window to one lane below. If it means the repo's Codex 5.5 med/high/xhigh profile throttles, use the exact profile lanes below.

## External Best-Practice Inputs

Researched on 2026-06-30.

- Anthropic, "Building effective agents": start with simple workflows, only add agent autonomy where the task needs flexible tool use, and use patterns such as prompt chaining, routing, parallelization, orchestrator-worker, and evaluator-optimizer intentionally. Source: https://www.anthropic.com/engineering/building-effective-agents
- OpenAI Agents orchestration docs: use deterministic orchestration when workflows are predictable, use LLM-orchestrated routing when flexibility is needed, and combine smaller task-scoped agents with handoffs, guardrails, and tracing. Source: https://developers.openai.com/api/docs/guides/agents/orchestration
- OpenAI Codex subagents docs: use subagents for isolated parallel work and make prompts self-contained with clear repo context, expected outputs, and verification responsibilities. Source: https://developers.openai.com/codex/concepts/subagents
- Microsoft AutoGen Swarm docs: handoff-style swarms are useful when control should transfer among specialized agents, but they still need termination conditions and bounded responsibilities. Source: https://microsoft.github.io/autogen/stable/user-guide/agentchat-user-guide/swarm.html

Policy interpretation for this repo: do not create an open-ended swarm. Use the repo's existing conductor-specialist model, checklist lanes, usage throttles, and QA gate.

## Repo Recon Snapshot

Codebase vitals:

- Commits: 72.
- Age: 2026-03-10 to 2026-06-27.
- Branches: 131.
- Contributors: 3 all time; 2 active in the last 3 months.
- Momentum: declining by raw commits: 2026-03: 29, 2026-04: 36, 2026-05: 4, 2026-06: 3.
- Emergency/revert commits: 2 all time.

Most changed files from git history:

- `bun.lock`: 20.
- `apps/chat-app/src/app/ChatApp.tsx`: 19.
- `package.json`: 18.
- `apps/app-shell-next/src/proxy.ts`: 17.
- `apps/finance-app/package.json`: 16.
- `apps/chat-app/package.json`: 16.
- `apps/app-shell-next/src/app/components/LaunchpadPage.tsx`: 16.
- `apps/project-management/src/app/store/ProjectContext.tsx`: 15.
- `apps/project-management/package.json`: 15.

Bug-fix magnets from commit messages:

- `packages/ui/package.json`: 5.
- `bun.lock`: 5.
- `apps/chat-app/src/app/ChatApp.tsx`: 5.
- `scripts/deploy-all.sh`: 4.
- `package.json`: 4.
- `apps/project-management/src/app/store/ProjectContext.tsx`: 4.
- `apps/project-management/src/app/components/LogsPage.tsx`: 4.
- `apps/finance-app/package.json`: 4.
- `apps/crm-tool/package.json`: 4.
- `apps/chat-app/src/lib/ably.ts`: 4.

High-risk overlap:

- Chat app UI and realtime surfaces.
- Project-management state surfaces.
- Root/package/script surfaces.
- Lockfile and package boundary churn.

## Existing Repo Assets To Reuse

Do not build a new swarm framework first. The repo already has the needed pieces:

- Human multi-agent topology: `.agents/agents/multi-agent-system.md`.
- App swarm index: `.agents/agents/index.md`.
- Codex role contracts: `.agents/models/codex/agents/`.
- Codex orchestration command: `.agents/models/codex/commands/multi-agent:codex.md`.
- Workflow parity map: `.agents/models/codex/WORKFLOW_PARITY.md`.
- Checklist indexes and active lanes: `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` and `.agents/Scrolls/checklists/`.
- Usage and throttle scripts exposed through `launch/package.json`.

Useful package commands:

```sh
bun run --cwd launch checklists:codex:usage
bun run --cwd launch checklists:codex:plan
bun run --cwd launch checklists:codex
bun run --cwd launch checklists:spark53
bun run --cwd launch checklists:spark53:reserve
bun run --cwd launch checklists:codex55
bun run --cwd launch checklists:codex55:med
bun run --cwd launch checklists:codex55:high
bun run --cwd launch checklists:codex55:xhigh
```

Direct scripts when the `launch` wrapper is inconvenient:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --stdout
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --json --profile all
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js --json
```

## Current Usage Snapshot

Observed by running:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --stdout --scan-files 20 --tail-bytes 1048576
```

Snapshot:

- Plan type: `pro`.
- Current session latest usage event: 140,484 total tokens.
- Total usage in scanned sessions: 1,056,756 total tokens.
- Primary window: 17% used, 83% remaining, reset at 2026-07-01T00:21:38Z.
- Secondary window: 6% used, 94% remaining, reset at 2026-07-07T01:50:17Z.

Interpretation: there is enough headroom for a three-lane daily cycle today, but the cycle should stay bounded because the primary window resets sooner than the secondary window.

## Current Selector Results

The full `checklist-codex.js` coordinator failed in plan-only mode with:

```text
ENOMEM: not enough memory, read
```

Command that failed:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --json --skip-refresh-index --target-daily-usage-ratio 1 --max-terminals 3 --min-terminals 3 --limit 30
```

The lighter selectors work and should be used until the full coordinator memory profile is fixed.

Codex 5.5 selector output:

| Profile | Selected checklist | First open item | Est. tokens | Daily profile cap |
| --- | --- | --- | ---: | ---: |
| med | `.agents/Scrolls/checklists/BUILD_OPTIMIZATION_CHECKLIST.md` | Run full release-path dry-runs and one full release build in an environment with backend network/socket requirements. | 9,000 | 60,000 |
| high | `.agents/Scrolls/checklists/server-launcher-cleanup-checklist-2026-06-17.md` | Verify the default `full` profile on real ports. | 12,000 | 150,000 |
| xhigh | `.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md` | Multi-region SIP/media edge is resilient and observable. | 25,000 | 320,000 |

Spark selector output:

| Model | Selected checklist | First open slice | Est. tokens | Daily cap |
| --- | --- | --- | ---: | ---: |
| Spark 5.3 | `.agents/Scrolls/checklists/wa-aas-sales-send-p0-p1-spark-completion-checklist.md` | P0-S1: Add off-host backup artifact upload and deployed scheduler proof. | 7,000 | 14,000 |

## Recommended Daily Operating Model

Use three daily lanes plus one conductor.

### Lane 1 - Scout And Cleanup

Use for fast source scans, small artifact updates, checklist row grooming, route inventories, and context compaction.

Preferred model/profile:

- Spark 5.3 when available through the repo selector.
- Codex 5.5 med if Spark is unavailable.

Daily target:

- 7k to 20k tokens.
- One or two short runs.

Best current targets:

- `wa-aas-sales-send-p0-p1-spark-completion-checklist.md`.
- `BUILD_OPTIMIZATION_CHECKLIST.md`.
- `CODEX_MULTI_AGENT_SYSTEM_CHECKLIST_2026-06-27.md`.
- `AGENT_SKILL_OPERATING_INDEX_CHECKLIST_2026-06-27.md`.

Do not assign runtime recovery, database migrations, security policy, or browser-proof closure to this lane.

### Lane 2 - Focused Implementation

Use for a bounded code change with clear owner, files, tests, and proof.

Preferred model/profile:

- Codex 5.5 high.

Daily target:

- 40k to 120k tokens.
- One implementation run, one follow-up verification pass if needed.

Best current targets:

- `server-launcher-cleanup-checklist-2026-06-17.md`.
- App Shell routing or launcher profile reconciliation.
- Chat realtime and `ChatApp.tsx` risk cleanup.
- Project-management `ProjectContext.tsx` state and test hardening.

### Lane 3 - Deep Architecture Or Runtime Proof

Use for cross-system analysis, runtime proof, auth/security-sensitive decisions, DB/eventing, and multi-service strategy.

Preferred model/profile:

- Codex 5.5 xhigh.

Daily target:

- 100k to 250k tokens, but only when the task has a real proof lane.
- One run per day unless the result is blocked early.

Best current targets:

- Server launcher real-port proof.
- Root `bun run dev` and `bun run start` scope alignment.
- Security/guardrail gap closure.
- Cloudflare/domain strategy.
- Internal SIP work only if the day is intentionally devoted to infrastructure; otherwise this selector's current SIP pick is too far from the repo's immediate dev-cycle acceleration goal.

### Conductor And QA

The main Codex session stays the conductor:

- Reads the named checklist or creates a narrow strategy/checklist artifact.
- Assigns one lane at a time.
- Merges handoffs.
- Runs or records verification.
- Updates checklist rows only when the proof lane matches the claim.
- Does not let worker sessions spawn more workers.

Reserve at least 15% to 25% of the daily budget for QA, diff review, tests, and final checklist evidence.

## Concrete Three-Limit Daily Cycle

Morning:

```sh
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-usage-snapshot.js --stdout --scan-files 20 --tail-bytes 1048576
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex55-usage-throttle.js --json --profile all
bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/spark53-usage-throttle.js --json
```

Pick one lane per profile:

1. Med or Spark: close one small checklist/artifact source-proof row.
2. High: implement one focused dev-cycle change and run scoped tests.
3. Xhigh: do one hard proof lane or architecture/routing decision, not a broad rewrite.

Midday:

```sh
bun run test:changed
bun run check-types
```

Use narrower app/package checks when broad checks are too expensive or known noisy.

End of day:

```sh
bun run --cwd launch checklists:codex:usage
bun run --cwd launch checklists:codex55
bun run --cwd launch checklists:spark53
```

Record actual token use with `--record-tokens` on the profile-specific throttle scripts when a run completes and the estimate materially differs from reality.

## What To Spend Extra Tokens On

Good token spend:

- Reading exact owner files before editing.
- Producing a small implementation plus a focused regression test.
- Browser/runtime proof when the checklist requires it.
- Updating durable strategy/checklist artifacts with evidence.
- Creating compact handoff summaries that make tomorrow's context cheaper.
- Running independent review against the diff.

Bad token spend:

- Re-reading giant generated indexes when a grep or health sidecar is enough.
- Asking multiple agents to inspect the same files without separate questions.
- Letting workers broaden into adjacent checklists.
- Closing runtime/browser/DB rows from source inspection.
- Running full-stack proof when the current row only needs source or type-check evidence.

## Immediate Improvements To Make The Swarm More Effective

1. Fix `checklist-codex.js` memory behavior before using it as the default daily coordinator. The index is only about 181 KB across markdown plus JSON, so `ENOMEM` points to downstream forecast/read behavior rather than raw index size.
2. Add a root alias for the daily Codex commands or document that they are `launch` package commands. Today they are discoverable in `launch/package.json`, not root `package.json`.
3. Make the full coordinator support a `--profile med|high|xhigh` or `--lanes 3` mode that avoids reading every checklist body.
4. Teach the coordinator to reject selector picks that do not match the day's strategic focus. Example: xhigh currently selects internal SIP work, but dev-cycle acceleration would usually prefer server-launcher/root-runtime/security lanes first.
5. Add a daily swarm report template under `.agents/Scrolls/reports` with fields for selected lane, prompt path, token estimate, actual token use, files touched, checks run, proof gap, and next run.
6. Add a tiny "context pack" generator per checklist that extracts only open rows, owner files, current status, and acceptance commands. That is the best way to use more daily quota while reducing wasted prompt tokens.

## Decision

Use a controlled three-lane swarm, not an open swarm:

- Lane 1: Spark/med for scout, source cleanup, and artifact prep.
- Lane 2: high for one bounded implementation.
- Lane 3: xhigh for architecture/runtime/security proof.
- Main session: conductor and QA.

The repo already has the agent contracts and throttle tooling. The next engineering work is to make the coordinator memory-safe and bias the selectors toward the current dev-cycle hotspots.
