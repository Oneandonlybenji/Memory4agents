<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Tool Workbench Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/tool-workbench`
Current state: Open - owning app decision pending

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `tool-workbench` |
| Priority band | `P1` |
| Category | `Development` |
| Stage/status | `prototype` |
| Lifecycle class | `sandbox-prototype` |
| Description | Build queue for turning Google Sheet and Airtable workspace inventories into launch-ready WA-AAS tools. |
| App Shell route | `/tools/tool-workbench` |
| Login handoff | `/login?returnTo=%2Ftools%2Ftool-workbench` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4544` |
| Compose container(s) | `tool-workbench-tool` |
| Compose port(s) | `4544` |
| Market checklist | not found |
| Drift draft | not found |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [tool-workbench finalization](#finalization-checklist) | 6/12 | Open - owning app decision pending |

## Finalization Checklist

- [x] Tool source folder exists: `tool/tool-workbench`.
- [x] Tool README exists: `tool/tool-workbench/README.md`.
- [x] Launch capsule exists: `tool/tool-workbench/launch.json`.
- [x] Launch capsule declares an explicit lifecycle class. Current value: `sandbox-prototype`.
- [x] Compose/runtime file exists: `tool/tool-workbench/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4544`.
- [ ] Existing market checklist rows are available for historical burn-down context. Current count: 0/0.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 0/0.
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/tool-workbench/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/tool-workbench` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
