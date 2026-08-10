# CRM Function Script Index — Report

> Companion report for [`CRM_FUNCTION_SCRIPT_INDEX.md`](../../../../../../services/crm/crm-service/CRM_FUNCTION_SCRIPT_INDEX.md).

## Purpose / what it catalogs
A catalog of every CRM function-script command across the five `services/crm/crm-service` packages
(signal-connectors, job-post-listener, sales-pipeline, data-pipeline, external-api-handler) plus the
two stable root `crm:*-agent` package.json aliases. For each command it records entrypoint, input
fixture, output/artifact shape, write mode (discovery/review-only/dry-run-apply/confirmed-apply),
live-network requirement, and scheduler-safety, plus an ownership-boundaries section and a
backend-write-path table (flagging that `/backend/crm/jobs` doesn't exist yet). Ends with a stale-
reference scan and command counts (53 catalogued).

## Source of truth & refresh command
- **Refresh:** `node services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs`
- **Check:** `node services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs --check`
- **Kind:** generated — the file's own header states "Generated file. Do not edit by hand" and
  gives the exact regenerate/verify commands.

## Coverage & known gaps
As a generator-produced catalog it should track the five packages' `package.json` scripts and root
CRM agent aliases exactly as of last regeneration — that's the point of the `--check` mode (meant
to run in CI/pre-commit). The doc self-documents its exclusion heuristics (test/dev/build/lint/check
commands filtered out) and its inference rules for write-mode/live-network/scheduler classification,
so the catalog's judgments are reproducible, not manually opinionated. One gap is already flagged
in-doc, not hidden: `/backend/crm/jobs` has no backend route handler, so job signals fall back to
company-linked tasks. No stale `services/crm-tool/...` references were found in the last scan.

## How to use it
Reach for this before invoking or wiring any CRM function-script command — it tells you the
entrypoint, whether it's safe to run unattended (`scheduler-safe` vs `manual`), whether it needs
`--live`, and whether it actually writes anything (`write mode` column). Grep by package section
heading (e.g. `## Data Pipeline`) rather than reading the whole 53-row catalog. If you change any
package's `package.json` scripts or the root CRM agent aliases, regenerate with the command above
rather than hand-editing — the `--check` mode is what verifies you didn't forget to.
