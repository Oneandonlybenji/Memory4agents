<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Airtable Intake Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/airtable-intake`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `airtable-intake` |
| Priority band | `P2` |
| Category | `tools` |
| Stage/status | `active` |
| Lifecycle class | `missing` |
| Description | Turn an Airtable base URL into a reviewable app plan — schema snapshot, SQL, Docker notes, and UI schema. |
| App Shell route | `/tools/airtable-intake` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:5544` |
| Compose container(s) | `airtable-intake-review` |
| Compose port(s) | `5544` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/airtable-intake/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/airtable-intake.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [airtable-intake finalization](#finalization-checklist) | 5/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/airtable-intake`.
- [x] Tool README exists: `tool/airtable-intake/README.md`.
- [ ] Launch capsule exists: `tool/airtable-intake/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/airtable-intake/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `5544`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/4.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/airtable-intake/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/airtable-intake` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- `.agents/Scrolls/checklists/model-management-airtable-intake-agent-checklist-2026-06-26.md`

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
