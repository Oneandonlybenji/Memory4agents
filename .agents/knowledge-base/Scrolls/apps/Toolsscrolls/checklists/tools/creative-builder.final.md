<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Creative Builder Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/creative-builder`
Current state: Open - lifecycle class missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `creative-builder` |
| Priority band | `P1` |
| Category | `Creative Tools` |
| Stage/status | `prototype` |
| Lifecycle class | `missing` |
| Description | Creative Builder launch capsule for validating a focused tool business workflow. |
| App Shell route | `/tools/creative-builder` |
| Login handoff | `/login?returnTo=%2Ftools%2Fcreative-builder` |
| Billing handoff | `/cart?planId=tool-creative-builder-test&billingCycle=monthly&returnTo=%2Ftools%2Fcreative-builder` |
| Local runtime | `http://localhost:4511` |
| Compose container(s) | `creative-builder-tool` |
| Compose port(s) | `4511` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/creative-builder/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/creative-builder.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [creative-builder finalization](#finalization-checklist) | 6/12 | Open - lifecycle class missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/creative-builder`.
- [x] Tool README exists: `tool/creative-builder/README.md`.
- [x] Launch capsule exists: `tool/creative-builder/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/creative-builder/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4511`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/5.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 4/4.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/creative-builder/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/creative-builder` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- `.agents/Scrolls/checklists/leadcarvan-creative-builder-index-matrix-2026-07-21.md`

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
