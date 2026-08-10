# Guardrails — Release, Deploy & Runtime Ops

> **Part of the WA-AAS Guardrails reference (4 files).**
> 1. [ARCHITECTURE-AND-BOUNDARIES.md](./ARCHITECTURE-AND-BOUNDARIES.md) — layer/import boundaries, repo structure, ownership, blob/artifact guards
> 2. [CODE-QUALITY-AND-CI.md](./CODE-QUALITY-AND-CI.md) — lint, types, tests, QA orchestration, CI pipeline
> 3. [SECURITY-AND-SECRETS.md](./SECURITY-AND-SECRETS.md) — secret scanning, SOPS, authz/RLS, SBOM, dependency vulns
> 4. **RELEASE-AND-RUNTIME-OPS.md** ← you are here — release train, deploy, rollback, DR, compose health, Cloudflare edge, observability
>
> Living reference with status. **Update the flag here when you change wiring.** Status legend (🟢 LIVE / 🟡 MANUAL / 🔴 GAP) defined in [ARCHITECTURE-AND-BOUNDARIES.md](./ARCHITECTURE-AND-BOUNDARIES.md#status-legend-used-in-all-4-files). Verified 2026-06-18.

## How releases work (orientation)

A GitOps **"manifest-as-driver" blue/green train**: `launch/env/releases/<env>.json` is the desired state; images are built + provenance-attested to GHCR; pinned digests are recorded back into the manifest by a `[record]` commit; **merging a promotion PR is the human ship gate**; `reconcile.yml` converges the live edge via an SLO-gated flip. Canonical design doc: `.agents/reports/platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md` (note: `.agents/reports/` is gitignored/local).

> Several production guardrails below are **feature-flagged off by default** via repo `vars.*` (GitHub Actions variables). They are built but not live until the operator flips them. These are marked 🟡.

## Production bill of material and cost guardrails

The low-cost Linode production bill of material is deliberately narrow: Caddy,
App Shell/frontend, CRM-visible shell routes, and the chat-gateway backend.
Tools, sandbox surfaces, all-app compose stacks, and static-site fleets are not
always-on production containers by default.

- Tools stay local/internal/on-demand until each tool is product-owned,
  quota-controlled, metered or cost-attributed, abuse-controlled, and observable.
- Static marketing sites should use edge/static hosting where possible. Linode
  compute is reserved for named live fallback or cutover origins.
- Production runtime lanes must carry explicit budgets: frontend Node heap,
  backend JVM heap, and systemd/compose CPU and memory ceilings for frontend,
  backend, and edge proxy services.

Tracked policy:
`.agents/knowledge-base/policies/linode-runtime-budget-and-tool-hosting.md`.
Local ADR:
`.agents/Scrolls/architecture/adrs/adr-2026-07-24-linode-runtime-budget-and-tool-hosting-policy.md`.

---

## Existing & active (🟢 LIVE / wired)

| Guardrail | Workflow / path | Protects | Trigger / wiring |
| --- | --- | --- | --- |
| 🟢 **Release Train** | `release-train.yml` | prod flips — stages to the **idle** node first, never touches live until a gated promote | `workflow_run` on CI success (main), weekly `cron 0 16 * * 2`, dispatch. Verifies bundle attestation + **both** node SSH host fingerprints; deploys `--no-flip`; cuts a promote PR flipping `activeColor` (**merge = ship**). |
| 🟢 **Release Policy** | `release-policy.yml` | blocks a promotion PR pinning **unattested/unpinned** images | PR on `launch/env/releases/**`. Validates manifest, enforces pinned sha256 digests + real `releaseSha`, runs `verify-image.sh` provenance check for prod/staging. |
| 🟢 **Build Images** | `build-images.yml` | supply-chain integrity of the images feeding `compose.prod.yaml` | push to main on backend/frontend/lib/compose paths. Builds chat-gateway + app-shell images → GHCR, scans the built images with Trivy (`CRITICAL,HIGH`, `ignore-unfixed: false`), **attests build provenance** (`attest-build-provenance@v3`), signs pushed digests with cosign, records digests + `releaseSha` into `production.json`. |
| 🟢 **Reconcile (drift detect + apply)** | `reconcile.yml`, `scripts/deploy/notify-alert.sh` | edge actual-state == git desired-state; convergence + safety net | `check` job `cron */30 * * * *` (red on drift) and alerts via `notify-alert.sh`; `apply` job on push to `launch/env/releases/**` (excluding `[record]`) + dispatch, gated `environment: production`. Failed apply attempts `flip-active-color.sh --rollback`, alerts, then fails the workflow. Concurrency-serialized so check never fires mid-ramp. |
| 🟢 **Release Rollback** | `release-rollback.yml` | fast recovery — flips edge back to the warm previous color, no rebuild | **`workflow_dispatch` only**, gated `environment: production`. `flip-active-color.sh --rollback` → edge smoke (`/healthz`, `/health/readiness`) → records color. |
| 🟢 **Deploy Production (break-glass)** | `deploy-production.yml` | escape hatch when the train is down | **manual only** (per-push auto-trigger was intentionally removed). Verifies attestation + host fingerprint; hard rsync+restart (brief blip by design); does **not** flip edge. |
| 🟢 **Deploy Development** | `deploy-development.yml` | dev environment | **auto-deploys** on CI success on `development` (no approval gate). Same attestation + host-fingerprint verification. |
| 🟢 **Compose health / restart / ordering** | `launch/compose.yaml`, `launch/compose.prod.yaml` | runtime resilience + start ordering | `restart: unless-stopped` on datastores/edge/prod services. Healthchecks: pg `pg_isready`, redis `redis-cli ping`, redpanda `rpk cluster health`, minio `mc ready`, cloudflared `tunnel --metrics 127.0.0.1:2000 ready`; prod backend `/health/liveness`, frontend `/healthz`. `depends_on: service_healthy` ordering. |
| 🟢 **Flyway applied-migration edit guard** | `db:migrations:applied-edit-check`, `ci.yml` | prevents checksum-changing edits to already-applied migration files from merging | Runs on PR/main CI and fails when a changed migration file has already been applied according to the guard's applied-migration inventory. Local command: `bun run db:migrations:applied-edit-check -- --base HEAD --json`. |
| 🟢 **Cloudflare HA tunnels** | `launch/env/infra/terraform/cloudflare-tunnel.tf` + compose `tunnel:up` | edge connectivity (dual `cloudflared` connectors) | **live in compose** (tunnel `008f829b-…`). |

---

## Declared / manual / partial (🟡 MANUAL)

| Guardrail | Workflow / path | Status |
| --- | --- | --- |
| 🟡 **Cloudflare edge security IaC** | `cloudflare-security.tf` (WAF/OWASP, rate-limits `/api/auth/login` 10/60s + `/api/admin/*` 30/60s, SSL-strict/HSTS, DNSSEC, firewall), `cloudflare-lb.tf`, `cloudflare-healthcheck.tf` | **IaC declared, live-apply GATED.** Edge storage (R2 + KV) explicitly gated on "enable R2 + confirm account identity with operator." WAF/healthcheck/notifications need **Cloudflare Pro+**. DNSSEC DS record is a manual registrar step. An **open ADR** on tunnel-vs-LB hostname ownership blocks the next apply. |
| 🟡 **DR Drill (backup restore verify)** | `dr-drill.yml` → `backup:scheduled:verify` | **scheduled weekly and production-environment gated** with `DB_*` secrets exposed to the job and failure alert wiring through `notify-alert.sh`. Still not green: `scripts/dev/scheduled-main-postgres-backup.mjs` defaults to `launch/compose.yaml` + compose service `postgres`, and the current verify path has no proof that it restores the managed production database/offsite backup. Runbook: `…/platform-ops/scripts/deploy/DR_RUNBOOK.md`. |
| 🟡 **Auto-Promote Staging** | `auto-promote.yml` | **opt-in** (`vars.AUTO_PROMOTE_STAGING_ENABLED`), `cron 0 */6 * * *`. Error-budget-gated auto-promote of staging standby. Prod stays human-gated. Needs staging infra + `STAGING_*` secrets. |
| 🟡 **Preview Environments** | `preview-env.yml` | **opt-in** (`vars.PREVIEW_ENVS_ENABLED`). Per-PR ephemeral hostname in edge-router KV; teardown on close. Compute target is a stub that errors if `PREVIEW_ORIGIN_TEMPLATE` unset. |
| 🟡 **Error-budget / SLO freeze gates** | in `release-train.yml` + `release-policy.yml` | **off by default** (`if vars.ERROR_BUDGET_ENABLED == 'true'`). The release-freeze guardrail is declared, not enforced, until Cloudflare analytics is wired. |
| 🟡 **Finance snapshot ingestion** | `finance-snapshot-ingest.yml` | **dispatch-only on purpose** — `schedule:` cron is commented out (ingestion replaces the live snapshot; fenced until a real upstream source + owner exist). Runner is fail-closed against non-local PUT. |
| 🟡 **Observability catalogs** | `services/App-Shell/platform/observability/*.ts` | **typed catalogs/contracts only** (signal categories, alert IDs like `app-shell-backend-5xx`, `…-auth-spike`) with co-located tests. Not the metrics backend itself — see the Prometheus row below for the wiring that consumes these ids. |
| 🟡 **Backend analytics + conversion forwarding** | `chat-gateway` `events/analytics/*` (PostHog/Datadog/Mixpanel) + `events/conversions/*` (Meta/Google Ads/…); `application.yml` `platform-events.analytics.*` / `conversion-forwarding.*`; env passthrough in `platform-ops/scripts/config/ports.mjs` `getServiceEnv()`; contract in `…/events/ENV.md` | **WIRED, OFF BY DEFAULT.** Every sink is two-gated: a global enable flag **and** a per-provider enable + non-blank credential, all `${ENV:default}` placeholders defaulting to `false`/empty. "Enabled but blank key" is already a silent no-op in the Kotlin services. NOT 🟢: stays inert until the operator sets e.g. `PLATFORM_EVENTS_ANALYTICS_ENABLED` + `POSTHOG_API_KEY`. PII safeguard: PostHog forwarding sends `distinctId`, never `actor.email` (see SECURITY-AND-SECRETS). |
| 🟡 **Frontend conversion + heatmap tracking** | App Shell: `apps/app-shell-app/platform/app-shell/src/tracking/` (GA4 `providers/google.ts`, new `providers/posthog.ts`, `next.ts` env wiring); Sites: `/sites/<site>` (canonical source) `src/lib/site.mjs`/Astro-layout head injection (GA4 gtag + Microsoft Clarity) — note prod still builds from `apps/customer-success-app/Active/<site>` until the deploy migration repoints it | **WIRED, OFF BY DEFAULT.** Providers/loaders emit **nothing** unless their id env var is present at build/runtime. App Shell reads `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` / `NEXT_PUBLIC_GA4_…`; PostHog privacy-safe defaults (autocapture off, session-recording off, input masking on). Sites read `<SITE_UPPER>_GA4_MEASUREMENT_ID` / `…_CLARITY_PROJECT_ID` (shared `SITE_*` fallback). NOT 🟢: no IDs committed — supply per the go-live checklist (`…/platform-ops/ANALYTICS-AND-DOMAINS-GO-LIVE.md`). Consent-gating for GDPR/CCPA is **not** wired (flagged in site READMEs). |
| 🟡 **Domain/site registry + launcher control** | `platform-ops/scripts/config/sites.registry.json` + `domains.mjs` (joins ports.mjs + sites; collision-aware ownership map); server-launcher "Sites & Domains" panel (`server-launcher/src/app/src/`) | **WIRED, INFORMATIONAL + LOCAL CONTROL.** Single source mapping hostname → surface → local port → health; launcher panel lists/health-checks all surfaces and can `docker compose up/stop` the site containers. NOT a production routing authority — Caddy/Cloudflare still own edge routing; the registry surfaces the `wa-aas.com` apex ownership **conflict** (app-shell vs wa-aas site) rather than resolving it. |
| 🟡 **Self-service tenant DNS attach** | UI: App-Shell → Company Settings → DNS → "Add a domain" (`apps/app-shell-app/src/app/components/backend/CompanySettingsPanel.tsx`); API: `PUT`/`DELETE`/`GET`/`POST /api/admin/cloudflare/site-domains` (`…/api/admin/cloudflare_route.ts`); persistence: `local_ops.cloudflare_*` via `src/lib/db/managedSiteDomains.ts` merged onto static `TENANT_REGISTRY` (`mergeTenantRegistries`); ingress generator/checker `bun run cf:tunnel:generate`/`cf:tunnel:check` (`scripts/check-cloudflare-domain-strategy.ts`) | **WIRED, env-gated; routing not fully zero-touch on file-config deploy.** Operator adds a domain from the UI with no tenants.ts edit/redeploy: it persists a tenant, creates the Cloudflare CNAME, and (when `CLOUDFLARE_REMOTE_TUNNEL_CONFIG_WRITES_ENABLED=true` + remote-managed tunnel) pushes ingress live. The default-deploy cloudflared mounts the committed `launch/cloudflared/wa-aas.yml` (`launch/compose.yaml`), so there the new hostname routes only after `bun run cf:tunnel:generate` + cloudflared reload. **Zero-redeploy routing path now wired (opt-in, not applied):** `launch/compose.cloudflared-remote.yaml` runs the HA pair in remote-managed token mode under profile `edge-remote`, and `CLOUDFLARE_REMOTE_TUNNEL_CONFIG_WRITES_ENABLED=true` lets the app-shell push ingress via `sync-core` — then `PUT /site-domains` returns `routing:"live"`. Cutover runbook (seed-then-switch order, rollback, leadcaravan untouched) in `platform-ops/scripts/deploy/README.md`. DNS write gated on `CLOUDFLARE_API_TOKEN`/`ZONE_ID`/`TUNNEL_ID`; remote-config write gated on the flag + a `CLOUDFLARE_TUNNEL_TOKEN` connector. **Prod apply blocked on the open tunnel-vs-LB hostname-ownership ADR.** Drift check `cf:tunnel:check` is **MANUAL** (not in CI); not verified live (no token/prod here). |
| 🟡 **Prometheus metrics backend** | chat-gateway `/prometheus` (`micronaut-micrometer-registry-prometheus` + `application.yml` `micronaut.metrics`/`endpoints.prometheus`); `launch/compose.monitoring.yaml` + `launch/monitoring/{prometheus.yml,prometheus.dev.yml,alerts/*.yml,grafana/**}`; dev `bun run dev:monitoring` (`launch/compose.yaml` `monitoring` profile) | **WIRED IN-REPO, prod-apply pending.** Backend exposes JVM + `http_server_requests` metrics; Prometheus+Grafana+postgres/redis exporters defined; alert `AppShellBackend5xx` mirrors catalog id `app-shell-backend-5xx`. Caddy blocks `/prometheus` at the edge. NOT yet 🟢: prod `compose.monitoring.yaml` not stood up / node IPs are placeholders, no Alertmanager→`notify-alert.sh` routing, event-driven catalog alerts (auth-spike, webhook-failures, …) still need app-emitted counters. |
| 🟡 **Production runtime budgets** | `launch/compose.prod.yaml`; `apps/app-shell-app/Dockerfile`; `services/App-Shell/platform-ops/scripts/deploy/{provision-vps.sh,systemd/*}`; `launch/env/infra/helm/wa-aas-platform/values.yaml` | **WIRED IN SOURCE, prod-apply pending.** Compose, systemd, image, and Helm lanes declare frontend Node heap, backend JVM heap, and CPU/memory ceilings for frontend/backend/Caddy. Defaults are conservative and env-overridable; tune from production RSS, heap/GC, p95/p99, restart count, and active-user metrics. |

---

## Gaps / what to complete (🔴 GAP — prioritized)

1. **🟡 Partial automated rollback trigger.** `reconcile.yml` now attempts `flip-active-color.sh --rollback` when `reconcile --apply` fails, alerts, and then fails the workflow. Still missing: automatic rollback from release-train post-deploy smoke failure and SLO breach. `release-rollback.yml` remains dispatch-only, and the default `cloudflare-dns` strategy is a single SLO-gated flip + bake, **not** a true auto-rolling-back canary (that only exists with the weighted `cloudflare-lb`/`worker-kv` strategies).
2. **🟡 Alert sink wrapper exists; operational paging still unproven.** `scripts/deploy/notify-alert.sh` supports generic, Slack, PagerDuty, and Opsgenie payloads, and `reconcile.yml` / `dr-drill.yml` call it on failure. Still missing: checked-in proof that `ALERT_WEBHOOK_URL` / provider secrets are configured and that alerts route to the real on-call path. Observability is still catalogs only; SIGNALS.md confirms no metrics backend, no routing, no paging.
3. **🔴 Turn on the SLO/error-budget freeze gates** once Cloudflare analytics exists (`ERROR_BUDGET_ENABLED`).
4. **🔴 Release sign-off depends on un-verifiable external config.** Branch-protection + CODEOWNERS on `launch/env/releases/**`, the required-status-check on `release-policy`, and `environment: production` approval rules are all GitHub-UI settings (cited as in-file TODOs). Without them the "PR merge = sign-off" gate is **not actually enforced.** Confirm/record these are configured.
5. **🟡 DR drill is scheduled but still not proven against the real prod DB.** `dr-drill.yml` now runs weekly, is gated by the production environment, exposes `DB_*` secrets, and alerts on failure. The invoked backup verifier still defaults to the compose `postgres` service and local backup artifacts; there is no in-repo evidence of automated managed-DB backup scheduling/retention/offsite or a managed-prod restore proof.
6. **🟢 Image vuln scan + signing added to the build pipeline.** `build-images.yml` scans built backend/frontend images with Trivy before digest recording and signs pushed digests with cosign in addition to GitHub provenance attestation.
7. **🟢 Flyway applied migration edit guard added.** `db:migrations:applied-edit-check` is wired into CI and locally verified with `--base HEAD --json`.
8. **🟢 `cloudflared` healthcheck now probes readiness.** Compose cloudflared services run with `--metrics 0.0.0.0:2000` and the Docker healthcheck executes `cloudflared tunnel --metrics 127.0.0.1:2000 ready`, instead of `--version`.
9. **🔴 Cloudflare edge security (WAF/rate-limit/DNSSEC) is IaC-declared but live-apply-gated** on operator account-identity confirmation and the unresolved tunnel-vs-LB ADR — so it may not yet be live in prod. Resolve the ADR and apply.
10. **🔴 Dev auto-deploys with no approval gate** (intentional today, but worth a guard if dev ever shares data/secrets with prod).

---

## Source-of-truth files for this domain
`.github/workflows/{release-train,release-policy,release-rollback,build-images,reconcile,deploy-production,deploy-development,dr-drill,auto-promote,preview-env,finance-snapshot-ingest}.yml` · `launch/env/releases/*.json` · `launch/compose.yaml` · `launch/compose.prod.yaml` · `launch/env/infra/terraform/cloudflare-*.tf` · `services/App-Shell/platform/observability/*.ts` · `services/App-Shell/platform-ops/scripts/deploy/{provision-vps.sh,systemd/*}` · `launch/env/infra/helm/wa-aas-platform/values.yaml` · `.agents/knowledge-base/infra/monitoring/SIGNALS.md` · `.agents/knowledge-base/policies/linode-runtime-budget-and-tool-hosting.md` · `.agents/Scrolls/architecture/adrs/adr-2026-07-24-linode-runtime-budget-and-tool-hosting-policy.md` (local-only) · `.agents/reports/platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md` (local-only)
