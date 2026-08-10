---
status: active
source-report: .agents/reports/frontend-and-design/DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md
source-basename: DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/DESIGN_SYSTEM_COMPONENT_INVENTORY_2026_06_19_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# DESIGN_SYSTEM_COMPONENT_INVENTORY_2026_06_19 — execution checklist

Source report: `DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md` (`.agents/reports/frontend-and-design/DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Design-System Component Inventory — In vs. Outside the Design System — sections: TL;DR; What "the design system" is in this repo; INSIDE the design system (the catalog / supply); OUTSIDE the design system (hand-rolled, 167 total); Caveats; Refresh commands.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/css-html-design-system-cleanup-checklist-2026-06-25.md` — 38/76 done (50%), name-overlap score 2
  - `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md` — 2/61 done (3%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_ADMIN_DESIGN_SYSTEM_DUPLICATION_CHECKLIST.md` — 61/61 done (100%), name-overlap score 2
  - `.agents/Scrolls/checklists/design-system-consumption-drift-spark-checklist-2026-07-21.md` — 54/54 done (100%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/TEMPLATES_DESIGN_SYSTEM_ASSET_AND_CUSTOM_FIELD_CHECKLIST.md` — 40/40 done (100%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR

- [ ] Assess & close: **569** first-party reusable UI components across 11 app surfaces.
- [ ] Assess & close: **402 are design-system-backed (71%)** — `159 consumed` (import a DS package) + `243 promoted` (a copy already exists in the `@wa-aas/ui-kit` mirror).
- [ ] Assess & close: **167 are hand-rolled (29%)** — local components with **no design-system backing**. These are the "outside the design system" set / promotion backlog.
- [ ] Assess & close: Separately: **664 app surfaces** (pages/routes/framework files) — destinations, not DS candidates.

### Phase 3 — What "the design system" is in this repo

- [ ] Assess & close: **consumed** — component imports a shared DS package → already pulling from the design system.
- [ ] Assess & close: **promoted** — component path already exists in the `@wa-aas/ui-kit` mirror → in the DS *supply* (app still keeps a local copy).
- [ ] Assess & close: **handrolled** — neither → **local component, not in the design system** (promotion candidate).

### Phase 4 — INSIDE the design system (the catalog / supply)

- [ ] Assess & close: Root barrel (`index.ts`): reusable tier — flat primitives + namespaced app-shell components.
- [ ] Assess & close: Features barrel (`features.ts`): **219 exports** — host-coupled feature components (chat, CRM, creative, tech).
- [ ] Assess & close: Mirror canonical anchor: **365** `.ts/.tsx` paths.

### Phase 5 — OUTSIDE the design system (hand-rolled, 167 total)

- [ ] Assess & close: **Creative (70)** — biggest backlog: `audience-builder/*` (AttributePickers, EstimatePanel, VennDiagram, OverlapAnalysisPanel…), `campaign-detail/*`, `creative_components/*` (CreativeCardGrid, CreativeListTable, CreativePreview…), `wizard-steps/*`, plus Figma-plugin `ImageWithFallback` copies.
- [ ] Assess & close: **Chat (45)** — almost the entire `chat_components/*` tree (ChatArea, MessageBubble, InboxPanel, ContactInfoPanel, EmojiPicker, SlideOutPanel, Skeletons…).
- [ ] Assess & close: **Product (30)** — `offer-management/*` managers (BrandsManager, ProductsManager, CampaignManager, ContentCalendar, Calendar* views…) and `tracking-app/*` (metric-card, page-header, sidebar).
- [ ] Assess & close: **App Shell (13)** — mostly sandbox/onboarding contexts (AblyContext, ThemeContext, MicroApp* kit) — local by design.
- [ ] Assess & close: **Finance (8)** — date-range + workspace context/toast bridges.
- [ ] Assess & close: **Legal (1)** — `legal-toast.tsx`.

### Phase 6 — Caveats

- [ ] Assess & close: **Import-based classifier** — a thin app wrapper that delegates to a DS-backed local component still reads as `handrolled`; it can't see transitive backing.
- [ ] Assess & close: **Bridge apps show 0** — CRM/Customer Success/Game/Project Mgmt/Tech re-export from a real root via barrels (excluded as compat shims), so their UI isn't double-counted, not absent.
- [ ] Assess & close: **Excluded trees** — `sandbox-apps/`, `templates/`, `roadmap/`, `game/game/`, `desktop/`, email templates, `app-shell-app/platform/` compat copies, and `node_modules`/build dirs.
- [ ] Assess & close: The matrix classifies by DS backing, **not cross-app duplication**. The highest-value next step is clustering hand-rolled components by name/shape across apps (a Modal/Card/DataTable reimplemented in several apps) to rank promotion targets — see `APP_COMPONENT_DUPLICATES.md`.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
