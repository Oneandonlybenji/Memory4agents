# Project Management Codex Spark Multi-Agent Process

Use this process when Project Management work benefits from fast parallel scouting, test-skeleton drafting, or checklist bookkeeping, while keeping implementation decisions and runtime proof under one accountable main agent.

## Purpose

- Use `gpt-5.3-codex-spark` for near-instant, bounded, text-first Project Management scouts.
- Keep the main agent responsible for writes that affect production behavior, shared runtime state, backend persistence, tenant/permission semantics, or final "working as intended" claims.
- Preserve PM evidence in the repo-owned lane: `.agents/apps/PMscrolls/checklists/`, mirrored Scrolls output, and current source/test artifacts.

## Operating Rules

- Spawn Spark agents only when the user asks for subagents, delegation, or parallel agent work.
- Default Spark agents to read-only unless the write set is narrow and disjoint.
- Never let two agents edit the same file set in parallel.
- Main agent owns integration, conflict resolution, checklist row closure, runtime stack lifecycle, and final proof language.
- Spark outputs are recommendations until the main agent verifies the exact source, command, route, or browser surface.
- Do not close live-proof rows from source-only evidence.

## Agent Roster

| Agent | Model | Default Mode | Owns | Avoids |
| --- | --- | --- | --- | --- |
| Main PM Orchestrator | strongest available Codex model | write + verify | integration, route handoff, runtime proof, checklist updates, final evidence | delegating unclear ownership |
| Checklist Scout | `gpt-5.3-codex-spark` | read-only | open-row inventory, stale evidence detection, checklist-to-source mapping | marking rows done |
| Source Scout | `gpt-5.3-codex-spark` | read-only | file ownership maps, safe test-skeleton targets, simple path/contract scans | runtime fixes, backend decisions |
| Verification Scout | `gpt-5.3-codex-spark` | read-only | command maps, proof prerequisites, likely verification scope | running shared stack or live E2E without main handoff |
| Test Skeleton Worker | `gpt-5.3-codex-spark` or `gpt-5.4-mini` | narrow write | pure-helper tests and API path-shape tests in assigned files only | cross-route behavior, conflict-sensitive clients |
| Runtime QA | strongest available Codex model | verify | App Shell handoff, Docker/backend probes, live Playwright, launch readiness | source-only completion claims |

## Current PM Work Lanes

Run a Checklist Scout first against these files:

- `.agents/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md`
- `.agents/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md`
- `.agents/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md`
- `.agents/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md`

Current highest-value lanes:

- Live mutation round trips for project/task/comment/subtask/dependency/time-entry/favorite records.
- App Shell `/projects` handoff and route rendering through the Project Management app.
- Tenant, permission, entitlement, and realtime isolation proof.
- Workflow builder activation: route, draft save, publish, dry-run, test-run, run history, disable, and version restore.
- Collaboration browser proof for whiteboards, mind maps, and approval lifecycle persistence.
- Market-parity live proof for goals/OKRs, intake, triage, reporting, richer relations, hierarchy, and estimate points.

## Spark-Safe Source Areas

Spark scouts and narrow workers can inspect or draft tests for:

- `apps/project-management-app/src/app/project_mangement_components/workflows/workflow-builder-model.ts`
- `apps/project-management-app/src/app/project_mangement_components/workflows/workflow-builder-model.test.ts`
- `apps/project-management-app/src/app/project_mangement_components/workflows/workflow-test-run-model.ts`
- `apps/project-management-app/src/app/project_mangement_components/workflows/workflow-status.ts`
- `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowNodeConfig.tsx`
- `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowList.tsx`
- `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowRunHistory.tsx`
- `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowPlannedChanges.tsx`
- `apps/project-management-app/src/app/route-contract.ts`
- `apps/project-management-app/src/app/route-redirects.ts`
- `apps/project-management-app/src/app/route-visibility.ts`
- `apps/project-management-app/src/features/projects-saved-views/api.ts`
- `apps/project-management-app/src/features/projects-notifications/api.ts`
- `apps/project-management-app/src/features/team/api.ts`

Only assign Spark writes here when the target test file is explicit and no other agent is touching it.

## Main-Agent Source Areas

Keep these under the main agent or a stronger Runtime QA worker:

- `apps/project-management-app/src/app/routes.ts`
- `apps/project-management-app/src/app/navigation.ts`
- `apps/project-management-app/src/app/layout.next.tsx`
- `apps/project-management-app/src/app/[[...path]]/page.next.tsx`
- `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowBuilderPage.tsx`
- `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowDraftEditor.tsx`
- `apps/project-management-app/src/app/project_mangement_components/workflows/WorkflowTestRunPanel.tsx`
- `apps/project-management-app/src/features/projects-workflows/api.ts`
- `apps/project-management-app/src/features/projects-state/api.ts`
- `apps/project-management-app/src/features/projects-entities/api.ts`
- `apps/project-management-app/src/features/projects-attachments/api.ts`
- `apps/project-management-app/src/features/backend-request-trace.ts`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/**`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/workflows/**`
- `apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts`
- `apps/app-shell-app/platform-ops/scripts/testing/playwright.projects.config.ts`

## Standard Spawn Plan

Use this split at the start of a PM multi-agent pass:

1. Checklist Scout, Spark, read-only:
   "Inspect active PM checklists and return the highest-value open rows, blocked rows, stale evidence, and the source or proof surface each row needs."
2. Source Scout, Spark, read-only:
   "Inspect the requested PM source area and classify safe Spark test-skeleton targets versus main-agent implementation targets. Include exact file paths."
3. Verification Scout, Spark, read-only:
   "Map the verification commands needed for this lane, including which commands are source-only, app-local, mocked browser, live backend, or full App Shell proof."
4. Main PM Orchestrator:
   Integrate scout outputs, assign any narrow write workers, implement or review changes, run proof, and update checklists.

## Write Worker Contract

When a Spark or mini worker is allowed to edit, its prompt must include:

- Exact files or directory it owns.
- The row or behavior it is supporting.
- Commands it may run.
- A reminder that other agents may be editing the repo and it must not revert unrelated changes.
- Required final output: changed paths, tests run, and unresolved risks.

Template:

```text
You are a narrow Project Management test worker. Edit only:
- <file>
- <test-file>

Do not revert unrelated changes. Other agents may be editing nearby files.
Add focused coverage for <behavior/checklist row>. Follow existing patterns.
Run only <command>. Return changed paths, command result, and any gaps.
```

## Verification Gates

Use the smallest proof that matches the row, then escalate only when the row demands it.

| Proof Level | Command Or Check | Owner |
| --- | --- | --- |
| PM lint | `bun run --cwd apps/project-management-app/src/app lint` | PM source owner |
| PM type check | `bun run --cwd apps/project-management-app/src/app check-types` | PM source owner |
| PM unit tests | `bun run --cwd apps/project-management-app/src/app test` | PM source owner |
| PM build | `bun run --cwd apps/project-management-app/src/app build` | PM source owner |
| Scrolls manifest | `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` | checklist/docs owner |
| Checklist path proof | `bun run --cwd services/project-management/checklist-refresh verify -- --checklist <path>` | checklist/docs owner |
| Mocked browser | `bun run test:e2e:projects` | Runtime QA or main |
| Live browser | `PROJECTS_E2E_USE_MOCKS=0 bun run test:e2e:projects` | main/runtime owner |
| Launch readiness | `bun run check:projects-launch-readiness -- --base-url <url> --smoke-running --e2e` | main/runtime owner |
| Google OAuth readiness | `bun apps/app-shell-app/platform-ops/scripts/quality/check-projects-google-oauth-readiness.mjs [--allow-missing-google-credentials]` | main/runtime owner |

## Handoff Format

Every scout returns:

```text
Scope:
Files inspected:
Rows or behaviors found:
Recommended owner:
Safe Spark tasks:
Main-agent tasks:
Required proof:
Blockers:
```

Every worker returns:

```text
Changed files:
Behavior covered:
Commands run:
Result:
Rows ready for main-agent review:
Rows still blocked:
```

## Checklist Closure Rules

- Source-only row: close only after source path and focused test/build proof are recorded.
- Mocked browser row: close only after Playwright/mock proof is recorded.
- Live data row: close only after authenticated backend probe or live browser proof shows `source: "postgres-projects"` where applicable.
- Runtime row: close only after App Shell or Docker target proof, not from direct PM app render alone.
- Tenant/permission row: close only after negative and positive cases are recorded.
- Migration/rollback row: close only after clean-db and representative-db or documented rollback rehearsal proof is recorded.

## Stop Conditions

Stop delegation and return to the main agent when:

- Two agents need the same file.
- A row needs live backend, Docker, App Shell, OAuth, or production-like session proof.
- A scout finds contradictory evidence across checklist and source.
- A command requires shared runtime ownership or credentials.
- A Spark worker proposes behavior changes outside its assigned files.

## Source Notes

- Codex manual guidance treats `gpt-5.3-codex-spark` as a fast, less-capable model for near-instant coding iteration, so this process uses it for scouts and narrow test-skeleton work, not final runtime claims.
- Current PM app source is `apps/project-management-app`.
- Current PM Scrolls lane is `.agents/apps/PMscrolls/`.
