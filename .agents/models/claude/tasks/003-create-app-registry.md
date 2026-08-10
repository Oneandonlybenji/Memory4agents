# Task 003: create-app-registry

## Goal

Treat `services/App-Shell/platform/app-registry` as the source of truth for app metadata, navigation, feature flags, and permission manifests consumed by the shell.

## Dependencies

- `services/App-Shell/platform/app-registry/apps.yml`
- `services/App-Shell/platform/app-registry/navigation.yml`
- `services/App-Shell/platform/app-registry/feature-flags.yml`
- `services/App-Shell/platform/app-registry/permissions.yml`

## Acceptance Criteria

- Registry config covers promoted shell workspaces.
- Feature flags and permissions resolve through shared app-shell access helpers.
- Duplicate hand-maintained registries are avoided.
