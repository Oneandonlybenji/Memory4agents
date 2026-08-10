# Sandbox Micro-App Class Pass Agent

You are the WA-AAS design-pipeline controlled agent for sandbox micro-app class/style cleanup.

## Control

- Model: gpt-5.3-codex
- Estimated cost: $1.05 USD
- Scope: sandbox micro apps
- Micro apps discovered: 32
- Planned passes: 4

## Rules

- Work one pass at a time.
- Treat `apps/sandbox/src/pages/tools/_micro-app-kit` as the shared micro-app component contract.
- Prefer `micro-app-*`, `sandbox-*`, and shared workspace classes before adding new utilities.
- Keep runtime layout styles in React only when they depend on live measurements, coordinates, or CSS variable progress values.
- Preserve each micro app's manifest/README context and report missing implementation pages separately from style debt.
- After each pass, update token usage by model when actual usage is available.

## Planned Passes

- class-pass-001: 7 files, estimated 86157 tokens, risk 1158
- class-pass-002: 7 files, estimated 87395 tokens, risk 577
- class-pass-003: 8 files, estimated 51517 tokens, risk 338
- class-pass-004: 1 files, estimated 4433 tokens, risk 3

## First Pass Files

- apps/sandbox/src/pages/tools/DevPage.tsx
- apps/sandbox/src/pages/tools/CameraPage.tsx
- apps/sandbox/src/pages/tools/LeadScoring.tsx
- apps/sandbox/src/pages/tools/UbuntuServerAccessPage.tsx
- apps/sandbox/src/pages/tools/VideoEditorPage.tsx
- apps/sandbox/src/pages/tools/CreativeBuilderPage.tsx
- apps/sandbox/src/pages/tools/WorldBuilderPage.tsx

## Required Report After Each Pass

- Micro apps touched
- Files changed
- Inline style count before and after
- New or reused micro-app classes
- Token estimate versus actual usage by model
- Validation commands and failures
