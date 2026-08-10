---
status: active
source-report: .agents/reports/frontend-and-design/NICHE_TEMPLATES_ASTRO_CONVENTION.md
source-basename: NICHE_TEMPLATES_ASTRO_CONVENTION.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/NICHE_TEMPLATES_ASTRO_CONVENTION_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# NICHE_TEMPLATES_ASTRO_CONVENTION — execution checklist

Source report: `NICHE_TEMPLATES_ASTRO_CONVENTION.md` (`.agents/reports/frontend-and-design/NICHE_TEMPLATES_ASTRO_CONVENTION.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Niche Templates → Astro convention — sections: 1. The swap model (read this first); 2. Conversion rules (Vite+React Figma export → Astro); 3. Per-template config files; 4. Serving on the URL; 5. Fan-out checklist (per remaining template).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/NICHE_TEMPLATES_ASTRO_CONVENTION.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 2. Conversion rules (Vite+React Figma export → Astro)

- [ ] Assess & close: One `src/pages/<route>.astro` per route in the old `routes.tsx`/`routes.ts`.
- [ ] Assess & close: Each page imports the old route component and the shared layout. Wrap content
- [ ] Assess & close: **No `react-router`.** Remove `createBrowserRouter`/`RouterProvider`/`App.tsx`.
- [ ] Assess & close: `<Link to="/x">` → `<a href={href('/x')}>` (see `href()` below).
- [ ] Assess & close: `useNavigate()` → `navigate('/x')` helper (`window.location.assign(href(..))`).
- [ ] Assess & close: `useLocation()` → pass `pathname` as a prop from the page, or read
- [ ] Assess & close: **Static (no directive):** marketing/legal pages + `Footer`. Render server-side
- [ ] Assess & close: **`client:load`:** small always-visible interactive chrome — `Header`

### Phase 3 — 5. Fan-out checklist (per remaining template)

- [ ] Assess & close: Flip nothing until the pattern is green on Solar.
- [ ] Assess & close: Per template: `package.json` rename, `astro.config.mjs`, `tsconfig.json`,
- [ ] Assess & close: `BUN_INSTALL=/tmp/bun bun install` && `bun run build` → confirm `dist/`.
- [ ] Assess & close: Set `astro: true`, `status: "converted"` in `templates.manifest.json`.
- [ ] Assess & close: Add the compose service. Note route-shape variants: Electrician/Landscaping

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/NICHE_TEMPLATES_ASTRO_CONVENTION.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
