# Figma Creative Assets Checklist

Use this checklist to connect the local Figma plugin in `services/creative-app/design-pipeline/plugin` to Creative app tokens, variables, and assets without crossing app/service boundaries.

## Current State

- [x] Plugin manifest is loadable from `services/creative-app/design-pipeline/plugin/manifest.json`.
- [x] Plugin UI can fetch a local payload from `http://127.0.0.1:3847/payload` or accept pasted JSON.
- [x] Plugin payload generation writes `figma-plugin-payload.json` through the `plan` and `sync --dry-run` commands.
- [x] Plugin creates Figma paint styles from `payload.tokens.colors`.
- [x] Plugin creates Figma text styles from `payload.tokens.typography`.
- [x] Plugin creates editable native frames, text nodes, rectangles, and annotations.
- [x] Design-pipeline smoke test passes.
- [x] Plugin creates Figma Variables collections when the installed Figma plugin API exposes variable writes.
- [x] Plugin renders `payload.assets` data-URL image and SVG assets into canvas layers and an asset inventory section.
- [x] Default `extract-tokens` command resolves stylesheets from the repo root.
- [x] Sample design request has an `assets` entry and an image layer to exercise Creative asset import.

## Source Mapping

- [ ] Treat `packages/libraries/platform/app-shell/src/styles/creative/tokens.css` as the Creative app theme token source.
- [ ] Include shared platform token sources:
  - [ ] `packages/libraries/platform/ui/tokens.css`
  - [ ] `packages/libraries/platform/app-shell/src/styles/palette.css`
  - [ ] `packages/libraries/platform/app-shell/src/styles/dark-palette.css`
  - [ ] `packages/libraries/platform/app-shell/src/styles/responsive-breakpoint-tokens.css`
  - [ ] `packages/libraries/platform/app-shell/src/styles/semantic-theme.css`
- [ ] Map Creative brand themes from `apps/creative-app/src/app/data/creative-runtime/surface-models.ts` into payload token presets:
  - [ ] `colors[]` to Figma color variables and paint styles.
  - [ ] `font` to text style families.
  - [ ] `borderRadius` to number variables.
  - [ ] `spacing` to spacing-mode variables.
  - [ ] `gradient` to annotation metadata first; gradient variable support can come later.
- [ ] Map Creative marketing assets from `apps/creative-app/src/app/data/mock-marketing-assets.ts` into `payload.assets`.
- [ ] Map Creative creative records from `apps/creative-app/src/app/data/mock-creatives.ts` into frame presets and asset cards.
- [ ] Map landing-page builder assets from `apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/types.ts`:
  - [ ] `id`
  - [ ] `name`
  - [ ] `type`
  - [ ] `url`
  - [ ] `width`
  - [ ] `height`
  - [ ] `uploadedAt`
- [ ] Keep reusable schema definitions in `packages/libraries/content/creative-assets`; do not import `apps/creative-app` directly from the service at runtime.
- [ ] If service-side payload generation needs live Creative data, add or consume a contract/client instead of importing app files directly.

## Payload Contract

- [x] Extend design-pipeline validation for `assets`.
- [x] Define the minimum asset payload shape:

```json
{
  "id": "asset-hero",
  "name": "Hero image",
  "type": "image",
  "url": "data:image/png;base64,...",
  "width": 1200,
  "height": 800,
  "usage": "hero",
  "metadata": {
    "creativeId": "1",
    "status": "approved",
    "placements": ["Landing Page"]
  }
}
```

- [x] Support `image`, `svg`, and `icon` asset types first.
- [x] Prefer `data:` URLs for local Figma plugin import; remote URLs require plugin network allow-list updates.
- [x] Add child layer support for `type: "image"` with `assetId`.
- [x] Add frame-level asset references for hero, gallery, logo, and proof-card usage.
- [x] Preserve Creative IDs and source record names in Figma node names or plugin data.

## Token And Variable Work

- [x] Fix `extract-tokens` repo-root resolution so default sources resolve from the monorepo root.
- [x] Add Creative token extraction mode that includes `creative/tokens.css` by default.
- [ ] Normalize CSS variable values before Figma import:
  - [ ] Resolve direct hex values.
  - [ ] Resolve simple `var(...)` references where source values are available.
  - [ ] Skip or annotate unresolved `color-mix(...)`, `oklch(...)`, and gradient values until conversion support exists.
- [x] Keep style creation as a fallback for accounts where Figma Variables writes are unavailable.
- [x] Add plugin-side variable collection creation:
  - [x] `WA-AAS Creative / Color`
  - [x] `WA-AAS Creative / Typography`
  - [x] `WA-AAS Creative / Spacing`
  - [x] `WA-AAS Creative / Radius`
- [x] Bind fills to color variables when possible.
- [x] Bind text properties to text styles first; use variables where Figma supports the target property.
- [x] Store token source metadata in plugin data for traceability.

## Plugin Canvas Work

- [x] Add image node creation with `figma.createImage` and rectangle image fills.
- [x] Decode `data:` URL image assets in the plugin.
- [x] Add SVG asset import path for icons/logos.
- [x] Add asset cards to the annotation section for non-rendered assets.
- [x] Add missing layer types:
  - [x] button
  - [x] card
  - [x] image
  - [x] badge
  - [x] divider
  - [x] spacer
- [x] Support tokenized spacing and radius on frames and rectangles.
- [x] Name generated pages, frames, and styles with stable prefixes:
  - [x] `WA-AAS Creative/Colors/...`
  - [x] `WA-AAS Creative/Type/...`
  - [x] `WA-AAS Creative/Assets/...`
- [ ] Make repeated imports idempotent where practical, especially styles and variable collections.

## Figma Runbook

- [ ] Generate a payload:

```bash
node services/creative-app/design-pipeline/src/index.js plan \
  --input services/creative-app/design-pipeline/examples/app-input/sample-design-request.json \
  --output services/creative-app/design-pipeline/examples/outbox
```

- [ ] Load the development plugin in Figma Desktop from:

```text
services/creative-app/design-pipeline/plugin/manifest.json
```

- [ ] Serve the generated payload:

```bash
node services/creative-app/design-pipeline/src/index.js serve-plugin \
  --input services/creative-app/design-pipeline/examples/outbox/sample-design-request/figma-plugin-payload.json
```

- [ ] In the plugin UI, click `Load URL`, then `Apply`.
- [ ] Verify Figma output:
  - [ ] Target page exists.
  - [ ] Frames are editable native Figma layers.
  - [ ] Paint styles are present.
  - [ ] Text styles are present.
  - [ ] Variables collection exists once variable writes are implemented.
  - [ ] Assets render or appear in the asset annotation section.
  - [ ] Re-running the same payload does not create duplicate styles or variable collections.

## Verification

- [x] Keep `bun run --cwd services/creative-app/design-pipeline test` passing.
- [x] Add smoke coverage for token extraction root resolution.
- [x] Add smoke coverage for asset payload validation.
- [x] Add fixture coverage for at least one SVG/logo asset.
- [x] Add plugin smoke fixture with tokens, variables, frames, and assets in one payload.
- [x] Document Figma plugin variable behavior in `README.md`.
