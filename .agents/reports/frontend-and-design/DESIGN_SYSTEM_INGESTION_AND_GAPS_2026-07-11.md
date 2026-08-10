# Design System Ingestion & Gaps Report

**Date:** 2026-07-11
**Scope:** `apps/**` — how each app surface consumes the design system, what is hand-rolled instead, and where the gaps are.
**Method:** Verified against the current tree (package exports, per-app import counts, CSS entrypoints, quality gates). Token-debt figures cite the last full audit run (2026-06-04) and are re-checkable — see [Refreshing the numbers](#refreshing-the-numbers).

---

## TL;DR

- Ingestion is architecturally clean and CI-enforced: **one token CSS import + one component facade**, both funneling to a single source of truth in `app-shell-app`.
- The `@wa-aas/ui` (legacy) → `@wa-aas/ui-kit` component migration is **effectively complete** — only 2 direct legacy importers remain.
- The gaps are (a) a large **pre-existing backlog** of hand-rolled buttons + raw values concentrated in **CRM, Creative, Product**, and (b) **missing token families** in the DS contract (select/switch/alert components, gradients/borders/motion roles, data-viz, density) that force app-local drift where the DS doesn't yet cover the need.
- Drift can only ratchet **down**: `qa` gates the debt per-app.

---

## 1. The design system: three packages

| Package | Path | Provides | How apps pull it in |
|---|---|---|---|
| `@wa-aas/design-system-base` | `design_system/base` | **Tokens/CSS only** — primitives, generated staging, semantic light/dark themes, `component.css`, utilities. Exports `style.css`, `tokens.css`, `tokens/*`. No React. | 1 `@import` per app in that app's CSS entrypoint |
| `@wa-aas/ui-kit` | `design_system/base/mirrored-components` | **Canonical component package.** A facade — its `./primitives` export resolves to `apps/app-shell-app/shell_components`. Also `./features`, `./vite`, `./astro`, `./tokens.css`. | Every app imports it — heavily |
| `@wa-aas/ui` (legacy) | `libraries/platform/ui` | Same `src` target (app-shell `shell_components`), ~60 radix component subpaths. Being retired. | **Only 2 direct importers left** |

Both tokens and components funnel through `app-shell-app`: `shell_components/` for React, `src/style/` layers for CSS. `ui-kit` is the migration target; the `ui` → `ui-kit` swap is essentially done.

---

## 2. How each app ingests the DS

### CSS / tokens
Each app has **one CSS entrypoint** (`apps/<app>/src/style/app.css`, or `root.css` / `index.css` / `globals.css`) that `@import`s the design-system-base primitives entrypoint. That cascade pulls in semantic + component CSS; the app then layers its own `tokens.css` / `theme.css` on top.

Intended layer order (`STYLE_OWNERSHIP.md`):
1. Fonts
2. Tailwind source config
3. Shared UI tokens
4. App-shell palette / brand / loader / baseline
5. Base typography
6. Shared semantic theme
7. App-local tokens
8. App-local theme
9. Legacy bridge files (migration only)

All 12 app groups wire the base import. App-local token declarations total ~4,964 across 21 theme files.

### Components
Apps import `@wa-aas/ui-kit/primitives` (+ `/features`). Consumption is broad and real:

| App | ui-kit import sites | App | ui-kit import sites |
|---|--:|---|--:|
| app-shell | ~439 | finance | ~44 |
| creative | ~136 | customer-success | ~34 |
| crm | ~68 | chat | ~32 |
| project-management | ~19 | product | ~16 |
| legal | ~7 | game / tech | ~2 each |

Legacy `@wa-aas/ui` direct importers remaining: **app-shell** and **project-management** only.

---

## 3. What's hand-rolled (the gaps)

### 3.1 Hand-rolled native `<button>` elements — 3,308 total
Baseline is ratchet-guarded (`check:handrolled-buttons`) so it can only shrink. These bypass the DS `<Button>` (loading / icon-sm/lg / xs / pressed / CloseButton variants).

| App | Count | App | Count |
|---|--:|---|--:|
| crm-tool | 1,229 | project-management | 209 |
| creative-app | 721 | product-app | 184 |
| app-shell | 567 | finance | 49 |
| chat | 273 | customer-success | 27 |
| | | tech / game / legal | <25 each |

### 3.2 Raw-value token debt
Last full audit (2026-06-04): **153 debt files / 4,325 findings** across 11,750 files scanned.

- Largest buckets: **Creative** and **Product** transitional/generated surfaces — Figma/plugin mirror tabs using raw Tailwind palette utilities + raw color literals.
- In app CSS specifically: **715 raw units, 28 raw effects, 27 raw typography**, but **0 raw colors** (color is fully tokenized).

### 3.3 Bespoke shells that sidestep shared chrome
- **CRM** is an entirely bespoke `.crm-*` command-bar shell — not the shared component chrome.
- success / legal / product / tech share `WorkspaceAppFrame`, enriched via `workspace-surface-enrichment.css`.

---

## 4. Structural gaps in the DS surface itself

From `DESIGN_SYSTEM_GAP_CHECKLIST.md` — the token **contract** is missing families, which forces app-local drift where coverage doesn't exist yet:

- **Component tokens** for `select`, `switch`, `alert` (button / input / badge / card / dialog / popover / tooltip / table / tabs already exist).
- **DTCG sources** for gradients, border roles, full motion roles.
- **Elevation**: scrim, floating-control, sticky-header, overlay-surface (levels / modal / popover / toast / hover exist).
- **Motion**: drawer, tooltip-popover, loader-shimmer, reduced-motion, attention roles (duration/easing primitives exist).
- **Data-viz**: only `chart-1..5` exist — insufficient for accessible analytics (categorical / sequential / diverging / axis / grid / threshold).
- **Density / responsive-mode** tokens (compact/standard/spacious → component sizes, row heights, touch targets, sidebar widths).
- **Token doc metadata** (ownership, deprecation/replacement, contrast-pair, intended surface, allowed consumers) — CSS-only semantic/app tokens are not metadata-backed.

---

## 5. Enforcement — drift is CI-gated downward

`bun run qa` runs, among others:

- **Design token debt gate** (`quality:design-tokens`)
- **App style contract** (`quality:app-style-contracts`)
- **Hand-rolled button ratchet** (`check:handrolled-buttons`)
- **Shell CSS ownership** (`quality:shell-css`)
- **Accessible token contrast** (WCAG AA) + **device-surface** contract

`qa:fast` runs the first three. New hand-rolled buttons and new raw values **fail the build per-app**, so both backlogs can only shrink.

---

## 6. Recommended focus order

1. **CRM + Creative** carry the bulk of both backlogs (button + raw-value). Tokenize *promoted* runtime route surfaces before generated/mirror folders.
2. **Retire the last 2 legacy `@wa-aas/ui` importers** (app-shell, project-management) to make `ui-kit` the sole component path.
3. **Add the missing component-token families** (`select`, `switch`, `alert`) and **data-viz tokens** — these unblock app-local drift at the source rather than firefighting it downstream.
4. Decide whether generated Figma/plugin mirror surfaces stay in the production debt gate or move to a separate, documented cleanup path (they currently inflate the debt count).

---

## Refreshing the numbers

- **Token debt (live):** `bun run audit:design-tokens` (or `bun run quality:design-tokens` for the fail-on-debt gate).
- **Hand-rolled buttons (live):** `node apps/app-shell-app/platform-ops/scripts/quality/check-handrolled-buttons.mjs` — baseline at `apps/app-shell-app/platform-ops/scripts/quality/handrolled-button-baseline.json`.
- **Per-app CSS inventory:** `bun run --cwd design_system/base generate:app-tokenization-checklists`.

## Sources

- `.agents/knowledge-base/design system/` — `STYLE_OWNERSHIP.md`, `DESIGN_SYSTEM_GAP_CHECKLIST.md`, `INDEX.md`, `TOKEN_LIFECYCLE.md`.
- `design_system/base/package.json`, `libraries/platform/ui/package.json`, `design_system/base/mirrored-components/package.json`.
- `scripts/quality/run-qa.mjs`, `run-qa-fast.mjs`.
