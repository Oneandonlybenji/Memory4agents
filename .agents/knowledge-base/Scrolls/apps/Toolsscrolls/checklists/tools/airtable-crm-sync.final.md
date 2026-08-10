<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Airtable CRM Sync Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/airtable-crm-sync`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `airtable-crm-sync` |
| Priority band | `P2` |
| Category | `tools` |
| Stage/status | `active` |
| Lifecycle class | `missing` |
| Description | Field-level mapping spec from the legacy Airtable base appzqSJLhgJjgAcxX onto the CRM schema. |
| App Shell route | `/tools/airtable-crm-sync` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4508` |
| Compose container(s) | `airtable-crm-sync-tool` |
| Compose port(s) | `4508` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/airtable-crm-sync/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/airtable-crm-sync.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [airtable-crm-sync finalization](#finalization-checklist) | 5/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/airtable-crm-sync`.
- [x] Tool README exists: `tool/airtable-crm-sync/README.md`.
- [ ] Launch capsule exists: `tool/airtable-crm-sync/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/airtable-crm-sync/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4508`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/4.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/airtable-crm-sync/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/airtable-crm-sync` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
