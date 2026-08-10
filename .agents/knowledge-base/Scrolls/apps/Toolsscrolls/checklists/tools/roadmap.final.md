<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Roadmap Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/roadmap`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `roadmap` |
| Priority band | `reference` |
| Category | `uncategorized` |
| Stage/status | `unknown` |
| Lifecycle class | `missing` |
| Description | No description found in README frontmatter or launch capsule. |
| App Shell route | `not documented` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4527` |
| Compose container(s) | `roadmap-tool` |
| Compose port(s) | `4527` |
| Market checklist | not found |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/roadmap.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [roadmap finalization](#finalization-checklist) | 4/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/roadmap`.
- [x] Tool README exists: `tool/roadmap/README.md`.
- [ ] Launch capsule exists: `tool/roadmap/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/roadmap/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4527`.
- [ ] Existing market checklist rows are available for historical burn-down context. Current count: 0/0.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/roadmap/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `not documented` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- `.agents/Scrolls/checklists/GAME_ENGINE_3D_ROADMAP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/PM_ROADMAP.md`
- `.agents/Scrolls/checklists/TOOL_ROADMAP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/creation-roadmap-2-engineer.md`
- `.agents/Scrolls/checklists/creation-roadmap.md`
- `.agents/Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md`
- `.agents/Scrolls/checklists/roadmap-script-status-checklist-2026-07-15.md`

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
