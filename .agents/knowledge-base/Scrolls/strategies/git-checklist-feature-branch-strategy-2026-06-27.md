# Git Checklist Feature Branch Strategy

Last updated: 2026-06-27
Status: active setup strategy
Owner lane: developer tooling and checklist agents
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/git-checklist-agent-setup-checklist-2026-06-27.md`

## Goal

Make Git safe for parallel WA-AAS work by tying every active feature branch or worktree to a concrete checklist artifact. The checklist is the work contract; the branch is the isolated implementation lane; the PR is the review and merge lane.

## Current Remote Proof

- Local checkout: `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`
- Current branch during setup: `cleanup/app-shell-structure`
- Current branch upstream during setup: `origin/cleanup/app-shell-structure`
- `origin` fetch and push URL: `git@github.com:Oneandonlybenji/wa-aas-v0001.git`
- Read-only GitHub reachability proof: `git ls-remote --symref origin HEAD`
- Remote default branch seen on 2026-06-27: `refs/heads/main`
- Remote HEAD commit seen on 2026-06-27: `c76f526c4780c1df8b54ca525469f1ba496451f2`
- Existing duplicate alias: `v0001` also points at `git@github.com:Oneandonlybenji/wa-aas-v0001.git`

## Operating Model

1. Keep `main` as the integration base.
2. Use one branch per execution checklist unless the checklist explicitly defines smaller child checklists.
3. Use one worktree per active checklist when two features need to move at the same time.
4. Keep the checklist updated as work lands. Do not wait until merge time to mark evidence.
5. Merge by PR after checklist proof is green or after open proof gaps are written into the checklist.

## Branch Naming

Use branch names that can be traced back to checklist ownership:

```text
checklist/<owner-or-app>/<short-checklist-slug>
```

Examples:

```text
checklist/crm/contact-db-readback
checklist/app-shell/route-contract-cleanup
checklist/devtooling/git-checklist-agent
```

Use `fix/`, `feature/`, or `docs/` only when the work is not checklist-driven. For checklist-driven work, the `checklist/` prefix makes branch purpose searchable.

## Worktree Pattern

Use the main checkout for coordination and create sibling worktrees for parallel work. The Codex coordinator and helper use `../wa-aas-worktrees` by default.

```bash
git fetch origin --prune
git worktree add ../wa-aas-worktrees/crm-contact-db-readback -b checklist/crm/contact-db-readback origin/main
git worktree add ../wa-aas-worktrees/app-shell-route-contract -b checklist/app-shell/route-contract-cleanup origin/main
```

Git lane helper:

```bash
bun run --cwd services/App-Shell/repo-markdown-ingestor checklist:git-lane -- --checklist <path>
```

Coordinator overrides:

```bash
node services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js --git-base-ref origin/main --worktree-parent ../wa-aas-worktrees
```

Rules:

- Never run two checklist agents in the same worktree.
- Never share a mutable feature branch across unrelated checklists.
- Rebase or refresh each checklist branch from `origin/main` before broad verification and before PR.
- Prefer small checklist branches that can merge independently. If one checklist touches multiple owner lanes, split it before implementation when possible.

## Checklist Metadata Block

Every execution checklist should start with a small Git block:

```markdown
> Git lane:
> Branch: `checklist/<owner>/<slug>`
> Base: `origin/main@<commit>`
> Worktree: `<path>`
> PR: `<url or pending>`
> Merge status: `open`
```

The checklist agent should fill this block before the first implementation step and update it when the branch, base, or PR changes.

## Agent Handoff Rules

- The conductor creates or adopts the checklist, chooses the branch name, and records the Git lane.
- Specialist agents work only inside the assigned worktree.
- Each completed row needs evidence: files changed, command proof, runtime proof, browser proof, database proof, or a written blocker.
- Cross-checklist conflicts get resolved by rebasing the smaller branch first, then rerunning the checklist's own proof gates.
- A checklist branch should not claim another checklist's row unless that other checklist is linked and updated too.

## PR Rules

- One PR maps to one checklist by default.
- PR title starts with the checklist owner and slug, for example: `CRM: contact DB readback checklist`.
- PR body links the checklist file and includes the proof commands that passed.
- If a checklist is intentionally partial, the PR body names the remaining open rows instead of calling the work complete.
- Squash merge is preferred for small checklist branches; preserve multiple commits only when commit boundaries carry review value.

## Verification Gates

Use the smallest proof that covers the touched lane, then widen only when the change crosses boundaries:

- Docs/checklist-only: sanity-read changed files and run scoped `git status` on those paths.
- Frontend app: app-local typecheck/lint/build plus browser proof when the checklist calls for UI/runtime proof.
- Backend or contracts: focused tests, schema/migration checks, and runtime proof when route or data behavior changed.
- Cross-app/platform: targeted app proof plus the relevant root wrapper or runtime gate.

Do not let source-only proof close a checklist row that asks for live route, browser, database, auth, or public-host evidence.

## Immediate Setup Decisions

- Keep `origin` as the canonical remote for `wa-aas-v0001`.
- Keep `v0001` as a temporary duplicate alias until all local scripts and agents expect `origin`; the checklist agent treats `origin` as canonical.
- Retain old remotes `lc` and `v2` as historical references only. They are not used by the checklist agent lane.
- Codex checklist-manager and `checklist:codex` now include branch/worktree instructions.
- Two pilot worktrees were created from `origin/main` under `/mnt/a/Users/Benjamin/projects/wa-aas-worktrees`.

## Stop Rules

- Do not start checklist implementation on a branch without recording the checklist path and base commit.
- Do not push directly to `main`.
- Do not reuse an old branch for a new unrelated checklist.
- Do not close a checklist row because another branch "probably" covers it.
- Do not delete duplicate remotes or old worktrees until the active branches that might depend on them are identified.
