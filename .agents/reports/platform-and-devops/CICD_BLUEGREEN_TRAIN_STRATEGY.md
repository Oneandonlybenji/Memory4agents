# WA-AAS CI/CD Strategy — Blue/Green + Weekly Release Train

Status: design of record (implemented in this change). Owner: platform-ops / Benjamin.
Last updated: 2026-06-10.

This document is the source of truth for how WA-AAS ships to production. It records
the target topology, the weekly "release train" that maps marketing releases, the
hard preconditions (database migrations + capacity), and the operator runbook for
deploy, flip, and rollback.

---

## 1. Why this exists

The pre-existing pipeline was solid for build provenance but had two gaps for a
product that ships on a marketing cadence:

1. **No zero-downtime path.** Production deploys ran `systemctl restart wa-aas-backend`
   and `wa-aas-frontend` **in place** on a single Linode node (see
   `services/App-Shell/platform-ops/scripts/deploy/deploy-all.sh`). Every prod deploy was a
   brief outage, and rollback meant *rebuilding and redeploying* the previous bundle.
2. **No release cadence control.** Pushing to `main` auto-deployed to production on
   every commit (`deploy-production.yml` fired on `workflow_run` of CI). There was no
   weekly gate that a human (or marketing) could align a launch to.

The strategy below keeps everything good about the existing pipeline — attested
release bundles, environment gates, host-key pinning, post-deploy smoke — and adds
**two-node blue/green** plus a **gated weekly release train**.

---

## 2. Pre-existing pipeline (unchanged foundation)

```
PR ─▶ CI (ci.yml: lint, typecheck, env/contract/design gates, release build)
        │
        ├─ push:main / push:development ─▶ CI builds + attests `wa-aas-release-bundle.tar.gz`
        │                                   (provenance + SBOM + build-provenance attestation)
        │
        └─ release bundle is the ONLY deploy input (gh attestation verify on the way out)
```

- Build artifact: `wa-aas-release-bundle.tar.gz` (+ provenance JSON + SPDX SBOM),
  retained 7 days, attested with `actions/attest-build-provenance`.
- Deploy mechanism: SSH + `rsync` of the bundle to a Linode node, optional remote
  `bun install`/build, then a systemd restart. Fronted by **Caddy** (`:443` →
  frontend `127.0.0.1:3000`, backend `127.0.0.1:8080`) behind **Cloudflare for SaaS**.
- Required pre-merge checks live in `.github/required-checks.json`.

None of that changes. Blue/green and the train sit *downstream* of the attested bundle.

---

## 3. Target topology — two-node blue/green

The chosen model (see decision log §9) runs **two full-stack app nodes**, "blue" and
"green". Each node is a complete copy of today's single node: Caddy + frontend
(`:3000`) + chat-gateway (`:8080`). Exactly one color is **active** (serving customer
traffic) at any time; the other is the **standby**.

```
                         ┌──────────────────────────────────────────┐
  customer hostname ─▶   │ Cloudflare for SaaS (custom hostnames)     │
                         │   CNAME ─▶ edge.wa-aas.com (proxied)       │
                         └───────────────────┬────────────────────────┘
                                             │  ← THE FLIP happens here
                          ┌──────────────────┴───────────────────┐
                          ▼                                       ▼
              ┌───────────────────────┐             ┌───────────────────────┐
              │  NODE BLUE (active)    │             │  NODE GREEN (standby)  │
              │  Caddy :443            │             │  Caddy :443            │
              │   ├ frontend :3000     │             │   ├ frontend :3000     │
              │   └ chat-gateway :8080 │             │   └ chat-gateway :8080 │
              └───────────┬────────────┘             └───────────┬───────────┘
                          └───────────────┬───────────────────────┘
                                          ▼
                          ┌───────────────────────────────┐
                          │  Shared managed Postgres        │  ← single DB for BOTH colors
                          │  (DB_HOST)                      │
                          └───────────────────────────────┘
```

**The flip is at the edge, not on the box.** Because green is a separate node, we do
not swap Caddy upstreams or juggle ports on one host. We re-point the edge (the
`edge.wa-aas.com` proxied record) from the active node's origin IP to the standby's.
This gives true zero-downtime cutover and instant rollback (flip back), with full
process/memory isolation between colors — and it sidesteps the 4 GB RAM ceiling of a
single `g6-standard-2` node trying to run two JVM backends at once.

### Flip mechanism (pluggable: `BLUEGREEN_FLIP_STRATEGY`)

| Strategy | How the flip works | Cost / notes | Status |
| --- | --- | --- | --- |
| `cloudflare-dns` (default) | `PATCH` the proxied `edge.wa-aas.com` A record to the standby node's origin IP via the existing `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ZONE_ID`. Because the record is **proxied**, Cloudflare honors the origin change at the edge in seconds. | No new product; reuses creds already in the deploy config. | Implemented in `flip-active-color.sh`. |
| `cloudflare-lb` | Two origin pools (blue/green) on a Cloudflare Load Balancer with health monitors; flip = set the active pool. Adds automatic health-based failover. | Paid Cloudflare add-on. | Documented extension point; not wired. |
| `linode-nodebalancer` | The topology comment in `Caddyfile.cloudflare-saas` already anticipates a Linode NodeBalancer. Flip = swap the backend node in the NodeBalancer config. | Linode product; account-level config. | Documented extension point; not wired. |

The orchestrator treats the edge as the **source of truth** for "which color is
active": it reads the current `edge.wa-aas.com` origin and maps it to blue/green by
comparing against `NODE_BLUE_HOST`/`NODE_GREEN_HOST`. No local state file to drift.

---

## 4. The weekly release train (maps marketing releases)

Decision (see §9): **continuous delivery to standby + a gated weekly promotion.**

```
 every push to main ──CI green──▶  [auto] stage candidate to the STANDBY node
                                    (rsync + build + restart standby, health-check it directly)
                                    NO edge flip — customers still on the active color

 weekly (Tue 16:00 UTC) + on demand ─▶ [gated] PROMOTE
                                    environment: production approval  ← marketing / owner sign-off
                                    flip edge: standby ──▶ active
                                    edge smoke through the public hostnames
                                    old color stays WARM (instant rollback window)
```

- **Standby is always fresh.** Because every green `main` build lands on the standby
  node, the thing we promote on train day has already been built, deployed, and
  health-checked off to the side. The train itself does almost no work — it just
  flips — which is exactly what makes it fast and safe.
- **The gate is the marketing map.** Promotion runs under GitHub's
  `environment: production`, so the weekly train **stages automatically but waits for a
  human approval to ship**. That approval is where a release is aligned to the
  marketing calendar / launch sign-off. A hard clock cron is intentionally *not* the
  ship trigger (it is only the staging refresh + reminder cadence).
- **Cadence knob.** The weekly `schedule:` cron in `release-train.yml`
  (`0 16 * * 2` = Tuesdays 16:00 UTC) sets the rhythm. Change the cron to move the
  train day; change nothing else.

### Workflow map

| Workflow | Trigger | What it does | Gate |
| --- | --- | --- | --- |
| `ci.yml` | PR / push | Build + attest the release bundle. | required-checks |
| `release-train.yml` — `stage-candidate` job | `workflow_run` (CI on `main`) + schedule + dispatch | Deploy the attested bundle to the **standby** node, health-check it directly. **No flip.** | none (continuous) |
| `release-train.yml` — `promote` job | schedule + dispatch (skipped on `workflow_run`) | Flip the edge standby→active, edge smoke. | `environment: production` ✅ |
| `release-rollback.yml` | dispatch only | Flip the edge back to the other (previous) color. No rebuild. | `environment: production` ✅ |
| `deploy-production.yml` | dispatch only (**break-glass**) | Direct single-node rsync+restart of a chosen node. Auto per-push trigger **removed** — the train owns prod promotion now. | `environment: production` ✅ |
| `deploy-development.yml` | `workflow_run` (CI on `development`) + dispatch | Unchanged: deploy dev host. | `environment: development` |

---

## 5. HARD PRECONDITIONS (read before enabling)

These are not optional. The design is only safe if both hold.

### 5.1 Database migrations MUST be expand/contract (backward-compatible)

Blue and green **share one Postgres**. During staging, the standby color runs the new
schema's code against the same database the active (old) color is still serving from.
After a flip, an instant rollback puts the **old** code back in front of the **new**
schema. Both directions only work if every migration is **backward- and
forward-compatible** for the duration of the flip window:

- **Expand** (new release): add columns/tables/indexes as nullable/defaulted; never
  rename or drop in the same release; dual-write if a column is moving.
- **Contract** (a *later* release, after the old color is reaped): drop the now-unused
  columns/tables.
- A release that does a destructive migration (rename/drop/NOT NULL on a populated
  column) **breaks instant rollback** and must not ride a normal train. Split it into
  expand → (train) → contract → (train).

⚠️ **Current gap:** `bun run db:migrations:source-check` runs `migration-doctor.mjs
--source-only`. It validates *where* migrations live, **not** that they are
backward-compatible. Until a backward-compat linter exists, expand/contract is a
**human review gate** on every train. Tracking item: add a `--compat` mode to
`migration-doctor.mjs` that flags `DROP`/`RENAME`/`ALTER ... NOT NULL` against existing
objects. See §8.

### 5.2 Capacity

Two-node model removes the "two JVM backends on 4 GB" problem (each color is its own
node). Each node should remain sized as today (`g6-standard-2` is the documented
default; size to the JVM's real heap + Next.js footprint). The flip window briefly has
**both** nodes fully running — that is expected and is the point. No single node ever
runs two colors.

### 5.3 WebSocket draining

`ws.wa-aas.com` → chat-gateway. A flip moves new connections to the new color but
**existing WS connections on the old color are dropped** when the old node is
eventually reaped. Mitigations:

- Keep the old color **warm** (do not reap on flip) for a defined bleed-off window
  (default: until the next train, or a manual reap). Clients reconnect to the new color
  on their own retry.
- The chat client must already handle reconnect (verify before relying on long-lived
  sessions surviving a train). Note for the chat-gateway owner.

### 5.4 Secret scoping — go/no-go for the train

The `stage-candidate` job is intentionally **ungated** (no `environment:`) so every green
`main` build flows to the standby continuously. A GitHub job without an `environment:`
can only read **repo-level** (and org-level) secrets — it cannot read secrets scoped to
the `production` *environment*. So the deploy secrets `stage-candidate` needs
(`REMOTE_USER`, `REMOTE_ROOT`, `REMOTE_BUN_BIN`, `DB_*`, `CLOUDFLARE_*`, `EDGE_HOST`,
`AUTH_*`, `CHAT_*`, and the new `NODE_*`) **must exist at repo level**. If today's
secrets are scoped only to the `production` environment (likely, since
`deploy-production.yml` uses `environment: production`), `stage-candidate` will receive
empty values and fail. Resolve one of two ways before enabling the train:

1. **Duplicate** the required secrets to repo level (keep the `production`-scoped copies
   for `promote`/break-glass), or
2. **Gate the stage job too** by adding `environment: production` to `stage-candidate` —
   at the cost of an approval on every staging run (continuous staging becomes
   approval-gated staging).

The flip itself (`promote`, `release-rollback.yml`) stays under `environment: production`
regardless — that gate is the marketing sign-off.

---

## 6. Operator runbook

All commands read the private `deploy.local.sh` (see `deploy.local.example.sh` for the
new two-node block). `--dry-run` prints the plan and touches nothing. `scripts/deploy`
is a repo-root symlink to `services/App-Shell/platform-ops/scripts/deploy`, so the short
paths below work from the repo root. (Operators who prefer a `bun run` alias can add
`deploy:bluegreen`/`deploy:flip` to `package.json` — left out here to avoid coupling
this change to the script-inventory regeneration gate.)

```bash
# What color is live right now?
bash scripts/deploy/flip-active-color.sh --print-active

# Stage the current build to the standby node (deploy + health-check, NO flip).
bash scripts/deploy/blue-green-deploy.sh --no-flip --local-jar

# Stage AND flip (full blue/green deploy) — promotes standby to active.
bash scripts/deploy/blue-green-deploy.sh --local-jar

# Flip only (standby is already staged & healthy) — this is what the train does.
bash scripts/deploy/flip-active-color.sh --to green        # or: --to blue

# ROLLBACK — instant, no rebuild. Flip back to the previous color.
bash scripts/deploy/flip-active-color.sh --rollback

# Always dry-run first against production.
bash scripts/deploy/blue-green-deploy.sh --dry-run --local-jar
```

### Train day (gated promotion)

1. By train day the standby already holds the latest green `main` build (continuous
   staging) — confirm in the latest `release-train.yml` → `stage-candidate` run summary.
2. Trigger `release-train.yml` (or wait for the scheduled run). The `promote` job
   parks in **Pending — Waiting for approval** on `environment: production`.
3. Confirm migrations on this train are expand-only (§5.1) and the marketing release is
   a go.
4. Approve the `production` environment → the edge flips → edge smoke runs.
5. Watch the post-flip smoke + app for ~the bleed-off window. If bad: run
   `release-rollback.yml` (one approval) to flip back. Old color is still warm, so this
   is seconds, not a rebuild.

### Break-glass (bypass the train)

Use `deploy-production.yml` (dispatch) only for an emergency direct deploy to a single
node when the train path is unavailable. It does **not** flip; pair with
`release-rollback.yml` (or `bash scripts/deploy/flip-active-color.sh`) to change which
color is live.

---

## 7. Files in this change

| Path | Purpose |
| --- | --- |
| `services/App-Shell/platform-ops/scripts/deploy/bluegreen-common.sh` | Shared helpers: resolve active/idle color from the edge, per-color node config, direct-node health check, edge smoke. Sourced by the two scripts below. |
| `services/App-Shell/platform-ops/scripts/deploy/flip-active-color.sh` | Edge flip. `--print-active`, `--to <color>`, `--rollback`, `--dry-run`. Default strategy `cloudflare-dns`. |
| `services/App-Shell/platform-ops/scripts/deploy/blue-green-deploy.sh` | Orchestrator: deploy attested build to the idle node (reuses `deploy-linode.sh` unchanged), health-gate, optional flip, edge smoke. |
| `.github/workflows/release-train.yml` | Auto-stage to standby on `main` CI; gated weekly `promote` (flip) under `environment: production`. |
| `.github/workflows/release-rollback.yml` | Dispatch-only gated edge flip-back. |
| `.github/workflows/deploy-production.yml` | Per-push auto trigger removed → manual break-glass only. |
| `deploy.local.example.sh` | New two-node + flip-strategy config block. |
| `.github/required-checks.json` | A `notes` entry documenting that the train owns prod promotion. (`deployPromotionChecks` left unchanged — the checker only scans a fixed workflow-file set and "Deploy To Linode" is unmodified, so no checker edit is needed.) |

Invoke the scripts directly (`bash scripts/deploy/blue-green-deploy.sh …`); no
`package.json` aliases were added, to keep this change off the script-inventory gate.

`deploy-all.sh` / `deploy-linode.sh` are **unchanged** — the orchestrator points them at
the idle node by deriving a temp config that overrides `REMOTE_HOST`. This keeps the
proven single-node path intact and the blue/green layer additive.

---

## 8. Follow-up / tracking

- [x] Add `--compat` (expand/contract) mode to `migration-doctor.mjs` — DONE (§10); now
      enforced via `db:migrations:source-check` in CI.
- [ ] Provision the second app node (green) — a full copy of the blue stack.
- [ ] Create the new GitHub secrets the train needs: `NODE_BLUE_HOST`, `NODE_GREEN_HOST`,
      optional `NODE_BLUE_ORIGIN_IP`/`NODE_GREEN_ORIGIN_IP`, and the host-key pins
      `NODE_BLUE_HOST_ED25519_KEY`/`NODE_GREEN_HOST_ED25519_KEY` (from
      `ssh-keyscan -t ed25519 <node>`). Optional repo variable `BLUEGREEN_FLIP_STRATEGY`.
      Record the same `NODE_*` values in the private `deploy.local.sh` for operator runs.
- [ ] **Resolve secret scoping (§5.4):** ensure `stage-candidate`'s deploy secrets are
      repo-level, OR gate the stage job with `environment: production`. This is a go/no-go
      for the train.
- [ ] Decide bleed-off / reap policy for the warm old color (default: reap on next train).
- [ ] Optional: promote `cloudflare-lb` to the default flip strategy for automatic
      health-based failover once the LB add-on is in place.
- [ ] Update GitHub branch protection / rulesets if `deployPromotionChecks` job names
      change (external to the repo).

---

## 9. Decision log

| Decision | Choice | Why |
| --- | --- | --- |
| Deliverable | Doc + implement workflows | Owner asked to implement now; this doc is the design of record. |
| Train trigger | Manual promotion, gated approval (weekly cadence) | Ship aligns to marketing sign-off, not a blind clock. Cron only refreshes/stages + sets rhythm. |
| Blue/green substrate | Second node for green | True isolation + zero-downtime; avoids 2× JVM on one 4 GB node; instant flip-back rollback. |
| Flip mechanism | Cloudflare proxied-DNS record swap (default) | Reuses existing CF token/zone; near-instant at the edge; no new paid product. LB/NodeBalancer are documented upgrades. |
| `main` role | Continuous delivery to **standby**, gated flip to prod | Standby is always pre-built/health-checked, so the train just flips — fast and low-risk. |

---

## 10. Phase 2 — progressive delivery, containers, IaC, externalized secrets

Built on top of the blue/green train (all additive; the systemd/bundle path still works).

### 10.1 Real health endpoints
- Frontend: unauthenticated `/healthz` Next route (`apps/app-shell-app/src/app/healthz/route.ts`) —
  dependency-free liveness (never lies because a downstream is degraded).
- Backend: Micronaut already auto-exposes `/health`, `/health/liveness`, `/health/readiness`.
- The blue/green gate, edge smoke, and LB monitor now probe `/healthz` (frontend) and
  `/health/readiness` (backend) and require a 2xx (overridable via `HEALTHZ_*_PATH`).

### 10.2 Weighted canary at the edge (`cloudflare-lb`)
- `BLUEGREEN_FLIP_STRATEGY=cloudflare-lb` shifts traffic by **Cloudflare LB pool weights**
  instead of an all-or-nothing DNS flip. `flip-active-color.sh --to <c> --canary <pct>` sets
  one step; `--print-active` reads the majority pool. The LB topology is created by the IaC
  (§10.6); the scripts only adjust `random_steering.pool_weights`.

### 10.3 SLO-gated auto-rollback
- `slo-check.sh` evaluates error rate + p95 (synthetic probes by default; Prometheus optional)
  and exits non-zero on breach.
- `canary-rollout.sh` ramps `10 → 50 → 100` (configurable), baking + running `slo-check`
  between steps, and **auto-resets to the previous color** on breach.
- `blue-green-deploy.sh --slo-gate` gives the DNS strategy the same safety (post-flip bake +
  SLO check → auto-rollback). The release-train `promote` job auto-selects canary (LB) or
  SLO-gated flip (DNS) via `rollout_mode`.

### 10.4 Migration backward-compat (expand/contract) linter
- `migration-doctor.mjs --compat` flags `DROP`/`RENAME`/`SET NOT NULL`/`ALTER TYPE`/`DROP DEFAULT`
  and `ADD … NOT NULL` without a default. Wired into `db:migrations:source-check` (runs in all CI
  jobs). Historical migrations are grandfathered in `migration-compat-allowlist.json`; new
  unlisted violations fail CI. This **enforces** the §5.1 precondition. (Also fixed a latent bug:
  the duplicate-body allowlist is now loaded from the script dir, not the stale `services/sandbox`
  path.)

### 10.5 Containerized production
- `services/chat/chat-gateway/Dockerfile` (JRE + prebuilt shaded jar) and
  `apps/app-shell-app/Dockerfile` (Next standalone; `output:'standalone'` gated by `NEXT_OUTPUT`,
  so the systemd path is unaffected). `launch/compose.prod.yaml` runs one node's stack
  (Caddy + frontend + backend). `.github/workflows/build-images.yml` builds + pushes both to GHCR
  with provenance attestation. **The frontend image needs a first-build validation pass** (monorepo
  standalone trace paths).

### 10.6 IaC for the nodes (`env/infra/terraform`)
- Terraform for the two Linode nodes + firewall and the Cloudflare LB topology (monitor + blue/green
  pools + LB on `edge_host`). `terraform output deploy_config_exports` emits the `NODE_*` /
  `BLUEGREEN_LB_*` lines for the deploy config. The LB has `ignore_changes = [random_steering]` so a
  live canary is never reverted by `apply`. Authored without a local `terraform` binary — run
  `terraform validate` before first apply; the Cloudflare **v4** provider attribute names are assumed.

### 10.7 Externalized secrets
- `secrets-loader.sh` materializes the deploy/runtime env from Doppler / 1Password / Vault / SOPS
  (env passthrough for local dev) into a `chmod 600` file the deploy scripts consume via `--config`.
  Replaces plaintext `deploy.local.sh` / `/etc/wa-aas/*.env`. Migrating each secret to a backend is
  operator work; the loader + pattern are in place.

### Validation status
Verified locally: bash syntax + dry-runs (blue/green, canary, flip), `slo-check` healthy/breach,
`migration-doctor --compat` (blocks a new DROP COLUMN; passes grandfathered), `actionlint` on all
workflows, HCL brace balance, secrets-loader provider paths. **Not validatable here** (no live infra):
the Cloudflare LB API calls, `terraform validate`/apply, and the Docker image builds — flagged inline.

---

## 11. GitOps Phase 0 + 1 — git as the source of truth

A senior-GitOps review of §1–§10 found the design was sound but **imperative/push-based**:
the live edge (Cloudflare) was the source of truth, not git; there was no reconciliation
or drift detection; and a runner killed mid-canary could strand traffic. Phases 0 and 1
close that gap without adopting Kubernetes/Argo (deferred until scale justifies it).

### 11.1 Declarative desired state (P0)
- `env/releases/<env>.json` (real path `launch/env/releases/`) holds desired state:
  `activeColor`, `canaryWeights`, `flipStrategy`, `releaseSha`, `imageDigests`. **Git is
  now the record of what's live.**
- `release-manifest.sh` (`show`/`get`/`env`/`image-refs`/`validate`/`set-active`/
  `set-weights`/`set-digest`/`set-release`) reads/writes it; `validate` enforces invariants
  (weights sum to 100; the dns strategy stays 100/0 aligned with `activeColor`).

### 11.2 Reconciliation + drift detection (P0)
- `reconcile.sh --env <e> --check|--apply` diffs the manifest (desired) against the live
  edge (active color + LB weights) and either reports drift (`--check`, exit 1 on drift)
  or converges the edge to git (`--apply`).
- `reconcile.yml`: **scheduled `--check` every 30 min** (catches manual changes / a
  stranded canary), gated `--apply` on a manifest change in git (a `git revert` rollback
  or manual edit) and on demand.
- **Rollback is now `git revert`** of the manifest commit → reconcile `--apply` converges.

### 11.3 Promote records truth (P0)
- The gated `release-train` `promote` still runs the SLO-gated canary/flip (the safe
  mechanism), then **records the achieved `activeColor`/`releaseSha` back into the
  manifest and commits** it with a `[record]` marker. `ci.yml` has `paths-ignore:
  launch/env/releases/**` and `reconcile.yml`'s apply skips `[record]` commits, so the
  record neither retriggers CI/the train nor double-applies. Branch protection may need
  to allow the bot; the record is best-effort (a failed push is warned, and the drift
  check flags it) so it never fails an already-successful flip.

### 11.4 Pinned image digests (P1)
- `build-images.yml` records the pushed `sha256:` digests into the manifest
  (`set-digest`) and commits (`[record]`, rebase-retry for train races).
- `compose.prod.yaml` consumes `${BACKEND_IMAGE}`/`${FRONTEND_IMAGE}` produced by
  `release-manifest.sh <env> image-refs` — **digest-pinned from git**, not a floating tag.

### 11.5 SOPS secrets in git (P1)
- `.sops.yaml` (`encrypted_regex` ciphers only secret-bearing values) + `launch/env/secrets/`
  hold **encrypted** secrets in git; `secrets-loader.sh --provider sops` decrypts at deploy
  time. A `.gitignore` negation permits only `secrets/*.enc.env` ciphertext back in.

### 11.6 Convergent canary (P1)
- `canary-rollout.sh` traps `INT`/`TERM` (how CI cancels) and resets 100% to the previous
  color mid-ramp, so a cancelled runner can't strand traffic. `SIGKILL`/hard-timeout can't
  be trapped — the scheduled `reconcile.sh` is the durable backstop that converges to git.

### Validation status (P0/P1)
Verified locally with real `jq`/`shellcheck`/`actionlint` binaries: `release-manifest.sh`
(validate / get / env / image-refs / set-active / dns-100-0 invariant), `reconcile.sh`
(in-sync / drift / apply-dry-run against a faked Cloudflare response), convergent-canary
dry-run, `.gitignore` negation (encrypted file committable, plaintext blocked), all
workflows `actionlint`+shellcheck clean, required-check manifest aligned. **Not validatable
here**: live Cloudflare reconcile, the runner's commit/push (branch protection), and real
SOPS encrypt/decrypt (needs a key) — flagged inline.

---

## 12. GitOps Phase 2 — git as the driver, env ladder, verification, real SLOs

Phase 2 inverts the flow so **git leads** (promotion = PR; reconcile converges via the
SLO-gated canary), adds the environment ladder, and closes the supply-chain and
observability gaps. Still on the VPS + Cloudflare substrate — no Kubernetes.

### 12.1 Manifest-as-driver
- `reconcile.sh --apply` now converges with the **SLO-gated mechanism**: a full color
  flip is applied as a progressive `canary-rollout` (lb) / `blue-green-deploy --flip-only
  --slo-gate` (dns) that auto-rolls-back on breach; a declared partial split is set
  directly. If the git-desired state itself breaches SLO, the gate rolls live back to
  safe and the apply fails — the operator must fix git (no auto-flapping: scheduled
  checks never auto-apply).
- `promote.sh` is the promotion primitive: it edits **desired state** in
  `env/releases/<env>.json` (`--color` flip and/or `--from-env` digest copy) — it never
  touches the edge.
- The release train's `promote` job is replaced by **`promote-pr`**: it cuts a PR
  flipping desired color to the freshly-staged standby. **Two gates compose**: merging
  the PR is the review/sign-off gate, and `reconcile.yml`'s `apply` keeps
  `environment: production` as the enforced execute-time approval. `reconcile.yml`
  workflow concurrency serializes the scheduled drift-check against an in-flight (or
  approval-pending) apply, so the check never fires mid-ramp — both gates, zero false
  alarms. `release-rollback.yml` records its break-glass flip back into the manifest so
  git stays truthful; routine rollback is `git revert` of the promotion PR.
- The manifest `rollout` flag + `reconcile.sh`'s stale-aware suppression are **retained
  for manual/break-glass flips** (an operator running `canary-rollout` locally), not the
  CI forward path — concurrency covers the CI path.

> **PRECONDITION (gate is config-dependent).** The PR-merge review gate only exists once
> **branch protection on `launch/env/releases/**` is configured to require CODEOWNER
> review** (CODEOWNERS alone does nothing). Until then, anyone who can push to `main` can
> change production desired state. Configure this before relying on promote-by-PR — treat
> it like the §5.1 expand/contract precondition. The `environment: production` execute
> gate on reconcile `apply` is enforced by GitHub regardless and is the backstop.

### 12.2 Environment promotion ladder
- `staging.json` joins `production.json`/`development.json`; `reconcile.yml` gains a
  `staging` option. Promotion flows **dev → staging → prod** as
  `promote.sh --from-env staging --to-env production` (copies the verified, pinned image
  digests up the ladder) → PR → reconcile.

### 12.3 Supply-chain verification + policy-as-code
- `verify-image.sh` runs `gh attestation verify` on the manifest's pinned digests
  (gated envs must be pinned + attested).
- `release-policy.sh` enforces promotion policy (gated envs pin **sha256** digests — no
  floating tags; production has a real `releaseSha`) on top of structural `validate`.
- `release-policy.yml` runs both on every `env/releases/**` PR — the supply-chain +
  policy gate before a promotion can merge (make it a required check).

### 12.4 Real-metric SLOs (SLO-as-code)
- SLO thresholds live in the manifest (`.slo`) per environment; `slo-check.sh --env`
  loads them (env vars still override). New `cloudflare-analytics` strategy evaluates the
  **real edge 5xx ratio** over a recent window via the Cloudflare GraphQL API — the
  canary/auto-rollback gate now reflects actual user traffic, not just synthetic probes.

### 12.5 Secrets maturity
- `check-encrypted-secrets.sh` + `secrets-guard.yml` fail closed if any committed
  `*.enc.env` is not SOPS-encrypted. A SOPS **key-rotation runbook** is in
  `launch/env/secrets/README.md`.

### Posture note
Production promotion now has **two gates** (added, not swapped): the **PR-merge** review
gate (branch protection + CODEOWNERS on `launch/env/releases/**` — see the precondition
in §12.1) **and** the existing GitHub **`environment: production`** execute approval on
reconcile `apply`. The merge is the GitOps "what we want" sign-off; the environment
approval is the enforced "ship it" step. Neither was removed.

### Validation status (Phase 2)
Verified locally with real `jq`/`shellcheck`/`actionlint`: `reconcile --apply` SLO-gated
convergence (dns dry-run), `promote.sh` (color + ladder digest copy), `slo-check --env`
(per-env thresholds) + `cloudflare-analytics` (mocked GraphQL: 0.5% ok / 5% breach),
`release-policy.sh` (bootstrap-unpinned → violation, pinned+sha → pass, floating-tag →
violation), `check-encrypted-secrets.sh` (encrypted pass / plaintext fail), all new
workflows actionlint+shellcheck clean, all three manifests valid. **Not validatable
here**: live `gh attestation verify`, the train's `gh pr create`, the real Cloudflare
GraphQL query shape, and live reconcile — flagged inline.

---

## 13. Phase 3b — Cloudflare-native edge control plane

Phase 3b makes the **edge-router Worker the traffic-steering control point** and adds a
third flip strategy, `cloudflare-worker-kv`. The reconciler syncs the git release
manifest into a single KV key; the Worker reads it per request and steers the app
hostnames to blue/green by weight. Global edge distribution + progressive delivery
without Kubernetes — and it fits the Cloudflare-native direction the codebase is heading.

### 13.1 Edge-router Worker steering (KV-driven)
- `launch/cloudflare/workers/edge-router` gains pure, unit-tested helpers
  (`parseRoutingConfig`, `pickColor`, `resolveBlueGreenOrigin`) and a `BLUEGREEN_ROUTING_KEY`
  (`__bluegreen_routing__`) read from the existing `EDGE_CONFIG` KV namespace.
- On each request to a managed app hostname, the Worker weight-picks blue/green and
  proxies to that color's origin (adding an `x-wa-aas-color` header); all other
  hostnames fall through to the existing tenant `hostname → origin` routing. 25 unit
  tests pass; `tsc --noEmit` clean.

### 13.2 `cloudflare-worker-kv` flip strategy
- `bluegreen-common.sh` adds KV helpers (`bg_kv_get_routing`/`bg_kv_put_routing`/
  `bg_kv_weights`) and a `bg_active_color` branch (active = majority-weight color from KV).
- `flip-active-color.sh` writes the full routing config to KV on `--to` (100/0) and
  `--canary <pct>`, preserving origins/hosts and moving only weights/activeColor.
- `canary-rollout.sh` and `reconcile.sh` accept the strategy: **the reconciler converges
  by writing KV** — a full flip ramps via the SLO-gated canary (10→50→100, auto-rollback
  on breach), a declared partial split is written directly. Drift detection compares the
  manifest weights against the live KV weights. So: git manifest → reconcile → KV →
  Worker, with the same SLO gates and manifest-as-driver flow as §12.

### 13.3 Config + topology
- New deploy config: `BLUEGREEN_FLIP_STRATEGY=cloudflare-worker-kv`, `CLOUDFLARE_ACCOUNT_ID`,
  `BLUEGREEN_KV_NAMESPACE_ID` (terraform `kv_namespace_id`), `BLUEGREEN_KV_ROUTING_KEY`,
  `NODE_{BLUE,GREEN}_ORIGIN_URL` (TLS-valid per-color origins), optional `BLUEGREEN_HOSTS`.
- KV namespace + R2 + the Worker are provisioned by the existing Terraform / wrangler;
  the routing key lives in the existing `EDGE_CONFIG` namespace (no new binding).

### Consistency + streaming caveats (worker-kv specific)
- **KV is eventually consistent — "instant" flip/rollback does NOT hold here.** Unlike the
  `cloudflare-dns`/`cloudflare-lb` edge flips (honored in seconds), Workers KV reads are
  edge-cached and writes propagate on a lag. The Worker reads with `cacheTtl: 60` (the KV
  minimum), so a flip/rollback can take **up to ~60s** to be honored at a given PoP. A
  canary `--bake` must comfortably exceed this (the 120s default does). Reconcile's
  post-apply re-check reads via the **central API** (read-your-writes consistent), so it
  is accurate even while edges are still catching up.
- **Streaming hosts are excluded from steering by default.** `ws.`/`events.` are not in
  the default steered set: per-request weighting is meaningless for long-lived WS/SSE, and
  the Worker must not reconstruct a WebSocket upgrade. The Worker also passes through any
  `Upgrade: websocket` / `101` response untouched as a guard. Steer streaming hosts only
  with a connection-sticky design.

### Remaining 3b scope (not in this change)
The defining control plane (Worker steers from KV, reconciler syncs git → KV) is done.
The broader Cloudflare-native migration — moving backend services to Workers/Containers
and origin assets fully to R2 — is a larger, separate effort. R2 asset serving already
exists in the Worker; service-to-Workers migration is intentionally out of scope here and
should be sequenced per service when its runtime fits the Workers model.

### Validation status (Phase 3b)
Verified locally: Worker `tsc --noEmit` clean + 25 vitest tests pass (incl. new
`parseRoutingConfig`/`pickColor`/`resolveBlueGreenOrigin`); `flip-active-color` worker-kv
`--to`/`--canary` (dry-run + mocked KV PUT), `bg_active_color` worker-kv (weights→color),
`reconcile --check`/`--apply --dry-run` worker-kv (drift + SLO-gated canary writing KV),
manifest `validate` accepts the strategy; all deploy scripts shellcheck-clean. **Not
validatable here**: the live Cloudflare KV API, the deployed Worker's request-time
steering, and `wrangler deploy` — flagged inline.

---

## 14. Phase 4 — platform-as-a-product (self-service + autonomous delivery)

Phase 4 turns the pipeline into a product the team consumes. Per the roadmap, the full
"platform org" Phase 4 (a Backstage portal, chaos engineering, FinOps automation) is
**over-scale for one product and intentionally NOT built**; what's implemented are the
high-ROI, scale-appropriate capabilities that build on Phases 0–3b.

### 14.1 Error-budget release gating (SRE)
- SLO `objective` + `windowDays` are now part of `.slo` per environment.
- `error-budget.sh` measures observed error rate over the window (cloudflare-analytics,
  or an injected rate) and computes budget burn; exit 1 = **FROZEN** when consumed ≥ 100%.
- Wired as a gate: the promotion PR check (`release-policy.yml`) and the release train's
  `promote-pr` both run it (opt-in via repo var `ERROR_BUDGET_ENABLED`) — releases
  auto-freeze when the budget is exhausted and resume when it recovers.

### 14.2 Ephemeral preview environments per PR
- `preview-env.sh` registers `pr-<n>.<PREVIEW_DOMAIN>` → preview origin in the edge-router
  KV tenant map (the Worker then proxies it), and deregisters on PR close.
- `preview-env.yml` builds the PR, resolves a preview origin, registers it, comments the
  URL, and tears down on close (opt-in via `PREVIEW_ENVS_ENABLED`; the preview *compute*
  target is the documented integration point — point `PREVIEW_ORIGIN_TEMPLATE` at it).

### 14.3 Fully-automated delivery (lower env)
- `auto-promote.yml` promotes **staging** automatically on a schedule when its error
  budget is healthy, converging via the SLO-gated mechanism — no human in the loop.
  Production stays human-gated (the train cuts a PR). Opt-in via
  `AUTO_PROMOTE_STAGING_ENABLED`.
- **Progressive only on weighted strategies.** The error budget is a *trailing* signal
  (it reflects the currently-live version), so the *new* version's safety is the
  downstream gate: with staging on `cloudflare-lb`/`cloudflare-worker-kv` that's a real
  progressive canary (ramp + per-step SLO analysis + auto-rollback); with the default
  `cloudflare-dns` it's a single SLO-gated flip + bake (automated, but not progressive).
  Set staging's `flipStrategy` to a weighted strategy for true progressive auto-delivery.

### 14.4 Supply chain — SBOM diff
- `sbom-diff.sh` diffs base vs head SPDX SBOMs; `sbom-diff.yml` surfaces added/removed
  dependencies as a PR comment on dependency-manifest changes. Provenance is already
  *enforced* at promotion (§12 `verify-image`); **dependabot** already opens automated
  dependency-update PRs (the remediation half).

### 14.5 Resilience as routine — DR drill
- `dr-drill.yml` runs a weekly backup-restore verification (`backup:scheduled:verify`) so
  "our backups don't restore" is caught before an incident (opt-in via `DR_DRILL_ENABLED`).
  Game-day procedure: `DR_RUNBOOK.md` (follow-up to author).

### 14.6 Golden path / IDP
- `scaffold-release.sh <env>` generates a new environment's release manifest pre-wired to
  every gate (SLO, error budget, policy, reconcile) — creating a deployable env is one
  command, not hand-authored config.

### Explicitly out of scope (over-scale for one product)
A developer portal/catalog (Backstage), automated chaos-engineering experiments in CI,
and FinOps cost-budget automation are **not** built. They belong to a platform-team-scale
org with many services; adopting them here would be cost without benefit. The Phase-4
trigger is organizational ("a second team is blocked waiting on us to wire their
pipeline"), not technical — revisit then.

### Validation status (Phase 4)
Verified locally: `error-budget.sh` math (50%→OK, 200%→FROZEN, 0%→OK); `preview-env.sh`
register/deregister/url (mocked KV); `sbom-diff.sh` (added/removed + `--fail-on-added`);
`scaffold-release.sh` (valid manifest, no-overwrite); all 6 new/changed workflows
actionlint+shellcheck clean; all manifests valid with the new `.slo.objective/windowDays`;
edge-router Worker still 25/25 tests + `tsc` clean. **Not validatable here** (flagged
inline + opt-in): live Cloudflare analytics for the budget/auto-promote, the preview
compute target, the base-SBOM worktree build, and live backup restore.
