# CRM Pre-Launch QA

This document is the pre-launch QA script for the CRM app at `apps/crm-tool`.

Use it for:

- staging validation
- launch-candidate validation
- pre-production smoke checks

Related docs:

- [CRM_LAUNCH_CHECKLIST.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/crm-launch-checklist.md)
- [PRODUCTION_READINESS.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/crm-production-readiness.md)

## Test Scope

Launch routes under test:

- `/crm`
- `/crm/dashboard`
- `/crm/contacts`
- `/crm/contacts/:contactId`
- `/crm/companies`
- `/crm/companies/:companyId`
- `/crm/properties`
- `/crm/properties/:propertyId`

Conditional testing-only route:

- `/crm/integrations` only when backend runtime flag enables it

Out of scope for launch:

- all other CRM routes unless specifically called back into the release

## Test Roles

Prepare these accounts before QA starts:

- `CRM authorized user`
- `Authenticated non-CRM user`
- `Admin or support user`, only if admin-only CRM access needs verification

## Test Data

Prepare at least:

- 1 contact with linked company and property
- 1 company with linked contacts
- 1 property with linked contacts
- 1 organization/workspace with CRM data present in Postgres
- 1 user who should be denied CRM access

## Evidence To Capture

For each failed or suspicious case, capture:

- route URL
- user role
- timestamp
- screenshot
- backend status code if visible
- console error if present

## Test Matrix

### 1. Auth And Access

- [ ] Authorized CRM user can load `/crm`.
- [ ] Authorized CRM user can hard-refresh `/crm/contacts`.
- [ ] Authorized CRM user can hard-refresh a contact detail route.
- [ ] Authenticated non-CRM user gets blocked from `/crm`.
- [ ] No-session user gets redirected or blocked as expected.
- [ ] Non-launch routes are blocked by direct URL access.
- [ ] Testing-only integrations route is blocked when backend flag is off.
- [ ] Testing-only integrations route is available only when backend flag is on.

### 2. Navigation

- [ ] Sidebar shows only the intended launch routes.
- [ ] Mobile navigation shows only the intended launch routes.
- [ ] Command palette shows only the intended launch routes.
- [ ] Current-page labels are correct on each retained route.
- [ ] There are no dead links to removed or hidden routes.

### 3. Dashboard

- [ ] Dashboard loads without crashing.
- [ ] Dashboard counts match the CRM payload for the current tenant.
- [ ] Dashboard does not show fake charts, synthetic trends, or mock callouts.
- [ ] Dashboard does not link to a hidden route.

### 4. Contacts

- [ ] Contact list loads.
- [ ] Search works for a known contact.
- [ ] Filters and sort controls do not crash the page.
- [ ] Contact rows link to valid contact detail routes.
- [ ] Empty-state behavior is correct if a filter returns no results.
- [ ] Read-only posture is clear and no fake save/delete action is exposed.

### 5. Contact Detail

- [ ] A known contact detail page loads.
- [ ] Linked company and property associations render correctly.
- [ ] Missing-contact handling shows a clear not-found state.
- [ ] Backend failure handling shows a clear unavailable state.
- [ ] No synthetic trend, forecast, or local-only note editing remains.

### 6. Companies

- [ ] Company list loads.
- [ ] Search works for a known company.
- [ ] Company rows link to valid detail routes.
- [ ] Empty-state behavior is correct when no companies match.
- [ ] Read-only posture is clear and no fake write flow is exposed.

### 7. Company Detail

- [ ] A known company detail page loads.
- [ ] Associated contacts render correctly.
- [ ] Company metadata fields render with real data.
- [ ] Missing-company handling shows a clear not-found state.
- [ ] No synthetic revenue or engagement charts remain.

### 8. Properties

- [ ] Property list loads.
- [ ] Search works for a known property.
- [ ] Property rows link to valid detail routes.
- [ ] Empty-state behavior is correct when filters return no results.
- [ ] Read-only posture is clear and no fake mutation flow is exposed.

### 9. Property Detail

- [ ] A known property detail page loads.
- [ ] Linked contacts render correctly.
- [ ] Address and status fields render with real data.
- [ ] Missing-property handling shows a clear not-found state.
- [ ] No synthetic monthly activity or fake note editing remains.

### 10. Error Handling

- [ ] Simulated `401` response shows the expected unauthorized state.
- [ ] Simulated `403` response shows the expected access-denied state.
- [ ] Simulated `503` response shows the expected unavailable state.
- [ ] Route errors render the route error boundary.
- [ ] Browser console does not show unexpected uncaught errors during normal use.

### 11. Responsive Checks

- [ ] Dashboard works on desktop width.
- [ ] Contacts list works on desktop width.
- [ ] Companies list works on desktop width.
- [ ] Properties list works on desktop width.
- [ ] Mobile nav remains usable on a narrow viewport.
- [ ] Detail pages remain readable on a narrow viewport.

## Suggested QA Run Order

1. Log in as an authorized CRM user and test the main launch routes.
2. Repeat hard refreshes on one list route and one detail route.
3. Log in as a non-CRM user and verify access is denied.
4. If integrations testing is enabled, verify that route separately.
5. Review logs and error reporting after the manual run.

## Signoff

Release candidate:

- Build identifier:
- Environment:
- QA owner:
- Date:

Outcome:

- [ ] Pass
- [ ] Pass with known issues
- [ ] Fail

Known issues approved for launch:

- 

Post-QA follow-ups:

- 
