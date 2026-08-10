# Backup Operations

Use these commands and checks for the current backup and recovery workflows.

## Cold-data backup

Preview the resolved source and target values:

```bash
bun scripts/dev/backup-cold-data.mjs --print-env
```

Run the cold-data backup:

```bash
bun run cold:backup
```

Expected result:

- `cold-postgres` is started if needed.
- Source data is restored into the local cold database.
- A row is inserted into `cold_storage.backup_runs`.

## Main Postgres restore verification

Preview the local verification plan:

```bash
bun run backup:verify -- --plan
```

Run the local backup/restore verifier:

```bash
bun run backup:verify
```

Expected result:

- `postgres` is started from `launch/compose.yaml` if needed.
- A custom-format dump is written inside the Compose Postgres service under `/tmp`.
- The dump is restored into a temporary database in the same service.
- Verification queries confirm user tables and Flyway history exist in the restored database.
- The temporary dump and restore database are removed unless `--keep-restore-db` is passed.

## Scheduled main Postgres backup artifacts

Preview the scheduled backup plan:

```bash
bun run backup:scheduled:plan
```

Print the host cron entry for the current checkout:

```bash
bun run backup:scheduled -- --print-cron
```

Run the scheduled backup workflow once:

```bash
bun run backup:scheduled
```

Verify the newest scheduled artifact without creating a new backup:

```bash
bun run backup:scheduled:verify
```

Expected result:

- `postgres` is started from `launch/compose.yaml` if needed.
- A timestamped custom-format dump is copied to `tmp/backups/main-postgres`.
- A JSON manifest is written next to the dump with source database, retention, size, and SHA-256.
- Expired local artifacts are pruned according to `MAIN_POSTGRES_BACKUP_RETENTION_DAYS` or `--retention-days`.
- The selected artifact is restored into a temporary database and checked for user tables plus Flyway history.
- The template schedule in `launch/cron/main-postgres-backup.cron` stays aligned with `bun run backup:scheduled`.

## Postgres migration to Linode or remote Postgres

Show usage:

```bash
bash services/App-Shell/platform-ops/scripts/deploy/migrate-postgres-to-linode.sh --help
```

Dump and restore into a target database:

```bash
TARGET_DATABASE_URL='postgresql://user:pass@host:25060/db?sslmode=require' \
bash services/App-Shell/platform-ops/scripts/deploy/migrate-postgres-to-linode.sh
```

Dump only without restoring:

```bash
TARGET_DATABASE_URL='postgresql://user:pass@host:25060/db?sslmode=require' \
SKIP_RESTORE=1 \
bash services/App-Shell/platform-ops/scripts/deploy/migrate-postgres-to-linode.sh
```

## Validation order

1. Confirm the source database URL or source Docker container is correct.
2. Confirm the target database URL is correct before any restore step.
3. Confirm Docker is available and the relevant source container exists.
4. Run `bun run backup:verify -- --plan` before the main local restore verification.
5. Run `bun run backup:scheduled:plan` before changing scheduled backup service, database, retention, or artifact directory values.
6. Prefer a non-production target first when validating a new backup or migration path.

## Troubleshooting

- If `cold:backup` says the database URL is missing, set `LINODE_DATABASE_URL`, `LINODE_DB_URL`, or `DATABASE_URL`.
- If `cold:backup` fails against Docker, verify Docker Compose can start `cold-postgres`.
- If `backup:verify` cannot start or inspect Postgres, run `docker compose -f launch/compose.yaml ps postgres` and check the service health.
- If `backup:verify` fails on `flyway_schema_history`, confirm migrations have been applied to the source database before treating the dump as valid.
- If `backup:scheduled:verify` fails, keep the artifact path from the command output and rerun with `bun run backup:scheduled -- --artifact <path> --keep-restore-db`.
- If cron cannot find Bun, replace `/usr/bin/env bun` in `launch/cron/main-postgres-backup.cron` with the host's absolute Bun path.
- If the migration helper cannot inspect the source container, verify `SOURCE_CONTAINER` matches a real running container.
- If remote restore fails, verify target connectivity independently with `psql` and confirm SSL/query params are present in `TARGET_DATABASE_URL` when required.
- If you need to inspect a dump after migration, provide `DUMP_FILE` or set `KEEP_DUMP=1`.
