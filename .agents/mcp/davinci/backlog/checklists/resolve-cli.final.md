<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Resolve Cli Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/resolve-cli`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `resolve-cli` |
| Priority band | `repo-cli` |
| Category | `uncategorized` |
| Stage/status | `unknown` |
| Lifecycle class | `missing` |
| Description | No description found in README frontmatter or launch capsule. |
| App Shell route | `not documented` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4530` |
| Compose container(s) | `resolve-cli-tool` |
| Compose port(s) | `4530` |
| Market checklist | not found |
| Drift draft | `.agents/mcp/davinci/backlog/from-reports/shell-app-tool-separation-resolve-cli.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [resolve-cli finalization](#finalization-checklist) | 4/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/resolve-cli`.
- [x] Tool README exists: `tool/resolve-cli/README.md`.
- [ ] Launch capsule exists: `tool/resolve-cli/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/resolve-cli/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4530`.
- [ ] Existing market checklist rows are available for historical burn-down context. Current count: 0/0.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/resolve-cli/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `not documented` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
