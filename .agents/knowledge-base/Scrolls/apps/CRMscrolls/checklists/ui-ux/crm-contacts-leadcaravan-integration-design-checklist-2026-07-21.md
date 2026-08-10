# CRM Contacts Lead Caravan Integration Design Checklist

Date: 2026-07-21

Status: Open

Route: `/crm/contacts`

Owner: `apps/crm-app`

Source report: [CRM Contacts Lead Caravan Integration Design Report](../../crm-contacts-leadcaravan-integration-design-report-2026-07-21.md)

## Goal

Make Lead Caravan contacts immediately actionable from the CRM Contacts page by
surfacing source, latest intent, qualification, ownership, SLA, journey, and
attribution through the existing table, smart-view, and preview-drawer patterns.

## Completion Standard

This checklist is complete only when source, focused tests, accessibility,
responsive browser behavior, backend/API behavior, database persistence, and
deployed runtime provenance have been proven in their own lanes.

## 0. Planning and Ownership

- [x] Confirm `/crm/contacts` is owned by `apps/crm-app` and loads `ContactsPage.tsx`.
- [x] Confirm `/crm/contacts/v2` is a compatibility redirect, not a second implementation target.
- [x] Create and link the source design report.
- [x] Reuse the existing CRM table, smart-view, filter, badge, sheet, button, and token systems.
- [ ] Confirm the exact implementation file set before editing.
- [ ] Record any newly discovered backend or frontend contract blocker in this checklist before widening scope.

## 1. Normalize Lead Caravan Contact Data

- [ ] Inventory the exact Lead Caravan contact custom-field keys emitted by inquiry, booking, quiz, estimate, webinar, careers, checkout, and payment flows.
- [ ] Inventory the exact Lead Caravan activity types emitted by first-party pixel tracking and direct CRM forwarding.
- [ ] Define a typed frontend Lead Caravan contact-insight model.
- [x] Add a single app-local normalization helper under `apps/crm-app/src/features/people/utils/`.
- [ ] Normalize snake_case event metadata and camelCase contact-field aliases.
- [ ] Normalize service need, monthly budget, timeline, company, website, source path, and UTM attribution.
- [ ] Normalize conversion types for Contact, Booking, Quiz, Estimate, Webinar, Careers, and Checkout.
- [x] Normalize latest meaningful intent and latest-intent timestamp.
- [x] Normalize follow-up owner, due time, SLA state, and recommended action.
- [ ] Group visitor and session events into deterministic journey sessions.
- [x] Give unknown fields and activity types a safe fallback label.
- [x] Ensure normalization never exposes auth secrets, card data, payment tokens, honeypots, or chat message content.

## 2. Extend the Frontend Activity Contract

- [x] Add explicit labels for page, CTA, form, booking, quiz, estimate, webinar, careers, chat, checkout, and payment activity families.
- [ ] Add an icon and semantic token tone for each supported activity family.
- [ ] Preserve existing generic lander and pixel event compatibility.
- [x] Ensure activity distribution and timeline code cannot render an undefined label.
- [ ] Ensure payment failure and success are visually distinct without relying on color alone.
- [ ] Ensure chat activity shows action metadata only, not message content.
- [x] Add focused tests for known, unknown, and malformed activity events.

Evidence (2026-08-01): `bun test apps/crm-app/src/features/people/utils/leadcaravan-contact-insights.test.ts apps/crm-app/src/features/people/pages/list/contacts-leadcaravan-list.test.ts` passed 13 tests with 48 assertions and 0 failures. The focused source/unit cases cover the centralized app-local helper, all eleven named families, meaningful-intent timestamp selection, owner/due/SLA/action derivation, safe unknown and malformed fallbacks, sensitive and chat-content exclusion, and non-empty distribution/timeline labels. Browser, API, database, accessibility, lint, typecheck, and deployment proof remain separate and open.

## 3. Add Lead Caravan Smart Views

- [ ] Add an `All Lead Caravan` source preset.
- [ ] Add a `New Lead Caravan leads` preset.
- [ ] Add a `High intent` preset.
- [ ] Add a `Booking submitted` preset.
- [ ] Add a `Payment completed` preset.
- [ ] Add an `Applications` preset.
- [ ] Add a `Webinar registrations` preset.
- [ ] Add an `Unassigned` preset.
- [ ] Add a `Follow-up overdue` preset.
- [ ] Make presets compose with search, status, source, tags, custom fields, and advanced filters.
- [ ] Preserve active filters in URL state.
- [ ] Support saving, updating, and deleting Lead Caravan views through the existing saved-view flow.
- [ ] Show human-readable Lead Caravan filter chips in `ContactsSmartViewsPanel`.
- [ ] Add empty and error states for unavailable saved-view synchronization.

## 4. Upgrade the Contacts Table

- [ ] Add a Lead Caravan conversion-source treatment using an existing badge primitive.
- [ ] Keep CRM or hybrid record provenance visually secondary to acquisition source.
- [ ] Add an optional `Latest intent` column.
- [ ] Show intent icon, human-readable label, and relative time.
- [ ] Add an optional `Follow-up` column.
- [ ] Show owner or `Unassigned`, SLA state, recommended action, and due or overdue time.
- [ ] Decide whether `Latest intent` belongs in the default column set after density review.
- [ ] Keep custom qualification fields available through existing configurable-column behavior.
- [ ] Preserve sorting, selection, bulk actions, pagination, and row preview behavior.
- [ ] Preserve active-row highlighting and previous or next preview navigation.
- [ ] Define mobile-hidden columns based on task importance rather than implementation convenience.
- [ ] Ensure the narrow view still exposes identity, latest intent, owner, and primary action.

## 5. Upgrade the Contact Preview Drawer

- [ ] Preserve the existing mounted `Sheet` implementation and close or reopen transition behavior.
- [ ] Preserve previous and next contact navigation.
- [ ] Add Lead Caravan source and conversion type beside contact identity.
- [ ] Add owner and follow-up SLA near the drawer header.
- [ ] Add a concise `Why follow up now` section derived from real contact data.
- [ ] Keep call, email, text, assign, edit, and open-full-record actions easy to reach.
- [ ] Add a compact qualification grid for service need, budget, timeline, company, website, and result data.
- [ ] Omit empty qualification fields instead of rendering placeholder cards.
- [ ] Add a recent Lead Caravan journey section.
- [ ] Collapse related page, CTA, and form activity into journey sessions.
- [ ] Allow a journey session to expand without navigating away from the contact list.
- [ ] Add a compact attribution section for landing page, referrer, and UTMs.
- [ ] Keep complete custom fields and enrichment available through progressive disclosure.
- [ ] Keep suppressed or unsubscribed state prominent before outreach actions.

## 6. Maintain Full Contact Detail Parity

- [ ] Reuse the same normalization helper in `ContactDetailPage.tsx`.
- [ ] Ensure full-detail activity labels match preview-drawer labels.
- [ ] Ensure attribution accepts the same aliases as the list and drawer.
- [ ] Ensure Lead Caravan event metadata chips retain timestamps and provenance.
- [ ] Add clear treatments for lead, applicant, webinar registrant, and buyer journeys.
- [ ] Avoid duplicating qualification or attribution logic between list and detail components.

## 7. Add a Compact Integration Pulse

- [ ] Confirm the backend exposes trustworthy freshness and failure data before designing the pulse.
- [ ] Show the latest accepted Lead Caravan event time.
- [ ] Show the count of unassigned Lead Caravan contacts.
- [ ] Show the count of follow-up SLA breaches.
- [ ] Show ingestion or submission failure state only when backed by real operational data.
- [ ] Place the pulse near existing filters or status metadata without displacing the contact table.
- [ ] Provide a useful partial-data state when operational metrics are unavailable.

## 8. Copy and Information Design

- [ ] Use seller-facing labels instead of backend event names.
- [ ] Use concise intent copy such as `Booked consultation` or `Payment completed`.
- [ ] Keep `Why follow up now` to one operational sentence.
- [ ] Avoid claiming a contact is qualified when required qualification data is missing.
- [ ] Avoid implying an event is recent when its timestamp is invalid or absent.
- [ ] Use consistent source, conversion, journey, and follow-up terminology across list, drawer, and detail.

## 9. Components and Tokens

- [ ] Use `@wa-aas/ui-kit` rather than the legacy `@wa-aas/ui` shim.
- [ ] Reuse `CrmDataTableCard`, `CrmQuickFilterGroup`, CRM badges, and `Sheet`.
- [ ] Keep Lead Caravan-specific composition app-local unless a second real consumer exists.
- [ ] Do not hand-roll a second table, dialog, dropdown, sheet, or button.
- [ ] Use existing design tokens for color, spacing, radius, typography, and focus treatment.
- [ ] Do not introduce raw hex colors or duplicate token values.
- [ ] Use icon, text, and structure in addition to color for intent and SLA state.

## 10. State Coverage

- [ ] Verify loading contacts.
- [ ] Verify no contacts.
- [ ] Verify no Lead Caravan contacts.
- [ ] Verify partial qualification data.
- [ ] Verify an unknown activity type.
- [ ] Verify a contact with many events in one session.
- [ ] Verify an unassigned contact.
- [ ] Verify an overdue follow-up.
- [ ] Verify a suppressed or unsubscribed contact.
- [ ] Verify saved-view API failure.
- [ ] Verify backend data error and refresh behavior.

## 11. Accessibility and Responsive Proof

- [ ] Verify keyboard access to quick filters, columns, table rows, bulk actions, and drawer controls.
- [ ] Verify focus enters the drawer and returns to the originating row.
- [ ] Verify previous and next navigation has accessible names and live-region feedback.
- [ ] Verify intent, source, and SLA states are understandable without color.
- [ ] Verify screen-reader labels for icon-only controls.
- [ ] Verify light mode.
- [ ] Verify dark mode.
- [ ] Verify forced-colors mode.
- [ ] Verify reduced-motion behavior.
- [ ] Verify a narrow mobile viewport.
- [ ] Verify long names, campaigns, URLs, and qualification values do not break layout.

## 12. Focused Source and Test Proof

- [ ] Add unit tests for field alias normalization.
- [ ] Add unit tests for conversion-type derivation.
- [ ] Add unit tests for latest-intent selection.
- [ ] Add unit tests for journey-session grouping and event ordering.
- [ ] Add unit tests for follow-up SLA derivation.
- [ ] Add unit tests for unknown and malformed data fallbacks.
- [ ] Extend the CRM UX contract test for the Lead Caravan view, columns, and drawer sections.
- [ ] Run the smallest focused contact-list and normalization test set.
- [ ] Run CRM type checking and distinguish touched-file failures from unrelated repository failures.
- [ ] Run CRM lint on touched files.
- [ ] Run design-token and style-contract checks for touched presentation code.
- [ ] Record exact commands and results in this checklist.

## 13. Backend, API, and Database Proof

- [ ] Confirm all required custom fields reach the authenticated CRM contact payload.
- [ ] Confirm all supported activity types reach the authenticated CRM contact payload.
- [ ] Confirm identity stitching attaches anonymous Lead Caravan events to the correct contact.
- [ ] Confirm duplicate submissions update the intended contact rather than creating duplicates.
- [ ] Confirm form submissions and activities retain organization and workspace scope.
- [ ] Confirm careers and payment activities appear without sensitive data.
- [ ] Run a controlled non-customer test contact through representative Lead Caravan flows.
- [ ] Read the exact contact, form-submission, and activity rows back from Postgres.
- [ ] Clean up only the exact controlled test records after approval.
- [ ] Record API and database proof separately from frontend source proof.

## 14. Browser and Runtime Proof

- [ ] Install or provide an approved Playwright-compatible browser.
- [ ] Prove authenticated `/crm/contacts` renders from the intended checkout.
- [ ] Capture desktop light-mode evidence.
- [ ] Capture desktop dark-mode evidence.
- [ ] Capture narrow-viewport evidence.
- [ ] Exercise Lead Caravan quick filters and saved views.
- [ ] Open a Lead Caravan contact and exercise drawer navigation.
- [ ] Confirm qualification, journey, attribution, owner, and SLA display correctly.
- [ ] Confirm loading, empty, error, and partial-data states render correctly.
- [ ] Record browser console and network failures separately from visual findings.

## 15. Deployment and Live Proof

- [ ] Confirm Docker mount provenance before building or restarting CRM services.
- [ ] Resolve or isolate unrelated backend and finance test compilation blockers.
- [ ] Build the CRM artifact from the intended checkout.
- [ ] Deploy without replacing a healthy artifact with an unproven candidate.
- [ ] Confirm public authentication redirects remain healthy.
- [ ] Confirm authenticated Contacts assets are current and hydrated.
- [ ] Confirm a new controlled Lead Caravan contact appears in the deployed Contacts page.
- [ ] Confirm the team can identify source, intent, qualification, owner, and next action from the deployed page.
- [ ] Record rollback instructions and the deployed artifact provenance.

## Final Acceptance

- [ ] A seller can identify who the contact is in under ten seconds.
- [ ] A seller can identify where the contact came from in under ten seconds.
- [ ] A seller can identify the latest meaningful intent in under ten seconds.
- [ ] A seller can identify qualification and timing in under ten seconds.
- [ ] A seller can identify ownership and follow-up urgency in under ten seconds.
- [ ] A seller can take the recommended next action without leaving the list when appropriate.
- [ ] The contact table remains the primary page surface.
- [ ] No sensitive auth, payment, honeypot, or chat-content data is displayed.
- [ ] Source, tests, browser, backend, database, and deployed proof are all recorded.
- [ ] The source report is updated with final implementation and proof status.
