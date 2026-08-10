# Creative — Builders / Workflows / Nodes Checklist

Created: 2026-07-10 · App: creative-app
Strategy: `.agents/knowledge-base/Scrolls/strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Report: `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (systems A7–A12)

## Lane 2 — Adopt the shared contract
- [ ] Evaluate expressing Creative Builder's `CreativeBuilderGraph` (`src/app/features/creative-builder/graph-model.ts`, 18 node kinds) as a specialization of `@wa-aas/workflow-contract` — model only, keep the `@xyflow/react` canvas
- [ ] Keep the `CreativeAiWorkflow*` execution contract (`src/app/data/creative-runtime/write-api.ts`) as the run/persistence layer beneath it

## Lane 5 — Finish / harden Creative surfaces
- [ ] Landing Page Builder (A7) growth features — `growthFeatures.ts` experiments/personalization/CMS/commerce are client-side P2-readiness models; wire backend or mark clearly deferred
- [ ] Landing Page Builder — implement or delete the empty Figma import stub (`landing-page-builder/components/figma/`)
- [ ] Creative Builder (A8) — default provider is `local-dev` (synthetic placeholder outputs); gate/enable real provider generation and clarify the `badge:"Lab"` / `alphaReadiness:"preview"` state
- [ ] Creative Builder — graph persistence is localStorage per-browser; decide whether server workflow save (`createCreativeAiWorkflow`) becomes the default
- [ ] Audience Builder (A10) — add a real backend audience-size/estimation/overlap/forecast service; reach/overlap/lookalike numbers are computed client-side from hardcoded `audience-builder-data.ts`
- [ ] Asset Naming Builder (A12) — back the naming template with a stored/configurable convention service (currently `mock-marketing-assets.ts`)
- [ ] Email Builder (A9) — verify AI subject/body generation availability against `/backend/email`; note block types are owned by shared `@wa-aas/content-email-templates` (fine, keep)
