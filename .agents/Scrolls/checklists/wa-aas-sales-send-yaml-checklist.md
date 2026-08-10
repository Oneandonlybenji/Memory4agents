<!-- burn-phase: 2 (Core value) — set 2026-07-23 by checklist:phases --apply -->
# WA-AAS Sales Send YAML Checklist

Use this checklist when changing YAML files in the WA-AAS Sales Send workspace.

## Inventory

- [ ] Run a YAML inventory excluding dependency and generated report folders.
- [ ] Confirm whether any new YAML belongs in governance, runtime, App-Shell registry, workflow, agent safety, or sandbox/template stub lanes.
- [ ] Update `Scrolls/indexes/wa-aas-sales-send-yaml-index.md` when YAML files are added, removed, renamed, or materially repurposed.

## Governance

- [ ] If ownership or lifecycle changed, update `module-catalog.yml`.
- [ ] If layer ownership or migration status changed, update `architecture-map.yml`.
- [ ] If allowed or disallowed import paths changed, update `boundaries.yml` and the corresponding enforcement path.
- [ ] If high-level dependency edges changed, update `dependency-graph.yml`.
- [ ] If team ownership changed, update `ownership.yml`.
- [ ] If active workstream state changed, update `task-queue.yml`.

## App-Shell Registry

- [ ] Keep app IDs aligned across `apps.yml`, `navigation.yml`, and `feature-flags.yml`.
- [ ] Define required permissions in `permissions.yml` before referencing them from `apps.yml`.
- [ ] Verify workspace launch paths point to the promoted owning app or an intentional bridge.
- [ ] Keep Tech and Sandbox admin-gated unless product policy explicitly changes.
- [ ] Prefer `services/App-Shell/platform/app-registry` in new docs and references.

## Runtime

- [ ] Keep Compose defaults local-safe and credential-free.
- [ ] Do not commit real secrets in Micronaut, Compose, Qodana, Codex, or workflow YAML.
- [ ] Keep backend origin, CORS, CSRF, and port changes aligned between `launch/compose.yaml` and chat-gateway `application.yml`.
- [ ] Verify new service dependencies have health checks or explicit startup expectations when added to Compose.
- [ ] Keep production side effects disabled by default unless protected by explicit environment flags.

## Workflows

- [ ] Ensure each workflow has `name`, `description`, `entrypoint`, `success_condition`, and ordered `steps`.
- [ ] Ensure every non-entry step has a clear dependency chain.
- [ ] Ensure QA, finalization, or blocker reroute behavior is explicit.
- [ ] For `sales_outbound_campaign.yaml`, preserve the brief to research to strategy to production to QA to final package path.
- [ ] Add artifact, permission, and backend adapter coverage before exposing a workflow as user-facing automation.

## Agent Safety

- [ ] Keep Tech and Sandbox coding-agent rule YAML in sync when they remain shared policy mirrors.
- [ ] Require explicit approval for authentication, security, database, external integration, environment, routing, and automation changes listed in the rule files.
- [ ] Do not widen safe work zones without updating the associated app or platform review docs.

## Final Review

- [ ] Validate YAML syntax for changed files.
- [ ] Run the focused tests or checks tied to the changed lane.
- [ ] Update the YAML strategy if the lane model or source-of-truth model changes.
- [ ] Note any intentional drift or unresolved transition in the relevant Scrolls doc.
