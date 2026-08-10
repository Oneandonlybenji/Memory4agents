# Backup Workflows

The repo currently has four meaningful backup-related flows.

## 1. Cold-data backup into local Docker Postgres

Command:

```bash
bun run cold:backup
```

What it does:

- Reads the source database URL from `LINODE_DATABASE_URL`, `LINODE_DB_URL`, or `DATABASE_URL`.
- Ensures `cold-postgres` is running through Docker Compose.
- Uses `pg_dump` to export the source database into a temporary custom-format dump.
- Uses `pg_restore` to restore that dump into the local `cold-postgres` database.
- Records a metadata row in `cold_storage.backup_runs` with source host, source database, retention days, and restore time.

Intended use:

- Local cold-storage copy for analysis, retention, or non-production data workflows.

## 2. Postgres dump and restore into Linode or remote Postgres

Script:

```bash
bash services/App-Shell/platform-ops/scripts/deploy/migrate-postgres-to-linode.sh
```

What it does:

- Dumps a source database from a named local Docker container with `pg_dump`.
- Writes the dump to a file, temporary by default.
- Optionally restores that dump into `TARGET_DATABASE_URL` with `pg_restore`.
- Prompts before the destructive restore unless `AUTO_APPROVE=1`.

Intended use:

- One-off database migration or seeded restore into Linode Managed Postgres or Postgres on a VPS.

## 3. Main local Postgres backup and restore verification

Command:

```bash
bun run backup:verify
```

What it does:

- Ensures the Compose `postgres` service is running unless `--skip-compose-up` is provided.
- Uses `pg_dump --format=custom` inside the Compose service to dump the main local database.
- Restores the dump into a temporary database in the same service.
- Verifies the restored database has user tables and Flyway migration history.
- Removes the temporary dump and restore database unless `--keep-restore-db` is provided.

Intended use:

- Local proof that the main Postgres data path can be dumped, restored, and queried before P0 backup closure.

## 4. Scheduled main Postgres backup artifact with restore verification

Command:

```bash
bun run backup:scheduled
```

Schedule template:

```bash
launch/cron/main-postgres-backup.cron
```

What it does:

- Ensures the Compose `postgres` service is running unless `--skip-compose-up` is provided.
- Uses `pg_dump --format=custom` inside the Compose service to create a timestamped main database dump.
- Copies the dump to `tmp/backups/main-postgres` by default.
- Writes a JSON manifest with the artifact path, source database, size, retention days, and SHA-256.
- Prunes expired local artifacts.
- Restores the created or selected artifact into a temporary database and verifies user tables plus Flyway history.

Intended use:

- Checked-in daily backup automation through `launch/cron/main-postgres-backup.cron`.
- Artifact-level restore proof for every scheduled run.

## What is not present today

- No repo-owned recurring remote snapshot pipeline.
- No checked-in remote artifact upload target for scheduled backups.
