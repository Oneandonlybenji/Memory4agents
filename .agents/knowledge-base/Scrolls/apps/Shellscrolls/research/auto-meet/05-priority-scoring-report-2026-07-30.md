# Auto-Meet Feature Research 05 - Priority Scoring

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [05-priority-scoring-checklist-2026-07-30.md](../../checklists/tools/auto-meet/05-priority-scoring-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet already ranks prospects by route proximity, public signals, contact-path confidence, and CRM relationship counts. The CRM app's in-person appointment planner scores contact candidates from lead score, engagement score, company relationship strength, reachable channels, address presence, and CRM location match.

The missing product feature is a first-class, explainable scoring model that blends CRM business value with travel reality.

## Research Notes

Auto-Meet scoring should remain deterministic and auditable. A black-box score would make it hard for reps to trust why a location was suggested, and hard for operators to tune the field workflow. The score should be decomposed into visible reasons and tunable weights.

Distance or travel time should not dominate until geocoding is proven. Until then, location status, relationship counts, deal stage/value, stale follow-up age, contactability, and open opportunity signals can create useful ordering.

## Recommendation

Create an `AutoMeetPriorityScore` model with components: CRM value, urgency, relationship strength, contactability, route fit, data confidence, and risk/blocker penalty. Store versioned weights in a config or contract fixture so tests can prove changes.

The UI should show the total score and top three reasons. Advanced details can show component values for audit/debug without crowding the route list.

## Proof Gates

- Source/test proof: scoring is deterministic, bounded, and explains every high-priority result.
- Data proof: missing geocode/contact/deal data lowers confidence without hiding the row.
- UI proof: top reasons are visible and fit within compact prospect cards.
- Product proof: default weights are documented and can be tuned without code archaeology.

## Sources

- Repo Auto-Meet ranking logic: `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeet.logic.ts`
- Repo CRM in-person planner scoring: `apps/crm-app/src/features/growth/services/in-person-appointment-planner.ts`

