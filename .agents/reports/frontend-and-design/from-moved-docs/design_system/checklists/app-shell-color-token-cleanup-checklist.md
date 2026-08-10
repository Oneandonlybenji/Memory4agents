# App Shell Color Token Cleanup Checklist

Generated: 2026-06-13

Source index: `design_system/checklists/color-token-debt-index.md`

Scope: CT-002 and CT-007. This checklist covers the largest current color debt bucket.

## Current Baseline

- App-shell color debt: 16,410 color findings across 593 files.
- Main kinds:
  - `tailwind_color_utility`: 11,968
  - `color_literal`: 3,869
  - `theme_fallback_literal`: 416
  - `palette_token_usage`: 115
  - `arbitrary_color_utility`: 42
- Highest-priority file outside sandbox/demo bulk: `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css`.

## Checklist

- [ ] Decide sandbox ownership before bulk edits.
  - Classify `apps/app-shell-app/sandbox-apps/**` as production, generated demo, or sandbox debt.
  - If sandbox debt is not production-blocking, route it into a separate audit bucket.
  - If sandbox debt is production-blocking, create a batched migration plan by sandbox app family.

- [ ] Clean `semantic-theme.css`.
  - Replace raw color literals with semantic tokens.
  - Replace direct `--palette-*` usage with `--surface-*`, `--text-*`, `--icon-*`, `--status-*`, or `--brand-*`.
  - Keep palette references only in palette/token-source files.
  - Rerun the audit and confirm this file drops from the top debt list.

- [ ] Replace direct Tailwind color utilities in app-shell production surfaces.
  - Prefer semantic utility classes where available.
  - Add app-shell-local semantic classes only when the shared design-system roles are insufficient.
  - Avoid adding new raw hex/rgb/oklch values during migration.

- [ ] Replace theme fallback literals.
  - Move fallback literals into token-source files.
  - Consume variables without hardcoded color fallbacks in feature code.
  - Confirm `theme_fallback_literal` count decreases for `apps/app-shell-app`.

- [ ] Replace arbitrary color utilities.
  - Convert arbitrary color utilities to token-backed class names or CSS variables.
  - Preserve visual behavior for shadows, rings, overlays, and glows with semantic effect tokens.

- [ ] Refresh app-shell counts.
  - Rerun design-token audit.
  - Update `design_system/checklists/color-token-debt-index.md`.
  - Record remaining top files and next batch.

## Acceptance Criteria

- [ ] App-shell production color debt is zero or documented separately from sandbox/generated debt.
- [ ] `semantic-theme.css` has zero raw color literals and zero direct `--palette-*` feature usage.
- [ ] App-shell top debt files no longer dominate the repo-wide top color debt table.
- [ ] No new direct Tailwind palette utilities are introduced in app-shell production code.

## Verification

```sh
bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt
bun run quality:shell-css
node design_system/scripts/generate-design-tokens.mjs --check
```

The repo-wide debt gate is expected to keep failing until app-shell, templates, game surfaces, and smaller tails are all closed or correctly classified.
