<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Prototype Previews Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/prototype-previews`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `prototype-previews` |
| Priority band | `reference` |
| Category | `tools` |
| Stage/status | `active` |
| Lifecycle class | `missing` |
| Description | Docker preview containers for the gitignored XX.&* creative-plugin prototype archives. |
| App Shell route | `/tools/prototype-library` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4610` |
| Compose container(s) | `figma-plugin-preview, video-plugin-preview` |
| Compose port(s) | `4610, 4611` |
| Market checklist | not found |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/prototype-previews.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [prototype-previews finalization](#finalization-checklist) | 4/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/prototype-previews`.
- [x] Tool README exists: `tool/prototype-previews/README.md`.
- [ ] Launch capsule exists: `tool/prototype-previews/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/prototype-previews/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4610, 4611`.
- [ ] Existing market checklist rows are available for historical burn-down context. Current count: 0/0.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/prototype-previews/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/prototype-library` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
