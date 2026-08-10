# Lead Caravan — Design Upgrade Index — Report

> Companion report for [`LEADCARVAN_DESIGN_UPGRADE_INDEX_2026-06-20.md`](../../../frontend-and-design/LEADCARVAN_DESIGN_UPGRADE_INDEX_2026-06-20.md).

## Purpose / what it catalogs
A `hallmark audit`-style design/anti-pattern audit of `sites/leadcarvan` (41-route Astro
microsite), severity-tagged (critical/major/minor). Organized in 4 parts: system-level fixes
(fonts, fake color variety, button over-animation, missing nav, card-grid monotony), the shared
`PublicRoutePage` template's structural-sameness problem across 20 pages, per-page findings for
all 20 custom pages, and a recommended sequencing. A header note records that the audit's own
recommendations were later executed via a separate checklist
(`.agents/Scrolls/checklists/LEADCARVAN_DESIGN_UPGRADES.md`).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-authored, point-in-time audit ("No files were modified. This is an audit +
  recommendation index only.") — not regenerable; the batch commands are the generic
  repo-wide index-integrity/link-check gate, not an audit re-runner.

## Coverage & known gaps
The file itself is explicit about its own limits: a static read of CSS/markup, not rendered
browser output, and the industry-vertical mini-apps under `templates/` are out of scope. Its
biggest known gap is currency: dated 2026-06-20, but the header note says most of Part 1–3 was
already executed as of that same date via the linked checklist — so this audit document is now a
historical record of *findings*, while current implementation status lives in the checklist, not
here. Anyone reading this file for "what's still wrong" should cross-check the checklist first;
this report does not re-verify that checklist's current state.

## How to use it
Use this as the design-rationale/finding record (why each fix matters, severity, exact
file:line) when doing follow-up leadcarvan design work — not as a live status tracker (that's the
checklist). Grep by page name (`### \`page.astro\``) or severity tag (`critical`/`major`/`minor`)
rather than reading linearly; Part 1 (system-level) is the highest-leverage section if only one
part can be read.
