---
status: active
source-report: .agents/reports/frontend-and-design/TOKEN_SYSTEM_SIMPLIFICATION.md
source-basename: TOKEN_SYSTEM_SIMPLIFICATION.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/TOKEN_SYSTEM_SIMPLIFICATION_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# TOKEN_SYSTEM_SIMPLIFICATION — execution checklist

Source report: `TOKEN_SYSTEM_SIMPLIFICATION.md` (`.agents/reports/frontend-and-design/TOKEN_SYSTEM_SIMPLIFICATION.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Token System — Simplification Plan (verified) — sections: TL;DR; Landed this pass (generator repair — verified, zero content change); What's actually there (verified); Findings (essential vs accidental); Prioritized plan (leverage ÷ effort); Out of scope (don't conflate).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/TOKEN_SYSTEM_SIMPLIFICATION.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR

- [ ] Assess & close: **[ROOT CAUSE — now FIXED] The token generator was broken by the restructure.** `bun run generate:tokens`
- [ ] Assess & close: **The generated token pipeline is half-bypassed.** Even with the generator working, real brand colors consume a
- [ ] Assess & close: **The brand palette is physically TRIPLICATED.** Three `palette.css` files exist:
- [ ] Assess & close: **Semantic roles fan out into 10–12 hand-copied per-app files**, with apps borrowing each other's themes.

### Phase 3 — Landed this pass (generator repair — verified, zero content change)

- [ ] Assess & close: `design_system/scripts/generate-design-tokens.mjs` — pointed reads at `tokens/JSON/` and writes at `tokens/CSS/`
- [ ] Assess & close: `design_system/tokens/JSON/package.json` — `generate:tokens` now runs `node ../../scripts/generate-design-tokens.mjs`

### Phase 4 — What's actually there (verified)

- [ ] Assess & close: **Source of truth:** 4 DTCG JSON files (`design_system/tokens/JSON/{colors,core,semantic,component}.tokens.json`)
- [ ] Assess & close: **The dual location is NOT drift:** `design_system/base/tokens` is a **symlink** → `../tokens/CSS`. Generator
- [ ] Assess & close: **The funnel:** `libraries/platform/ui/tokens.css` imports four things —
- [ ] Assess & close: **Per-app themes:** 12 dirs under `libraries/platform/app-shell/src/style/{crm,chat,finance,creative,legal,

### Phase 5 — Findings (essential vs accidental)

- [ ] Assess & close: The primitive → semantic → component tier model.
- [ ] Assess & close: Per-app brand themes. CRM/chat/finance _wanting_ distinct looks is a feature, not debt.

### Phase 6 — Out of scope (don't conflate)

- [ ] Assess & close: TypeScript token contract / Tailwind theme config — real ergonomics gaps, but additive features, not
- [ ] Assess & close: General component duplication (`utils.ts`, `ImageWithFallback.tsx`) — not the token system.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/TOKEN_SYSTEM_SIMPLIFICATION.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
