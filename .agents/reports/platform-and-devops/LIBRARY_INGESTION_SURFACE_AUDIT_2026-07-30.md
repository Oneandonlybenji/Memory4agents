# Library Ingestion Surface Audit

Date: 2026-07-30  
Mode: Architecture Audit  
Checkout:
`/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/9666b83cd17dd1df57f56ce7ca4cd01948f042d8f7fd24cdd5fdfc7202c3a03e`  
Scope: source and generator review for how shared libraries, design-system
assets, forms, app contracts, tool metadata, and site projections are ingested
by apps, tools, and sites. This is not browser/runtime/public-host proof.

## Module Dependency Graph

```mermaid
graph TD
  subgraph SharedSources
    Boundaries["launch/boundaries.yml"]
    SurfaceContract["launch/shell-app-tool-boundaries.json"]
    Catalog["module-catalog.yml"]
    DesignBase["design_system/base"]
    ShellComponents["apps/app-shell-app/shell_components"]
    Contracts["libraries/contracts symlink"]
    FormsSchema["libraries/forms-schema"]
    SearchContract["libraries/search-contract"]
    ToolLaunch["tool/<slug>/launch.json"]
  end

  subgraph GeneratedAndPackagedSeams
    UiKit["@wa-aas/ui-kit"]
    UiLegacy["@wa-aas/ui legacy shim"]
    FormJson["vendored form/quiz/estimate JSON"]
    ToolTokens["tool vendor/tokens.css snapshots"]
    SurfaceDrift["surface drift report/json/drafts"]
    Ports["tool/ports.generated.json + compose"]
  end

  subgraph Consumers
    Shell["App Shell"]
    Apps["apps/**"]
    Sites["sites/**"]
    Tools["tool/** + shell tool cards"]
    Services["services/**"]
  end

  Boundaries --> Apps
  Boundaries --> Sites
  SurfaceContract --> SurfaceDrift
  Catalog --> SurfaceDrift
  ToolLaunch --> SurfaceDrift
  ToolLaunch --> Ports
  DesignBase --> UiKit
  ShellComponents --> UiKit
  UiKit --> Apps
  UiLegacy --> Apps
  Contracts --> Apps
  Contracts --> Services
  SearchContract --> UiKit
  FormsSchema --> FormJson
  FormJson --> Sites
  FormJson --> Services
  DesignBase --> ToolTokens
  ToolTokens --> Tools
  Shell --> Apps
  Shell --> Tools
  Sites --> Shell
```

## How Ingestion Works Today

Apps consume shared behavior through packages and contracts, not service source:
`@wa-aas/ui-kit`, `@wa-aas/design-system-base`, `libraries/contracts`,
`libraries/forms-react`, `libraries/search-contract`, and platform package
entrypoints. `apps.yml`, `subapps.json`, and the command/tool registries decide
visibility and launch behavior; they do not replace app-owned domain authority.

Standalone sites are intentionally outside the workspace import graph. They
consume generated artifacts instead: form/quiz/estimate JSON from
`libraries/forms-schema`, vendored token/style assets, and public shell handoff
URLs. `bun run forms:check` proved the current form pipeline is in sync.

Tools ingest shared UI mostly through generated snapshots and metadata:
`tool/<slug>/launch.json`, `tool/ports.generated.json`, generated compose files,
the App Shell tool catalog, and `/vendor/tokens.css`. Generic runtime tools
serve README or static content plus seed data and the vendored token snapshot.
Promotion to product authority requires explicit lifecycle, owning-app, and
production-data decisions.

Services should consume backend contracts and generated JSON, not UI packages.
The current consumption script checks app-to-service imports, UI package bypasses,
service UI/CSS imports, and token snapshot provenance, but it was too slow in
this dirty checkout because generated/cache traversal is under-bounded.

## Current Findings

### 1. Generated surface artifacts are stale

Symptom: `bun run architecture:surface-drift:check` failed because
`.agents/reports/platform-and-devops/SHELL_APP_TOOL_SEPARATION_DRIFT.md`,
`.agents/reports/data-exports/shell-app-tool-separation-drift.json`, and the
generated checklist README differ from current source, and
`.agents/reports/checklists/shell-app-tool-separation/tools/auto-meet.md` is
missing.

Source: The JSON generator sees 57 current surfaces: 1 shell, 13 apps, and 43
tools. It reports 114 findings: 1 error, 41 warnings, and 72 review items.

Consequence: downstream reports/checklists can describe a 56-surface world while
the source now contains 57 surfaces. Any closeout based on the committed report
would miss `auto-meet`.

Remedy: run `bun run architecture:surface-drift`, review generated drafts, and
move accepted rows into canonical Scrolls checklists. Do not hand-edit generated
drift artifacts.

### 2. `auto-meet` has an incomplete runtime/registry path

Symptom: the current generator's only error is
`tool.auto-meet.missing-declared-compose`: `tool/auto-meet/launch.json` declares
`tool/auto-meet/compose.yml`, but that compose file does not exist. The tool is
also not present in the canonical tool catalog route set.

Source: `tool/auto-meet/launch.json` declares a generic runtime on port `4545`,
with `promotion.owningAppDecision` and `promotion.productionDataDecision` still
`pending`.

Consequence: the tool looks like a launch capsule but cannot be treated as a
complete local runtime or production candidate.

Remedy: either generate/restore the compose file and register the catalog route,
or change the launch contract to a non-container prototype. Keep both promotion
decisions pending until CRM/calendar write authority is deliberately assigned.

### 3. Tool token snapshots are stale

Symptom: `bun run tools:tokens:check` failed for all three registered snapshots:
`tool/_runtime/vendor/tokens.css`,
`tool/_tool-template/public/vendor/tokens.css`, and
`tool/event-management/public/vendor/tokens.css`.

Source: `tool/scripts/vendor-ds-tokens.mjs` builds snapshots from
`design_system/base/tokens/entrypoints/primitives.css` plus light/dark theme
files. These snapshots are baked into tool container images.

Consequence: generic and bespoke tool containers can ship stale design tokens
even when apps consume current `@wa-aas/ui-kit` styles.

Remedy: run `bun run tools:tokens:sync`, commit only the generated snapshot
diffs, then rerun `bun run tools:tokens:check`.

### 4. Tool launch contracts are not mature enough for promotion

Symptom: the current source scan groups 20 tools missing `lifecycleClass`, 24
tools with pending `promotion.owningAppDecision`, 24 with pending
`promotion.productionDataDecision`, seven tool catalog route gaps, and two tool
directories with no `launch.json`.

Source: `launch/shell-app-tool-boundaries.json` requires `lifecycleClass`,
runtime data, and promotion decisions for product-facing tool surfaces.

Consequence: the App Shell can render or link tools before their owner, data
posture, entitlement path, and production backend seam are clear.

Remedy: run `bun run tools:doctor -- --check` and backfill in batches:
lifecycle class first, then owning app/service, then production data decision,
then catalog route alignment.

### 5. The consumption guard is directionally right but not bounded enough

Symptom: `node scripts/tools/surface-consumption-check.mjs --check` was
interrupted after several minutes with no output, and `timeout 60 node
scripts/tools/surface-consumption-check.mjs --check` exited with code 124 and no
result. A sample traversal showed `.turbo/runtime/logs` under
`apps/app-shell-app`, while the script skip list omits `.turbo`.

Source: the scanner recursively walks `apps` and `services`, skipping only
`node_modules`, `.next`, `dist`, and `build`.

Consequence: a source boundary guard can become impractical in dirty Docker/WSL
checkouts and fail to produce proof, even when the rule set is useful.

Remedy: add `.turbo`, `coverage`, `test-results`, `playwright-report`, `.astro`,
and other generated/cache lanes to the skip list, or use `git ls-files`/`rg
--files` with explicit source globs so the guard scans tracked source instead
of all filesystem contents.

### 6. UI package naming still carries migration ambiguity

Symptom: `@wa-aas/ui-kit` is the generated canonical package, while
`@wa-aas/ui` remains a legacy shim. Most docs say new code should use
`@wa-aas/ui-kit`, but `design_system/base/README.md` still summarizes React
components as `@wa-aas/ui` before later explaining the ui-kit intake path.

Source: `design_system/base/mirrored-components/package.json` names
`@wa-aas/ui-kit`; `libraries/platform/ui/README.md` calls `@wa-aas/ui` a legacy
shim.

Consequence: app authors can reasonably choose the legacy import surface for
new code unless a guard and docs make the transition unambiguous.

Remedy: make `@wa-aas/ui-kit` the only "new code" package name in root and
design-system docs, keep `@wa-aas/ui` documented as compatibility only, and add
a no-new-legacy-import guard outside explicit allowlisted files.

## What Is Healthy

- `bun run tools:index:check` passed: the generated tool index fast gate has no
  drift.
- `bun run --cwd design_system/base check:intake` passed: the design-system
  library catalog is valid.
- `bun run forms:check` passed: 1 niche and 6 module config artifacts are in
  sync across library/site/backend targets.
- The repo has a clear intended architecture: apps import libraries/contracts,
  sites consume generated snapshots, tools declare launch metadata and vendored
  tokens, and services avoid UI/CSS runtime dependencies.

## Recommended Improvement Order

1. Regenerate stale surface drift artifacts and tool token snapshots:
   `bun run architecture:surface-drift` and `bun run tools:tokens:sync`.
2. Repair `auto-meet`: generate its compose file or change its launch contract,
   then decide whether and how it belongs in the canonical tool catalog.
3. Bulk-normalize tool launch contracts with `tools:doctor`: lifecycle class,
   owning app, production data decision, and route alignment.
4. Patch `surface-consumption-check.mjs` to scan bounded source only and include
   the gate in the same proof lane as `architecture:surface-drift:check`.
5. Consolidate UI import docs and add a guard against new `@wa-aas/ui` imports
   where `@wa-aas/ui-kit` should be used.
6. Add a small machine-readable library consumption matrix:
   package/artifact, source owner, consumer classes, ingestion mode, generator,
   check command, and promotion status. This should be a contract input to the
   surface-drift report rather than another hand-maintained Markdown table.

## Verification Run

- `bun run architecture:surface-drift:check` -> failed with stale generated
  artifacts and missing `auto-meet` draft.
- `bun --no-install scripts/tools/shell-app-tool-drift.mjs --json` -> current
  source summary: 57 surfaces, 114 findings, 1 error, 41 warnings, 72 review.
- `bun run tools:index:check` -> passed.
- `bun run tools:tokens:check` -> failed: 3 of 3 snapshots stale.
- `bun run --cwd design_system/base check:intake` -> passed.
- `bun run forms:check` -> passed.
- `node scripts/tools/surface-consumption-check.mjs --check` -> interrupted
  after several minutes without output.
- `timeout 60 node scripts/tools/surface-consumption-check.mjs --check` -> timed
  out with exit code 124 and no output.
