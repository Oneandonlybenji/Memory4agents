# CRM shell review — sidebar, header, page templates

Date: 2026-07-20 · Assessment only (no code changed) · Branch `feature/chat-projects-membership-gate`

**Method.** Grounded in the **live render**, not just source. Logged into the running stack
(`wa-aas-app-shell` :3000 → `wa-aas-crm` :3002, backend login `test@test.com`), screenshotted 8
CRM routes desktop (1440×900) + mobile (390×844), probed computed styles and matched CSS rules via
CDP, and diffed the served CSS bundles. Source audits run in parallel over
`navigation.ts`, `CrmHeader.tsx`, `CrmPageKit.tsx`, `crm-route-manifest.ts`.

Artifacts: screenshots in the session scratchpad `crm-shots/`.

---

## Headline: three root causes explain most of what looks wrong

### 1. The CRM control accent is wired to the **danger** colour — is that intentional?

`apps/app-shell-app/platform/app-shell/src/style/crm/crm-color-rhythm.css:27`

```css
--crm-color-icon: var(--crm-color-danger);   /* → --status-danger → #ef4444 */
--crm-color-pill-bg:     color-mix(... var(--crm-color-icon) 18% ...);
--crm-color-pill-text:   var(--crm-color-icon);
--crm-color-pill-border: color-mix(... var(--crm-color-icon) 35% ...);
```

`crm-icons.css:5-11` then applies it to **every** svg under `.crm-tool-root` with `!important`.

This is a deliberate, coherent subsystem — pill background, text and border all derive from that one
token — not an accidental override. It is also already recorded as a known gotcha
("`.crm-tool-root` forces icons red-500"). The question is whether red is still the intent.

The argument that it isn't: verified in the live DOM, nav icons compute to `rgb(239,68,68)` while
every other CRM accent token resolves to blue (`--crm-mode-accent: #2b7fff`, `--ring: #2b7fff`,
`--palette-blue-500: #2b7fff`). Buttons and links render blue; icons and pills render red. So the
same screen carries two competing accents, and the red one sits on ~every control — sidebar icons,
filter pills (`All contacts`, `Comfortable/Compact/Condensed`, queue chips), `Manage Smart Views`,
stat-card glyphs — which reads as a screen full of errors. The header is the only region that looks
right, and only because `app.css:776` locally re-defines `--crm-color-icon: var(--muted-foreground)`
to escape it.

**If red is not intended:** one line → `--crm-color-icon: var(--crm-mode-accent)`, and the local
header override can go with it.

### 2. Desktop layouts collapse because three Tailwind builds fight each other

The CRM page loads **4 stylesheets, 688 KB**, and three of them are independent Tailwind v4 builds
that each re-emit the base utility layer (`.flex{}`, `.grid{}`, `.block{}`, `.hidden{}`):

| bundle | size | what it is |
|---|---|---|
| `0782b7a4` | 306 KB | CRM app build — contains `.xl\:flex`, `.grid` |
| `11deb373` | 259 KB | app-shell build |
| `e9ca8057` | 119 KB | generated design-system build — re-emits `.grid` |
| `a3d8bc00` | 4 KB | device-surface — re-emits `.grid` |

Load order puts `e9ca8057`/`a3d8bc00` **after** the CRM bundle, so their unprefixed
`.grid{display:grid}` beats the CRM bundle's `.xl\:flex{display:flex}` at equal specificity.

Proven in the live DOM at 1440px: `matchMedia("(min-width: 80rem)")` is `true`, yet the element
classed `grid flex-1 gap-3 sm:grid-cols-2 xl:flex xl:flex-row` computes
`display: grid; grid-template-columns: 224px 224px; width: 460px` — the `xl:` variants lose and
`flex-1` never applies.

Consequences seen on screen:
- **Contacts filter bar** stacks 16+ native `<select>`s in a narrow centred column that fills the
  whole viewport — the data table is pushed entirely below the fold.
- Page action buttons (`Refresh` / `Add contact`, `New deal` / `Import`) stack vertically instead
  of sitting inline.
- Dashboard `<h1>` renders as **"Das…"** — the title column is squeezed to ~1/6 width and truncated.
- The search icon in `CrmSearchField` lands *below* its input (measured: input top 443px, icon top
  477px) because `workspace-field-with-icon`'s absolute positioning has no offsets that survive.

Mobile is largely unaffected, and is genuinely the better surface — a stacked column is what the
markup degrades to anyway.

**Fix:** de-duplicate the utility layer — one Tailwind build for the page, or ensure the shared
bundles emit only components/tokens and not the base utility layer.

#### 2b. Named theme-colour utilities don't emit at all

Separately and additionally, **none of Tailwind's named theme-colour utilities exist in the served
CSS**. Grepped all four live bundles:

```
.bg-card  .border-border  .text-foreground  .text-muted-foreground  .bg-accent  .text-destructive
   0            0                0                   0                   0             0
```

Live proof of the consequence: opening the header's **New** menu, the panel classed
`bg-card border border-border rounded-xl shadow-2xl` computes
**`background-color: rgba(0, 0, 0, 0)`** — a fully transparent dropdown floating over page content.
Visible in the captured screenshot.

Likely cause: the design system's `@theme inline` colour block
(`design_system/tokens/CSS/integrations/theme.css:7-24`) is never `@import`ed into
`apps/crm-app/src/style/tailwind.css`; it only reaches the page via a sibling import in
`layout.next.tsx:2-4`, outside Tailwind's compilation graph for that entry. Content scanning finds
the class strings, but Tailwind can't resolve the colour scale, so it emits nothing.

Note this is *narrower* than the folklore "crm_components utilities don't emit" — **arbitrary and
structural utilities compile fine** (`.absolute`, `.w-52`, `.shadow-2xl`, `brand-primary-soft` all
present). It is specifically the named theme colours that vanish, and it affects `src/**` too
(79 files use `bg-card`), not just `crm_components`.

**Fix:** `@import` the `@theme inline` block into `tailwind.css`, or switch these call sites to the
bracket syntax the shared `Button` already uses successfully (`bg-[var(--card)]`,
`border-[var(--border)]`) — which is exactly why header buttons look right while the panels don't.

### 3. 56% of the authored nav never renders

Of 130 authored `CrmNavItem` literals in `apps/crm-app/crm_components/navigation.ts`, **73 (56%)
are filtered out of the sidebar, the mobile nav, and the command palette** by
`isCrmDiscoveryRoute` / `filterCrmOwnedWorkspaceEntries` (`navigation.ts:391-419`) — 39
merge-retire aliases + 34 routes handed off to other apps (Creative decks, lead magnets, brand
themes, forms, settings).

Two real costs:
- The 34 handed-off routes leave **no discoverable path** to their new owner — no link, no badge —
  even though `CrmNavMaturityBadge` has a `"handoff"` kind built for exactly this
  (`navigation.ts:608-611`) that never fires.
- The sidebar footer silently loses its **Settings** icon (`settings` → `/profile` is a
  canonical-owner redirect), leaving only Notifications.

This also **contradicts the team's own checklist**:
`apps/crm-app/scrolls/checklists/crm-sidebar-redesign-full-coverage-2026-07-07.md:46-47` is marked
GREEN and claims "all authored routes reachable… render badged Preview". They do not.

**Decision needed (not a mechanical fix):** either delete the 73 dead literals and correct the
checklist, or relax the filter to badge-not-drop as originally intended.

---

## What's working well

- **Zero broken nav links.** All 123 unique nav routeIds resolve to a registered route in
  `crm-route-manifest.ts`. Verified programmatically.
- **Honest deferred-surface governance.** `crm-deferred-surface-governance.ts` explicitly classifies
  26 routes as `keep-deferred` (12 promotion-candidates + 14 prove-or-kill, deadline 2026-08-13) and
  40 as merge-retire aliases, with written reasons. The sidebar badges them "Deferred" from the same
  source that gates the route — labelling and behaviour cannot drift apart. Rare and good.
- **Mobile is better executed than desktop.** Header collapses cleanly to hamburger + title + New +
  icons; the 5-item bottom nav has clear active state; the "More" sheet is a correct
  `role="dialog" aria-modal` with focus trap and initial focus; `aria-current="page"` is set
  (`MobileBottomNav.tsx:182`) — which the desktop sidebar does *not* do.
- **Sidebar state handling.** Collapse persists to a CRM-namespaced `localStorage` key
  (`Layout.tsx:57`), `mod+b` hotkey wired, section/group auto-opens to track the active route.
- **Migration to the shared `WorkspaceSidebar`/`WorkspaceAppFrame` primitive is done** — the
  "bespoke sidebar, no component strategy" finding from the 2026-06-29 review no longer applies.
- **A real error boundary exists** with recovery actions (Reload / Back to CRM home / Back to
  launchpad) instead of a white screen.
- **Stat strips and page headers read well** where they render correctly — Companies and Pipeline
  have clear metric cards with sublabels and follow-through links.
- **`CrmDataTable` and `CrmTabBar` are exemplary.** `CrmDataTable.tsx:355-525` has real
  `<table>/<thead>/<th>` semantics, `aria-sort` on sortable headers, Enter/Space row activation,
  labelled selection checkboxes and focus-visible rings. `CrmPageKit.tsx:698-757` implements the
  full WAI-ARIA tablist pattern with roving `tabIndex` and arrow/Home/End keys. These are better
  than most hand-rolled equivalents.
- **Cmd-K is a correct modal.** It routes through Radix `Dialog`
  (`shell_components/command.tsx:32-58`), so focus trap, `aria-modal`, Escape and focus restore all
  come for free — and CRM search is genuinely live, hitting the RLS-scoped
  `GET /backend/crm/search` (`crmSearchProvider.ts:70-96`), not a static list.
- **Notifications are real**, derived from live workspace state
  (`useLiveNotifications.ts:5-24`), with a proper empty state and a working focus trap.
- **Design-token discipline in the page kit is clean** — no hardcoded hex anywhere; all tone/status
  colour flows through `var(--status-*)` / `color-mix`.
- **`Dashboard.tsx` is not the outlier it looks like.** Despite 1116 lines it correctly composes
  `CrmPageShell`, `CrmPageHeader`, `CrmSectionCard` (×8), `CrmStatStrip` and `CrmDashboardSkeleton`;
  the bulk is one-off Recharts/metric logic, which is legitimate.

---

## Other findings

### Sidebar
- **`aria-current` is never set on desktop.** `workspace-sidebar.tsx:508-514` computes `isActive`
  and passes it through the render-prop, but `Layout.tsx:461-472` destructures only
  `{item, className, children, onNavigate}` and drops it; CRM's custom `NavLink` shim
  (`src/next-routing/react-router.tsx:178-201`) never sets it either. The current page is conveyed
  *only* by an `aria-hidden` colour bar. One-line fix at `Layout.tsx:461`.
- **Mobile nav is sourced from the wrong set.** `MobileBottomNav.tsx:6-9` reads
  `crmWorkspaceSections` (live-only) while desktop renders `crmWorkspaceNavSections` (annotated
  superset) — so ~26 "Preview"-badged items reachable on desktop are invisible on mobile.
- **No test covers the rendered nav.** `crm-alpha-readiness.test.ts:74-107` asserts only against
  `crmWorkspaceSections`, never the `crmWorkspaceNavSections` that actually renders. That gap is why
  the 73-item divergence shipped unnoticed.
- **Focus-visible styling is orphaned.** `app.css:1744-1751` styles `.sidebar-item-idle` /
  `.sidebar-item-selected` / `.sidebar-workspace-link` — classnames the live component never emits
  (zero TSX matches repo-wide). CRM doesn't load app-shell's `theme.css`, so nav items fall back to
  the bare browser outline.
- **~350 lines of dead CSS** from the pre-migration bespoke sidebar:
  `crm-shell-layout.css:17-63` and `app.css:805-1149`.
- **Long labels truncate hard** at the collapsed rail width — "Niche…", "Sales…", "Territory & …",
  "Document T…" are unreadable in the live render.
- `workspace-app-frame.tsx:183-199` force-expands the sidebar on every `desktopLarge` media match
  *including initial mount*, overriding the user's persisted collapsed preference.

### Header
- **There is no way to sign out or reach profile settings from inside CRM.** `UserMenu.tsx` exists —
  156 lines, full profile / settings / appearance / help / sign-out UI wired to
  `/backend/session/logout` — and has **zero JSX usages** anywhere in the app. `CrmHeader.tsx:174-205`
  renders no avatar or account control, and `Layout.tsx` never passes `WorkspaceAppFrame`'s
  `accountSwitcher` prop (`workspace-app-frame.tsx:104,230`). The component is built and dead.
- **A duplicate global search trigger overlaps the header's own actions.** `Layout.tsx:439` renders
  `<GlobalSearchPalette hotkeyEnabled={false} />` without `showTrigger={false}`, and `showTrigger`
  defaults to `true`. Measured live: a second `fixed` "Search all apps ⌘K" button at
  **x 1225, y 16, 199×44** — sitting on top of the New / bell / theme cluster. Its
  `style={{ zIndex: "var(--z-index-fixed)" }}` (`global-search-palette.tsx:218`) references a token
  that doesn't exist in the repo, so it computes to `z-index: auto` and stacks unpredictably.
  Same bug is present in finance/chat/creative/projects.
- **Header title doesn't track the route.** On `/crm/pipeline` the header reads "Dashboard" while
  the page `<h1>` reads "Pipeline". It's correct on Contacts/Companies/Documents.
- **Stale workspace context.** On `/crm/companies` both the sidebar chip and header subtitle read
  "Contacts workspace".
- **Three levels of the same title.** Header title + breadcrumb + page `<h1>` all say "Contacts",
  costing ~120px of vertical space above the fold with no added information.
- **"Workspace status" appears 3× per page** (sidebar chip subtitle, header meta, chip row) as a
  bare label with no state attached — pure filler.
- **Two `<h1>`s on every page** — `crm-header-title` in the header bar and
  `crm-page-header-title` in the page body. Structural a11y defect, present on every route.
- **Notification rows are mouse-only.** `NotificationCenter.tsx:142-149` — each row is a plain
  `<div onClick={markAsRead}>` with no `role`, `tabIndex` or key handler. Only the nested dismiss
  `X` is reachable. WCAG 2.1.1.
- `NotificationCenter.tsx:106` sets `role="dialog"` and locks background scroll, but never sets
  `aria-modal="true"`.
- **No skip-to-content link**, and the header sits *after* the entire sidebar in DOM order
  (`workspace-app-frame.tsx:213` → `237-246`), so a keyboard user tabs through the whole nav tree
  before reaching search/notifications. `contentTabIndex={-1}` is already wired for exactly this —
  nothing links to it.
- **Three different hit-target sizes side by side** in one actions row: 44px for
  hamburger/theme/mobile-search, 40px for the New trigger (`app.css:726-733`), 32px for the
  notification bell (`Button size="sm"`).
- No breadcrumb component and no org/workspace switcher — `activeWorkspace` is a route-derived
  section label, not a switchable tenant control.

### Page templates
- **Only 22% of pages use the shared shell.** `CrmPageShell` appears in 28 of 126 page files
  (~27% once ~24 non-routed helper files are excluded). Adoption is bimodal, and splits exactly
  along "recently touched" vs "legacy":
  - **100% adoption:** `crm-core` (9/9), plus the flagship entity lists (Contacts / Companies /
    Properties / Accounts) — the areas rebuilt during the recent Smart Views work.
  - **0% adoption:** documents (17 files), research (12), lead-magnets (11), decks (10), legal (6),
    manager (4), ops (3), invoicing (2), content (2).
  This is un-migrated legacy, not healthy composition.
- **Worst single file: `features/documents/pages/documents.tsx` (1546 lines)** — its own `<h1>`
  (:306), two separately hand-rolled stat-card grids (:356-386, :441-456) that clone `CrmStatStrip`,
  a hand-rolled sortable `<table>` (:913+) whose sort buttons lack `type="button"`, `aria-sort` and
  an accessible name on select-all, and raw `EmptyState` instead of `CrmEmptyState`. Zero kit usage.
- **Three incompatible detail-page patterns ship in production**, including a same-folder
  contradiction: `ContactDetailPage` and `PropertyDetailPage` use `CrmRecordDetailShell`, while
  their sibling `CompanyDetailPage.tsx` (1373 lines) uses neither that nor `CrmPageShell`. A third
  group (deal / manager / salesperson detail) uses `CrmPageShell` + hand-rolled `InfoCard`/`RefList`.
- **`CrmPageShell` silently discards `role`, `aria-busy` and `aria-label`** —
  `CrmPageKit.tsx:124-138` types props as `HTMLAttributes<HTMLDivElement>` but destructures only
  `children`/`className` and never spreads the rest. All three skeletons pass
  `role="status" aria-busy="true" aria-label="Loading…"` (:396, :422, :433) and every one is thrown
  away, so the loading state is never announced on any of the ~22 pages using them. TypeScript can't
  catch it because the prop type still permits passing them.
- **`CrmRecordDetailShell` tabs are inaccessible** (`:108-124`) — plain `<Button>`s with no
  `role="tab"`, `aria-selected` or arrow-key handling, in the same kit family as the fully-correct
  `CrmTabBar`.
- **17 files bypass `CrmEmptyState`** for raw `@wa-aas/ui-kit` `EmptyState`; **22 files** hand-roll
  `<table>` markup instead of `CrmDataTableCard`.
- Duplicate `<h1>` in one render: `legal/pages/contract-preview.tsx:305` and `:437`.
- Dead class `crm-stat-card-shell` (`CrmPageKit.tsx:323,569`) — no backing CSS rule anywhere.
- **Documents is a different design language.** `/crm/documents` centres its page header, uses its
  own breadcrumb with a home icon, a different stat-card layout (value top-right vs left), a
  secondary pill nav, two stat strips and a gradient background — where Contacts/Companies/Pipeline
  are left-aligned with a plain breadcrumb and one strip. Same app, visibly different template.
- **`/crm/invoices` is a hard crash** — `TypeError: b.map is not a function`, caught by the CRM
  boundary, which replaces the *entire* shell (sidebar and header included) with a card showing the
  raw JS message. Reproduced deterministically: 2× in a fresh session with a working page loaded
  in between.
- **Empty states render as zeros.** Companies shows `$0` revenue / `$0` LTV / `0` customers /
  `0` engagement out of 6 cards; Documents shows `0` on 3 of 5. No distinction between "no data
  yet" and "genuinely zero", and no next action.
- **Raw data leaks into the UI.** The dashboard renders the literal Airtable formula
  `TRIM({First Name}&' '&{Last Name})` as a visible label.
- **Native `<select>` throughout** the filter bars instead of the design-system Select — unstyled,
  inconsistent with every other control, and the main reason the filter area looks unfinished.
- **Stale-data banner is good content, weak affordance.** "CRM data is stale… Last synced 24 days
  ago" is exactly the right message, but "Retry sync" renders as centred plain text, not a button.
- **Pipeline shows 66% stale value** ($100,000 of $151,250 past stage SLA) with no CTA on the card.
- Console shows recurring `403`, `500` and — under quick navigation — `429 Too Many Requests`,
  which kicked the session mid-crawl and bounced later routes to `/login`.

---

## Suggested order of work

1. `--crm-color-icon` → accent. One line, changes the feel of every screen. *(trivial)*
2. Fix `/crm/invoices` crash. *(small, but it's a dead route today)*
3. De-duplicate the Tailwind utility layer — unblocks the filter bar, the truncated dashboard title,
   the stacked action rows and the orphaned search icon in one go. *(medium, highest visual payoff)*
4. `aria-current` + collapse the double `<h1>` to one. *(two small a11y fixes on every page)*
5. Decide the nav-filter question (delete 73 dead literals vs badge-not-drop), then reconcile the
   2026-07-07 checklist and add a test over `crmWorkspaceNavSections`.
6. Bring Documents onto the shared page template; replace native `<select>`s with the DS control.

Execution checklist: `apps/crm-app/scrolls/checklists/crm-shell-ux-improvement-2026-07-20.md`

---

## Coverage / what was NOT verified

- **Live coverage was 6 routes**: home, contacts, companies, pipeline, documents, invoices (plus
  contacts on mobile). Rapid navigation triggered a `429 Too Many Requests` that invalidated the
  session mid-crawl, bouncing tasks / research / integrations / segments / automations / enrichment /
  offers / leaderboard to `/login`. **Those routes were never seen rendering** — no claim here
  describes them.
- **No record/detail page was captured live.** The three-pattern detail-page finding is source-only.
- The `--crm-color-icon` red is *dark-theme-untested*; only the light theme was captured.
- No build, lint, or type-check was run. Nothing in the repo was modified by this review.
- One source audit reported the Tailwind emission gap as "appears closed" based on a local `.next`
  build. That is **superseded** by the live-served-CSS grep and the computed
  `background-color: rgba(0,0,0,0)` above. Both are reconcilable: arbitrary/structural utilities do
  emit, named theme-colour utilities do not.
