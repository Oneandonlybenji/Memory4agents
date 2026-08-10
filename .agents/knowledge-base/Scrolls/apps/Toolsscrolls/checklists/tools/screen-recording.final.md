<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Screen Recording Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/screen-recording`
Current state: Open - lifecycle class missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `screen-recording` |
| Priority band | `P1` |
| Category | `Creative Tools` |
| Stage/status | `prototype` |
| Lifecycle class | `missing` |
| Description | Screen Recording launch capsule for validating a focused tool business workflow. |
| App Shell route | `/tools/screen-recording` |
| Login handoff | `/login?returnTo=%2Ftools%2Fscreen-recording` |
| Billing handoff | `/cart?planId=tool-screen-recording-test&billingCycle=monthly&returnTo=%2Ftools%2Fscreen-recording` |
| Local runtime | `http://localhost:4529` |
| Compose container(s) | `screen-recording-tool` |
| Compose port(s) | `4529` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/screen-recording/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/screen-recording.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [screen-recording finalization](#finalization-checklist) | 6/12 | Open - lifecycle class missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/screen-recording`.
- [x] Tool README exists: `tool/screen-recording/README.md`.
- [x] Launch capsule exists: `tool/screen-recording/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/screen-recording/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4529`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 1/5.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 3/3.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/screen-recording/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/screen-recording` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
