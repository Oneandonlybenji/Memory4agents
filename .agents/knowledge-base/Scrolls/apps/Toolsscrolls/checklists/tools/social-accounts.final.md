<!-- generated-by: tool/scripts/generate-tool-final-docs.mjs -->
# Social Accounts Final Checklist

Generated: 2026-07-25T19:09:44.268Z
Source: `tool/social-accounts`
Current state: Open - launch capsule missing

## Tool Facts

| Field | Value |
| --- | --- |
| Slug | `social-accounts` |
| Priority band | `P2` |
| Category | `tools` |
| Stage/status | `active` |
| Lifecycle class | `missing` |
| Description | Manage connected social profiles, login sessions, and operational safety controls. |
| App Shell route | `/tools/social-accounts` |
| Login handoff | `not configured` |
| Billing handoff | `not configured` |
| Local runtime | `http://localhost:4533` |
| Compose container(s) | `social-accounts-tool` |
| Compose port(s) | `4533` |
| Market checklist | `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/social-accounts/market-checklist.md` |
| Drift draft | `.agents/reports/checklists/shell-app-tool-separation/tools/social-accounts.md` |

## Snapshot

| Checklist | Done/Total | State |
| --- | ---: | --- |
| [social-accounts finalization](#finalization-checklist) | 5/12 | Open - launch capsule missing |

## Finalization Checklist

- [x] Tool source folder exists: `tool/social-accounts`.
- [x] Tool README exists: `tool/social-accounts/README.md`.
- [ ] Launch capsule exists: `tool/social-accounts/launch.json`.
- [ ] Launch capsule declares an explicit lifecycle class. Current value: `missing`.
- [x] Compose/runtime file exists: `tool/social-accounts/compose.yml`.
- [x] Local runtime port is documented or parsed. Current port(s): `4533`.
- [x] Existing market checklist rows are available for historical burn-down context. Current count: 0/4.
- [ ] Generated shell/app/tool drift draft is present and has no open findings. Current draft findings: 1/1.
- [ ] Promotion owning-app decision is resolved. Current value: `missing`.
- [ ] Promotion production-data decision is resolved. Current value: `missing`.
- [ ] Collect current local Docker proof for this checkout: `docker compose -f tool/social-accounts/compose.yml up -d --build` and probe the health/root endpoint.
- [ ] Collect current App Shell route proof for `/tools/social-accounts` or document why the tool stays local/container-only.

## Existing Active Checklist Candidates

- None found by slug in `.agents/Scrolls/checklists/`.

## Proof Boundaries

- Source/doc proof in this file comes from checked-in `tool/` files and generated draft/checklist artifacts only.
- Runtime proof requires a current Docker smoke for this exact checkout.
- Browser/App Shell proof requires loading the named route in the running App Shell, not just a launch capsule.
- Production promotion requires explicit owning-app and production-data decisions before connecting real data or billing.
