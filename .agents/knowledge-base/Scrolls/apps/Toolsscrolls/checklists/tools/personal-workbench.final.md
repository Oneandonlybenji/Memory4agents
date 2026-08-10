<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Personal Workbench Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/personal-workbench`
Current state: Open - owning app decision pending

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `personal-workbench` |
| Priority band | `P1` |
| Category | `Operations` |
| Stage/status | `prototype` |
| Lifecycle class | `sandbox-prototype` |
| Description | Local personal task workbench generated from the Airtable Tasks view. |
| App Shell route | `/tools/personal-workbench` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4542` |
| Compose container(s) | `personal-workbench-tool, personal-workbench-postgres` |
| Compose port(s) | `4542, 5542` |
| Market checklist | not found |
| Drift draft | not found |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [personal-workbench finalization](#finalization-checklist) | 6/12 | Open - owning app decision pending |

## Finalization Checklist

- [x] Tool source folder exists: `tool/personal-workbench`.
- [x] Tool README exists: `tool/personal-workbench/README.md`.
- [x] Launch capsule exists: `tool/personal-workbench/launch.json`.
- [x] Launch capsule declares an explicit lifecycle class. Current value: `sandbox-prototype`.
- [x] Compose/runtime file exists: `tool/personal-workbench/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4542, 5542`.
- [ ] Existing market checklist rows are available for historical burn-down context. Current count: 0/0.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 0/0.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/personal-workbench/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/personal-workbench` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- `.agents/Scrolls/checklists/personal-workbench-airtable-tool-checklist-2026-07-24.md`

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
