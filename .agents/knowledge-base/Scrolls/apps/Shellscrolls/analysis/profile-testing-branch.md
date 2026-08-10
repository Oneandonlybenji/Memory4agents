# Profile Testing Branch Notes

## Quick Pre-QA Pass

Use this as the fast pass before handing the profile/settings slice to QA.

1. Run `bun run check-types:next && bun run check-types:backend`.
2. Open `/profile` and verify the route loads without redirect loops or blank sections.
3. In the Account section, confirm profile fields load existing values and a save round-trip succeeds.
4. In Security, confirm active sessions load and `Sign out other sessions` does not 500.
5. In Organization/Company and Billing, confirm the sections render and backend reads do not return `401` or `403` for an authorized user.
6. In Team/Workspace context controls, confirm team data loads and switching org/workspace context refreshes the visible state cleanly.
7. Confirm there are no obvious console errors and no failed `/backend/*` requests tied to profile/settings flows.

## Exact Files To Include

If the testing branch is being cut from the current working tree on `sales_airtable_integrations`, these are the direct files to carry over for the expanded `/profile` surface.

### Current working-tree files

Frontend:

- `apps/app-shell-next/src/app/components/backend/ProfilePage.tsx`
- `apps/app-shell-next/src/app/profile/page.tsx`
- `apps/app-shell-next/src/app/api/account-security.ts`
- `apps/app-shell-next/src/app/api/organization-admin.ts`
- `apps/app-shell-next/src/app/api/organization-billing.ts`
- `apps/app-shell-next/src/app/api/session-context.ts`
- `apps/app-shell-next/src/app/api/team.ts`

Backend:

- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/login/AuthController.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/login/LoginResponse.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/login/UserRepository.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/login/LoginChallengeModels.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/login/LoginChallengeRepository.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/login/LoginChallengeService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/registration/RegistrationService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/AccountSecurityService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/SecurityNotificationService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/SecuritySessionModels.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/SessionController.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/SessionInsertRow.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/SessionLifecycleService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/SessionLookupRepository.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/team/TeamController.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/team/TeamModels.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/team/TeamRepository.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/team/TeamService.kt`
- `services/chat-gateway/src/main/resources/db/migration/V25__add_session_security_metadata.sql`
- `services/chat-gateway/src/main/resources/db/migration/V26__add_login_challenges.sql`

### Already required on this branch base

These are already part of `sales_airtable_integrations`, but they are still required for the full profile/settings route to work. If the testing branch is not based on this branch, include them too.

Frontend:

- `apps/app-shell-next/src/app/components/backend/ProfileIntegrationsWorkspace.tsx`
- `apps/app-shell-next/src/app/data/profile-integrations.ts`

Backend:

- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileController.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileRecord.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileRepository.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileResponse.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/UpdateProfileCommand.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/UpdateProfileRequest.kt`
- `services/chat-gateway/src/main/resources/db/migration/V19__extend_profile_for_settings.sql`

### Optional but expected if QA should cover the full org admin and billing sections

- `services/chat-gateway/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminController.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminModels.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminRepository.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminService.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/billing/OrganizationBillingController.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/billing/OrganizationBillingModels.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/billing/OrganizationBillingRepository.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/billing/OrganizationBillingService.kt`
- `services/chat-gateway/src/main/resources/db/migration/V24__add_organization_admin_and_invites.sql`
- `services/chat-gateway/src/main/resources/db/migration/V27__add_organization_billing_settings.sql`
- `services/chat-gateway/src/main/resources/db/migration/V28__add_organization_billing_invoices.sql`
- `services/chat-gateway/src/main/resources/db/migration/V29__add_billing_provider_enrichment.sql`
