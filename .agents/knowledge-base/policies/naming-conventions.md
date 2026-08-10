# Naming Conventions

## SQL Files

SQL file cleanup follows the port-app strategy:

- Strategy: `.agents/knowledge-base/Scrolls/strategies/sql-file-port-app-naming-strategy.md`
- Checklist: `.agents/knowledge-base/Scrolls/checklists/sql-file-port-app-naming-checklist.md`
- Reference index: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.md`

Target filename shape:

`{port}_{app-name}_{sql-file-name}.sql`

Applied Flyway or Drizzle migrations are not renamed just to satisfy this shape unless migration-history proof says the rename is safe. Use catalog aliases and exception records for those files.
