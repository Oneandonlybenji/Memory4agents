<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Macro Recorder Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/macro-recorder`
Current state: Open - lifecycle class missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `macro-recorder` |
| Priority band | `P1` |
| Category | `Utilities` |
| Stage/status | `prototype` |
| Lifecycle class | `missing` |
| Description | Macro Recorder launch capsule for validating a focused tool business workflow. |
| App Shell route | `/tools/macro-recorder` |
| Login handoff | `/login?returnTo=%2Ftools%2Fmacro-recorder` |
| Billing handoff | `/cart?planId=tool-macro-recorder-test&billingCycle=monthly&returnTo=%2Ftools%2Fmacro-recorder` |
| Local runtime | `http://localhost:4523` |
| Compose container(s) | `macro-recorder-tool` |
| Compose port(s) | `4523` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/macro-recorder/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/macro-recorder.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [macro-recorder finalization](#finalization-checklist) | 6/12 | Open - lifecycle class missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/macro-recorder`.
- [x] Tool README exists: `tool/macro-recorder/README.md`.
- [x] Launch capsule exists: `tool/macro-recorder/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/macro-recorder/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4523`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/5.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 3/3.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/macro-recorder/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/macro-recorder` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
