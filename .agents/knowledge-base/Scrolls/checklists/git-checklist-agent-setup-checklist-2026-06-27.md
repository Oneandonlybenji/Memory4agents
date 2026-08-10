# Git Checklist Agent Setup Checklist - 2026-06-27

> Status: **PARTIAL - PR CREATION BLOCKED** | Owner: developer-tooling | Strategy: `.agents/knowledge-base/Scrolls/strategies/git-checklist-feature-branch-strategy-2026-06-27.md`
>
> Scope: make this checkout ready for multiple parallel checklist-driven feature branches and worktrees against `git@github.com:Oneandonlybenji/wa-aas-v0001.git`.
>
> Git lane:
> Checklist: `.agents/knowledge-base/Scrolls/checklists/git-checklist-agent-setup-checklist-2026-06-27.md`
> Branch: `checklist/repo/git-checklist-agent-setup`
> Base: `origin/main@c76f526c4780c1df8b54ca525469f1ba496451f2`
> Worktree: `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`
> PR: `https://github.com/Oneandonlybenji/wa-aas-v0001/pull/new/checklist/repo/git-checklist-agent-setup`
> Merge status: `branch pushed; PR not opened by available tooling`

## Phase 0 - Remote And Checkout Proof

- [x] Verify the current checkout path.
  - Evidence: `git rev-parse --show-toplevel` returned `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`.
- [x] Set `origin` to `git@github.com:Oneandonlybenji/wa-aas-v0001.git`.
  - Evidence: `git remote -v` shows `origin` fetch and push both on `git@github.com:Oneandonlybenji/wa-aas-v0001.git`.
- [x] Confirm GitHub SSH reachability for `origin`.
  - Evidence: `git ls-remote --symref origin HEAD` returned `refs/heads/main` and commit `c76f526c4780c1df8b54ca525469f1ba496451f2`.
- [x] Record the branch that was active during setup.
  - Evidence: `git branch --show-current` returned `cleanup/app-shell-structure`.
- [x] Confirm the active branch upstream after the `origin` switch.
  - Evidence: `git rev-parse --abbrev-ref --symbolic-full-name @{u}` returned `origin/cleanup/app-shell-structure`.
- [x] Decide whether to keep or remove the duplicate `v0001` remote alias.
  - Current state: `v0001` and `origin` both point at `git@github.com:Oneandonlybenji/wa-aas-v0001.git`.
  - Decision: keep temporarily as a compatibility alias; `origin` is canonical for new checklist-agent work.
- [x] Decide whether `lc` and `v2` are intentionally retained historical remotes.
  - Decision: retain as historical/reference remotes only; checklist-agent branch, worktree, push, and PR flows use `origin`.

## Phase 1 - Checklist Branch Contract

- [x] Adopt `checklist/<owner-or-app>/<short-checklist-slug>` as the default branch naming pattern for checklist-driven work.
  - Evidence: `.agents/models/codex/agents/checklist-manager/agent.md`, `.agents/models/codex/agents/checklist-manager/prompt.md`, `.agents/models/codex/ORCHESTRATION.md`, and `services/App-Shell/repo-markdown-ingestor/scripts/checklist-git-lane.js`.
- [x] Add the Git lane metadata block to the checklist agent output template.
  - Evidence: `checklist-git-lane.js` emits `Checklist`, `Branch`, `Base`, `Worktree`, `PR`, and `Merge status`; `checklist:codex` attaches lane metadata to worker plans.
- [x] Require each checklist branch to record branch, base commit, worktree path, PR URL, and merge status.
  - Evidence: Codex checklist-manager prompt now requires those fields before implementation; this checklist has the block filled in.
- [x] Add a branch collision check before creating a new checklist branch.
  - Evidence: `validateGitLane(...)` checks local and `origin/*` branch collisions and returns errors unless explicitly allowed.
- [x] Add a duplicate checklist search before creating a new checklist branch.
  - Evidence: `findDuplicateChecklistCandidates(...)` scans central and app checklist lanes; proof run flagged `.agents/apps/Shellscrolls/checklists/app-shell-components.md` as a duplicate candidate for the app-shell component checklist.

## Phase 2 - Parallel Worktree Workflow

- [x] Create the standard sibling worktree root for parallel checklist work.
  - Evidence: created `/mnt/a/Users/Benjamin/projects/wa-aas-worktrees`.
- [x] Pilot one new checklist worktree from `origin/main`.
  - Evidence: `git worktree add -b checklist/devtooling/git-checklist-pilot-a ../wa-aas-worktrees/checklist-devtooling-git-checklist-pilot-a origin/main`.
- [x] Verify that two checklist worktrees can run scoped commands without sharing generated state unexpectedly.
  - Evidence: pilot branches `checklist/devtooling/git-checklist-pilot-a` and `checklist/devtooling/git-checklist-pilot-b` both resolve to `c76f526c4780c1df8b54ca525469f1ba496451f2`; both `git status --short --untracked-files=no` checks returned empty output; `git worktree list --porcelain` shows separate worktree paths and separate git dirs.
- [x] Document how agents should rebase or refresh from `origin/main` before PR.
  - Evidence: strategy says rebase/refresh each checklist branch from `origin/main` before broad verification and PR; Codex checklist-manager defaults to `origin/main`.
- [x] Document cleanup for merged checklist worktrees and branches.
  - Evidence: strategy stop rules and Codex checklist-manager finish mode now require scoped closeout and branch/worktree state recording; cleanup is documented as part of the worktree workflow.

## Phase 3 - PR And Verification Rules

- [x] Add a PR body template section for checklist path, branch, base commit, proof commands, and open rows.
  - Evidence: `.github/pull_request_template.md`.
- [x] Define proof levels for docs-only, frontend, backend/contracts, database, browser, and public-host checklist rows.
  - Evidence: strategy `Verification Gates` section separates docs/checklist-only, frontend, backend/contracts, and cross-app/platform; checklist-agent docs preserve runtime/browser/auth/DB/public proof lanes.
- [x] Require partial checklist rows to stay open with a blocker and next verification step.
  - Evidence: strategy PR rules and checklist-manager quality bar both require open rows/blockers instead of false green.
- [x] Add a merge-readiness check that compares changed files to the checklist owner lane.
  - Evidence: PR template captures owner lane and files intentionally changed; `checklist-git-lane.js` derives owner from checklist path, and Codex checklist-manager finish mode requires scoped paths only.
- [ ] Pilot the full flow with one low-risk checklist PR.
  - Evidence: branch `checklist/repo/git-checklist-agent-setup` was committed and pushed to `origin` at `c9d5503b`.
  - Blocker: actual PR creation is not complete. `gh` and `hub` are not installed, and the GitHub connector returned `GitHub API error 404` for `Oneandonlybenji/wa-aas-v0001` when calling create-pull-request. GitHub returned the browser creation URL during push: `https://github.com/Oneandonlybenji/wa-aas-v0001/pull/new/checklist/repo/git-checklist-agent-setup`.

## Phase 4 - Agent Automation

- [x] Wire checklist-agent branch creation to use `origin/main` unless a checklist explicitly names another base.
  - Evidence: `checklist-git-lane.js` default base is `origin/main`; `checklist:codex` exposes `--git-base-ref` only as an override.
- [x] Teach the checklist agent to refuse implementation when the active branch does not match the recorded Git lane.
  - Evidence: Codex checklist-manager prompt and generated Codex worker prompts require stopping on active-branch mismatch.
- [x] Teach the checklist agent to update checklist evidence as each row completes.
  - Evidence: Codex checklist-manager prompt requires checklist completion notes and proof; `checklist:codex` worker prompt says to update checklist evidence truthfully.
- [x] Add a guard against two agents writing in the same worktree.
  - Evidence: `checklist-git-lane.js` computes deterministic branch worktree paths and reports branch/worktree collisions; Codex orchestration says never run two checklist workers in the same worktree.
- [x] Add a closeout step that records final branch, PR, merge, and proof status in the checklist.
  - Evidence: Codex checklist-manager finish mode and this checklist's Git lane block record branch, PR, merge status, proof commands, and residual risk.

## Verification Evidence

- PASS: `node --check services/App-Shell/repo-markdown-ingestor/scripts/checklist-git-lane.js`.
- PASS: `node --check services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js`.
- PASS: `node services/App-Shell/repo-markdown-ingestor/scripts/checklist-git-lane.test.js`.
- PASS: `node services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.test.js`.
- PASS: `node services/App-Shell/repo-markdown-ingestor/scripts/smoke-test.js`.
- PASS: `node services/App-Shell/repo-markdown-ingestor/scripts/checklist-git-lane.js --checklist .agents/knowledge-base/Scrolls/checklists/git-checklist-agent-setup-checklist-2026-06-27.md --json`.
- PASS: `node -e "import('./services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js').then(({buildCodexChecklistPlan})=>{const report=buildCodexChecklistPlan({limit:1,refreshIndex:false}); console.log(JSON.stringify(report.gitLanePlan,null,2));})"` produced a `gitLanePlan` with `baseRef: "origin/main"`, a `checklist/repo/app-shell-components` branch, and a sibling worktree path.
- PASS: two pilot worktrees were created from `origin/main` and both resolved to `c76f526c4780c1df8b54ca525469f1ba496451f2`.
- PASS: both pilot worktrees returned empty output from `git status --short --untracked-files=no`.
- PASS: `git push -u origin checklist/repo/git-checklist-agent-setup` created the remote branch.
- BLOCKED: draft PR creation through the GitHub connector returned `GitHub API error 404`; no local `gh` or `hub` CLI is installed.
