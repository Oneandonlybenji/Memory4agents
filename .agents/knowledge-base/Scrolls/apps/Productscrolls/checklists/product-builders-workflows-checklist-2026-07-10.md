# Product — Builders / Workflows / Nodes Checklist

Created: 2026-07-10 · App: product-app
Strategy: `.agents/knowledge-base/Scrolls/strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Report: `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (system A30)

## A30 — Offer Funnel Builder (prototype, alpha-gated, UNMOUNTED)
- [ ] Decide: mount the real drag-and-drop builder or delete it — `product_components/offer-creation/screens/funnel-builder.tsx` (3,321 lines, `react-dnd`) is NOT wired to the live route; the mounted `src/app/pages/OfferCreationPage.tsx` renders a lighter static dashboard
- [ ] Back the funnel with a persisted product-workflow contract — this is the stated alpha-exit condition in `src/app/route-registry.ts`: *"Offer creation remains alpha until funnels, analytics, and AI suggestions are backed by persisted product workflows"*
- [ ] Replace mock data — `src/app/models/offer-workspace.ts` (`offerFunnelStages`, `offerFunnelTemplates`, `offerScenarios`) is all constants
- [ ] Decide the fate of the sibling prototypes in `standalone-imports/offer-creation/App.tsx` — `RevenueSimulator`, `AnalyticsHub`, `AIOptimization` (mock)
- [ ] Note: `ApprovalWorkflow.tsx` + `offer-management/*` are management/approval UIs, not node builders — no builder work needed there
