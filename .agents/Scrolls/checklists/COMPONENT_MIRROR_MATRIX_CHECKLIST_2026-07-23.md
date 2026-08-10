---
status: active
source-report: .agents/reports/frontend-and-design/COMPONENT_MIRROR_MATRIX.md
source-basename: COMPONENT_MIRROR_MATRIX.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/COMPONENT_MIRROR_MATRIX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# COMPONENT_MIRROR_MATRIX — execution checklist

Source report: `COMPONENT_MIRROR_MATRIX.md` (`.agents/reports/frontend-and-design/COMPONENT_MIRROR_MATRIX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Per-App Component → Design-System Mirror Matrix — sections: Refresh command; Definitions; Scope & exclusions; Summary — adoption per app; Per-app handrolled components (promotion backlog); Next step (not built into this matrix).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/COMPONENT_MIRROR_MATRIX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Refresh command

- [ ] Assess & close: `node design_system/scripts/generate-app-component-mirror-matrix.mjs`

### Phase 3 — Definitions

- [ ] Assess & close: **component** vs **app surface** — promotion buckets below are counted over *reusable components* only. Page/route surfaces (files in a `pages/`/`*_pages/` tree) and Next.js route entry files (`layout`/`page`/`loading`/`error`/`global-error`/`not-found`/`template`/`default`) are app destinations, **not** design-system candidates; they are tallied separately as **App surfaces**.
- [ ] Assess & close: **consumed** — component imports a shared DS package. Already pulling from the design system.
- [ ] Assess & close: **promoted** — component path already exists in the `@wa-aas/ui-kit` mirror (`design_system/base/mirrored-components/apps/**`). In the DS *supply*; the app still owns its local copy.
- [ ] Assess & close: **handrolled** — neither. A local component with no DS backing → **promotion candidate** (this is the "what isn't in the design system" column).
- [ ] Assess & close: Note: the classifier is import-based and cannot see *transitive* backing — a thin app wrapper that delegates to a DS-backed local component still reads as `handrolled`.

### Phase 4 — Scope & exclusions

- [ ] Assess & close: Scope: `.tsx` UI components under `apps/<app>/`. Non-component `.ts` (config, data, hooks, types) excluded.
- [ ] Assess & close: Excluded as non-DS-candidate trees: `sandbox-apps/`, `templates/`, `roadmap/`, `game/game/` (demo content), `desktop/` (native prototype), `content/email-templates/` (react-email), `app-shell-app/platform/` (in-app compat copies of the DS packages), plus `node_modules/`, `.next/`, `.turbo/`, `dist/`, `build/`.
- [ ] Assess & close: Excluded file kinds: `*.test.*`, `*.spec.*`, `*.stories.*`, `*.fixture(s).*`, `*.d.ts`.
- [ ] Assess & close: Excluded: pure re-export barrels/bridges (every code line is `export … from "…"`) — compat shims, not independent components (CRM/sandbox bridge their `src/app/*_components` to the real root this way).
- [ ] Assess & close: App shell: `apps/app-shell-app` is the registered shell in `module-catalog.yml` (not `app-shell-next`), so only it is listed.
- [ ] Assess & close: Mirror canonical files (sanity anchor vs `check-drift`): 365 `.ts/.tsx` paths.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/COMPONENT_MIRROR_MATRIX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
