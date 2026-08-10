# WA-AAS — CTO Repo Assessment

> **Date:** 2026-06-12
> **Branch reviewed:** `cleanup/app-shell-structure`
> **Method:** Five parallel read-only deep-dives — architecture & boundaries, CI/quality/testing, security & secrets, ops/runtime/deployment, DX/docs/design system — synthesized into a single briefing. Findings are evidence-based (file paths / live `docker ps`), not vibes.
> **Checklist map:** [CTO assessment checklist map](../../Scrolls/archive/checklists/cto-assessment-checklist-map.md)

---

## One-line verdict

Engineering *discipline on paper* is well above what's typical for a team this size — strong CI governance, supply-chain security, and a thoughtful GitOps release design. But there's a **dangerous gap between the designed system and the running system**, and the docs/architecture metadata have drifted enough that they can't be trusted without verifying against the filesystem.

---

## ✅ What we're doing well

### 1. Security & supply chain — genuinely strong, exceeds its own docs
Defense-in-depth that actually runs:
- Regex secret scanner (verified passing) + Gitleaks full-history + pre-commit hook + SOPS guard, all as required checks.
- CodeQL (JS/TS **and** Kotlin), OSV, Bun Audit, Dependency Review, Trivy container scans, Dependabot across 4 ecosystems, `frozenLockfile=true`, SHA-pinned actions.
- **No real committed secrets found.**
- Authz is centralized and machine-checked (`authorization-policy.json`, 954 tenant tables verified for row-level security).

### 2. CI/CD topology — mature and coherent, not sprawl
The 24 workflows are deliberately tiered:
- **PR:** changed lint/typecheck/build + offline smoke.
- **main:** full test + release build artifact.
- **deploys:** `workflow_run`-chained off that single artifact (no duplicate build).
- Blue/green release train with manifest-driven desired state, 30-min drift reconciliation, seconds-long edge-flip rollback, weekly DR drill, explicit break-glass prod deploy, and a 17-item required-checks manifest.
- The 7 Gemini workflows are real (Google's official AI-reviewer suite), not cruft.

### 3. Tests are real where they exist; hygiene is clean
- 612 genuine test files with healthy assertion density — no stubs/skips.
- The 1.9GB of third-party demos was just untracked; only 3 tracked files exceed 1MB (all legit SQL packs); `check:large-files` guard now blocks regressions.
- Design tokens are disciplined (0 raw colors across 13 app groups).

### 4. Boundaries are enforced, not just documented
`apps ↛ services` is live in CI via real checker scripts, with a baseline mechanism that makes violations *visible and tracked* rather than silent.

Preservation checklist:
- [CTO assessment strengths preservation](../../Scrolls/checklists/cto-assessment-strengths-preservation-checklist.md)

---

## ⚠️ What needs improvement (ranked by leverage)

### 🔴 1. The running production ≠ the designed production — #1 risk
The elegant blue/green train describes a Linode/systemd/Caddy topology that **is not what's serving traffic today.** What's actually live (confirmed via `docker ps`):
- **wa-aas.com runs on unsupervised HOST Next.js processes + a hand-run `socat` bridge** — because the front-end app has absolute symlinks into a sibling checkout and *cannot* run containerized. **It does not survive a reboot** (must be manually re-run via `.agents/reports/scripts-and-tools/serve-wa-aas-host.sh`).
- **yoursolarinfo.com and leadcaravan run as orphan containers with no compose project** — not in version-controlled infra. A stray `docker compose down --remove-orphans` silently takes down customer sites.
- The local backend (`wa-aas-backend-run`) is also hand-started; `compose.yaml` is a self-labeled "best-effort reconstruction" with a broken backend scaffold (JVM service on a Bun image).

**Highest-leverage fix:** codify the live serving topology into supervised, version-controlled infra (systemd/compose), and fix the symlink issue blocking containerization.

Checklist: [Move 1 — Live serving topology](../../Scrolls/checklists/cto-move-1-live-serving-topology-checklist.md)

### 🔴 2. No real observability or paging
`SIGNALS.md` is explicit: no metrics backend, no alert routing, no SLO enforcement. Observability exists only as TypeScript *catalogs* (alert IDs as constants). The SLO freeze gates protecting the release train are flagged **off**. **You'd learn about an outage from a customer, not a page.**

Checklists:
- [Move 2 — Observability and paging](../../Scrolls/checklists/cto-move-2-observability-paging-checklist.md)
- [Move 6 — Operationalize observability](../../Scrolls/checklists/cto-move-6-operationalize-observability-checklist.md)
- [Move 7 — SLO and error-budget freeze](../../Scrolls/checklists/cto-move-7-slo-error-budget-freeze-checklist.md)

### 🟡 3. Quality gates are softer than they look
- Coverage gate is a **1% placeholder** (`--min-lines 1`) and isn't wired into CI at all.
- **Frontend type-checking is non-strict** (`tsconfig.frontend.base.json`: `strict: false`, `noImplicitAny: false`) across all Next apps (~154 files using `any`). Biome boundary rules are `warn`-level, not error.
- **8 of 11 backend services have zero tests** — coverage concentrates in frontend apps.

Checklists:
- [Move 4 — Coverage and frontend strictness](../../Scrolls/checklists/cto-move-4-quality-gates-strictness-checklist.md)
- [Move 9 — Boundary rules enforcement](../../Scrolls/checklists/cto-move-9-boundary-rules-enforcement-checklist.md)
- [Move 10 — Backend service tests](../../Scrolls/checklists/cto-move-10-backend-service-tests-checklist.md)

### 🟡 4. Architecture metadata has drifted from reality
- `repo.manifest.json` declares 10 layers; only 4 exist.
- `module-catalog.yml` points the front-end at a phantom `projects/wa-aas` path (actual: `apps/customer-success/Active/wa-aas`).
- 3 of 4 `boundaries.yml` rules target folders that don't exist (decorative).
- Sandbox consolidation left a **405-violation baseline** of inter-app `@sandbox` coupling.
- A future engineer will trust the wrong source-of-truth file.

Checklists:
- [Move 5 — Docs and metadata reconciliation](../../Scrolls/checklists/cto-move-5-docs-metadata-reconciliation-checklist.md)
- [Move 8 — Sandbox baseline burndown](../../Scrolls/checklists/cto-move-8-sandbox-baseline-burndown-checklist.md)
- [Move 9 — Boundary rules enforcement](../../Scrolls/checklists/cto-move-9-boundary-rules-enforcement-checklist.md)

### 🟡 5. Documentation debt at scale (cleanup in flight)
Measured drift:
- **153** `.md` files reference a nonexistent `packages/` tree (real libs live at `libraries/`).
- **182** reference a wrong `Scrolls/` path.
- **19** reference a `repo:validate` command that doesn't exist.
- CLAUDE.md is self-aware about this (Caveats section) and a 73-file cleanup is underway — but a doc that documents its own untrustworthiness is a yellow flag.
- Plus 10+ broken symlinks and two competing `design_system/` trees (`app-shell-app` vs `app-shell-next`).

Checklists:
- [Move 5 — Docs and metadata reconciliation](../../Scrolls/checklists/cto-move-5-docs-metadata-reconciliation-checklist.md)
- [Move 11 — Design-system consolidation](../../Scrolls/checklists/cto-move-11-design-system-consolidation-checklist.md)
- [Move 15 — Script and metadata sprawl](../../Scrolls/checklists/cto-move-15-script-metadata-sprawl-checklist.md)

### 🟢 Unproven-but-not-broken
- SOPS pipeline still uses a placeholder age recipient (`age1example…`) — encrypt→deploy path never exercised.
- The "PR-merge = sign-off" gate and required-checks both depend on GitHub branch-protection settings **unverifiable from inside the repo** — worth confirming they're actually on.
- The DR drill defaults to local Postgres, so "backups restore" is **not proven for the production DB**.

Execution checklists:
- [Move 3 — Branch protection, SOPS, and DR drill](../../Scrolls/checklists/cto-move-3-protection-drills-checklist.md)
- [Move 13 — SOPS and secret rotation](../../Scrolls/checklists/cto-move-13-sops-secret-rotation-checklist.md)
- [Move 14 — Production DR and RLS coverage](../../Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md)

---

## Recommended first 5 moves

| # | Action | Why |
|---|--------|-----|
| 1 | Codify live serving topology (systemd units / compose) + fix the symlink blocking containerization | Removes the reboot-kills-prod and orphan-container outage classes |
| 2 | Stand up metrics + paging (even minimal: uptime checks → Slack/PagerDuty) | You currently have no automated outage detection |
| 3 | Verify GitHub branch-protection actually requires the 17 checks; run one real SOPS + DR-restore drill | Confirms the safety nets you *think* you have are real |
| 4 | Raise coverage floor off 1% and start enabling frontend `strict` per the existing plan | Stops silent quality rot |
| 5 | Finish the in-flight doc cleanup + reconcile `repo.manifest.json`/`module-catalog.yml` with the filesystem | Restores trust in the source-of-truth files |

Execution checklists:
- [Move 1 — Live serving topology](../../Scrolls/checklists/cto-move-1-live-serving-topology-checklist.md)
- [Move 2 — Observability and paging](../../Scrolls/checklists/cto-move-2-observability-paging-checklist.md)
- [Move 3 — Branch protection, SOPS, and DR drill](../../Scrolls/checklists/cto-move-3-protection-drills-checklist.md)
- [Move 4 — Coverage and frontend strictness](../../Scrolls/checklists/cto-move-4-quality-gates-strictness-checklist.md)
- [Move 5 — Docs and metadata reconciliation](../../Scrolls/checklists/cto-move-5-docs-metadata-reconciliation-checklist.md)

---

## Roadmap — moves 6–15 (consolidation & maturity)

Moves 1–5 stop the bleeding. Moves 6–15 are the consolidation-and-maturity layer, sequenced by leverage and dependency.

| # | Move | Why now | Effort | Depends on |
|---|------|---------|--------|-----------|
| 6 | **Operationalize observability** — wire the existing TypeScript alert *catalogs* to a real backend (Prometheus/Grafana/Loki or hosted equivalent) so the constants become live signals | Move #2 stands up paging; this closes the loop so alerts derive from declared SLIs, not hand-rolled checks | M | #2 |
| 7 | **Define SLOs + flip on the error-budget freeze gates** (`ERROR_BUDGET_ENABLED`) | The release train already has the gates built and disabled — turning them on makes the blue/green safety real instead of decorative | S | #2, #6 |
| 8 | **Burn down the 405-violation `@sandbox` baseline** — decompose sandbox out of `app-shell-app`, give each app its own pages, shrink the baseline toward zero | Largest single block of architectural debt; until it shrinks, app boundaries are fiction-by-baseline | L | #5 |
| 9 | **Flip Biome boundary rules `warn → error`** and make `boundaries.yml` rules match reality (delete the 3 decorative rules or create the layers they reference) | Soft enforcement lets new violations land silently; only worth doing once the baseline (#8) is shrinking | S | #8 |
| 10 | **Backfill backend service tests** — 8 of 11 `services/*` have zero tests; start with contract + smoke tests on the JVM services that actually serve traffic | Coverage is frontend-heavy; backend correctness currently rests on one service's contract tests | M | #4 |
| 11 | **Consolidate the design-system split** — one canonical `design_system/` tree, resolve `app-shell-app` vs `app-shell-next` naming, repair the 10+ broken symlinks | Two competing trees + dangling symlinks are a daily-friction tax and a sync-bug source | M | #5 |
| 12 | **Stand up a real staging + preview environments** — enable the already-written but opt-in `auto-promote-staging` and `preview-env` workflows | Gives a genuine pre-prod gate so changes aren't validated first in production | M | #1, #3 |
| 13 | **Operationalize SOPS + secret rotation** — replace the placeholder age recipient with real ones, document a rotation cadence + ownership, run one full encrypt→commit→decrypt→deploy | Today secrets live out-of-band and the encrypted path has never actually run | S | #3 |
| 14 | **Productionize DR + extend RLS coverage** — point the weekly DR drill at the *managed* prod DB (with retention/offsite policy), and extend the RLS scanner to JVM-created tables (currently SQL/Flyway only) | "Backups restore" and "every tenant table has RLS" are both currently *unproven* for the real surface | M | #3 |
| 15 | **Tame the 352-script + metadata sprawl** — prune dead scripts, add a discoverable task index, dedupe the module registry (`crm` vs `crm-tool`, `front-end` vs `front-end-astro`), add CODEOWNERS routing | Discoverability currently requires grep + tribal knowledge; cleanup compounds the doc-trust win from #5 | M | #5 |

Execution checklists:
- [Move 6 — Operationalize observability](../../Scrolls/checklists/cto-move-6-operationalize-observability-checklist.md)
- [Move 7 — SLO and error-budget freeze](../../Scrolls/checklists/cto-move-7-slo-error-budget-freeze-checklist.md)
- [Move 8 — Sandbox baseline burndown](../../Scrolls/checklists/cto-move-8-sandbox-baseline-burndown-checklist.md)
- [Move 9 — Boundary rules enforcement](../../Scrolls/checklists/cto-move-9-boundary-rules-enforcement-checklist.md)
- [Move 10 — Backend service tests](../../Scrolls/checklists/cto-move-10-backend-service-tests-checklist.md)
- [Move 11 — Design-system consolidation](../../Scrolls/checklists/cto-move-11-design-system-consolidation-checklist.md)
- [Move 12 — Staging and preview environments](../../Scrolls/checklists/cto-move-12-staging-preview-environments-checklist.md)
- [Move 13 — SOPS and secret rotation](../../Scrolls/checklists/cto-move-13-sops-secret-rotation-checklist.md)
- [Move 14 — Production DR and RLS coverage](../../Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md)
- [Move 15 — Script and metadata sprawl](../../Scrolls/checklists/cto-move-15-script-metadata-sprawl-checklist.md)

**Shape of the roadmap:** moves 6–7 finish the *reliability* story started by #1–3; moves 8–9 finish the *architecture-integrity* story; moves 10–11 raise the *quality/consistency* floor; moves 12–15 are *operational maturity* (real pre-prod, proven secrets/DR, less sprawl).

---

## Good-news correction

The standing concern that the `apps/customer-success/Active/*` marketing sites render unstyled in prod (broken CSS `@import`) is now **fixed** — all 7 sites inline vendored tokens, and leadcaravan was re-synced and byte-verified on 2026-06-12.

Regression checklist:
- [Marketing sites style regression](../../Scrolls/checklists/cto-marketing-sites-style-regression-checklist.md)

---

## Appendix — key evidence paths

**Architecture:** `repo.manifest.json`, `module-catalog.yml`, `launch/boundaries.yml`, `launch/ownership.yml`, `scripts/quality/check-app-service-boundaries.mjs`, `scripts/quality/app-service-boundary-baseline.json` (405 exceptions), `apps/customer-success/Active/wa-aas` (actual front-end).

**CI/Quality:** `.github/workflows/ci.yml`, `security.yml`, `release-train.yml`, `.github/required-checks.json`, `tsconfig.json`, `tsconfig.frontend.base.json`, `launch/biome.jsonc`, `scripts/testing/check-coverage-threshold.mjs`, `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`.

**Security:** `scripts/quality/check-secret-hygiene.mjs`, `.github/workflows/secrets-guard.yml`, `codeql.yml`, `sbom-diff.yml`, `services/App-Shell/platform/app-registry/authorization-policy.json`, `.sops.yaml`, `.agents/knowledge-base/guardrails/SECURITY-AND-SECRETS.md`, `.agents/knowledge-base/prompts/security-policy.md`.

**Ops/Runtime:** `compose.yaml`, `compose.prod.yaml`, `.github/workflows/deploy-{development,production}.yml`, `release-rollback.yml`, `reconcile.yml`, `dr-drill.yml`, `.agents/reports/scripts-and-tools/serve-wa-aas-host.sh`, `.agents/knowledge-base/infra/{cloudflare,docker,monitoring}/`, `.agents/knowledge-base/guardrails/RELEASE-AND-RUNTIME-OPS.md`.

**DX/Docs/Design:** `CLAUDE.md` (Caveats), `.agents/MEMORY.md`, `.agents/agents/AGENT_CONTEXT.md`, `.agents/knowledge-base/design system/STYLE_OWNERSHIP.md`, `design_system/base`, `libraries/platform/ui`.

Verification checklist:
- [CTO evidence paths verification](../../Scrolls/checklists/cto-evidence-paths-verification-checklist.md)
