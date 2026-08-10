# Guardrails — Architecture & Boundaries

> **Part of the WA-AAS Guardrails reference (4 files).** Read whichever matches your task:
> 1. **ARCHITECTURE-AND-BOUNDARIES.md** ← you are here — layer/import boundaries, repo structure, ownership, blob/artifact guards
> 2. [CODE-QUALITY-AND-CI.md](./CODE-QUALITY-AND-CI.md) — lint, types, tests, QA orchestration, CI pipeline
> 3. [SECURITY-AND-SECRETS.md](./SECURITY-AND-SECRETS.md) — secret scanning, SOPS, authz/RLS, SBOM, dependency vulns
> 4. [RELEASE-AND-RUNTIME-OPS.md](./RELEASE-AND-RUNTIME-OPS.md) — release train, deploy, rollback, DR, compose health, Cloudflare edge, observability
>
> This is a **living reference with status**, not a point-in-time audit. When you wire a guardrail in or add one, **update the status flag here in the same change.** Verified against the tree on 2026-06-11 (branch `cleanup/app-shell-structure`).

## Status legend (used in all 4 files)

| Flag | Meaning |
| --- | --- |
| 🟢 **LIVE** | Enforced automatically — runs in CI as a blocking/required check, or is active in production. A violation is actually caught. |
| 🟡 **MANUAL** | Script/config exists and is runnable, but **nothing runs it automatically** (no CI job, no git hook), or it runs but is **advisory/non-blocking**. Drift is *not* caught unless a human runs it. |
| 🔴 **GAP** | Does not exist. Listed as a recommendation to build. |

**Repo-wide local hook status:** a committed `.githooks/pre-commit` now runs staged
`check:large-files`, `check:no-foreign-artifacts`, and `security:secrets`; the current
clone has `core.hooksPath=.githooks`. New clones must run `bun run hooks:install` to
activate the hook.

---

## TL;DR for this domain

The repo now has blocking CI coverage for the core architecture boundaries: the
`launch/boundaries.yml` rules are parsed by `quality:boundaries`, the app/backend/App
Shell boundary guards run in `ci.yml` PR and main validation, repo-structure runs on
PRs, and anti-bloat checks run in both CI and the pre-commit hook. Several broad legacy
violations remain documented as exact baselines; new unapproved violations fail.

---

## Existing & wired (🟢 LIVE)

| Guardrail | Run / path | Current status |
| --- | --- | --- |
| 🟢 **`quality:boundaries`** | `node scripts/quality/check-boundaries-yml.mjs` | Parses `launch/boundaries.yml` `rules:` and fails on violations; failure output now prints each rule's `owner` and `remediation`. Wired in `ci.yml` PR and main validation. **No baseline mechanism** — any live violation fails. As of 2026-07-24: 6 rules parsed, **3 pre-existing violations** (2× `apps-cannot-import-services`, 1× `sites-are-standalone`) — these are unrelated debt in `dev-session.mjs`, a `.test.ts`, and a site `next.config.ts`, not resolved by this checklist. |
| 🟢 **`quality:boundaries:stale`** | `node scripts/quality/check-boundaries-stale.mjs` | Fast (glob vs `git ls-files`, no source scan) stale-rule detector. Advisory by default (exit 0), `--strict` gates on stale rules, `--check` guards the committed inventory. Writes `scripts/quality/boundaries-rule-inventory.json`. As of 2026-07-24: 6 rules, 2 live (`apps`, `sites`), 4 stale (`notifications`/`subapps`/`domains`/`infra` layers absent from the tree). Owner: `platform-architecture`. |
| 🟢 **`quality:app-service-boundaries`** | `node scripts/quality/check-app-service-boundaries.mjs --fail-on-violations` | Default fail-closed with exact baseline support. Current baseline: 405 known violations, 0 unapproved. Wired in `ci.yml`. |
| 🟢 **`quality:backend-boundaries`** | `node scripts/quality/check-backend-boundaries.mjs` | Wired in `ci.yml`; local proof passed with 76 controller routes, 352 migration CREATE targets, 10 allowed duplicate groups. |
| 🟢 **`quality:shell`** | `bun run quality:shell` | Wired in `ci.yml`; exact baselines cover current App Shell debt. Local proof re-run 2026-08-03: all 6 steps pass, exit 0, with 10 app-shell boundary, **24 cross-app**, 9 CSS, and 3 route baseline violations. Caveat: `quality:shell-cross-app` was silently dead (OOM, no output) until it was fixed on 2026-08-03; the same day its `.json` scope was narrowed to module-resolution configs only (`tsconfig*`/`jsconfig*`/`package.json`) and the cross-app baseline was regenerated 460 → 24 (new set ⊆ old, plus 1 justified documentation-citation entry). Ownership metadata JSON is deliberately no longer inspected — see `services/App-Shell/app-shell-guards/README.md`. |
| 🟢 **`check:repo-structure`** | `bun run check:repo-structure` | Runs on PR and main validation. Current exact baseline: 2384 known structure violations; new unapproved drift fails. |
| 🟢 **Anti-bloat guards** | `bun run check:large-files`; `bun run check:no-foreign-artifacts` | Wired in PR/main CI and `.githooks/pre-commit` staged mode. Local proof passed for tracked files. |
| 🟢 **Pre-commit hook** | `.githooks/pre-commit`; `bun run hooks:install` | Current clone has `core.hooksPath=.githooks`; hook proof passed all staged guards. |
| 🟢 **Repo metadata CLI** | `node scripts/repo/cli.mjs {check-structure,validate,map}` | No longer carries the old `packages/` assumption; validates `repo.manifest.json`, `module-catalog.yml`, and current `apps`/`services`/`libraries` structure. Local proof passed: `check-structure`, `validate`, and `map`. |

### 🟡 Lint-level layering rules
Root and `launch/` Biome configs now exist and include scoped `style.noRestrictedImports`
warnings for app/domain/infra layering. Each message now carries the boundary rule
name, `owner`, a concrete `Fix:` remediation, and a link to this guardrail doc. They are
still lint-level advisory warnings (`level: "warn"`), not a blocking
dependency-cruiser-style graph gate. Keep the two configs in sync — they are mirrors
that differ only by header comment and `root: true`/`false`.

### 🟡 App Shell structure and UI-kit gates
App Shell has a focused companion guardrail note at
[APP-SHELL-STRUCTURE-AND-UI-KIT.md](./APP-SHELL-STRUCTURE-AND-UI-KIT.md).
`check:repo-structure` is already live in CI, but the App Shell-specific
component-boundary, ui-kit drift/typecheck, App Shell typecheck, and App Shell
build commands remain manual unless a future CI slice wires them as blocking
jobs.

### 🟡 Declarative metadata with no validator
- `launch/architecture-map.yml`, `launch/dependency-graph.yml` — declare layers/edges/ownership; **no script references either**. The declared `depends_on`/`edges` are never validated against actual imports.
- `launch/ownership.yml` — owner correctness not enforced (only path-existence is, inside the unwired boundary script). GitHub-native owner gate is `launch/CODEOWNERS` (separate).

### 🟡 `scripts/generate-import-graph.ts` — **not a guard**
Visualization data generator (ts-morph → JSON for a UI). No `exit(1)` on violations; informational only.

---

## Gaps / what to complete (prioritized)

1. **🟢 Done — enforce `boundaries.yml` for real.** `quality:boundaries` parses the YAML rules and is wired in CI.
2. **🟢 Done — add CI boundary gates on PRs.** App-service, backend, App Shell, repo-structure, and anti-bloat guards are in `ci.yml` PR validation.
3. **🟢 Done — add local staged guards.** `.githooks/pre-commit` runs staged large-file, foreign-artifact, and secret checks.
4. **🟡 Partial — lint-level layering rules.** Biome import restrictions exist as warnings; promote to blocking or add dependency-cruiser if hard lint enforcement is required.
5. **🟡 Open — declarative metadata validation.** `architecture-map.yml`, `dependency-graph.yml`, and owner metadata still need validators.
6. **🟢 Done — fix `scripts/repo/cli.mjs`.** It validates the current repo structure and catalog without the old `packages/` assumption.

---

## Source-of-truth files for this domain
`launch/boundaries.yml` · `launch/ownership.yml` · `launch/architecture-map.yml` · `launch/dependency-graph.yml` · `module-catalog.yml` · `repo.manifest.json` · `launch/CODEOWNERS` · `.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md`
