# CRM Launch Checklist

This is the working launch checklist for the CRM app at `apps/crm-tool`.

Use this with:

- [PRODUCTION_READINESS.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/crm-production-readiness.md)
- [CRM_PRELAUNCH_QA.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/crm-prelaunch-qa.md)

Current intended launch slice:

- Dashboard
- Contacts
- Contact detail
- Companies
- Company detail
- Properties
- Property detail

Current non-launch surfaces:

- Tags
- Segments
- Offers write flows
- Accounts
- Forms
- Automations
- Suppression
- Payment links
- Calendars write flows
- Settings write flows
- Integrations, unless explicitly enabled for testing
- Any admin/system route not explicitly reviewed for authz

## 1. Scope Lock

- [ ] Confirm the exact routes included in launch.
- [ ] Confirm all non-launch routes stay hidden from nav, command palette, and mobile overflow.
- [ ] Confirm direct URL access to non-launch routes is blocked.
- [ ] Confirm integrations remains testing-only unless explicitly approved for rollout.
- [ ] Confirm product copy does not imply unsupported create/edit/delete behavior.

## 2. Environment And Deploy Config

- [ ] Set `VITE_CRM_BASE_PATH` for the target environment.
- [ ] Set `VITE_CRM_API_PATH` for the target environment.
- [ ] Confirm the reverse proxy serves the CRM app at the expected mount path.
- [ ] Confirm the reverse proxy serves `/backend/crm` to the chat-gateway service.
- [ ] Confirm the deployed frontend and backend are using the same route contract.
- [ ] Confirm production env values for any CRM testing flags.

## 3. Backend Readiness

- [ ] Confirm `/backend/crm` returns `200` for an authorized CRM user.
- [ ] Confirm `/backend/crm` returns `401` for no session.
- [ ] Confirm `/backend/crm` returns `403` for authenticated users without CRM access.
- [ ] Confirm the Postgres CRM tables are migrated in the target environment.
- [ ] Confirm CRM snapshot ingestion is populating current Postgres data for launch tenants.
- [ ] Confirm at least one real tenant has current CRM data in Postgres.
- [ ] Confirm the CRM read path is stable for the launch tenant set.
- [ ] Confirm backend logs clearly show CRM read/import failures.

## 4. Access Control

- [ ] Confirm CRM-enabled users can reach the retained CRM routes.
- [ ] Confirm non-CRM users cannot load CRM data.
- [ ] Confirm integrations testing access is limited to the intended orgs/workspaces if enabled.
- [ ] Confirm admin-only or system-only surfaces remain blocked.
- [ ] Confirm unauthorized routes do not leak data through partial page renders.

## 5. Data Quality

- [ ] Verify contacts load with real names, statuses, tags, and associations.
- [ ] Verify companies load with real company metadata and associated contacts.
- [ ] Verify properties load with real addresses, statuses, and linked contacts.
- [ ] Verify record counts on the dashboard align with the CRM payload.
- [ ] Verify no retained route still shows synthetic charts or fake timelines.
- [ ] Verify empty states are legitimate and not caused by failed transformations.
- [ ] Verify no mock notification, mock banner, or local-only editing affordance remains in the launch slice.

## 6. Frontend Stability

- [ ] Confirm the CRM app loads from a cold browser session.
- [ ] Confirm browser refresh works on list and detail routes.
- [ ] Confirm route lazy-loading works in production.
- [ ] Confirm route error boundaries render a usable fallback.
- [ ] Confirm CRM fetch failures show the intended unavailable state.
- [ ] Confirm retained routes are explicitly read-only where no write API exists.
- [ ] Confirm mobile nav matches the intended launch slice.
- [ ] Confirm command palette only shows allowed routes/actions.

## 7. Monitoring And Support

- [ ] Confirm frontend error reporting is enabled in the target environment.
- [ ] Confirm backend logs can be filtered for CRM read/import failures.
- [ ] Confirm support can distinguish auth failures, backend failures, and empty-data states.
- [ ] Confirm there is an owner for launch-day CRM issues.
- [ ] Confirm there is a rollback plan for the CRM frontend deploy.

## 8. Release Validation

- [ ] Run the pre-launch QA doc in [CRM_PRELAUNCH_QA.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/crm-prelaunch-qa.md).
- [ ] Capture screenshots or notes for each critical route.
- [ ] Record any known launch exceptions and who approved them.
- [ ] Confirm go/no-go signoff from engineering.
- [ ] Confirm go/no-go signoff from product or operations.

## 9. Day-Of Launch

- [ ] Verify the deployed CRM version is the intended build.
- [ ] Verify the launch tenant can log in and load `/crm`.
- [ ] Verify one contact detail page, one company detail page, and one property detail page live.
- [ ] Verify backend CRM requests succeed in production logs after launch.
- [ ] Verify no spike in `401`, `403`, or `503` responses after launch.

## 10. Immediate Post-Launch

- [ ] Review frontend error reports after first user traffic.
- [ ] Review backend CRM logs after first user traffic.
- [ ] Confirm Postgres CRM snapshot refresh continues to run successfully.
- [ ] Confirm there are no broken associations or missing detail records reported by users.
- [ ] Open follow-up tickets for any deferred non-launch route work.

## Open Questions Before Wider Rollout

- [ ] Which routes are next to leave read-only mode?
- [ ] Do integrations need per-user gating, or is org/workspace gating sufficient?
- [ ] What browser-level automated coverage is required before expanding the route set?
