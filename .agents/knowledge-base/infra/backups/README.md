# Backups And Recovery
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/backups`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [CONFIGURATION.md](CONFIGURATION.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [WORKFLOWS.md](WORKFLOWS.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for the current backup, cold-storage, and Postgres migration workflows.

## Source of truth

- Cold-data backup helper: [services/App-Shell/platform-ops/scripts/dev/backup-cold-data.mjs](../../../services/App-Shell/platform-ops/scripts/dev/backup-cold-data.mjs)
- Main Postgres restore verifier: [scripts/dev/verify-main-postgres-backup.mjs](../../../scripts/dev/verify-main-postgres-backup.mjs)
- Scheduled main Postgres backup helper: [scripts/dev/scheduled-main-postgres-backup.mjs](../../../scripts/dev/scheduled-main-postgres-backup.mjs)
- Cron schedule template: [launch/cron/main-postgres-backup.cron](../../../launch/cron/main-postgres-backup.cron)
- Postgres migration helper: [services/App-Shell/platform-ops/scripts/deploy/migrate-postgres-to-linode.sh](../../../services/App-Shell/platform-ops/scripts/deploy/migrate-postgres-to-linode.sh)
- Deploy secret rotation and cleanup: [services/App-Shell/platform-ops/scripts/deploy/SECRET_ROTATION.md](../../../services/App-Shell/platform-ops/scripts/deploy/SECRET_ROTATION.md)
- Local Docker cold-data service: [infra/docker/SERVICES.md](../docker/SERVICES.md)

## Folder contents

- [WORKFLOWS.md](WORKFLOWS.md): current cold-backup and Postgres migration flows.
- [CONFIGURATION.md](CONFIGURATION.md): env vars, source/target assumptions, and local storage expectations.
- [OPERATIONS.md](OPERATIONS.md): operator commands, validation order, and troubleshooting.

## Current uses

- Copy production-like or remote app data into the local cold Postgres store with `bun run cold:backup`.
- Preview and run a local main Postgres backup/restore check with `bun run backup:verify -- --plan` and `bun run backup:verify`.
- Create scheduled main Postgres backup artifacts and restore-verify each artifact with `bun run backup:scheduled:plan` and `bun run backup:scheduled`.
- Dump a local Dockerized Postgres database and restore it into a Linode or other remote Postgres target.
- Track minimum recovery hygiene for database backup artifacts and secret handling.

## Guardrails

- Verify source and target database URLs before running any backup or restore command.
- Run verifier commands with `--plan` first when changing service, database, or restore database names.
- Keep the schedule contract in `launch/cron/main-postgres-backup.cron` aligned with `backup:scheduled`.
- Keep dump files and copied backup artifacts outside tracked source directories unless they are sanitized fixtures.
- Treat this folder as the runbook and inventory layer; executable backup behavior still lives in the scripts above.
