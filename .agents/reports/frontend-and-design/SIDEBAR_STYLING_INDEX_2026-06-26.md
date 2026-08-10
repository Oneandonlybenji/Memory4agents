# Sidebar Styling Index — All App Surfaces

**Date:** 2026-06-26
**Scope:** Primary in-app / shell sidebar of every surface under `apps/**`.
**Method:** Read each sidebar component + its styles (CSS / Tailwind / tokens).

> **Update 2026-06-26 — visual harmonization applied.** The custom-`<aside>` family was normalized to the shared opt-in look (see "Harmonization applied" at the bottom). The index below describes the *pre-harmonization* state; the closing section records what changed.

---

## TL;DR

- **Shared token contract is the norm.** Most sidebars style off the same `--sidebar*` color tokens and `--surface-*sidebar-width*` dimension tokens. That contract is the de-facto standard — treat it as the target.
- **Two abstraction tiers exist.** Some surfaces consume the `@wa-aas/ui-kit` `Sidebar*` primitive system (tech-app, and the shared `workspace-sidebar` used by legal / customer-success). Others hand-roll a custom `<aside>` against the same tokens (chat, crm, creative, finance, project-management). Both are token-correct but structurally inconsistent.
- **Two real outliers** ignore the token system and hardcode hex / Tailwind widths: **product-app → tracking-app** (worst) and **product-app → offer-creation** (partial). These are the cleanup targets.
- **game-app has no sidebar** (two-column grid layout instead).

---

## The shared contract (target standard)

**Color tokens** (defined per-theme in design-system base / app `app.css`, oklch-based with light+dark variants):

| Token | Role |
| --- | --- |
| `--sidebar` | base background |
| `--sidebar-foreground` | default text |
| `--sidebar-primary` / `--sidebar-primary-foreground` | active item accent + its text |
| `--sidebar-accent` / `--sidebar-accent-foreground` | hover bg + text |
| `--sidebar-border` | dividers / rail border |
| `--sidebar-ring` | focus outline |

**Dimension tokens:**

| Token | Role |
| --- | --- |
| `--surface-device-sidebar-width` | expanded (desktop) |
| `--surface-shell-sidebar-width-mobile` | mobile width |
| `--surface-shell-sidebar-width-collapsed` | collapsed (≈4.75rem) |
| `--surface-shell-header-height` | header offset |

**Shared component:** `LaunchpadBrand` from `@wa-aas/ui-kit/primitives` (brand block, used by nearly every sidebar).

---

## Per-surface index

### 1. App-Shell — global workspace sidebar  ⭐ reference implementation
- **Files:** `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx` + `…/style/workspace-sidebar.css`
- **Width:** expanded `--surface-device-sidebar-width`, mobile `--surface-shell-sidebar-width-mobile`, collapsed `--surface-shell-sidebar-width-collapsed`. Collapsible (icon-only), not resizable.
- **Approach:** dedicated CSS file (`@layer components`) + Tailwind. Full token delegation, **no hardcoded hex**.
- **Notable:** layered gradient bg via `color-mix`, custom styled scrollbar, focus ring from `--sidebar-ring`. Cleanest token mapping — replicate this.
- *(Legacy note: `apps/app-shell-app/shell_components/sidebar.tsx` is a generic primitive, not this implementation.)*

### 2. Legal-app — uses the shared workspace sidebar
- **Files:** `apps/legal-app/src/app/Layout.tsx` → `WorkspaceAppFrame` → shared `workspace-sidebar.tsx`. App tokens in `apps/legal-app/src/style/app.css`.
- **Styling:** inherited from #1 — identical behavior, gradient, tokens, a11y. No app-specific sidebar overrides.

### 3. Customer-success-app — uses the shared workspace sidebar
- **Files:** `apps/customer-success-app/src/app/customer_succes_components/Layout.tsx` → `WorkspaceAppFrame` → shared `workspace-sidebar.tsx`.
- **Styling:** identical to legal-app (shared component). 6 nav routes. The `Active/leadcarvan` + `Active/wa-aas` trees are **marketing-site templates**, not the app's own sidebar.

### 4. Chat-app
- **File:** `apps/chat-app/chat_components/Sidebar.tsx` (Tailwind only, no CSS file).
- **Width:** shared `--surface-*` tokens. Collapsible to icon-only; mobile = Sheet overlay.
- **Tokens:** `bg-sidebar` / `text-sidebar-foreground` / `border-sidebar-border`, active `bg-sidebar-primary`.
- **⚠ Issues:** focus ring hardcoded to `--brand-primary` (rest of fleet uses `--sidebar-ring`); a generated var `--app-css-chat-app-size-3767c9bc01` (line ~363) breaks naming convention; hardcoded "C" workspace initial (line ~404); no scrollbar styling.

### 5. CRM-app
- **Files:** canonical `apps/crm-app/crm_components/Sidebar.tsx` (the `src/app/crm_components/Sidebar.tsx` path just re-exports it). Layout CSS `apps/crm-app/src/style/crm-shell-layout.css`.
- **Width:** wraps shared tokens behind its own `--crm-sidebar-width-expanded` / `--crm-sidebar-width-collapsed` aliases.
- **Approach:** Tailwind + tokens, **no hardcoded hex**. Left-border active accent, mobile overlay w/ blur.
- **⚠ Issue:** custom `--crm-sidebar-width-*` alias layer is unique to CRM — breaks naming consistency vs the generic `--surface-*` everyone else uses.

### 6. Creative-app
- **Files:** `apps/creative-app/creative_components/Sidebar.tsx` + `sidebar-model.ts`.
- **Width:** shared `--surface-*` tokens. Collapsible (prop-controlled); sticky on `lg+`, `100dvh` on mobile.
- **Approach:** Tailwind + tokens, no hardcoded hex. 3-level nesting (groups > folders > items), skeleton loading state.
- **⚠ Issue:** uses inline `style={{ fontSize }}` for some text sizing instead of typography tokens/classes.

### 7. Tech-app  (ui-kit primitive consumer)
- **Files:** `apps/tech-app/tech_components/AppSidebar.tsx` (~6,500 lines) + `apps/tech-app/src/app/sidebar-model.ts`.
- **Approach:** built on `@wa-aas/ui-kit/primitives` `Sidebar*` component system (`collapsible="icon"`, `useSidebar()`), Tailwind on top. No app-specific CSS.
- **Notable:** 40+ collapsible sections; **only sidebar that persists collapse state** (localStorage). Token-correct, no hardcoded hex.

### 8. Finance-app
- **Files:** sidebar lives in `apps/finance-app/src/app/finance_components/layout.tsx` (~702–832). Tokens in `apps/finance-app/src/style/app.css`.
- **Width:** shared `--surface-*` tokens; collapsed 4.75rem. Fully collapsible, mobile overlay.
- **Colors:** oklch token set with explicit light + dark variants. Left-border active accent.
- **Notable:** full dark-mode wiring (`readStoredTheme`/`applyTheme`/`THEME_CHANGE_EVENT`) + manual theme toggle. No hardcoded hex in component.

### 9. Project-management-app
- **Files:** `apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx` + `navigation.ts`. Extensive sidebar CSS in `apps/project-management-app/src/style/app.css` (~713–769).
- **Width:** shared `--surface-*` tokens; collapsed 4.75rem. Collapsible, sticky desktop / fixed mobile.
- **Approach:** Tailwind + prefixed custom classes (`.projects-sidebar-*`, `.projects-text-*`) + custom type tokens (`--projects-type-*`). Token-driven colors, full dark mode.
- **Notable:** grouped sections, favorite/pin projects, sync-status footer with status-color badges. `AppShellTooltip` on collapsed items.

### 10. Product-app → Tracking-app (TrackPulse)  🔴 outlier
- **Files:** `apps/product-app/product_components/tracking-app/sidebar.tsx` + `apps/product-app/src/style/tracking-app/theme.css`.
- **Width:** **hardcoded Tailwind** `w-60` / `w-16` — ignores `--surface-*sidebar-width*`.
- **Colors:** **hardcoded hex** bg `--roadmap-3-3-tracking-app-generated-hex-13131f` + raw `violet-400/600/300` Tailwind classes. **Does not use `--sidebar-*` tokens at all.**
- **Other gaps:** no design-system/ui-kit components; no active-state accent (color-only); dark tokens defined but not wired. **Primary cleanup target.**

### 11. Product-app → Offer-creation (Funnel AI)  🟡 partial
- **Files:** `apps/product-app/product_components/offer-creation/layout/dashboard-layout.tsx` + `apps/product-app/src/style/offer-creation/theme.css`.
- **Width:** **hardcoded Tailwind** `w-64` / `w-20`.
- **Colors:** uses `--sidebar-*` tokens for base (good) **but** hardcoded gradient hex `--roadmap-5-offer-creation-generated-hex-667eea`. Uses ui-kit `Button` + `cn()`. Full dark mode via next-themes.

### 12. Game-app — no sidebar
- **File:** `apps/game-app/src/app/App.tsx`. Two-column grid (`grid-template-columns: minmax(16.25rem,20rem) 1fr`), control panel ≠ nav sidebar. Token-based (`--game-semantic-*`), no hardcoded hex.

---

## Consistency matrix

| Surface | Sidebar? | Structure | Width source | Colors | Hardcoded hex | Collapse persist | DS components |
| --- | --- | --- | --- | --- | --- | --- | --- |
| app-shell (workspace) | ✅ ref | custom `<aside>` + CSS file | `--surface-*` | `--sidebar-*` | none | — | LaunchpadBrand |
| legal | ✅ | shared workspace | `--surface-*` | `--sidebar-*` | none | — | shared |
| customer-success | ✅ | shared workspace | `--surface-*` | `--sidebar-*` | none | — | shared |
| chat | ✅ | custom `<aside>` (TW only) | `--surface-*` | `--sidebar-*` | ⚠ `--brand-primary` ring | no | LaunchpadBrand |
| crm | ✅ | custom `<aside>` | `--crm-sidebar-*` alias | `--sidebar-*` | none | no | LaunchpadBrand |
| creative | ✅ | custom `<aside>` | `--surface-*` | `--sidebar-*` | ⚠ inline fontSize | no | LaunchpadBrand |
| tech | ✅ | ui-kit `Sidebar*` | `--surface-*` | `--sidebar-*` | none | ✅ localStorage | ui-kit Sidebar |
| finance | ✅ | custom (in layout) | `--surface-*` | `--sidebar-*` oklch | none | no | LaunchpadBrand |
| project-mgmt | ✅ | custom `<aside>` | `--surface-*` | `--sidebar-*` | none | no | LaunchpadBrand, Tooltip |
| product/tracking | ✅ | custom (no DS) | 🔴 `w-60/w-16` | 🔴 hex + violet | 🔴 yes | no | none |
| product/offer-creation | 🟡 | custom (cn/Button) | 🔴 `w-64/w-20` | 🟡 token + hex gradient | 🟡 gradient | no | Button only |
| game | ❌ none | grid layout | n/a | `--game-semantic-*` | none | — | — |

---

## Inconsistencies worth fixing (priority order)

1. **🔴 product/tracking-app** — migrate off hardcoded `#13131f`/`violet-*` to `--sidebar-*` tokens and off `w-60/w-16` to `--surface-*sidebar-width*`. Add an active-state accent. Biggest divergence in the fleet.
2. **🟡 product/offer-creation** — lock the hardcoded gradient hex to a token; move `w-64/w-20` to width tokens.
3. **⚠ chat-app** — switch focus ring from `--brand-primary` to `--sidebar-ring`; remove/rename the generated `--app-css-chat-app-size-*` var; replace hardcoded "C" initial.
4. **⚠ crm-app** — consider dropping the `--crm-sidebar-width-*` alias layer in favor of the generic `--surface-*sidebar-width*` everyone else uses.
5. **⚠ creative-app** — replace inline `style={{ fontSize }}` with typography tokens/classes.
6. **Structural standardization (larger effort)** — custom `<aside>` surfaces (chat, crm, creative, finance, project-mgmt) vs ui-kit `Sidebar*` consumers (tech) vs the shared `workspace-sidebar` (legal, cs). Picking one canonical sidebar abstraction would remove a lot of duplicated layout/collapse logic.
7. **Collapse-state persistence** — only tech-app remembers collapse state; the rest reset on reload. Consider lifting that into the shared abstraction.

---

---

## Harmonization applied (2026-06-26)

**Goal:** make every custom-`<aside>` sidebar render the identical look without rewriting components ("visual harmonization", not full consolidation).

**Mechanism (the repo's own pattern):** the shared `apps/app-shell-app/platform/app-shell/src/style/workspace-sidebar.css` layer force-applies the canonical gradient bg, borders, scrollbar, and active/hover/focus treatment (`!important`) to any sidebar whose root matches the opt-in selector `[data-sidebar-slot="workspace"] / .device-surface-shell-sidebar / .crm-desktop-sidebar`, and whose active items expose `aria-current="page"` or `data-active="true"`. That CSS is already imported by every app via `@wa-aas/app-shell/style/<app>/index.css`. finance, project-management, and crm already opted in — the laggards just weren't tagged.

**Changes made:**
| Surface | File | Change |
| --- | --- | --- |
| chat | `apps/chat-app/chat_components/Sidebar.tsx` | added `data-sidebar-slot="workspace"` + `data-active` on nav buttons (active now renders the shared tint instead of solid fill); focus ring `--brand-primary`→`--sidebar-ring`; removed undefined `--app-css-chat-app-size-*` height var → `h-[100dvh]`; workspace initial now derived from label |
| creative | `apps/creative-app/creative_components/Sidebar.tsx` | added `data-sidebar-slot="workspace"` (already token/width-correct; this flips active from solid → shared tint) |
| product / tracking | `apps/product-app/product_components/tracking-app/sidebar.tsx` | rewrote off hardcoded `#13131f` + `violet-*` → `--sidebar-*` tokens; `w-60/w-16` → `--surface-*sidebar-width*`; added opt-in + canonical active rail |
| product / offer-creation | `apps/product-app/product_components/offer-creation/layout/dashboard-layout.tsx` | `w-64/w-20` (+ matching `ml-*`) → width tokens; gradient-hex logo → `bg-sidebar-primary`; added opt-in + active rail; idle text → `muted-foreground` |

**Active-rail unification (all custom-`<aside>` surfaces).** finance/pm/crm/chat/creative/product×2 all rendered their active rail in `bg-sidebar-primary-foreground/85` — visible on the old solid fill but near-invisible on the shared tint (and inverting across light/dark). Swapped fleet-wide to `bg-sidebar-primary` (the shell reference's rail), so the active-item left bar is now visible and identical everywhere. This was a one-token change to finance/pm/crm too (they were otherwise already opted-in).

Already consistent otherwise: **legal** / **customer-success** (render the shared `WorkspaceSidebar` component — its rail was already `bg-sidebar-primary`), and the **app-shell** workspace sidebar itself (reference). **game-app** has no sidebar.

**Verification:** all 7 changed files pass `biome check` (lint + format + import-sort). `check-types` is clean for the apps whose deps resolve in this env (chat, product); finance/creative/pm/crm hit pre-existing env-wide missing-module errors (`next`, `date-fns`, `@tanstack/react-query`, `gsap`, …) in *unrelated* files — not regressions from these edits. **Not yet browser-rendered.** The changes replicate the exact opt-in mechanism finance/pm/crm already ship in production, so confidence is high, but a visual pass of finance + legal (rail parity) + the two product routes is the proper final check. Two spots to eyeball on render: (1) product tracking/offer routes do mount under product-app's root layout which imports `@wa-aas/app-shell/style/product/index.css` (so the opt-in CSS loads); (2) offer-creation's `<main>` uses `ml-[var(--surface-*sidebar-width*)]` to offset its `fixed` sidebar — confirm Tailwind emits that arbitrary margin so content doesn't underlap.

**tech-app — handled via CSS shim (option a, user-approved).** `apps/tech-app/tech_components/AppSidebar.tsx` uses the `@wa-aas/ui-kit` shadcn `Sidebar` primitive (visual panel = nested `data-slot="sidebar-inner"`). Rather than rewrite its 6,500 lines, the shared `workspace-sidebar.css` opt-in selector was extended to also match `[data-slot="sidebar-inner"]`, so the shadcn panel inherits the gradient bg + primary-tint active + hover + focus ring (shadcn `SidebarMenuButton` already emits `data-active="true"`, which the active rule keys on). A scoped `::before` rail (also keyed on `[data-slot="sidebar-inner"]`) supplies the left accent the primitive lacks, without double-railing the custom asides.

> ⚠ **Blast radius — render-verify.** This selector now applies to **every** ui-kit `Sidebar` consumer repo-wide (tech-app, sandbox, any other). That's intended (more uniformity) but unverified in-browser here. Before shipping, render tech-app + any sandbox surface using `<Sidebar>` and confirm: active item shows the tint + visible left rail, the `::before` rail is positioned correctly (button is `position: relative`, not clipped), and nothing regressed on the mobile Sheet variant (`data-slot="sidebar"`, not `-inner`, so it should be untouched).

---

*Generated from a 4-way parallel source review. Paths are repo-relative under `apps/`. Trust the filesystem over this doc if it drifts.*
