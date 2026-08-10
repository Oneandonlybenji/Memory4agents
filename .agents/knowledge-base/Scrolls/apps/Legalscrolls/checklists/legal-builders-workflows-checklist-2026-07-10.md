# Legal — Builders / Workflows / Nodes Checklist

Created: 2026-07-10 · App: legal-app
Strategy: `.agents/knowledge-base/Scrolls/strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Report: `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (system A29)

## A29 — Legal Contract Builder (real/partial, 4-step doc wizard)
- [ ] Wire a real e-signature provider — signature routing is status-model only today (`ContractParty.signatureStatus` pending|signed|declined); no e-sign integration in `src/features/legal/pages/contract-builder.tsx`
- [ ] Replace the hardcoded contract-template gallery — static thumbnails + clause counts (`clauses: 8, 6, 12…`) shown when the clause library is empty; back with real `useLegalWorkspaceModel` data
- [ ] Confirm the draft-write path is complete — save → `submitLegalContractDraftWrite` → `postLegalWrite(LEGAL_WRITE_ENDPOINTS.contractDraft)` (real); lifecycle via `submitLegalRuntimeMutation`

## Cross-app dedupe
- [ ] Reconcile with the app-shell SANDBOX twin — `apps/app-shell-app/src/sandbox/src/pages/legal/ContractBuilderPage.tsx` (A23, mock) duplicates this concept; decide which is canonical (tracked in the app-shell Lane-1 prune)
