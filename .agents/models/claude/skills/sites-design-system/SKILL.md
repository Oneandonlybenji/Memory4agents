---
name: sites-design-system
description: >-
  Use for CSS, tokens, typography, color, themes, or unstyled output in
  standalone /sites; preserves each site's self-contained vendored assets.
when_to_use: Before adding/editing styles, tokens, colors, fonts, dark mode, or theme on any standalone site under /sites; when a site renders unstyled or off-brand; or when syncing site tokens to the repo design system.
allowed-tools: Read, Edit, Grep, Glob, Bash(node *), Bash(bun run *)
paths: "sites/**"
verified: 2026-06-19
---

# Design system for the `/sites` standalone sites

The sites under `/sites` are **standalone** — each is deployed as its own nginx web root,
not as part of the Turborepo workspace. So they **cannot consume the repo design system the
way `apps/**` do.** (For app-surface styling and the token audits, use the `design-tokens`
skill instead — it's scoped to `apps/**` / `design_system/**`. This skill is the `/sites` peer.)

Source of truth for the *values*: `design_system/base/tokens/*`
(`primitives/`, `semantic/`, `themes/`, `surfaces/`, …). Sites **vendor a subset** of it.

## The one rule — never @import the repo design system

> **`public/` IS the entire served web root. A cross-repo `@import "../../design_system/…"`
> escapes the root and 404s in production, leaving every custom property undefined — the
> site renders completely unstyled.**

This is the #1 way these sites break. Tokens are **inlined/vendored** into the site's own
`public/tokens.css` on purpose. If the source primitives change, **re-sync the subset by
hand** and bump the `Last synced:` date in the file header — do not wire up a live import.

Gotcha: a literal `*/` inside a CSS comment closes the comment early and can ship a whole
file unstyled. Watch for it when editing the vendored headers.

## The vendored CSS files (in each site's `public/`)

| File | Holds | Edit when |
| --- | --- | --- |
| `tokens.css` | the design tokens — primitives + semantic mappings + dark mode (`:root`, `@media (prefers-color-scheme: dark)`, `:root.dark`, `[data-theme]`) | changing/adding a token, brand color, or theme |
| `design-system-project-sheet.css` | shared semantic *project mappings* vendored from the DS (where present) | changing a semantic alias shared across the site |
| `styles.css` | layout + component styles, all consuming `var(--token)` | changing visual design / components |
| `motion.css` | animations / transitions | changing motion |

Wired in `src/layouts/BaseLayout.astro` via `<link rel="stylesheet">`, **in this order:
`tokens.css` → `motion.css` → `styles.css`** (tokens must load first). Astro sites serve
these straight from `public/`; the build copies them to `dist/` — **edit `public/`, never `dist/`.**

## The three-layer token model (keep the layers separate)

1. **Primitives** — raw scale values vendored from `design_system/base/tokens/primitives`
   (`--color-slate-900: #0f172a`, `--space-*`, `--radius-*`, font primitives). Never reference
   a raw hex in component CSS; reference it through a semantic token.
2. **Project / semantic mappings** — alias primitives to roles (`--background`, `--foreground`,
   `--surface`, `--border`, `--primary`, `--accent`). From `design-system-project-sheet` where present.
3. **Site mappings** — the per-site brand bridge (e.g. leadcarvan maps onto the App Shell auth
   palette: white/blue light, black/red dark). This is where a site customizes; primitives stay generic.

`styles.css` consumes **layer 2/3 semantic tokens only**. Adding a brand color = add a primitive,
map it to a semantic role, then use the semantic var — three edits, in order, not one hardcoded hex.

## Dark mode

Tokens.css overrides semantic tokens under all of: `@media (prefers-color-scheme: dark)`,
`:root.dark`, `:root[data-theme="dark"]`, with `:root[data-theme="light"]` to force light.
Override **semantic** tokens for dark mode, not primitives. **WCAG:** soft/tinted status
variants must use a neutral `--foreground` for text so contrast holds across both themes
(see the DS theme-layers note) — don't pair tinted-on-tinted.

## Per-site map

| Site | Stack | Token files in `public/` | Notes |
| --- | --- | --- | --- |
| **leadcarvan** | Astro | `tokens.css` (~306 lines, full 3-layer + dark), `styles.css`, `motion.css` | richest; "Lead auth bridge" maps onto App Shell auth palette |
| **yoursolarinfo** | Astro (generated) | `tokens.css` (~88), `design-system-project-sheet.css`, `styles.css` | keep in sync with hvac |
| **yourhvacinfo** | Astro (generated) | `tokens.css` (~88) | same pattern as solar — keep the two aligned |
| **bookwithbenji** | Astro | `tokens.css` (~39), `design-system-project-sheet.css`, `styles.css` | minimal subset |
| **oneandonlybenji** | Astro | `tokens.css` (~42), `design-system-project-sheet.css`, `styles.css` | minimal subset |
| **wa-aas** | Next.js | (workspace-wired, not `public/`-vendored) | the SaaS app; styled via the app's own DS wiring, not this vendored model |

## Workflow

1. **Find the site's `public/` CSS** and read `tokens.css`'s header (it states what's vendored and `Last synced`).
2. **Identify the layer** your change belongs in (primitive / semantic / site mapping) and edit there — not a hardcoded value in `styles.css`.
3. If the change should track the repo DS, **diff against `design_system/base/tokens/*`** and re-sync the subset + bump `Last synced:`.
4. **Edit `public/`, never `dist/`.** Keep the `<link>` order in `BaseLayout.astro` (tokens → motion → styles).

## Verify before declaring done

1. **No cross-repo `@import`** introduced (`rg "@import" sites/<site>/public` should not point outside the root).
2. **No undefined custom properties** — every `var(--x)` used in `styles.css` is defined in `tokens.css`/project-sheet.
3. **Site builds and renders styled** — run the site's own build / `check-static-site.mjs`/`check-site.mjs` harness; confirm tokens load (not a blank/unstyled page).
4. **Both themes pass** — light and dark render with adequate contrast (WCAG AA for text).
5. **solar + hvac stay in sync** if you touched one of them.

## Sources
- Token values: `design_system/base/tokens/*` (primitives, semantic, themes, surfaces).
- App-surface styling & token audits: the `design-tokens` skill (`apps/**` / `design_system/**`).
- Where each site wires page structure/JSON-LD: the `sites-structured-data` skill.
