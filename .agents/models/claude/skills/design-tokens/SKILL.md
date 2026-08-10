---
name: design-tokens
description: >-
  Use when editing app styles, CSS/classes, visual components, or design tokens;
  applies token, ownership, and focused audit rules.
when_to_use: Editing styles/CSS/components under apps/**, or adding/changing a design token.
allowed-tools: Bash(bun run *), Bash(node *), Read, Grep, Glob
paths: "apps/**,design_system/**"
verified: 2026-06-19
---

# Design tokens & styling

Source of truth: `design_system/base` (source), `design_system/tokens`, and
`.agents/knowledge-base/design-system/` — especially `STYLE_OWNERSHIP.md` and
`TOKEN_LIFECYCLE.md`. Don't duplicate token values into app code.

## Rules

- **Consume tokens, don't hardcode.** No raw hex/px where a token exists. New
  visual values enter through the token lifecycle (`TOKEN_LIFECYCLE.md`), not as
  inline literals.
- **Respect style ownership.** Each surface owns its styles; don't leak CSS across
  app/shell boundaries (`STYLE_OWNERSHIP.md`; the shell-css guard enforces a slice
  of this — see the **app-shell-structure** skill).
- **Accessibility is a gate locally.** Token choices must pass contrast/a11y
  (`quality:accessible-tokens`). Full WCAG audit is manual (🟡).
- **New components** go through design-system intake, not ad-hoc duplication —
  check `design_system/COMPONENT_COVERAGE.md` before building one.

## Verify

| Check | What it catches |
| --- | --- |
| `bun run quality:design-tokens` | token debt (`--fail-on-debt`) |
| `bun run quality:accessible-tokens` | contrast / a11y on tokens |
| `bun run quality:app-style-contracts` | per-app style contract drift |
| `bun run quality:design-system-intake` | intake + three-system catalog |
| `bun run audit:design-tokens` | full token audit report (advisory) |

Then the **verify** skill's base set (`check-types`, `test:changed`). For shell/
subapp surfaces, also run the **app-shell-structure** skill's shell-css guard.
