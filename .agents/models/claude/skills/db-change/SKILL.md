---
name: db-change
description: >-
  Use before editing SQL, Flyway migrations, schema packs, or generated data
  models; preserves applied-migration, naming, ownership, and contract rules.
when_to_use: Before touching a migration, *.sql, schema pack, or generated data model.
allowed-tools: Bash(bun run *), Bash(node *), Read, Grep, Glob
verified: 2026-06-19
---

# Change the data model

> **Corrected 2026-08-02.** This skill previously instructed **seven scripts that do not exist**
> (`db:migrations:applied-edit-check`, `db:sql:naming-guard`, `db:sql:ownership-guard`,
> `db:schema:contracts`, `db:migrations:source-check`, `db:migrations:smoke`, `db:flyway:info`) and
> claimed one of them was live in CI. The real set is these **eight**: `db:schema:generate`,
> `db:schema:sync`, `db:local:apply`, `db:migrations:doctor`, `db:migrations:check-duplicates`,
> `db:flyway`, `db:flyway:validate`, `db:sql:runtime-drift`. Verify against `package.json` before
> trusting any command list, including this one.


The 17 `db:*` scripts encode a pipeline with **CI-enforced** traps. Get the order
wrong and CI fails. Complements the `/create-table` command. Source of truth:
`package.json` `db:*`, `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`,
and `database.instructions.md`'s named sources.

## The non-negotiable rule

**Never edit an already-applied Flyway migration.** (Verified 2026-08-02: there is no `db:migrations:applied-edit-check` script — this is a rule you must follow by inspection, not a command you can run.) `db:migrations:doctor`
(`scripts/quality/check-applied-migration-edits.mjs`) is **live in CI** and will
fail the build. Applied migration needs a change → write a **new** migration.

## The sequence

1. **Author** the new migration (new file, never edit applied) under the owning
   service's Flyway path. Honor naming + ownership:
   - `db:migrations:check-duplicates` — duplicate/conflicting version numbers.
   - `db:sql:runtime-drift` — drift between declared SQL and runtime schema.
2. **Regenerate models** so generated Kotlin/TS contracts match the SQL:
   - `bun run db:schema:generate` → `bun run db:schema:sync`
   - `bun run db:schema:sync` (keeps generated models in step with the schema).
3. **Doctor** the migration set: `bun run db:migrations:doctor` and
   `bun run db:schema:generate` (regenerates the schema pack; add your new migration to the generator's `sourceFiles` first or the pack will not carry it).
4. **Apply locally** to prove it runs: `bun run db:local:apply`
   (Flyway: `db:flyway` / `db:flyway:validate`; local apply: `db:local:apply`).

## Verify

`bun run db:migrations:doctor` · `db:migrations:check-duplicates` · `db:flyway:validate` ·
`db:sql:runtime-drift` — verify what CI actually runs before relying on any of these. Then
the **verify** skill's base set (`check-types`, `test:changed`).

Prefer generated contracts over hand-written duplicates (`launch/boundaries.yml`).
Register any new owning module in `module-catalog.yml`.
