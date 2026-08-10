<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Game Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/game`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `game` |
| Priority band | `reference` |
| Category | `uncategorized` |
| Stage/status | `unknown` |
| Lifecycle class | `missing` |
| Description | No description found in README frontmatter or launch capsule. |
| App Shell route | `not documented` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4518` |
| Compose container(s) | `game-tool` |
| Compose port(s) | `4518` |
| Market checklist | not found |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/game.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [game finalization](#finalization-checklist) | 4/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/game`.
- [x] Tool README exists: `tool/game/README.md`.
- [ ] Launch capsule exists: `tool/game/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/game/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4518`.
- [ ] Existing market checklist rows are available for historical burn-down context. Current count: 0/0.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/game/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `not documented` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- `.agents/Scrolls/checklists/ADR_2026_06_15_BLENDER_GAME_ASSET_PIPELINE_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/APPS_GAME_APP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CONTROLLER_GAME_LINK_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026_07_20_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/GAME_ENGINE_3D_ROADMAP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_GAME.final.md`
- `.agents/Scrolls/checklists/SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/TOOL_GAME_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/game-gameplay-state-commands-rng-checklist.md`
- `.agents/Scrolls/checklists/game-live-multiplayer-content-persistence-checklist.md`
- `.agents/Scrolls/checklists/game-spawn-launch-checklist.md`
- `.agents/Scrolls/checklists/game-title-studio-catalog-checklist.md`

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
