<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# CTO Assessment Strengths Preservation Checklist

## Source

Derived from [CTO_REPO_ASSESSMENT.md](../../reports/strategy-and-assessments/CTO_REPO_ASSESSMENT.md), "What we're doing well".

## Goal

Keep the repo's current strengths from regressing while the higher-risk cleanup work proceeds.

## P0 - Security And Supply Chain

- [ ] Re-run the current secret hygiene checks.
  - Done when: regex scanning, Gitleaks, pre-commit secret checks, and SOPS guard all pass or have explicit tracked gaps.
- [ ] Confirm CodeQL coverage still includes JS/TS and Kotlin.
  - Done when: workflow/job names and configured languages match the assessment.
- [ ] Confirm dependency and container scanning still run.
  - Done when: OSV, Bun Audit, Dependency Review, Trivy, and Dependabot coverage are mapped to active workflows/config.
- [ ] Confirm lockfile and action pinning policy still holds.
  - Done when: `frozenLockfile=true` and SHA-pinned action checks are verified or exceptions are documented.
- [ ] Confirm authz and RLS machine checks still pass.
  - Done when: authorization-policy checks and tenant-table RLS verification have current proof.

## P0 - CI/CD Topology

- [ ] Inventory active GitHub workflows.
  - Done when: PR, main, deploy, security, Gemini, release train, rollback, and reconciliation workflows are classified.
- [ ] Confirm PR gates still run changed lint/typecheck/build and offline smoke.
- [ ] Confirm main still produces the single release build artifact.
- [ ] Confirm deploy workflows consume the release artifact instead of rebuilding.
- [ ] Confirm blue/green release train, desired-state manifest, drift reconciliation, rollback, DR drill, break-glass deploy, and required-check manifest still exist.

## P1 - Test And Hygiene Preservation

- [ ] Recount genuine test files and skipped/stub tests.
  - Done when: the test-file count and skip/stub count are captured with the command used.
- [ ] Confirm large-file guard still blocks tracked bloat.
  - Done when: `check:large-files` proof and any tracked files over 1MB are recorded.
- [ ] Confirm third-party demo bloat is not tracked.
  - Done when: large untracked/vendor directories are listed as ignored or intentionally external.
- [ ] Confirm design-token discipline.
  - Done when: raw-color checks across app groups still report zero or list explicit exceptions.

## P1 - Boundary Enforcement Preservation

- [ ] Confirm `apps` to `services` boundary checks still run in CI.
- [ ] Confirm the boundary baseline remains visible and tracked.
- [ ] Confirm new violations fail or are added through an explicit baseline update process.
- [ ] Confirm boundary checker docs point to current commands and current file paths.

## Evidence

- [ ] Security proof captured:
- [ ] CI/CD topology proof captured:
- [ ] Test/hygiene proof captured:
- [ ] Boundary proof captured:
