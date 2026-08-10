<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Finance Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/finance`
Current state: Open - lifecycle class missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `finance` |
| Priority band | `P1` |
| Category | `Finance` |
| Stage/status | `ready` |
| Lifecycle class | `missing` |
| Description | Finance launch capsule for validating a focused tool business workflow. |
| App Shell route | `/tools/finance` |
| Login handoff | `/login?returnTo=%2Ftools%2Ffinance` |
| Billing handoff | `/cart?planId=tool-finance-test&billingCycle=monthly&returnTo=%2Ftools%2Ffinance` |
| Local runtime | `http://localhost:4516` |
| Compose container(s) | `finance-tool` |
| Compose port(s) | `4516` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/finance/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/finance.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [finance finalization](#finalization-checklist) | 6/12 | Open - lifecycle class missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/finance`.
- [x] Tool README exists: `tool/finance/README.md`.
- [x] Launch capsule exists: `tool/finance/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/finance/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4516`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 1/3.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 4/4.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/finance/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/finance` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- `.agents/Scrolls/checklists/01_FINANCE_PRICING_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/FINANCE_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/FINANCE_APP_SURFACES_REVIEW_2026_06_25_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md`
- `.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md`
- `.agents/Scrolls/checklists/FINANCE_PAYFAC_FEATURE_GAP_CHECKLIST_2026-07-05.md`
- `.agents/Scrolls/checklists/FINANCE_PRODUCTION_READINESS_INDEX_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026_07_16_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LIVE_FINANCE_AIRTABLE_FIELDS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LIVE_FINANCE_POSTGRES_TABLES_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_FINANCE.final.md`
- `.agents/Scrolls/checklists/creative-finance-backend-data-speed-completion-checklist-2026-07-25.md`
- `.agents/Scrolls/checklists/creative-finance-data-model-speed-audit-2026-07-25.md`
- `.agents/Scrolls/checklists/finance-launchpad-csp-load-fix-2026-07-03.md`
- `.agents/Scrolls/checklists/finance-payment-provider-rotation-ui-2026-07-10.md`

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
