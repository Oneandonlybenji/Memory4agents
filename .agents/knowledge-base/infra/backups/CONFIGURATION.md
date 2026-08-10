# Backup Configuration

This page captures the current backup-related inputs used by the repo.

## `cold:backup` inputs

The cold-data backup helper consumes these values:

| Variable | Purpose | Default |
| --- | --- | --- |
| `LINODE_DATABASE_URL` | Primary source database URL | unset |
| `LINODE_DB_URL` | Alternate source database URL | unset |
| `DATABASE_URL` | Fallback source database URL | unset |
| `COLD_DATA_HOST` | Local cold Postgres host | `127.0.0.1` |
| `COLD_DATA_PORT` | Local cold Postgres host port | `5435` |
| `COLD_DATA_DB_NAME` | Local cold database name | `wa_aas_cold` |
| `COLD_DATA_DB_USER` | Local cold database user | `cold` |
| `COLD_DATA_DB_PASSWORD` | Local cold database password | `cold_dev_password` |
| `COLD_DATA_RETENTION_DAYS` | Retention marker recorded in metadata | `28` |

## `backup:verify` inputs

The main local Postgres restore verifier accepts these options:

| Option | Purpose | Default |
| --- | --- | --- |
| `--compose-file` | Compose file containing the Postgres service | `launch/compose.yaml` |
| `--service` | Compose service to execute dump and restore commands in | `postgres` |
| `--database` | Source database name | `wa_aas` |
| `--user` | Postgres user | `postgres` |
| `--restore-db` | Temporary restore database name | generated `wa_aas_restore_verify_<timestamp>` |
| `--skip-compose-up` | Skip starting the Compose service before verification | disabled |
| `--keep-restore-db` | Keep the temporary restore database after verification | disabled |
| `--plan` | Print the resolved plan without touching Docker | disabled |
| `--json` | Print plan or result as JSON | disabled |

## `backup:scheduled` inputs

The scheduled main Postgres backup helper accepts these options:

| Option or variable | Purpose | Default |
| --- | --- | --- |
| `--compose-file` | Compose file containing the Postgres service | `launch/compose.yaml` |
| `--service` | Compose service to execute dump and restore commands in | `postgres` |
| `--database` | Source database name | `wa_aas` |
| `--user` | Postgres user | `postgres` |
| `--artifact-dir` or `MAIN_POSTGRES_BACKUP_DIR` | Local scheduled artifact directory | `tmp/backups/main-postgres` |
| `--artifact` | Restore-verify a specific existing artifact | unset |
| `--restore-db` | Temporary restore database name | generated `wa_aas_main_postgres_restore_<timestamp>` |
| `--retention-days` or `MAIN_POSTGRES_BACKUP_RETENTION_DAYS` | Local artifact retention window | `7` |
| `--skip-compose-up` | Skip starting the Compose service before backup or verification | disabled |
| `--skip-verify` | Create and prune artifacts without restore verification | disabled |
| `--verify-latest` | Restore-verify the newest artifact in `--artifact-dir` | disabled |
| `--keep-restore-db` | Keep the temporary restore database after verification | disabled |
| `--plan` | Print the resolved plan without touching Docker | disabled |
| `--print-cron` | Print a daily cron line for the current checkout | disabled |
| `--json` | Print plan or result as JSON | disabled |

## `migrate-postgres-to-linode.sh` inputs

| Variable | Purpose | Default |
| --- | --- | --- |
| `SOURCE_CONTAINER` | Docker container to dump from | `wa-aas-postgres` |
| `SOURCE_DB` | Source database name | `wa_aas_db` |
| `SOURCE_USER` | Source database user | `nextjs` |
| `SOURCE_PASSWORD` | Source database password | unset |
| `TARGET_DATABASE_URL` | Required remote restore target | unset |
| `DUMP_FILE` | Optional persistent dump file path | temporary file |
| `KEEP_DUMP` | Keep temporary dump file after run | `0` |
| `SKIP_RESTORE` | Dump only, skip restore | `0` |
| `AUTO_APPROVE` | Skip destructive restore prompt | `0` |

## Storage posture

- `cold:backup` uses a temporary dump file under the local temp directory and removes it after completion.
- Local cold-data state lives in the Docker volume used by `cold-postgres`.
- `backup:verify` writes a temporary dump inside the Compose Postgres service under `/tmp` and removes it after verification.
- `backup:scheduled` writes persistent local dumps and manifests under `tmp/backups/main-postgres` by default; `tmp/` is ignored by Git.
- `migrate-postgres-to-linode.sh` also defaults to a temporary dump file unless `DUMP_FILE` is provided.

## Safety notes

- `TARGET_DATABASE_URL` must point to the intended non-local target before running any restore.
- `backup:verify` restores into a temporary local database by default; override names only after reviewing `--plan`.
- `backup:scheduled` restores the created or selected artifact into a temporary local database by default; use `--skip-verify` only when another restore gate owns verification.
- The migration helper is destructive on restore because it uses `pg_restore --clean --if-exists`.
- Secret-bearing URLs and passwords should stay in ignored local config, shell env, or secret storage.
