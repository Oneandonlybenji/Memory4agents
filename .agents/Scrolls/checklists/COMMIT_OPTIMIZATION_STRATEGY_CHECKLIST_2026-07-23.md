---
status: active
source-report: .agents/reports/platform-and-devops/COMMIT_OPTIMIZATION_STRATEGY.md
source-basename: COMMIT_OPTIMIZATION_STRATEGY.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/COMMIT_OPTIMIZATION_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# COMMIT_OPTIMIZATION_STRATEGY — execution checklist

Source report: `COMMIT_OPTIMIZATION_STRATEGY.md` (`.agents/reports/platform-and-devops/COMMIT_OPTIMIZATION_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS (sales-send) — GitHub Commit Optimization Strategy — sections: TL;DR — the state of the repo; Phase 1 — Safety & Hygiene (do first, low risk, no history rewrite); Phase 2 — Repo Slimming (the big win — includes history rewrite); Phase 3 — Clean Commit & Push to v0001; Quick reference — order of operations; Open decisions for you; Execution results (2026-06-08).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/COMMIT_OPTIMIZATION_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Phase 1 — Safety & Hygiene (do first, low risk, no history rewrite)

- [ ] Assess & close: Name-scan is already clean: every `.env` match is `*.env.example`, the secret-named files are `.md` docs/checklists, and `services/chat/chatgpt-sync-pipeline/fixtures/sample-auth.env` decodes to a fake token (`...session-token=abc123; oai-did=xyz789`).
- [ ] Assess & close: **Do not assert "no secrets" from the name scan alone.** Run the repo's own scanner to confirm content:
- [ ] Assess & close: If anything real surfaces, it must be purged in Phase 2 (history), not just deleted.
- [ ] Assess & close: Decide on `CLAUDE.md` (untracked router doc): commit it — it's useful repo guidance and already referenced by tooling.
- [ ] Assess & close: Do **not** blanket `git add -A` — it risks re-adding generated artifacts.

### Phase 3 — Phase 2 — Repo Slimming (the big win — includes history rewrite)

- [ ] Assess & close: Make a fresh, isolated clone from the remote:
- [ ] Assess & close: Install the tool (neither is currently installed on this machine):
- [ ] Assess & close: Strip the heavy paths from all history:
- [ ] Assess & close: Verify the size drop and that source still builds:

### Phase 4 — Phase 3 — Clean Commit & Push to v0001

- [ ] Assess & close: **Option A — Rewritten history (from Phase 2.4 clone).** Push the `filter-repo`'d repo. Preserves authorship/commit graph minus the purged blobs. Requires force-push.
- [ ] Assess & close: **Option B — Clean slate (recommended for a snapshot remote).** Collapse 32 messy WIP commits (`D@TA M)DEL$`, `working pod`, `attempt at fixing build 2`…) into one well-formed commit:
- [ ] Assess & close: remove 1.9 GB apps/sandbox (third-party community demos)
- [ ] Assess & close: stop tracking generated reports/audit artifacts
- [ ] Assess & close: trim .agents to curated indexes

### Phase 5 — Open decisions for you

- [ ] Assess & close: **`apps/sandbox` (1.9 GB):** separate repo, Git LFS, or delete? *(recommend: delete / separate repo)*
- [ ] Assess & close: **`.agents` (199 MB):** ship full auto-gen tree or just curated indexes? *(recommend: curated indexes)*
- [ ] Assess & close: **History shape:** Option A (rewrite) vs Option B (orphan clean slate)? *(recommend: B for a snapshot remote)*

### Phase 6 — Execution results (2026-06-08)

- [ ] Assess & close: **Phase 1:** `security:secrets` confirmed no real secrets (259 hits were false positives — plain prose flagged as "OpenAI API key" in 4 generated `.agents/*scrolls` READMEs). Working tree committed; `pre-optimize-backup` tag pushed to `v0001`.
- [ ] Assess & close: **Phase 2:** Untracked `apps/sandbox` + `apps/game` `(Community)` demos (~1.9 GB), generated `reports/`/`site-breakdown/`/`browser-proof/`/`artifact-store/`/`*-audit.json`, `APP_SHELL_DRIFT_REPORT.md`, `workspace.xml`, and the generated `.agents/Scrolls` + `*scrolls` lanes (16,745 files). `.gitignore` extended. Verified **zero first-party source** was dropped (all 55 "code" deletions were third-party scraped site assets under `reports/evidence-and-runs/site-breakdown/`). Curated `.agents` (`knowledge-base`, `models`, top-level indexes) retained.
- [ ] Assess & close: **Phase 3:** Pushed a **parentless orphan snapshot** (`40e5329b`) to `v0001/main` via `commit-tree` (chosen over `git filter-repo` because `.git` here is a worktree pointer into a **shared** object store). Deleted the **remote** backup tag (local tag retained) so clones no longer pull the old blobs. Added a `check:large-files` guard (no tracked file > 5 MB). Verified with a fresh clone (136 MB) — `bun install` resolved all 499 packages.
- [ ] Assess & close: This worktree was renamed from `sales_send2` → `cleanup/app-shell-structure` by a concurrent process mid-run, and a separate `APP_SHELL_CLEANUP_STRATEGY.md` appeared — unrelated work in the same shared worktree; left untouched. The local branch and that file were not modified by this optimization.
- [ ] Assess & close: `bun run check:repo-structure` points at a script that doesn't exist even in the pre-slim backup — **pre-existing breakage**, not caused here.
- [ ] Assess & close: Open `refs/pull/1..3` on `v0001` still reference old commits; normal clones don't fetch pull refs, so clone size is unaffected, but server-side GC of the old blobs waits on those PRs being closed.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/COMMIT_OPTIMIZATION_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
