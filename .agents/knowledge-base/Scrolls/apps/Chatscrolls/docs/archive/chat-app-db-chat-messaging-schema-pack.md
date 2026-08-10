# Inbox OS Postgres Schema Pack

This pack includes a practical Postgres schema for the Inbox OS core tables.

## Included
- namespaced SQL migration files
- shared enums
- shared trigger helpers
- indexes
- foreign keys
- soft-delete support (`deleted_at`)
- optimistic concurrency field (`version`)
- JSONB metadata/settings fields

## Suggested order
1. `000_extensions.sql`
2. `001_shared.sql`
3. `010_tenancy.sql`
4. `020_iam.sql`
5. `030_channels.sql`
6. `040_inbox.sql`
7. `050_crm.sql`
8. `060_conversations.sql`
9. `070_messages.sql`
10. `080_routing.sql`
11. `090_automation.sql`
12. `100_templates_tags.sql`
13. `110_compliance_integrations.sql`
14. `999_views.sql`

## Notes
- Uses `gen_random_uuid()` from `pgcrypto`
- Assumes Postgres 14+
- JSON fields use `jsonb`
- All timestamps use `timestamptz`
