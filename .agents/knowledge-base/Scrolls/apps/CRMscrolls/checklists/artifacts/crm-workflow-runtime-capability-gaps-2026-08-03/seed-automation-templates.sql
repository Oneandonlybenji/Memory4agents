-- Seed: first real CRM-owned automation templates.
--
-- Checklist: .agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-workflow-runtime-capability-gaps-2026-08-03.md §2
--
-- Why this exists
-- ---------------
-- `crm_automation_templates` held 0 rows (verified 2026-08-03 against `wa-aas-postgres`/`wa_aas`)
-- because until §2 there was no write path — only a read path. With the write path in place these are
-- the first templates the table can legitimately hold.
--
-- Shape validated against the live schema on 2026-08-03 inside BEGIN/ROLLBACK: the insert succeeds and
-- reads back with `status = published`. It was NOT committed — seeding a database is a deliberate act,
-- so this is delivered as a runnable artifact rather than executed silently.
--
-- Lifecycle note
-- --------------
-- `status` lives in `metadata_json` because the table has no status column (see §2's design decision).
-- These are seeded `published` because they are meant to be adoptable immediately; the gallery filters
-- on `isPublishedTemplate`, so a draft here would be authored-but-invisible.
--
-- Both templates carry the live-send safety config (`safetyPolicy`, `suppressionCheck`) that
-- `validateAutomationForPersistence` requires for an executable send step — a published template must
-- satisfy the same rules an active automation does, so omitting these would make them unpublishable
-- through the API even though a raw INSERT would accept them.
--
-- Usage (replace the tenant ids with the target organization/workspace):
--   docker exec -i wa-aas-postgres psql -U postgres -d wa_aas -v ON_ERROR_STOP=1 \
--     < seed-automation-templates.sql
--
-- Idempotent: ON CONFLICT (organization_id, record_key) refreshes in place, matching
-- `upsertAutomationTemplate`. Safe to re-run.

\set org_id '9f670186-97c6-4a5e-bebd-699afb1ae046'
\set workspace_id 'f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3'

INSERT INTO crm_automation_templates (
    organization_id, workspace_id, record_key, name, category, definition_json, metadata_json
)
VALUES
(
    :'org_id'::uuid,
    :'workspace_id'::uuid,
    'tpl-welcome-series',
    'Welcome Series',
    'Onboarding',
    '{
        "description": "Greet a newly created contact, then tag them as onboarded.",
        "trigger": {"type": "contact_created", "value": ""},
        "steps": [
            {"id": "s1", "type": "send_email", "config": {
                "subject": "Welcome aboard",
                "body": "Thanks for joining - here is how to get started.",
                "safetyPolicy": "human-review explicit opt-in",
                "suppressionCheck": "suppression-list enforced"
            }},
            {"id": "s2", "type": "add_tag", "config": {"tag": "Onboarded"}}
        ]
    }'::jsonb,
    '{
        "status": "published",
        "category": "Onboarding",
        "triggerType": "contact_created",
        "publishedBy": "seed:crm-workflow-runtime-capability-gaps-2026-08-03",
        "publishedAt": "2026-08-03T00:00:00Z"
    }'::jsonb
),
(
    :'org_id'::uuid,
    :'workspace_id'::uuid,
    'tpl-contact-updated-review',
    'Contact Update Review',
    'Data Quality',
    '{
        "description": "When a contact record changes, branch on whether an email is present and tag for review if not.",
        "trigger": {"type": "contact_updated", "value": ""},
        "steps": [
            {"id": "c1", "type": "condition", "config": {"field": "contact.email", "operator": "exists", "value": ""},
             "trueSteps": [{"id": "t1", "type": "add_tag", "config": {"tag": "Contactable"}}],
             "falseSteps": [{"id": "f1", "type": "add_tag", "config": {"tag": "Needs Email"}}]}
        ]
    }'::jsonb,
    '{
        "status": "published",
        "category": "Data Quality",
        "triggerType": "contact_updated",
        "publishedBy": "seed:crm-workflow-runtime-capability-gaps-2026-08-03",
        "publishedAt": "2026-08-03T00:00:00Z"
    }'::jsonb
)
ON CONFLICT (organization_id, record_key) DO UPDATE SET
    workspace_id = EXCLUDED.workspace_id,
    name = EXCLUDED.name,
    category = EXCLUDED.category,
    definition_json = EXCLUDED.definition_json,
    metadata_json = EXCLUDED.metadata_json,
    updated_at = now();

-- Both templates use only triggers that actually dispatch today (contact_created / contact_updated
-- are the 2 WIRED entries in the trigger-coverage baseline). Seeding a template on an unwired trigger
-- would ship something that can be adopted but can never fire.
SELECT record_key, name, category, metadata_json ->> 'status' AS status
FROM crm_automation_templates
ORDER BY record_key;
