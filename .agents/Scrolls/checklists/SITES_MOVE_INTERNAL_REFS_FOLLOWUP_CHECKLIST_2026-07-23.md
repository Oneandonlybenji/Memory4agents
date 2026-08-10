---
status: active
source-report: .agents/reports/platform-and-devops/sites-move-internal-refs-followup.md
source-basename: sites-move-internal-refs-followup.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/SITES_MOVE_INTERNAL_REFS_FOLLOWUP_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SITES_MOVE_INTERNAL_REFS_FOLLOWUP — execution checklist

Source report: `sites-move-internal-refs-followup.md` (`.agents/reports/platform-and-devops/sites-move-internal-refs-followup.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** /sites move — internal relative-reference fixup (2026-06-18) — sections: Symlinks (definitely dangling — recreate with ln -s); Config relative paths escaping >=3 levels (verify each target: repo-root vs apps/customer-success-app local); Resolution rule (mixed — do NOT blanket -2); Required sequence; Closeout update (2026-06-18); Edge recovery update (2026-06-18).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/sites-move-internal-refs-followup.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Symlinks (definitely dangling — recreate with ln -s)

- [ ] Assess & close: sites/wa-aas/libraries -> ../../../../libraries (was repo-root; should be ../../libraries , ../../services)
- [ ] Assess & close: sites/wa-aas/services -> ../../../../services (was repo-root; should be ../../libraries , ../../services)

### Phase 3 — Resolution rule (mixed — do NOT blanket -2)

- [ ] Assess & close: Move reduced depth by 2 (apps/customer-success-app/Active/wa-aas -> sites/wa-aas).
- [ ] Assess & close: apps/customer-success-app/libraries is itself a symlink -> ../../libraries (repo-root). So OLD 4-level `../../../../libraries` from wa-aas/src/app hopped through that symlink to repo-root/libraries; NEW 4-level from sites/wa-aas/src/app reaches repo-root/libraries directly -> STILL CORRECT, leave alone.
- [ ] Assess & close: Targets that resolved to repo-root directly (design_system 6-level, tsconfig `extends` 5-level, astro 5-level, scripts/ in package.json, services in next.config) need 2 FEWER `../`.
- [ ] Assess & close: The 2 wa-aas/ symlinks need `../../libraries` and `../../services`.
- [ ] Assess & close: SAFE METHOD: for each ref, resolve target against the OLD dir to an absolute repo path (following symlinks), then re-relativize from the NEW dir. Verify by building wa-aas + running `bun run check-types` after `wsl --shutdown`.

### Phase 4 — Required sequence

- [ ] Assess & close: From Windows: `wsl --shutdown`; reopen terminal (flushes stale 9p cache so sites/ is readable).
- [ ] Assess & close: Confirm `git status` shows clean R (renames), NOT D (deletes). Do NOT `git add -A` before this.
- [ ] Assess & close: Fix the symlinks + the broken config refs above.
- [ ] Assess & close: Bring serving up: `cd launch && docker compose -p wa-aas up -d app-shell yoursolarinfo oneandonlybenji bookwithbenji` (recreates with ../sites/ volume paths).
- [ ] Assess & close: Verify: `bun run check:repo-structure`, `bun run lint`, build wa-aas, visit the live site URLs.
- [ ] Assess & close: Regenerate gitignored apps/app-shell-app/model-inventory/out (filenames embed old customer-success-Active-* ids).
- [ ] Assess & close: leadcaravan-app-shell was already crash-looping pre-move (ENOENT apps/app-shell-app/src/app) — unrelated; bring back via its own (non-compose) run if wanted.

### Phase 5 — Closeout update (2026-06-18)

- [ ] Assess & close: Fixed `sites/wa-aas/libraries` -> `../../libraries` and `sites/wa-aas/services` -> `../../services`; both now resolve to repo-root `libraries/` and `services/`.
- [ ] Assess & close: Reduced stale `design_system` / root `tsconfig.frontend.base.json` ascents in `sites/wa-aas/src/app`, `sites/wa-aas/src`, `sites/wa-aas/templates/*`, and `sites/wa-aas/tsconfig.json`.
- [ ] Assess & close: Left `sites/leadcarvan/templates/*` `../../../../design_system` config refs unchanged after resolution check; from those directories they already point at repo-root `design_system/`.
- [ ] Assess & close: Updated moved-tree prose/metadata refs from `apps/customer-success/Active/{wa-aas,leadcarvan}` to `sites/{wa-aas,leadcarvan}`.
- [ ] Assess & close: Verification run: symlink `readlink -f` checks, stale-depth `rg` scan over `sites/wa-aas` / `sites/leadcarvan/templates`, and relative-target resolver over moved configs/styles. Remaining resolver misses were pre-existing `workspace-ui/dist` build-output refs or extensionless TS imports; they were not introduced by the move.
- [ ] Assess & close: Focused proof: `bun test sites/wa-aas/src/routes.test.ts sites/wa-aas/src/app/route-contract.test.ts` passed; `bun run --cwd sites/wa-aas/src/app check-types` passed; `bun run --cwd sites/wa-aas/src/app build` passed.
- [ ] Assess & close: Compose proof: started the requested site/app slice with `docker compose --env-file ../.env -p wa-aas up -d app-shell yoursolarinfo oneandonlybenji bookwithbenji leadcaravan-fallback`. The requested `leadcaravan` service name does not exist; the compose service is `leadcaravan-fallback`.
- [ ] Assess & close: URL proof: local origins returned 200 for app-shell `127.0.0.1:3000`, yoursolarinfo `127.0.0.1:3011`, oneandonlybenji `127.0.0.1:4173`, and bookwithbenji `127.0.0.1:4174`. Lead Caravan fallback returned 200 from inside the container but host-mapped `127.0.0.1:3012` reset the connection. Public probes returned 200 for `oneandonlybenji.com`, `bookwithbenji.com`, and `leadcaravan.com`; `wa-aas.com` and `yoursolarinfo.com` returned Cloudflare 530.

### Phase 6 — Edge recovery update (2026-06-18)

- [ ] Assess & close: Root cause of `wa-aas.com` and `yoursolarinfo.com` 530/1033: the primary `cloudflared` / `cloudflared-2` connectors for tunnel `008f829b-7d67-4192-a904-9bb30328bfb7` were not running. Only the legacy Lead Caravan tunnel connectors were healthy.
- [ ] Assess & close: Recovery: removed stale exited `wa-aas-cloudflared-1` / `wa-aas-cloudflared-2` containers and recreated them with `docker compose --env-file ../.env --profile shell --profile edge -p wa-aas up -d cloudflared cloudflared-2`.
- [ ] Assess & close: Durability: added `restart: unless-stopped` to the static nginx site services (`yoursolarinfo`, `oneandonlybenji`, `bookwithbenji`) and applied the policy to the running containers with `docker update --restart unless-stopped ...`.
- [ ] Assess & close: Connector proof: `cloudflared` and `cloudflared-2` are healthy with four ready connections each on `127.0.0.1:20000/ready` and `127.0.0.1:20001/ready`; the legacy Lead Caravan connectors are also healthy.
- [ ] Assess & close: Public proof: three repeated rounds returned 200 for `wa-aas.com`, `www.wa-aas.com`, `yoursolarinfo.com`, `www.yoursolarinfo.com`, `oneandonlybenji.com`, `www.oneandonlybenji.com`, `bookwithbenji.com`, `www.bookwithbenji.com`, and `leadcaravan.com`. `www.leadcaravan.com` intentionally 301s to `https://leadcaravan.com/`, and following the redirect returns 200.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/sites-move-internal-refs-followup.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
