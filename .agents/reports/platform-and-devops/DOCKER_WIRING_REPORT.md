# DOCKER_WIRING_REPORT.md — broken Docker linkage

Audit of the Docker/compose wiring (requested alongside the perf work). The
short version: **the canonical compose file is a dangling symlink and its real
content does not exist anywhere in git history**, which breaks the Docker entry
points across npm scripts, platform-ops automation, and CI.

## The working pattern (for reference)

Root-level config is a **symlink → real file in `launch/`**. Verified good:

- `repo.manifest.json` → `launch/repo.manifest.json` (real file) ✅
- `module-catalog.yml` → `launch/module-catalog.yml` (real file) ✅

## What is broken

These three are symlinks **physically located in `launch/`** whose target is
`launch/<file>`, so they resolve to `launch/launch/<file>` (nonexistent) — i.e.
self-referential dangling links. `git cat-file` shows each was **always** a
symlink blob; the real files never existed in history.

| Path | git mode | stored target | resolves? |
| --- | --- | --- | --- |
| `launch/compose.yaml` | 120000 (symlink) | `launch/compose.yaml` | ❌ dangling |
| `launch/Dockerfile.dev` | 120000 (symlink) | `launch/Dockerfile.dev` | ❌ dangling |
| `launch/.dockerignore` | 120000 (symlink) | `launch/.dockerignore` | ❌ dangling |

Also: **root-level `compose.yaml` / `Dockerfile.dev` / `.dockerignore` do not
exist at all** (not even as symlinks), yet `apps/app-shell-next/src/app`
references `../../../../compose.yaml` (= repo root).

The only real top-level compose is **`launch/docker-compose.yml`** (postgres +
redis + nginx, hardcoded `app/app/app` creds). The platform-ops scripts do NOT
use it — they default to `launch/compose.yaml`.

## Who depends on the missing `launch/compose.yaml`

- `package.json` & `launch/package.json`: `docker:projects`
  (`docker compose -f launch/compose.yaml up --build project-management`).
- `apps/app-shell-next/src/app/package.json`: `docker:dev` / `docker:down`
  (`-f ../../../../compose.yaml ... app-shell`).
- `services/App-Shell/platform-ops/scripts/dev/restart-p0-smoke.mjs`,
  `scheduled-main-postgres-backup.mjs`, `verify-main-postgres-backup.mjs`,
  `db/sql-docker-connectivity.mjs`: `DEFAULT_COMPOSE_FILE = "launch/compose.yaml"`.
- `.github/workflows/security.yml`: triggers on `launch/compose.yaml`.

## Service set the consumers expect (from the scripts)

`postgres`, `hot-redis`, `redpanda`, `minio`, `cold-postgres`, `backend`,
`app-shell`, `project-management`. None are defined in any surviving compose.
(`P0_SERVICES = ["postgres","hot-redis","redpanda","minio","backend"]`.)

Note: `cold:up`/`hot:up` use bare `docker compose up -d <svc>` (no `-f`), so they
resolve `compose.yaml`/`docker-compose.yml` from CWD — at repo root neither real
file exists ⇒ also broken.

## What can be fixed safely vs. what needs a decision

- **Safe / unambiguous:** create a real `launch/.dockerignore` (its absence
  means Docker build contexts aren't pruned — directly relevant to build perf;
  build-checklist BO-04 even claims this is "Done") and a minimal
  `launch/Dockerfile.dev`, then add the root symlinks following the working
  pattern.
- **Needs a decision (content is lost):** the multi-service `launch/compose.yaml`
  (postgres/redis/redpanda/minio/cold-postgres/backend/app-shell/project-management
  with correct images, ports, build contexts, env, volumes, healthchecks,
  networks). This never existed in git, so it must be either supplied by the
  owner or synthesized from scratch — not faithfully recoverable.

## RESOLUTION (applied)

- Removed the 3 dangling self-referential symlinks.
- Created **real files** in `launch/`: `compose.yaml`, `Dockerfile.dev`,
  `.dockerignore`.
- Added **root symlinks** `compose.yaml`/`Dockerfile.dev`/`.dockerignore` →
  `launch/<file>`, matching the working `repo.manifest.json` pattern. This also
  fixes the bare `docker compose up -d <svc>` scripts and
  `apps/app-shell-next/src/app` (`../../../../compose.yaml`).
- `docker compose config` **validates** (7 services:
  cold-postgres, hot-redis, redpanda, minio, backend, app-shell,
  project-management); bare discovery from repo root works too.

**Status:** infra (postgres/redis/redpanda/minio) is runnable. Still open:
1. **App services need review** — `backend` is JVM/Micronaut and needs a
   Gradle/JDK image (Dockerfile.dev is Bun-based); `app-shell`/`project-management`
   commands are inferred.
2. **P0 naming mismatch** — `restart-p0-smoke.mjs` `P0_SERVICES` uses `postgres`;
   compose defines `cold-postgres`. Rename one side.
3. `launch/docker-compose.yml` (the old infra-only file) is now redundant with
   `compose.yaml` — consider removing or repointing to avoid two sources of truth.

## Recommendation

1. Repair `.dockerignore` + `Dockerfile.dev` now (safe, helps build perf).
2. For `compose.yaml`: get the real file from the owner if it exists outside the
   repo; otherwise synthesize a best-effort compose from the expected service set
   and have it reviewed. Until then, the Docker dev/CI/backup paths are broken.
3. Once a real compose exists, add root symlinks (`compose.yaml`,
   `Dockerfile.dev`, `.dockerignore`) → `launch/<file>` and update CI/scripts to
   one canonical path.
