---
status: active
source-report: .agents/reports/frontend-and-design/design.md
source-basename: design.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/DESIGN_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DESIGN — execution checklist

Source report: `design.md` (`.agents/reports/frontend-and-design/design.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Design — Your Solar Info — sections: Genre; Macrostructure family; Theme (kept from existing brand, sun promoted); Typography; Spacing; Motion; Microinteractions stance; CTA voice.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/design.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Macrostructure family

- [ ] Assess & close: **Marketing / hub pages** (`/`, `/solar/`, `/solar-debt-relief/`, `/partners/solar-installers/`):
- [ ] Assess & close: **Article / content pages** (homeowner, state, debt, partner articles):
- [ ] Assess & close: **Policy pages** (`/disclosure/`, `/privacy/`, `/terms/`, `/contact/`):

### Phase 3 — Theme (kept from existing brand, sun promoted)

- [ ] Assess & close: `--page` cool sky→emerald wash (existing)
- [ ] Assess & close: `--surface` white
- [ ] Assess & close: `--surface-soft` emerald-tinted (tinted bands)
- [ ] Assess & close: `--ink` teal-950
- [ ] Assess & close: `--accent` teal-700 / `--accent-strong` teal-800 (primary CTA, links)
- [ ] Assess & close: `--sun` amber-400 / `--ysi-color-sun-strong` amber-700 (secondary accent, on light)
- [ ] Assess & close: `--ysi-color-band-ink` teal-950 (dark bands + CTA), text emerald-50

### Phase 4 — Typography

- [ ] Assess & close: Display: warm serif, weight 600, style normal (roman — never italic headers).
- [ ] Assess & close: Body: **Inter**, named-with-system-fallback (`--font-sans`), no external load.
- [ ] Assess & close: Display tracking: -0.01em on hero (h1); 0 elsewhere.
- [ ] Assess & close: Type scale anchor: hero `--ysi-type-hero-title` = display-md (4rem desktop).

### Phase 5 — Motion

- [ ] Assess & close: Easing: `--ysi-ease-out: cubic-bezier(0.16, 1, 0.3, 1)` for hover lifts.
- [ ] Assess & close: Reveal pattern: none (no scroll choreography). Hover only.
- [ ] Assess & close: Card hover: `translateY(-2px)` + raised shadow, `--ysi-motion-hover` 200ms.
- [ ] Assess & close: Reduced-motion: all transforms collapse to none (already wired).

### Phase 6 — Microinteractions stance

- [ ] Assess & close: Silent success; no celebratory toasts.
- [ ] Assess & close: Card/CTA hover lift only. Focus rings instant, never animated, ≥3:1 contrast.

### Phase 7 — CTA voice

- [ ] Assess & close: Primary: solid `--accent` fill, white text, `--ysi-radius`, weight extrabold.
- [ ] Assess & close: Secondary: white fill, `--line` border, `--accent-strong` text.
- [ ] Assess & close: The page-level CTA band is **dark** (`--ysi-color-band-ink`) so conversion

### Phase 8 — What pages MUST share

- [ ] Assess & close: The wordmark, the teal accent + its placement, the sun secondary accent.
- [ ] Assess & close: Fraunces (display) + Inter (body).
- [ ] Assess & close: CTA voice (button shape, radius, padding).
- [ ] Assess & close: Section rhythm: eyebrow (uppercase, sun or accent) → display heading.

### Phase 9 — What pages MAY differ on

- [ ] Assess & close: Macrostructure within the family above.
- [ ] Assess & close: Which band treatments alternate down a given page.
- [ ] Assess & close: Whether a real sourced photo is present (only the 5 `/assets/sourced/` photos

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/design.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
