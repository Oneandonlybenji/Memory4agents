# Figma Plugin Local Test Checklist

Use this checklist to get the WA-AAS Creative design-pipeline plugin to a locally testable state in Figma Desktop.

## Scope

- Plugin code: `services/creative/design-pipeline/plugin`
- CLI and payload server: `services/creative/design-pipeline/src`
- Sample request: `services/creative/design-pipeline/examples/app-input/sample-design-request.json`
- Generated payload output: `services/creative/design-pipeline/examples/outbox/sample-design-request/figma-plugin-payload.json`

## Local Readiness

- [x] Plugin manifest is present at `services/creative/design-pipeline/plugin/manifest.json`.
- [x] Manifest allows local development payload fetches from `http://127.0.0.1:3847` and `http://localhost:3847`.
- [x] Plugin UI can load a payload URL or accept pasted JSON.
- [x] Plugin UI uses literal local CSS values, so it does not depend on app-shell CSS variables inside the Figma iframe.
- [x] Plugin server exposes `/health` and `/payload`.
- [x] Plugin server reports the actual bound port when started with an OS-assigned port for tests.
- [x] Plugin creates native Figma frames, text, rectangles, buttons, cards, badges, dividers, spacers, and image layers.
- [x] Plugin imports `data:` image and SVG assets into editable canvas layers or asset cards.
- [x] Plugin upserts paint styles and text styles with stable `WA-AAS Creative/...` names.
- [x] Plugin creates Figma Variables collections when the installed Figma plugin API supports variable writes.
- [x] Plugin payload generation merges default design-system token sources from `design_system/base/tokens`.
- [x] Plugin imports supported design-system token values into dedicated Figma variable collections:
  - [x] `WA-AAS Creative / Color`
  - [x] `WA-AAS Creative / Typography`
  - [x] `WA-AAS Creative / Spacing`
  - [x] `WA-AAS Creative / Radius`
  - [x] `WA-AAS Creative / Size`
  - [x] `WA-AAS Creative / Breakpoint`
  - [x] `WA-AAS Creative / Motion`
  - [x] `WA-AAS Creative / Opacity`
  - [x] `WA-AAS Creative / Shadow`
  - [x] `WA-AAS Creative / Z Index`
  - [x] `WA-AAS Creative / Component`
  - [x] `WA-AAS Creative / Asset`
  - [x] `WA-AAS Creative / Misc`
- [x] Plugin preserves unsupported Figma-native values such as `var(...)`, `color-mix(...)`, shadows, cubic-beziers, URLs, and asset recipes as string variables instead of dropping them.
- [x] Plugin payload includes workflow feature coverage for the high-time-savings plugin patterns:
  - [x] Iconify-style icon access through design-system asset variables and SVG asset rendering.
  - [x] Content Reel-style realistic data through request copy, sample records, states, and annotations.
  - [x] Tokens Studio-style token import through full design-system token merge and Figma variable generation.
  - [x] Autoflow-style workflow documentation through rendered workflow steps/states and handoff annotations.
  - [x] Stark-style accessibility review through WCAG, keyboard, contrast, readiness, and design QA annotations.
  - [x] Unsplash-style sourcing replaced with WA-AAS asset-library-backed assets and asset tokens.
  - [x] Similayer / Design Lint-style cleanup through idempotent re-apply and QA reports.
  - [x] Dev Mode-style handoff context through MCP prompt, routes, analytics events, and API contracts.
- [x] Plugin renders Figma sections for workflow coverage and asset-library links.
- [x] Plugin payload links to the Creative asset library route, local URL, source package, asset token file, command palette route, and media-management service.
- [x] Re-applying the same payload removes prior generated top-level nodes for that `requestId` before creating fresh frames.

## Automated Proof

- [x] `node --check services/creative/design-pipeline/plugin/code.js`
- [x] `bun run --cwd services/creative/design-pipeline test`
- [x] Smoke test validates manifest dev domains.
- [x] Smoke test validates plugin UI/code do not contain unresolved `var(--dt...)` references.
- [x] Smoke test validates generated payload shape, assets, spacing tokens, radius tokens, and sample image layer binding.
- [x] Smoke test validates generated payloads include design-system size, breakpoint, motion, opacity, shadow, z-index, component, asset, and misc token groups.
- [x] Smoke test validates generated payloads include workflow feature coverage and Creative asset-library links.
- [x] Smoke test validates the local plugin server `/health` and `/payload` endpoints.

## Manual Figma Desktop Runbook

- [x] Generate the sample payload:

```bash
bun run --cwd services/creative/design-pipeline plan \
  --input examples/app-input/sample-design-request.json \
  --output examples/outbox
```

- [ ] Serve the sample payload:

```bash
bun run --cwd services/creative/design-pipeline serve-plugin \
  --input examples/outbox/sample-design-request/figma-plugin-payload.json
```

- [ ] In Figma Desktop, load the development plugin from:

```text
services/creative/design-pipeline/plugin/manifest.json
```

- [ ] Run the plugin, click `Load URL`, then click `Apply`.
- [ ] Confirm the target page exists.
- [ ] Confirm generated frames are editable native Figma layers.
- [ ] Confirm paint styles are present under `WA-AAS Creative/Colors/...`.
- [ ] Confirm text styles are present under `WA-AAS Creative/Type/...`.
- [ ] Confirm Variables collections are present when the local Figma plugin API exposes variable writes:
  - [ ] `WA-AAS Creative / Color`
  - [ ] `WA-AAS Creative / Typography`
  - [ ] `WA-AAS Creative / Spacing`
  - [ ] `WA-AAS Creative / Radius`
  - [ ] `WA-AAS Creative / Size`
  - [ ] `WA-AAS Creative / Breakpoint`
  - [ ] `WA-AAS Creative / Motion`
  - [ ] `WA-AAS Creative / Opacity`
  - [ ] `WA-AAS Creative / Shadow`
  - [ ] `WA-AAS Creative / Z Index`
  - [ ] `WA-AAS Creative / Component`
  - [ ] `WA-AAS Creative / Asset`
  - [ ] `WA-AAS Creative / Misc`
- [ ] Confirm the sample Creative asset renders on the canvas and appears in the asset section.
- [ ] Confirm `Workflow Plugin Coverage` renders and lists Iconify, Content Reel, Tokens Studio, Autoflow, Stark, asset-library sourcing, cleanup, and handoff coverage.
- [ ] Confirm `WA-AAS Asset Library Links` renders and points to `/creative/assets`, `http://localhost:3000/creative/assets`, `libraries/content/creative-assets`, and `design_system/base/tokens/asset-variables.css`.
- [ ] Click `Apply` a second time with the same payload and confirm the previous generated top-level frames/sections are replaced, not duplicated.

## Remaining Before Calling It Fully Done

- [ ] Run the manual Figma Desktop runbook above and paste the plugin result JSON into this checklist.
- [ ] Capture a screenshot or Figma file link showing the generated page, styles, variables, and asset section.
- [x] Decide whether older generated nodes without `requestId` metadata should get a one-time cleanup command or stay manual cleanup.
  - Decision: hybrid, lower-risk option. Legacy nodes that still carry our `source` metadata but no `requestId` are precisely scopable, so they get an explicit, opt-in **"Clean Up Legacy Nodes"** command (preview count + confirm, never wired into Apply, never touches non-pipeline nodes). Nodes with no pipeline metadata at all are indistinguishable from user content and stay **manual cleanup**. Implemented via `selectLegacyPipelineNodes` (`services/creative/design-pipeline/plugin/code.js`) + UI button in `plugin/ui.html`; documented in the service README "Plugin Node Cleanup" section; unit-tested in `scripts/smoke-test.js`.
- [ ] Add a real Creative runtime payload source once the service contract for live Creative assets is ready.
  - BLOCKED (external dependency): the live Creative-asset service contract is not yet published. A clean seam/stub is in place: `resolveLiveCreativePayloadSource(manifest)` in `services/creative/design-pipeline/src/plan.js` returns an inert `status: "stub"` source today and passes through a caller-provided live source, with a `TODO(creative-live-contract)` and the expected interface documented. Tested in `scripts/smoke-test.js`. Leave unchecked until the real contract lands and is wired in.
