# Front-End UI Index — components, landing-page builder, templates, and integration plan

**Generated:** 2026-06-10 · **Scope:** the shared front-end UI surface of WA-AAS — the
component libraries, the landing-page builder, every template family, and a grounded plan for
what to fold in from the customer-success front-end projects and the research/design-system docs.

> Numbers below are grounded against source-of-truth files (barrels, type unions, catalogs) and
> cite real paths. Where a count is approximate it is labelled as such. This is a regenerable
> report under `.agents/reports/` (gitignored) — not a contract.

---

## 0. TL;DR — the three asks

1. **Index of the front-end UI** → §1 (component libraries) + §2 (landing-page builder) + §3 (templates).
2. **What we can add from customer-success front-end projects** → §4. The repo already has the
   *mechanism* (`clientSuccessSites` import bridge); only **1 of 5** Active microsites is wired in.
3. **Compile customer-success + research-based components into the FE UI** → §5 (prioritized plan).
   Lead action: register the 4 unwired Active sites; then close the documented design-system token gaps.

---

## 1. Component libraries (the shared FE UI)

Four layered React packages, lowest to highest level:

| Package | Real path | What it is | Size (grounded) |
| --- | --- | --- | --- |
| `@wa-aas/design-system-base` | `design_system/base/` | Design tokens + CSS primitives (DTCG-sourced). The styling substrate. | tokens, not components |
| `@wa-aas/ui` | source `apps/app-shell-app/shell_components/` → published `libraries/platform/ui/` | The shared primitive component kit. | **57 component modules** (barrel verified) |
| `@wa-aas/workspace-ui` | `apps/app-shell-app/platform/workspace-ui/` | Domain/workspace components (modals, managers, dashboards, chat) built on `@wa-aas/ui`. | **~114 barrel exports** (`src/index.ts`) — not enumerated here |
| `@wa-aas/public-ui` | `apps/app-shell-app/platform/public-ui/` | Public/marketing page surfaces. | see list below |

### 1a. `@wa-aas/ui` — the 57 primitives (from `shell_components/index.ts`)

Grouped for navigation; every name is a real module file in `shell_components/`.

- **Layout / structure:** `card`, `sidebar`, `sheet`, `drawer`, `resizable`, `aspect-ratio`,
  `separator`, `scroll-area`, `collapsible`, `accordion`
- **Forms / inputs:** `button`, `input`, `textarea`, `label`, `checkbox`, `radio-group`, `switch`,
  `select`, `form`, `slider`, `toggle`, `toggle-group`, `input-otp`
- **Overlays / menus:** `dialog`, `modal`, `custom-modal`, `alert-dialog`, `popover`, `hover-card`,
  `tooltip`, `dropdown-menu`, `context-menu`, `menubar`, `command`, `navigation-menu`
- **Feedback / status:** `alert`, `badge`, `progress`, `skeleton`, `spinner`, `sonner` (toasts)
- **Data display:** `table`, `tabs`, `pagination`, `carousel`, `chart`, `mini-area-chart`, `mini-donut`
- **Date / time:** `calendar`, `date-picker`
- **Media / identity:** `avatar`, `asset-slots`, `image-with-fallback`, `image-tooltips`, `launchpad-brand`
- **Platform / utilities:** `mobile-keyboard-provider`, `breadcrumb`, `use-mobile` (hook), `utils` (`cn()`)

> Provenance & quality contract live in `libraries/platform/ui/COMPONENT_COVERAGE.md` and
> `libraries/platform/ui/package-contract.test.ts` (every export is contract-tested).

### 1b. `@wa-aas/public-ui` — marketing surfaces (from `src/index.ts`)

`HomePageV2`, `PricingPage`, `PublicSitePreviewPage`, `CompanyPage`, `MarketingPage`, `CookiePage`,
`PrivacyPage`, `TermsOfServicePage`, `SecurityPage`, `FrontendLayout`, `FrontendFooter`,
`ThemeModeToggle`, `LanderCookieConsentBanner`, `LanderTrackingPixel`, **`LeadCaravanPage`**,
`PublicLink`/`navigatePublicPath`, `publicNavigation`, `routes`, `PublicVisualIcon`.

> Note `LeadCaravanPage` — a customer-success microsite (`leadcarvan`) already promoted into the
> public UI as a first-class page. Relevant context for §4.

### 1c. `@wa-aas/design-system-base` — tokens

Source: `design_system/base/tokens/*.tokens.json` (DTCG) → generated CSS under
`design_system/tokens/CSS/`. Families: **colors, typography, spacing, radius, shadow/elevation,
motion, semantic roles** (field/icon/layer/link/state/transition), theme aliases, breakpoints,
z-index, density, grid/flex. Dark mode via `@custom-variant dark`. Governance:
`.agents/knowledge-base/design system/STYLE_OWNERSHIP.md` (token layer ordering + promotion rules).

---

## 2. Landing-page builder

**Path:** `apps/creative-app/src/app/features/landing-page-builder/` (app: `creative-app`).

**Model:** flat, block-based. `BuilderElement { id, type, props, styles, responsiveStyles,
animation, children?, visible?, locked? }` (`components/builder/types.ts`). Responsive via 4
breakpoints — `mobile | tablet | desktop | wide`. Multi-page projects with per-project design tokens;
undo/redo history. Persisted through `/backend/creative/landing-page-projects` (owned by
`services/chat/chat-gateway`, Postgres).

### 2a. Block types — the 20 `ElementType`s (verified union)

`heading`, `text`, `button`, `image`, `container`, `spacer`, `divider`, `hero`, `features`, `cta`,
`navbar`, `testimonial`, `pricing`, `faq`, `footer`, `stats`, `team`, `gallery`, `logocloud`, `legal`.

### 2b. Builder UI (from `components/builder/`)

`Canvas`, `CanvasRulers`, `GridOverlay`, `ElementRenderer`, `DragPreviewLayer`, `PropertiesPanel`,
`LayersPanel` / `EnhancedLayersPanel`, `ComponentPanel`, `QuickAddMenu`, `QuickActionsDropdown`,
`CommandPalette`, `Toolbar`, `BreakpointControls`, `PageSelector`, `DesignTokensPanel`,
`StylePresetsLibrary`, `EnhancedColorPicker`, `AssetLibraryModal`, `TemplateModal`,
`EnhancedExportModal`, `PublishDropdown`, `SaveIndicator`, `KeyboardShortcutsDialog`,
`ConfirmationDialog`, `PreviewOverlay` + `accessibility/`, `ux/`, `figma/`, `projectManager/` dirs.

### 2c. Built-in builder templates

`components/builder/templates.ts` ships starter templates ("Clear conversion path", "Trust
architecture", "Reusable structure", offer/pricing/FAQ/campaign starters) plus
`getRuntimeBuilderTemplates(...)` which maps server `CreativeTemplateRecord`s into builder
`Template[]`. The builder consumes `@wa-aas/ui` lightly (mostly `Dialog`); most builder chrome is bespoke.

---

## 3. Templates — all families

Each is its own content package under `apps/app-shell-app/content/<family>/` (all have `src/` + tests).

### 3a. Lander templates — `content/landers/`

**~22 conversion-research templates**, each carrying `category`, `funnelPosition`, `optimizedFor`,
`conversionRate` (real benchmark numbers, verified), `sections`, `kpis`, `implementationNotes`.
Categories present: Homepage, SaaS (×3), Lead Gen (×3), Interactive, Event, Sales (×3), Product (×2),
Promo, Partnership, Public, Comparison, Proof, App, Confirmation, Content. Example ids: `homepage`,
`squeeze`, `lead-magnet`, `waitlist`, `quiz-assessment`, `webinar`, `click-through`, `case-study`,
`comparison`, `saas-solution`, `demo-request`, `free-trial`, `pricing`, `service-booking`,
`product-detail`, `collection`, `app-download`, `content-article`.

### 3b. Site templates — `content/site-templates/`

`FrontEndTemplateDefinition` system: variable slots (text/email/phone/url) + asset slots
(logo/hero/gallery/testimonial), CRM record binding, draft/published preview tokens. Resolver +
tests present (`resolver.ts`, `resolver.test.ts`). Niche site templates also live under
`apps/product-app/templates/` (electrician, plumbing, HVAC, roofing, landscaping, real-estate,
supplement, cabinet-maker, M&A, digital-product).

### 3c. Email templates — `content/email-templates/`

React-Email components in `emails/` (`WelcomeOnboardingEmail`, `ConfirmEmail`, `ResetPasswordEmail`,
`LoginAlertEmail`, `TwoFactorCodeEmail`, `TeamInviteEmail`, `BillingReceiptEmail`) + a taxonomy
`catalog.ts` spanning lifecycle/nurture/promo/transactional/security categories.

### 3d. Social/post templates — `content/posts/`

Platform-specific post templates (Instagram, LinkedIn, TikTok, Facebook, Twitter, Pinterest, blog,
video, PR, case-study) with `optimizedFor` + engagement metadata.

### 3e. Other content/template families (one line each — for "all the templates")

All under `content/`, each a package with `src/`: `templates/` (generic template catalog), `decks/`
(pitch/slide decks), `offers/`, `lead-magnets/`, `campaigns/`, `audiences/`, `paid-traffic/`,
`outbound/`, `creative-assets/`, `documents/`, `notifications/`, `tracking/`, `research/`,
`integrations/`, `workflows/`, `finance/`, `chat/`. (Listed so "all templates" isn't silently
the 4 deep-dived families above.)

---

## 4. Customer-success front-end projects — what's there & what we can add

### 4a. The projects

| Project | Path | What it is | Status |
| --- | --- | --- | --- |
| Customer-success app | `apps/customer-success/` | CS workspace (accounts, milestones, stakeholders, activities); Drizzle/Postgres. | Seeded/transitional — read path live, write path partial (`.agents/reports/app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md`) |
| Public runtime | `apps/customer-success/Active/wa-aas/` | Canonical public/marketing/auth/checkout runtime. | Production |
| `leadcarvan` | `apps/customer-success/Active/leadcarvan/` | Lead-gen microsite. | Live; **promoted** (→ `LeadCaravanPage` in `public-ui`, **registered** in builder import) |
| `bookwithbenji` | `apps/customer-success/Active/bookwithbenji/` | Booking/scheduling microsite. | Live; **not** wired into builder import |
| `oneandonlybenji` | `apps/customer-success/Active/oneandonlybenji/` | Personal-brand/portfolio microsite. | Live; **not** wired in |
| `yoursolarinfo` | `apps/customer-success/Active/yoursolarinfo/` | Solar vertical microsite. | Live; **not** wired in |

### 4b. The existing "compile into the FE UI" mechanism — `clientSuccessSites`

`apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/` already bridges
customer-success static sites *into* the builder as editable projects (see its `README.md`):

- `htmlToBuilder.ts` — dependency-free HTML → flat `BuilderElement[]` transform (browser + `bun:test`).
- `sources/*.generated.ts` — committed HTML snapshots (currently **only `leadcarvan.generated.ts`**).
- `registry.ts` — `CLIENT_SUCCESS_SITES`, `buildClientSuccessSiteElements(slug)`, `clientSuccessSiteProjectName(slug)`.
- `scripts/sync-client-success-sites.ts` — regenerates snapshots from the live `Active/*` HTML.

**The gap:** the mechanism exists and is tested, but **4 of 5** Active microsites
(`bookwithbenji`, `oneandonlybenji`, `wa-aas`, `yoursolarinfo`) are **not** registered — so users
can only "Import a site" for `leadcarvan`. This is the single highest-leverage, lowest-risk
"add from customer success" action (see §5.1).

> Also available as planning/provenance inputs (not stable sources): the **untracked** sandbox
> demos at `apps/sandbox/sandbox-apps/**` (~76 third-party demos; on disk but git-untracked per the
> 1.9 GB cleanup). Useful for harvesting *patterns* (glassmorphism, multi-step forms, data-viz,
> mobile UI), but they are local-only and must not be imported wholesale.

---

## 5. Compilation plan — prioritized, grounded, bounded

Ordered by leverage/risk. Each item names the exact files and the verify command.

### 5.1 — Register the unwired customer-success microsites into the builder ✅ DONE (2026-06-10)

The "compile customer-success into the FE UI" ask, made concrete — **executed this pass.**

**Precondition checked first:** of the 4 unwired Active sites, `bookwithbenji`, `oneandonlybenji`,
and `yoursolarinfo` each have a static root `index.html` (importable). **`wa-aas` does NOT** — it is
a full Next.js app (no static entry HTML; it's the canonical public runtime, already promoted via
`@wa-aas/public-ui`), so it is intentionally **excluded** from the static-import bridge.

**What was done:**
1. Added `bookwithbenji`, `oneandonlybenji`, `yoursolarinfo` to `SITES` in
   `apps/creative-app/scripts/sync-client-success-sites.ts` (with accurate names/descriptions from each page's `<title>`).
2. Regenerated snapshots: `cd apps/creative-app/src/app && bun run sync:client-success-sites` →
   wrote `sources/{bookwithbenji,oneandonlybenji,yoursolarinfo}.generated.ts` + updated `sources/index.ts` (4 sites).
3. Verified: `bun test .../clientSuccessSites/htmlToBuilder.test.ts` → **9 pass, 0 fail**.
   Registry smoke: all 4 sites convert to editable builder elements —
   `leadcarvan` 37, `bookwithbenji` 9, `oneandonlybenji` 55, `yoursolarinfo` 108 elements.

> Note: running the test required linking the creative-app workspace deps (the `@wa-aas/creative-contracts`
> `workspace:*` dep wasn't in `node_modules`); fixed with a scoped `bun install --cwd apps/creative-app/src/app`.
> Builder users now see all 4 under **"Import a site"** (live import also needs the `chat-gateway` backend up).

### 5.2 — Close the documented design-system token gaps *(the "research-based components" work)*

"Research-based" in this repo = the benchmarked gap lists in `.agents/knowledge-base/design system/`
(`DESIGN_SYSTEM_GAP_CHECKLIST.md` vs W3C DTCG / Spectrum / Carbon; `ONLINE_RESEARCH_IMPROVEMENTS.md`
for shader tokens). Highest-priority remaining gaps to fold into `design_system/base` + `@wa-aas/ui`:

- **Component token APIs** still missing: `select`, `switch`, `alert` (button/input/card/dialog/etc. done).
- **Semantic interaction-state tokens:** hover, active, selected, pressed, disabled, invalid,
  loading, focus-visible, visited, drag/drop.
- **Elevation roles:** raised, overlay, scrim, floating, sticky-header, popover, modal, toast.
- **Motion role tokens:** enter, exit, emphasize, route/modal/drawer/tooltip transitions,
  loader-shimmer, reduced-motion, attention.
- **Data-viz tokens:** categorical / sequential / diverging / pos-neg-neutral / grid / axis / threshold / tooltip.
- **Density & responsive tokens:** compact/standard/spacious → component sizes, table row heights,
  24px mobile targets, sidebar widths.

Process (from `CONTRIBUTING.md`): edit `tokens/*.tokens.json` → `bun run generate:tokens` →
`bun run check:structure`. Promote generated Figma names into semantic roles before product use.

### 5.3 — Harvest builder block coverage from research landers *(content, not code)*

The builder has 20 block types but the lander catalog encodes richer, conversion-researched section
patterns (VSL, quiz-assessment routing, comparison tables, urgency/seasonal). Map high-value lander
sections into reusable builder `StylePresetsLibrary` presets / `TemplateModal` entries rather than
new element types — keeps the 20-type model stable while surfacing the research.

### 5.4 — Component-promotion candidates from customer-success/workspace UI *(evaluate, don't bulk-move)*

If a pattern recurs across CS app + microsites + workspace-ui and is app-agnostic, promote it into
`@wa-aas/ui` via the documented path (add to `shell_components/index.ts` +
`libraries/platform/ui/package.json` + `package-contract.test.ts`; verify `bun run check-types` &
`bun run test`). Candidates to assess: shared loading/error workspace-route wrapper, multi-step form
shell, account/CRUD dialog scaffold. **Do not** mass-export workspace-ui or demo components — most
are domain-bound and explicitly barred from `@wa-aas/ui` by `STYLE_OWNERSHIP.md`.

---

## 6. Source-of-truth paths (for the next pass)

- UI barrel: `apps/app-shell-app/shell_components/index.ts` · contract: `libraries/platform/ui/package-contract.test.ts` · coverage: `libraries/platform/ui/COMPONENT_COVERAGE.md`
- Tokens: `design_system/base/tokens/*.tokens.json` · governance: `.agents/knowledge-base/design system/{STYLE_OWNERSHIP,CONTRIBUTING,DESIGN_SYSTEM_GAP_CHECKLIST,ONLINE_RESEARCH_IMPROVEMENTS}.md`
- Builder: `apps/creative-app/src/app/features/landing-page-builder/{components/builder/types.ts,components/builder/templates.ts}`
- CS import bridge: `apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/{README.md,registry.ts,sources/}` + `apps/creative-app/scripts/sync-client-success-sites.ts`
- Templates: `apps/app-shell-app/content/{landers,site-templates,email-templates,posts,...}/src/`
- CS projects: `apps/customer-success/` + `apps/customer-success/Active/{leadcarvan,bookwithbenji,oneandonlybenji,yoursolarinfo,wa-aas}/`
