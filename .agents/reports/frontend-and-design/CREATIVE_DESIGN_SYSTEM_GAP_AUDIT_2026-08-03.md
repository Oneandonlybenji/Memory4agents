# Creative Design-System Gap Audit - 2026-08-03

Scope: `apps/creative-app`

Purpose: current source-backed read of Creative design-system gaps, with generated/template debt separated from promoted runtime route debt.

## Evidence Read

- Repo guidance: `.agents/AGENTS.md`, `repo.manifest.json`, `launch/boundaries.yml`, and `module-catalog.yml` identify Creative as `apps/creative-app`, owner `product-growth`, status `transitional`.
- Active Creative DS lane: `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_DS_GAP_CLOSURE_2026-07-11.md`.
- Generated audit read/refreshed: `apps/app-shell-app/model-inventory/design-tokenization-audit.{md,json}`.
- Creative style/runtime surfaces inspected: `apps/creative-app/src/app/layout.next.tsx`, `apps/creative-app/src/style/app.css`, `apps/creative-app/src/app/style/sandbox-design-tokens.css`, `apps/creative-app/src/app/design-system/runtime.ts`, `apps/creative-app/src/app/design-system/catalog.ts`, and landing-page-builder token files.

## Current Gate Results

- `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` refreshed the report: global `files_scanned=8843`, `files_with_matches=228`, `debt_files=9`, `debt_findings=26`, `suppressed_findings=9769`, `suppressed_files=219`.
- Creative is no longer counted as strict token debt: strict `quality:design-tokens` output lists `apps/creative-app debt_findings=0`, with `suppressed_findings=719`, `suppressed_files=21` on generated/test/Figma surfaces.
- Focused non-generated Creative runtime scans report `raw-fontSize-expressions=0` and no `var(--palette-*)`, raw hex, or raw rgb color debt in promoted runtime source.
- `bun test apps/app-shell-app/model-inventory/src/audit-design-tokenization.test.mjs` passed: 30 tests.
- `bun run --cwd apps/creative-app/src/app check-types` passed.
- `bun run quality:app-style-contracts` passed for 11 apps. Creative: 466 files scanned, 8 tracked classes, 18 tracked tokens, 1 warning.
- Figma tab raw Tailwind palette utility scanner reports `unique=0`, `refs=0`.
- `git diff --check` on touched Creative/checklist/model-inventory/Figma paths passed.
- `timeout 600 bun run --cwd apps/creative-app/src/app build` passed after the current edits: `Compiled successfully in 2.5min`, route table emitted, exit 0.
- `bun run check:handrolled-buttons` still fails globally, but not because of Creative. Creative remains below its ratchet baseline: 172 current vs 184 baseline.

## Closed This Pass

### 1. Runtime token debt is no longer hidden behind generated-template suppressions

The audit classifier now keeps promoted Creative runtime files as `ui_surface` while true generated starter/client-success/Figma snapshots remain `generated_template`.

Promoted runtime files covered by classifier tests:

- `apps/creative-app/src/app/features/landing-page-builder/components/builder/EnhancedExportModal.tsx`
- `apps/creative-app/src/app/features/visitor-fingerprint-lab/page.tsx`
- `apps/creative-app/src/app/features/product-copy/ProductCopyGenerator.tsx`
- `apps/creative-app/src/app/features/landing-page-builder/components/builder/ProjectSeoModal.tsx`
- `apps/creative-app/src/app/features/video-editor/AiVideoClipGenerator.tsx`
- `apps/creative-app/creative_components/Sidebar.tsx`

### 2. Runtime inline typography is tokenized

Landing-page builder preview/edit-mode `fontSize` values, chart tooltip/tick font sizes, promoted modal/control caption sizes, and token-editor preview sizes now consume existing `--typography-font-size-*` tokens. The non-generated runtime scanner reports zero raw `fontSize` expressions.

### 3. Local palette and staging token layers are retired from promoted runtime source

The generated `--creative-palette-*`, `--creative-motion-*`, `--creative-ease-*`, and `--app-css-creative-app-*` references are gone from scoped Creative runtime/Figma/theme scans. Remaining `--creative-*` references are app/runtime APIs rather than generated staging aliases: builder compatibility colors/shadows, route loader, template variables, dynamic color variables, theme override persistence, WAAPI controls, density/control, spinner, dot, and progress hooks.

Current scoped `--creative-*` scan: 635 refs / 78 unique tokens / 58 files. Top prefixes are `--creative-builder`, `--creative-template`, `--creative-route`, `--creative-dynamic`, `--creative-theme`, and `--creative-waapi`.

### 4. Figma mirror tab palette utilities are semantic

The Figma tab sweep replaced raw Tailwind palette utilities with semantic arbitrary classes. The exact scanner for `bg-gray-*`, `text-blue-*`, `border-slate-*`, etc. now reports `unique=0`, `refs=0` under `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs`.

## Remaining Gaps

### 1. Generated/test/Figma surfaces still carry suppressed token findings

The refreshed audit reports Creative with 719 suppressed findings across 21 files. That is intentional separation, not promoted runtime debt.

Largest suppressed buckets from strict audit output:

- `clientSuccessSites/sources/leadcarvan.generated.ts`: 405 suppressed findings.
- Figma plugin `MainDashboard.tsx`: 74 suppressed findings.
- `browser-smoke/BuilderPublicParity.browser-entry.tsx`: 61 suppressed findings.

### 2. Shared global token debt is outside Creative

`bun run quality:design-tokens` still exits 1 globally because of 9 non-Creative debt files / 26 findings. The Creative bucket is zero in the same strict output.

### 3. Figma package-wide type check is still not a clean proof lane

`bun run --cwd 'apps/creative-app/XX.&4. Creative Manager Plugin - Figma' check-types` still pulls broad existing Creative/mirrored-component type errors. Use the focused Figma tab scanner for this palette-utility closure until that generated mirror package has its own clean type boundary.

## Recommended Next Fix Order

1. Keep generated/client-success/Figma mirror cleanup separate from promoted runtime debt; do not add broad allowlists for runtime files.
2. Continue reducing Creative hand-rolled buttons only on promoted runtime routes; Creative is currently below baseline, so this is not the active guard blocker.
3. Clean the Figma package-wide type boundary before using its `check-types` script as a closure gate.
4. Reduce the remaining non-Creative global token debt tracked by `quality:design-tokens`.

## Verification Commands Used

```bash
bun test apps/app-shell-app/model-inventory/src/audit-design-tokenization.test.mjs
bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens
bun run quality:design-tokens
bun run quality:app-style-contracts
bun run --cwd apps/creative-app/src/app check-types
node <figma-tab-raw-palette-utility-scanner>
git diff --check -- <touched Creative/checklist/model-inventory paths>
timeout 600 bun run --cwd apps/creative-app/src/app build
```

The tests, audit refresh, Creative TypeScript check, app style contract check, whitespace check, focused Figma scanner, focused runtime palette/literal scans, and production build passed. Strict `quality:design-tokens` still fails globally, but its output confirms Creative has zero debt findings.
