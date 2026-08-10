# Creative Shell — CRM-Depth Parity Checklist (2026-07-20)

Goal: bring the Creative app's page shells, chrome, and surfaces up to the depth
CRM set, by (a) adopting the shared workspace surface enrichment and (b) adding a
Creative-scoped rhythm layer. Loading screens were surveyed and found already at
parity — no work needed there.

## Survey findings (done)

- [x] Compare loading screen / sidebar / header / page shell across finance, CRM, creative.
- [x] Confirm loading is ALREADY unified — all three build on
      `@wa-aas/app-shell/components/route-loading-panels` +
      `createWorkspaceRouteLoadingConfig`, and all three render
      `WorkspaceThemeBootstrapScript` for anti-flash dark mode. Creative's
      `CreativeRouteLoadingState.tsx` has richer per-route profiles than finance.
      **No change made.**
- [x] Confirm header/sidebar are already structurally converged: creative's
      `TopBar.tsx` uses the same `device-surface-header app-header
      device-surface-app-header` root and `workspace-header-*` vocabulary as
      finance. The visual gap was NOT coming from chrome structure.
- [x] Identify the real gap: `workspace-surface-enrichment.css` (added in
      `cf373a332` for success/legal/product/tech) was never imported by
      creative — nor by finance, projects, or chat.
- [x] Confirm creative is uniquely well-positioned for it: `CreativePageKit.tsx`
      already renders `.workspace-card`, `.workspace-card-hover`,
      `.workspace-icon-tile`, `.workspace-kpi-card`, `.workspace-page-title`,
      `.workspace-panel-soft` — six of the exact hooks the enrichment file fills.
      (Finance cannot benefit the same way; its kit is on bespoke `.finance-*`.)
- [x] Confirm zero clobber risk: `creative/theme.css` styles **no** `.workspace-*`
      class, so the later-imported enrichment overrides nothing intentional.

## Implementation (done)

- [x] Import `../workspace-surface-enrichment.css` in `creative/index.css`, placed
      after `workspace-sidebar.css` to match success/legal/product/tech ordering.
- [x] Add a Creative rhythm layer under `app-shell/src/style/creative/`, mirroring
      the CRM rhythm file set but **retuning the classes creative actually
      renders** rather than cloning CRM's bespoke class names (a literal port of
      `.crm-card-shell` / `.crm-btn` would match nothing in this app):
  - [x] `creative-color-rhythm.css` — accent/surface/border/elevation tokens off
        creative's own `--secondary`, plus a full dark-mode override block.
  - [x] `creative-card-rhythm.css` — one radius + elevation scale; retunes
        `.creative-page-header`, `.creative-toolbar-surface`, `.creative-kpi-card`
        and the four `.creative-dashboard-*-card` surfaces from flat 0.5rem fills
        to gradient + layered shadow + accent hover lift.
  - [x] `creative-button-rhythm.css` — unified control radius/focus ring across
        creative's `.creative-command-*` buttons and the shared
        `.workspace-header-*` chrome.
  - [x] `creative-font-rhythm.css` — pins page title/subtitle to the shared
        `--text-*` scale instead of hardcoded rem values.
  - [x] `creative-icon-rhythm.css` — chrome icon geometry/colour only.
- [x] Scope everything to `.creative-app-root` (already rendered by
      `apps/creative-app/src/next/ClientRoot.tsx`) — no new wrapper element, and
      no leakage into shell chrome or sibling sub-apps.
- [x] Keep the user-facing `data-creative-density` compact/spacious setting
      working — padding still flows from `--creative-density-*`.
- [x] Guard the hover lift behind `prefers-reduced-motion: reduce`.

### Deliberate deviations from the CRM source

- [x] **No blanket icon recolour.** CRM's `crm-icons.css` forces every
      `currentColor` SVG under its root with `!important`. Creative renders
      intentionally-coloured iconography (`.creative-tone-*` status chips, asset
      and channel markers, design-token/motion-lab swatches), so this port
      normalises chrome icons only and leaves content icons alone.
- [x] **No tooltip rhythm file.** Creative has no `.creative-tooltip-*` surface
      for a CRM-equivalent file to target.

## Verification

- [x] `bun run quality:shell-css` — app-shell CSS ownership guard passes.
      (New files live under `style/creative/`; the guard's allowlist is
      top-level-only, so no allowlist edit was needed.)
- [x] Creative production build ran without throwing —
      `bun scripts/dev/run-next-subapp.mjs creative build`, exit 0,
      "Compiled successfully in 7.5min". **Treat this as weak evidence:** the
      build wrote no inspectable artifacts (`.next` stayed 177K with no
      `BUILD_ID` or `static/`), so it could not be grepped for emitted tokens.
      See the bind-mount note below.
- [x] **Real static proof — lightningcss** bundle of the five new files +
      enrichment: parses clean, and all rhythm tokens, the retuned selectors, the
      `[data-theme="dark"]` block, and the reduced-motion guards survive.
- [x] Confirmed the retuned `.creative-*` selectors are NOT dead CSS — the
      classes render in real components: `.creative-kpi-card` in
      `asset_components/AssetStatsCards.tsx`, `.creative-dashboard-main-card` in
      `pages/DashboardPage.tsx` and `asset_components/AssetNamingBuilder.tsx`,
      `.creative-page-header` in `DashboardPage.tsx`, `DataPage.tsx`,
      `AssetLibraryHeader.tsx`, `CreativeLibraryHeader.tsx`.
- [x] Checked the double-treatment risk: those cards also carry Tailwind
      utilities (`bg-card border border-border rounded-lg p-5`) at specificity
      (0,1,0). The rhythm rules are `.creative-app-root .creative-*` at (0,2,0)
      and the hover at (0,3,0), so the new depth wins cleanly over the flat
      utilities rather than stacking with them.

### Type-scale change — deliberate, worth a second look

`.creative-page-title` moved from a hardcoded `1.35rem` to `var(--text-xl)`,
which resolves to **1.25rem** (`--brand-font-size-xl` in `brand.css`). Page
titles therefore get ~7% smaller app-wide. That is the intended effect of
pinning to the shared scale (CRM's font rhythm downshifts the same way), but it
is the one change that alters existing sizing rather than only adding depth —
revert this file alone if the larger title is preferred.

## Runtime blocker found while attempting visual proof

The `wa-aas-creative` container (up 21h, `127.0.0.1:3005`) **was already serving a
broken app before this change was deployed to it.** Playwright against
`http://127.0.0.1:3005/creative/` rendered a blank white page in both themes,
with the container returning **500 on its own build output**:

```
500 /creative/_next/static/css/8e8e8d15939e6e9e.css
500 /creative/_next/static/css/a0483fac43c976e9.css
500 /creative/_next/static/chunks/webpack-4af4ffa9c98b97e5.js
500 /creative/_next/static/chunks/app/layout.next-d5d0e2f4c87e3469.js
```

`.creative-app-root` mounted (so ClientRoot ran) but no page content existed —
`.creative-page-header`, `.creative-kpi-card`, `.workspace-card` all count 0.

This is the known WSL2 / Docker Desktop stale-bind-mount failure, not a
regression from this work: the CSS change was never deployed to that container,
and the same stale `.next` mount explains why the host-side `next build` reported
success while writing no visible artifacts. `frontend:rebuild-restart creative`
is the documented remedy and was run.

### Resolution — two separate faults, both now understood

1. **Container never restarted.** `frontend:rebuild-restart creative` built fine
   but its `docker restart` step was interrupted, so the server kept serving old
   chunk hashes → the 500s. A plain `docker restart wa-aas-creative` cleared them.
2. **Stale webpack cache.** After the restart, the served CSS was still
   *byte-identical* (same content hashes `8e8e8d15…`, `a0483fac…`), so the CSS
   change had not been compiled in. The app-shell CSS is consumed through a
   symlinked package (`@wa-aas/app-shell` → `apps/app-shell-app/platform/app-shell`)
   and the change did not invalidate the Next cache in the `apps_creative_next`
   volume. Fix:
   ```
   docker exec wa-aas-creative sh -lc 'rm -rf /workspace/apps/creative-app/.next/cache'
   docker exec -e NODE_OPTIONS=--max-old-space-size=6144 wa-aas-creative \
     sh -lc 'cd /workspace && bun --no-install run --cwd apps/creative-app/src/app build'
   docker restart wa-aas-creative
   ```
   **Worth remembering: a CSS-only edit to app-shell styles will silently no-op a
   container rebuild unless `.next/cache` is cleared first.**

## Verified rendered (2026-07-20)

Route `http://127.0.0.1:3005/creative/?lab=1&labData=seed` (the plain route is
auth-gated — profile request 401s; the lab seed renders the workspace).

- [x] Rhythm CSS confirmed in the served bundle:
      `/creative/_next/static/css/7f693982ac352b72.css` contains
      `--creative-rhythm-accent` and `.creative-app-root` rules.
- [x] Computed styles on the live `.creative-page-header`:
      `border-radius: 14px` (0.875rem — was 8px/0.5rem),
      `background-image: linear-gradient(135deg, …)` (was a flat colour),
      a real `box-shadow` (was none),
      `.creative-page-title` at `20px` (1.25rem — was 21.6px/1.35rem).
- [x] **Dark mode confirmed rendered** — the dark override block resolves to a
      distinct gradient and a darker ambient shadow, not a light-mode leak.
- [x] Accent resolves per theme: `#2563eb` light / `#e50914` dark. The red in dark
      is **creative's own pre-existing identity**, not something this layer
      introduced — `creative/tokens.css` sets
      `.dark { --creative-theme-secondary: var(--dark-primary) }`, so the app's
      existing borders/accents were already red in dark. The rhythm layer simply
      inherits it (same blue-light/red-dark pattern CRM uses).

## Pre-existing, NOT caused by this change

The local `:3005` app-shell **chrome** renders broken — the sidebar does not lay
out as a sidebar (nav items overlap horizontally as unstyled underlined links).
Confirmed environment-level, not a regression from this work, by control-testing
an app that was never touched: **finance at `:3004` is broken the same way or
worse** — `aside` measures 1440×120 `position: static` (i.e. no sidebar layout at
all), the page renders unstyled stacked text, stays stuck on its loading screen,
and ignores the dark theme entirely. CRM at `:3002` has no `aside` at all.

This matches the previously recorded ":3005 app-shell chrome CSS broken; container
rebuild did NOT fix it" gotcha. The content pane — where this change lives —
renders correctly.

- [ ] Separate work item: fix the systemic local app-shell chrome/sidebar layout
      breakage across creative/finance/crm containers.
- [ ] Not seen: KPI/dashboard card hover lift. The seeded dashboard rendered
      `.creative-page-header` but no `.creative-kpi-card` instances, so the card
      depth and hover treatment are verified by computed style on the page header
      only, not on a KPI card.
- [ ] Decide whether finance/projects/chat should also adopt
      `workspace-surface-enrichment.css`. Finance would need its `.finance-*`
      page kit retuned first (it does not render `.workspace-*` surfaces).
- [ ] Known no-op: enrichment's content wash targets
      `.device-surface-shell-main > div:last-child`, but creative's last child is
      a `<main>` element, so that one rule does not apply here. Creative already
      sets its own muted wash on that element, so this was left alone
      deliberately rather than widened in the shared file.
