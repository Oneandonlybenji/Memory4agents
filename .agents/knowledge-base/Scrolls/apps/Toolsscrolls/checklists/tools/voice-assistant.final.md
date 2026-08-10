<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Voice Assistant Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/voice-assistant`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `voice-assistant` |
| Priority band | `P2` |
| Category | `tools` |
| Stage/status | `active` |
| Lifecycle class | `missing` |
| Description | Run actions and workflows through natural-language speech input. |
| App Shell route | `/tools/voice-assistant` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4539` |
| Compose container(s) | `voice-assistant-tool` |
| Compose port(s) | `4539` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/voice-assistant/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/voice-assistant.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [voice-assistant finalization](#finalization-checklist) | 5/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/voice-assistant`.
- [x] Tool README exists: `tool/voice-assistant/README.md`.
- [ ] Launch capsule exists: `tool/voice-assistant/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/voice-assistant/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4539`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/4.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/voice-assistant/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/voice-assistant` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
