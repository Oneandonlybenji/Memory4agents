# Chart Audit & Improvement Plan

_Date: 2026-06-18 · Scope: every chart surface in the repo · Author: Claude Code_

## TL;DR

The repo standardizes on **recharts 2.15.2** for data viz, used across **223 import
sites**. Once you strip the duplicates (app-shell `src/sandbox/` staging copies, vendored
community demos, and the mirrored `sites/` tree), that's roughly **~140 distinct chart
surfaces** in ~11 apps. The foundation is decent — a 12-colour DS palette
(`--chart-1`…`--chart-12`) exists in both light and dark themes, and the main apps already
draw chart colours from tokens. But there is **no shared chart primitive**: every surface
re-imports recharts and re-wires `ResponsiveContainer` + axes + grid + tooltip by hand,
against **two competing half-standards** that almost nobody uses outside their home app.

The five highest-leverage fixes, in order:

1. **Promote one chart primitive into `@wa-aas/ui`** and converge apps onto it (today the
   good one is app-local and used by 3 files).
2. **Add accessibility** — **0 of ~140 surfaces** use recharts' built-in `accessibilityLayer`.
3. **Clear the colour-token debt** concentrated in **product-app (15 files)** and the
   **app-shell sandbox community demos (11 files)**.
4. **Lazy-load / shared-chunk recharts** — it's a heavy dependency (lodash + victory-vendor
   + d3 modules) imported at ~140 sites with no code-splitting.
5. **Drop the stray `recharts` dep from `design_system/tokens/JSON`** (declared, never
   imported) and **evaluate** the recharts 2 → 3 upgrade.

---

## 1. What "charts" means here

| Library | Status | Notes |
| --- | --- | --- |
| **recharts 2.15.2** | The standard | 223 import sites; pinned identically everywhere. |
| d3 / victory-vendor | Transitive | Pulled in *by* recharts, not used directly. |
| "chart" text matches elsewhere | Not charts | Flowcharts, org-charts, workflow-builder nodes, Gantt/swimlane diagrams, "ComputerSkills" — excluded from this audit. |

### 1.1 Distinct surfaces vs. raw import count

The headline 223 is import-sites, inflated by known duplication:

| Area | recharts files | Real surfaces? |
| --- | ---: | --- |
| `apps/app-shell-app` | 99 | **~25 real.** Breakdown: `src/sandbox/` **63** (pre-migration staging copies — see memory `sandbox-page-migration`), `sandbox-apps/` **11** (vendored community demos), `platform/` (workspace-ui) **15**, `shell_pages/` **9**, `shell_components/` **1**. |
| `apps/crm-app` | 36 | mostly real |
| `apps/product-app` | 23 | real |
| `apps/creative-app` | 22 | real |
| `apps/finance-app` | 20 | real |
| `apps/project-management-app` | 8 | real |
| `apps/customer-success-app` | 5 | **4 are `sites/` mirrors** of the top-level `sites/` tree |
| `sites/wa-aas` | 4 | overlaps customer-success mirror |
| `sites/leadcarvan` | 2 | overlaps customer-success mirror |
| `apps/tech-app` | 2 | real |
| `apps/chat-app` | 2 | real |

> When you fix charts, fix the **owning** copy. The 63 `src/sandbox/` files and the
> `customer-success-app/sites/**` mirror are duplicates that should converge on (or be
> deleted in favour of) their real owners — don't fan a chart fix across all 223.

---

## 2. Strengths (don't regress these)

- **One library, one version.** recharts 2.15.2 is pinned consistently — no
  recharts/chart.js/visx zoo to reconcile.
- **A real DS palette exists.** `--chart-1` … `--chart-12` are defined in
  `design_system/tokens/CSS/themes/{light,dark}.css`, plus `--crm-chart-tooltip-*` and a
  `--sandbox-chart-fallback`. **79 recharts files already reference `var(--chart-*)`** — the
  palette has genuine adoption.
- **Two reusable wrappers already exist** (they just need to merge — see §3.1):
  - `apps/app-shell-app/shell_components/chart.tsx` — a shadcn-style
    `ChartContainer` / `ChartTooltipContent` / `ChartLegendContent` system with
    theme-aware CSS-var injection and `ResponsiveContainer` baked in. This is the good one.
  - `apps/crm-app/crm_components/CrmRechartsTooltip.tsx` — a token-driven recharts `Tooltip`
    wrapper (`--crm-chart-tooltip-*`), adopted by **33 CRM files** (there's even a
    `refactor-crm-tooltips.mjs` codemod that drove the rollout).

---

## 3. Findings & recommendations

### 3.1 🔴 No shared chart primitive — two half-standards, low adoption

**Evidence.** ~140 distinct surfaces import recharts directly and hand-roll the same
scaffolding (`ResponsiveContainer`, `CartesianGrid`, `XAxis`/`YAxis`, `Tooltip`). The good
abstraction (`ChartContainer`) is **used by only 3 files** because it lives in
`apps/app-shell-app/shell_components/` — app-local, so other apps can't import it without
crossing the `apps/** must not import other apps` boundary. CRM instead grew its *own*
tooltip wrapper (33 files). Net: duplicated axis/grid/tooltip styling, drift in spacing,
radii, number formatting, and dark-mode behaviour across apps.

**Recommendation.**
1. Promote a single chart primitive to **`@wa-aas/ui`** (or a dedicated
   `@wa-aas/ui-charts`). Start from `shell_components/chart.tsx` — it's the most complete:
   container + tooltip + legend + theme-var injection.
2. Fold `CrmRechartsTooltip`'s token-driven `contentStyle` into the shared
   `ChartTooltipContent` so CRM's 33 sites converge instead of forking.
3. Provide thin presets (`<LineChartCard>`, `<BarChartCard>`, `<DonutChartCard>`) that
   default the palette to `--chart-1…12`, wire `accessibilityLayer`, and standardize number
   formatting — so a new chart is a few lines, not 40.
4. Migrate app-by-app (CRM and finance first — highest real surface count), then delete the
   per-app scaffolding.

### 3.2 🔴 Accessibility — universal gap

**Evidence.** **0** files use recharts' built-in `accessibilityLayer` prop (keyboard
navigation + screen-reader announce-on-focus, available in recharts 2.x). No charts pair the
SVG with a visually-hidden data table fallback.

**Recommendation.** Set `accessibilityLayer` by default in the shared primitive (one prop,
flips it on everywhere it's adopted). For the data-dense dashboards (finance, product,
analytics), add an off-screen `<table>` rendered from the same series data as the
screen-reader fallback. Treat this as a WCAG line item, not a nice-to-have.

### 3.3 🟡 Colour-token debt concentrated in two clusters

**Evidence.** Hardcoded `#rrggbb` literals inside recharts files appear in **product-app
(15 files)** — notably `product_pages/tracking-app/*` (dashboard, funnels, events, reports,
alerts, journeys) and `product_components/offer-creation/screens/*` — and in **app-shell
`sandbox-apps/` (11 files)**, which are vendored community demos. The mainstream apps (CRM,
finance, creative, analytics) are already on `var(--chart-*)`; the app-shell analytics page
alone has 27 token references and **0** hex literals.

**Recommendation.** Run a scoped token-migration on product-app's chart files
(map ad-hoc hex → nearest `--chart-N`); this is the same shape as the existing CRM tooltip
codemod. The `sandbox-apps/` demos are lower priority (isolated, not production surfaces) —
either tokenize on adoption or leave behind a `--sandbox-chart-fallback` note.

### 3.4 🟡 Performance — recharts is heavy and eagerly imported everywhere

**Evidence.** recharts pulls `lodash`, `victory-vendor` (d3 bundle), `react-smooth`, etc.
(per `bun.lock`). It's imported at ~140 sites across every app surface with no dynamic
import or shared-chunk strategy, so each app route that shows a chart bundles the full lib.

**Recommendation.** In the shared primitive, lazy-load recharts behind
`next/dynamic` (`{ ssr: false }`) with a skeleton, so chart code splits out of the initial
route bundle. Confirm the workspace dedupes recharts to one copy (the app-shell
`createSubAppNextConfig` already aliases `recharts@2.15.2 → recharts` — extend that pattern
so subapps share one instance). Measure with the existing perf harness before/after.

### 3.5 🟡 `design_system/tokens/JSON` declares recharts but never imports it

**Evidence.** `design_system/tokens/JSON/package.json` lists `"recharts": "2.15.2"`, but
**no file in that package imports recharts**. A tokens package should not carry a chart
runtime dependency.

**Recommendation.** Remove the stray dependency (low-risk; it's unused). This keeps the
design-system layer free of runtime UI libs.

### 3.6 🟢 Version currency — evaluate recharts 2 → 3

**Evidence.** Repo pins **recharts 2.15.2**; the current published version is **3.8.1** — a
full major behind. recharts 3 brings improved TypeScript types and accessibility, but 2 → 3
has breaking changes (component API / internal state).

**Recommendation.** **Evaluate**, don't auto-upgrade. Because adoption is fragmented today,
the upgrade cost is ~140 sites. Sequence it *after* §3.1: once charts route through one
`@wa-aas/ui` primitive, a 2 → 3 bump is a single-package change instead of a repo-wide sweep.

### 3.7 🟡 No shared number/label formatting

**Evidence.** `ChartTooltipContent` does `item.value.toLocaleString()`; CRM and product
charts format inline and inconsistently (currency vs raw vs abbreviated). Axis tick
formatting is per-file.

**Recommendation.** Expose `valueFormatter` / `labelFormatter` presets (currency, percent,
compact) on the shared primitive so finance shows `$1.2M` and product shows `1,234`
consistently.

---

## 4. Suggested sequencing

| Phase | Work | Effort | Payoff |
| --- | --- | --- | --- |
| **P0** | Promote `ChartContainer` → `@wa-aas/ui`; add `accessibilityLayer` default; fold in CRM tooltip tokens & formatting presets | M | Unlocks every other fix; closes a11y gap at the source |
| **P1** | Migrate CRM (33) + finance (20) onto the shared primitive; delete per-app scaffolding | M–L | Biggest real-surface coverage |
| **P1** | Tokenize product-app chart hex (15 files) via codemod | S | Clears the bulk of colour debt |
| **P2** | Lazy-load + dedupe recharts; measure bundle | S–M | Route bundle size |
| **P2** | Remove stray recharts dep from `tokens/JSON`; reconcile `src/sandbox/` + `sites/` duplicate copies | S | Hygiene; shrinks the 223 → real count |
| **P3** | Evaluate recharts 3.x once charts are centralized | M | Long-term maintenance |

## 5. Verification notes (how these numbers were derived)

- Import sites: `rg -l "from 'recharts'"` excluding `node_modules`, `mirrored-components`.
- Duplication segmentation: per-subtree counts under `apps/app-shell-app/{src/sandbox,
  shell_pages,platform,sandbox-apps,shell_components}`; `customer-success-app/sites` vs
  top-level `sites/`.
- Hex debt: per-file `#rrggbb` scan over the recharts file set.
- Palette: `--chart-*` token grep in `tokens/CSS/themes/{light,dark}.css`; `var(--chart-`
  adoption = 79 files.
- a11y: `accessibilityLayer` grep = 0.
- Version: `npm view recharts version` → 3.8.1; repo lockfile/package.json → 2.15.2.
- tokens dep: `recharts` in `tokens/JSON/package.json` with 0 source imports.
