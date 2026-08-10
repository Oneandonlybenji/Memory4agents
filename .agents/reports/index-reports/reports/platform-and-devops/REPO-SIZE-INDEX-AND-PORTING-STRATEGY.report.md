# Repo Size Index & Porting Strategy — Report

> Companion report for [`REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md`](../../../platform-and-devops/REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md).

## Purpose / what it catalogs
A hand-authored analysis (generated 2026-06-24) of the repo's on-disk footprint vs. what git actually tracks, produced from a specific worktree checkout (`cleanup/app-shell-structure` @ `4ef480de`). It breaks down working-tree size by top-level folder (7.6 GB total, dominated by `services/` build output and `node_modules`) against tracked source (159.6 MB / 15,850 files), verifies no build artifacts or vendored `node_modules` are committed, flags known asset duplication (identical hero PNGs and SQL schema packs committed twice across `sites/*` and `apps/customer-success-app/Active/*` / `libraries/artifacts/schema-packs` vs `apps/*/db`), lists the heaviest 12 tracked files, and (beyond the excerpt read) a toolchain-requirements section aimed at porting the repo to a new machine.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (generic; this report's actual content — `du` timings, file counts, worktree/commit identity — has no dedicated regenerator of its own beyond re-running the underlying `du`/`git ls-files` commands manually)
- **Check:** `bun run index:check`
- **Kind:** hand-curated, point-in-time analysis tied to a specific checkout and commit; not something the generic `index:check:write` regenerates in a meaningful way since the numbers are measured, not derived from a catalog.

## Coverage & known gaps
Explicitly scoped and dated: the doc states it took ~14 minutes to `du` the tree (itself flagged as a WSL bind-mount performance problem worth solving via a clean native-filesystem clone), and calls out its own known duplication issues (⚠️ asset duplication, ⚠️ large binaries) rather than hiding them. Because it's pinned to a specific commit/worktree from 2026-06-24, the exact byte counts and heaviest-files list are near-certain to have drifted since — this is a snapshot report, not a live index, and should be treated as directional rather than currently accurate without a fresh `du`/`git ls-files` pass.

## How to use it
Reach for this when planning a repo migration/porting effort, deciding whether to dedupe committed binary assets, or estimating clone/CI checkout size. Read the size tables directly (they're short) rather than grepping; treat the specific MB/GB figures as approximate given the age, and re-run `du`/`git ls-files -z | xargs du` style commands if you need current numbers for a real decision.
