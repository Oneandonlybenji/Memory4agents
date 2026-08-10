
# `bun run server` — Fix Checklist (E2E + Cache + Stack Verification)

_Actionable companion to [SERVER_END_TO_END_STRATEGY.md](../platform-and-devops/SERVER_END_TO_END_STRATEGY.md) and [CACHE_OPTIMIZATION_REPORT.md](../frontend-and-design/CACHE_OPTIMIZATION_REPORT.md). Generated 2026-06-08, branch `cleanup/app-shell-structure`._

**Outcome:** `bun run server` (`build` → `start`) builds all 15 targets to exit 0 and boots the stack, builds are cache-fast on rerun, and the stack is confirmed to run on **Micronaut** (backend) + **Turborepo** (orchestration).

---

## Lane 0 — Stack verification: Micronaut + Turborepo ✅ (confirmed; items keep it true)

**Already verified in this repo:**
- **Turborepo** v2.9.9 drives all builds via `launch/turbo.json` (tasks incl. `chat-gateway#build`, `model-management#build`, `@wa-aas/app-shell#build`). `bun run build`/`server` route through it (`scripts/dev/*.mjs`).
- **Micronaut** 4.6.2 is the runtime backend: `services/chat/chat-gateway` (`io.micronaut.application` + `io.micronaut.aot` + native-image) and `services/App-Shell/app-shell` (`io.micronaut.library`).
- `services/App-Shell/model-management` is a **build-time generator**, not a server (no `embeddedServer`/`io.ktor.server` in source; uses `micronaut-serde-api` for codegen).

**Checklist:**
- [ ] Confirm Turborepo still owns the build path (no service bypasses it): `rg -n "gradlew|java -jar" scripts/dev/*.mjs` should be wrapped by turbo tasks, not invoked ad-hoc outside the graph.
- [ ] Confirm the Micronaut services build via turbo to completion (they never ran in the failed cold build — apps fail first). After Lane 1–2 are green: `bunx turbo run build --filter=chat-gateway --filter=model-management` → exit 0, produces `chat-gateway-0.1-runner.jar`.
- [ ] Confirm `start` boots the Micronaut runner: `bun run start:backend` and check `services/chat/chat-gateway/build/libs/chat-gateway-0.1-runner.jar` launches and serves health.
- [ ] **Cleanup (optional, recommended):** remove the dormant, unapplied `alias(libs.plugins.ktor) apply false` in `services/App-Shell/model-management/build.gradle.kts:6` — it implies a Ktor runtime that doesn't exist and muddies "all-Micronaut" intent. Verify nothing applies it: `rg -n "plugins.ktor|io.ktor" services/App-Shell/model-management`.
- [ ] (If "all backend = Micronaut" is a hard requirement) decide on model-management: it's codegen, so Micronaut isn't needed at runtime — document it as a generator, don't force a framework on it.

---

## Lane 1 — Repair the workspace graph (do FIRST; unblocks the rest)

- [ ] Find the orphan: `rg -n "content/landers" package.json apps/app-shell-next/package.json launch/ bun.lock*` — is `apps/app-shell-next/content/landers` a real package or a stale workspace glob?
- [ ] Resolve it: restore the missing `landers` `package.json` **or** remove the glob/entry pointing at it.
- [ ] `bun install` — resync the lockfile.
- [ ] Verify warning is gone: `bunx turbo run build --dry=json 2>&1 | grep -i "transitive closures"` → no output.
- [ ] Verify library filters resolve again: `bunx turbo run build --filter=@wa-aas/ui --dry 2>&1 | grep -E "Tasks to Run|0 total"` → lists the task (not `0 total`).
- [ ] Re-run `bun run build`; tick off any `@wa-aas/*-contracts` failures that vanished (Lane 2 items b).

## Lane 2 — Fix app build failures (per-app)

**(a) Missing third-party deps** — add to each app's `package.json`, then `bun install`:
- [ ] `chat-app`: `rxjs`, `@tanstack/react-virtual`
- [ ] `creative-app`: `chroma-js`, `next-themes`, `react-dnd-touch-backend`, `sonner`
- [ ] `crm-tool`: `sonner`; decide on Solid (`solid-js`/`lucide-solid`) — install + confirm Next tolerates `*.solid.tsx`, or relocate `apps/crm-tool/.../SolidWorkflowBuilder.solid.tsx`
- [ ] `tech`: `@remix-run/router`, `sonner`
- [ ] `legal-app`: `sonner`

**(b) Malformed version-pinned imports** — fix at source (webpack can't resolve `'pkg@x.y.z'`):
- [ ] Sweep: `rg -n "from ['\"][^'\"]+@[0-9]" apps -g '*.{ts,tsx,js,jsx}'` and strip the `@version` suffix (e.g. `'sonner@2.0.3'` → `'sonner'`). Known hits in `creative-app`, `tech`, `apps/game/**`.
- [ ] Confirm whether `apps/game/**` is in the managed build scope before fixing its many hits (`bun --no-install scripts/dev/run-root-build.mjs --dry-run` lists targets).

**(c) Internal contracts** — should clear after Lane 1; if not, build them:
- [ ] `customer-success` → `@wa-aas/customer-success-contracts`
- [ ] `legal-app` → `@wa-aas/legal-contracts`
- [ ] `product-app` → `@wa-aas/{platform,product}-contracts`
- [ ] If still missing: `bunx turbo run build --filter=@wa-aas/<name>` and confirm `dist/**` emitted + workspace-linked.

## Lane 3 — Green end-to-end + boot
- [ ] `bun run build` → **exit 0**, all 15 targets successful (front-end, app-shell-next, chat-app, crm-tool, project-management, customer-success, finance-app, creative-app, product-app, legal-app, tech, sandbox, **chat-gateway**, **model-management**, webApp).
- [ ] `bun run start` → stack boots; Micronaut `chat-gateway` serves; spot-check front-end + app-shell routes.
- [ ] One clean `bun run server` end-to-end.

## Lane 4 — Cache optimizations (after build is green)
- [ ] **App cache writes** (report #1, _proven 2m27s→10s_): in `scripts/dev/build-workspace.mjs` `getCacheModeLabel`, make `apps/**` targets `writable` (`local:rw`). Spot-check `.next` byte-stability on a restore.
- [ ] **Persistent local cache** (report #3): default `WA_AAS_TURBO_CACHE_DIR` to a persistent path (repo `.turbo/cache` gitignored, or `~/.cache/wa-aas-turbo`) instead of `os.tmpdir()` in `scripts/dev/turbo-runner.mjs`.
- [ ] **Keep `.next/cache`** (report #5): stop `rmSync('.next/cache')` in `run-next-subapp.mjs:clearBuildCache` (or persist it).
- [ ] **Remote cache** (report #4): set `TURBO_TOKEN`/`TURBO_TEAM`/`TURBO_API` in CI + shared dev (code already supports it, with trusted-write gating for `main`/release).
- [ ] **De-dup `turbo.json`** (report #6): collapse the ~30 near-identical per-app `#build` blocks.

---

## Definition of done
1. `bun run server` builds all 15 targets (exit 0) and boots `start`, including the Micronaut `chat-gateway`.
2. `bunx turbo run build --dry=json` emits **no** "transitive closures" warning; library filters resolve.
3. Warm `bun run build` (no source change) is mostly `>>> FULL TURBO` hits with a non-empty persistent cache dir.
4. Backend confirmed on Micronaut + builds confirmed orchestrated by Turborepo; dormant Ktor alias removed (optional).
