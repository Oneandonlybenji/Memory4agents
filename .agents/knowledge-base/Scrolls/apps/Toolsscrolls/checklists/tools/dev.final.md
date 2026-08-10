<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Dev Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/dev`
Current state: Open - lifecycle class missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `dev` |
| Priority band | `P0` |
| Category | `Development` |
| Stage/status | `prototype` |
| Lifecycle class | `missing` |
| Description | Dev launch capsule for validating a focused tool business workflow. |
| App Shell route | `/tools/dev` |
| Login handoff | `/login?returnTo=%2Ftools%2Fdev` |
| Billing handoff | `/cart?planId=tool-dev-test&billingCycle=monthly&returnTo=%2Ftools%2Fdev` |
| Local runtime | `http://localhost:4514` |
| Compose container(s) | `dev-tool` |
| Compose port(s) | `4514` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/dev/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/dev.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [dev finalization](#finalization-checklist) | 6/12 | Open - lifecycle class missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/dev`.
- [x] Tool README exists: `tool/dev/README.md`.
- [x] Launch capsule exists: `tool/dev/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/dev/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4514`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/4.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 3/3.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/dev/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/dev` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- `.agents/Scrolls/checklists/BUN_RUN_DEV_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026_07_20_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/bun-run-dev-improvement-checklist-2026-06-30.md`

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
