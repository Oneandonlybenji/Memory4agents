# Design System Gap Checklist

Last reviewed: 2026-07-11

## Fixed In Current Pass

- [x] Add DTCG-backed `--component-select-*`, `--component-switch-*`, and `--component-alert-*` token APIs through `design_system/tokens/JSON/component.tokens.json` (trigger/menu/option roles for select, track/thumb/motion roles for switch, neutral-foreground soft status variants for alert).
- [x] Add DTCG-backed gradient role tokens to the semantic source: `--gradient-brand-primary`, `--gradient-brand-accent`, `--gradient-brand-highlight`, `--gradient-surface-subtle`, `--gradient-scrim` (aliasing the hand-authored theme gradients with fallbacks).
- [x] Add the remaining motion role tokens to the `--transition-*` contract: drawer, popover, tooltip, loader shimmer, reduced-motion substitute, and attention duration/easing roles.
- [x] Add data-visualization tokens: `--chart-categorical-1..8`, `--chart-sequential-1..5`, `--chart-diverging-{negative,neutral,positive}`, `--chart-{positive,negative,neutral}`, plus grid, axis, axis-label, threshold, tooltip, focus, and disabled chart states.
- [x] Add density role tokens: `--density-control-height-{compact,standard,spacious}`, `--density-row-height-*`, `--density-touch-target-min`, `--density-sidebar-width-*`, and `--density-control-gap-*`.
- [x] Repoint the broken `design_system/tokens/JSON/package.json` script paths (`check:structure`, `check:contrast`, `tokenize:apps`, checklist generators) from the missing local `scripts/` dir to `../../scripts/`.

## Fixed In Earlier Passes

- [x] Restore `@wa-aas/ui/tokens.css` as a real shared token bridge instead of a dangling symlink.
- [x] Add shared modal tokens to the app-shell semantic theme layer so manifest apps can consume `--modal-*` without app-local drift.
- [x] Move CRM workspace loader token definitions into `libraries/platform/app-shell/src/style/crm/tokens.css` so loader variables are defined by an app token source, not only inline bootstrap CSS.
- [x] Replace the broken front-end primitive-token import with the package export import.
- [x] Add the shared status token contract so every manifest app has `success`, `info`, `warning`, `danger`, and `accent` status tokens with soft and border variants.
- [x] Add DTCG-backed semantic role tokens for shared layer, field, link, icon, focus, interaction state, elevation, and transition roles through `design_system/base/tokens/semantic.tokens.json`.
- [x] Export and bundle generated `semantic.css` through `@wa-aas/design-system-base` so apps importing primitive tokens receive the shared semantic baseline.
- [x] Add app-style-contract requirements for the next shared token families after `--status-*`: `--link-*`, `--icon-*`, `--field-*`, `--layer-*`, `--state-*`, `--elevation-*`, and `--transition-*`.
- [x] Add DTCG-backed component token APIs for shared `button`, `input`, `badge`, `card`, `dialog`, `popover`, `tooltip`, `table`, and `tabs` roles through `design_system/base/tokens/component.tokens.json`.
- [x] Export and bundle generated `component.css` through `@wa-aas/design-system-base`, and require the shared `--component-*` API in the app-style contract.

## Gate Status (2026-07-11)

- [x] `bun run --cwd design_system/tokens/JSON generate:tokens` (writes; `--check` covers drift)
- [x] `bun run --cwd design_system/tokens/JSON check:contrast` — 16 pairs, 2 themes
- [x] `bun test apps/app-shell-app/src/app/shellTokenUsage.test.ts`
- [ ] `bun run --cwd design_system/tokens/JSON check:structure` — fails on pre-existing app debt: `apps/project-management-app/src/style/app.css` consumes tokens outside package exports
- [ ] `bun run quality:app-style-contracts` — pre-existing failures: project-management missing `--state-*-surface`/`--status-error*` definitions, sandbox packageName resolution, game `--status-error*`
- [ ] `bun test libraries/platform/ui/package-contract.test.ts` — 3 pre-existing failures in `@wa-aas/ui` (package exports/barrel/raw color scan), unrelated to token sources

## Gate Status (2026-07-21 re-run)

Full evidence: [DESIGN_SYSTEM_CONSUMPTION_DRIFT_AUDIT_2026-07-21.md](<../../reports/frontend-and-design/DESIGN_SYSTEM_CONSUMPTION_DRIFT_AUDIT_2026-07-21.md>)

- [x] `design_system/base` → `check:intake`, `tokens:vendor:check`, `motion:sites:check` — all pass.
- [ ] `check:css-layout` — still 1 violation: `apps/project-management-app/src/style/app.css`.
- [ ] `quality:app-style-contracts` — still 3 apps (projects 10 tokens, game 3, sandbox unresolvable).
- [ ] `audit:design-tokens` — 7,906 scanned, **43 debt files, 3,217 findings** (was 153 / 4,325).

### Toolchain drift found 2026-07-21 (fix before trusting any generated DS numbers)

- [ ] `design_system/scripts/generate-app-tokenization-checklists.mjs:15` computes `repoRoot` as
      `path.resolve(designSystemRoot, "../..")`, one level **above** the checkout — the generator
      crashes on `scandir '<parent>/apps'`. Should be `".."`.
- [ ] Same generator's app-group config (lines 36–53) still names 6 pre-rename dirs:
      `crm-tool`, `customer-success`, `game`, `project-management`, `tech`, `sandbox`
      (deleted), plus `front-end` → `projects/wa-aas/src` (gone).
- [ ] `.agents/knowledge-base/design-system/INDEX.md` is frozen at 2026-06-15 with all
      **13** per-app links broken — the generator writes to `design_system/checklists/app-tokenization/apps/`
      (empty), not the knowledge-base dir. Do not cite its counts.
- [ ] Root `package.json` is a **regular file, not the symlink into `launch/`** that CLAUDE.md
      documents: 275 scripts vs launch's 425. `bun run audit:design-tokens` — the command in
      "Next Fix Order" below — fails from the repo root; must `cd launch` first.
- [ ] `DESIGN_SYSTEM_GAP_CHECKLIST.md` is canonicalized under `.agents/knowledge-base/design-system/`
      and no space-path duplicate remains.
- [ ] Consider deriving the app list in all three configs from `module-catalog.yml` and failing
      when a configured app id has no directory — every stale-rename bug above shares this root cause.

## Remaining Debt

- [ ] Broad design-token audit still fails: 7,906 files scanned, 43 debt files, 3,217 debt findings (2026-07-21).
- [ ] **`apps/desktop` is now the largest bucket by far — 4 files, 2,193 findings, 68% of all remaining debt.** Start here.
- [ ] Creative remains the largest *app-surface* bucket (7 files / 254 findings), plus `services/creative` (104).
- [ ] `apps/chat-app` — 1 file, 236 findings.
- [x] Product transitional offer-management surfaces: **now at zero debt files** (1,812 findings, all allowlisted).
- [ ] App-shell design-guide/demo surfaces still contain raw color examples and arbitrary pixel utilities that need either tokenization or explicit fixture/tooling classification.
- [ ] Decide whether generated Figma/plugin imports should remain in the broad production debt gate or be classified as generated templates with a separate cleanup path.

## External Benchmark Gaps

Compared against W3C DTCG token types plus Spectrum and Carbon token category models:

- [ ] Add DTCG JSON sources for semantic themes, app-shell semantic tokens, gradients, borders, transitions, and component tokens. Semantic, component, gradient, and motion role coverage now exists in DTCG JSON; border roles and the hand-authored theme layers still need metadata-backed sources.
- [ ] Promote layered surface roles into a shared contract: `background`, `layer-01..03`, layer hover/active/selected, layer accent, field, border, text, icon, link, support/status, focus, and overlay. Layer, field, link, icon, focus, status, elevation, and interaction-state contracts now exist; border, text, overlay, and full support-role coverage still need to be promoted.
- [x] Add component token APIs for exported shared components such as button, badge, card, input, dialog/modal, popover, tooltip, table, tabs, select, switch, and alert. `--component-*` APIs now cover all twelve: button, input, badge, card, dialog, popover, tooltip, table, tabs, select, switch, and alert.
- [ ] Add semantic interaction-state tokens for hover, active, selected, pressed, disabled, invalid, loading, focus-visible, drag/drop, and visited states. Shared hover, active, selected, pressed, disabled, invalid, loading, focus-visible, and visited roles are now required; drag/drop roles still need contract coverage.
- [ ] Add semantic elevation tokens beyond primitive shadows: elevation level, raised surface, overlay surface, scrim, floating control, sticky header, popover, modal, toast, and hover elevation. Initial elevation levels, modal, popover, toast, and hover roles now exist; scrim, floating-control, sticky-header, and overlay-surface roles remain.
- [x] Add motion role tokens beyond duration/easing primitives: enter, exit, emphasize, route transition, modal transition, drawer transition, tooltip/popover transition, loader shimmer, reduced-motion substitute, and attention/feedback animation roles. All roles now exist as `--transition-*` tokens in the semantic DTCG source.
- [x] Add data visualization tokens for categorical, sequential, diverging, positive/negative/neutral, grid, axis, threshold, tooltip, focus, and disabled chart states. `--chart-*` role tokens now cover all of these in the semantic DTCG source (categorical 1–8, sequential 1–5, diverging poles, value states, and chart chrome).
- [x] Add icon role tokens to the app-shell/shared UI contract: primary, secondary, tertiary, disabled, inverse, on-brand, danger, warning, success, info, and interactive hover/active variants.
- [x] Add density and responsive mode tokens that map compact/standard/spacious density to component sizes, table row heights, mobile touch targets, sidebar widths, and viewport-specific control spacing. `--density-*` role tokens now define all three modes per dimension; wiring a density-mode switch (e.g. a `data-density` attribute that remaps the standard aliases) is follow-up consumer work.
- [ ] Add token documentation metadata checks for descriptions, ownership, replacement/deprecation, contrast pair, intended surface, and allowed consumers. Some DTCG primitives have descriptions, but CSS-only semantic/app tokens are not metadata-backed.

## Next Fix Order

- [x] Start with DTCG-backed semantic role coverage for layer, field, link, icon, focus, and interaction states before adding more raw component tokens.
- [x] Promote shared component token APIs for `button`, `input`, `badge`, `card`, `dialog`, `popover`, `tooltip`, `table`, and `tabs`.
- [x] Add app-style-contract requirements for the next shared token families after `--status-*`: `--link-*`, `--icon-*`, `--field-*`, `--layer-*`, `--state-*`, and `--elevation-*`.
- [ ] Tokenize promoted Product and Creative route surfaces before generated/mirror folders.
- [ ] Move reusable app-local visual values into each app's nearest `tokens.css`, `theme.css`, or package style entrypoint.
- [ ] Keep generated-template classification narrow and documented; do not hide promoted runtime surfaces behind allowlists.
- [ ] Re-run `bun run audit:design-tokens -- --check --fail-on-debt` after each app bucket reaches zero debt.
