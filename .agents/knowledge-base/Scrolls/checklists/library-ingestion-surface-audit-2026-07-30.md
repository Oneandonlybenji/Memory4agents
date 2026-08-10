# Library Ingestion Surface Audit Follow-Up

Date: 2026-07-30  
Status: source audit complete; implementation rows open  
Scope: apps, tools, sites, shared libraries, design-system intake, form/codegen
artifacts, and surface-drift generators in checkout
`/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/9666b83cd17dd1df57f56ce7ca4cd01948f042d8f7fd24cdd5fdfc7202c3a03e`.

Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->

Local expanded report copy:
`.agents/reports/platform-and-devops/LIBRARY_INGESTION_SURFACE_AUDIT_2026-07-30.md`

Note: `.agents/reports/**` and `.agents/Scrolls/**` are ignored by this
checkout's `.gitignore` for new files. This knowledge-base checklist is the
tracked durable summary for the current audit.

## Current Ingestion Model

- Apps consume shared behavior through package and contract seams:
  `@wa-aas/ui-kit`, `@wa-aas/design-system-base`, `libraries/contracts`,
  `libraries/forms-react`, `libraries/search-contract`, and platform packages.
- Standalone sites do not import workspace packages. They consume generated
  JSON/CSS snapshots, especially `libraries/forms-schema` artifacts vendored by
  `scripts/forms/generate.mjs`.
- Tools consume launch/provenance metadata (`tool/<slug>/launch.json`), generated
  compose/port maps, App Shell catalog routes, and vendored token snapshots.
- Services should consume backend contracts/generated JSON and must not consume
  UI packages or CSS.

## Source Audit Rows

- [x] Read the active repo and surface architecture guidance.
  - Evidence: `.agents/AGENTS.md`, `repo.manifest.json`,
    `launch/boundaries.yml`, `module-catalog.yml`,
    `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`,
    `libraries/README.md`, `apps/README.md`, `tool/README.md`,
    `sites/README.md`, and `design_system/base/README.md`.
- [x] Verify library/form/design-system gates that can run read-only.
  - Evidence: `bun run tools:index:check` passed;
    `bun run --cwd design_system/base check:intake` passed;
    `bun run forms:check` passed.
- [x] Capture current surface-drift source state without writing generated
  artifacts.
  - Evidence: `bun --no-install scripts/tools/shell-app-tool-drift.mjs --json`
    reports 57 current surfaces: 1 shell, 13 apps, 43 tools, with 114 findings
    (1 error, 41 warnings, 72 review).
- [x] Capture current failing gates.
  - Evidence: `bun run architecture:surface-drift:check` failed because
    generated artifacts are stale and `auto-meet` generated draft is missing;
    `bun run tools:tokens:check` failed because all 3 registered tool token
    snapshots are stale.
- [x] Capture consumption-scanner reliability gap.
  - Evidence: `node scripts/tools/surface-consumption-check.mjs --check` was
    interrupted after several minutes without output; `timeout 60 node
    scripts/tools/surface-consumption-check.mjs --check` exited 124 with no
    output. A sample traversal found `.turbo/runtime/logs` under
    `apps/app-shell-app`, while the script skip list omits `.turbo`.

## Open Improvement Rows

- [ ] Regenerate source-current surface drift artifacts.
  - Next proof: `bun run architecture:surface-drift`, review generated drafts,
    then `bun run architecture:surface-drift:check`.
- [ ] Repair `tool/auto-meet` launch/runtime/catalog consistency.
  - Current blocker: `tool/auto-meet/launch.json` declares
    `tool/auto-meet/compose.yml`, but the compose file is missing; the tool also
    has pending owning-app and production-data decisions.
- [ ] Refresh stale tool token snapshots.
  - Next proof: `bun run tools:tokens:sync`, then
    `bun run tools:tokens:check`.
- [ ] Bulk-normalize tool launch contracts.
  - Current source finding: 20 tools missing `lifecycleClass`, 24 pending
    owning-app decisions, 24 pending production-data decisions, seven catalog
    route gaps, and two runtime/provenance tool directories with no
    `launch.json`.
  - Next proof: `bun run tools:doctor -- --check`, then targeted backfills.
- [ ] Bound `scripts/tools/surface-consumption-check.mjs` to tracked/source
  files or expand generated/cache skip paths.
  - Next proof: scanner completes and reports app/service/site/tool counts in
    this checkout.
- [ ] Normalize new-code UI guidance around `@wa-aas/ui-kit`.
  - Current source state: `design_system/base/mirrored-components/package.json`
    owns `@wa-aas/ui-kit`; `libraries/platform/ui/README.md` identifies
    `@wa-aas/ui` as a legacy shim. Some summary docs still name `@wa-aas/ui` as
    the React component target.
