# Landing Page Builder — Index

> Navigational index + feature inventory for the Creative app's landing page builder.
> Generated 2026-06-11. Source of truth is the code; regenerate when the feature changes.

## At a glance

- **App surface:** `apps/creative-app` (the "creative" Next.js app)
- **Feature root:** `apps/creative-app/src/app/features/landing-page-builder/` (61 files)
- **Editing paradigm:** block/section-based vertical stack, drag-and-drop, 3-panel editor (Webflow-lite, *not* Framer freeform canvas)
- **Maturity:** real launch-candidate (~beta) — backend persistence, autosave, public renderer, Cloudflare custom-domain publish
- **Status doc:** `apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`

## Key files

| Concern | Path |
|---|---|
| Route entry | `apps/creative-app/src/app/features/landing-page-builder/page.tsx` |
| State / model | `components/builder/BuilderContext.tsx`, `components/builder/types.ts` |
| Canvas rendering | `components/builder/ElementRenderer.tsx` |
| Public renderer | `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.tsx` |
| Inspector / styling | `components/builder/PropertiesPanel.tsx` |
| Design tokens / theming | `components/builder/DesignTokensPanel.tsx` |
| Responsive logic | `components/builder/responsiveUtils.ts` |
| Persistence | `components/builder/projectManager/projectStorage.ts` |
| Publish / domains | `components/builder/PublishDropdown.tsx` |
| Export | `components/builder/EnhancedExportModal.tsx` |
| Templates | `components/builder/TemplateModal.tsx`, `components/builder/templates.ts` |
| HTML import | `clientSuccessSites/htmlToBuilder.ts` |

## Routes

- `/creative/landing-page-builder` — the editor
- `/creative/landing-pages` — project inventory (backend-backed)
- `?project=<id>` — deep-link load · `?preview=1` — route preview

## Architecture

- **Layout:** left `ComponentPanel` (block library) → center `Canvas` (zoom/rulers/grid) → right `PropertiesPanel` (inspector). Mobile collapses panels to drawers.
- **DnD:** `react-dnd`, HTML5 backend on desktop / TouchBackend on mobile.
- **State:** single React context `BuilderContext` holding `BuilderState` (pages, elements, selection, viewport, history, tokens, assets, custom values, publish/save flags). HMR-stable via `globalThis` key.
- **Element model:** `{ id, type, props, children?, styles, responsiveStyles?, animation?, label?, visible?, locked? }`.
- **Persistence:** projects POST/PUT/DELETE to `creative_landing_page_projects` via `@wa-aas/creative-contracts`; 30s debounced autosave + dirty tracking + beforeunload warning.

## Element / block types (19)

- **Basic:** heading, text, button, image
- **Layout:** container (flex, nestable), spacer, divider
- **Sections:** navbar, hero, features, cta, testimonial, pricing, faq, footer, stats, team, gallery, logocloud, legal

## Feature inventory

| Capability | Status |
|---|---|
| Drag-drop + reorder | ✅ |
| Undo/redo | ✅ (history stack, ⌘Z / ⌘⇧Z) |
| Multi-page projects | ✅ (create/delete/switch/rename/duplicate) |
| Responsive breakpoints | ✅ 4 (mobile/tablet/desktop/wide), real media-query output |
| Styling controls | ✅ deep (typography, bg/gradient/image, border, radius, shadow, flex, padding, opacity) |
| Design tokens / theming | ✅ (ThemeWizard, ColorHarmonyGenerator, import/export) |
| Templates | ✅ backend-backed manifests |
| Animations | ⚠️ entry-only (fadeIn/scaleIn/slide/bounce) |
| Asset library | ✅ (validated uploads, record-keyed, in-use protection) |
| CMS / data binding | ⚠️ flat `{{key}}` custom values only — no collections |
| Publishing / domains | ✅ Cloudflare for SaaS custom hostnames + SSL |
| Export | ✅ HTML / React (JSX) / JSON, minify + preview |
| Public renderer | ✅ all 19 types + responsive media queries |
| Accessibility | ✅ FocusTrap, ARIA, roving tabindex, shortcuts |
| Command palette / quick-add | ✅ (⌘K) |
| HTML import | ✅ (`htmlToBuilder.ts`) |

## Gaps vs Framer / Webflow

1. **No freeform canvas** — strictly vertical block stack, no absolute XY positioning (biggest gap vs Framer).
2. **No true CMS** — custom values are flat string placeholders, no collections/repeating lists.
3. **No form blocks** — no form/input element type or form builder (notable for lead capture).
4. **Entry-only animations** — no scroll-linked, hover, timeline, or interaction-state animation.
5. **No reusable components/symbols** — duplication only, no master-with-overrides.
6. **No SEO/meta editor** in the builder UI (title, description, OG, structured data).
7. **Export fidelity** — composite sections fall back to generic `<div>` on export.

## Positioning

Strong **Webflow-lite / "Carrd-plus"** — competitive on styling, tokens, responsive, and publish-to-custom-domain. A tier behind Framer/Webflow on freeform canvas, CMS collections, interaction animations, and reusable components.

**Highest-leverage adds (landing-page use case):** (1) form / lead-capture block · (2) SEO/meta fields · (3) scroll + hover interactions · (4) reusable components.

## Maturity caveats (from the production checklist)

- Local type-check broken (missing `tsconfig.frontend.base.json`, TS6 `baseUrl` deprecation).
- Many tests are source-string smoke tests, not runtime.
- Cloudflare publish/SSL + tenant isolation coded but **not yet proven in staging with real DNS**.
