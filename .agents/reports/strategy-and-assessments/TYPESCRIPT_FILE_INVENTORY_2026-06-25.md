# TypeScript File Inventory — 2026-06-25

Repo-wide inventory of TypeScript source (`.ts` / `.tsx`) across the WA-AAS monorepo, with per-module file counts and line metrics.

- **Branch:** `cleanup/app-shell-structure`
- **Scope:** git-tracked `.ts`/`.tsx` files **present in the working tree**. Excludes `node_modules`, build output, and 2,120 tracked files this branch has deleted-but-not-yet-committed (see caveat).
- **Method:** `git ls-files '*.ts' '*.tsx'` for the file set; `wc -l` per file for line counts; aggregated to the module (first two path components for `apps/sites/libraries/services/design_system`, else top-level dir).
- **Data export:** [`data-exports/ts-module-metrics.csv`](../data-exports/ts-module-metrics.csv)

## Totals

| Metric | Value |
|---|--:|
| TypeScript files (on disk, tracked) | **8,625** |
| Total lines | **1,526,437** |
| `.tsx` files | 5,552 |
| `.ts` files | 3,073 |
| `.d.ts` declaration files | 131 |
| Test/spec files (`*.test.*` / `*.spec.*`) | 850 |
| Tracked files deleted on this branch (not on disk) | 2,120 |

> Including the deleted-but-tracked files, `git ls-files` reports **10,745**; including untracked, `rg --files` reports **11,151**.

## Per-module metrics

| Module | Files | tsx | ts | test | d.ts | Lines | Avg/file |
|---|--:|--:|--:|--:|--:|--:|--:|
| `apps/app-shell-app` | 1,910 | 946 | 964 | 271 | 49 | 610,226 | 319 |
| `apps/crm-app` | 577 | 208 | 369 | 88 | 6 | 135,048 | 234 |
| `apps/creative-app` | 517 | 240 | 277 | 104 | 6 | 111,647 | 216 |
| `apps/customer-success-app` | 1,870 | 1,647 | 223 | 38 | 14 | 108,030 | 58 |
| `apps/project-management-app` | 315 | 87 | 228 | 112 | 5 | 106,584 | 338 |
| `design_system/base` | 378 | 278 | 100 | 27 | 11 | 103,878 | 275 |
| `apps/chat-app` | 393 | 141 | 252 | 85 | 4 | 78,058 | 199 |
| `sites/wa-aas` | 948 | 851 | 97 | 13 | 5 | 56,671 | 60 |
| `apps/product-app` | 210 | 128 | 82 | 22 | 4 | 53,666 | 256 |
| `apps/tech-app` | 196 | 54 | 142 | 14 | 6 | 47,307 | 241 |
| `sites/leadcarvan` | 805 | 730 | 75 | 8 | 1 | 34,166 | 42 |
| `apps/finance-app` | 117 | 63 | 54 | 17 | 6 | 32,098 | 274 |
| `server-launcher` | 167 | 143 | 24 | 5 | 1 | 14,565 | 87 |
| `apps/legal-app` | 60 | 21 | 39 | 15 | 4 | 12,496 | 208 |
| `services/App-Shell` | 29 | 2 | 27 | 10 | 3 | 6,785 | 234 |
| `libraries/game` | 56 | 0 | 56 | 8 | 0 | 6,717 | 120 |
| `libraries/forms-schema` | 21 | 0 | 21 | 3 | 0 | 2,167 | 103 |
| `services/chat` | 6 | 0 | 6 | 6 | 0 | 1,585 | 264 |
| `apps/game-app` | 15 | 7 | 8 | 0 | 2 | 1,175 | 78 |
| `launch` | 8 | 0 | 8 | 3 | 0 | 1,144 | 143 |
| `sites/_starter-template` | 6 | 0 | 6 | 0 | 0 | 890 | 148 |
| `sites/yoursolarinfo` | 4 | 0 | 4 | 0 | 0 | 503 | 126 |
| `libraries/forms-react` | 3 | 2 | 1 | 0 | 0 | 435 | 145 |
| `sites/oneandonlybenji` | 1 | 0 | 1 | 0 | 0 | 323 | 323 |
| `apps/front-end` | 8 | 4 | 4 | 0 | 2 | 179 | 22 |
| `design_system/assets` | 1 | 0 | 1 | 0 | 1 | 47 | 47 |
| `.agents` | 2 | 0 | 2 | 1 | 1 | 33 | 16 |
| `sites/yourhvacinfo` | 2 | 0 | 2 | 0 | 0 | 14 | 7 |
| **TOTAL** | **8,625** | **5,552** | **3,073** | **850** | **131** | **1,526,437** | **177** |

## Observations

- **`app-shell-app` dominates.** 610k lines = ~40% of all TS in the repo, ~4.5× the next module, with the most tests (271). It is the center of gravity for the monorepo.
- **`customer-success-app` is wide but shallow.** 1,870 files at ~58 lines each, overwhelmingly `.tsx` (1,647) — a large surface of small leaf components. The standalone marketing sites (`wa-aas` 60, `leadcarvan` 42) share this shape.
- **Densest logic** lives in `project-management-app` (338 lines/file) and `app-shell-app` (319) — substantive modules, not component leaves.
- **Test gaps.** `game-app`, `front-end`, and **every `sites/*`** carry zero test files. Strongest test presence (by file count): `app-shell-app` (271), `project-management-app` (112), `creative-app` (104), `crm-app` (88), `chat-app` (85).
- **Thin service layer in TS.** Backend services hold little TypeScript (`services/App-Shell` 29, `services/chat` 6) — most backend runtime lives outside the TS layers.

## Branch caveat

This snapshot was taken on `cleanup/app-shell-structure`, which has staged/unstaged **deletions of 2,120 tracked `.ts`/`.tsx` files** that no longer exist on disk. Largest reductions vs. the tracked index:

- `apps/customer-success-app`: −1,290 (3,160 → 1,870)
- `apps/creative-app`: −505 (1,022 → 517)
- `apps/game-app`: −317 (332 → 15)
- `services/finance`: −7, `services/project-management`: −1

The table above reflects the **working tree** (post-deletion). Re-run after the branch merges for a committed baseline.

## Reproduce

```bash
# file set (tracked, on disk)
git ls-files '*.ts' '*.tsx' | while IFS= read -r f; do [ -f "$f" ] && echo "$f"; done > files.txt
# per-file line counts (bind-mount I/O is slow; chunk + parallelize)
xargs -a files.txt -d '\n' wc -l | grep -v ' total$' > lines.txt
# aggregate to module: first two path components for apps/sites/libraries/services/design_system
```
