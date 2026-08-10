---
status: active
source-report: .agents/reports/platform-and-devops/SERVER_END_TO_END_STRATEGY.md
source-basename: SERVER_END_TO_END_STRATEGY.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/SERVER_END_TO_END_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# SERVER_END_TO_END_STRATEGY — execution checklist

Source report: `SERVER_END_TO_END_STRATEGY.md` (`.agents/reports/platform-and-devops/SERVER_END_TO_END_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** `bun run server` — End-to-End Strategy & Checklist — sections: Root causes (3 groups); Strategy — 4 phases, fix order matters; Checklist; Definition of done.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/SERVER_END_TO_END_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] `bun run build > /tmp/server-baseline.log 2>&1; echo $?` — confirm current exit 1.
- [ ] Capture the failing-module table: `grep -oE "[a-z-]+:build: Module not found: Can't resolve '[^']+'" /tmp/server-baseline.log | sort | uniq -c` and save it as the "to-fix" list.
- [ ] Note baseline wall-time (currently ~6m23s) for later comparison.
- [ ] Find the orphan: `grep -rn "content/landers" package.json apps/app-shell-next/package.json bun.lock* launch/` — determine whether `apps/app-shell-next/content/landers` is a real workspace or a stale glob entry.
- [ ] Resolve it: either restore the missing `landers` package (with its own `package.json`) **or** remove the workspace glob/entry that points at it.
- [ ] `bun install` — resync the lockfile. Confirm the warning is gone: `bunx turbo run build --dry=json 2>&1 | grep -i "transitive closures"` returns nothing.
- [ ] Verify the graph resolves library filters again: `bunx turbo run build --filter=@wa-aas/ui --dry 2>&1 | grep -E "Tasks to Run|0 total"` — should now list the task, not `0 total`.
- [ ] **Re-run `bun run build`** and re-capture the failing-module list. Tick off any Group-B `@wa-aas/*-contracts` errors that disappeared.
- [ ] **chat-app** — add `rxjs`, `@tanstack/react-virtual` to `apps/chat-app/package.json` (verify they're actually used, not dead imports).
- [ ] **creative-app** — add `chroma-js`, `next-themes`, `react-dnd-touch-backend`, `sonner`; fix the `'sonner@2.0.3'` version-pinned import → `'sonner'`.
- [ ] **crm-tool** — add `sonner`; decide on Solid: either add `solid-js` + `lucide-solid` and confirm the Next build tolerates `*.solid.tsx`, or exclude/relocate `apps/crm-tool/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`.
- [ ] **tech** — add `@remix-run/router`; fix the `'sonner@2.0.3'` import → `'sonner'` (+ add `sonner`).
- [ ] **legal-app** — add `sonner`; confirm `@wa-aas/legal-contracts` resolves post-Phase-1 (else build/link it).
- [ ] **customer-success** — confirm `@wa-aas/customer-success-contracts` resolves post-Phase-1.
- [ ] **product-app** — confirm `@wa-aas/{platform,product}-contracts` resolve post-Phase-1.
- [ ] Sweep for all remaining malformed specifiers and fix at source: `rg -n "from ['\"][^'\"]+@[0-9]" apps -g '*.{ts,tsx,js,jsx}'` (note: `apps/game/**` has many — confirm whether `game` is in the managed build scope before spending time on it).
- [ ] `bun install` after package.json edits; re-run `bun run build`.
- [ ] `bun run build` → **exit 0**, all 15 targets successful.
- [ ] `bun run start` → stack boots; spot-check a couple of app routes respond (e.g. front-end + app-shell).
- [ ] `bun run server` end-to-end one time clean.
- [ ] (Optional) widen verification: `bun run check:repo-structure`, `bun run lint` on changed packages.
- [ ] **Graph health** is already done in Phase 1 — biggest cache prerequisite. ✔
- [ ] **App cache writes** (report #1): change `getCacheModeLabel` so `apps/**` targets are `writable` (`local:rw`). _Already proven to work: `front-end` built writable went 2m27s (cold, 3 entries written) → 10s `>>> FULL TURBO` (warm)._ During rollout just do a byte-stability spot-check on a restored `.next` (Next `BUILD_ID`/timestamps).
- [ ] **Persistent local cache** (report #3): default `WA_AAS_TURBO_CACHE_DIR` to a persistent dir (repo `.turbo/cache` gitignored, or `~/.cache/wa-aas-turbo`) instead of `os.tmpdir()` in `turbo-runner.mjs`.
- [ ] **Keep `.next/cache`** (report #5): stop `rmSync('.next/cache')` in `run-next-subapp.mjs:clearBuildCache` (or persist it) so Next's incremental compile survives turbo misses.
- [ ] **Remote cache** (report #4): set `TURBO_TOKEN`/`TURBO_TEAM`/`TURBO_API` in CI + shared dev (Vercel or self-hosted). Code already supports it with trusted-write gating.
- [ ] **De-dup `turbo.json`** (report #6): collapse the ~30 near-identical per-app `#build` blocks to reduce cache-config drift risk.
- [ ] Final check: cold build, then warm build — confirm warm run shows `>>> FULL TURBO` for unchanged targets and a populated cache dir.

### Phase 3 — Definition of done

- [ ] Assess & close: `bun run server` builds all 15 targets to exit 0 and boots `start`.
- [ ] Assess & close: `bunx turbo run build --dry=json` emits **no** "transitive closures" warning; library filters resolve.
- [ ] Assess & close: A warm `bun run build` after no source change is mostly cache hits with a non-empty persistent cache dir.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/SERVER_END_TO_END_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
