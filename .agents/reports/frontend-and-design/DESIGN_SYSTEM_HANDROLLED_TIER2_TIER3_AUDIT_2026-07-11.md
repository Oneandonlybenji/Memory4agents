# Hand-Rolled Component Audit — Tier 2 & Tier 3

**Date:** 2026-07-11 · **Scope:** `apps/**` (excl. node_modules, build output, `*.solid.tsx`, `*.generated.*`, `clientSuccessSites/`)
**Regenerate:** `bun run report:ds-handrolled` (add `--json` for machine output). Report-only — never fails.
**Related gates (Tier 1, ratcheted):** `check:handrolled-components` (button/input/checkbox/radio/select/textarea/label/form/table/img/hr/details).

This covers the debt the ratchet **cannot** gate reliably. Tier 2 is heuristic (false-positive-prone); Tier 3 has no grep signal for hand-rolled clones, so it's reported as DS **adoption** instead.

---

## Tier 2 — composite hand-rolled widgets (role=/className heuristic)

Prefer the DS component. Counts approximate.

| Count | Pattern | DS component |
|--:|---|---|
| 99 | `role="alert"` | `Alert` / `Sonner` |
| 91 | `animate-spin` | `Spinner` |
| 35 | `role="dialog"` | `Dialog` / `Modal` / `Sheet` |
| 15 | `role="progressbar"` | `Progress` |
| 8 | `role="tablist"` | `Tabs` |
| 4 | `role="menu"` | `DropdownMenu` / `Menubar` |
| 3 | `role="switch"` | `Switch` |
| 1 | `role="alertdialog"` | `AlertDialog` |
| 1 | `role="tooltip"` | `Tooltip` |
| **257** | **total composite signals** | |

**Why report-only:** `animate-spin` is also the DS `Spinner`'s own internal class; `role="alert"`/`role="status"` are often legitimate live-region ARIA on non-widget elements. Gating these would generate false pressure. Triage manually; the highest-value real targets are `role="dialog"` (35 → `Dialog`/`Sheet`) and the `role="tablist"`/`role="switch"`/`role="menu"` widgets.

---

## Tier 3 — DS component adoption (no hand-rolled-clone grep signal)

Low/zero adoption on a *common* component ⇒ likely hand-rolled with divs ⇒ **manual audit target**. High adoption = healthy (apps use the DS).

**Caveats:** the `<Name` JSX count does not distinguish a DS import from a same-named **app-local** component. Confirm the import source before concluding. Names are the REAL exported JSX names — verified 2026-07-11 against the ui-kit primitives barrel: `chart.tsx` exports `ChartContainer` (there is no `<Chart>`), `sonner.tsx` exports `Toaster`, `resizable.tsx` exports `ResizablePanelGroup/Panel/Handle`. **Availability confirmed: every component below is already exported from `@wa-aas/ui-kit` — every gap here is an adoption gap, not a missing DS component.**

| Uses | Apps (of 12) | Component | Signal |
|--:|--:|---|---|
| 540 | 9 | `ChartContainer` | ✅ ADOPTED 2026-07-11 — wave wrapped 585 chart renders across 9 apps (was 1 use); creative-app production build green; only 2 doc-sample strings still show bare `ResponsiveContainer` |
| 4 | 1 | `DateRangePicker` | ⚠ low |
| 4 | 1 | `NavigationMenu` | ⚠ low |
| 5 | 1 | `HoverCard` | ⚠ low |
| 6 | 1 | `DatePicker` | ⚠ low |
| 6 | 1 | `Carousel` | ⚠ low |
| 6 | 2 | `Drawer` | ⚠ low |
| 6 | 1 | `Menubar` | ⚠ low |
| 6 | 3 | `Spinner` | — (vs 91 `animate-spin` in Tier 2 → real migration opportunity) |
| 7 | 6 | `Toaster` | — (this IS the sonner.tsx export; toast is covered) |
| 10 | 1 | `Breadcrumb` | ⚠ low |
| 10 | 8 | `Sidebar` | — |
| 11 | 2 | `Pagination` | ⚠ low |
| 12 | 3 | `Accordion` | — |
| 12 | 1 | `ResizablePanelGroup` | ⚠ low (single-app) |
| 14 | 7 | `Command` | — |
| 24 | 2 | `Popover` | ⚠ low |
| 24 | 1 | `AspectRatio` | ⚠ low |
| 62 | 4 | `Avatar` | — |
| 117 | 5 | `Slider` | — |
| 175 | 3 | `Skeleton` | — |
| 196 | 7 | `ScrollArea` | — |
| 404 | 10 | `Calendar` | healthy |
| 519 | 9 | `Progress` | healthy |
| 1165 | 8 | `Separator` | healthy |
| 4235 | 10 | `Badge` | healthy |
| 6170 | 10 | `Card` | healthy |

### Highest-signal manual-audit targets
1. ~~`ChartContainer`~~ — **DONE 2026-07-11**: adoption wave wrapped 585 chart renders (appearance-preserving `aspect-auto` + original sizing, configs mirror existing colors, `accessibilityLayer` gained on every chart); 540 uses across 9 apps now; creative-app production build green. Residual: 2 documentation code-sample strings only.
2. **`Spinner` (6 uses) vs `animate-spin` (91)** — the clearest hand-rolled-vs-DS gap; ~85 hand-rolled spinners could adopt DS `Spinner`.
3. **`role="dialog"` (35)** — hand-rolled modals that should be DS `Dialog`/`Sheet`.
4. **Low-adoption interactive widgets** (`Popover`, `Drawer`, `Pagination`, `HoverCard`) — spot-check whether div-based clones exist where these aren't imported.

### Correction log
- **2026-07-11:** initial capture listed `Chart`/`Sonner`/`Resizable` at 0 adoption — measurement artifacts from grepping kit names instead of exported JSX names. Corrected to `ChartContainer` (1), `Toaster` (7, the real sonner export), `ResizablePanelGroup` (12). No DS component is missing from the ui-kit barrel.

---

## What is / isn't enforced

| Tier | Coverage | Enforcement |
|---|---|---|
| **Tier 1** | button, input, checkbox, radio, select, textarea, label, form, table, img, hr, details | 🟢 **Ratchet gate** (`check:handrolled-components`, in `qa`) — fails on increase |
| **Tier 2** | role/className composite widgets | 🟡 **Report-only** (`report:ds-handrolled`) — too noisy to gate |
| **Tier 3** | no-tag DS components (Card, Badge, …) | 🟡 **Report-only adoption** — hand-rolled clones not grep-detectable; manual audit |
