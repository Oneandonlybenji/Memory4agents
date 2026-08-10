# Multilogin Identity Control Plan

Date: 2026-06-04

## Summary

Multilogin is a fit for controlling third-party browser identities, not for replacing WA-AAS user identity. In our system, WA-AAS remains the authority for user, organization, workspace, role, entitlement, and audit context. Multilogin should be treated as an external browser-profile provider that can launch and automate isolated profiles for authorized workspaces.

The first practical use case is the existing hosted-browser model for LinkedIn-style workflows: one persistent browser identity per external account, one stable proxy/IP assignment, worker locks around campaign execution, and sync-back into our backend.

## Current Multilogin Capabilities

Source-backed capabilities from Multilogin docs:

- Browser profiles are separate browser identities that keep online activity separate.
- API automation covers authentication, browser profile management, folders, profile start/stop, proxy info, cookies, and browser objects/extensions.
- Multilogin supports Playwright, Puppeteer, and Selenium automation.
- The current Playwright example signs in at `https://api.multilogin.com/user/signin`, launches a profile through `https://launcher.mlx.yt:45001/api/v2/profile/f/{folder_id}/p/{profile_id}/start?automation_type=playwright&headless_mode=false`, then connects Playwright over CDP to `http://127.0.0.1:{port}` returned by the launcher.
- API rate limits are plan-bound, currently documented as 50 RPM for Pro 10 and 100 RPM for Pro 50, Pro 100, and Business. Team members in the same workspace share that limit.
- Multilogin states local WebDriver is not supported for Selenium/Puppeteer/Playwright automation; automation uses its remote WebDriver/launcher path.
- Headless mode and Docker are documented as supported, but Docker details are currently support-mediated, so production container assumptions need vendor confirmation before implementation.

Primary docs:

- https://multilogin.com/help/en_US/quick-start-browser-automation
- https://multilogin.com/help/en_US/playwright-automation-example
- https://multilogin.com/help/en_US/automation-faq

## WA-AAS Identity Boundary

Do not map Multilogin profile identity directly to a WA-AAS user identity.

WA-AAS identity remains:

- `AuthenticatedSession.userId`
- `organizationId`, `organizationRole`, and `organizationPermissions`
- `workspaceId`, `workspaceRole`, and `workspacePermissions`
- `organizationMemberships` and `workspaceMemberships`
- `/backend/session/check` and `/backend/session/context` as the active session/context authority

Multilogin identity becomes:

- External account/profile identity, for example `linkedin:person`, `linkedin:company-page`, `instagram:brand`, or `gmail:mailbox`.
- One durable browser profile mapped to exactly one external account.
- A provider runtime handle, not an authentication grant inside WA-AAS.

This keeps tenant access and billing/entitlements inside our backend while allowing external browser state to be reused safely.

## Fit With Existing Repo Patterns

The current chat integration model already has the owner-scope shape needed for a Multilogin provider:

- `user` owner scope maps to a personal external account.
- `org` owner scope maps to organization-level provider configuration, such as Multilogin workspace credentials or API token.
- `team` owner scope maps to a workspace-level external account used by that workspace.

The integration credential path already supports scoped owner keys, management permissions, runtime credential redaction, activity events, and encrypted secrets via `IntegrationSecretCipher`.

Recommended provider naming:

- Add `multilogin` as the provider for workspace/API credentials.
- Add separate external identity records for the actual browser profiles rather than overloading generic integration credentials with live session state.

## Proposed Architecture

### 1. Provider Adapter

Create a backend service boundary such as `MultiloginClient` with only these responsibilities:

- Sign in or exchange an automation token.
- List folders/profiles.
- Create/update profile metadata.
- Start/stop a profile.
- Return the launcher/CDP endpoint to a worker, not to the browser UI.
- Read proxy/profile health metadata.

The adapter should hide Multilogin endpoints and rate-limit behavior from application services.

### 2. External Identity Registry

Add a first-class table instead of storing browser profiles as loose credentials:

```sql
external_browser_identities (
  id uuid primary key,
  provider varchar not null, -- multilogin
  external_platform varchar not null, -- linkedin, instagram, gmail, etc.
  owner_scope varchar not null, -- user, org, team
  owner_key uuid not null,
  organization_id uuid,
  workspace_id uuid,
  account_label varchar not null,
  account_subject varchar, -- external username/email/profile url when known
  multilogin_folder_id varchar not null,
  multilogin_profile_id varchar not null,
  proxy_assignment_id uuid,
  status varchar not null, -- needs_auth, healthy, running, paused, restricted, expired, disabled
  last_health_at timestamptz,
  last_started_at timestamptz,
  created_by_user_id uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

This table is the join point between WA-AAS context and Multilogin browser profile IDs.

### 3. Worker Lease And Profile Lock

Add a lock/lease table so one profile cannot be driven by two campaigns at once:

```sql
external_browser_profile_leases (
  identity_id uuid primary key references external_browser_identities(id),
  lease_owner varchar not null,
  job_id uuid not null,
  expires_at timestamptz not null,
  acquired_at timestamptz not null default now()
);
```

Every automation job must acquire this lock before starting the profile.

### 4. Automation Worker

The worker flow should be:

1. Resolve WA-AAS session/job authorization before queuing work.
2. Load `external_browser_identities` by owner scope and active workspace.
3. Acquire profile lease.
4. Start Multilogin profile.
5. Connect Playwright over CDP to the returned local endpoint.
6. Execute a bounded action plan.
7. Persist artifacts, events, screenshots, warnings, replies, and status.
8. Stop or release profile according to the platform policy.

### 5. UI Control Surface

In App Shell/Profile/Integrations or a dedicated workspace page:

- Show external identities by platform and workspace.
- Add "Connect browser identity" flow.
- Show health: needs auth, healthy, running, warning, restricted, expired.
- Allow re-auth launch.
- Show last worker/job, last IP/proxy, last warning, and last sync.
- Require explicit enablement before campaign automation can run.

Do not expose raw CDP URLs, profile IDs, session cookies, or Multilogin tokens to the frontend.

## Security Controls

Required before production use:

- Store Multilogin token/API credentials only in the backend encrypted secret path.
- Store external account session state only inside Multilogin profile storage, not in WA-AAS database, unless a narrowly scoped cookie import/export flow is explicitly required.
- Bind each external identity to one owner scope and one active workspace/org context.
- Enforce `workspace:settings`, `workspace:members`, or integration-management permission for team-scoped identities.
- Add audit events for create, re-auth, start, stop, warning, restriction, job action, and disable.
- Add kill switches for provider warnings, login challenges, policy flags, proxy health failures, and unusual action volume.
- Add rate limiting around Multilogin API calls because the vendor limit is shared across team members.
- Confirm platform terms for each external platform before automating activity. LinkedIn/social automation is high-risk and should start read-only or operator-approved.

## Implementation Slices

### Slice 1: Discovery And Manual Launch

- Add `multilogin` provider catalog entry.
- Add env contract for Multilogin automation token or service credentials.
- Add backend `MultiloginClient` with sign-in/start/stop/profile-list methods.
- Add a CLI smoke command that starts a known test profile and verifies CDP `/json/version`.
- No user-facing automation yet.

### Slice 2: Identity Registry

- Add `external_browser_identities` and lease migrations.
- Add backend CRUD APIs scoped by `AuthenticatedSession`.
- Add App Shell view for profile health and manual connect/re-auth.
- Add audit events and status transitions.

### Slice 3: Controlled Worker

- Add worker queue and profile lease enforcement.
- Add one platform adapter, preferably LinkedIn only because the existing checklist already defines the hosted-browser service model.
- Implement read-only proof first: open profile, detect logged-in state, screenshot, sync minimal account state.

### Slice 4: Campaign Execution

- Add allowed action policies, limits, delays, pause/resume, stop-on-reply, stop-on-warning, and idempotency keys.
- Sync action results to CRM/campaign tables.
- Add operator review controls before write actions.

## Open Decisions

- Whether Multilogin runs on managed worker hosts, vendor-supported Docker, or local desktop agents for the first pilot.
- Whether we use regular account sign-in or long-lived automation tokens.
- Which proxy provider owns the dedicated IP assignment.
- Whether browser profiles are created by WA-AAS or pre-provisioned in Multilogin and imported by folder/profile ID.
- Whether first launch is LinkedIn-only or generalized across social/email identities.

## Recommendation

Use Multilogin as the browser identity control plane for external accounts while WA-AAS remains the product identity and permission authority.

The lowest-risk pilot is:

1. Organization-scoped Multilogin credentials.
2. Team-scoped LinkedIn browser identity.
3. Manual launch/re-auth and read-only session health proof.
4. Worker lease enforcement.
5. Only then campaign execution.

