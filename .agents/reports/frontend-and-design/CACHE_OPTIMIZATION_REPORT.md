# `bun run server` — Build Cache Optimization Report

_Generated 2026-06-08 on branch `cleanup/app-shell-structure`. `bun run server` = `bun run build && bun run start`._

## What I ran

- `bun run build` end-to-end, cold cache (`/usr/bin/time -v`). **Result: FAILED, exit 1, 6m23s.**
- `turbo run build --dry=json` — full task graph (87 build tasks, 15 app/service targets).
- Inspected `scripts/dev/run-root-build.mjs`, `build-workspace.mjs`, `turbo-runner.mjs`, `run-next-subapp.mjs`, `launch/turbo.json`.
- Isolated double-build experiments in a throwaway cache dir to test warm-cache behavior.

> Note: `start` is `persistent` (it boots servers and never exits), so "end to end" means driving `build` to completion + booting `start`. Caching only applies to the `build` half — that's where this report focuses.

## Headline findings (evidence-backed)

### 1. 🔴 The 14 Next.js apps never write the build cache (`apps/**` forced read-only)
**This is the single biggest cache loss.** `build-workspace.mjs:399-420` (`getCacheModeLabel` / `partitionTargetsByCacheMode`) forces every target under `apps/` to `cacheMode: "read-only"` → turbo runs them with `--cache=local:r`. They can read cache but **never write it**.

**Proof:** after the 6m23s build — in which `front-end` (2m6s) and `app-shell-next` (1m46s) compiled *successfully* — the local turbo cache was **completely empty (0 entries)**:
```
Local cache: /tmp/wa-aas-turbo/030b4058661a/cache  →  du -sh = 0,  ls | wc -l = 0
```
So a second build re-pays the **full** app compile cost from cold. The apps are ~80% of build wall-time and get **zero** rebuild benefit.

**This is feasible to fix:** I verified each app emits to its **own** isolated output dir (`apps/product-app/.next`, `apps/chat-app/.next`, …). They do **not** share one `.next`. The `app-shell-next/.turbo/next-locks/*.lock` files are a *concurrency mutex* (prevent two Next builds running at once), **not** shared output — so making app outputs cacheable does not risk cross-app corruption.

**Proven, not theoretical.** I built `front-end` (a real app target) twice with cache forced writable (`--cache=local:rw`, isolated cache dir):
```
Run 1 (cold):  cache miss, executing   → 2m27s,  3 cache entries written
Run 2 (warm):  cache hit, replaying    → 10.4s,  >>> FULL TURBO
```
An app target absolutely writes and re-hits the cache when allowed to. The read-only policy is the *only* thing preventing it. (The broken package graph in #2 affected `@wa-aas/*` library filters but **not** `front-end`, which resolves fine.)

**Recommendation:** allow app targets to write cache (`local:rw`) — flip `apps/**` from `read-only` to `writable` in `getCacheModeLabel`. **Measured win: an unchanged app rebuild goes 2m27s → 10s.** Across all 14 apps that's the bulk of the ~6-min build collapsing to seconds on rebuild. One caveat to confirm during rollout: Next `BUILD_ID`/timestamps can vary, so do a quick byte-stability check on a restore before relying on it in CI artifacts. Keep the front-end → app-shell → remaining phasing (that's the concurrency guard, unrelated to cache mode).

### 2. 🔴 `bun run server` currently fails — two distinct causes
The cold build died in the remaining-apps phase (7 apps failed with webpack `Module not found`). Two separate problems:

**(a) A broken workspace graph** — degrades caching repo-wide:
```
WARNING Unable to calculate transitive closures: Workspace 'apps/app-shell-next/content/landers' not found in lockfile.
```
A workspace declared but missing from the lockfile breaks turbo's package graph: every `turbo run build --filter=@wa-aas/<lib>` I tried (`ui`, `realtime`, `mock-data`, `permissions`) resolved to **0 tasks**, and the apps couldn't resolve their `@wa-aas/*-contracts` deps. Unreliable transitive-dependency hashing → false cache misses.

**(b) Missing / malformed third-party deps** — straightforward source/manifest bugs, *not* a lockfile sync issue: `Can't resolve 'rxjs' | 'sonner' | 'chroma-js' | '@tanstack/react-virtual' | 'solid-js' | '@remix-run/router'`, plus literal version-pinned imports like `'sonner@2.0.3'` that webpack can never resolve.

**Recommendation:** fix (a) first — resolve/remove the orphan `content/landers` workspace and `bun install` to repair the graph; this likely clears the `@wa-aas/*-contracts` failures for free. Then fix (b) by adding the genuinely-missing deps to each app's `package.json` and correcting the version-pinned import specifiers at source. Full step-by-step in the companion [SERVER_END_TO_END_STRATEGY.md](../platform-and-devops/SERVER_END_TO_END_STRATEGY.md). Fix this group first — the other cache wins are masked until the graph is healthy.

### 3. 🟠 Local cache lives in `/tmp` (volatile)
`turbo-runner.mjs:66-67` defaults the cache to `os.tmpdir()/wa-aas-turbo/<key>/cache`. `/tmp` is cleared on reboot (and is tmpfs/RAM-backed on some hosts) → **the local cache is wiped on every restart**, so even the writable library packages go cold after a reboot.

**Recommendation:** default `WA_AAS_TURBO_CACHE_DIR` to a persistent path — repo-local `.turbo/cache` (gitignored), `node_modules/.cache/turbo`, or `~/.cache/wa-aas-turbo`. It's already env-overridable; this just changes the default. (Tradeoff: persistent dir needs occasional pruning.)

### 4. 🟠 No remote cache configured — biggest CI / team win
`resolveTurboCachePolicy` already supports `TURBO_TOKEN` / `TURBO_TEAM` / `TURBO_API` / `TURBO_REMOTE_ONLY`, with trusted-write gating for `main`/release refs (good design). But nothing is wired, so **every machine and every CI run is cold**.

**Recommendation:** stand up a remote cache (Vercel Remote Cache or self-hosted, e.g. `ducktors/turborepo-remote-cache`) and set the env keys in CI. With finding #1 fixed, this lets one machine's app build serve every other machine/PR. Infra-dependent, so it's a project decision, not a code change.

### 5. 🟡 Next.js incremental cache is deleted every build
`run-next-subapp.mjs:286-289` (`clearBuildCache`) does `rmSync('.next/cache')` on every `build`, and `turbo.json` excludes `!../../.next/cache/**` from outputs. So even on a turbo cache *miss*, Next can't reuse its own webpack/incremental cache — every app recompiles from scratch.

**Recommendation:** stop deleting `.next/cache` (or persist it across runs). This speeds the common "one app changed" rebuild even when turbo misses. Validate it doesn't reintroduce the stale-output bug that the rm was presumably added to fix.

### 6. 🟡 `turbo.json` has ~30 near-identical per-app `#build` blocks
Every app (`app-shell-next#build`, `chat-app#build`, …) repeats the same `env` / `passThroughEnv` / `inputs` and differs only in `outputs`. This is a correctness hazard: one app drifting (e.g. forgetting `!../../.next/cache/**`) silently corrupts that app's cache. Not a perf win, but a maintenance/cache-hygiene one.

**Recommendation:** collapse to the shared base `build` task + a small `outputs`-only override per app where it truly differs, or generate the blocks.

## Suggested order

1. **Fix the lockfile/`rxjs` drift** (#2) — unblocks the build and repairs turbo's graph.
2. **Make app targets writable** (#1) — the dominant rebuild win; validate Next determinism on one app first.
3. **Move the local cache off `/tmp`** (#3) — one-line default change, survives reboots.
4. **Persist `.next/cache`** (#5) — faster single-app rebuilds.
5. **Wire remote cache** (#4) — CI/team scale.
6. **De-duplicate `turbo.json`** (#6) — hygiene.

## Evidence appendix
- Cold build: `Elapsed (wall clock) 6:24.04`, `BUILD_EXIT=1`; phases front-end 2m6s / app-shell 1m46s / remaining-apps 2m28s (10 tasks, 0 cached, all failed).
- Cache after build: `/tmp/wa-aas-turbo/030b4058661a/cache` = 0 entries.
- Cache args observed (dry-run + live): `--cache=local:rw; app targets read-only`.
- `--filter=@wa-aas/{ui,realtime,mock-data,permissions} build` → `0 successful, 0 total` (broken graph).
