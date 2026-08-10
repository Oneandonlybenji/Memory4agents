# Auto-Meet Feature Research 08 - One-Click Outreach Drafts

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [08-one-click-outreach-drafts-checklist-2026-07-30.md](../../checklists/tools/auto-meet/08-one-click-outreach-drafts-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet creates contact paths with labels, confidence, notes, and an opening hook. It does not generate SMS/email/call scripts, and it does not send anything.

CRM sales-outreach code already has review-first ideas: it evaluates active channels, blocks uncontactable contacts, queues contextual engagement, and includes an explicit reminder to respect suppression, consent, platform rules, and no-interest signals.

## Research Notes

Outreach drafts should be convenience artifacts, not provider actions. One-click should mean "create a reviewed draft from the current CRM context," not "send a message." The safety boundary is especially important because Auto-Meet is mobile and field-facing: users may be moving quickly, on poor networks, or interacting with incomplete CRM data.

Draft quality depends on source transparency. The generated draft should cite which CRM fields shaped it: location name, relationship reason, contact role, last activity, deal stage, route context, and user notes.

## Recommendation

Add a draft factory that returns channel-specific drafts with source refs, blocked-field warnings, and review status. Start with call script and email/SMS draft text in local UI state or CRM draft records. Provider send execution should stay blocked until consent gates, approvals, and provider contracts are proven.

## Proof Gates

- Source/test proof: drafts are deterministic for fixed CRM context and redact missing/unsafe fields.
- Consent proof: blocked/unknown channels cannot create send-ready drafts.
- UI proof: users can edit, discard, or approve draft text before any write/send.
- CRM proof: approved drafts can be linked to the contact/location without provider send claims.

## Sources

- Repo CRM sales outreach service: `apps/crm-app/src/features/sales-outreach/social-outreach-service.ts`
- Twilio Messaging Policy: https://www.twilio.com/en-us/legal/messaging-policy

