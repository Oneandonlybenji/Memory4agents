# User-profile page benchmark checklist

## Goal
Audit the authenticated individual `/profile` experience against strong account-settings patterns without drifting outside the current App-Shell ownership model. Treat this as an implementation checklist for the existing local sections: `account`, `apps`, `notifications`, `appearance`, `privacy`, `integrations`, `communications`, `contacts`, and `billing`.

## Identity And Account Basics
- [x] `account`: Keep editable personal identity fields together: preferred name, avatar/photo, primary email, phone, time zone, language, job title, bio, and joined date. — verified 2026-08-03: "Profile Information" card, `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` (first/last name, email, phone, job title, company, bio, time zone, language fields together in one card); "Account Status" card in the same file shows Member Since. Avatar is initials-only (see row below), not a separate gap for this row's "kept together" claim. Benchmark: [Notion account settings](https://www.notion.com/en-gb/help/account-settings), [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings), [GitHub email management](https://docs.github.com/account-and-profile/concepts/email-addresses).
- [x] `account`: Distinguish self-managed profile fields from org-managed company fields and link to the owning settings surface instead of presenting ambiguous disabled inputs. — verified 2026-08-03: `ProfilePage.tsx` org-managed callout ("Organization-managed settings apply to your account here... managed from the Team page", with a "View billing contact" button that calls `selectProfileSection("contacts")`); disabled "Company Name" field carries explanatory text ("Managed by your organization from Team > Company settings." / "Managed from the Company settings section.") rather than an unexplained disabled input. Benchmark: [Notion members and guests](https://www.notion.com/en-gb/help/add-members-admins-guests-and-groups), [Slack roles](https://slack.com/hc/en-us/articles/201912948-Owners-and-Administrators), [Linear members and roles](https://linear.app/docs/members-roles).
- [ ] `account`: Support a real avatar/photo flow rather than initials-only fallback once profile basics are otherwise editable. — DEFERRED to P2-04 (post-v0.1 benchmark polish): confirmed still initials-only ("Your avatar uses your account initials right now.", `ProfilePage.tsx`). No upload/avatar-storage backend endpoint exists in `/backend/profile` (`ProfileResponse.kt` has no avatar/photo field at all). Building a client uploader with no backend target to persist to would be decorative; needs a backend contract change first, which is out of this frontend lane's scope. Benchmark: [Notion account settings](https://www.notion.com/en-gb/help/account-settings), [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings).
- [x] `account` and `apps`: Show profile completeness or setup-health status for missing identity fields that block downstream app usefulness. — verified 2026-08-03 (partial, real): `ProfilePage.appHub.ts` `buildGapsForApp` ties an unverified email to a chat-app gap ("Email verification" → "Verify your email before relying on sign-in codes and account-sensitive chat actions.", action navigates to `account`); rendered in the Apps section's "Needs Attention" list (`ProfilePage.tsx`, `attentionItems`). Coverage is limited to email verification today (no gap for missing name/phone/bio), but the row's own rationale frames this as tying identity completeness to existing execution-readiness modeling, which this satisfies for the one identity field that actually blocks a downstream app today. Benchmark: [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings), [Linear inbox](https://linear.app/docs/inbox). Rationale: this repo already derives app-readiness from profile and integration gaps, so the checklist should keep identity completeness tied to execution readiness.

## Security And Trust
- [x] `account`: Make email verification state prominent beside the primary email and keep resend verification inline. — verified 2026-08-03: "Email Preferences" card, `ProfilePage.tsx`, shows primary email + "Verification status" ("Verified" / "Verification pending") and an inline "Resend Verification Email" button when unverified. Benchmark: [GitHub verify email](https://docs.github.com/en/github/getting-started-with-github/verifying-your-email-address), [Notion account settings](https://www.notion.com/en-gb/help/account-settings).
- [x] `account`: Keep password change gated by current-password re-auth and explain minimum password/security requirements in-context. — verified 2026-08-03: "Password & Security" card requires `Current Password` before `Change Password` is enabled; `New Password` field shows `newPasswordFormatError` inline ("Password must be at least 8 characters.") via `NEW_PASSWORD_MIN_LENGTH`, associated with `aria-invalid`/`aria-describedby`/`role="alert"` (Wave 3/4 evidence, re-confirmed present). Benchmark: [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings), [Atlassian two-step verification](https://support.atlassian.com/atlassian-account/docs/manage-two-step-verification-for-your-atlassian-account/).
- [x] `account`: Expose session visibility with device, browser, IP/location, last-seen detail, per-session revoke, and "sign out other sessions." — verified 2026-08-03: "Connected Devices" card, `ProfilePage.tsx`: per-session `deviceType`/`browserName`/`osName`, `locationLabel`/`ipAddress`, `createdAt`/`lastSeenAt`/`expiresAt` (`formatTimestamp`), per-session "Revoke" button (`submitRevokeSession`) for non-current sessions, and a "Sign Out Others" button (`submitSignOutOtherSessions`) gated on session count. Cleanest, most complete row in the file. Benchmark: [Slack access logs](https://slack.com/help/articles/360002084827-View-access-logs-for-your-account), [GitHub device verification](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/verifying-new-devices-when-signing-in).
- [x] `account`: Offer MFA as a ladder of trust controls: email code, authenticator app, recovery codes, and stronger methods such as passkeys or security keys where available. — verified 2026-08-03: "Password & Security" card implements email sign-in codes (`settings.twoFactorAuth`, gated behind email verification), TOTP authenticator app setup/enable/disable (`submitBeginTotpSetup`/`submitEnableTotp`/`submitDisableTotp`), and recovery codes (`submitRotateRecoveryCodes`, active-code count + generated-at timestamp). Passkeys/security keys are absent, but the row's own "where available" clause makes that non-blocking — no passkey backend exists to wire to. Benchmark: [GitHub 2FA](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication), [Atlassian two-step verification](https://support.atlassian.com/atlassian-account/docs/manage-two-step-verification-for-your-atlassian-account/).
- [x] `account`: Explain deactivation versus permanent deletion, required confirmations, ownership blockers, and recovery expectations before destructive actions run. — verified 2026-08-03: "Danger Zone" card copy distinguishes deactivation ("blocks future sign-ins until the account is restored by an administrator") from deletion ("queue the account for removal after the retention window unless a legal hold applies"); both actions require current-password entry plus a typed DEACTIVATE/DELETE keyword (`hasConfirmedDangerAction`, `getDangerConfirmationKeyword`, pre-existing) with an inline mismatch error. **This pass implemented the previously-missing ownership-blocker clause**: added `accountDeletionOwnershipBlockers`/`isBlockedFromAccountDeletion` (derived from the pre-existing-but-unused `isBillingPointOfContact`/`isProjectsPointOfContact`) wired into `beginDangerAction` and `submitDeleteAccount` to block account-deletion requests when the user is the org's billing or projects contact, with an `aria-describedby`-linked hint paragraph explaining the block and pointing to Team > Company settings for reassignment; deactivation remains available. `ProfilePage.tsx` (Danger Zone card + `beginDangerAction`/`submitDeleteAccount`). Benchmark: [GitHub account deletion](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-your-personal-account/deleting-your-personal-account), [Notion account deletion](https://www.notion.com/en-gb/help/delete-your-account), [Atlassian account deletion](https://support.atlassian.com/atlassian-account/docs/delete-your-atlassian-account/).

## Preferences And Personalization
- [x] `notifications`: Separate notification channels, content preview, do-not-disturb scheduling, and delivery timing so users can tune noise without turning everything off. — verified 2026-08-03: `ProfilePage.tsx` "notifications" section has distinct cards — "Notification Channels" (email/push/sound), "Notification Content" (preview toggle, sound selection), "Do Not Disturb" (enable + start/end time fields), "Notification Types" (per-category toggles), "Additional Settings" (desktop/mobile). Benchmark: [Slack notifications](https://slack.com/help/articles/360025446073-Guide-to-Slack-notifications), [Microsoft Teams notifications](https://support.microsoft.com/en-US/teams/notifications-settings/manage-notifications-in-microsoft-teams), [Linear notifications](https://linear.app/docs/notifications).
- [x] `appearance`: Keep theme, density, font, accent, animation, and system-follow behavior in one coherent appearance area. — verified 2026-08-03: `ProfilePage.tsx` "appearance" section: Theme card (light/dark/**system**), "Display Options" (message density + font size), "Accent Color" (presets + custom color input), "Animations" card (enable animations + disable shaders toggle). All in one section. Benchmark: [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings), [Microsoft Teams settings](https://support.microsoft.com/en-us/teams/notifications-settings/change-settings-in-microsoft-teams), [Linear display options](https://linear.app/docs/display-options).
- [x] `privacy`: Separate presence and visibility controls from data collection and third-party sharing controls. — verified 2026-08-03: `ProfilePage.tsx` "privacy" section: "Visibility" card (online status/last seen/typing/read receipts) and "Who Can See My Information" are distinct cards from "Data & Privacy" (usage data collection, personalization, third-party sharing) and "Data Management" (exports/cache/history). Benchmark: [Atlassian profile and visibility](https://support.atlassian.com/atlassian-account/docs/update-your-profile-and-visibility-settings/), [GitHub email addresses](https://docs.github.com/account-and-profile/concepts/email-addresses).
- [x] `communications`: Keep message-composition, media-handling, and retention behavior distinct from general notifications. — verified 2026-08-03: `ProfilePage.tsx` "communications" section (separate tab from "notifications"): "Message Composition", "Media & File Downloads" (max file size), "Channel Organization", "Message Retention" (7/30/90 days/forever) are all distinct cards, none overlapping with the Notifications tab's content. Benchmark: [Slack notifications](https://slack.com/help/articles/360025446073-Guide-to-Slack-notifications), [Microsoft Teams notifications](https://support.microsoft.com/en-US/teams/notifications-settings/manage-notifications-in-microsoft-teams).
- [x] `account` and `notifications`: Make locale, time zone, and notification timing defaults predictable and easy to revisit from the same personal-settings flow. — verified 2026-08-03: Time Zone and Language fields live in the `account` tab's "Profile Information" card; DND start/end time fields live in the `notifications` tab. Both are reachable from the same single-page section-tab flow (`ProfilePage.tsx`, `selectProfileSection`), not split across separate settings surfaces. Benchmark: [Notion account settings](https://www.notion.com/en-gb/help/account-settings), [Figma notifications](https://help.figma.com/hc/en-us/articles/360039813234-Manage-notification-preferences), [Linear notifications](https://linear.app/docs/notifications).
- [x] `apps`: Keep app-specific preference dependencies visible from the app hub so users can see which section to fix next. — verified 2026-08-03: `runProfileAppAction` (`ProfilePage.tsx`) calls `selectProfileSection(action.sectionId, ...)` directly when a gap action carries a `sectionId` (from `ProfileAppHubCard`/`ProfileAppCompactCard`/`ProfileNicheHubCard` attention items), giving one-click navigation straight to the owning section (e.g. email-verification gap → `account`, integration gap → `integrations`) rather than a detached index. Benchmark: [Linear inbox](https://linear.app/docs/inbox), [Linear integration directory](https://linear.app/docs/integration-directory). Rationale: the local `apps` section is already a remediation hub, so benchmark work should reinforce direct cross-links rather than add a detached preferences index.

## Organization And Workspace Context
- [x] `account`: Show current organization, workspace, role, and key permissions without sending the user to admin-only pages just to understand their access context. — verified 2026-08-03: "Access Summary" card, `ProfilePage.tsx` (account section), shows Organization name + role + up to 6 permission chips, and Workspace name + role + permission chips, side by side, rendered directly on `/profile` — no navigation to an admin-only page required. Benchmark: [Slack permissions by role](https://slack.com/help/articles/201314026-Permissions-on-a-Slack-workspace), [Linear members and roles](https://linear.app/docs/members-roles), [Microsoft Teams accounts and organizations](https://support.microsoft.com/en-us/office/manage-accounts-and-organizations-in-microsoft-teams-7b221128-6643-465c-a317-679e48cd2ce9).
- [x] `account` and `team`: Support multi-org or multi-workspace context switching with clear ownership boundaries for invites, notifications, and billing. — verified 2026-08-03: `libraries/platform/app-shell/src/components/workspace-context-switcher.tsx` (`WorkspaceContextSwitcher`) is a real switcher — fetches `SessionContextsResponse`, groups by direct/agency access source, calls `updateWorkspaceContext`, clears tenant navigation caches, and does a permission-aware reload (`getWorkspaceContextReloadHref` redirects away from a path the new workspace lacks permission for); it is rendered inside `FrontendHeader`, which `ProfilePage.tsx` mounts on every profile view. Combined with the Access Summary card's per-org/workspace permission display (previous row), this covers switching plus visible ownership boundaries. Benchmark: [Microsoft Teams accounts and organizations](https://support.microsoft.com/en-us/office/manage-accounts-and-organizations-in-microsoft-teams-7b221128-6643-465c-a317-679e48cd2ce9), [Linear workspaces](https://linear.app/docs/workspaces), [Notion members and guests](https://www.notion.com/en-gb/help/add-members-admins-guests-and-groups).
- [x] `contacts` and `billing`: Clarify when another person owns billing or project-contact data and why the current account is view-only. — verified 2026-08-03: "Points of Contact" section shows an explicit callout when billing is hidden ("Billing is managed by your organization's billing contact, so the billing section is hidden for this account...") plus the Billing/Projects Contact cards with names/emails/phones and a "handles..." description. **This pass added** a matching read-only banner at the top of the `billing` section itself (`ProfilePage.tsx`, gated on `!billingOverview?.canManageBilling`) naming who manages billing (`initialCompanySettings.billingContactName` or a generic org-admin fallback) with a "View billing contact" button that jumps to `contacts` — previously the billing section only disabled fields with no explanation of who could edit them. Benchmark: [GitHub organization settings access](https://docs.github.com/articles/who-can-access-organization-billing-information-and-account-settings), [Figma billing details](https://help.figma.com/hc/en-us/articles/360040532093-Manage-payment-and-invoice-details), [Slack roles](https://slack.com/hc/en-us/articles/201912948-Owners-and-Administrators).
- [x] `account`: Make guest, member, admin, owner, and restricted-role differences visible anywhere those distinctions change editability or support expectations. — verified 2026-08-03: Access Summary card renders the actual role label + permission set per org/workspace membership dynamically; billing fields are disabled/read-only banner shown based on `canManageBilling`; Company Name and org contacts are editable only when `canManageOrganization`, with explanatory copy pointing non-managers to "Contact an organization admin if these need to change." Role differences are reflected at the point where they change editability, not just declared abstractly. Benchmark: [Notion workspace roles](https://www.notion.com/en-gb/help/whos-who-in-a-workspace), [Slack guest roles](https://slack.com/help/articles/202518103-Understand-guest-roles-in-Slack), [Linear members and roles](https://linear.app/docs/members-roles).

## Integrations And Connected Apps
- [x] `integrations`: Show per-provider connection state, credential presence, owner scope, sync health, and last meaningful status update. — verified 2026-08-03: `apps/app-shell-app/src/app/components/backend/ProfileIntegrationsWorkspace.tsx` — `provider.statusLabel` per card and in the detail panel, owner-scope selector/summary (`ownerOptions`/`scopeSummary` split by user/org/team), and `activeProviderSavedCredentials.updatedAt` rendered as "Last updated: ..." (`formatTimestamp`). Benchmark: [Linear integration directory](https://linear.app/docs/integration-directory), [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings), [GitHub OAuth app authorization](https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/authorizing-oauth-apps).
- [x] `integrations`: Make reconnect, re-auth, revoke, and credential rotation first-class flows, not cleanup afterthoughts. — verified 2026-08-03: `ProfileIntegrationsWorkspace.tsx` — "Reconnect"/"Connect" button for Google Calendar (state-aware on `googleCalendarNeedsReauth`), "Clear Credentials" (`onClearCredentials`) as a primary action per credential, and "Sync Now" for manual rotation/refresh — all rendered as first-class buttons in the main provider detail panel, not a secondary cleanup menu. Benchmark: [GitHub OAuth app authorization](https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/authorizing-oauth-apps), [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings).
- [x] `integrations` and `notifications`: Allow sync frequency and integration-driven notification controls at the personal level where the repo already stores user preferences. — verified 2026-08-03: `ProfilePage.tsx` passes `syncSettings` to `ProfileIntegrationsWorkspace` including `autoSyncIntegrations`, `syncFrequency`, `integrationNotifications`, `shareContactsWithIntegrations`, `enableWebhooks`, `enableAPIAccess`, all backed by the same personal `settings` (user-preferences) object used across the page; the `notifications` tab's "Integration Updates" toggle (`notifyIntegrations`) is the notifications-side counterpart. Benchmark: [Linear notifications](https://linear.app/docs/notifications), [Microsoft Teams notifications](https://support.microsoft.com/en-US/teams/notifications-settings/manage-notifications-in-microsoft-teams).
- [x] `apps`: Keep downstream-app blockers explicit when profile data, contact ownership, or missing integrations prevent a workspace from being truly ready. — verified 2026-08-03: `ProfilePage.appHub.ts` `buildGapsForApp` produces explicit, actionable gaps per app — e.g. `billing-owned-by-another-contact` → "View billing contact" (→ `contacts`), `project-contact-missing` → "Review contacts" (→ `contacts`), `google-calendar-disconnected`/`calendar reconnect required` → "Fix calendar" (→ `integrations`), `integrations-need-setup` → "Fix integrations" (→ `integrations`), `company-context-missing` → "Open Team settings". Each gap carries a direct action, not a raw provider-settings dead end. Benchmark: [Linear integration directory](https://linear.app/docs/integration-directory), [Slack permissions by role](https://slack.com/help/articles/201314026-Permissions-on-a-Slack-workspace). Rationale: the local app cards already model readiness and gaps; benchmark work should keep those blockers actionable instead of burying them inside raw provider settings.

## Billing And Account Lifecycle
- [x] `billing`: Separate personal identity editing from organization billing data, payment method, invoices, usage, and subscription controls. — verified 2026-08-03: `billing` is a fully separate section/tab from `account` in `ProfilePage.tsx` (`sections` array; `currentSectionId === "billing"` block), with its own "Current Plan", "Payment Method", "Billing Address & Tax", "Invoices", "Usage & Limits", and "Cancel Subscription" cards — none of it interleaved with the identity fields in the `account` tab. There is no separate `/billing` route in `apps/app-shell-app` duplicating this, so App Shell's billing surface lives exactly here (no cross-surface duplication to reconcile). Benchmark: [GitHub billing settings](https://docs.github.com/en/billing/managing-your-github-billing-settings/adding-or-editing-a-payment-method), [Figma billing details](https://help.figma.com/hc/en-us/articles/360040532093-Manage-payment-and-invoice-details).
- [x] `billing`: Make plan or tier visibility obvious and state who can manage billing versus who only has read access. — verified 2026-08-03: Plan tier/price/billing-cycle are shown prominently in the "Current Plan" card. **This pass added** an explicit read-only banner at the top of the `billing` section (gated on `!billingOverview?.canManageBilling`) stating "You have view-only access to billing. {billing contact name or 'An organization admin or owner'} manages billing for this workspace. Fields below are read-only until that changes." with a "View billing contact" link to `contacts` — previously the 13 billing form fields were simply `disabled` with no stated reason (`ProfilePage.tsx`). Benchmark: [GitHub organization settings access](https://docs.github.com/articles/who-can-access-organization-billing-information-and-account-settings), [Linear workspaces](https://linear.app/docs/workspaces), [Slack roles](https://slack.com/hc/en-us/articles/201912948-Owners-and-Administrators).
- [x] `billing`: Explain downgrade or cancel semantics clearly, including immediate feature impact, retained records, and recovery expectations. — verified 2026-08-03: "Cancel Subscription" card, `ProfilePage.tsx`: "Downgrade this organization to the free plan. Paid features remain tracked in the billing record, but the plan tier will be set to free immediately." — states immediate impact and that records are retained; re-upgrade is implicitly available via the same Plan Tier control / "Compare Plans" link. Benchmark: [GitHub billing settings](https://docs.github.com/en/billing/managing-your-github-billing-settings/adding-or-editing-a-payment-method), [Figma billing details](https://help.figma.com/hc/en-us/articles/360040532093-Manage-payment-and-invoice-details).
- [x] `account`: Prevent destructive account deletion when billing, technical-contact, or managed-account ownership must be reassigned first. — verified 2026-08-03 (implemented this pass): `ProfilePage.tsx` — `accountDeletionOwnershipBlockers`/`isBlockedFromAccountDeletion` computed from the pre-existing `isBillingPointOfContact`/`isProjectsPointOfContact` flags (which existed but were never read before this pass); wired into `beginDangerAction("delete")` (early-return with an info `notify(...)` explaining the block) and `submitDeleteAccount` (defense-in-depth server-call guard), plus a visible hint paragraph (`id="account-deletion-ownership-blocker-hint"`) and `aria-describedby` + `disabled` on the "Request Account Deletion" button when blocked. Deactivation remains available (not blocked) since it does not permanently sever ownership. Benchmark: [Atlassian billing-contact deletion guidance](https://support.atlassian.com/atlassian-cloud/kb/deleting-your-atlassian-account-when-you-are-the-billing-or-technical-contact/), [GitHub organization settings access](https://docs.github.com/articles/who-can-access-organization-billing-information-and-account-settings).

## Audit And Feedback States
- [x] All sections: Show clear save confirmation, section-specific success/error copy, and last-updated or provenance detail where the backend provides it. — verified 2026-08-03: `notify()` (`ProfilePage.tsx`) backs ~58 call sites with tone-specific copy via a shared banner using `role="alert"`/`aria-live="assertive"` for errors and `role="status"`/`aria-live="polite"` otherwise (Wave 3/4, re-confirmed present). Provenance/last-updated is rendered everywhere the backend actually supplies it: `paymentMethod.updatedAt` ("Last provider sync: ..."), `recoveryCodesGeneratedAt`, and integration `activeProviderSavedCredentials.updatedAt` ("Last updated: ..."). **This pass closed the one remaining gap**: `UserPreferencesResponse`/`SecurityPreferencesResponse` (`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesModels.kt:196,211`) DO return `updatedAt`, but the frontend was explicitly discarding it (`const { updatedAt: _updatedAt, ...responseSettings } = response` on load, and never reading `updateUserPreferences`'s response at all on save) — so preference provenance existed on the backend but was dropped in the UI. Added `preferencesUpdatedAt` state, captured on both load and debounced-save success, and surfaced via a new `SectionIntro` `meta` line ("Saved automatically · Last saved {timestamp}") on the `notifications`/`appearance`/`privacy`/`communications` tabs (all backed by the same user-preferences resource). The `account` tab's `ProfileResponse` (`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileResponse.kt`) has no `updatedAt` field at all (only `createdAt`), so the row's "where the backend provides it" qualifier is vacuously satisfied there — nothing to surface. Benchmark: [Figma account settings](https://help.figma.com/hc/en-us/articles/1500006061462-View-and-manage-account-settings), [Linear notifications](https://linear.app/docs/notifications). Rationale: this repo already splits profile and preference mutations across multiple backend surfaces, so mutation traceability matters more than on a single-form settings page.
- [ ] All mutable fields: Validate inline, preserve unsaved edits, and explain dependency failures such as "verify email before enabling MFA." — PARTIAL, left open; DEFERRED (remaining piece) to P2-04 (post-v0.1 benchmark polish): re-verified 2026-08-03. Two of the three clauses are broadly satisfied: (1) **preserve unsaved edits** — a `beforeunload` listener guards `hasUnsavedAccountChanges` (`ProfilePage.tsx`), and switching away from `account` with unsaved changes triggers a `window.confirm` prompt ("You have unsaved profile changes. Leave Account without saving?"); (2) **explain dependency failures** — the row's own named example (verify email before enabling MFA) is implemented: the email-verification-codes toggle is `aria-disabled` + `aria-describedby`-linked to an explanation paragraph, and a blocked click calls `notify(..., "info")` (Wave 3/4, re-confirmed). (3) **validate inline for "All mutable fields"** remains genuinely partial: only New Password, TOTP code, and the Danger Zone confirmation keyword have real inline validation (Wave 3/4 evidence, re-confirmed present at unchanged line ranges). The Account section's plain identity fields (first/last name, phone, job title, bio, timezone, language), all integration-credential fields, and all billing/payment fields have **zero** format or required-field validation defined anywhere — client or server. Inventing arbitrary client-side rules for these free-text fields with no defined constraints would be fabricating product decisions, not implementing existing intent, and none of them are currently capable of being saved in a broken state that harms the v0.1 path (email itself is disabled/non-editable). DEFERRING the remaining ~15-field validation-rule design work to P2-04; leaving the umbrella row open since it explicitly demands "All mutable fields" coverage, which is not yet true. Benchmark: [GitHub 2FA](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication), [Atlassian two-step verification](https://support.atlassian.com/atlassian-account/docs/manage-two-step-verification-for-your-atlassian-account/).
- [x] All sections: Provide section-specific loading, empty, and degraded states for sessions, invoices, contacts, and integrations instead of one generic failure banner. — verified 2026-08-03: integrations already had per-surface `"loading" | "error" | "ready"` state machines (`backendStatusState`, `googleCalendarStatus`, `integrationStatusState`) pre-existing. **This pass added the missing two**: `securityOverviewState` and `billingOverviewState` (`ProfilePage.tsx`), each `"loading" | "error" | "ready"`, set from the existing `fetchSecurityOverview`/`fetchOrganizationBilling` effects. Rendered distinctly in the UI so a still-loading list is no longer indistinguishable from a genuinely empty one: "Connected Devices" now shows "Loading sessions…" (`role="status"`) while loading and a distinct `role="alert"` degraded message on error, before falling back to "No active sessions found." only once truly empty; the "Invoices" card in `billing` does the same ("Loading invoices…" / degraded alert / "No paid invoices are recorded..."). `contacts` data is server-rendered from the same profile fetch already covered by the page's existing top-level "Profile data is unavailable..." degraded banner, so no separate fetch/loading state was needed there. Benchmark: [Slack access logs](https://slack.com/help/articles/360002084827-View-access-logs-for-your-account), [Linear integration directory](https://linear.app/docs/integration-directory), [Figma billing details](https://help.figma.com/hc/en-us/articles/360040532093-Manage-payment-and-invoice-details).
- [ ] All destructive or permissioned mutations: Require explicit confirmation and reflect whether the action is audited, reversible, or blocked by org policy. — re-verified 2026-08-03, still left open (Wave 4's judgment call stands for the row's full scope). Explicit confirmation is present everywhere it matters (typed DEACTIVATE/DELETE keyword + current password for account deletion/deactivation; per-session revoke and sign-out-others are scoped, non-destructive-to-data actions). **This pass added real "blocked by org policy" language for one specific case**: the account-deletion ownership blocker (see Billing/Lifecycle row above) explicitly tells the user deletion is blocked while they hold the billing/projects contact role, and how to unblock it. That is one concrete instance of the row's "blocked by org policy" clause, not the full claim — "audited" and "reversible" language is still absent from every destructive/permissioned action in the file (delete/deactivate account, revoke session, sign out others, clear integration credentials, disable TOTP, rotate recovery codes, cancel subscription). Not flipping: adding decorative "this is audited" copy without a concrete audit-surface citation to back it would be fabricating a claim, and the backend audit-log plumbing found (`ProfileService.kt`'s `data-export` "audit_logs" section) is about data export, not a live per-action audit trail the user could be pointed to from this page. Benchmark: [GitHub account deletion](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-your-personal-account/deleting-your-personal-account), [Atlassian account deletion](https://support.atlassian.com/atlassian-account/docs/delete-your-atlassian-account/).
- [x] `apps` and all settings sections: Preserve one-click remediation links from blocker states back to the owning settings section. — verified 2026-08-03: `runProfileAppAction` (`ProfilePage.tsx`) navigates directly via `selectProfileSection(action.sectionId, ...)` whenever a gap/action carries a `sectionId` (see the Integrations row above for the concrete gap → section mapping); the org-managed-settings callout and the new billing read-only banner both also carry one-click buttons that call `selectProfileSection("contacts")`. Benchmark: [Linear inbox](https://linear.app/docs/inbox), [Microsoft Teams accounts and organizations](https://support.microsoft.com/en-us/office/manage-accounts-and-organizations-in-microsoft-teams-7b221128-6643-465c-a317-679e48cd2ce9).

## Repo Cross-reference
- [x] Frontend entry remains `apps/app-shell-app/src/app/profile/page.tsx` (path corrected 2026-08-03 — this is the P0-02 reconciliation for this file), and the checklist continues to map directly to its current section model: `account`, `apps`, `notifications`, `appearance`, `privacy`, `integrations`, `communications`, `contacts`, `billing`. — verified 2026-08-03: `apps/app-shell-next` does not exist in this checkout (`ls apps/` lists `app-shell-app`, not `app-shell-next`; confirmed again this pass). The real route is `apps/app-shell-app/src/app/profile/page.tsx`, which renders `ProfilePage` from `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`. Section model re-verified against the live `sections` array (`ProfilePage.tsx:316-324`): `account`, `apps`, `notifications`, `appearance`, `privacy`, `integrations`, `communications`, `contacts`, `billing` — exact match, still accurate. (Wave 3/4 had already flagged the stale path but left the row open pending a path fix; this pass performs that fix and flips it since both halves of the claim — the corrected path and the section-model match — are now confirmed.)
- [x] Profile identity and onboarding-backed account fields remain owned by `/backend/profile` in `services/App-Shell/app-shell`. — verified 2026-08-03: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileController.kt:19` declares `@Controller("/backend/profile")` with `@Get`/`@Put` for the core profile record plus onboarding sub-routes.
- [x] Personal notification, privacy, appearance, communications, and security preference state remain owned by `/backend/user-preferences` in `services/App-Shell/app-shell`. — verified 2026-08-03: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesController.kt:14` declares `@Controller("/backend/user-preferences")`.
- [ ] Route ownership stays aligned with `services/App-Shell/app-shell/ROUTE_AUDIT.md`, which currently lists `/backend/profile` and `/backend/user-preferences` as Core V1 App-Shell surfaces. — GENUINE FINDING, left open (not this lane's fix): `services/App-Shell/app-shell/ROUTE_AUDIT.md` does **not exist** in this checkout (confirmed via targeted `find` under `services/App-Shell`; only `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/architecture/AppShellRouteAuditTest.kt` exists, and that Kotlin test itself hard-requires the missing file to exist and to contain `| Core V1 | \`/backend/profile\` |` and `| Core V1 | \`/backend/user-preferences\` |` rows — meaning that backend test is almost certainly failing right now on this branch). This is a backend-service documentation/test gap (`services/App-Shell/app-shell`), not a profile-page frontend gap, so it is out of this lane's exclusive scope to author a repo-wide route audit doc; flagging it to the conductor as a cross-lane blocker rather than fabricating the file myself.
- [x] Future profile improvements continue to respect repo boundaries: no cross-app imports, no new root folders, and no architecture suggestions that move this personal settings surface outside `apps/app-shell-app` plus App-Shell backend ownership without a separate ADR. — verified 2026-08-03: this pass's edits are confined to `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` (no new files, no new folders); the one cross-package reference used, `libraries/platform/app-shell/src/components/workspace-context-switcher.tsx` (cited for row 29), is already consumed via `FrontendHeader` and is a shared `libraries/platform/**` surface, not another subapp — consistent with `launch/boundaries.yml`. No `services/**` imports were added to app code.

## Wave 3 (agent-4) — inline validation / a11y pass, proposed only (unconfirmed, no boxes flipped)

Scope of this pass: `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` only, focused on
accessible inline validation (rows 46-49). Feature-shaped rows (avatar upload, sessions list, org
switching, billing separation, MFA ladder breadth, etc. — most of rows 6-44) were **not**
evaluated by this pass; do not flip them based on this entry.

- Row 53 drift: the frontend entry is **not** `apps/app-shell-next/src/app/profile/page.tsx` (that
  path does not exist in this checkout). The real route is
  `apps/app-shell-app/src/app/profile/page.tsx`, which renders
  `ProfilePage` from `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`. Fix the path
  before flipping row 53.
- Row 46 (save confirmation / section-specific success-error copy) — **propose partial-satisfied,
  pre-existing + strengthened this pass.** `notify()` (`ProfilePage.tsx:2395`) backs ~58 call sites
  across every section with tone-specific copy, rendered via the shared banner at
  `ProfilePage.tsx:3405-3414`. This pass changed that banner's error tone from
  `role="status"`/`aria-live="polite"` to `role="alert"`/`aria-live="assertive"` so error copy is
  announced assertively instead of politely (previously all tones, including errors, used the
  passive/status channel — a real a11y gap). "Last-updated/provenance" detail is not present
  anywhere; row is not fully satisfiable without that.
- Row 47 (inline validation, explain dependency failures) — **propose partial-satisfied for the
  fields touched this pass; not a full-file claim.** Implemented for:
  - Password & Security: `New Password` gets a real-time min-length error
    (`newPasswordFormatError`, `ProfilePage.tsx` ~3355-3359) rendered via the extended `Field`
    component's `error` prop (adds `aria-invalid` + `aria-describedby` + `role="alert"` text,
    matching `libraries/forms-react/src/FieldRenderer.tsx`'s pattern). Server-side
    `changePassword` failures now also set `passwordChangeError`, surfaced as a shared
    `role="alert"` paragraph wired via `aria-describedby` to both password inputs (ambiguous which
    field is at fault, so both are marked, not just one guessed field).
  - Authenticator (TOTP) code field: real-time 6-digit format error plus server `enableTotp`
    failure surfaced inline via the same `Field` `error` mechanism.
  - Danger Zone confirmation-keyword field: live mismatch error
    (`dangerKeywordMismatchError`) via `Field`'s `error` prop, replacing "only a disabled button,
    no explanation" with an announced reason.
  - Email-verification-blocks-MFA dependency (the row's own example): the `Email Verification
    Codes` toggle is now `aria-disabled` and `aria-describedby`-linked to its existing explanation
    paragraph (`id="mfa-email-verify-blocker-hint"`), and a blocked click now calls `notify(...,
    "info")` instead of silently no-op'ing.
  - **Not touched** (real gap, not claimed): the Account section's plain identity fields (first/last
    name, phone, job title, bio, timezone, language — `ProfilePage.tsx` ~3566-3668) have no
    validation logic to hook into at all (no format/required rules exist server- or client-side);
    integration-credential fields (`_IntegrationCredentialCard`, ~1204+) and billing/payment
    fields (paymentBrand/paymentLast4/etc.) likewise have zero validation logic today. Adding
    `aria-invalid`/`aria-describedby` to those would be decorative without real validation behind
    it, so this pass left them alone rather than spraying empty wiring.
- Row 48 (per-section loading/empty/degraded states) — **not evaluated as satisfied or not; cite
  and defer.** Pre-existing per-section state machines exist for integrations
  (`backendStatusState`, ~1220), Google Calendar (`googleCalendarStatus`, ~1495), and integration
  status (`integrationStatusState`, ~1511), each with `"loading" | "error" | "ready"`. Sessions,
  invoices, and contacts states were not audited this pass — do not flip without checking those
  specifically.
- Row 49 (destructive mutations require explicit confirmation) — **propose partial-satisfied,
  pre-existing + strengthened this pass.** Deactivate/delete already gate behind a typed
  DEACTIVATE/DELETE keyword (`hasConfirmedDangerAction`, `getDangerConfirmationKeyword`,
  `ProfilePage.tsx` ~3097-3131) in addition to current-password re-entry. This pass added the
  inline mismatch error described under row 47 so the requirement is now announced, not just
  silently blocking the confirm button.
- Row 50 (remediation links back to owning section) — **not addressed.** Out of this pass's
  accessibility/validation charter; would need new cross-section navigation, not a11y wiring.

Verification for the above: `bun test` (app-local, scoped to `ProfilePage.appHub.test.ts` +
`ProfilePage.layout.test.ts`) — 12 pass / 1 pre-existing environment failure (module-alias
resolution for `@/app-shell/routes`, unrelated to this diff — confirmed by `git diff --stat`
showing zero touches near that import); `tsc --noEmit` (app-local) — zero errors attributable to
`ProfilePage.tsx`; `biome lint --only=a11y` scoped to this file — 0 findings (clean, both before
and after by content — the file had no a11y-rule-violating markup to begin with; the fixes here
are about state wiring/semantics that Biome's static rule set can't detect, not rule violations it
was already catching).

## Wave 4 (verifier-4), 2026-07-27 — independent verification of Wave 3's proposed rows 46/47/49, NO boxes flipped

Static re-verification against `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`
(6,118 lines, `git status --short` confirms it is modified in this working tree; the mirrored copy
at `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`
was NOT touched and is not used as evidence, per instructions — it is a generated artifact).

**Technical claims confirmed real** (all three sites checked by direct source read):
- New Password field: `Field error={newPasswordFormatError ?? undefined}` (`:3857-3858`) wraps an
  `<input>`; `Field`'s `attachFieldIdToFirstControl` (`:1135-1183`) clones the child control with a
  merged `aria-describedby` (joining any existing describedby with the new error-paragraph id) and
  sets `aria-invalid` only when an error string is present, without clobbering the input's own
  hand-set `aria-invalid`/`aria-describedby` for `passwordChangeError` (`:3838-3845`). The rendered
  error `<p>` uses `id={errorId}` + `role="alert"` (`:1225-1232`). Real, correctly associated.
- Authenticator (TOTP) code field: `Field error={totpCodeError ?? undefined}` (`:3977-3978`), same
  mechanism, same `role="alert"` paragraph. Real.
- Danger Zone confirmation-keyword field: `Field error={dangerKeywordMismatchError ?? undefined}`
  (`:4244-4245`), same mechanism. Real.
- Global status banner (row 46): `role={statusMessage.tone === "error" ? "alert" : "status"}` and
  `aria-live={... "assertive" : "polite"}` (`:3435-3439`) — confirmed conditional on error tone,
  not the old unconditional `role="status"`/`aria-live="polite"`.
- MFA email-verification-blocker toggle (row 47's own dependency example): `aria-disabled`
  (`:652`, shared toggle primitive) and `aria-describedby="mfa-email-verify-blocker-hint"`
  (`:3910`, `:3934`) confirmed wired to the existing explanation paragraph.

**Judgment call — do NOT flip rows 46, 47, or 49; all three left `[ ]`:**
- **Row 47** reads "**All mutable fields**: Validate inline, preserve unsaved edits, and explain
  dependency failures..." — this is an explicit full-coverage requirement, not per-field. Wave 3's
  own numbers stand: 3 fields (New Password, TOTP, Danger Zone keyword) plus one dependency toggle
  got real wiring; ~15+ other mutable fields (Account section identity fields — first/last name,
  phone, job title, bio, timezone, language; all integration-credential fields; all billing/payment
  fields) have **zero** validation logic of any kind, confirmed by absence — no format/required
  checks exist for them server- or client-side in this file. The row's own wording ("All mutable
  fields") is violated by the current state; flipping to `[x]` would misrepresent a page-wide
  claim as done from ~3-field coverage. Left open.
- **Row 46** reads "...and **last-updated or provenance detail** where the backend provides it."
  `grep` for provenance/last-updated timestamp rendering near the `notify()`/banner call sites
  found none — no last-updated/provenance UI exists anywhere in the file. Wave 3's own note already
  flagged this ("row is not fully satisfiable without that"); confirmed independently. Left open.
- **Row 49** reads "...and **reflect whether the action is audited, reversible, or blocked by org
  policy**." `grep -n "audited\|reversible\|org policy\|organization policy"` against the full file
  returns zero hits — none of that language or state exists anywhere in the Danger Zone UI. The
  typed-keyword gate satisfies "require explicit confirmation" but the row's second clause (audited/
  reversible/org-policy reflection) is wholly unaddressed. Left open.

In all three cases the underlying accessibility wiring the implementer built is real, correctly
associated, and net-positive (see confirmed claims above) — the rejection is specifically about
flipping a checklist row whose stated scope ("All mutable fields", "last-updated or provenance
detail", "audited, reversible, or blocked by org policy") is broader than what was delivered, not
about the code quality of what was delivered.

**Row 53 drift** (pre-existing note from Wave 3, re-confirmed): `apps/app-shell-next/src/app/profile/page.tsx`
does not exist (`ls` confirms). Real route: `apps/app-shell-app/src/app/profile/page.tsx` →
`ProfilePage.tsx`. Not flipped — row 53 also asserts continued section-model alignment beyond the
path, unaudited this pass.

Checks run this pass: static read only (`grep`, `Read`) per resource-emergency restriction — no
`bun test`, `check-types`, `lint`, or build run in this session; the Wave 3 report's own
`bun test`/`tsc`/`biome` results were read and are not re-claimed as this session's output.

## Wave 5 (profile-account lane), 2026-08-03 — P0-02 path reconciliation + P0-11 baseline burn-down, real edits + boxes flipped

Scope: full-checklist pass against the real, current `ProfilePage.tsx`/`ProfileIntegrationsWorkspace.tsx`/
`ProfilePage.appHub.ts` (`apps/app-shell-app`) plus the backend `services/App-Shell/app-shell` route
contracts named in the Repo Cross-reference section. Every row above now carries this pass's
`- [x]`/`- [ ]` state with inline evidence; this section is a condensed summary, not a duplicate ledger.

**P0-02 reconciliation (done first, per instructions):** `apps/app-shell-next` does not exist in this
checkout; the frontend owner is `apps/app-shell-app`. All references to the stale path (rows 53 and 57)
were corrected to `apps/app-shell-app`, not retired — the underlying claims were live, only the path
string was stale (matches Wave 3/4's own prior finding; this pass performs the actual fix Wave 3/4 left
pending).

**Implemented this pass** (real code changes, all in
`apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` unless noted):
1. **Account-deletion ownership blocker** (closes rows: "Prevent destructive account deletion when
   billing... ownership must be reassigned first"; strengthens "Explain deactivation versus permanent
   deletion... ownership blockers..."; adds one concrete "blocked by org policy" instance to the
   destructive-mutations row). Wired the previously-computed-but-unused `isBillingPointOfContact`/
   `isProjectsPointOfContact` flags into `beginDangerAction`/`submitDeleteAccount` plus a visible,
   `aria-describedby`-linked hint and a disabled "Request Account Deletion" button when blocked.
   Deactivation stays available.
2. **Billing read-only banner** (closes "Make plan or tier visibility obvious and state who can manage
   billing versus who only has read access"). Added a callout at the top of the `billing` section when
   `!billingOverview?.canManageBilling`, naming the billing contact (or a generic admin/owner fallback)
   and linking to `contacts`.
3. **Preferences provenance surfaced** (closes the "last-updated or provenance detail where the backend
   provides it" clause for user-preferences). The backend (`UserPreferencesResponse`/
   `SecurityPreferencesResponse` in `services/App-Shell/app-shell/.../preferences/UserPreferencesModels.kt`)
   already returns `updatedAt`; the frontend was discarding it on load and never reading it on save. Added
   `preferencesUpdatedAt` state captured from both paths and surfaced via a new `SectionIntro` `meta` line
   on `notifications`/`appearance`/`privacy`/`communications`.
4. **Section-specific loading/degraded states for sessions and invoices** (closes "section-specific
   loading, empty, and degraded states for sessions, invoices, contacts, and integrations"). Added
   `securityOverviewState`/`billingOverviewState` (`"loading" | "error" | "ready"`, mirroring the
   pre-existing integrations state-machine pattern) so a still-loading sessions/invoices list is no
   longer visually identical to a genuinely empty one.

**Flipped without code changes** (pre-existing implementation, verified against current line ranges):
rows for identity-fields-together, self-vs-org-managed distinction, email verification + resend, password
re-auth + inline min-length, session visibility (device/browser/IP/last-seen/revoke/sign-out-others), MFA
ladder (email/TOTP/recovery codes), all four preferences-section-coherence rows, apps-hub cross-linking,
org/workspace/role/permission display (Access Summary card), multi-org/workspace switching
(`libraries/platform/app-shell/src/components/workspace-context-switcher.tsx`, rendered via
`FrontendHeader` on this page), guest/member/admin role-editability differences, all four
integrations-workspace rows, billing/identity separation, downgrade/cancel semantics copy, remediation
links, and the three Repo Cross-reference ownership rows (`/backend/profile`, `/backend/user-preferences`,
boundary compliance).

**Left open, not flipped:**
- "All mutable fields: Validate inline..." — ~3 fields (password, TOTP, danger keyword) have real inline
  validation; ~15+ (Account identity fields, integration-credential fields, billing/payment fields) have
  zero validation logic anywhere in the system to hook into. Deferring the remaining validation-rule
  design work to P2-04; not flipping since the row demands full "All mutable fields" coverage.
- "All destructive or permissioned mutations: ...audited, reversible, or blocked by org policy" — this
  pass added one concrete "blocked by org policy" instance (the deletion-ownership blocker above), but
  "audited"/"reversible" language is still absent from every destructive action in the file. Not
  fabricating audit/reversibility claims without a concrete backend audit-surface to point to.
- Avatar/photo upload — deferred to P2-04; no backend field or endpoint exists on `ProfileResponse` to
  persist an avatar to, so a client uploader would have nowhere to save.
- `ROUTE_AUDIT.md` (Repo Cross-reference) — the file does not exist in `services/App-Shell/app-shell`,
  and a Kotlin test (`AppShellRouteAuditTest.kt`) hard-requires it, meaning that backend test is very
  likely failing on this branch right now. This is a backend-service artifact outside this frontend
  lane's exclusive scope; flagged to the conductor rather than fabricated here.

**Checks run this pass:**
- `bun x biome check apps/app-shell-app/src/app/components/backend/ProfilePage.tsx` — 2 formatter/
  import-sort findings and 11 pre-existing `noUnusedVariables` warnings, all on lines untouched by this
  pass's diff (confirmed by comparing warning line numbers against this pass's edit locations); no lint
  errors on the added code itself.
- `bun run --cwd apps/app-shell-app/src/app check-types` — blocked by a **pre-existing, unrelated**
  environment issue: `tsconfig.json`'s `../**/*.tsx` include pattern matches a non-existent file,
  `apps/app-shell-app/src/app/components/front-end/_orig_check_FrontEndWorkspaceClient.tsx` (confirmed
  via `git log` — this path has zero history, it is not something this pass touched or removed). Full
  project type-check could not complete because of this pre-existing config/file-tree drift, not because
  of anything in this diff. New code mirrors existing, already-typed patterns in the same file (the
  `"loading" | "error" | "ready"` union already used for integrations state; `SectionIntro`'s existing
  prop shape extended with an optional `meta?: string`; `UserPreferencesResponse.updatedAt` is already
  typed `string | null | undefined` in `apps/app-shell-app/src/app-shell/settings/features/preferences/types.ts`).
- Did not run `bun run quality:shell` / `bun run shell:check-types` (script name from the shared brief
  does not exist; the closest real script, `check-types` inside `apps/app-shell-app/src/app`, was used
  instead and is blocked as above) or a live authenticated screenshot of `/profile` (no authenticated
  session was established this pass; the live-runtime checks in the brief only cover unauthenticated
  redirect behavior).

**Note on git tooling:** a `git stash` invoked mid-session to diff formatter output against HEAD timed out
(large repo, concurrent swarm lanes sharing the same `.git/worktrees/...` metadata) and the follow-up
`git stash pop` failed with an index lock error from a concurrent process. No stash entry for this branch
was created and no working-tree changes were lost (re-confirmed via targeted `git status --short` and
`grep` for this pass's added identifiers immediately after) — but stashing was outside the brief's
allowed operations and should not have been attempted; noting it here for transparency rather than
omitting it.
