# Guardrails — Security & Secrets

> **Part of the WA-AAS Guardrails reference (4 files).**
> 1. [ARCHITECTURE-AND-BOUNDARIES.md](./ARCHITECTURE-AND-BOUNDARIES.md) — layer/import boundaries, repo structure, ownership, blob/artifact guards
> 2. [CODE-QUALITY-AND-CI.md](./CODE-QUALITY-AND-CI.md) — lint, types, tests, QA orchestration, CI pipeline
> 3. **SECURITY-AND-SECRETS.md** ← you are here — secret scanning, SOPS, authz/RLS, SBOM, dependency vulns
> 4. [RELEASE-AND-RUNTIME-OPS.md](./RELEASE-AND-RUNTIME-OPS.md) — release train, deploy, rollback, DR, compose health, Cloudflare, observability
>
> Living reference with status. **Update the flag here when you change wiring.** Status legend (🟢 LIVE / 🟡 MANUAL / 🔴 GAP) defined in [ARCHITECTURE-AND-BOUNDARIES.md](./ARCHITECTURE-AND-BOUNDARIES.md#status-legend-used-in-all-4-files). Verified 2026-07-17.

## Cross-cutting facts

- **Local hook exists** — `.githooks/pre-commit` runs staged large-file, foreign-artifact,
  and secret hygiene checks. The current clone has `core.hooksPath=.githooks`; new clones
  must run `bun run hooks:install`.
- **`.env` (root, 12.8 KB) is NOT tracked** (gitignored). `.env.example → launch/.env.example` is tracked with placeholder values only. The secret scanner only sees tracked files, so `.env` content is never scanned.
- The CI **required-check gate is `.github/required-checks.json`** — a manifest. It only blocks merges if GitHub branch-protection/rulesets are configured to require those names (external to the repo).
- `security.yml` is no longer path-filtered for PRs/pushes; cheap security checks now run
  across app-code-only PRs too.

---

## Existing & wired (🟢 LIVE — runs in CI)

| Guardrail | Run / path | Protects | CI job (workflow) | Required? |
| --- | --- | --- | --- | --- |
| 🟢 **Secret regex scan** | `bun run security:secrets` → `scripts/quality/check-secret-hygiene.mjs` | 6 high-confidence patterns in tracked files (AWS `AKIA`, Google `AIza`, OpenAI `sk-`, GitHub `gh*_`, Slack `xox*`, PEM blocks) | "Secret hygiene" (`ci.yml`, PR+push) + "Secret Scan" (`security.yml`) | Yes |
| 🟢 **Gitleaks (full history)** | `gitleaks-action@v2.3.9` (SHA-pinned) | broad secret detection across git history | "Secret Scan" (`security.yml`) | Yes |
| 🟢 **Permission catalog** | `bun run security:permission-catalog` → `check-permission-catalog.mjs` | `authorization-policy.json` drives 58 required permission IDs, privileged defaults, and forbidden aliases; `permissions.yml` must define every required entry with descriptions and no dupes | "Permission Catalog" + "RBAC Control Plane" (`security.yml`) | Yes |
| 🟢 **Role bundle permissions** | `bun run security:role-bundles` → `check-role-bundle-permissions.mjs` | Validates all 14 declared organization, workspace, and agency bundles against runtime defaults and forbidden grants | "Role Bundle Permissions" + "RBAC Control Plane" (`security.yml`) | Yes |
| 🟢 **App/tool entitlement registry** | `bun run security:app-tool-entitlements` → `check-rbac-app-tool-entitlements.mjs` | Reproduces 12 apps, 125 tool placements, 120 source routes, shell-native routes, canonical aliases, owners, policy metadata, and known permissions | "RBAC Control Plane" (`security.yml`) | Yes |
| 🟢 **Backend endpoint access classification** | `bun run repo:run quality:endpoints` → `check-backend-sitemap.mjs --fail-on-drift --fail-on-unclassified` | Inventories both Kotlin controller roots, fails route drift, and rejects new unclassified endpoints plus unused or expired owner-tagged access decisions | "Endpoint Inventory" (`security.yml`) | Yes |
| 🟢 **Backend action inventory drift** | `bun run repo:run quality:backend-actions` → `check-backend-action-inventory.mjs` | Inventories non-controller service-command, workflow, webhook, background-job, service-run, and artifact source files; this is catalog drift proof, not complete permission or tenant-scope proof | "Backend Action Inventory" (`security.yml`) | Yes |
| 🟢 **Dependency Review** | `dependency-review-action@v4.6.0`, `fail-on-severity: high` | new/changed deps with known vulns/bad licenses on PRs | "Dependency Review" (`security.yml`, PR-only) | Yes |
| 🟢 **Bun Audit** | `bun audit --audit-level high` | known CVEs in JS/TS tree (`bun.lock`) | "Bun Audit" (`security.yml`) | Yes |
| 🟢 **Container image scan (Trivy)** | `trivy-action@v0.36.0`, CRITICAL/HIGH | CVEs in base images (postgres/nginx/redis/redpanda/minio) | "Container Image Scan" (`security.yml`) | Yes |
| 🟢 **CodeQL SAST** | `.github/workflows/codeql.yml`, `js-ts` + `java-kotlin` | static analysis (injection etc.) — **the one SAST that runs on ALL PRs regardless of path** | every PR + push + weekly cron | Yes (both langs) |
| 🟢 **SBOM generation** | `bun run security:sbom` → `generate-release-sbom.mjs` | SPDX-2.3 SBOM artifact (`wa-aas-release-bundle`, 7-day retention) | `ci.yml` (push only) | No |
| 🟢 **Gradle dep submission** | `gradle/actions/dependency-submission@v5` | feeds Java/Kotlin deps to GitHub Dependency Graph | `security.yml` (push) | No |
| 🟢 **Dependabot** | `.github/dependabot.yml` | weekly bumps: github-actions, bun, gradle (chat-gateway) | scheduled | n/a |
| 🟢 **RLS Policy Coverage** | `bun run security:rls` → `check-rls-policy-coverage.mjs` | Final tenant tables in authoritative Flyway and Projects Drizzle runtimes must have complete policies or a current owner-tagged exception; generated mirrors and desktop SQLite stay audit-visible outside the gate | "RLS Policy Coverage" (`security.yml`) | Yes |
| 🟢 **Identity Surface Guard** | `bun run security:identity-surface` | Static public-surface guard for `services/App-Shell/identity`; Bun import test skips if the re-export dependency is not resolvable in isolation | "Identity Surface Guard" (`security.yml`) | Yes |
| 🟢 **Canonical RBAC gate** | `bun run security:rbac` | Runs permission catalog, all role bundles, identity surface, app/tool entitlement inventory, and RLS coverage as one root contract | "RBAC Control Plane" (`security.yml`) | Yes |
| 🟢 **Role/app access matrix** | `bun run security:role-app-matrix` → `check-role-app-access-matrix.mjs` | Computes every default role bundle × every registry app through the shipped `canAccessRegistryApp`. Asserts no default bundle holds `platform.admin`/`app.tech.access`/`app.sandbox.access`, that Admin/Tech/Sandbox are unreachable, that agency bundles grant no app entry on their own, and (since 2026-08-03) that workspace `member`/`editor`/`viewer` cannot enter Finance or Legal. **Runs as its own `security.yml` step — it is NOT inside `security:rbac`.** | "RBAC Control Plane" (`security.yml`) | Yes |
| 🟢 **Encrypted Secrets Guard** | `secrets-guard.yml` | Checks committed `*.enc.env` files for SOPS markers/plaintext leaks | `secrets-guard.yml` | Yes |

---

## Existing but NOT enforced / advisory (🟡 MANUAL)

### 🟡 Encrypted-secrets / SOPS operationalization
- **Path:** `services/App-Shell/platform-ops/scripts/deploy/check-encrypted-secrets.sh`
- **What is live:** `secrets-guard.yml` is required and no longer path-filter dormant as a merge check.
- **What is still not live:** no real committed `*.enc.env` secrets exist in this checkout, `.sops.yaml` still uses placeholder/example age recipient material, and the decrypt/deploy path was not proven with real secrets. Local proof only says "No *.enc.env files to check."

### 🟡 SBOM diff (PR) — informational only
- **Path:** `.github/workflows/sbom-diff.yml` — diffs base vs head SBOM, posts a PR comment. Header notes "flip to a hard gate by adding `--fail-on-added`" — **currently never fails.**

---

## Gaps / what to complete (prioritized)

1. **🟢 Done — wire RLS coverage into CI.** `RLS Policy Coverage` is in `security.yml` and `required-checks.json`; current local proof passes for 496 final tenant-scoped tables across 262 authoritative SQL files with zero unapproved findings and 33 owner-tagged, dated exceptions.
2. **🟢 Done — broaden `security.yml`.** Path filters were removed, so app-code-only PRs run the security suite.
3. **🟢 Done — pre-commit secret hook.** `.githooks/pre-commit` runs staged secret hygiene alongside anti-bloat checks.
4. **🟢 Done — deepen secret patterns.** `.gitleaks.toml` adds custom high-entropy/Stripe/Twilio rules; `check-secret-hygiene.mjs` includes JWT, Stripe, and Twilio patterns. Local `security:secrets` passed.
5. **🟢 Done — Dependabot breadth.** Docker ecosystem and broader Gradle module coverage are in `.github/dependabot.yml`.
6. **🟢 Done — identity surface guard.** Static guard is required in CI; local static contract passed, while the Bun import test still skips when the dependency is not resolvable in isolation.
7. **🟡 Partial — SOPS.** Required encrypted-secrets check is live, but real SOPS recipients, real encrypted secret files, and decrypt-path proof remain open.
8. **🟢 Done — source-aware RLS coverage reconciliation (2026-07-17).** The old scanner treated every historical `CREATE TABLE` as a current table, mixed authoritative migrations with generated schema packs and SQLite, ignored migration order, and could collide qualified names. `rls-policy-analysis.mjs` now replays final schema and policy state for Chat Gateway Flyway, App Shell Flyway, and Projects Drizzle; keeps generated mirrors and Desktop SQLite audit-visible outside the gate; and validates exception owner, reason, and review date. V259 adds 79 direct-key policies. `security:rls` passes for 496 final tenant-scoped tables across 262 authoritative SQL files with zero unapproved findings and 33 approved exceptions. `tenant-isolation-runtime-proof.mjs` also passed against a disposable V263 database while connected as a separate restricted LOGIN role: same-tenant select/insert succeeded, all cross-tenant select/update/insert probes were denied, and fixtures/role were cleaned. **Still open:** 27 Projects Drizzle tables need journal/schema/snapshot reconciliation and native policies, four Finance child tables need parent-join policies, and two pre-auth identity exceptions need privilege review.
9. **🟡 Partial — broader vuln tooling.** Built app images are now scanned/signed in `build-images.yml`, but OSV/Snyk-style broader dependency tooling is not added.
10. **🟡 Partial — SBOM signing/enrichment.** Image signing/provenance improved, but SBOM itself still lacks license/provenance enrichment and signature.
11. **🟢 Done — authz source of truth.** `services/App-Shell/platform/app-registry/authorization-policy.json` is the canonical policy file for required permissions, privileged default patterns, forbidden defaults, and expected default role bundles. `check-permission-catalog.mjs` and `check-role-bundle-permissions.mjs` load it instead of embedding the expectation arrays; local `security:permission-catalog` and `security:role-bundles` passed.
12. **🟢 Done — unclassified endpoint failure.** The required `Endpoint Inventory` job now runs the root alias with `--fail-on-unclassified`. Current proof covers 432 controller annotations / 430 unique method-path routes with zero unclassified routes, zero unused access decisions, and zero expired reviews. Nine intentional non-session routes are owner-tagged and dated in `backend-endpoint-access-registry.json`. The separate 300-file backend-action inventory is current, but action-level permission and tenant-scope mapping remains open.

---

## Source-of-truth files for this domain
`scripts/quality/check-secret-hygiene.mjs` · `check-permission-catalog.mjs` · `check-role-bundle-permissions.mjs` · `apps/app-shell-app/platform-ops/scripts/quality/check-backend-sitemap.mjs` · `backend-endpoint-access.mjs` · `backend-endpoint-access-registry.json` · `check-backend-action-inventory.mjs` · `check-rls-policy-coverage.mjs` · `rls-policy-analysis.mjs` · `rls-policy-exceptions.json` · `.sops.yaml` · `.github/workflows/security.yml` · `codeql.yml` · `secrets-guard.yml` · `sbom-diff.yml` · `.github/dependabot.yml` · `.github/required-checks.json` · `services/App-Shell/platform/app-registry/permissions.yml` · `services/App-Shell/platform/app-registry/authorization-policy.json`
