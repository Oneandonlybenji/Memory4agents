# Auto-Meet Feature Research 04 - Contact Matching

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [04-contact-matching-checklist-2026-07-30.md](../../checklists/tools/auto-meet/04-contact-matching-checklist-2026-07-30.md)

## Current Baseline

CRM location rows can include `contacts`, `clients`, `companies`, `properties`, and linked-count fields. Auto-Meet currently creates a single CRM-location contact path whose action is "Review CRM location links" and whose outreach requires consent. That is intentionally conservative but not yet useful enough for field sellers.

The CRM app has an in-person appointment planner that can match contacts to locations from contact custom fields, company summaries, location ids, company addresses, and CRM location records. That gives Auto-Meet a local pattern for converting CRM relationships into route-ready meeting candidates.

## Research Notes

Good contact matching should be explainable. A rep needs to know why a person is suggested: direct location contact, company relationship, recent activity, deal owner, property relationship, or fallback public research. Consent and suppression state must outrank convenience.

Contact matching should also separate "best person to meet" from "best channel to use". A location may have a useful account owner but no compliant direct outreach channel.

## Recommendation

Create a shared matcher that accepts one CRM location plus optional CRM contacts, companies, deals, properties, activities, and suppression state. Return ranked candidate contacts with reason codes, confidence, channel availability, consent/suppression blockers, and CRM refs.

Auto-Meet should start with relationship-backed matching before public enrichment. Suggested order: direct location contacts, client-linked contacts, open-deal owner/contact, company contacts, property contacts, then public research queue.

## Proof Gates

- Contract proof: matcher output includes reasons, confidence, blockers, and CRM refs.
- Source/test proof: direct CRM links outrank fuzzy/public matches; suppressed contacts are blocked.
- Browser proof: each suggested contact shows why it was selected and whether it is safe to outreach.
- CRM proof: contact detail links resolve to the correct CRM routes.

## Sources

- Repo CRM location contract: `apps/app-shell-app/contracts/crm/src/data-models.ts`
- Repo CRM in-person planner: `apps/crm-app/src/features/growth/services/in-person-appointment-planner.ts`

