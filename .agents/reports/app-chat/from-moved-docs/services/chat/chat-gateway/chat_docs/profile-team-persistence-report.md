# Profile and Team Persistence Report

This report treats a field as persistent when it is saved through a backend API or DB-backed store. Fields held only in React state, URL query params, localStorage mirrors, or transient form drafts are called out separately.

## Profile Page

| Section | Persistent fields/actions | Backing store/API |
| --- | --- | --- |
| Account / Profile Information | `firstName`, `lastName`, `phoneNumber`, `role` / Job Title, `bio`, `timeZone`, `language` | `PUT /backend/profile`, stored on the `profile` table. Frontend: `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`. Backend: `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileController.kt`. |
| Email | Read-only on this page | Comes from `users.email`; it is not editable on the Profile page. |
| Company Name | Read-only on this page | Managed from Team > Company settings through `company_settings`, not saved by the Profile page account form. |
| Avatar | Not persistent | Derived from initials only. There is no stored avatar field or upload flow in this page. |
| Password & Security | Password change, verification email resend, session revoke, sign out other devices | Mutates auth/session records. Password input values themselves are not stored. |
| Account security toggles | `twoFactorAuth`, `loginAlerts` | Auto-saved to `user_preferences.preferences_json`. |
| Notifications | Email, push, sound, message notification mode, DND times, notification sound, desktop/mobile, direct/channel/team/integration notification toggles | Auto-saved to `user_preferences.preferences_json`. |
| Appearance | `theme`, `messageDensity`, `fontSize`, `accentColor`, `chatBubbleStyle`, `enableAnimations`, `disableShaders`, avatars, timestamps, grouping, compact sidebar | Auto-saved to `user_preferences.preferences_json`. Some values also get browser-side local/cookie mirrors for immediate runtime behavior. |
| Privacy | Online status, last seen, typing indicator, read receipts, profile photo visibility, direct message access, anonymous blocking, data collection, personalization, third-party sharing | Auto-saved to `user_preferences.preferences_json`. |
| Integrations | Provider credential fields, owner scope/key, Google Calendar OAuth connection, integration sync preferences | Credentials save to `chat_integration_credentials`; Google Calendar connections save to `google_calendar_connections`; sync preferences save to `user_preferences`. |
| Communications | Enter-to-send, threading, link previews, emoji suggestions, spellcheck, media download/playback, max file size, default channel view, message retention, auto-archive | Auto-saved to `user_preferences.preferences_json`. |
| Contacts | Billing/project contacts are displayed | Persisted in organization `company_settings`, but edited from Team > Company, not this Profile section. |
| Billing | Plan tier/cycle, billing contact, billing email, billing address, tax ID, payment card summary fields | `PUT /backend/organization-billing`, stored in `organization_billing_settings`. |

## Team Page

| Section | Persistent fields/actions | Backing store/API |
| --- | --- | --- |
| Organization / Workspace switcher | Active organization and workspace context | `PUT /backend/session/context`, stored on the current `sessions.active_organization_id` and `sessions.active_workspace_id`. This is session-persistent, not a global profile setting. |
| Company tab | Company name, size, industry, website, address, phone, support email, brand colors, tagline, logo URL, billing contact, projects contact, operating mode, user cohort, app access toggles | `PUT /backend/company-settings`, stored in `company_settings`. |
| Custom App Domain | Customer hostname and validation method after Provision Domain | Provisioned through `/backend/company-settings/custom-domains`, stored in `company_custom_domains`. Draft hostname/method values are not saved until provisioned. |
| Integrations tab | Integration credential fields and sync preferences, saved under `user`, `org`, or `team` owner scopes depending on permissions | `chat_integration_credentials`, `google_calendar_connections`, and `user_preferences`. |
| Security tab | Compliance program status, owner, review cadence, evidence location, scope summary, target date, notes | `PUT /backend/organization-admin`, stored as JSON in `organization_admin_settings.compliance_programs_json`. |
| Members tab | Organization role and workspace role per member | `organization_memberships.role` / `permissions_json` and `workspace_memberships.role` / `permissions_json`. |
| Invites tab | Invite email, organization role, workspace role | If the user exists, the backend immediately upserts membership rows. If not, it creates or refreshes `organization_invites` with roles, status, token hash, and expiry. |
| Roles tab | Role catalogs are displayed only | Role definitions come from static catalogs. Assignments are persistent, but role catalog edits are not available here. |

## Not Persistent / UI-Only

The following values are not backend-persisted:

- Profile section selection.
- Team tab query param.
- Member search filter.
- Status and loading messages.
- Unsaved integration credential drafts.
- Unsaved invite form values.
- Unsaved custom-domain draft values.

These values reset on navigation or reload unless saved through the related action.
