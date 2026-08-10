# Auto-Meet Feature Research 07 - Consent and Compliance Checks

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [07-consent-compliance-checks-checklist-2026-07-30.md](../../checklists/tools/auto-meet/07-consent-compliance-checks-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet marks contact paths as consent-required and the UI labels them "Confirm before outreach." The CRM schema includes `crm_suppressed_contacts`, and CRM sales-outreach code already blocks suppressed or uncontactable contacts before action planning.

The current tool does not yet read suppression/consent state directly, so it cannot prove a phone, SMS, email, or social outreach path is safe.

## Research Notes

Messaging providers treat consent as a gating requirement, not a UI hint. Twilio's public help center states opt-in/user consent is required when sending messages through its messaging channels, and Twilio's messaging policy requires honoring opt-out. This matters even if Auto-Meet only drafts outreach at first: the UI must avoid training users to treat unsafe channels as ready.

Browser geolocation consent is separate from contact outreach consent. Auto-Meet needs both: permission to use the rep's current position and verified permission/state for contacting prospects.

## Recommendation

Create a consent gate model per channel: `allowed`, `review_required`, `blocked`, or `unknown`. The gate should include the reason, source, last verified timestamp, and next allowed action. Suppression must block outreach drafts that imply sending. Unknown consent can still allow in-person notes or a research task.

## Proof Gates

- Contract proof: contact path output carries channel consent/suppression state.
- Data proof: suppressed contacts from CRM are blocked in Auto-Meet.
- UI proof: blocked channels cannot be staged as send-ready outreach.
- Compliance proof: SMS/email copy and send paths require opt-in or an explicit review workflow before provider sends.

## Sources

- Twilio opt-in help article: https://help.twilio.com/articles/4407178252955-Do-I-need-to-get-opt-in-user-consent-to-send-messages-with-Programmable-Messaging-
- Twilio Messaging Policy: https://www.twilio.com/en-us/legal/messaging-policy
- MDN Geolocation API: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API

