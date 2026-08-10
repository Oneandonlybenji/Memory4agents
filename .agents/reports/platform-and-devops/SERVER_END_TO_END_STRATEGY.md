# `bun run server` — End-to-End Strategy & Checklist

_Companion to [CACHE_OPTIMIZATION_REPORT.md](../frontend-and-design/CACHE_OPTIMIZATION_REPORT.md). Generated 2026-06-08, branch `cleanup/app-shell-structure`._

**Goal:** `bun run server` (`build` → `start`) completes a full build (exit 0) and boots the stack, then make rebuilds fast via caching.

**Today it fails:** cold `bun run build` = exit 1 after 6m23s. `front-end` and `app-shell-next` build; 7 of the remaining apps fail with webpack `Module not found` errors. Nothing downstream of the app phase runs.

---

## Root causes (3 groups)

| # | Group | Symptom | Blocks E2E? |
|---|-------|---------|-------------|
| A | **Missing / malformed third-party deps** | `Can't resolve 'rxjs' \| 'sonner' \| 'chroma-js' \| '@tanstack/react-virtual' \| 'solid-js' \| '@remix-run/router'`, and literal version-pinned imports like `'sonner@2.0.3'`, `'@radix-ui/react-tooltip@1.1.8'` | ✅ yes |
| B | **Unresolved internal contracts** | `Can't resolve '@wa-aas/{customer-success,legal,product,platform}-contracts'` — workspace deps not built/linked before the app that imports them | ✅ yes |
| C | **Broken workspace graph** | `WARNING Unable to calculate transitive closures: Workspace 'apps/app-shell-next/content/landers' not found in lockfile`; `turbo --filter=@wa-aas/<lib>` → `0 total` | ✅ yes (causes B; degrades cache) |

Group C is the **upstream cause of B**: a workspace declared in `package.json` but absent from the lockfile breaks turbo's transitive-closure calculation, so turbo can't schedule the contracts' `^build` before the apps that depend on them. Fix C first — it may resolve B for free.

The cache findings (read-only apps, `/tmp` cache, no remote cache, `.next/cache` deletion) are **separate** and only matter once the build is green. Do them in Phase 4.

---

## Strategy — 4 phases, fix order matters

### Phase 0 — Reproduce & capture a baseline (10 min)
Re-run the cold build, save the log, and snapshot the per-app failure list so progress is measurable. Don't fix anything blind.

### Phase 1 — Repair the workspace graph (Group C)
Resync the lockfile and resolve the orphaned `landers` workspace so turbo's package graph is whole again. This is the keystone: it unblocks dependency scheduling (B) and restores caching health. After this, re-run and see how many failures remain — likely only Group A.

### Phase 2 — Fix dependencies (Groups A + residual B)
For each still-failing app: add genuinely-missing deps to that app's `package.json`, and fix the malformed version-pinned import specifiers in source (they can never resolve via webpack). Decide per-oddball whether `solid-js`/Solid components belong in a Next app at all (install the runtime, or exclude/move the `.solid.tsx` files).

### Phase 3 — Green end-to-end + boot
Drive `bun run build` to exit 0, then `bun run start` to confirm the stack boots and serves. At that point `bun run server` works end-to-end.

### Phase 4 — Make rebuilds fast (the cache report)
Now that builds are green and the graph is healthy, apply the cache optimizations: allow app targets to write cache, move the local cache off `/tmp`, stop deleting `.next/cache`, and (team/CI) wire a remote cache.

---

## Checklist

### Phase 0 — Baseline
- [ ] `bun run build > /tmp/server-baseline.log 2>&1; echo $?` — confirm current exit 1.
- [ ] Capture the failing-module table: `grep -oE "[a-z-]+:build: Module not found: Can't resolve '[^']+'" /tmp/server-baseline.log | sort | uniq -c` and save it as the "to-fix" list.
- [ ] Note baseline wall-time (currently ~6m23s) for later comparison.

### Phase 1 — Repair the workspace graph (Group C) — _do first_
- [ ] Find the orphan: `grep -rn "content/landers" package.json apps/app-shell-next/package.json bun.lock* launch/` — determine whether `apps/app-shell-next/content/landers` is a real workspace or a stale glob entry.
- [ ] Resolve it: either restore the missing `landers` package (with its own `package.json`) **or** remove the workspace glob/entry that points at it.
- [ ] `bun install` — resync the lockfile. Confirm the warning is gone: `bunx turbo run build --dry=json 2>&1 | grep -i "transitive closures"` returns nothing.
- [ ] Verify the graph resolves library filters again: `bunx turbo run build --filter=@wa-aas/ui --dry 2>&1 | grep -E "Tasks to Run|0 total"` — should now list the task, not `0 total`.
- [ ] **Re-run `bun run build`** and re-capture the failing-module list. Tick off any Group-B `@wa-aas/*-contracts` errors that disappeared.

### Phase 2 — Dependencies (Groups A + residual B)
For each app still failing after Phase 1:
- [ ] **chat-app** — add `rxjs`, `@tanstack/react-virtual` to `apps/chat-app/package.json` (verify they're actually used, not dead imports).
- [ ] **creative-app** — add `chroma-js`, `next-themes`, `react-dnd-touch-backend`, `sonner`; fix the `'sonner@2.0.3'` version-pinned import → `'sonner'`.
- [ ] **crm-tool** — add `sonner`; decide on Solid: either add `solid-js` + `lucide-solid` and confirm the Next build tolerates `*.solid.tsx`, or exclude/relocate `apps/crm-tool/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`.
- [ ] **tech** — add `@remix-run/router`; fix the `'sonner@2.0.3'` import → `'sonner'` (+ add `sonner`).
- [ ] **legal-app** — add `sonner`; confirm `@wa-aas/legal-contracts` resolves post-Phase-1 (else build/link it).
- [ ] **customer-success** — confirm `@wa-aas/customer-success-contracts` resolves post-Phase-1.
- [ ] **product-app** — confirm `@wa-aas/{platform,product}-contracts` resolve post-Phase-1.
- [ ] Sweep for all remaining malformed specifiers and fix at source: `rg -n "from ['\"][^'\"]+@[0-9]" apps -g '*.{ts,tsx,js,jsx}'` (note: `apps/game/**` has many — confirm whether `game` is in the managed build scope before spending time on it).
- [ ] `bun install` after package.json edits; re-run `bun run build`.

### Phase 3 — Green end-to-end + boot
- [ ] `bun run build` → **exit 0**, all 15 targets successful.
- [ ] `bun run start` → stack boots; spot-check a couple of app routes respond (e.g. front-end + app-shell).
- [ ] `bun run server` end-to-end one time clean.
- [ ] (Optional) widen verification: `bun run check:repo-structure`, `bun run lint` on changed packages.

### Phase 4 — Cache optimizations (from the report)
- [ ] **Graph health** is already done in Phase 1 — biggest cache prerequisite. ✔
- [ ] **App cache writes** (report #1): change `getCacheModeLabel` so `apps/**` targets are `writable` (`local:rw`). _Already proven to work: `front-end` built writable went 2m27s (cold, 3 entries written) → 10s `>>> FULL TURBO` (warm)._ During rollout just do a byte-stability spot-check on a restored `.next` (Next `BUILD_ID`/timestamps).
- [ ] **Persistent local cache** (report #3): default `WA_AAS_TURBO_CACHE_DIR` to a persistent dir (repo `.turbo/cache` gitignored, or `~/.cache/wa-aas-turbo`) instead of `os.tmpdir()` in `turbo-runner.mjs`.
- [ ] **Keep `.next/cache`** (report #5): stop `rmSync('.next/cache')` in `run-next-subapp.mjs:clearBuildCache` (or persist it) so Next's incremental compile survives turbo misses.
- [ ] **Remote cache** (report #4): set `TURBO_TOKEN`/`TURBO_TEAM`/`TURBO_API` in CI + shared dev (Vercel or self-hosted). Code already supports it with trusted-write gating.
- [ ] **De-dup `turbo.json`** (report #6): collapse the ~30 near-identical per-app `#build` blocks to reduce cache-config drift risk.
- [ ] Final check: cold build, then warm build — confirm warm run shows `>>> FULL TURBO` for unchanged targets and a populated cache dir.

---

## Definition of done
1. `bun run server` builds all 15 targets to exit 0 and boots `start`.
2. `bunx turbo run build --dry=json` emits **no** "transitive closures" warning; library filters resolve.
3. A warm `bun run build` after no source change is mostly cache hits with a non-empty persistent cache dir.
