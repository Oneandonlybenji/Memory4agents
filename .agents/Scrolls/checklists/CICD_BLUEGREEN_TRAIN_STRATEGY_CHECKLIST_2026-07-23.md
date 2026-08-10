---
status: active
source-report: .agents/reports/platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md
source-basename: CICD_BLUEGREEN_TRAIN_STRATEGY.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13
queued-from: .agents/Scrolls/checklists-queue/CICD_BLUEGREEN_TRAIN_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# CICD_BLUEGREEN_TRAIN_STRATEGY — execution checklist

Source report: `CICD_BLUEGREEN_TRAIN_STRATEGY.md` (`.agents/reports/platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS CI/CD Strategy — Blue/Green + Weekly Release Train — sections: 1. Why this exists; 2. Pre-existing pipeline (unchanged foundation); 3. Target topology — two-node blue/green; 4. The weekly release train (maps marketing releases); 5. HARD PRECONDITIONS (read before enabling); 6. Operator runbook; 7. Files in this change; 8. Follow-up / tracking.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Provision the second app node (green) — a full copy of the blue stack.
- [ ] Create the new GitHub secrets the train needs: `NODE_BLUE_HOST`, `NODE_GREEN_HOST`,
- [ ] **Resolve secret scoping (§5.4):** ensure `stage-candidate`'s deploy secrets are
- [ ] Decide bleed-off / reap policy for the warm old color (default: reap on next train).
- [ ] Optional: promote `cloudflare-lb` to the default flip strategy for automatic
- [ ] Update GitHub branch protection / rulesets if `deployPromotionChecks` job names

### Phase 3 — 1. Why this exists

- [ ] Assess & close: **No zero-downtime path.** Production deploys ran `systemctl restart wa-aas-backend`
- [ ] Assess & close: **No release cadence control.** Pushing to `main` auto-deployed to production on

### Phase 4 — 2. Pre-existing pipeline (unchanged foundation)

- [ ] Assess & close: Build artifact: `wa-aas-release-bundle.tar.gz` (+ provenance JSON + SPDX SBOM),
- [ ] Assess & close: Deploy mechanism: SSH + `rsync` of the bundle to a Linode node, optional remote
- [ ] Assess & close: Required pre-merge checks live in `.github/required-checks.json`.

### Phase 5 — 4. The weekly release train (maps marketing releases)

- [ ] Assess & close: **Standby is always fresh.** Because every green `main` build lands on the standby
- [ ] Assess & close: **The gate is the marketing map.** Promotion runs under GitHub's
- [ ] Assess & close: **Cadence knob.** The weekly `schedule:` cron in `release-train.yml`

### Phase 6 — 5. HARD PRECONDITIONS (read before enabling)

- [ ] Assess & close: **Expand** (new release): add columns/tables/indexes as nullable/defaulted; never
- [ ] Assess & close: **Contract** (a *later* release, after the old color is reaped): drop the now-unused
- [ ] Assess & close: A release that does a destructive migration (rename/drop/NOT NULL on a populated
- [ ] Assess & close: Keep the old color **warm** (do not reap on flip) for a defined bleed-off window
- [ ] Assess & close: The chat client must already handle reconnect (verify before relying on long-lived
- [ ] Assess & close: **Duplicate** the required secrets to repo level (keep the `production`-scoped copies
- [ ] Assess & close: **Gate the stage job too** by adding `environment: production` to `stage-candidate` —

### Phase 7 — 6. Operator runbook

- [ ] Assess & close: By train day the standby already holds the latest green `main` build (continuous
- [ ] Assess & close: Trigger `release-train.yml` (or wait for the scheduled run). The `promote` job
- [ ] Assess & close: Confirm migrations on this train are expand-only (§5.1) and the marketing release is
- [ ] Assess & close: Approve the `production` environment → the edge flips → edge smoke runs.
- [ ] Assess & close: Watch the post-flip smoke + app for ~the bleed-off window. If bad: run

### Phase 8 — 10. Phase 2 — progressive delivery, containers, IaC, externalized secrets

- [ ] Assess & close: Frontend: unauthenticated `/healthz` Next route (`apps/app-shell-app/src/app/healthz/route.ts`) —
- [ ] Assess & close: Backend: Micronaut already auto-exposes `/health`, `/health/liveness`, `/health/readiness`.
- [ ] Assess & close: The blue/green gate, edge smoke, and LB monitor now probe `/healthz` (frontend) and
- [ ] Assess & close: `BLUEGREEN_FLIP_STRATEGY=cloudflare-lb` shifts traffic by **Cloudflare LB pool weights**
- [ ] Assess & close: `slo-check.sh` evaluates error rate + p95 (synthetic probes by default; Prometheus optional)
- [ ] Assess & close: `canary-rollout.sh` ramps `10 → 50 → 100` (configurable), baking + running `slo-check`
- [ ] Assess & close: `blue-green-deploy.sh --slo-gate` gives the DNS strategy the same safety (post-flip bake +
- [ ] Assess & close: `migration-doctor.mjs --compat` flags `DROP`/`RENAME`/`SET NOT NULL`/`ALTER TYPE`/`DROP DEFAULT`

### Phase 9 — 11. GitOps Phase 0 + 1 — git as the source of truth

- [ ] Assess & close: `env/releases/<env>.json` (real path `launch/env/releases/`) holds desired state:
- [ ] Assess & close: `release-manifest.sh` (`show`/`get`/`env`/`image-refs`/`validate`/`set-active`/
- [ ] Assess & close: `reconcile.sh --env <e> --check|--apply` diffs the manifest (desired) against the live
- [ ] Assess & close: `reconcile.yml`: **scheduled `--check` every 30 min** (catches manual changes / a
- [ ] Assess & close: **Rollback is now `git revert`** of the manifest commit → reconcile `--apply` converges.
- [ ] Assess & close: The gated `release-train` `promote` still runs the SLO-gated canary/flip (the safe
- [ ] Assess & close: `build-images.yml` records the pushed `sha256:` digests into the manifest
- [ ] Assess & close: `compose.prod.yaml` consumes `${BACKEND_IMAGE}`/`${FRONTEND_IMAGE}` produced by

### Phase 10 — 12. GitOps Phase 2 — git as the driver, env ladder, verification, real SLOs

- [ ] Assess & close: `reconcile.sh --apply` now converges with the **SLO-gated mechanism**: a full color
- [ ] Assess & close: `promote.sh` is the promotion primitive: it edits **desired state** in
- [ ] Assess & close: The release train's `promote` job is replaced by **`promote-pr`**: it cuts a PR
- [ ] Assess & close: The manifest `rollout` flag + `reconcile.sh`'s stale-aware suppression are **retained
- [ ] Assess & close: `staging.json` joins `production.json`/`development.json`; `reconcile.yml` gains a
- [ ] Assess & close: `verify-image.sh` runs `gh attestation verify` on the manifest's pinned digests
- [ ] Assess & close: `release-policy.sh` enforces promotion policy (gated envs pin **sha256** digests — no
- [ ] Assess & close: `release-policy.yml` runs both on every `env/releases/**` PR — the supply-chain +

### Phase 11 — 13. Phase 3b — Cloudflare-native edge control plane

- [ ] Assess & close: `launch/cloudflare/workers/edge-router` gains pure, unit-tested helpers
- [ ] Assess & close: On each request to a managed app hostname, the Worker weight-picks blue/green and
- [ ] Assess & close: `bluegreen-common.sh` adds KV helpers (`bg_kv_get_routing`/`bg_kv_put_routing`/
- [ ] Assess & close: `flip-active-color.sh` writes the full routing config to KV on `--to` (100/0) and
- [ ] Assess & close: `canary-rollout.sh` and `reconcile.sh` accept the strategy: **the reconciler converges
- [ ] Assess & close: New deploy config: `BLUEGREEN_FLIP_STRATEGY=cloudflare-worker-kv`, `CLOUDFLARE_ACCOUNT_ID`,
- [ ] Assess & close: KV namespace + R2 + the Worker are provisioned by the existing Terraform / wrangler;
- [ ] Assess & close: **KV is eventually consistent — "instant" flip/rollback does NOT hold here.** Unlike the

### Phase 12 — 14. Phase 4 — platform-as-a-product (self-service + autonomous delivery)

- [ ] Assess & close: SLO `objective` + `windowDays` are now part of `.slo` per environment.
- [ ] Assess & close: `error-budget.sh` measures observed error rate over the window (cloudflare-analytics,
- [ ] Assess & close: Wired as a gate: the promotion PR check (`release-policy.yml`) and the release train's
- [ ] Assess & close: `preview-env.sh` registers `pr-<n>.<PREVIEW_DOMAIN>` → preview origin in the edge-router
- [ ] Assess & close: `preview-env.yml` builds the PR, resolves a preview origin, registers it, comments the
- [ ] Assess & close: `auto-promote.yml` promotes **staging** automatically on a schedule when its error
- [ ] Assess & close: **Progressive only on weighted strategies.** The error budget is a *trailing* signal
- [ ] Assess & close: `sbom-diff.sh` diffs base vs head SPDX SBOMs; `sbom-diff.yml` surfaces added/removed

### Phase 13 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
