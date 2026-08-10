<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Crypto Analyzer Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/crypto-analyzer`
Current state: Open - lifecycle class missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `crypto-analyzer` |
| Priority band | `P1` |
| Category | `Finance` |
| Stage/status | `prototype` |
| Lifecycle class | `missing` |
| Description | Crypto Analyzer launch capsule for validating a focused tool business workflow. |
| App Shell route | `/tools/crypto-analyzer` |
| Login handoff | `/login?returnTo=%2Ftools%2Fcrypto-analyzer` |
| Billing handoff | `/cart?planId=tool-crypto-analyzer-test&billingCycle=monthly&returnTo=%2Ftools%2Fcrypto-analyzer` |
| Local runtime | `http://localhost:4512` |
| Compose container(s) | `crypto-analyzer-tool` |
| Compose port(s) | `4512` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/crypto-analyzer/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/crypto-analyzer.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [crypto-analyzer finalization](#finalization-checklist) | 6/12 | Open - lifecycle class missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/crypto-analyzer`.
- [x] Tool README exists: `tool/crypto-analyzer/README.md`.
- [x] Launch capsule exists: `tool/crypto-analyzer/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/crypto-analyzer/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4512`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/5.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 4/4.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/crypto-analyzer/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/crypto-analyzer` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
