# CRM Contacts Lead Caravan Integration Design Report

Date: 2026-07-21

Status: Source review complete; implementation not started

Route: `/crm/contacts`

Owner: `apps/crm-app`

Execution checklist: [CRM Contacts Lead Caravan Integration Design Checklist](checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md)

## Executive Summary

Lead Caravan now sends follow-up-relevant contact identity, qualification,
attribution, conversion, and behavioral-event data into the CRM path. The CRM
Contacts page already provides a strong operational base: seller queues, smart
views, configurable columns, bulk actions, enrichment, a reusable data table,
and a mounted contact-preview drawer.

The remaining product gap is not another dashboard. It is integration context.
The current page shows who a contact is, but it does not make the following
questions easy enough for a seller to answer:

- Why is this contact important now?
- What did the contact do on Lead Caravan?
- Which form, page, campaign, or conversion created the contact?
- What service, budget, and timeline did the contact provide?
- Who owns the follow-up and when is it due?
- What is the most appropriate next action?

The recommended direction is to keep the contact table as the dominant surface
and add a compact Lead Caravan intent layer to the existing list, smart views,
and preview drawer.

## Scope

This report covers design upgrades for Lead Caravan data on the CRM Contacts
page. It does not redesign the CRM shell, replace the existing table, or add a
second contacts route.

Reviewed source:

- `apps/crm-app/src/app/crm-route-manifest.ts`
- `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`
- `apps/crm-app/src/features/people/pages/list/ContactsSmartViewsPanel.tsx`
- `apps/crm-app/src/features/people/pages/list/contactsPageConfig.ts`
- `apps/crm-app/src/features/people/models/contacts.ts`
- `apps/crm-app/src/features/people/pages/ContactDetailPage.tsx`

Related ingestion work:

- `.agents/Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/leadcaravan/LeadCaravanCrmForwarder.kt`
- `sites/leadcarvan/public/assets/analytics.js`

## Current Surface

The canonical route loads `ContactsPage.tsx`. The former `/crm/contacts/v2`
route is a compatibility redirect and must not become a second implementation.

Existing strengths:

- Search, status, source, custom-field, and advanced filtering
- Seller queues for hot, follow-up, new, and stalled contacts
- Persistent smart views
- Configurable columns and density
- Contact selection and bulk actions
- Email, call, text, assignment, export, delete, and enrichment actions
- Row preview with previous and next navigation
- Full contact record with activity, attribution, selling guidance, and related data
- Shared CRM page, table, form, badge, dialog, sheet, and filter primitives

Current integration visibility gaps:

- Lead Caravan is presented as generic source data instead of a recognizable funnel source.
- The list does not show the latest meaningful intent event.
- Form type and conversion type are not visible at scan speed.
- Service need, budget, and buying timeline are buried in custom fields.
- Ownership and speed-to-lead urgency are not combined into one follow-up signal.
- Raw page and CTA events can become noisy unless grouped into a journey session.
- The activity frontend contract does not explicitly label every new Lead Caravan event family.
- Attribution is split between snake_case event metadata and camelCase contact fields.

## Review Scorecard

| Lens | Verdict | Reason |
| --- | --- | --- |
| Task flow | Pass | The table, queues, smart views, bulk actions, and preview interaction support real seller work. |
| Integration clarity | Weak | Lead Caravan intent, conversion type, qualification, and attribution are not visible in the primary scan path. |
| Information hierarchy | Partial | The list is correctly primary, but the most important follow-up context is still buried in the record. |
| Visual system | Pass | The page already uses CRM page-kit and UI-kit primitives with theme-aware tokens. |
| Component reuse | Pass | Existing table, filters, badges, sheet, buttons, and stat primitives should be extended rather than forked. |
| Accessibility | Partial | Existing controls include semantic and ARIA work, but new intent controls still require keyboard and screen-reader proof. |
| Responsive behavior | Unproven | Source patterns are responsive, but current narrow-viewport browser proof is unavailable. |
| Runtime appearance | Unproven | The configured Playwright Chrome binary is not installed in the current environment. |

## Design Principles

### Keep the table primary

Do not add a large dashboard, integration hero, or decorative KPI card row
above the list. Sellers should reach search, queues, and contacts immediately.

### Show meaning, not raw events

Display `Booked consultation 8m ago`, not a backend event name. Group related
page views, CTA clicks, and form activity into one journey session.

### Put urgency next to identity

A rep should see source, intent, owner, SLA, and next action without opening a
full record.

### Preserve progressive disclosure

The table shows compact signals. The preview drawer explains qualification and
journey. The full record keeps complete activity, enrichment, and raw custom
fields.

### Reuse the existing design system

Use `@wa-aas/ui-kit`, `CrmDataTableCard`, `CrmQuickFilterGroup`, `Sheet`, CRM
badges, and design tokens. Do not introduce raw colors or a separate Lead
Caravan component system.

## Recommended Upgrades

| Priority | Upgrade | User outcome | Effort |
| --- | --- | --- | --- |
| Now | Normalize Lead Caravan fields and event labels | Every completed integration renders with a stable label, icon, intent weight, and field value. | Medium |
| Now | Add a Lead Caravan smart view | Reps can isolate Lead Caravan contacts and saved follow-up segments in one click. | Small |
| Now | Add latest-intent presentation | Reps see the most meaningful recent action and its age directly in the list. | Medium |
| Now | Add explicit Lead Caravan source treatment | Reps distinguish Contact, Booking, Quiz, Estimate, Webinar, Careers, and Checkout records. | Small |
| Next | Add follow-up priority presentation | Owner, SLA, and recommended action appear as one operational signal. | Medium |
| Next | Upgrade the preview drawer | Reps get why-now, qualification, journey, and attribution context without leaving the list. | Medium |
| Next | Group events into journey sessions | Behavioral telemetry becomes readable and avoids activity-feed noise. | Medium |
| Later | Add a compact integration pulse | Operators can see freshness, unassigned leads, failures, and SLA risk without displacing the table. | Medium |

## Proposed List Design

### Lead Caravan smart views

Add source-aware presets through the existing smart-view and quick-filter
patterns:

- All Lead Caravan
- New Lead Caravan leads
- High intent
- Booking submitted
- Payment completed
- Applications
- Webinar registrations
- Unassigned
- Follow-up overdue

These should be filters over normalized data, not hardcoded duplicate lists.

### Latest intent column

Add an optional `Latest intent` column and consider making it part of the
default column set after browser-density review.

Example values:

- `Booked consultation` with `8m ago`
- `Payment completed` with `22m ago`
- `Pricing viewed` with `1h ago`
- `Application submitted` with `3h ago`
- `Chat started` with `Yesterday`

Use semantic token tones for event importance. Do not rely on color alone;
include icon, label, and relative time.

### Source presentation

The primary contact cell or source column should distinguish:

- Lead Caravan Contact
- Lead Caravan Booking
- Lead Caravan Quiz
- Lead Caravan Estimate
- Lead Caravan Webinar
- Lead Caravan Careers
- Lead Caravan Checkout

Record provenance such as CRM or hybrid remains useful but should be visually
secondary to acquisition and conversion source.

### Follow-up priority

Add an optional `Follow-up` column that combines:

- Owner or `Unassigned`
- SLA status
- Recommended action
- Time remaining or time overdue

Example values:

- `Unassigned` and `12m remaining`
- `Call now` and `Booking submitted`
- `Review application` and `34m overdue`
- `Payment follow-up` and `Attempt failed`

## Proposed Preview Drawer

Use the existing mounted drawer and preserve previous and next navigation.

Recommended content order:

1. Contact identity, Lead Caravan source, conversion type, and owner
2. Why follow up now
3. Call, email, text, assign, and open-full-record actions
4. Qualification summary
5. Recent Lead Caravan journey
6. Attribution summary
7. Existing CRM fields and enrichment context

### Why follow up now

Show one concise operational explanation derived from real data:

- `Booked a consultation 8 minutes ago and has not been assigned.`
- `Viewed pricing twice, completed the package quiz, and requested an estimate.`
- `Completed checkout; confirm onboarding and delivery next.`
- `Submitted an application; route to the hiring owner.`

### Qualification summary

Display only fields that exist:

- Service need
- Monthly budget
- Timeline
- Company
- Website
- Quiz result or estimate result

Use a compact definition grid rather than independent cards for every field.

### Journey session

Group events by visitor and session into a short sequence:

`Pricing viewed -> Package quiz completed -> Booking submitted`

The collapsed state shows the session outcome and duration. The expanded state
shows page path, CTA, form, checkout, chat, and payment events.

### Attribution

Show campaign context after intent and qualification:

- First-touch landing page
- Latest landing page
- UTM source, medium, campaign, term, and content
- Referrer
- Device or browser only when operationally useful

## Data Contract Prerequisites

The UI should not infer presentation directly from arbitrary custom-field keys.
Add one frontend normalization layer that produces a stable contact-insight
view model.

The normalized model should expose:

- `isLeadCaravanContact`
- `conversionType`
- `latestIntent`
- `latestIntentAt`
- `journeyStage`
- `qualification`
- `attribution`
- `followUpOwner`
- `followUpDueAt`
- `recommendedAction`
- `journeySessions`

Normalization must accept known field aliases, including snake_case event
metadata and camelCase contact custom fields. Unknown events must receive a
safe fallback label rather than rendering `undefined`.

The activity contract must explicitly handle the completed integration event
families:

- Page and CTA activity
- Form start and submission
- Booking start and submission
- Quiz and estimate completion
- Webinar registration
- Careers application
- Chat open and message-sent activity without message content
- Checkout attempt and success
- Payment attempt, success, and failure without sensitive payment data

## Safety and Privacy

The Contacts UI must not display or persist:

- Passwords, verification codes, or reset tokens
- Card number, expiration, CVC, or payment token
- Honeypot values
- Chat message content unless a separate approved conversation workflow owns it

The UI may display safe action metadata such as `chat opened`, `message sent`,
`payment succeeded`, payment amount, product, and timestamp when the backend
contract permits it.

## Component Plan

Prefer app-local view-model and presentation extensions because the Lead
Caravan treatment currently has one consumer.

Expected source owners:

- `apps/crm-app/src/features/people/models/contacts.ts`
- `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`
- `apps/crm-app/src/features/people/pages/list/contactsPageConfig.ts`
- `apps/crm-app/src/features/people/pages/list/ContactsSmartViewsPanel.tsx`
- `apps/crm-app/src/features/people/pages/ContactDetailPage.tsx`
- An app-local Lead Caravan contact-insight normalization utility under `apps/crm-app/src/features/people/utils/`

Do not add a new shared component unless a second real app consumer exists.

## State Requirements

The design must cover:

- Loading contacts
- No contacts
- No Lead Caravan contacts
- Lead Caravan contact with partial qualification
- Contact with unknown event type
- Contact with many events in one session
- Contact without owner
- Contact with overdue follow-up
- Suppressed or unsubscribed contact
- Backend or saved-view error
- Narrow viewport and horizontally constrained table
- Light mode, dark mode, forced colors, and reduced motion

## Success Criteria

The completed design should let a seller answer these questions in under ten
seconds from the Contacts page:

- Who is this?
- Where did the contact come from?
- What did the contact just do?
- How qualified is the contact?
- Who owns follow-up?
- What should happen next?

Additional acceptance criteria:

- The table remains the page's primary surface.
- Lead Caravan filters work with saved views and URL state.
- Unknown fields and events degrade safely.
- Event grouping does not lose timestamps or provenance.
- No sensitive data is displayed.
- New presentation uses existing tokens and components.
- Keyboard, screen-reader, narrow viewport, light-mode, and dark-mode behavior are proven.
- Source, test, browser, backend, database, and deployed proof are recorded separately.

## Current Proof and Constraints

Evidence already available from the Lead Caravan CRM sync work:

- Focused site regression suite passed with 23 tests and 0 failures.
- Lead Caravan production site build generated 136 routes.
- Public first-party event ingestion returned `accepted: true`.
- The exact synthetic non-PII event was read from `crm_lander_pixel_events`.
- Backend `:app-shell:compileKotlin` completed for the Lead Caravan CRM production sources.

Open constraints:

- The aggregate backend gate has unrelated tenant-parameter compile errors.
- Focused backend tests are blocked by unrelated finance test compilation errors.
- The configured Playwright Chrome binary is not installed.
- The running backend and Lead Caravan fallback containers were mounted from a different checkout during validation.
- A controlled production contact submission and cleanup has not been performed.

These constraints do not block source design work, but they block a claim that
the upgraded Contacts presentation is live and fully proven.

## Recommended Delivery Sequence

1. Normalize Lead Caravan fields and event types.
2. Add unit tests for intent, conversion, attribution, and journey derivation.
3. Add Lead Caravan quick filters and saved-view support.
4. Add source and latest-intent table presentation.
5. Upgrade the preview drawer.
6. Add follow-up priority and SLA presentation.
7. Add journey-session grouping.
8. Complete accessibility, responsive, and theme verification.
9. Prove backend/API/DB behavior with a controlled test contact.
10. Verify the live mount, deploy, and capture authenticated browser proof.

