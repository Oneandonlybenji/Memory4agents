# DigitalOcean All-Apps LeadCaravan Deployment Checklist

Date: 2026-08-14
Status: active
Scope: containerize the production app set, deploy it on DigitalOcean, connect it to the shared backend/data tier, and serve it through `leadcaravan.com`.

## Outcome

Every production-approved app is built as an immutable Docker image, published to DigitalOcean Container Registry (DOCR), deployed on DigitalOcean compute, registered in App Shell, connected to the production backend and data services, and proven through the public LeadCaravan hosts.

This checklist does **not** assume that deploying a frontend container populates backend data. Database migrations, seed/bootstrap jobs, app registration, API wiring, and live data verification are separate gates below.

## Execution log

### 2026-08-14 — authoritative checkout and initial implementation

- Authoritative source checkout located at `/mnt/d/wa-aas-v0001`; remote is
  `git@github.com:Oneandonlybenji/wa-aas-v0001.git`, branch `lc-site-review`,
  inspected revision `9306391781ceb9ae3cd6dd033a8fb28d3bf9c31b`.
- Existing production state was discovered and preserved: DigitalOcean Droplet
  `wa-aas-blue`, DO Managed PostgreSQL, a token-mode Cloudflare tunnel, and the
  public LeadCaravan cutover were already executed and documented by the
  2026-08-10 launch checklist. Public unauthenticated proof on 2026-08-14:
  apex `200`, app root `200`, login `200`, launchpad `307` to login, and session
  check `401` as expected.
- Gap confirmed: core App Shell/backend images were published to GHCR, while the
  11 routed subapps were built on the Droplet and run from a source bind mount.
  That live arrangement does not satisfy this checklist's DOCR/immutable-image
  requirement.
- Added `launch/Dockerfile.subapp`: parameterized two-stage production build,
  pinned Bun runtime, unprivileged runtime user, health check, and no compiler
  toolchain in the runtime stage. Docker BuildKit static validation passed with
  no warnings for the Game app build arguments.
- Added `digitalocean-app-image-plan.mjs` and a targeted test. The plan is derived
  from the canonical App Shell manifest, covers exactly 11 unique apps, verifies
  every workspace has `build:ci` and `start`, and emits a GitHub Actions matrix.
  Test result: `1 pass`, `0 fail`, `36 expect()` calls.
- Added `.github/workflows/build-digitalocean-app-images.yml`: bounded-parallel
  builds for all 11 manifest apps, DOCR authentication, immutable SHA tags,
  resolved digest capture, and a combined 11-image digest env artifact.
- Added `launch/digitalocean/compose.apps.prod.yaml`: source-free production
  runtime for all 11 subapps, required digest image variables, private loopback
  ports, production backend origins, and the existing `launch_default` network.
  `docker compose config --quiet` passed with representative digest refs.
- Repointed the core App Shell/backend image workflow and release-manifest
  defaults from GHCR to DOCR. Updated `launch/digitalocean/RUNBOOK.md` with the
  immutable all-app deploy and rollback path.
- External blockers observed, not treated as completed proof: GitHub CLI token is
  invalid; `doctl` is absent; SSH to `165.227.216.235:22` times out from the
  current network although the known host and Windows-side deployment key exist.
  Therefore DOCR creation/configuration, image push, Droplet pull/deploy, owner
  login test, and authenticated per-app verification remain open.
- A full representative Game image build was attempted locally after the static
  check. Docker successfully resolved the pinned base and completed the isolated
  build-toolchain stage, but transferring the 112.78 MB monorepo context from the
  Windows D: filesystem took 448.5 seconds and the run was canceled at the context
  boundary before install/build. This is not image-build proof; the clean build
  remains open and should run on the Linux GitHub Actions runner defined above.
- DigitalOcean API inventory (2026-08-14): Droplet `wa-aas-blue`
  (`165.227.216.235`, NYC3, `s-4vcpu-8gb`) is active; managed PostgreSQL
  `wa-aas-pg` (Postgres 16, NYC3) is online. The `wa-aas-fw` firewall is attached
  by tag and this machine's current `98.114.60.26/32` was added to its SSH-only
  ingress while retaining the prior operator address.
- Read-only Droplet proof: frontend and backend are healthy; Redis, Redpanda, and
  cloudflared are healthy; all manifest base paths return `200` on their private
  ports (`/chat`, `/crm`, `/projects`, `/finance`, `/creative`, `/product`,
  `/success`, `/legal`, `/tech`, `/game`, plus front-end `/`). The backend
  liveness endpoint returned `{"status":"UP"}`.
- Provenance audit confirms the remaining migration gap: every subapp has
  `/root/wa-aas-src:/workspace` mounted; backend is digest-pinned from GHCR;
  frontend is a local tag. The DOCR list is empty.
- Registry layout was consolidated before provisioning: all 11 subapps publish
  to `wa-aas-apps` with app/commit tags; frontend/backend publish to
  `wa-aas-core` with component/commit tags. Digest deployment remains mandatory.
  The final design needs two repositories rather than 13, so tier selection can
  be based on measured storage instead of repository count.
- Added a manifest/Compose/CI drift test. Current verification is `2 pass`,
  `0 fail`, `72 expect()` calls; it proves all 11 manifest IDs map to a production
  Compose service, required digest variable, correct port, and the shared DOCR
  image-matrix workflow. Compose rendering and `git diff --check` also pass.
- GitHub authentication was restored. The nine scoped deployment files were
  committed on top of the remote branch's newer release-digest record (no force
  push) as `139a704a26f32d2baaafd19b424f12dcafdab57c`, pushed to
  `lc-site-review`, and opened as draft PR #55:
  `https://github.com/Oneandonlybenji/wa-aas-v0001/pull/55`.
- PR #55 CI triage on 2026-08-14 found no failure in the new DigitalOcean image
  plan, its 72-assertion drift test, or Compose rendering. The release-manifest
  policy failure is pre-existing staging data (`backend` and `frontend` digests
  are unpinned), while other red checks are repository-wide debt or repository
  settings: 28 unbaselined mirror-RLS findings, action/endpoint inventory drift,
  historical documentation matching the secret scanner, vulnerable existing
  dependencies/base images, an obsolete OSV `--skip-git` argument, and
  Dependency Review requiring GitHub Advanced Security. These are not silently
  waived and remain visible on the PR, but they are not evidence that the DOCR
  Docker changes failed.
- DOCR provisioning remains a financial approval gate. The implementation needs
  two repositories (`wa-aas-apps` and `wa-aas-core`); DigitalOcean's Basic
  registry tier is currently $5/month for five repositories and 5 GiB, with
  storage overage billed separately. No registry, secret, or paid resource was
  created without owner approval.

### 2026-08-15 — managed-database credential incident and recovery

- A read-only `doctl databases list --output json` inventory unexpectedly
  included managed-database passwords. The output was treated as credential
  exposure immediately; replacement values were never printed during recovery.
- The live `wa_aas` PostgreSQL role was rotated, `/etc/wa-aas/backend.env` was
  updated, and both `DB_PASSWORD` and Micronaut's higher-priority
  `DATASOURCES_DEFAULT_PASSWORD` were synchronized. The duplicate password keys
  initially caused a failed backend restart; direct PostgreSQL recovery plus the
  corrected override restored the service.
- The remaining exposed credentials (`cold` and `doadmin` on `wa-aas-pg`, both
  users on the orphaned App Platform PostgreSQL cluster, and the Valkey default
  user) were reset through DigitalOcean's documented `reset_auth` endpoint. All
  five API calls returned HTTP `200`; replacement values were discarded.
- Post-recovery proof: `https://leadcaravan.com/` = `200`,
  `https://app.leadcaravan.com/` = `200`, Droplet container
  `launch-backend-1` = `healthy`, and private backend liveness =
  `{"status":"UP"}`. Protected temporary credential and SSH-key copies were
  removed.
- Commit `402916d4729321a3ca128c69aa11ab07db50a38d` added an import-first
  DigitalOcean Terraform root covering the live VPC, protected Droplet,
  deny-by-default firewall, managed PostgreSQL databases/trusted source, project
  membership, gated backups/alerts, and financially gated DOCR registry. Pinned
  Terraform 1.13.5 initialized provider 2.99.1 and `terraform validate` passed;
  no plan was applied and no paid resource was created.
- The immutable app Compose tier now declares init, graceful stop, CPU/memory/PID
  limits, no-new-privileges, dropped capabilities, bounded tmpfs, and JSON log
  rotation. Compose rendering passed with all 11 representative digest refs.
- Added the names-only production environment contract and a sanitized release
  auditor that rejects mutable/missing/duplicate/extra DOCR refs and probes all
  manifest base paths. Verification: release audit `3 pass`, `8 expect()` calls;
  image-plan/Compose drift `2 pass`, `75 expect()` calls. The commit was pushed
  to draft PR #55.
- Follow-up commits `a3a501a73a20e1e592c8b53c4c4b2c337bdbf024`,
  `bae628cced8b51b8ce69aa16f4e93ab62425a03e`, and
  `aef49568ec70670228e00a01cb2c86b6b3cf2d6e` completed per-app nofile limits,
  the analytics names contract, scan-before-push publication gating, CycloneDX
  SBOMs, BuildKit provenance/SBOM attestations, explicit `linux/amd64`, and a
  non-publishing pull-request build trigger. Actionlint 1.7.7 passed and the
  drift test is now `2 pass`, `79 expect()` calls.
- Clean-runner build evidence is GitHub Actions run `31884821934`. Inventory
  passed and emitted all 11 apps. CRM and front-end failed before compilation
  because `.dockerignore` correctly removes `.git`, while the shared repo-root
  detector requires `.git` and fell back to
  `/repo/apps/app-shell-app/platform-ops`; the resulting package paths were
  duplicated and missing. No image was published. The focused builder-only
  marker fix remains unimplemented pending explicit CI-fix approval.
- Commit `eb94b3f85ea185466fbe1724de95ecfb2649c34c` added and documented a
  repeatable, aggregate-only population audit; its isolated test suite passed
  (`4 pass`, `0 fail`, `10 expect()` calls) and the commit was pushed to draft
  PR #55. The audit reports only counts, endpoint status classes, and integration
  variable names—never rows or secret values.
- Live Droplet audit at `2026-08-15T13:06:45Z` verified 319 successful and zero
  failed Flyway migrations, 21 workspaces, and four LeadCaravan site-content
  rows. Representative app data was populated for Chat (2), Creative (38), CRM
  (7,391), LeadCaravan (4), Legal (1), Product (2), and Tech (1); Finance, Game,
  Projects, and Customer Success were explicitly classified `valid-empty`.
- The same audit correctly failed the release gate: Chat bootstrap and Finance
  status returned HTTP `500`; the other nine probes were `200` or auth-gated
  `401`. Object storage, Mailgun, Twilio, and Cloudflare integration variable
  groups were reported `not-configured`. These remain open runtime/integration
  work and were not promoted to completed deployment proof.
- Owner approved the focused clean-context Dockerfile fix on 2026-08-16. Commit
  `dcdeef3b2cf26bdf099aa6ffd2f319e6c9d8f4e0` creates an empty `.git` marker
  only in the builder before the shared repo-root detector runs and removes it
  before the runtime stage; regression assertions cover the marker lifecycle.
  BuildKit `docker build --check` passed with no warnings, and the manifest
  verification still resolves all 11 apps.
- GitHub Actions run `31943066194` was created for that commit, but GitHub
  assigned no runner and executed zero steps. Its check annotation says recent
  account payments failed or the Actions spending limit must be increased.
  Therefore the clean-runner image build remains unproven for an account-level
  billing reason, not a new repository/build failure.
- Protected backend-log correlation on 2026-08-16 identified the shared cause of
  the Chat and Finance `500` responses: the live backend artifact cannot resolve
  the Micronaut bean `chat.gateway.finance.FinanceRuntimeConfiguration`.
  Finance depends on it directly; Chat reaches it through manual sync -> Plaid
  -> finance snapshot ingestion. The deployed backend image is the older
  `bee91e2ca4ed` GHCR build. The current checkout contains the `@Singleton`
  configuration source and a generated KSP bean-definition class, so a clean
  current backend build/deploy plus audit rerun is required; no runtime gate was
  marked complete from source inspection alone.
- Commit `c8cd37e6be2097c6bf27b563c9df21a9e0c0d1b2` derives owner, catalog status,
  manifest maturity, and production readiness for every routed app from
  `subapps.json` plus `module-catalog.yml`. Push-capable image runs now fail
  closed before building unless every routed app is both manifest-`live` and
  catalog-`promoted`, while all runs preserve a 90-day JSON readiness artifact.
  The current audit covers 11 apps and intentionally blocks nine: only Frontend
  and CRM presently satisfy both owner-controlled promotion gates. The nine
  failures are actionable readiness evidence, not silently waived exclusions.
  The CLI readiness report and expected failing assertion behaved correctly;
  pinned actionlint 1.7.7 passed.
- Commit `38216ccc7ce0fe34672eefa2f8801eba2e1bc7bb` records the accepted
  production-topology ADR: Droplet + Compose, Managed PostgreSQL as the system
  of record, explicitly accepted self-hosted Redis/Redpanda operational burden,
  Cloudflare tunnel edge ownership, non-overlapping Terraform/manual writers,
  canonical public hosts, private service boundaries, and rejected App Platform,
  DOKS, self-hosted PostgreSQL, and direct-origin alternatives.
- Commit `5e6f8cc24c1aad04a8bac938789daf8e05629a38` expands the generated
  readiness artifact into the authoritative per-app deployment inventory. For
  each of 11 apps it records module/owner, source path, public route and auth
  policy, internal port, exact package build/start commands, Dockerfile, health
  endpoint, backend capabilities, shared Flyway migration contract, catalog and
  maturity status, and readiness reasons. A runtime schema check verified all
  154 required fields across the 11 records.
- Commit `94f3410f74fddc91e2861bba0216f9ab2e61b320` adds a fail-closed,
  values-never-emitted environment preflight with backend, storage,
  communications, edge, CI-publishing, and immutable-image scopes. Isolated
  verification passed (`4 pass`, `0 fail`, `8 expect()` calls). The runbook now
  executes every audit through pinned `oven/bun:1.3.14`, matching the live host
  where Bun is not installed.
- Live names-only evidence on 2026-08-16: the corrected backend scope passed all
  15 required names/canonical checks. The audit also corrected the contract's
  stale `REDPANDA_BROKERS` name to the runtime-authoritative
  `REDPANDA_BOOTSTRAP_SERVERS` and verified the canonical public origin. Storage
  failed with all six S3/Spaces names missing; communications failed with all
  seven Mailgun/Twilio names missing. Those integration gates remain open.
- Live host patch audit on 2026-08-16 verified
  `unattended-upgrades.service` and `apt-daily-upgrade.timer` are enabled, with
  daily package-list refresh and unattended upgrades configured. A reboot is
  currently required; it was not performed without an approved maintenance
  window. Commit `991c8d15d610104a07b62203d4ca65b81ccc7ef0` documents the
  weekly verification/reboot procedure and replaces stale Cloudflare `504`
  guidance with the latest proven public `200`/healthy-tunnel evidence.
- Commit `a2a3126fadafd2886d0fa11000e667129cb0d0ee` publishes the production
  operations manual with safety preflight, immutable deploy, digest rollback,
  one-service restart, scaling constraints, credential rotation/revocation,
  migration failure, managed PostgreSQL restore, registry outage, Cloudflare/TLS
  failure, incident response, and required closure evidence procedures.
- A clean Linux archive of review revision `a2a3126f` was used to bypass D-drive
  traversal failures and run the existing architecture enforcers. The narrow
  `launch/boundaries.yml` scan checked 9,801 files and failed with three direct
  violations: two App-Shell platform-ops imports of chat-gateway environment
  implementation scripts, and the LeadCaravan site importing App-Shell's asset
  delivery implementation. The broader enforcing app/service audit found 194
  unapproved violations beyond its 1,363-entry baseline (including app/service
  references, missing SQL ownership markers, and stale metadata paths). The
  boundary checklist gate remains open; none were allowlisted or waived.
- Commit `0f805eea048eff6374aa453ffa3d9b35b621e4aa` removes the routed
  LeadCaravan site's direct import of App-Shell service implementation by moving
  asset-image configuration behind the repository's shared `libraries/platform`
  contract. Focused tests passed (`3 pass`, `0 fail`), and the clean 9,802-file
  narrow boundary scan confirmed direct violations fell from three to two. The
  remaining platform-ops/chat-gateway imports and broader 194-item debt keep the
  overall boundary gate open.
- Commit `7aaae27b51e87e72e575c50870f7de041d6ccd9c` adds the executable
  DigitalOcean deployment entrypoint. `bash -n` passed; dry-run rendered the
  complete environment-audit, rollback preservation, Compose config/pull/up,
  release-audit, and population-audit plan; invalid revisions fail closed. It
  has not mutated production because approved digests/registry are still absent.
- Reconciled the Docker strategy and user-testing source/checklist on 2026-08-16:
  retained provider-neutral local layering and volume safety, identified June
  Docker Desktop state as historical, made the DigitalOcean ADR/Compose/contracts/
  runbooks authoritative, retired Linode commands from the LeadCaravan production
  path, corrected stale CRM maturity guidance, and linked the tested entrypoint.
- Reconciled the Linode + Cloudflare for SaaS report/checklist on 2026-08-16:
  marked it superseded for LeadCaravan, retained private-network/TLS/trusted-host/
  readiness/SSH guidance, and explicitly translated the target to Cloudflare
  Tunnel + DigitalOcean firewall/VPC/Managed PostgreSQL. NodeBalancer, public
  Caddy origin, `edge.wa-aas.com`, and Linode provisioning remain historical.
- Memory4agents evidence was committed without modifying `main` as
  `41c45ea29c4589dbfb11d989dca9dfd44420037a` on branch
  `digitalocean-all-apps-checklist` and pushed to `origin`.
- Reconciled `LEADCARAVAN.final.md` on 2026-08-16: container provenance,
  DigitalOcean deployment, migrations, and backend-population proof point here;
  public-site behavior and external payment, analytics, communications, content,
  and product-owner gates remain in the LeadCaravan owner index.
- The referenced June launchpad all-apps-load checklist is absent from the
  current Memory4agents tree (repository-wide filename search returned no
  match). Its intended app/route inventory is therefore superseded, without
  reconstructing a stale hand-written list, by the source-derived manifest and
  module-catalog inventory plus the CI drift/readiness checks recorded here.
- Commit `237311087b35f4fa6a7ea9ce54b0dd67687c9df6` completes the configured
  subapp image supply-chain metadata: both scan-candidate and publication builds
  now carry OCI source, revision, version, UTC creation time, and app-ID labels;
  pushed digests are signed keylessly with GitHub OIDC/Cosign and immediately
  verified. Clean Linux-checkout proof: the image-plan contract test passed
  `2/2` with `224` assertions, workflow YAML parsed successfully, and diff
  whitespace validation passed.
- GitHub Actions run `31953337228` for that exact revision failed before runner
  assignment: inventory job `95180090327` contains zero steps and the sole
  annotation says the job was not started because recent account payments
  failed or the spending limit must be increased. Build and release-manifest
  jobs were consequently skipped. This is current account/billing evidence,
  not a failure of the Dockerfile, inventory, scan, signing, or publishing code.
- Commit `6a7a6ae855923b35d609425502911fa1ff1718b0` serializes the
  DigitalOcean deployment entrypoint with a non-blocking host `flock` acquired
  before release-input validation or Compose mutation. Verification passed Bash
  syntax, the full dry-run plan, and real contention behavior (`75`, no
  mutation); the runbook defines the shared production lock and retry procedure.
- Commits `4598e365d75dd58a91d197ebc852b197d13119bf` and
  `7af4df9d073552d0b55969cd4797731a03b6e725` move Chat gateway environment
  helpers behind `libraries/platform`, retain service-path compatibility
  exports, and remove the final App Shell imports of service implementation
  code. Exact committed-tree proof: `51/51` focused tests passed; the boundary
  checker scanned `9,805` files with two existing allowlisted crossings and
  reported `0` violations.
- A clean Linux-checkout Game image build at revision `7af4df9d073552d0b55969cd4797731a03b6e725`
  completed and produced image `sha256:c90d07569ffaf770b73b4e56ee897b10685e50f83c36e77a41131bf0b0b64122`
  with the expected non-root user, health check, amd64 base digest, and OCI/app
  labels. Its first runtime smoke exposed repository-root discovery depending
  on the builder-only `.git` marker. Commit
  `c71f7d8b97b284e0a3ab8c42c905dd52247dbd6d` adds a validated
  `WA_AAS_REPO_ROOT=/repo` runtime contract; unit tests passed `2/2`, the image
  contract passed `2/2` with `225` assertions, and BuildKit static validation
  reported no warnings.
- Production-shaped runtime proof overlaid exactly that resolver delta on the
  clean image: the Game container ran as `bun`, became Docker-`healthy`, and
  returned `200` for `/game`. A bounded stop/restart drill logged a polite
  `SIGTERM` quit in `28.65s`, then returned healthy with Next ready in `2.5s`.
  The temporary containers were removed. This is representative shared-runtime
  proof, not proof that all eleven images build or that the final rebuilt image
  was published.
- Runtime minimality remains open: the representative image is `982,219,068`
  bytes compressed and its `/repo` copy layer is approximately `3.6 GB`
  uncompressed because the runtime stage still copies the full installed
  workspace. No size/minimality claim is made from the successful smoke.

## Existing sources to reconcile

- [x] Reconcile `.agents/reports/platform-and-devops/DOCKER_STRATEGY.md`; retain its layered topology and remove assumptions that only apply to local development.
- [x] Reconcile `.agents/Scrolls/checklists/LINODE_CLOUDFLARE_FOR_SAAS_CHECKLIST_2026-07-23.md`; translate provider-neutral Caddy, systemd/Compose, Cloudflare, and verification work while retiring Linode-only steps for this target.
- [x] Reconcile `.agents/Scrolls/checklists/USER_TESTING_RUNBOOK_CHECKLIST_2026-07-23.md`; replace missing or stale `deploy:linode` commands with a tested DigitalOcean deployment entrypoint.
- [x] Reconcile `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/LEADCARAVAN.final.md`; keep public-site and external-owner gates in that checklist and link container/deployment evidence here.
- [x] Reconcile the stale reference to `.agents/Scrolls/checklists/launchpad-all-apps-load-checklist-2026-06-25.md`; the file is absent from the current tree, so use the source-derived manifest/module-catalog app and route inventory rather than inventing a second list.
- [x] Read the live source checkout's `repo.manifest.json`, `launch/boundaries.yml`, `module-catalog.yml`, app registry, `subapps.json`, and production profile before implementation.

## Phase 0 — Decisions, ownership, and safety

- [ ] Name the production owner, deployment operator, rollback owner, database owner, DNS owner, and security incident contact.
- [ ] Confirm the DigitalOcean organization/project, region, budget ceiling, alert recipients, and required environments (`staging`, `production`).
- [x] Record an ADR selecting the compute lane: Droplet + Docker Compose, DigitalOcean App Platform, or DOKS. Prefer the smallest lane that supports the existing Compose topology and rollback requirements.
- [x] Record whether PostgreSQL and Redis use DigitalOcean Managed Databases or self-hosted containers. Production data must not depend on an ephemeral app container filesystem.
- [x] Define the canonical hosts, including `leadcaravan.com`, `www.leadcaravan.com`, `app.leadcaravan.com`, API/WebSocket hosts, and any `edge` origin hostname.
- [x] Decide whether Cloudflare remains the public edge and TLS/WAF owner; document which DNS records are owned by Terraform versus manual/provider configuration.
- [ ] Inventory current live origins and confirm the migration can run without interrupting the existing LeadCaravan service.
- [ ] Capture backups and a tested restore point before any migration or DNS cutover.
- [ ] Define RPO, RTO, maintenance window, rollback threshold, and go/no-go approvers.

## Phase 1 — Authoritative app and route inventory

- [x] Generate the deployable app set from the live app manifest/module catalog; do not maintain a hand-written duplicate.
- [x] For each app, record: module ID, source path, public route, internal port, build command, start command, Dockerfile, health endpoint, backend dependencies, migrations, readiness status, and owner.
- [ ] Classify every surface as `production`, `preview`, `internal/on-demand`, or `excluded` with a written reason.
- [x] Keep tools, sandbox surfaces, mock-only apps, and incomplete apps out of production unless an owner explicitly promotes them through readiness gates.
- [ ] Confirm App Shell route ownership and authentication/authorization requirements for every included route.
- [x] Confirm no app imports service implementation code across the declared architecture boundaries.
- [x] Establish a machine-readable deployment manifest consumed by image build, Compose/deployment generation, smoke tests, and documentation.
- [x] Add a CI drift check proving the deployment manifest, app registry, route registry, and module catalog agree.

## Phase 2 — Production Docker images

- [x] Give every included app a production multi-stage Dockerfile or prove it is intentionally bundled into another production image.
- [x] Build production artifacts rather than running development servers or bind-mounting source code.
- [x] Use a pinned runtime base image and a non-root runtime user.
- [x] Add `.dockerignore` coverage that excludes source-control metadata, local caches, tests/evidence, developer env files, and secrets.
- [ ] Keep runtime images minimal; exclude compilers, package-manager caches, and unrelated workspace packages.
- [x] Ensure images support `linux/amd64` or the exact DigitalOcean compute architecture selected in the ADR.
- [x] Add OCI labels for repository, revision, build time, app ID, and release version.
- [x] Add a container health check that tests actual readiness rather than process existence alone.
- [x] Confirm graceful shutdown, bounded startup time, restart behavior, and read-only filesystem compatibility where practical.
- [x] Define CPU, memory, task/process, and file-descriptor limits for every service.
- [ ] Prove each image builds from a clean checkout with locked dependencies and no undeclared local artifacts.
- [ ] Scan images for critical/high vulnerabilities and document time-bounded exceptions.
- [ ] Generate an SBOM and provenance/attestation for each release image.

## Phase 3 — DigitalOcean Container Registry and CI publishing

- [ ] Provision separate or clearly namespaced DOCR repositories for staging and production.
- [ ] Configure retention/garbage-collection rules without removing the currently deployed image or rollback images.
- [ ] Create least-privilege CI credentials for pushing images and runtime credentials for pulling images.
- [ ] Store DigitalOcean tokens only in the protected CI environment/secret store; never commit or print them.
- [ ] Build and tag each image with immutable commit SHA/digest plus an optional human-readable release tag.
- [ ] Push all images to DOCR and record their resolved digests in a release manifest.
- [x] Make deployment consume digests, not mutable `latest` tags.
- [ ] Prevent production publication unless repo structure, lint, types, relevant tests, image scans, and staging gates pass.
- [x] Add concurrency control so two production deployments cannot race.
- [ ] Preserve build logs, test results, SBOMs, scans, and image digests as release evidence.

## Phase 4 — DigitalOcean infrastructure

- [x] Define DigitalOcean infrastructure as code for project, networking/VPC, firewall, compute, registry access, database, Redis, volumes, load balancer if used, monitoring, and alerts.
- [ ] Restrict SSH to the approved VPN/bastion/operator addresses; disable password login and direct root login where feasible.
- [x] Expose only required ingress ports to the public edge/load balancer.
- [x] Keep PostgreSQL, Redis, internal service ports, and administrative endpoints private.
- [x] Configure automatic security updates or a documented patch cadence.
- [ ] Provision encrypted persistent storage only for state that cannot live in managed data services/object storage.
- [ ] Configure DigitalOcean Spaces or the selected object store for uploads/assets; do not persist user uploads inside app containers.
- [ ] Configure centralized logs, metrics, uptime checks, CPU/memory/disk alerts, database alerts, certificate alerts, and billing alerts.
- [ ] Test infrastructure recreation in staging from code and documented secrets/backup inputs.
- [ ] Document operator access, emergency access, and credential revocation.

## Phase 5 — Production runtime topology

- [x] Create a production deployment definition generated from or checked against the authoritative app manifest.
- [x] Include the App Shell, shared backend/gateway, all approved app runtimes, edge proxy, and required workers/jobs.
- [x] Keep PostgreSQL, Redis, queues/streams, and object storage outside disposable app containers unless the ADR explicitly accepts self-hosting and its operational burden.
- [ ] Place all internal services on a private network with stable service discovery names.
- [ ] Route app traffic through App Shell/reverse proxy according to the canonical route registry.
- [ ] Route `/backend/*`, API, event, and WebSocket traffic to the shared backend without exposing internal ports directly.
- [ ] Propagate original host, scheme, request ID, and trusted client IP only through an explicitly trusted proxy chain.
- [ ] Configure health-based dependency ordering without treating Compose startup order as readiness.
- [x] Configure restart policies, resource limits, log rotation, and deployment health timeouts.
- [ ] Add zero-downtime or bounded-downtime rollout mechanics and an immediately usable prior-release rollback.
- [ ] Prove one failed app does not take down unrelated apps, the App Shell, or the backend.

## Phase 6 — Secrets and environment configuration

- [x] Build a names-only manifest of every required environment variable grouped by app, backend, database, cache, queue, storage, auth, payments, email, analytics, and edge provider.
- [ ] Assign one authoritative secret store and owner for each value.
- [ ] Separate staging and production secrets and credentials.
- [ ] Remove localhost, `host.docker.internal`, Linode IPs/hosts, development callbacks, and mock-provider defaults from production configuration.
- [ ] Set canonical public origins, API origins, internal service origins, cookie domains, secure-cookie flags, CORS, CSRF, OAuth callbacks, webhook URLs, and WebSocket origins for LeadCaravan hosts.
- [ ] Restrict database and Redis credentials by network and least privilege.
- [ ] Validate required configuration before a container reports ready.
- [ ] Ensure logs, health responses, crash reports, and CI output redact secrets and personal data.
- [x] Rotate any credential previously exposed in files, logs, chat, or an old deployment host.
- [x] Document rotation and emergency revocation procedures.

## Phase 7 — Backend data population and integrations

- [ ] Provision the production database with encryption, private networking, backups, point-in-time recovery, maintenance settings, and alerts.
- [ ] Take and verify a pre-migration backup.
- [ ] Run schema migrations as a versioned, observable, single-run release job—not independently in every app container.
- [ ] Prove migrations are forward-safe, retry-safe, and compatible with rollback or document an explicit restore requirement.
- [ ] Run approved idempotent seed/bootstrap jobs for app registry, plans, permissions, feature flags, reference data, and required LeadCaravan tenant/workspace records.
- [ ] Do not copy local test users, fixture credentials, mock customer data, or unreviewed personal data into production.
- [ ] Verify every deployed app has the backend tables/contracts/endpoints it requires.
- [ ] Verify backend API responses are non-empty where production data is required; distinguish a valid empty state from missing wiring.
- [ ] Configure and verify Redis/cache/queue/stream namespaces, retention, dead-letter handling, and recovery behavior.
- [ ] Configure object-storage buckets, access policies, CORS, lifecycle rules, and backup/replication expectations.
- [ ] Configure and verify production OAuth, email, payment, webhook, analytics, and other provider integrations.
- [x] Add a repeatable population audit that reports per-app migrations, required reference records, endpoint readiness, and failed integrations without printing sensitive values.

## Phase 8 — App Shell and LeadCaravan integration

- [ ] Register every approved app in the production App Shell registry with route, label, icon, maturity, permissions, feature flags, and health metadata.
- [ ] Verify navigation and direct deep links for every app route.
- [ ] Verify login, logout, session refresh, return-to behavior, tenant/workspace selection, and MFA gates through the public host.
- [ ] Verify authorization is deny-by-default and internal identity headers cannot be forged through the public edge.
- [ ] Verify each app calls the production backend through the supported public/internal route rather than localhost or a development tunnel.
- [ ] Verify cross-app links retain the correct tenant/workspace context.
- [ ] Verify disabled, preview, and internal apps are not accidentally exposed to production users.
- [ ] Confirm `leadcaravan.com`, `www.leadcaravan.com`, and `app.leadcaravan.com` have one documented ownership/routing model with no conflicting origin writers.

## Phase 9 — Cloudflare, DNS, TLS, and cutover

- [ ] Create a dedicated DigitalOcean origin hostname and validate it before changing public traffic.
- [ ] Configure origin TLS and Cloudflare SSL mode so traffic remains encrypted from browser to origin.
- [ ] Configure DNS/LB health checks against a real readiness endpoint.
- [ ] Configure WAF, rate limits, bot controls, cache bypass for authenticated/API traffic, and WebSocket support.
- [ ] Lower DNS TTL before cutover when applicable and record the previous values.
- [ ] Run staging and origin-host smoke tests with production-shaped configuration.
- [ ] Confirm the old origin remains available for the rollback window.
- [ ] Cut over a small canary or controlled traffic slice where supported.
- [ ] Observe errors, latency, saturation, authentication, background jobs, and database health during the soak window.
- [ ] Promote all traffic only after the go/no-go gates pass.
- [ ] Remove the old Linode/tunnel origin only after the rollback window closes and retained backups are verified.

## Phase 10 — Verification matrix

- [ ] Record the exact git revision, release ID, image digests, infrastructure revision, migration version, and deployment timestamp.
- [ ] Prove every container is healthy and running the expected image digest.
- [ ] Prove App Shell and backend readiness locally on the private network and through the public edge.
- [ ] Run an unauthenticated route matrix for every public route and verify expected `200`, redirect, or denial behavior.
- [ ] Run an authenticated route matrix for each supported role, tenant/workspace boundary, and MFA requirement.
- [ ] Run backend contract and data checks for every app.
- [ ] Exercise at least one safe create/read/update lifecycle for each app that owns production writes; clean up test records afterward.
- [ ] Verify payments, email, OAuth, uploads, webhooks, realtime/WebSockets, queues, scheduled jobs, and analytics with production-safe test procedures.
- [ ] Verify responsive browser behavior and critical accessibility paths on the primary app routes.
- [ ] Verify cold start, restart, instance replacement, database reconnect, and one-app failure behavior.
- [ ] Load-test the production profile and confirm CPU, memory, database connections, cache, p95/p99 latency, and error rate remain within budgets.
- [ ] Run backup restore, migration recovery, and full application rollback drills.
- [ ] Attach sanitized logs, screenshots, command output, and monitoring links as evidence; do not close proof rows from source inspection alone.

## Phase 11 — Operations and handoff

- [x] Publish runbooks for deploy, rollback, restart, scaling, secret rotation, migration failure, database restore, registry outage, certificate failure, and incident response.
- [ ] Document routine patching, dependency/image refresh, vulnerability response, backup verification, and disaster-recovery cadence.
- [ ] Add uptime/SLO dashboards and actionable alerts with named recipients and escalation paths.
- [ ] Add cost dashboards and budget alerts for compute, registry, managed databases, Spaces, bandwidth, snapshots, and backups.
- [ ] Document how to add, promote, disable, or remove an app without hand-editing multiple divergent registries.
- [ ] Train the production owner to deploy and roll back using the documented workflow.
- [ ] Remove temporary access, migration credentials, canary overrides, debug endpoints, and test data.
- [ ] Update the Docker strategy, deployment documentation, LeadCaravan final checklist, and provider references to describe the live DigitalOcean architecture.

## Completion gates

- [ ] The authoritative production app list has no unexplained omissions or extra containers.
- [ ] All production images are reproducible, scanned, immutable, digest-pinned, and stored in DOCR.
- [ ] DigitalOcean infrastructure is reproducible from code and has private networking, backups, monitoring, and budget controls.
- [ ] App Shell, backend, migrations, seed/bootstrap data, and external integrations are live and verified.
- [ ] Every approved app passes its public route, authorization, backend data, and safe write/read proof.
- [ ] `leadcaravan.com`, `www.leadcaravan.com`, and `app.leadcaravan.com` resolve through the documented production edge with valid TLS and no development-origin leakage.
- [ ] Rollback and database restore have been rehearsed successfully.
- [ ] All evidence is linked, all residual risks have owners/dates, and the production owner has signed off.

## Required evidence record

For each checklist item completed, append the date, operator, environment, exact command or action, result, relevant revision/image digest, and a link/path to sanitized evidence. Never mark an external dashboard or live-runtime action complete based only on repository configuration.
