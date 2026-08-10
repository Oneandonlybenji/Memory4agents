# Task 004: create-crm-subapp

## Goal

Preserve `apps/subapps/crm` as a thin shell registration layer while the real CRM workspace remains owned by `apps/crm-tool`.

## Dependencies

- `apps/crm-tool`
- `apps/subapps/crm/manifest.ts`
- `services/App-Shell/platform/app-registry/navigation.yml`

## Acceptance Criteria

- CRM sub-app shell metadata points to the real CRM owner.
- No production CRM logic is duplicated under `apps/subapps/crm`.
- Migration docs clearly state the boundary between shell registration and CRM ownership.
