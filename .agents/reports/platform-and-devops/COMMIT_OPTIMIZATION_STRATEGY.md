# WA-AAS (sales-send) — GitHub Commit Optimization Strategy

> **Target remote:** `v0001` → `git@github.com:Oneandonlybenji/wa-aas-v0001.git`
> **Working branch:** `sales_send2`
> **Generated:** 2026-06-08

This is an execution checklist, not generic advice. Every number below was measured against the current working tree.

---

## TL;DR — the state of the repo

| Signal | Value | Verdict |
|---|---|---|
| Tracked files | **33,836** | Very large for a single repo |
| `apps/sandbox` on disk | **1.9 GB** | The single biggest problem |
| `.agents` (auto-gen memory/scrolls) | **199 MB / 17,362 files** | Bloat candidate — decide what belongs |
| `services/App-Shell/reports` | **164 MB** | Generated artifacts (incl. `.mp4`) |
| `(Community)` sandbox files tracked | **4,803** | Third-party demo apps + huge binaries |
| Report / audit / browser-proof artifacts | **1,194** | Generated output, shouldn't be in VCS |
| Binary assets (png/jpg/mp4/…) | **756** | Largest single file: **34 MB PNG** |
| Uncommitted changes | **17 modified + 1 untracked (`CLAUDE.md`)** | Needs review before commit |
| Commits ahead of `origin/main` | **32** | Messy WIP messages (`D@TA M)DEL$`, `checkpoint`, …) |
| Real secrets tracked | **None found** (name scan) | Confirm with `bun run security:secrets` |

**The core insight:** `v0001/main` already points at your latest snapshot commit (`33930e36`), so the bloated history is *already published*. There is also a prior commit `d3b5ef1a "chore(git): stop tracking generated build artifacts"` — meaning the easy `git rm --cached` play has already been run once and the repo is **still 1.9 GB+**. Stopping tracking does not shrink history. To actually reduce the GitHub repo, history must be rewritten (Phase 2).

> ⚠️ **Worktree prerequisite (read before Phase 2/3).** This directory is a **git worktree** — `.git` is a 55-byte pointer to `/mnt/a/WA-AAS/.git/worktrees/WA-AAS-Sales_send`. The object store and history are **shared with the parent `WA-AAS` repo and any sibling worktrees**. A `git filter-repo`/BFG rewrite here is **not local** — it can corrupt the shared store. Any history-purge step must be run on a **fresh, dedicated clone**, never casually in this worktree. See Phase 2, Step 4.

---

## Phase 1 — Safety & Hygiene (do first, low risk, no history rewrite)

Goal: make the current state safe and intentional before anything is pushed. Nothing here rewrites history.

### 1.1 Confirm no secrets are committed
- Name-scan is already clean: every `.env` match is `*.env.example`, the secret-named files are `.md` docs/checklists, and `services/chat/chatgpt-sync-pipeline/fixtures/sample-auth.env` decodes to a fake token (`...session-token=abc123; oai-did=xyz789`).
- **Do not assert "no secrets" from the name scan alone.** Run the repo's own scanner to confirm content:
  ```bash
  bun run security:secrets   # → node scripts/quality/check-secret-hygiene.mjs
  ```
- If anything real surfaces, it must be purged in Phase 2 (history), not just deleted.

### 1.2 Triage the 17 uncommitted changes + `CLAUDE.md`
The working-tree diff is small and coherent (platform-ops scripts, two Kotlin generators, `package.json`/`bun.lock`, a contract). Review and stage intentionally:
```bash
git diff --stat                      # the 17 modified files
git add -p                           # stage hunk-by-hunk, not git add -A
```
- Decide on `CLAUDE.md` (untracked router doc): commit it — it's useful repo guidance and already referenced by tooling.
- Do **not** blanket `git add -A` — it risks re-adding generated artifacts.

### 1.3 Verify `.gitignore` actually covers the bloat sources
The current `.gitignore` is solid for build output (`.next/`, `dist/`, `.turbo/`, `node_modules/`, `coverage/`) and secrets, but it does **not** cover the three biggest tracked-bloat sources. Confirm and extend (additions land in Phase 2.3):
```bash
git check-ignore -v apps/sandbox/ services/App-Shell/reports/ \
  apps/app-shell-app/model-inventory/design-tokenization-audit.json
# Expect: NOT ignored today → these are tracked bloat
```

### 1.4 Snapshot a safety tag before any rewrite
```bash
git tag pre-optimize-backup
git push v0001 pre-optimize-backup   # recoverable point if Phase 2/3 go wrong
```

**Phase 1 exit criteria:** secret scanner passes, intended changes staged + committed with a clean message, backup tag pushed.

---

## Phase 2 — Repo Slimming (the big win — includes history rewrite)

Goal: take the GitHub repo from **~2 GB+** down to a lean source tree. This is split into "stop future bloat" (safe) and "shrink existing history" (rewrite). **Both are needed** — the first without the second changes nothing on GitHub.

### 2.1 Decide what these big trees *are* (your call — these are decisions, not auto-deletes)

| Tree | Size | Question to answer | Typical answer |
|---|---|---|---|
| `apps/sandbox` (`(Community)` demo apps) | 1.9 GB | Is third-party downloaded demo code part of *this product*? | Usually **no** → separate repo or delete |
| `services/App-Shell/reports`, `*/artifact-store/reports` | 164 MB | Are these regenerable audit/report outputs? | **Yes** → gitignore + purge |
| `*-audit.json`, `design-tokenization-audit.json` (33 MB) | — | Regenerable from source? | **Yes** → gitignore + purge |
| `.agents` (memory/scrolls/checklists) | 199 MB / 17k files | Is the full auto-gen tree meant to ship, or just the indexes? | Decide: keep curated, drop generated lanes |

Recommended default: **delete `apps/sandbox` from the product repo entirely** (move to its own `wa-aas-sandbox` repo or drop), **gitignore + purge all `reports/`/audit artifacts**, and **trim `.agents` to the indexes** referenced by `CLAUDE.md` (`.agents/MEMORY.md`, `AGENTS.md`, `AGENT_CONTEXT.md`, `module-catalog.yml`).

### 2.2 Stop tracking going forward (safe, no size win by itself)
```bash
git rm -r --cached apps/sandbox
git rm -r --cached services/App-Shell/reports services/project-management/artifact-store/reports
git rm --cached apps/app-shell-app/model-inventory/design-tokenization-audit.json
# (repeat for other regenerable audit/report artifacts identified in 2.1)
```

### 2.3 Extend `.gitignore` so they never come back
Append:
```gitignore
# Optimization pass 2026-06 — keep generated/3rd-party out of VCS
apps/sandbox/
**/reports/
**/artifact-store/
**/*-audit.json
**/browser-proof/
**/site-breakdown/
```
Commit 2.2 + 2.3 together: `chore(repo): stop tracking sandbox + generated reports`.
> After this, **new clones still download the full 2 GB** — the blobs live in history. That is what 2.4 fixes.

### 2.4 Purge from history (the only step that shrinks the GitHub repo)

**Prerequisite — do NOT run in this worktree.** The shared object store (see top warning) means a rewrite here can damage the parent repo. Instead:

1. Make a fresh, isolated clone from the remote:
   ```bash
   git clone --no-local git@github.com:Oneandonlybenji/wa-aas-v0001.git /tmp/wa-aas-purge
   cd /tmp/wa-aas-purge
   ```
2. Install the tool (neither is currently installed on this machine):
   ```bash
   pip install git-filter-repo        # preferred
   # or download BFG jar
   ```
3. Strip the heavy paths from all history:
   ```bash
   git filter-repo \
     --path apps/sandbox --path services/App-Shell/reports \
     --path-glob '**/reports/*' --path-glob '**/*-audit.json' \
     --path-glob '**/site-breakdown/*' --invert-paths
   ```
4. Verify the size drop and that source still builds:
   ```bash
   git count-objects -vH        # expect repo pack to fall from ~GBs to ~tens of MB
   bun install && bun run check-types
   ```

> **Alternative if history doesn't matter:** since `v0001` is a snapshot remote, you may prefer a **clean-slate orphan commit** (Phase 3 option B) over `filter-repo`. That sidesteps the rewrite entirely and is often simpler for a "publish a clean copy" goal.

**Phase 2 exit criteria:** working tree contains only product source; a fresh clone is in the tens-of-MB range, not GBs; `bun install && bun run check-types` pass.

---

## Phase 3 — Clean Commit & Push to `v0001`

Goal: publish a clean, reviewable state to `wa-aas-v0001`. `v0001/main` currently sits at your bloated snapshot `33930e36`, so this **replaces** that.

### 3.1 Pick the history shape (one decision)

- **Option A — Rewritten history (from Phase 2.4 clone).** Push the `filter-repo`'d repo. Preserves authorship/commit graph minus the purged blobs. Requires force-push.
  ```bash
  git push --force-with-lease v0001 main
  ```
- **Option B — Clean slate (recommended for a snapshot remote).** Collapse 32 messy WIP commits (`D@TA M)DEL$`, `working pod`, `attempt at fixing build 2`…) into one well-formed commit:
  ```bash
  git checkout --orphan clean-main
  git add -A                         # only the slimmed tree from Phase 2
  git commit -m "chore: WA-AAS sales-send clean snapshot"
  git push --force-with-lease v0001 clean-main:main
  ```
  Option B is the simplest path to a small, clean `v0001` and avoids the worktree/`filter-repo` hazard entirely.

### 3.2 Write a real commit message (Conventional Commits)
Replace WIP messages. Example:
```
feat(sales-send): publish slimmed WA-AAS sales-send snapshot

- remove 1.9 GB apps/sandbox (third-party community demos)
- stop tracking generated reports/audit artifacts
- trim .agents to curated indexes
```

### 3.3 Let CI do the gatekeeping
`.github/workflows/` already has `ci.yml`, `security.yml`, `codeql.yml`, `dependabot.yml`, `CODEOWNERS`, `required-checks.json`. Before/after push, run the repo's own smallest checks locally:
```bash
bun run lint
bun run check-types
bun run check:repo-structure
bun run security:secrets
bun run test:changed
```

### 3.4 Add a guard so the bloat can't return
Add a pre-commit / CI check that rejects large blobs (none should exceed a few MB after Phase 2):
```bash
# fail if any staged file > 5 MB
git diff --cached --name-only -z | xargs -0 -I{} sh -c \
  'f="{}"; s=$(stat -c %s "$f" 2>/dev/null||echo 0); [ "$s" -gt 5242880 ] && echo "TOO BIG: $f ($s)" && exit 1' || true
```
Wire this into a `pre-commit` hook or a CI step in `ci.yml`.

**Phase 3 exit criteria:** `v0001/main` is a clean, small history; CI green; large-file guard in place; `pre-optimize-backup` tag retained until you're confident.

---

## Quick reference — order of operations

```
Phase 1  security:secrets ✓ → stage real changes → commit CLAUDE.md → backup tag
Phase 2  decide sandbox/reports/.agents fate → rm --cached + .gitignore → commit
         → (fresh clone) git filter-repo --invert-paths → verify size + build
Phase 3  Option A force-push rewritten  OR  Option B orphan clean snapshot
         → conventional commit → run lint/check-types/check:repo-structure → CI green
         → add >5 MB guard
```

## Open decisions for you
1. **`apps/sandbox` (1.9 GB):** separate repo, Git LFS, or delete? *(recommend: delete / separate repo)*
2. **`.agents` (199 MB):** ship full auto-gen tree or just curated indexes? *(recommend: curated indexes)*
3. **History shape:** Option A (rewrite) vs Option B (orphan clean slate)? *(recommend: B for a snapshot remote)*

---

## Execution results (2026-06-08)

All three phases were executed against `v0001`. Outcome:

| Metric | Before | After |
|---|---|---|
| Tracked files | 33,836 | **9,560** |
| Fresh `git clone` size | ~2 GB | **136 MB** (22 MB `.git`) |
| Largest tracked file | 34 MB | **2.1 MB** |

- **Phase 1:** `security:secrets` confirmed no real secrets (259 hits were false positives — plain prose flagged as "OpenAI API key" in 4 generated `.agents/*scrolls` READMEs). Working tree committed; `pre-optimize-backup` tag pushed to `v0001`.
- **Phase 2:** Untracked `apps/sandbox` + `apps/game` `(Community)` demos (~1.9 GB), generated `reports/`/`site-breakdown/`/`browser-proof/`/`artifact-store/`/`*-audit.json`, `APP_SHELL_DRIFT_REPORT.md`, `workspace.xml`, and the generated `.agents/Scrolls` + `*scrolls` lanes (16,745 files). `.gitignore` extended. Verified **zero first-party source** was dropped (all 55 "code" deletions were third-party scraped site assets under `reports/evidence-and-runs/site-breakdown/`). Curated `.agents` (`knowledge-base`, `models`, top-level indexes) retained.
- **Phase 3:** Pushed a **parentless orphan snapshot** (`40e5329b`) to `v0001/main` via `commit-tree` (chosen over `git filter-repo` because `.git` here is a worktree pointer into a **shared** object store). Deleted the **remote** backup tag (local tag retained) so clones no longer pull the old blobs. Added a `check:large-files` guard (no tracked file > 5 MB). Verified with a fresh clone (136 MB) — `bun install` resolved all 499 packages.

### Recoverability
The full pre-optimization state is recoverable from: the **local** `pre-optimize-backup` tag, the on-disk files (untracked, not deleted), and the shared object store at `/mnt/a/WA-AAS/.git`. Re-push the remote tag any time with `git push v0001 pre-optimize-backup`.

### Known follow-up (1) — lockfile drift
Removing the `apps/sandbox/src/app` workspace package (`"sandbox"`) left a stale entry in the root workspace lockfile (`launch/bun.lock`), so a frozen `bun install` reports drift. **Do not fix with a root `bun install`** — it breaks this repo's intentional `bun.lock` symlink (→ `launch/bun.lock`) and rewrites `apps/.../static-server/src/server.ts`. Regenerate via the repo's canonical flow instead (`bun run install:app-shell`, with `frozenLockfile` temporarily off), confirm only `launch/bun.lock` changed (the `sandbox` entry dropped), and commit.

### Notes
- This worktree was renamed from `sales_send2` → `cleanup/app-shell-structure` by a concurrent process mid-run, and a separate `APP_SHELL_CLEANUP_STRATEGY.md` appeared — unrelated work in the same shared worktree; left untouched. The local branch and that file were not modified by this optimization.
- `bun run check:repo-structure` points at a script that doesn't exist even in the pre-slim backup — **pre-existing breakage**, not caused here.
- Open `refs/pull/1..3` on `v0001` still reference old commits; normal clones don't fetch pull refs, so clone size is unaffected, but server-side GC of the old blobs waits on those PRs being closed.
