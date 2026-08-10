<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# CTO Move 12 - Staging And Preview Environments Checklist

## Source

Derived from [CTO_REPO_ASSESSMENT.md](../../reports/strategy-and-assessments/CTO_REPO_ASSESSMENT.md), roadmap move 12.

## Goal

Stand up real staging and preview environments by enabling the existing opt-in workflows and proving changes can be validated before production.

## Dependencies

- Move 1: production serving topology is codified.
- Move 3: branch protection and release safety nets are verified.

## P0 - Workflow Inventory

- [ ] Inventory `auto-promote-staging` and `preview-env` workflows.
- [ ] Identify required secrets, cloud resources, DNS, and branch triggers.
- [ ] Identify why each workflow is currently opt-in or disabled.
- [ ] Define staging and preview ownership, lifetime, and teardown behavior.

## P0 - Environment Definition

- [ ] Define staging domains and health checks.
- [ ] Define preview domain naming and routing.
- [ ] Define database/data strategy for staging and previews.
- [ ] Define secret loading strategy for non-production.
- [ ] Define deployment permissions and approval gates.

## P1 - First Staging Proof

- [ ] Enable staging workflow in dry-run or controlled branch mode.
- [ ] Deploy one build artifact to staging without rebuilding.
- [ ] Run smoke checks against staging public routes and backend routes.
- [ ] Record rollback or teardown proof.
- [ ] Add staging proof to release-train documentation.

## P1 - First Preview Proof

- [ ] Enable preview environment creation for a low-risk PR.
- [ ] Prove preview URL routing.
- [ ] Prove preview smoke checks.
- [ ] Prove preview cleanup after close/merge.
- [ ] Document preview limits and unsupported surfaces.

## P2 - Production Gate Integration

- [ ] Require staging proof before production promotion.
- [ ] Surface preview links in PR comments or checks.
- [ ] Add monitoring and cost controls for preview resources.
- [ ] Add drift checks for long-lived preview resources.

## Evidence

- [ ] Workflow inventory captured:
- [ ] Staging deploy proof captured:
- [ ] Preview deploy proof captured:
- [ ] Teardown proof captured:
