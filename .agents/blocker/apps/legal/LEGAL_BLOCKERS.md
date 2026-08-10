# Legal — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/legal-app`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 1 |
| Needs a deployed or public host | 13 |
| **Total candidate blockers** | **14** |
| Checklists scanned | 12 |

## Needs a human, credential, or provider (1)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Wire a real e-signature provider — signature routing is status-model only today (`ContractParty.signatureStatus` pending\|signed\|declined); no e-sign integration in `src/features/legal/pages/contract-builder.tsx`
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/legal-builders-workflows-checklist-2026-07-10.md:8`</sub>

## Needs a deployed or public host (13)

Cannot be proven from local code — needs a real deployment.

- [ ] Do not use generated token names from `design_system/base/tokens/generated` directly in production app CSS.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/legal-app.md:35`</sub>
- [ ] Run deployed staging smoke for `/legal/contracts`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md:12`</sub>
- [ ] Run deployed staging smoke for `/legal/contracts/new`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md:13`</sub>
- [ ] Run deployed staging smoke for `/legal/contracts/preview`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md:14`</sub>
- [ ] Run deployed staging smoke for `/legal/compliance`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md:15`</sub>
- [ ] Run deployed staging smoke for `/legal/intellectual-property`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md:16`</sub>
- [ ] Run deployed staging smoke for `/legal/litigation`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md:17`</sub>
- [ ] Keep fallback disabled in production unless a route-specific policy is explicitly changed.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md:25`</sub>
- [ ] Run deployed staging smoke for `/legal/*`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md:17`</sub>
- [ ] Update `module-catalog.yml` after staging smoke and App-Shell Gradle verification pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md:47`</sub>
- [ ] Deployed staging `/legal/*` smoke passes with authenticated backend data.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md:133`</sub>
- [ ] Legal is not production-green yet. _(Updated 2026-06-25 — most blockers resolved; only live proof remains.)_
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md:17`</sub>
- [ ] Public route or staging route proof is recorded if promotion is requested.
      <sub>`.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md:170`</sub>

## Checklists scanned (12)

- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/legal-app.md`
- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/legal-builders-workflows-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL.final.md`
- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_COMPLETION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md`
- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/Legalscrolls/checklists/LEGAL_TEAM_NEEDS_GAP_CLOSURE_CHECKLIST.md`
- `.agents/Scrolls/checklists/APPS_LEGAL_APP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LEGAL_COMPONENTS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_LEGAL.final.md`
- `.agents/Scrolls/checklists/SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
