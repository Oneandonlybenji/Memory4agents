# Design-System Adoption Program — WA-AAS App Surfaces

## 1. Executive summary

Across the 12 app surfaces, component-layer adoption of the shared kit is genuinely strong — `@wa-aas/ui-kit` is the dominant import in nearly every app (578 sites in app-shell, 356 in product, 191 in finance, 180 in project-management) and most "app-local" components are legitimate composites, not reimplementations. The weak link is almost universally **tokenization and forms**: an automated `--app-css-<app>-*` codegen layer has laundered raw rem/px/dvh magic numbers into hashed "tokens" across 7 of 12 apps (app-shell ships 1247 of them); several apps run parallel local type/spacing ladders (`--crm-type-size-*`, `--creative-*`) instead of DS scale; one app (`product-app`) forks the entire DS palette in three `theme.css` files plus ~1711 literal Tailwind palette utilities; and `@wa-aas/forms-react` adoption is effectively **zero everywhere** despite hundreds of hand-rolled fields. Two surfaces are essentially un-DS'd (`front-end` placeholder, and the misplaced `customer-success/Active/*` marketing sites). The highest-leverage moves are: kill the app-tokenization codegen, add a handful of missing DS primitives (forms, EmptyState, MetricCard, PageHeader, ResponsiveTable, dark `--status-*-soft`), and ship lint rules so none of it regenerates.

## 2. Adoption scorecard (worst first)

| App | Tokens source | Components source | DS score | Effort |
|---|---|---|---|---|
| `apps/front-end` | App-local hardcoded `:root` (7 hex, raw px fonts/spacing); **no DS import** | Hand-rolled `PublicRoute.tsx`; **no `@wa-aas/ui`** | **none** | S |
| `apps/product-app` | DS primitives imported, BUT **3 subapp `theme.css` redefine the full palette** (~230 hex/oklch/rgba), ~55 `--app-css-product-app-*`, Figma `--roadmap-*-generated-hex-*` | `@wa-aas/ui-kit` (356) but ~1711 literal Tailwind palette utilities | partial | L |
| `apps/app-shell-app` | Real DS imports + a layered **1247-var `app-module-tokens.css`**, local 106-hex `palette.css`, `legacy-token-bridge.css` (`!important`) | `@wa-aas/ui-kit` (578); shell_components is the kit's authoring home | partial | L |
| `apps/creative-app` | DS primitives + sandbox theme chain, BUT **~796 inline `fontSize` literals**, ~427 `--creative-*`, 113 `--app-css-creative-app-*` | `@wa-aas/ui-kit` (135) + 3 duplicates (toast/skeleton/command) | partial | L |
| `apps/crm-app` | DS-driven color/spacing (near-zero hex), BUT **40-step `--crm-type-size-*` ladder at ~2581 inline `fontSize` sites** | `@wa-aas/ui-kit` (135) + local command/pagination/table/toast/select/modal dupes | partial | L |
| `apps/chat-app` | DS theme + semantic color (641) / typography (780) / `--dt-px-*` (751) — clean; 2 hashed `--dt-color-*` | `@wa-aas/ui-kit` (167) but hand-rolls drawer/dropdown/skeleton/2 modals + ~41 raw fields | partial | M |
| `apps/legal-app` | DS semantic tokens widely used, BUT **~60 `--app-css-legal-app-*`** carry all spacing/radius/border | `@wa-aas/ui-kit` (broad); 2 dup toast wrappers; hand-rolled forms | partial | M |
| `apps/game-app` | All **color** via DS semantic tokens (0 hex), BUT ~39 raw rem font/spacing/radius | Declares `@wa-aas/ui-kit` but **imports 0**; everything hand-rolled CSS classes | partial | M |
| `apps/customer-success-app` | DS package + app-shell success theme; all vars resolve | `@wa-aas/ui-kit/primitives` only | **strong** | M |
| `apps/finance-app` | DS tokens throughout; **0 hex, 0 rgb/hsl, 0 staging** | `@wa-aas/ui-kit/primitives` (191) | **strong** | M |
| `apps/project-management-app` | DS surface CSS + `--projects-*` bridge mapping fully onto DS; **0 hex, 0 staging** | `@wa-aas/ui-kit` (180) + `@wa-aas/workspace-ui`; 1 stray legacy `@wa-aas/ui/dialog` | **strong** | M |
| `apps/tech-app` | DS semantic tokens (0 hex in code), BUT **95 `--app-css-tech-*`** carry spacing/radius | `@wa-aas/ui-kit/primitives` (~50 across 40 files) | **strong** | M |

## 3. Cross-cutting themes (recurring drift)

1. **The `--app-css-<app>-*` codegen layer is the single most widespread anti-pattern.** A repo "app-tokenization" codemod has laundered raw literals (`100dvh`, rem, px, deg) into content-hashed local vars that bypass the DS scale: **app-shell (1247)**, **tech (95, ~189 refs)**, **legal (~60, ~104 refs)**, **product (~55, ~150 refs)**, **creative (113, 239 refs)**, customer-success (1), chat (2). These are *staging artifacts shipped to production*. They must be unwound to DS spacing/radius/size tokens, not preserved.

2. **Hand-rolled forms / near-zero `@wa-aas/forms-react`.** Adoption is ~0 everywhere (only `crm-app`'s `PublicFormPreview` uses it). Hot spots: customer-success **19 `*Dialog.tsx` forms**, finance **7 modals (~300 field elements)**, project-management `TaskCreatePanel`/`TaskDetailPanel` (~101 inputs/84 selects), product tracking-app, chat (~41 fields), creative (~51), legal `contract-builder`, app-shell (~88 `<input>`), game.

3. **Parallel local type/spacing scales instead of DS.** crm `--crm-type-size-*`/`--crm-radius-*` (40 steps, 2581 inline `fontSize` sites), creative `--creative-*` (427 vars) + 796 inline `fontSize`, game raw rem fonts, front-end raw px. Typography is the recurring blind spot even in otherwise-clean apps.

4. **Hardcoded color palettes / literal Tailwind palette.** Worst: **product-app** forks the shadcn palette in 3 `theme.css` (~230 literals) and uses **~1711 `bg-gray-*`/`text-blue-*`** utilities across 37 files; front-end (7 hex); the misplaced customer-success `Active/*` sites (1104 vendored shadcn + 6 local `tokens.css`). Most *other* apps are clean here.

5. **Duplicated kit primitives.** Command palette (crm, creative), toast wrappers (creative, crm, **legal ships 2 copies**), skeletons (chat, creative, crm), overlays/menus (chat `SlideOutPanel`+`ActionDropdown`, crm modals/select, customer-success table/select/progress, finance `date-range-selector`), pagination (crm). These carry real a11y (focus trap/ESC/ARIA) the kit already solves.

6. **`text-[var(--token)]` arbitrary-value escape hatch.** Token-backed but verbose and typo-prone: finance (313), legal (183), chat `--dt-px-*`. Low severity — polish, not debt — but worth a named-utility solution.

7. **Misplaced / dead surfaces polluting audits.** customer-success `Active/*` marketing sites belong in `/sites`; creative ships stale `*_advanced_dupe` route dirs; app-shell `legacy-token-bridge.css` is an `!important` band-aid masking retired drift.

## 4. Design-system GAPS (missing primitives forcing roll-your-own)

These are the highest-leverage fixes — adding them once removes duplication across many apps. Author in `apps/app-shell-app/shell_components` and regenerate `@wa-aas/ui-kit`; add tokens under `design_system/base/tokens`.

| Gap | Add to | Evidence (apps forced to roll their own) |
|---|---|---|
| **Schema-driven form layer adoption** (the lib exists — `@wa-aas/forms-react` — but isn't wired in apps) | make it a dependency + reference pattern | Every app; ~0 adoption |
| **MetricCard / KPI tile** | `@wa-aas/ui` | finance `FinanceKpiCard`, product `metric-card`, legal `legal-metric-card` |
| **PageHeader / page-frame scaffold** | `@wa-aas/ui` | finance `FinancePageHeader`, legal `LegalPageFrame`, crm `CrmPageKit`, product `page-header` |
| **EmptyState** (icon/title/description/action) | `@wa-aas/ui` | product `EmptyState` (no kit equivalent) |
| **ResponsiveDataTable** (sortable + search + card-collapse) | `@wa-aas/ui` | tech `ResponsiveDataTable`, crm `CrmDataTable` |
| **SearchField** | `@wa-aas/ui` | finance `FinanceSearchField` |
| **StatusBanner / Alert / Callout** | `@wa-aas/ui` | game `.game-error`, recurring status banners |
| **Dark-mode `--status-*-soft` tokens** | `design_system/base` | customer-success ~30–40 `color-mix(...var(--status-*)...)` dark derivations |
| **Named typography utilities** (`text-caption`, `text-body`, …) mapping DS `--typography-font-size-*` | `design_system/base` + Tailwind preset | finance (313 `text-[var(--typography-font-size-*)]`), legal (183), and removes the var-bracket escape hatch repo-wide |
| **Social brand color tokens** (`--brand-facebook`, etc.) | `design_system/base` | product `--product-social-*` hardcoded rgb |
| **Shared theme-toggle component/hook** | `@wa-aas/ui` / app-shell | customer-success bespoke `App.tsx` toggle + custom shadow |
| **(Optional) Mobile fullscreen modal** | `@wa-aas/ui` | tech `EnhancedModal` (pinch-to-fullscreen) |

Note: closing the **form, MetricCard, PageHeader, ResponsiveTable, and status-soft-token** gaps alone eliminates the bulk of the "partial" component drift across finance, legal, product, crm, customer-success, tech, and project-management.

## 5. Prioritized roadmap

### P0 — Stop the bleeding (root causes, highest impact)

1. **Retire the `--app-css-<app>-*` codegen layer.** Disable the app-tokenization codemod and migrate each hashed var to a DS spacing/radius/size token (or Tailwind scale). Touches **app-shell (1247 vars, drop `index.css` line 17 + migrate 13 CSS modules), tech (95), legal (~60), product (~55), creative (113), customer-success (1), chat (2)**. Effort: **L** (app-shell alone is L). This is the dominant cross-app drift.
2. **Delete forked palettes.** product-app: have the 3 subapp `theme.css` `@import @wa-aas/design-system-base/tokens.css` and keep only true overrides (~230 literals removed); app-shell: delete `palette.css` (106 hex) and rely on already-imported DS primitives; remove `legacy-token-bridge.css`. Effort: **M–L**.
3. **Sweep literal Tailwind palette utilities → DS semantic classes** (`bg-gray-*`→`bg-muted`, `text-blue-*`→`text-primary`/`text-status-*`). product-app ~1711 across 37 files. Codemoddable. Effort: **M**.
4. **Wire `@wa-aas/forms-react` and start the highest-density migrations:** finance (7 modals), customer-success (19 dialogs), project-management (`TaskCreate/DetailPanel`). Effort: **M–L per app**; do as one program with a shared pattern doc.
5. **Re-point the crm typography ladder centrally:** map `--crm-type-size-*`/`--crm-radius-*` (in `apps/app-shell-app/platform/app-shell/src/style/crm/tokens.css`) to DS tokens, then codemod the ~2581 inline `fontSize` sites. Single central definition → mechanical. Effort: **L**.
6. **front-end:** add `@wa-aas/design-system-base` dependency + import `tokens.css`, delete the local `:root` seed (removes all 7 hex at once). Effort: **S**.

### P1 — Consolidate components & finish forms

1. **Swap hand-rolled overlays/menus for kit primitives** — chat `SlideOutPanel`→sheet/drawer, `ActionDropdown`→dropdown-menu, `FileAttachment/CallTranscript`→dialog; crm command/pagination/select/modal/skeleton; customer-success table/select/progress; finance `date-range-selector`→Popover+Select; game's `.game-*` classes → Button/Input/Textarea/Card (it imports **0** kit components today). Touches chat, crm, customer-success, finance, game.
2. **De-duplicate toast/skeleton/command wrappers** onto kit `sonner.tsx`/`skeleton.tsx`/`command.tsx` — creative (toast/skeleton/command), crm (toast/skeleton), legal (2 toast copies → 1).
3. **Finish forms migration** for creative (~51 fields), chat (~41), legal `contract-builder`, product tracking-app, app-shell, game.
4. **Kill remaining inline typography literals** — creative ~796 `fontSize/fontWeight`, game raw rem → Tailwind/DS type tokens.
5. **Drop the last legacy `@wa-aas/ui` import** in project-management (`/dialog` → ui-kit Dialog) so the legacy surface can be retired.
6. **Replace hashed `--dt-color-*`** (chat `themeColors.ts`, `MessageBubble`/`ChatArea`) with named semantic tokens.

### P2 — Cleanup, polish, placement

1. **Relocate misplaced surfaces:** customer-success `Active/*` marketing sites → `/sites`; delete creative `*_advanced_dupe` route dirs.
2. **Promote the GAP components** (MetricCard, PageHeader, EmptyState, ResponsiveDataTable, SearchField, StatusBanner) into `@wa-aas/ui` so finance/legal/product/crm/tech stop re-deriving them.
3. **Add named DS typography utilities**, then convert `text-[var(--typography-font-size-*)]` (finance 313, legal 183) and `var()`-bracket escapes.
4. **Tokenize stragglers:** error-boundary inline styles (`padding:24`, `maxWidth:420`) across customer-success/project-management/tech/legal; product tracking-app `darkTooltipStyle`/chart strokes → `--border`/`--popover`/`--shadow-*`; promote product `--product-social-*` to DS; add DS dark `--status-*-soft` for customer-success.
5. **Prune dead deps:** tech-app `src/app/package.json` (~25 `@radix-ui/*` + cva/tailwind-merge/cmdk/vaul/input-otp) now unused — remove to prevent re-introducing local primitives.

### Quick automated wins
- **Codemod: literal Tailwind palette → semantic classes** (product-app first; reusable map).
- **Codemod: crm `fontSize` ladder** from a single re-pointed definition.
- **One-shot: disable the app-tokenization codemod** in CI so the `--app-css-*` blocks stop regenerating after migration.

## 6. Suggested guardrails (prevent regression)

Wire each into CI and flag it 🟢 LIVE in `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`. Most belong in the existing `bun run quality:design-tokens --fail-on-debt`, `quality:app-style-contracts`, and `audit:design-tokens` passes — extend them rather than inventing new gates.

1. **Biome/ESLint: ban hardcoded color literals** (`#rrggbb`, `rgb()/rgba()/hsl()`, named CSS colors) in `apps/**/*.{tsx,css}`, with an allow-list for vendored Figma SVG `imports/*`, `*.svg`, and legitimate color-tool code (creative `chroma.*`, finance invoice customizer). This is the single most valuable new lint rule.
2. **Ban literal Tailwind palette utilities** (`bg-gray-*`, `text-blue-*`, `bg-white/black`, etc.) via a Biome `noRestrictedClasses`-style check — forces `bg-muted`/`text-muted-foreground`/`bg-card`.
3. **Ban the codegen escape hatch:** lint that fails on `var(--app-css-*)` definitions/usages and on hashed `--dt-color-*` in app source — these must resolve to named DS tokens.
4. **Tighten `crm-token-usage.test.ts`:** it currently bans raw `px/rem` literals but *passes* `var(--crm-type-size-*)`/`var(--crm-radius-*)`, so the parallel ladder slips through. Flag those vars too; generalize the test to all apps' local type ladders.
5. **Ban app-local palette/`theme.css` redefinitions:** fail if an app `theme.css` redeclares DS semantic vars (`--primary`, `--background`, `--border`, …) instead of `@import`-ing `@wa-aas/design-system-base/tokens.css`.
6. **Forbid legacy `@wa-aas/ui` imports** (allow only `@wa-aas/ui-kit`) so the deprecated surface can be removed and stays removed.
7. **Discourage hand-rolled fields:** lint warning when a component defines `>N` raw `<input>/<select>/<textarea>` without `@wa-aas/forms-react` — nudge toward `FormRenderer/FieldRenderer`.
8. **Placement guard:** fail if marketing-site trees (vendored `components/ui/*`, local `tokens.css`) appear under `apps/**` instead of `/sites` (catches the customer-success `Active/*` class of regression).
9. **Enroll every app** in `quality:app-style-contracts` / `quality:design-tokens --fail-on-debt` with `--fail-on-debt`, and treat vendored Figma SVG hex and user-data-driven inline color (invoice brand color, builder element styles, brand-tag colors) as explicit allow-listed exclusions so the audits stay signal-rich.

---

# Appendix: Per-app raw findings

```json
[
  {
    "app": "apps/app-shell-app",
    "dsAdoption": {
      "tokensSource": "mix \u2014 index.css does import the real DS (@wa-aas/design-system-base/tokens/entrypoints/primitives.css + @wa-aas/ui-kit/tokens.css + @wa-aas/app-shell/style/*), but it then layers on a large app-local generated-token file (src/style/app-module-tokens.css, 1247 hashed --app-css-app-shell-app-* vars), a local primitive palette (src/style/palette.css, 106 raw hex), src/style/tokens.css, theme.css, and a legacy-token-bridge.css band-aid",
      "componentsSource": "@wa-aas/ui-kit (strong: 578 files import it). shell_components/ is the authoring source for the shared kit itself (package @wa-aas/ui, exports ./src/*), so it is the DS home, not duplication. Some app-local surfaces (src/app/components, shell_pages) still use raw <button>/<input> instead of kit primitives",
      "score": "partial"
    },
    "tokenDrift": [
      {
        "kind": "generated-token",
        "file": "apps/app-shell-app/src/style/app-module-tokens.css:148",
        "example": "--app-css-app-shell-app-size-003436988a: 34rem; (content-hashed app-local token, imported by index.css line 17)",
        "count": "~1247 hashed --app-css-app-shell-app-* definitions in one file"
      },
      {
        "kind": "generated-token",
        "file": "apps/app-shell-app/src/app/components/HomePageV2.module.css:4",
        "example": "animation-timing-function: var(--app-css-app-shell-app-motion-14a0640f93); transform: translateY(var(--app-css-app-shell-app-size-e0f3ea30db));",
        "count": "13 CSS modules consume the generated --app-css-app-shell-app-* vars (HomePageV2, HomePageV2Landing, ToolsPage, FrontEndWorkspace, webgl-scene-styles, etc.)"
      },
      {
        "kind": "hardcoded-color",
        "file": "apps/app-shell-app/src/style/palette.css:5",
        "example": "--palette-slate-950: #040411;  --palette-white: #ffffff; (local primitive palette that duplicates/overrides @wa-aas/design-system-base primitives already imported on index.css line 1)",
        "count": "~106 raw hex literals in this local palette file"
      },
      {
        "kind": "hardcoded-color",
        "file": "apps/app-shell-app/shell_components/AvatarLibrary.tsx:56",
        "example": "online: { color: \"#10b981\", label: \"Online\" } \u2014 status colors hardcoded instead of semantic status tokens",
        "count": "~tens of real hardcoded hex in shell_components TSX (e.g. AvatarLibrary, AccessibilityGuide swatch map #51A2FF/#C27AFF/...); note most src/app/components hex (~294) live in SVG device illustrations under controller/components and are legitimate art, not drift"
      },
      {
        "kind": "inline-style",
        "file": "apps/app-shell-app/shell_pages",
        "example": "pervasive style={{...}} carrying visual values (many wired to the generated --app-css vars)",
        "count": "~234 in shell_pages, ~163 in src/app/components, ~93 in shell_components"
      },
      {
        "kind": "other",
        "file": "apps/app-shell-app/src/style/legacy-token-bridge.css:1",
        "example": "[class~=\"bg-[rgba(16,24,40,0.8)]\"] { background-color: var(--light-app-code-surface) !important; } \u2014 a !important bridge that remaps historical hardcoded rgba Tailwind arbitrary-value classes onto DS vars",
        "count": "~dozens of arbitrary-value class remaps in one bridge file (indicates retired drift now band-aided rather than fixed at source)"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "Raw <button> elements in app surfaces",
        "file": "apps/app-shell-app/src/app/components (~187) and apps/app-shell-app/shell_pages (~113)",
        "shouldUse": "@wa-aas/ui-kit/button (Button) \u2014 many of these files already import ui-kit, so swap raw buttons for the kit primitive"
      },
      {
        "localComponent": "Raw <input> / hand-rolled fields",
        "file": "apps/app-shell-app/src/app/components (~88 <input>; only 1 file uses react-hook-form, 0 use @wa-aas/forms-react)",
        "shouldUse": "@wa-aas/forms-react (FormRenderer/FieldRenderer) + @wa-aas/ui-kit/input"
      },
      {
        "localComponent": "AvatarLibrary status-color map (online/away/busy hex)",
        "file": "apps/app-shell-app/shell_components/AvatarLibrary.tsx:56",
        "shouldUse": "promote to @wa-aas/ui \u2014 back status colors with DS semantic status tokens instead of inline hex"
      },
      {
        "localComponent": "AccessibilityGuide contrast swatch palette",
        "file": "apps/app-shell-app/shell_components/AccessibilityGuide.tsx:16",
        "shouldUse": "reference @wa-aas/design-system-base token values rather than re-declaring hex swatches (this is the kit's own a11y doc; should read tokens it documents)"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Retire the generated-token system: stop shipping src/style/app-module-tokens.css (1247 content-hashed --app-css-app-shell-app-* vars) and drop its import from src/style/index.css line 17. Migrate the 13 consuming CSS modules (HomePageV2, ToolsPage, FrontEndWorkspace, etc.) to real semantic tokens from @wa-aas/design-system-base / @wa-aas/ui-kit. Generated tokens are staging artifacts and must not be used in production surfaces."
      },
      {
        "priority": "P0",
        "action": "Delete the local primitive palette src/style/palette.css (106 raw hex) and rely solely on the already-imported @wa-aas/design-system-base primitives (index.css line 1). Map any app-only needs to DS semantic/surface tokens; do not redeclare --palette-* hex in-app."
      },
      {
        "priority": "P1",
        "action": "Eliminate src/style/legacy-token-bridge.css by fixing the source: replace the historical bg-[rgba(...)] arbitrary-value classes it remaps with DS token utilities, then remove the !important bridge (index.css line 19). It is masking drift rather than removing it."
      },
      {
        "priority": "P1",
        "action": "Replace raw <button>/<input> in src/app/components and shell_pages with @wa-aas/ui-kit Button/Input, and route forms through @wa-aas/forms-react (currently 0 usage). Audit the ~234/163/93 style={{...}} inline-style sites and move visual decisions to tokens/className."
      },
      {
        "priority": "P2",
        "action": "Clean inline hex inside the kit source shell_components (AvatarLibrary status colors, AccessibilityGuide swatches) to consume DS tokens, and add this app to bun run quality:app-style-contracts / quality:design-tokens --fail-on-debt so the generated-token and local-palette regressions are caught in CI."
      }
    ],
    "effort": "L",
    "summary": "app-shell-app is the flagship surface and already consumes the design system well at the component layer \u2014 578 files import @wa-aas/ui-kit, and shell_components is the authoring home for the shared kit itself, so component adoption is strong. The weak link is tokenization: alongside the real DS imports it layers a large app-local generated-token file (1247 hashed --app-css vars used by 13 CSS modules), a local 106-hex primitive palette, and an !important legacy bridge \u2014 all of which bypass the DS token contract. Forms are also entirely hand-rolled (no @wa-aas/forms-react)."
  },
  {
    "app": "apps/chat-app",
    "dsAdoption": {
      "tokensSource": "Imports the DS theme via the app-shell entrypoint: src/style/app.css imports libraries/platform/app-shell/src/style/semantic-theme.css (the @theme inline {} block that defines all --color-*, --typography-*, --radius-* and the --dt-px-* px scale), plus src/style/root.css imports @wa-aas/design-system-base/tokens/entrypoints/primitives.css. In components it consumes semantic color tokens (~641 var(--surface*/--muted-foreground/--primary/--border...) hits), typography tokens (~780 var(--typography-font-size-*) hits) and the DS px scale (~751 var(--dt-px-*) hits). No hardcoded hex/rgb/hsl outside vendored Figma SVGs; 0 text-[NNpx].",
      "componentsSource": "mix: heavy reuse of @wa-aas/ui-kit/primitives (the DS mirror = design_system/base/mirrored-components -> apps/app-shell-app/shell_components; ~167 import hits incl. Button, Badge, Input, Textarea, Dialog, Tooltip, ScrollArea, Tabs) plus @wa-aas/workspace-ui (~19) and @wa-aas/app-shell (~44), BUT alongside ~60 app-local chat_components, several of which hand-roll primitives the kit already ships.",
      "score": "partial"
    },
    "tokenDrift": [
      {
        "kind": "other",
        "file": "apps/chat-app/chat_components/AgentHomeView.tsx:346",
        "example": "h-[var(--dt-px-64)] md:h-[var(--dt-px-68)] ... rounded-[var(--radius-base)] size-[var(--dt-px-32)]",
        "count": "~751 var(--dt-px-*) usages"
      },
      {
        "kind": "generated-token",
        "file": "apps/chat-app/src/app/utils/themeColors.ts:102",
        "example": "['var(--dt-color-tgsffy)', [229, 9, 20]]  // hashed primitive color var (a raw red), not a semantic token; also ChatArea.tsx:1860 text-[var(--dt-color-on-strong)], MessageBubble.tsx:193 bg-[var(--dt-color-strong)]",
        "count": "4 var(--dt-color-*) usages (~2 are opaque hashed primitives)"
      },
      {
        "kind": "generated-token",
        "file": "apps/chat-app/src/style/app.css:20",
        "example": "/* app-tokenization tokens:start */ :root { --app-css-chat-app-size-3767c9bc01: 100dvh; } -- machine-generated app-local hash var (100dvh) consumed as h-[var(--app-css-chat-app-size-3767c9bc01)]",
        "count": "2 (app.css + root.css); tool-managed, owned by the app-tokenization codegen"
      },
      {
        "kind": "hardcoded-color",
        "file": "apps/chat-app/chat_components/ai-voice-interaction/imports/Screen3.tsx:77",
        "example": "<circle ... fill=\"var(--fill-0, #C6F432)\" />  // raw hex inside Figma-exported SVG markup",
        "count": "7 hex literals, all confined to vendored ai-voice-interaction/imports/* SVGs"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "SlideOutPanel (hand-rolled motion drawer + backdrop + focus trap)",
        "file": "apps/chat-app/chat_components/SlideOutPanel.tsx",
        "shouldUse": "@wa-aas/ui-kit sheet.tsx / drawer.tsx (Radix-based, already in the kit)"
      },
      {
        "localComponent": "ActionDropdown (hand-rolled menu with manual keyboard/roving-focus handling)",
        "file": "apps/chat-app/chat_components/ActionDropdown.tsx",
        "shouldUse": "@wa-aas/ui-kit dropdown-menu.tsx"
      },
      {
        "localComponent": "Skeletons (local Pulse helper using a custom .chat-skeleton-pulse class)",
        "file": "apps/chat-app/chat_components/Skeletons.tsx",
        "shouldUse": "@wa-aas/ui-kit skeleton.tsx / spinner.tsx as the pulse primitive (keep chat-specific layouts on top)"
      },
      {
        "localComponent": "FileAttachmentModal / CallTranscriptModal (hand-built modal shells)",
        "file": "apps/chat-app/chat_components/FileAttachmentModal.tsx",
        "shouldUse": "@wa-aas/ui-kit dialog.tsx / modal.tsx (OpenCrmDetailsDialog and the Inbox*Dialog screens already do this correctly)"
      },
      {
        "localComponent": "Hand-rolled form fields: ~16 raw <input>, ~15 raw <select>, ~10 raw <textarea>; zero @wa-aas/forms-react usage",
        "file": "apps/chat-app/chat_components/SettingsPanel.tsx",
        "shouldUse": "@wa-aas/ui-kit input/select/textarea/switch primitives, and @wa-aas/forms-react (FormRenderer/FieldRenderer) for the structured settings/schedule/meeting forms"
      },
      {
        "localComponent": "Sparse Button adoption: ui-kit Button imported at only ~4 sites while raw <button> + .btn-ghost utility classes are used pervasively",
        "file": "apps/chat-app/chat_components/AgentHomeView.tsx",
        "shouldUse": "@wa-aas/ui-kit button.tsx (variant=ghost/icon) for the non-trivial actions; triage rather than blanket-replace icon buttons"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Consolidate the hand-rolled overlay/menu primitives onto the kit: replace SlideOutPanel with @wa-aas/ui-kit sheet/drawer, ActionDropdown with dropdown-menu, and FileAttachmentModal/CallTranscriptModal with dialog/modal. These are the genuine component-drift items and they also carry accessibility (focus trap, ESC, ARIA) that the kit already solves."
      },
      {
        "priority": "P0",
        "action": "Stop using opaque hashed primitive color vars: replace the ~2 var(--dt-color-XXXXXX) usages (e.g. var(--dt-color-tgsffy) in src/app/utils/themeColors.ts, var(--dt-color-strong)/--dt-color-on-strong in MessageBubble/ChatArea) with named semantic tokens (--surface-*/--text-*/--brand-*). Hashed --dt-color-* are codegen primitives, not a stable contract."
      },
      {
        "priority": "P1",
        "action": "Adopt @wa-aas/forms-react (FormRenderer/FieldRenderer) and ui-kit input/select/textarea/switch for the ~41 raw form fields (SettingsPanel, ScheduleMeetingPanel, SMSManager/EmailManager pages) so validation, labels, and error UX come from the shared layer instead of per-field markup."
      },
      {
        "priority": "P1",
        "action": "Increase Button adoption: route the substantive actions through ui-kit button.tsx (Button is currently imported at only ~4 sites despite widespread raw <button>/.btn-ghost). Triage icon-only buttons separately; the goal is one styled Button source, not eliminating every native element."
      },
      {
        "priority": "P2",
        "action": "Leave the --dt-px-* scale (~751 uses) and the app-tokenization var (--app-css-chat-app-size-*) as-is: --dt-px-* is the published DS px scale (defined in semantic-theme.css @theme inline {} and used by the kit's own shell_components), and the hash var is owned by codegen between its tokens:start/end markers. Optionally migrate the most common --dt-px-* sizes to Tailwind spacing utilities for readability, but it is not token debt."
      },
      {
        "priority": "P2",
        "action": "Confirm verdict with the repo's own audits rather than prefix-inference: run bun run quality:design-tokens --fail-on-debt and bun run quality:app-style-contracts for chat-app, and treat the vendored ai-voice-interaction/imports/* Figma SVG hexes as out-of-scope (regenerated assets, not app styling)."
      }
    ],
    "summary": "chat-app is in good token shape: it pulls semantic color (~641 hits) and typography (~780 hits) tokens from the DS theme, has no hardcoded hex/rgb/hsl outside vendored Figma SVGs, and its ~751 var(--dt-px-*) usages match the published DS px scale (defined in the @theme inline block and consumed by the kit's own shell_components), so they are not drift. The real gap is component-level: it heavily reuses @wa-aas/ui-kit primitives yet still hand-rolls a drawer (SlideOutPanel), a dropdown (ActionDropdown), skeletons, two modals, and ~41 raw form fields with zero @wa-aas/forms-react. Tighten the component layer and a couple of hashed --dt-color-* usages and it is essentially DS-compliant.",
    "effort": "M"
  },
  {
    "app": "apps/creative-app",
    "dsAdoption": {
      "tokensSource": "mix \u2014 DS primitives imported directly (src/style/app.css imports @wa-aas/design-system-base/tokens/entrypoints/primitives.css), semantic color/theme tokens come DS-backed through the app-shell sandbox chain (src/app/style/sandbox-design-tokens.css maps --background/--foreground/--primary/--border/--ring \u2192 --sandbox-theme-* \u2192 app-shell tech/tokens.css --palette-shell-*/--dark-* \u2192 design_system/tokens/CSS/themes/*), PLUS two app-local non-DS namespaces: ~113 codemod-hashed --app-css-creative-app-* generated vars and ~427 --creative-* custom design vars.",
      "componentsSource": "mix \u2014 strong reuse of @wa-aas/ui via the @wa-aas/ui-kit barrel (135 named imports of Button, Card/CardContent/CardHeader/CardTitle, Input, Textarea, Badge, cn across pages + creative_components; landing-page-builder is itself hosted in the ui-kit namespace), but a handful of app-local components duplicate ui-kit primitives (toast, skeleton, partly command) and forms are hand-rolled.",
      "score": "partial"
    },
    "tokenDrift": [
      {
        "kind": "hardcoded-font",
        "file": "apps/creative-app/creative_components/ApiAccess.tsx:64",
        "example": "<h1 className=\"text-[var(--secondary-foreground)]\" style={{ fontSize: 24, fontWeight: 600 }}> \u2014 typography set via inline px/weight literals instead of Tailwind text-/font- scale or DS type tokens",
        "count": "~796 inline `fontSize: <number>` literals app-wide; ~408 in app-chrome creative_components alone (the dominant, real drift)"
      },
      {
        "kind": "generated-token",
        "file": "apps/creative-app/src/app/style/creative-animation-examples.css",
        "example": "grid-template-columns: repeat(auto-fit, minmax(var(--app-css-creative-app-size-05fd4191dc), var(--app-css-creative-app-size-056451affa))) \u2014 repo app-tokenization codemod has laundered raw literals (100dvh, px sizes) into opaque hashed --app-css-creative-app-* vars; these are app-local generated artifacts, NOT DS tokens (and not the same as DS tokens/generated staging)",
        "count": "113 unique --app-css-creative-app-* vars, 239 refs across src/style/app.css (6) + creative-animation-examples.css (233)"
      },
      {
        "kind": "non-token-var",
        "file": "apps/creative-app/src/app/style/creative-animation-examples.css:31",
        "example": "--creative-motion-surface-shadow: 0 1.125rem 3.125rem color-mix(in srgb, var(--foreground) 12%, transparent); plus --creative-control-min-height etc \u2014 a parallel app-local design-token namespace outside the DS for shadows/sizing (in DS scope) mixed with motion timing/easing (arguably out of DS scope)",
        "count": "~427 unique --creative-* vars (split: shadow/size/radius are token debt; pure motion-duration/easing are out-of-scope)"
      },
      {
        "kind": "inline-style",
        "file": "apps/creative-app/src/app/features/landing-page-builder/components/builder/ElementRenderer.tsx",
        "example": "~1400 style={{...}} total; the 233 in ElementRenderer and most of the builder/canvas/preview are LEGITIMATE user-content rendering of BuilderElement.styles (NOT drift). Drift is the app-chrome subset in creative_components/* and src/app/pages/* that hardcode visual decisions.",
        "count": "~1400 total style={{}}; treat only the chrome subset as drift, exclude builder/canvas user-content renderers"
      },
      {
        "kind": "other",
        "file": "apps/creative-app/src/app/pages/ColorLabPage.tsx:355",
        "example": "const cssRgb = `rgb(${...})` and chroma.hsl(...).hex() in ColorHarmonyGenerator/ColorPickersPage/ThemeWizard \u2014 NOT styling drift: these are the color-picker/harmony TOOL algorithm output (the app is a creative/color tool). 20 rgb()/hsl() literals, all legit. Also 0 hardcoded hex anywhere in app source.",
        "count": "20 rgb/hsl literals (all legit color-tooling); 0 hex (clean)"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "createToast/Toaster wrapper (re-implements sonner with toastStyle inline object)",
        "file": "apps/creative-app/creative_components/creative-toast.tsx",
        "shouldUse": "@wa-aas/ui-kit Toaster/toast (libraries/platform/ui/src/sonner.tsx) instead of a local sonner wrapper"
      },
      {
        "localComponent": "SkeletonChart and sibling skeleton loaders (pure app-local, no DS import)",
        "file": "apps/creative-app/creative_components/skeleton-loaders.tsx",
        "shouldUse": "@wa-aas/ui-kit Skeleton (libraries/platform/ui/src/skeleton.tsx)"
      },
      {
        "localComponent": "creativeFieldClass/creativeFieldMutedClass/creativeRangeClass + ~51 raw <input>/<select>/<textarea> elements",
        "file": "apps/creative-app/src/app/styles/fieldTokens.ts",
        "shouldUse": "@wa-aas/forms-react FieldRenderer/FormRenderer (not currently a dependency) for fields; classes use theme vars correctly but re-implement field styling the DS owns"
      },
      {
        "localComponent": "CreativeCommandPalette (app-specific palette built on ui-kit/primitives but not on the DS command primitive)",
        "file": "apps/creative-app/creative_components/CreativeCommandPalette.tsx",
        "shouldUse": "build on @wa-aas/ui-kit command (libraries/platform/ui/src/command.tsx); keep creative-specific data layer app-local"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Kill the ~796 inline `style={{ fontSize: N, fontWeight: N }}` typography literals (start with app-chrome: creative_components/ApiAccess.tsx and src/app/pages/*), replacing with Tailwind text-/font-weight scale or DS type tokens. This is the single largest, most mechanical drift and what a token-debt audit will flag."
      },
      {
        "priority": "P0",
        "action": "Adopt @wa-aas/forms-react (add the dependency) and migrate the ~51 hand-rolled <input>/<select>/<textarea> + creativeFieldClass helpers to FieldRenderer/FormRenderer; retire src/app/styles/fieldTokens.ts once fields are DS-driven."
      },
      {
        "priority": "P1",
        "action": "Replace the three component duplicates with their @wa-aas/ui-kit equivalents: creative-toast.tsx \u2192 Toaster/toast, skeleton-loaders.tsx \u2192 Skeleton, and rebase CreativeCommandPalette on the ui-kit command primitive."
      },
      {
        "priority": "P1",
        "action": "Audit the ~427 --creative-* vars and ~113 --app-css-creative-app-* hashed vars: promote genuinely-shared visual values (shadows, control sizing, radii) into DS semantic tokens via the token lifecycle; keep only motion timing/easing as documented app-local primitives; eliminate the codemod-hashed --app-css-* literals (100dvh etc.) in favor of named tokens or DS scale."
      },
      {
        "priority": "P2",
        "action": "Delete the committed stale duplicate route dirs src/app/2026-05-27T*_advanced_dupe / 2026-05-28T*_advanced_dupe (6 tracked page.next.tsx files) \u2014 they are dead and pollute audits."
      },
      {
        "priority": "P2",
        "action": "Run `bun run quality:design-tokens --fail-on-debt`, `quality:app-style-contracts`, and `audit:design-tokens` to lock in the cleanup and prevent regression; the chroma.js rgb/hsl color-tool code is legit and should be allow-listed, not 'fixed'."
      }
    ],
    "effort": "L",
    "summary": "creative-app is a large, fairly DS-aligned surface: it imports DS primitives directly, routes its semantic color/theme tokens through the standard DS-backed app-shell sandbox chain (so colors are NOT an independent palette), has zero hardcoded hex, and reuses @wa-aas/ui-kit components heavily (135 named imports). The real drift is typographic and structural rather than color: ~796 inline fontSize/fontWeight px literals, a hand-rolled form/field layer with no @wa-aas/forms-react, a few component duplicates (toast/skeleton/command) of things @wa-aas/ui already ships, and two large app-local var namespaces (--creative-* and codemod-hashed --app-css-* literals) sitting parallel to the DS."
  },
  {
    "app": "apps/crm-app",
    "dsAdoption": {
      "tokensSource": "Imports DS primitives via @wa-aas/design-system-base/tokens/entrypoints/primitives.css (src/style/app.css:1). Color/spacing/radius are strongly token-driven: semantic DS vars (--background,--foreground,--card,--border,--sidebar,--ring,--muted,--status-*,--palette-*) + color-mix and the --dt-px-8 radius util everywhere; near-zero hex/rgb/hsl. BUT typography rides a parallel app-shell-local ladder --crm-type-size-* / --crm-radius-* (frozen rem values in apps/app-shell-app/platform/app-shell/src/style/crm/tokens.css), NOT DS --typography-font-size-* from design_system/base.",
      "componentsSource": "@wa-aas/ui-kit (links to app-shell shell_components) for Button/Badge/Tabs/Card/Input/Textarea/Label/Progress/Spinner/Tooltip across ~135 import sites; plus app-local duplicates for command palette, pagination, data table, toast wrapper, and many hand-rolled <select>/modal/skeleton/form-field instances.",
      "score": "partial"
    },
    "tokenDrift": [
      {
        "kind": "non-token-var",
        "file": "apps/app-shell-app/platform/app-shell/src/style/crm/tokens.css:125",
        "example": "--crm-type-size-100: 1rem; --crm-type-size-01563: 0.1563rem; ... (40 frozen-rem steps) consumed as var(--crm-type-size-125). A CRM-local typography scale parallel to DS --typography-font-size-*; does NOT resolve to a design_system/base token. The crm-token-usage.test.ts guard bans raw fontSize:'16px' literals but PASSES these vars, so the ladder is the sanctioned escape hatch and a guard gap.",
        "count": "40 ladder steps consumed at ~2581 call sites across ~56 files (--crm-radius-* same story)"
      },
      {
        "kind": "inline-style",
        "file": "apps/crm-app/src/features/admin/pages/brand-themes.tsx:683",
        "example": "style={{ color: newColors[4], fontSize: \"var(--crm-type-size-100)\", fontWeight: 700 }} \u2014 visual sizing pushed through inline style rather than className/Tailwind text-* utilities",
        "count": "~2581 inline fontSize sites; ~4382 total style={{}} sites (many legit data-driven brand colors e.g. tag.color, but typography sizing is drift)"
      },
      {
        "kind": "hardcoded-color",
        "file": "apps/crm-app/src/style/app.css:168",
        "example": "0 1.25rem 2.75rem color-mix(in srgb, var(--palette-black, #000) 42%, transparent) \u2014 lone #000 fallback inside a token-backed color-mix",
        "count": "1 (negligible; no other hex/rgb/hsl in src)"
      },
      {
        "kind": "hardcoded-spacing",
        "file": "apps/crm-app/src/features/admin/pages/PermissionsPage.tsx:57",
        "example": "arbitrary Tailwind [3px] width/radius utility instead of the Tailwind scale or a radius token",
        "count": "6 arbitrary [Npx] utilities (PermissionsPage, SalesLeaderboardPage x3, SmartListFilterBuilder, CrmPageKit)"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "CommandPalette.tsx",
        "file": "apps/crm-app/crm_components/CommandPalette.tsx",
        "shouldUse": "@wa-aas/ui-kit command.tsx (Command/CommandDialog) \u2014 hand-rolled palette, does not import the kit primitive"
      },
      {
        "localComponent": "PaginationControls.tsx",
        "file": "apps/crm-app/crm_components/PaginationControls.tsx",
        "shouldUse": "@wa-aas/ui-kit pagination.tsx"
      },
      {
        "localComponent": "CrmDataTable.tsx",
        "file": "apps/crm-app/crm_components/CrmDataTable.tsx",
        "shouldUse": "build on @wa-aas/ui-kit table.tsx primitives; if the sortable/responsive-card composite is broadly useful, promote to @wa-aas/ui"
      },
      {
        "localComponent": "crm-toast.tsx (app-local sonner wrapper)",
        "file": "apps/crm-app/src/app/notifications/crm-toast.tsx",
        "shouldUse": "@wa-aas/ui-kit sonner.tsx Toaster wrapper instead of re-wrapping sonner directly"
      },
      {
        "localComponent": "hand-rolled <select> elements (~10 pages)",
        "file": "apps/crm-app/src/features/admin/pages/brand-themes.tsx:581",
        "shouldUse": "@wa-aas/ui-kit select.tsx (also CustomFieldsPage, ScriptsPage, GrowthToolsPage, TasksPage, PipelinePage, deck-detail, etc.)"
      },
      {
        "localComponent": "hand-rolled modals (createPortal / role=dialog)",
        "file": "apps/crm-app/src/features/crm-core/pages/TasksPage.tsx",
        "shouldUse": "@wa-aas/ui-kit dialog.tsx / modal.tsx (also decks + documents feature pages)"
      },
      {
        "localComponent": "local skeleton/loading (.crm-skeleton-block + CrmPageLoadingState)",
        "file": "apps/crm-app/crm_components/CrmPageLoadingState.tsx",
        "shouldUse": "@wa-aas/ui-kit skeleton.tsx / spinner.tsx (custom .crm-skeleton-block shimmer defined in src/style/app.css:1482)"
      },
      {
        "localComponent": "hand-rolled form fields (inline-styled inputs)",
        "file": "apps/crm-app/src/features/growth/components/PublicFormPreview.tsx",
        "shouldUse": "@wa-aas/forms-react FormRenderer/FieldRenderer (only PublicFormPreview currently adopts it) + kit form.tsx for the rest"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Retire the parallel --crm-type-size-*/--crm-radius-* ladder: re-point those vars in apps/app-shell-app/platform/app-shell/src/style/crm/tokens.css to DS @wa-aas/design-system-base typography/radius tokens, then codemod the ~2581 inline style={{fontSize: 'var(--crm-type-size-*)'}} sites to DS --typography-font-size-* tokens or Tailwind text-* utilities. This is the dominant drift and is codemoddable from a central definition."
      },
      {
        "priority": "P0",
        "action": "Tighten the crm-token-usage.test.ts guard to flag var(--crm-type-size-*) / var(--crm-radius-*) usage (it currently only bans raw px/rem literals, so the parallel scale passes silently). Closing this gap prevents re-drift during/after the codemod."
      },
      {
        "priority": "P1",
        "action": "Replace hand-rolled <select> (brand-themes, CustomFieldsPage, ScriptsPage, GrowthToolsPage, deck-detail, ...) and createPortal/role=dialog modals (TasksPage, decks, documents) with @wa-aas/ui-kit select.tsx and dialog.tsx/modal.tsx for consistent a11y and tokenized styling."
      },
      {
        "priority": "P1",
        "action": "Swap app-local primitives for kit equivalents: CommandPalette.tsx -> command.tsx, PaginationControls.tsx -> pagination.tsx, .crm-skeleton-block/CrmPageLoadingState -> skeleton.tsx/spinner.tsx, and route the crm-toast wrapper through kit sonner.tsx."
      },
      {
        "priority": "P1",
        "action": "Move forms onto @wa-aas/forms-react (FormRenderer/FieldRenderer) + kit form.tsx instead of inline-styled hand-rolled inputs; PublicFormPreview already shows the pattern."
      },
      {
        "priority": "P2",
        "action": "Generalize and promote CrmDataTable to @wa-aas/ui if its sortable/responsive-card composite is reusable, else rebuild it on kit table.tsx primitives. Confirm CrmTooltip stays a thin wrapper over kit Tooltip (already imports @wa-aas/ui-kit \u2014 not drift)."
      },
      {
        "priority": "P2",
        "action": "Remove the 6 arbitrary [3px] Tailwind utilities and the lone #000 fallback in app.css:168 (use --palette-black with no literal); audit remaining ~4382 style={{}} sites to keep only genuinely data-driven values (user/brand colors) inline."
      }
    ],
    "effort": "L",
    "summary": "crm-app is a large, mostly token-disciplined surface: it imports DS primitives, drives color/spacing/radius through semantic DS vars + color-mix with essentially no hex/rgb/hsl, adopts @wa-aas/ui-kit for core components (~135 sites), and even ships a token-usage guard test. The adoption is dragged to \"partial\" by typography: a 40-step app-shell-local --crm-type-size-* frozen-rem ladder (parallel to DS --typography-font-size-*) applied through ~2581 inline style={{fontSize}} sites, plus app-local duplicates of command palette, pagination, select, modal, skeleton, toast and form fields that the kit already provides. The fix is largely a central re-point + codemod for typography and straightforward kit swaps for the duplicated components."
  },
  {
    "app": "apps/customer-success-app",
    "dsAdoption": {
      "tokensSource": "DS package + app-shell theme chain. src/style/app.css imports @wa-aas/design-system-base/tokens/entrypoints/primitives.css; semantic tokens (--primary, --accent, --background, --status-*, --surface-device-*, --shadow-focus) come via @wa-aas/app-shell/style/success/index.css. All token vars used in components resolve to real DS/shell tokens.",
      "componentsSource": "@wa-aas/ui (via @wa-aas/ui-kit/primitives)",
      "score": "strong"
    },
    "tokenDrift": [
      {
        "kind": "generated-token",
        "file": "apps/customer-success-app/src/style/app.css",
        "example": "/* app-tokenization tokens */ :root { --app-css-customer-success-size-10db20abd5: 100dvh; } used as #root { min-height: var(--app-css-customer-success-size-10db20abd5); }",
        "count": "1 (single hashed app-tokenization var)"
      },
      {
        "kind": "non-token-var",
        "file": "apps/customer-success-app/customer-success_pages/ClientDashboardPage.tsx:210",
        "example": "dark:bg-[color-mix(in_srgb,var(--status-success)_20%,transparent)] \u2014 hand-derives a dark soft-status fill instead of a dedicated DS --status-success-soft dark token (light variant uses the real --status-*-soft token)",
        "count": "~30-40 color-mix derivations across ClientDashboardPage/ClientSuccessDashboardPage/ScoreCardsTab"
      },
      {
        "kind": "inline-style",
        "file": "apps/customer-success-app/src/app/global-error.tsx:7",
        "example": "<main style={{ minHeight: \"100vh\", display: \"grid\", placeItems: \"center\", padding: 24 }}> and <section style={{ maxWidth: 420 }}> \u2014 hardcoded spacing in inline styles (same in error.next.tsx)",
        "count": "~4-6 across global-error.tsx / error.next.tsx (standalone error pages)"
      },
      {
        "kind": "inline-style",
        "file": "apps/customer-success-app/customer-success_pages/ScoreCardsTab.tsx:136",
        "example": "style={{ width: '68%' }} (also '82.4%', '81%', '97%') \u2014 static placeholder progress widths; data-driven widths style={{ width: `${item.health}%` }} are legitimate",
        "count": "~7 static (mock) widths; ~8 dynamic are fine"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "19 hand-rolled *Dialog.tsx forms (Create/Edit Account, Escalation, Milestone, QBR, Renewal, Stakeholder, PortalWorkspace, OnboardingTemplate, etc.) assembling Input/Label/Select/Textarea by hand",
        "file": "apps/customer-success-app/src/app/customer_succes_components/EditEscalationDialog.tsx (+18 siblings)",
        "shouldUse": "@wa-aas/forms-react (FormRenderer/FieldRenderer) \u2014 0 of 19 use it; contract requires schema-driven forms over hand-rolled fields"
      },
      {
        "localComponent": "Raw <table> markup with manual <thead>/<th>/<td> styling",
        "file": "apps/customer-success-app/src/app/customer_succes_components/CsmPortfolioRollup.tsx:128",
        "shouldUse": "Table/TableHeader/TableRow/TableHead/TableCell from @wa-aas/ui-kit/primitives (table is exported)"
      },
      {
        "localComponent": "Raw <select className=\"...border-input bg-background\"> native selects (x2)",
        "file": "apps/customer-success-app/customer-success_pages/AccountOnboardingPage.tsx:62,73",
        "shouldUse": "Select/SelectTrigger/SelectContent/SelectItem from @wa-aas/ui-kit/primitives (already used in EditEscalationDialog.tsx)"
      },
      {
        "localComponent": "Hand-rolled progress bars: <div className=\"bg-primary h-2 rounded-full\" style={{width}}>",
        "file": "apps/customer-success-app/customer-success_pages/ClientDashboardPage.tsx:332,510,634 (also ScoreCardsTab.tsx, ClientSuccessDashboardPage.tsx)",
        "shouldUse": "Progress from @wa-aas/ui-kit/primitives (progress is exported)"
      },
      {
        "localComponent": "Custom fixed theme-toggle button with one-off shadow-[0_14px_34px_color-mix(...)]",
        "file": "apps/customer-success-app/src/app/customer_succes_components/App.tsx:40",
        "shouldUse": "Reuse the app-shell theme toggle / shell preferences hook rather than a bespoke button + custom shadow"
      },
      {
        "localComponent": "Active/* standalone marketing sites ship 1104 vendored shadcn components/ui/*.tsx and 6 tokens.css copies (19 files with hardcoded hex) \u2014 a large DS-bypass surface nested inside this app",
        "file": "apps/customer-success-app/Active/{leadcarvan,oneandonlybenji,yoursolarinfo,...}/**",
        "shouldUse": "relocate to /sites (placement boundary); not part of the customer-success app surface \u2014 excluded from the surface score but is the single largest DS bypass in this directory"
      }
    ],
    "recommendations": [
      {
        "priority": "P1",
        "action": "Migrate the 19 hand-rolled *Dialog.tsx forms in src/app/customer_succes_components/ to @wa-aas/forms-react (FormRenderer/FieldRenderer) so fields, validation, and error UX come from the DS rather than hand-assembled Input/Label/Select/Textarea (0/19 currently use it)."
      },
      {
        "priority": "P1",
        "action": "Relocate the Active/* marketing sites (leadcarvan, bookwithbenji, oneandonlybenji, yoursolarinfo, yourhvacinfo, wa-aas) out of apps/customer-success-app to /sites \u2014 they violate placement boundaries and ship 1104 un-DS'd vendored component copies + 6 local tokens.css with hardcoded hex."
      },
      {
        "priority": "P2",
        "action": "Replace raw <table> (CsmPortfolioRollup.tsx) and raw <select> (AccountOnboardingPage.tsx:62,73) with @wa-aas/ui-kit/primitives Table and Select, and swap hand-rolled progress-bar divs (ClientDashboardPage, ScoreCardsTab, ClientSuccessDashboardPage) for the ui-kit Progress component."
      },
      {
        "priority": "P2",
        "action": "Remove the hashed app-tokenization var --app-css-customer-success-size-10db20abd5 in src/style/app.css (use 100dvh or a DS size token directly), and replace inline hardcoded spacing in global-error.tsx / error.next.tsx with Tailwind/token spacing."
      },
      {
        "priority": "P2",
        "action": "Add dark-mode --status-*-soft tokens to the DS/app-shell success theme so the ~30-40 dark:bg-[color-mix(...var(--status-*))] derivations can be replaced with a real semantic token; reuse the shell theme toggle instead of the bespoke App.tsx button with custom shadow."
      }
    ],
    "effort": "M",
    "summary": "The customer-success app surface itself is a strong design-system adopter: every component comes from @wa-aas/ui-kit/primitives (no legacy @wa-aas/ui, no app-local primitive reimplementations), tokens resolve through @wa-aas/design-system-base + the app-shell success theme chain, and there is zero hardcoded-hex/rgb/Tailwind-palette color drift. The real gaps are 19 hand-rolled dialog forms that should use @wa-aas/forms-react, a few raw HTML primitives (table, select, progress) that ui-kit already provides, and a large out-of-place Active/ tree of standalone marketing sites carrying 1100+ vendored shadcn components and their own token files that bypass the DS entirely."
  },
  {
    "app": "apps/finance-app",
    "dsAdoption": {
      "tokensSource": "DS package: imports @wa-aas/design-system-base/tokens/entrypoints/primitives.css (src/style/app.css) plus app-shell theme (@wa-aas/app-shell/theme/shared, /style/finance/index). All color/typography/chart styling goes through DS token CSS vars (--status-*, --typography-font-size-*, --chart-*, --sandbox-neutral-* surface tokens) which resolve in design_system/base/tokens.",
      "componentsSource": "@wa-aas/ui-kit/primitives (191 imports) -- the canonical generated DS component kit (design_system/base/mirrored-components, ./primitives -> apps/app-shell-app/shell_components). Shell-level chrome from @wa-aas/app-shell/components/*. App-local components are domain composites layered on top, not primitive re-implementations.",
      "score": "strong"
    },
    "tokenDrift": [
      {
        "kind": "inline-style",
        "file": "apps/finance-app/src/app/pages/sandbox-finance/InvoicesPage.tsx:549",
        "example": "style={{ border: '1px solid var(--sandbox-neutral-600)' }} -- token-backed but inline, and uses a sandbox-*surface* token on a finance page (cross-surface smell). Belongs in a className border utility.",
        "count": "~17 across sandbox-finance pages (AccountsReceivable/Payable, InvoicesPage, CardManagement, BankAccountManagement)"
      },
      {
        "kind": "non-token-var",
        "file": "apps/finance-app/src/app/pages/sandbox-finance/AccountsReceivablePage.tsx",
        "example": "var(--sandbox-neutral-400/500/600/700) used for borders/text on finance pages. These DO resolve to DS sandbox-surface tokens (design_system/base/tokens/themes/light.css), so not hard drift -- but they are the wrong semantic family for finance; should use finance/semantic neutral tokens.",
        "count": "~68 occurrences across 8 files"
      },
      {
        "kind": "other",
        "file": "apps/finance-app/src/app/pages/cash-flow.tsx:198",
        "example": "className=\"text-[var(--typography-font-size-caption)]\" -- arbitrary-value Tailwind wrapping a DS token. Token-backed (not drift) but verbose; a named DS text utility (e.g. text-caption) would be cleaner and harder to mistype.",
        "count": "313 occurrences of text-[var(--typography-font-size-*)]"
      },
      {
        "kind": "inline-style",
        "file": "apps/finance-app/src/app/pages/sandbox-finance/InvoiceCustomizerPage.tsx:1050",
        "example": "style={{ backgroundColor: settings.primaryColor }} -- driven by user-configurable invoice brand color (a customizer feature), so legitimately dynamic, NOT drift. Noted for completeness.",
        "count": "~8 (all user-data-driven in the invoice customizer)"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "7 hand-rolled form modals: ExpenseModal (71 field elements), IncomeModal (67), CardModal (64), BillModal (56), BankAccountModal (53), InvoiceModal (29), ProcessorComparisonModal",
        "file": "apps/finance-app/src/app/finance_components/ExpenseModal.tsx",
        "shouldUse": "Keep the ui-kit Dialog/Input/Label primitives but drive the field bodies through @wa-aas/forms-react FormRenderer/FieldRenderer instead of hand-wiring each Input/Label/Select/Switch. Zero forms-react usage in the app today."
      },
      {
        "localComponent": "DateRangeSelector -- hand-rolled dropdown with manual useState(open) + useRef outside-click handler + Calendar/ChevronDown/Check",
        "file": "apps/finance-app/src/app/finance_components/date-range-selector.tsx",
        "shouldUse": "@wa-aas/ui-kit Popover + Command/Select primitives (handles outside-click, focus trap, a11y) rather than re-implementing dropdown mechanics."
      },
      {
        "localComponent": "FinancePageKit: FinanceKpiCard, FinanceKpiGrid, FinanceSearchField, FinancePageHeader/Actions/Grid/FilterBar",
        "file": "apps/finance-app/src/app/finance_components/FinancePageKit.tsx",
        "shouldUse": "promote to @wa-aas/ui -- FinanceKpiCard (KPI/metric card) and FinanceSearchField are generic SaaS patterns other surfaces (CRM, project) re-build; author in apps/app-shell-app/shell_components and regenerate the kit. Layout wrappers can stay app-local."
      },
      {
        "localComponent": "WorkspaceCommandPalette wrapper",
        "file": "apps/finance-app/src/app/finance_components/command-palette.tsx",
        "shouldUse": "Already correctly reuses @wa-aas/app-shell/components/workspace-command-palette -- no action (positive example)."
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Adopt @wa-aas/forms-react (FormRenderer/FieldRenderer) for the 7 hand-rolled modals under src/app/finance_components/*Modal.tsx -- this is the single largest non-DS surface (300+ hand-wired field elements) and the only category with zero shared-DS coverage today."
      },
      {
        "priority": "P1",
        "action": "Refactor src/app/finance_components/date-range-selector.tsx to compose @wa-aas/ui-kit Popover + Select/Command instead of a manual open-state + outside-click dropdown (also fixes the a11y/focus gap of the hand-rolled version)."
      },
      {
        "priority": "P2",
        "action": "Replace the ~68 var(--sandbox-neutral-*) usages and ~17 inline 'border: 1px solid var(...)' styles in src/app/pages/sandbox-finance/* with finance/semantic neutral tokens via className border utilities -- stop borrowing sandbox-surface tokens on production finance pages."
      },
      {
        "priority": "P2",
        "action": "Promote FinanceKpiCard / FinanceSearchField from FinancePageKit.tsx into the shared kit (author in apps/app-shell-app/shell_components, regenerate @wa-aas/ui-kit) so KPI cards and search fields are shared rather than finance-local."
      },
      {
        "priority": "P2",
        "action": "Optional polish: collapse the 313 text-[var(--typography-font-size-*)] arbitrary-value classes into named DS typography utilities once the DS exposes them, to reduce verbosity and typo risk."
      }
    ],
    "summary": "finance-app is one of the cleanest surfaces for tokenization: 0 hardcoded hex, 0 rgb/hsl literals, 0 arbitrary-px colors, and no generated/staging tokens -- all color/type/chart styling flows through DS token CSS vars, and all 191 component imports come from @wa-aas/ui-kit/primitives, the canonical generated DS kit (sourced from app-shell shell_components). The real gaps are component/forms-level, not token-level: 7 modals hand-roll forms with no @wa-aas/forms-react, and date-range-selector re-implements a dropdown the kit already provides. Migration to full DS compliance is mostly a forms-react adoption pass plus one dropdown refactor and minor sandbox-token cleanup.",
    "effort": "M"
  },
  {
    "app": "apps/front-end",
    "dsAdoption": {
      "tokensSource": "Local hardcoded CSS custom properties in src/app/globals.css (7 hex colors defined as --page/--ink/--muted/--line/--brand/--brand-dark/--surface). No @wa-aas/design-system-base import; no tokens.css.",
      "componentsSource": "app-local \u2014 a single hand-rolled PublicRoute.tsx (nav + button-styled anchors). No @wa-aas/ui dependency at all.",
      "score": "none"
    },
    "tokenDrift": [
      {
        "kind": "hardcoded-color",
        "file": "apps/front-end/src/app/globals.css",
        "example": "--brand: #1769e0; --brand-dark: #0e418f; --ink: #161a22; --page: #f7f8fb (7 raw hex values seeded into local CSS vars instead of pulling DS color tokens)",
        "count": "7 hex literals (lines 3-9)"
      },
      {
        "kind": "non-token-var",
        "file": "apps/front-end/src/app/globals.css",
        "example": "background: var(--page); color: var(--ink); border: 1px solid var(--line) \u2014 all reference app-local vars that do not resolve to any @wa-aas/design-system-base token",
        "count": "~20 var() usages, all non-DS"
      },
      {
        "kind": "hardcoded-font",
        "file": "apps/front-end/src/app/globals.css",
        "example": "h1 { font-size: 56px } / .lede { font-size: 20px } / .navLinks { font-size: 14px }; font-family: Inter, ui-sans-serif,... hardcoded inline",
        "count": "~8 raw px font-sizes + 1 hardcoded font stack"
      },
      {
        "kind": "hardcoded-spacing",
        "file": "apps/front-end/src/app/globals.css",
        "example": "padding: 24px; margin: 112px auto 48px; gap: 18px; min-height: 44px \u2014 no Tailwind scale or DS spacing tokens",
        "count": "~25 raw px spacing values"
      },
      {
        "kind": "other",
        "file": "apps/front-end/src/app/globals.css",
        "example": "border-radius: 6px (button) and 8px (routeStatus) \u2014 raw radii instead of DS radius tokens; color: white literal in .actions a",
        "count": "2 radii + 1 named color"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "Button-styled anchors (.actions a / .actions a.secondary in globals.css, rendered in PublicRoute.tsx)",
        "file": "apps/front-end/src/app/PublicRoute.tsx",
        "shouldUse": "@wa-aas/ui Button (primary/secondary variants) instead of hand-styled <a> elements"
      },
      {
        "localComponent": "Public nav bar (.nav / .navLinks / .brand)",
        "file": "apps/front-end/src/app/PublicRoute.tsx",
        "shouldUse": "@wa-aas/ui nav/header primitives if a real public surface is built; currently a one-off"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Add @wa-aas/design-system-base as a dependency and import its tokens.css in layout.next.tsx (replacing the inline :root block in globals.css). This removes all 7 hardcoded hex colors at once."
      },
      {
        "priority": "P1",
        "action": "Replace the app-local color/spacing/font CSS vars and raw px values in globals.css with DS token vars (e.g. var(--color-brand), DS spacing/radius/font tokens) or the Tailwind scale; delete the local :root token seed."
      },
      {
        "priority": "P1",
        "action": "Swap the hand-styled button anchors and nav for @wa-aas/ui components (Button, header/nav primitives) so this placeholder inherits DS look-and-feel rather than re-implementing it."
      },
      {
        "priority": "P2",
        "action": "Decide intent: this is a thin placeholder 'public frontend runtime' route stub. If it stays a stub, keep it minimal but token-clean; if it becomes a real marketing/auth/checkout surface, scaffold it from @wa-aas/ui + @wa-aas/forms-react from the start."
      }
    ],
    "effort": "S",
    "summary": "apps/front-end is a tiny placeholder 'public frontend runtime' (one PublicRoute.tsx route-title renderer + a 170-line globals.css) with zero design-system adoption: it depends only on next/react and seeds its own colors, fonts, spacing, and radii as hardcoded literals. All styling is drift, but the surface is so small that bringing it onto @wa-aas/design-system-base tokens + @wa-aas/ui is a low-effort change. The main decision is whether it stays a stub or grows into a real surface \u2014 either way it should be reparented onto the DS now while it's cheap."
  },
  {
    "app": "apps/game-app",
    "dsAdoption": {
      "tokensSource": "DS tokens via @wa-aas/app-shell/style/game/index.css (which imports shell-tokens.css + @wa-aas/design-system-base, aliased in next.config.ts). All colors in app.css reference real semantic DS vars (--game-semantic-*, --primary-foreground, --surface-inverse, --status-*). No hardcoded hex/rgb/hsl anywhere.",
      "componentsSource": "app-local. Declares @wa-aas/ui-kit as a dependency but imports ZERO components from it; every control is a hand-rolled element styled by app.css classes (.game-button, .game-textarea, .game-field, .game-panel).",
      "score": "partial"
    },
    "tokenDrift": [
      {
        "kind": "hardcoded-font",
        "file": "apps/game-app/src/app/style/app.css",
        "example": "line 16 `.game-studio__header h1 { font-size: 1.5rem; }` (also 0.9rem, 1rem, 0.85rem, 0.8rem, 0.78rem) \u2014 raw rem instead of a DS typography/font-size token",
        "count": "~10 font-size declarations"
      },
      {
        "kind": "hardcoded-spacing",
        "file": "apps/game-app/src/app/style/app.css",
        "example": "line 8 `padding: 1.5rem;`, line 28 `grid-template-columns: minmax(16.25rem, 20rem) 1fr;`, line 44 `border-radius: 0.75rem;` \u2014 gap/padding/margin/radius hardcoded as rem rather than DS spacing/radius scale tokens",
        "count": "~29 spacing/radius declarations across the file"
      },
      {
        "kind": "inline-style",
        "file": "apps/game-app/src/app/game/EngineGameView.tsx",
        "example": "line 126 `style={{ width: \"100%\", maxWidth: 720, aspectRatio: \"3 / 2\", display: \"block\" }}` \u2014 hardcoded 720px max width in an inline style",
        "count": "1"
      },
      {
        "kind": "other",
        "file": "apps/game-app/src/app/style/app.css",
        "example": "line 132 `text-decoration-color: color-mix(in srgb, var(--primary-foreground) 18%, transparent);` \u2014 opacity ratios (18%, 0.55, 84%/16% in the shared game semantic layer) authored inline rather than as named DS tokens; resolves to DS vars but the mix ratios are magic numbers",
        "count": "a few"
      }
    ],
    "componentDrift": [
      {
        "localComponent": ".game-button (App.tsx buttons at lines 215,243,252,273,325,333; styled in app.css:80-113, incl. primary + aria-pressed variants)",
        "file": "apps/game-app/src/app/App.tsx + apps/game-app/src/app/style/app.css",
        "shouldUse": "@wa-aas/ui-kit Button (design_system/base/mirrored-components/.../shell_components/button.tsx)"
      },
      {
        "localComponent": ".game-textarea (App.tsx:264-266; styled app.css:62-72)",
        "file": "apps/game-app/src/app/App.tsx",
        "shouldUse": "@wa-aas/ui-kit Textarea (shell_components/textarea.tsx)"
      },
      {
        "localComponent": ".game-field + raw <input> (App.tsx:229-243,262; styled app.css:55-60)",
        "file": "apps/game-app/src/app/App.tsx",
        "shouldUse": "@wa-aas/ui-kit Input + Label (shell_components/input.tsx); or @wa-aas/forms-react FieldRenderer for the labeled field pattern"
      },
      {
        "localComponent": ".game-panel (App.tsx sections at 211,314; styled app.css:39-53)",
        "file": "apps/game-app/src/app/App.tsx",
        "shouldUse": "@wa-aas/ui-kit Card (shell_components/card.tsx)"
      },
      {
        "localComponent": ".game-error (status banner, app.css:148-155)",
        "file": "apps/game-app/src/app/style/app.css",
        "shouldUse": "@wa-aas/ui-kit Alert/Callout if available; otherwise promote a shared status-banner to @wa-aas/ui"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Replace the hand-rolled controls in App.tsx with @wa-aas/ui-kit primitives it already depends on: Button for .game-button (incl. primary + toggle/aria-pressed variants), Input+Label for .game-field, Textarea for .game-textarea, Card for .game-panel. Then delete the corresponding rules from app.css (lines 39-113, 55-72)."
      },
      {
        "priority": "P1",
        "action": "Tokenize the remaining layout CSS in app.css: swap raw rem font-size (~10) and spacing/gap/padding/radius (~29) values for DS typography/spacing/radius tokens (or Tailwind scale via the game tailwind.css layer) so the only literals left are true layout constraints."
      },
      {
        "priority": "P1",
        "action": "Move the EngineGameView.tsx:126 inline canvas sizing (maxWidth:720) into a tokenized className/CSS var; keep aspect-ratio but source the max width from a layout token."
      },
      {
        "priority": "P2",
        "action": "Reconcile the package contract: this app uses @wa-aas/ui-kit (modern kit) not @wa-aas/ui \u2014 confirm that is the intended DS surface for app frontends; if the .game-error status banner pattern recurs across apps, promote a shared StatusBanner/Alert into the shell_components/@wa-aas/ui-kit instead of re-authoring it locally."
      }
    ],
    "summary": "game-app is a small single-screen Game Studio surface (one App.tsx plus a canvas/engine view and two CSS files). Tokenization for COLOR is strong \u2014 every color resolves to real DS semantic tokens via the app-shell game stylesheet, with zero hardcoded hex/rgb/hsl. The drift is in two places: typography/spacing are authored as magic rem values rather than DS scale tokens, and all interactive controls (buttons, inputs, textarea, card panels) are hand-rolled CSS classes even though the app already depends on @wa-aas/ui-kit and imports none of its primitives.",
    "effort": "M"
  },
  {
    "app": "apps/legal-app",
    "dsAdoption": {
      "tokensSource": "DS package: src/style/app.css imports @wa-aas/design-system-base/tokens/entrypoints/primitives.css and uses DS semantic tokens widely (--foreground, --border, --card, --primary, --muted-foreground, --status-*, --secondary, --shadow-*, --typography-*, --surface-device-*, --motion-duration-*, --brand-primary). BUT all spacing/sizing/radius/border decisions live in an app-local generated tokenization block (the /* app-tokenization tokens:start */ section) of ~60 --app-css-legal-app-* hashed vars wrapping raw rem/px/vw/% magic numbers, bypassing the DS spacing/radius scale.",
      "componentsSource": "@wa-aas/ui-kit (the modern kit / shell_components primitives) almost exclusively: Card, Button, Input, Badge, Tabs, Progress, Label, Textarea, Select, Table, cn. No native form elements. Two app-local sonner Toaster wrappers are the only real component additions.",
      "score": "partial"
    },
    "tokenDrift": [
      {
        "kind": "generated-token",
        "file": "apps/legal-app/src/style/app.css",
        "example": "App-local generated tokenization block: --app-css-legal-app-size-258d731551: 5rem; --app-css-legal-app-size-a83e8e79a4: 2.75rem; --app-css-legal-app-size-c66b4b7e94: 0.5rem; used as border-radius/spacing/min-height. Hashed local vars hold raw magic numbers instead of resolving to a DS spacing/radius token.",
        "count": "~60 defs / ~104 usages in app.css"
      },
      {
        "kind": "hardcoded-spacing",
        "file": "apps/legal-app/src/style/app.css",
        "example": "--app-css-legal-app-size-39a92c422d: 0.0625rem (used as 1px border width on cards/buttons/inputs/tables); --app-css-legal-app-size-786f817c89: 2vw; --app-css-legal-app-size-6dab202834: 0.875rem padding. Raw values laundered through hashed vars rather than DS tokens.",
        "count": "~40 spacing/radius/border magic values"
      },
      {
        "kind": "non-token-var",
        "file": "apps/legal-app/src/features/legal/pages/contracts.tsx:223",
        "example": "className=\"h-4 w-4 text-[var(--muted-foreground)]\" and color:'bg-[var(--status-warning)]' arbitrary Tailwind. These DO resolve to DS tokens but use the raw var() bracket escape hatch instead of mapped utilities (text-muted-foreground, bg-...).",
        "count": "~183 text-[var(--..)]/bg-[var(--..)] occurrences across pages"
      },
      {
        "kind": "inline-style",
        "file": "apps/legal-app/src/features/legal/pages/contract-preview.tsx:767",
        "example": "style={{ left:`${point.x}%`, width:`${point.intensity*3}px`, backgroundColor:`color-mix(in srgb, var(--status-danger) ${point.intensity*10}%, transparent)` }} - data-driven heatmap; colors via DS token color-mix. Mostly legitimate dynamic values, not static design.",
        "count": "3 (contract-preview.tsx:439,767; contract-builder.tsx:648)"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "LegalToaster / legalToast (sonner Toaster wrapper)",
        "file": "apps/legal-app/legal_components/legal-toast.tsx AND apps/legal-app/src/app/notifications/legal-toast.tsx (two divergent copies)",
        "shouldUse": "@wa-aas/ui-kit Toaster (shell_components/sonner.tsx already exists); keep only the legalToast.saved/copied/failed domain helpers as a thin wrapper over the shared Toaster"
      },
      {
        "localComponent": "contract-builder form (hand-assembled ~8 Input + 5 Select + 1 Textarea + 14 Label)",
        "file": "apps/legal-app/src/features/legal/pages/contract-builder.tsx",
        "shouldUse": "@wa-aas/forms-react (FormRenderer/FieldRenderer) - app currently has zero forms-react usage and hand-rolls multi-field forms"
      },
      {
        "localComponent": "LegalPage / LegalPageHeader / legal-metric-card scaffolding",
        "file": "apps/legal-app/legal_components/LegalPageFrame.tsx + .legal-page__header / .legal-metric-card CSS in src/style/app.css",
        "shouldUse": "promote to @wa-aas/ui (the workspace page-header + metric-card pattern is generic across app surfaces; today it carries token decisions in app CSS)"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Eliminate the app-local generated tokenization block in apps/legal-app/src/style/app.css (the /* app-tokenization tokens:start..end */ ~60 --app-css-legal-app-* vars). Map each raw value to a DS spacing/radius/size token (DS scale, --surface-* tokens, or Tailwind spacing utilities). This is the dominant drift; everything else already pulls from the DS."
      },
      {
        "priority": "P1",
        "action": "De-duplicate the two legal-toast.tsx files (legal_components/ and src/app/notifications/) and rebuild LegalToaster on @wa-aas/ui-kit's shared sonner Toaster, retaining only legal-specific helpers (saved/copied/failed)."
      },
      {
        "priority": "P1",
        "action": "Replace arbitrary text-[var(--token)] / bg-[var(--token)] Tailwind (~183 occurrences) with mapped DS theme utilities (text-muted-foreground, bg-card, text-status-warning, etc.) so styling flows through the DS theme mapping rather than raw var() escape hatches."
      },
      {
        "priority": "P2",
        "action": "Adopt @wa-aas/forms-react FormRenderer/FieldRenderer for the contract-builder (and any other multi-field) form instead of hand-assembling Input/Select/Textarea/Label."
      },
      {
        "priority": "P2",
        "action": "Evaluate promoting LegalPage/LegalPageHeader + metric-card layout into @wa-aas/ui so the workspace page-frame pattern (and its token usage) is owned by the design system rather than re-declared in app CSS."
      }
    ],
    "effort": "M",
    "summary": "apps/legal-app is a real Next.js frontend with strong component adoption: it pulls Card/Button/Input/Badge/Tabs/Progress/Label/Textarea/Select/Table from the modern @wa-aas/ui-kit (not legacy @wa-aas/ui) and imports DS tokens via @wa-aas/design-system-base primitives.css, using DS semantic color/typography/shadow/surface tokens throughout with no hardcoded hex/rgb. The one material drift is tokenization: all spacing, radii, border widths and sizes are laundered through an app-local generated --app-css-legal-app-* block (~60 hashed vars holding raw rem/px/vw values) instead of the DS spacing/radius scale. Secondary gaps are a duplicated app-local sonner Toaster wrapper (shadowing ui-kit's sonner.tsx) and hand-rolled forms that should use @wa-aas/forms-react."
  },
  {
    "app": "apps/product-app",
    "dsAdoption": {
      "tokensSource": "Mixed. product_pages/* + app.css import @wa-aas/design-system-base primitives and use DS semantic/typography/shadow tokens (--foreground, --status-*, --typography-*, --shadow-sm, --surface-device-radius) plus DS-owned --sandbox-accent-*/--color-* palettes. BUT 3 subapp theme.css files redefine the entire semantic palette with hardcoded hex/oklch/rgba; app.css ships ~55 locally-generated --app-css-product-app-* size/motion vars; index.css ships Figma-generated --roadmap-*-generated-hex-* color vars; and the offer-management + tracking-app feature components style with ~1711 Tailwind literal-palette utilities (bg-gray-100, text-blue-500) plus app-local --product-social-* brand vars.",
      "componentsSource": "@wa-aas/ui-kit (the current shared DS kit: ./primitives resolves to design_system/base/mirrored-components -> app-shell shell_components; ./shell_components/chart for Recharts). 356 imports of Card/Button/Badge/Tabs/Dialog/Input/Select/Switch/etc. Feature composites (CampaignManager, ContentCalendar, AnalyticsDashboard, tracking-app pages) are authored app-local but correctly compose ui-kit primitives.",
      "score": "partial"
    },
    "tokenDrift": [
      {
        "kind": "hardcoded-color",
        "file": "apps/product-app/src/style/offer-creation/theme.css:5",
        "example": "--background: #fafafa; --primary: #030213; --border: rgba(0,0,0,0.08); --success: #10b981; --chart-1: #6366f1;  (full shadcn palette re-declared with hardcoded hex/oklch/rgba instead of importing @wa-aas/design-system-base tokens.css)",
        "count": "~230 color literals across 3 files (offer-creation/offer-management/tracking-app theme.css)"
      },
      {
        "kind": "hardcoded-color",
        "file": "apps/product-app/product_components/offer-management/ContentCalendar.tsx:61",
        "example": "className=\"bg-gray-100 text-gray-700 border-gray-200 text-blue-500 bg-green-100\"  (Tailwind literal palette scale instead of DS semantic classes like bg-muted/text-muted-foreground/border-border); also bg-white/text-white",
        "count": "~1711 palette utilities across 37 tsx files (+9 bg/text-white|black); worst: offer-management/* and tracking-app/*"
      },
      {
        "kind": "generated-token",
        "file": "apps/product-app/src/style/app.css (block marked 'app-tokenization tokens:start')",
        "example": "--app-css-product-app-size-08c701fcf5: 1rem; ... padding: var(--app-css-product-app-size-08c701fcf5)  (auto-extracted hashed size/motion vars holding raw rem/px/%/deg, used throughout app.css instead of DS spacing/radius tokens)",
        "count": "~55 generated --app-css-product-app-* vars, referenced ~150+ times in app.css"
      },
      {
        "kind": "generated-token",
        "file": "apps/product-app/src/style/offer-creation/index.css (block 'style-contract raw color tokens:start')",
        "example": "--roadmap-5-offer-creation-generated-hex-667eea: #667eea; also used inline as rgb(var(--roadmap-3-3-tracking-app-generated-rgb-139-92-246) / opacity) in product_pages/tracking-app/funnels.tsx:184",
        "count": "approximate: 4 generated-hex vars in offer-creation index.css + similar staging blocks in the other subapp index.css files"
      },
      {
        "kind": "inline-style",
        "file": "apps/product-app/product_pages/tracking-app/dashboard.tsx:22",
        "example": "const darkTooltipStyle = { border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }; <CartesianGrid stroke=\"rgba(255,255,255,0.1)\" />  (hardcoded dark-glass borders/shadows/chart strokes; should use --border/--popover/--shadow-*)",
        "count": "~11 rgba() literals across tracking-app pages (dashboard/funnels/events/journeys/reports/alerts)"
      },
      {
        "kind": "non-token-var",
        "file": "apps/product-app/src/style/offer-management/theme.css",
        "example": "--product-social-facebook: rgb(24 119 242)  (app-local brand var carrying hardcoded color, consumed by platformColors maps in ContentCalendar/CalendarListView/AnalyticsDashboard); not a DS token",
        "count": "~5 --product-social-* vars used across several calendar/analytics components"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "Raw <input>/<select>/<textarea>/<table> elements",
        "file": "apps/product-app/product_pages/tracking-app/alerts.tsx (6), cohorts.tsx (4), settings.tsx, schema-manager.tsx, session-replay.tsx",
        "shouldUse": "@wa-aas/ui-kit/primitives Input, Select, Textarea, Table (all exist in shell_components); pair with @wa-aas/forms-react for the alert/settings forms (0 usage today)"
      },
      {
        "localComponent": "EmptyState",
        "file": "apps/product-app/product_components/offer-management/EmptyState.tsx",
        "shouldUse": "promote to @wa-aas/ui (no EmptyState primitive in ui-kit yet; it's a generic icon/title/description/action pattern reused across feature views)"
      },
      {
        "localComponent": "MetricCard / PageHeader",
        "file": "apps/product-app/product_components/tracking-app/metric-card.tsx, page-header.tsx",
        "shouldUse": "promote to @wa-aas/ui (generic dashboard metric tile + page header reused across all tracking-app pages; today they are app-local and re-style with palette classes)"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Delete the per-subapp palette redefinitions: have offer-creation/offer-management/tracking-app theme.css @import @wa-aas/design-system-base tokens.css and keep only genuine app overrides, removing the ~230 hardcoded hex/oklch/rgba semantic-token values. This is the root cause \u2014 each subapp currently forks the DS palette."
      },
      {
        "priority": "P0",
        "action": "Sweep the ~1711 Tailwind literal-palette utilities (bg-gray-*/text-blue-*/border-gray-*/bg-white) in product_components/offer-management/* and product_pages/tracking-app/* to DS semantic classes (bg-card, text-muted-foreground, border-border, text-destructive, bg-primary, etc.)."
      },
      {
        "priority": "P1",
        "action": "Finish the extraction the repo tooling started: map app.css --app-css-product-app-size-* (rem/px) to DS spacing/radius tokens and the index.css --roadmap-*-generated-hex-* to DS color tokens, then delete the generated local-token blocks rather than shipping staging artifacts to production."
      },
      {
        "priority": "P1",
        "action": "Replace raw <input>/<select>/<textarea>/<table> in tracking-app pages with @wa-aas/ui-kit primitives, and adopt @wa-aas/forms-react (FormRenderer/FieldRenderer) for the alerts/settings/cohorts forms (currently 0 usage)."
      },
      {
        "priority": "P1",
        "action": "Move tracking-app hardcoded inline rgba() chart/tooltip styles (darkTooltipStyle, CartesianGrid/XAxis strokes) onto DS tokens (--border, --popover, --shadow-*) so the dark surface follows the theme."
      },
      {
        "priority": "P2",
        "action": "Define social-brand colors (--product-social-*) as shared/DS tokens instead of app-local hardcoded rgb, and consolidate the duplicated platformColors/getBrandColor maps across ContentCalendar/CalendarListView/AnalyticsDashboard."
      },
      {
        "priority": "P2",
        "action": "Promote EmptyState, MetricCard, and PageHeader into @wa-aas/ui (shell_components) so other app surfaces reuse them; they are generic and currently re-implemented app-local."
      }
    ],
    "effort": "L"
  },
  {
    "app": "apps/project-management-app",
    "dsAdoption": {
      "tokensSource": "DS surface CSS import (design_system/base/tokens/surfaces/project-admin-design-system.css, which @imports the published tokens.css). App builds a --projects-* bridge layer in src/style/app.css that maps entirely onto DS semantic tokens (var(--background), var(--card), var(--muted), var(--primary), var(--sandbox-accent-*), var(--space-*), var(--radius-*)). next.config aliases @wa-aas/design-system-base. No hardcoded colors anywhere.",
      "componentsSource": "Mostly @wa-aas/ui-kit/primitives (the modern generated kit) \u2014 180 imports of Button/Card/Dialog/Badge/Tabs/Select/Table/Input/Checkbox/Tooltip/Textarea; shared modals from @wa-aas/workspace-ui (TaskModal, ProjectModal, EpicModal, EventModal, TimeLogModal). 1 stray legacy @wa-aas/ui/dialog import. A legacy local component tree (src/app/project_mangement_components/) hand-rolls native <input>/<select>/<textarea> form fields.",
      "score": "strong"
    },
    "tokenDrift": [
      {
        "kind": "inline-style",
        "file": "apps/project-management-app/src/app/error.next.tsx:5",
        "example": "<main style={{ minHeight: \"100vh\", display: \"grid\", placeItems: \"center\", padding: 24 }}> \u2014 hardcoded px padding instead of token/Tailwind scale (same in src/app/global-error.tsx:7)",
        "count": "2 (error fallback pages only)"
      },
      {
        "kind": "hardcoded-spacing",
        "file": "apps/project-management-app/src/app/project_mangement_components/MarkdownViewer.tsx:550",
        "example": "style={{ paddingLeft: `${(item.level - 1) * 12}px` }} \u2014 computed px indentation rather than a token-based scale",
        "count": "1"
      },
      {
        "kind": "inline-style",
        "file": "apps/project-management-app/projects_pages/TechWorkspacePage.tsx:322",
        "example": "style={{ background: `color-mix(in srgb, var(--tech-dynamic-color, ${item.accent}) 16%, transparent)`, color: item.accent }} \u2014 NOT real drift (item.accent is always a var(--sandbox-accent-*) DS token), but data-driven color is pushed through inline style rather than a CSS custom-property hook; ~253 inline style={{...}} sites overall, almost all dynamic widths/progress %",
        "count": "~253 inline-style sites, nearly all legitimately dynamic"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "Hand-rolled task form (native <input>/<select> for title, status, priority, assignee, dates, etc.)",
        "file": "apps/project-management-app/src/app/project_mangement_components/TaskCreatePanel.tsx (~12 inputs/selects from line 388)",
        "shouldUse": "@wa-aas/forms-react (FormRenderer/FieldRenderer) + @wa-aas/ui-kit Input/Select/Textarea"
      },
      {
        "localComponent": "Hand-rolled task detail editor with native form controls",
        "file": "apps/project-management-app/src/app/project_mangement_components/TaskDetailPanel.tsx (~25 native <input>)",
        "shouldUse": "@wa-aas/forms-react + @wa-aas/ui-kit primitives"
      },
      {
        "localComponent": "Dashboard filter bar using raw <select> elements",
        "file": "apps/project-management-app/src/app/project_mangement_components/Dashboard.tsx:604-641",
        "shouldUse": "@wa-aas/ui-kit Select"
      },
      {
        "localComponent": "Workspace page with native form fields",
        "file": "apps/project-management-app/src/app/project_mangement_components/TasksWorkspacePage.tsx (~29 native <input>)",
        "shouldUse": "@wa-aas/ui-kit Input/Select + @wa-aas/forms-react"
      },
      {
        "localComponent": "Legacy dialog import (single file) on the deprecated package path",
        "file": "apps/project-management-app (1 import of @wa-aas/ui/dialog)",
        "shouldUse": "@wa-aas/ui-kit Dialog (modern kit) \u2014 the rest of the app already uses Dialog from ui-kit"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Migrate the legacy src/app/project_mangement_components/ form panels (TaskCreatePanel, TaskDetailPanel, Dashboard, TasksWorkspacePage, LogsPage) off native <input>/<select>/<textarea> (~101 inputs, ~84 selects concentrated here) onto @wa-aas/ui-kit primitives and @wa-aas/forms-react. forms-react usage is currently 0; this dir is the only real component/forms drift in the app."
      },
      {
        "priority": "P1",
        "action": "Replace the single @wa-aas/ui/dialog import with @wa-aas/ui-kit Dialog so the app pulls 100% from the modern kit and the legacy @wa-aas/ui surface can be dropped."
      },
      {
        "priority": "P2",
        "action": "Tokenize the two error fallback pages (error.next.tsx, global-error.tsx) \u2014 swap inline padding:24 / minHeight:'100vh' for Tailwind/token classes \u2014 and replace MarkdownViewer's `${level*12}px` indentation with a token-based step."
      },
      {
        "priority": "P2",
        "action": "In src/style/app.css, import tokens via the published package (@wa-aas/design-system-base/tokens/surfaces/...) instead of the relative ../../../../design_system/base/... path, to keep the app decoupled from the DS source tree (next.config already aliases the package)."
      }
    ],
    "effort": "M",
    "summary": "project-management-app is one of the cleanest surfaces on tokenization: zero hardcoded hex/rgb/hsl, zero generated/staging tokens, no arbitrary px in Tailwind, and a well-built --projects-* bridge layer in src/style/app.css that maps entirely onto DS semantic tokens consumed via the design-system surface CSS. Components are predominantly the modern @wa-aas/ui-kit/primitives plus shared @wa-aas/workspace-ui modals. The only meaningful drift is a legacy component tree (src/app/project_mangement_components/) that hand-rolls native form fields instead of using @wa-aas/forms-react / ui-kit, plus a couple of trivial inline-style nits."
  },
  {
    "app": "apps/tech-app",
    "dsAdoption": {
      "tokensSource": "DS semantic tokens consumed correctly via @wa-aas/design-system-base/tokens/entrypoints/primitives.css + @wa-aas/app-shell/style/tech/index.css (src/style/index.css). CSS references real DS tokens (--border, --card, --muted, --foreground, --brand-primary, --brand-shadow-*, --surface-device-*). BUT spacing/radius/size values are routed through a 95-var app-local --app-css-tech-* generated layer (raw rem/%/dvh) instead of DS spacing/radius tokens.",
      "componentsSource": "@wa-aas/ui-kit/primitives (the current shared kit) across 40 files; ~50 distinct primitives reused (Button, Card, Dialog, Input, Select, Sheet, Table, Tabs, Tooltip, Badge, Progress, ScrollArea, etc.). Local tech_components are app-specific composites of those primitives, not reimplementations. The old local shadcn dir tech_components/ui is now empty (already migrated).",
      "score": "strong"
    },
    "tokenDrift": [
      {
        "kind": "generated-token",
        "file": "apps/tech-app/src/style/sandbox.css",
        "example": "--app-css-tech-size-0d0422ce72: 1rem; --app-css-tech-size-215ff525ce: 0.75rem; --app-css-tech-size-3c5de9a46b: 0.125rem; used as: gap: clamp(var(--app-css-tech-size-cedcaa1ad9), ...)",
        "count": "95 distinct hashed size/spacing/radius/shadow/angle vars, ~189 references across 3 files (sandbox.css, micro-app.css, app.css)"
      },
      {
        "kind": "inline-style",
        "file": "apps/tech-app/src/app/global-error.tsx:7",
        "example": "style={{ minHeight: \"100vh\", display: \"grid\", placeItems: \"center\", padding: 24 }} and style={{ maxWidth: 420 }}",
        "count": "~4 hardcoded inline numeric values across 2 error-boundary files (global-error.tsx, error.next.tsx)"
      },
      {
        "kind": "generated-token",
        "file": "apps/tech-app/src/imports/Distr.tsx:6",
        "example": "className=\"absolute h-[136.75rem] left-0 shadow-[var(--border)] top-0 w-[170.5rem]\" (Figma-exported arbitrary rem values)",
        "count": "1 file (11 lines), Figma import artifact"
      },
      {
        "kind": "hardcoded-color",
        "file": "apps/tech-app/src/public/avatars/sarah.svg",
        "example": "hex colors (#xxxxxx) appear ONLY in SVG avatar assets and public/manifest.json - verified NOT component/style drift",
        "count": "32 occurrences in 7 files, all SVG/manifest assets; zero hardcoded hex/rgb/hsl in .tsx/.css component code"
      }
    ],
    "componentDrift": [
      {
        "localComponent": "ResponsiveDataTable (tech_components/ResponsiveDataTable.tsx)",
        "file": "apps/tech-app/tech_components/ResponsiveDataTable.tsx",
        "shouldUse": "promote to @wa-aas/ui (shell_components/ui-kit): genuinely shared-worthy responsive table pattern; currently composes ui-kit Table/Input/Badge/Card correctly but the responsive+sort+search wrapper is duplicated per-app"
      },
      {
        "localComponent": "EnhancedModal (tech_components/EnhancedModal.tsx)",
        "file": "apps/tech-app/tech_components/EnhancedModal.tsx",
        "shouldUse": "promote to @wa-aas/ui (optional): wraps ui-kit Dialog with pinch-to-fullscreen + haptics; if mobile fullscreen modal is wanted platform-wide, promote, else keep app-local (uses app-specific hooks)"
      }
    ],
    "recommendations": [
      {
        "priority": "P0",
        "action": "Replace the 95-var --app-css-tech-* generated size/spacing/radius layer in src/style/{sandbox,micro-app,app}.css with DS spacing/radius/shadow tokens (e.g. --space-*, --radius-*, --shadow-*). These hashed vars are a check-style-contract codemod artifact that hides raw rem/%/px values without resolving to the design system; map each to the nearest DS scale token or a named local semantic var that aliases a DS token."
      },
      {
        "priority": "P1",
        "action": "Audit the dangling shadcn/Radix dependency stack in src/app/package.json (~25 @radix-ui/* plus class-variance-authority, tailwind-merge, cmdk, vaul, input-otp): no direct @radix-ui usage remains in component code (only a .d.ts), so these are likely redundant now that primitives come from @wa-aas/ui-kit. Remove unused ones to prevent re-introducing app-local primitives."
      },
      {
        "priority": "P1",
        "action": "Promote ResponsiveDataTable into @wa-aas/ui (author in app-shell-app/shell_components, regenerate the kit) so other surfaces reuse one responsive table instead of re-deriving it."
      },
      {
        "priority": "P2",
        "action": "Token-ize the small inline hardcoded values in error.next.tsx / global-error.tsx (padding 24, maxWidth 420) and convert the Figma-exported arbitrary rem in src/imports/Distr.tsx to DS-backed classes/tokens. Low impact (error pages + one import) but closes the last raw-value gaps."
      },
      {
        "priority": "P2",
        "action": "If/when forms are added, use @wa-aas/forms-react (FormRenderer/FieldRenderer); react-hook-form is declared in package.json but currently unused in code, so do not hand-roll fields."
      }
    ],
    "effort": "M",
    "summary": "apps/tech-app is in strong shape on the design system: all React primitives come from the shared @wa-aas/ui-kit (~50 components across 40 files) with local tech_components being app-specific composites rather than duplicates, and colors/surfaces use real DS semantic tokens (--border, --card, --brand-*, --surface-*). The one material drift is a 95-variable app-local --app-css-tech-* generated layer (~189 refs in 3 CSS files) that holds raw rem/%/size values instead of DS spacing/radius/shadow tokens; remaining issues (a few inline numeric styles in error pages, one Figma import, hex only in SVG assets) are minor. Migration to full compliance is mostly remapping that generated size layer to DS scale tokens."
  }
]
```
