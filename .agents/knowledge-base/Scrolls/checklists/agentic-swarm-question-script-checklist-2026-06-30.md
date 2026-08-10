# Agentic Swarm Question Script Checklist

Last updated: 2026-06-30
Status: complete - script implemented and verified
Owner lane: agent operations / developer tooling / checklist execution
Source strategy: `.agents/knowledge-base/Scrolls/strategies/agentic-swarm-daily-usage-strategy-2026-06-30.md`

Purpose: build a small Codex preflight questionnaire script that asks the conductor the right swarm-planning questions before any worker sessions are launched.

Target script path: `services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js`
Target test path: `services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js`
Target launch alias: `checklists:codex:swarm:questions` in `launch/package.json`
Target output lane: `.agents/Scrolls/reports/codex-swarm-questionnaire.{md,json}`

Burn-down discipline: mark `- [x]` only when the item has evidence attached. Keep script implementation, selector proof, prompt behavior, and worker-spawn behavior separate.

> Git lane:
> Checklist: `.agents/knowledge-base/Scrolls/checklists/agentic-swarm-question-script-checklist-2026-06-30.md`
> Branch: `checklist/agentops/codex-swarm-question-script`
> Base: `origin/main@pending`
> Worktree: current checkout
> PR: `pending`
> Merge status: `open`

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Open, not implemented or not proven in the named lane. |
| `[~]` | Partial, some evidence exists but a named lane remains unproven. |
| `[!]` | Blocked by a named environment, dependency, runtime, or decision issue. |
| `[x]` | Complete with evidence attached. |

## Phase 0 - Artifact Chain

- [x] Status: Complete - Preserve the source strategy instead of replacing it.
  - Evidence: `.agents/knowledge-base/Scrolls/strategies/agentic-swarm-daily-usage-strategy-2026-06-30.md`.
- [x] Status: Complete - Create this companion execution checklist in the repo-wide Scrolls checklist lane.
  - Evidence: `.agents/knowledge-base/Scrolls/checklists/agentic-swarm-question-script-checklist-2026-06-30.md`.
- [x] Status: Complete - Add a companion-checklist backlink to the strategy header.
  - Evidence: `.agents/knowledge-base/Scrolls/strategies/agentic-swarm-daily-usage-strategy-2026-06-30.md` now names this checklist path in the header.
- [x] Status: Complete - Confirm the final implementation still belongs in `services/App-Shell/repo-markdown-ingestor/scripts/`.
  - Evidence: existing Codex/checklist coordinator, usage snapshot, throttle, prompt, and smoke scripts live in `services/App-Shell/repo-markdown-ingestor/scripts/`; launch aliases for these scripts live in `launch/package.json`.

## Phase 1 - Script Contract

- [x] Status: Complete - Implement `codex-swarm-questionnaire.js` as a preflight questionnaire, not a swarm launcher.
  - Evidence: `services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js` emits a plan, exports `buildSwarmQuestionnairePlan`, and sets `swarmPolicy.workerSpawnAllowed` to `false`; `node services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js` passed.
- [x] Status: Complete - Keep the script aligned with the controlled three-lane model from the strategy.
  - Evidence: `.agents/Scrolls/reports/codex-swarm-questionnaire.json` contains `lanes: 3`, `maxWorkersPerLane: 1`, `conductorSessionRequired: true`, and `workerSpawnAllowed: false`.
- [x] Status: Complete - Make provider-limit handling explicit.
  - Evidence: `QUESTION_BANK` asks whether the limits are provider reset windows, Codex 5.5 `med/high/xhigh`, Spark plus Codex lanes, or a manual budget; generated JSON records the Codex 5.5 profile-lane usage model.
- [x] Status: Complete - Require a QA reserve decision before lane assignment.
  - Evidence: generated JSON records `qaReservePercent: 20`; `buildWarnings` warns if the reserve falls outside the strategy default range of 15% to 25%.
- [x] Status: Complete - Reject open-ended swarm language in generated output.
  - Evidence: generated JSON records `openEndedSwarmAllowed: false`; generated markdown says `Worker spawn allowed: no` and contains no "run the swarm until done" instruction.

## Phase 2 - Question Bank

- [x] Status: Complete - Ask for the daily strategic focus before reading selector output.
  - Evidence: `QUESTION_BANK` contains the required daily-focus prompt; generated markdown records `Daily focus: dev-cycle acceleration through one scout lane, one implementation lane, and one hard proof lane`.
- [x] Status: Complete - Ask which usage model applies today.
  - Evidence: `QUESTION_BANK` contains the required usage-model prompt; generated JSON records `usageModel: Codex 5.5 med/high/xhigh profile lanes, with Spark allowed as the scout substitute`.
- [x] Status: Complete - Ask for the exact selector commands to trust for this run.
  - Evidence: generated markdown and JSON list the defaults for `codex-usage-snapshot.js --stdout --scan-files 20 --tail-bytes 1048576`, `codex55-usage-throttle.js --json --profile all`, and `spark53-usage-throttle.js --json`.
- [x] Status: Complete - Ask for one target checklist per lane.
  - Evidence: generated JSON has one lane object per lane with `targetChecklist`, `firstOpenRow`, `ownerLane`, `modelProfile`, `estimatedTokens`, `maxTokens`, and `highLeverageWhy`.
- [x] Status: Complete - Ask the conductor to accept or reject each selector pick.
  - Evidence: generated markdown `Selector Decisions` accepts the Scout and Focused Implementation picks, rejects the SIP xhigh pick with reason, and records the replacement checklist.
- [x] Status: Complete - Ask for the proof lane before any worker prompt is generated.
  - Evidence: generated JSON includes `proofLaneOptions` covering source inspection, focused test, generated artifact, local runtime, browser proof, backend/API proof, database readback, and deployed/public proof; each lane records a `proofLane`.
- [x] Status: Complete - Ask for the allowed edit surface per lane.
  - Evidence: generated markdown `Edit Surfaces` lists in-scope paths, out-of-scope paths, forbidden refactors, and dirty-worktree caution for each lane.
- [x] Status: Complete - Ask for worker stop conditions.
  - Evidence: generated markdown `Stop Conditions` lists unclear ownership, selector mismatch, dependency install needed, auth/runtime blocker, out-of-scope test failure, dirty-worktree conflict, token cap exceeded, and worker scope broadening.
- [x] Status: Complete - Ask for the required worker handoff format.
  - Evidence: generated markdown `Handoff Format` lists changed files, commands run, proof collected, checklist rows updated, residual blockers, next command, and token use.
- [x] Status: Complete - Ask whether to record planned or actual token use.
  - Evidence: generated markdown `Token accounting` recommends `checklists:codex55:<profile>:reserve` before approved runs and `--record-tokens <n>` after materially different actual usage.

## Phase 3 - CLI And Data Shape

- [x] Status: Complete - Add a deterministic non-interactive mode for tests and automation.
  - Evidence: script supports `--defaults` and `--answers <json|path>`; `node services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js` covers inline answer injection and deterministic defaults.
- [x] Status: Complete - Add `--json` and `--write` flags matching nearby throttle script conventions.
  - Evidence: `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js --defaults --json --now=2026-06-30T12:00:00.000Z` printed final plan JSON; exact launch write command wrote report and JSON.
- [x] Status: Complete - Add `--source-strategy <path>` with safe repo-relative path validation.
  - Evidence: `parseArgs` and `buildSwarmQuestionnairePlan` normalize `--source-strategy`; focused test rejects absolute and parent paths.
- [x] Status: Complete - Add `--output-dir <path>` with fallback behavior matching nearby report writers.
  - Evidence: script defaults to `.agents/Scrolls/reports`, falls back to `services/App-Shell/repo-markdown-ingestor/reports` on read-only filesystem errors, and the approved exact launch proof wrote the primary `.agents/Scrolls/reports` files.
- [x] Status: Complete - Emit a stable JSON schema.
  - Evidence: `.agents/Scrolls/reports/codex-swarm-questionnaire.json` contains `generatedBy`, `sourceStrategy`, `createdAt`, `usageModel`, `qaReservePercent`, `preflightCommands`, `lanes`, `stopConditions`, `handoffFormat`, `nextCommands`, and `warnings`; JSON parse check passed.
- [x] Status: Complete - Emit compact markdown for conductor review.
  - Evidence: `.agents/Scrolls/reports/codex-swarm-questionnaire.md` includes lane table, selector decisions, edit surfaces, stop conditions, handoff format, next commands, and warnings.

## Phase 4 - Integration With Existing Codex Tooling

- [x] Status: Complete - Reuse existing usage and selector scripts instead of duplicating throttle logic.
  - Evidence: generated preflight commands point to `codex-usage-snapshot.js`, `codex55-usage-throttle.js`, and `spark53-usage-throttle.js`; no throttle logic was duplicated.
- [x] Status: Complete - Add the launch package alias.
  - Evidence: `launch/package.json` contains `checklists:codex:swarm:questions` pointing at `../services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js`.
- [x] Status: Complete - Decide whether a root alias is warranted.
  - Evidence: no root alias was added; the script is exposed through the target `launch/package.json` alias and the owner package alias in `services/App-Shell/repo-markdown-ingestor/package.json`.
- [x] Status: Complete - Update `services/App-Shell/repo-markdown-ingestor/scripts/README.md`.
  - Evidence: README documents the questionnaire purpose, source strategy, non-interactive usage, output paths, and no-worker-spawn default.
- [x] Status: Complete - Keep `multi-agent:codex` as the launch surface after the questionnaire.
  - Evidence: generated markdown `Next Commands` tells the conductor to read `.agents/models/codex/commands/multi-agent:codex.md` and only then launch one approved role or use `bun run --cwd launch checklist:codex`.

## Phase 5 - Tests And Static Verification

- [x] Status: Complete - Add unit coverage for argument parsing and repo-relative path validation.
  - Evidence: `services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js` covers valid defaults plus rejected absolute and parent paths; `node .../codex-swarm-questionnaire.test.js` passed.
- [x] Status: Complete - Add unit coverage for deterministic answer injection.
  - Evidence: focused test covers inline `--answers` JSON merge and deterministic `--defaults` output.
- [x] Status: Complete - Add unit coverage for the required question bank.
  - Evidence: focused test asserts the daily focus, usage model, selector command, proof lane, stop condition, handoff, and token-recording prompts.
- [x] Status: Complete - Add unit coverage that default mode does not spawn workers.
  - Evidence: focused test asserts `workerSpawnAllowed: false` and that generated next commands are approval-gated.
- [x] Status: Complete - Include the script in the existing script smoke surface if appropriate.
  - Evidence: `services/App-Shell/repo-markdown-ingestor/scripts/smoke-test.js` now requires both questionnaire files; `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/smoke-test.js` passed.
- [x] Status: Complete - Run syntax and formatting checks on touched script/docs paths.
  - Evidence: `node --check` passed for the script and test; `bun test services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js` exited `0`; `git diff --check -- <touched paths>` passed.

## Phase 6 - Manual Acceptance Proof

- [x] Status: Complete - Run a non-interactive dry proof from the repo root.
  - Target command: `bun --no-install services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.js --defaults --json`.
  - Evidence: command exited `0` and printed stable plan JSON; deterministic variant with `--now=2026-06-30T12:00:00.000Z` was used for review.
- [x] Status: Complete - Run a write-mode proof from the launch package.
  - Target command: `bun run --cwd launch checklists:codex:swarm:questions -- --defaults --write`.
  - Evidence: exact command exited `0` with approved filesystem access and wrote `.agents/Scrolls/reports/codex-swarm-questionnaire.md` and `.agents/Scrolls/reports/codex-swarm-questionnaire.json`.
- [x] Status: Complete - Read the generated markdown report for operational usefulness.
  - Evidence: `sed -n '1,240p' .agents/Scrolls/reports/codex-swarm-questionnaire.md` showed preflight commands, lane table, selector decisions, edit surfaces, stop conditions, handoff format, next commands, token accounting, and warnings.
- [x] Status: Complete - Confirm the script output does not claim proof that has not been collected.
  - Evidence: generated report warns that runtime, browser, backend/API, database, and deployed/public proof lanes remain unproven until separately verified; JSON records `workerSpawnAllowed: false`.

## Closeout Criteria

- [x] Script exists at the agreed owner path and has a launch alias.
- [x] The questionnaire asks the conductor about usage model, lane targets, selector trust, proof lanes, stop conditions, handoff format, and token recording.
- [x] The default path writes a bounded conductor plan and does not spawn Codex workers.
- [x] JSON and markdown output are deterministic enough for tests and daily reuse.
- [x] Focused tests, syntax checks, and diff whitespace checks pass.
- [x] This checklist is updated with exact evidence and any remaining blockers.
