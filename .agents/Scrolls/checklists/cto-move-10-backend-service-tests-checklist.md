<!-- burn-phase: 3 (Mid book) — set 2026-07-23 by checklist:phases --apply -->
# CTO Move 10 - Backend Service Tests Checklist

## Source

Derived from [CTO_REPO_ASSESSMENT.md](../../reports/strategy-and-assessments/CTO_REPO_ASSESSMENT.md), roadmap move 10.

## Goal

Backfill contract and smoke tests for backend services, starting with the JVM services that serve traffic and the services currently showing zero tests.

## Dependencies

- Move 4: coverage measurement and CI test gates are becoming real.

## P0 - Service Test Inventory

- [ ] List all backend services under `services/**`.
  - Done when: each service has language/runtime, owner, test command, current test count, and production relevance.
- [ ] Identify the 8 zero-test services or refresh the current count.
- [ ] Rank services by traffic criticality and cross-service blast radius.
- [ ] Identify startup, config, database, migration, queue, provider, and API dependencies for each critical service.

## P0 - First Critical Smoke Tests

- [ ] Add startup/config smoke tests for the highest-risk service.
- [ ] Add database connectivity or migration-readiness tests where the service owns schema.
- [ ] Add API route or command smoke tests for traffic-serving services.
- [ ] Add failure-case assertions for missing required env/bindings.
- [ ] Wire the first smoke tests into the service-local test command.

## P1 - Contract Coverage

- [ ] Add request/response contract tests for public or shell-consumed endpoints.
- [ ] Add event payload contract tests for platform events and queues.
- [ ] Add provider-adapter contract tests with redacted fixtures.
- [ ] Add migration compatibility tests for schema-sensitive services.
- [ ] Add generated-client or contract-package compatibility checks where applicable.

## P1 - CI Integration

- [ ] Add backend service tests to changed-scope CI.
- [ ] Add critical service tests to protected-branch gates.
- [ ] Publish test results or logs for failed backend jobs.
- [ ] Update coverage reporting to include backend services.

## P2 - Ratchet

- [ ] Require at least one meaningful test file for every production backend service.
- [ ] Track coverage by service.
- [ ] Add owners and due dates for remaining low-coverage services.

## Evidence

- [ ] Service inventory captured:
- [ ] First smoke test proof captured:
- [ ] Contract test proof captured:
- [ ] CI wiring proof captured:
