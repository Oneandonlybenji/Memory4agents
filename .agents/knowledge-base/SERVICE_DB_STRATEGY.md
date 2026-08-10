# Service `db/` Folder Strategy

_Last updated: 2026-06-25._

Goal: every backend service under `services/**` owns a `db/` workspace for its
data-model staging, schema packs, and local DB tooling — and each product app's
database concerns get a clear home inside its **owning service** (not the app),
so apps stop owning schema source-of-truth.

This is the plan behind the empty `services/<svc>/db/.gitkeep` placeholders. It
does **not** move any SQL yet; it defines the target shape and a phased rollout.

## Why

- **Boundary:** `apps/**` must not import `services/**` (`launch/boundaries.yml`).
  App-local `db/postgres-schema` and `schema_*/postgres` folders today are
  **mirrors** — convenient for the UI but not the source of truth. Backend
  migrations + generators are authoritative. Centralizing each app's DB
  ownership in its service folder makes that explicit.
- **Consistency:** 4 of 11 services had a `db/` folder; only `finance/db`
  was actually built out. The rest were empty or absent. One convention beats
  eleven ad-hoc layouts.
- **Discoverability:** a predictable `services/<svc>/db/` path means tooling,
  generators, and agents can find a service's data workspace without a crawl.

## Reference convention — `services/finance/db/personal-db`

This is the model to copy. It is a self-contained workspace:

```
services/finance/db/personal-db/
  README.md                       # owner, boundary, runtime callers, dry-run/live safety, verification
  package.json                    # name + the 3 standard scripts below
  .env.example
  db/postgres-schema/             # the schema pack (generated mirror)
  scripts/
    generate-postgres-schema-pack.mjs   # -> "schema:postgres"
    apply-schema-pack.mjs               # -> "schema:apply"
    export-local-snapshot.mjs           # -> "snapshot:export-local"
```

`package.json` scripts (the standard trio):

| Script | Command | Purpose |
| --- | --- | --- |
| `schema:postgres` | `node scripts/generate-postgres-schema-pack.mjs` | Regenerate the postgres schema pack |
| `schema:apply` | `bun scripts/apply-schema-pack.mjs` | Apply a schema pack to a local DB (explicit config required for live) |
| `snapshot:export-local` | `bun scripts/export-local-snapshot.mjs` | Export a deterministic local snapshot |

Boundary rules from its README that every new workspace must restate:
- **Owner:** the service team.
- **App callers** must go through `/backend/<svc>` contracts or generated
  clients — never import this workspace directly.
- **Generated output is a mirror;** backend migrations + generators remain the
  source of truth.
- **Dry-run by default;** live data requires explicit configuration.

## Current state (2026-06-25)

Every service now has a `db/` folder (placeholder `.gitkeep`, except finance
and chat which already hold real SQL). App ↔ service mapping is 1:1.

| Service | `db/` today | Owning app | Where the app's SQL lives now |
| --- | --- | --- | --- |
| `App-Shell` | placeholder + 53 migrations under `app-shell/src/main/resources/db` | `app-shell-app` | `apps/app-shell-app/{schema_shell,src/sandbox/schema_sandbox,db/postgres/init}` |
| `chat` | 174 migrations under `chat-gateway/src/main/resources/db/migration` (no top-level `db/`→ now placeholder) | `chat-app` | `apps/chat-app/db/{chat-messaging,postgres-schema}` |
| `creative` | placeholder | `creative-app` | `apps/creative-app/db/postgres-schema` |
| `crm` | placeholder | `crm-app` | `apps/crm-app/db/postgres-schema` |
| `customer-success` | placeholder | `customer-success-app` | `apps/customer-success-app/schema_customer-success/postgres` |
| `finance` | **built out** (`db/personal-db`) | `finance-app` | `apps/finance-app/db/{postgres-schema,airtable-raw-postgres}` |
| `game` | placeholder | `game-app` | _none yet_ |
| `legal` | placeholder | `legal-app` | `apps/legal-app/schema_legal/postgres` |
| `product` | placeholder | `product-app` | `apps/product-app/{schema_product/postgres,scripts}` |
| `project-management` | placeholder | `project-management-app` | `apps/project-management-app/{db/postgres-schema,src/app/drizzle}` |
| `tech` | placeholder | `tech-app` | `apps/tech-app/db/schema_tech/postgres` |

> Schema-pack mirrors also live under `libraries/artifacts/schema-packs/<area>/postgres`.
> See `.agents/reports/data-security-compliance/SQL_FILE_INDEX.md` for the full 418-file inventory.

## Target shape per service

```
services/<svc>/db/
  README.md                 # owner, boundary, callers, dry-run/live safety, verification
  package.json              # name "<svc>-db", standard schema/snapshot scripts
  db/postgres-schema/       # the service's schema pack (mirror of generated output)
  scripts/                  # generate / apply / snapshot helpers (copy from personal-db)
```

For services whose app uses a different stack (e.g. `project-management-app`
uses Drizzle under `src/app/drizzle`), the workspace adapts: keep the standard
README + boundary, but the `scripts/` and schema format follow that app's tool.

## Rollout — phased, one service per PR

Do **not** big-bang all 11. Each service is an independent, reviewable PR.

1. **Phase 0 — placeholders (done).** Every `services/<svc>/db/.gitkeep` exists
   so the folders are tracked. No behavior change.
2. **Phase 1 — scaffold per service.** For one service:
   - Copy `services/finance/db/personal-db` as the template into
     `services/<svc>/db/<svc>-db/` (or directly `services/<svc>/db/` if the
     service has a single DB).
   - Rewrite `README.md` (owner, callers, source-of-truth note) and
     `package.json` `name`.
   - Point the schema scripts at the app's existing schema pack location
     (column 4 of the table above) so generation is a no-op move, not a rewrite.
3. **Phase 2 — make the service the source of truth.** Move the app's
   `db/postgres-schema` (mirror) generation to read from the service workspace;
   the app keeps a generated mirror only. Verify the app still builds.
4. **Phase 3 — register + document.** Update `module-catalog.yml` /
   `launch/ownership.yml` if a new owned module is introduced, refresh
   `.agents/MEMORY.md` (`bun run memory:refresh`), and update the nearest README.

Suggested order (least → most coupled, so the pattern is proven on easy ones first):
`game` (greenfield, no SQL) → `legal` → `tech` → `customer-success` → `creative`
→ `crm` → `product` → `project-management` (Drizzle — adapt scripts) →
`App-Shell` / `chat` (large existing migration sets — most care).

## Guardrails to respect

- **Don't** make apps import the service workspace — keep the
  `apps ↛ services` boundary. Apps consume `/backend/<svc>` contracts/clients.
- **Don't** hand-edit an already-applied Flyway migration (`V…__*.sql`); CI
  guards fail the build. Add a new migration instead. (See the `db-change` skill.)
- **Generated schema packs are mirrors** — never the source of truth.
- **Dry-run by default;** live DB access requires explicit config.

## Verification

Per phase, run the smallest relevant checks:

```bash
bun run check:repo-structure          # folder/placement sanity
bun run lint && bun run check-types
# service workspace catalog check (pattern from finance personal-db):
bun services/sandbox/scripts/quality/service-workspace-runner.mjs <svc>-db --dry-run
bun run memory:refresh                 # after structure/ownership changes
```

## Regenerate the current-state view

```bash
# which services have a db/ folder:
for s in services/*/; do [ -d "$s/db" ] && echo "$s has db/"; done
# full SQL inventory:
git ls-files '*.sql'
```
