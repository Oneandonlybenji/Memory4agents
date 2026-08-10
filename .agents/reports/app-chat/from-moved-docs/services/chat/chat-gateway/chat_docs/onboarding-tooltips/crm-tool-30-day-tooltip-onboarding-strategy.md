# CRM Tool 30-Day Tooltip Onboarding Strategy

App: `apps/crm-app`  
Primary job: help teams build reliable customer records, manage pipeline, segment audiences, automate follow-up, and keep compliance-sensitive workflows organized.

## Tooltip Rules

- Start with record quality before automation.
- Show pipeline and growth prompts only after the user has at least one useful contact, company, account, or deal surface.
- Every tooltip event should include `tooltip_id`, `tooltip_day`, `record_type`, `route_group`, `conversion_stage`, and `optimization_goal`.

## 30-Day Cadence

| Day | Tooltip Moment | Tooltip Copy | CTA | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | Dashboard | Start by opening the record type your team works from most often. | Choose records | Record list viewed |
| 2 | Contacts | Add or verify contact basics before creating campaigns. | Review contact | Contact saved |
| 3 | Companies | Link contacts to companies so account-level history stays intact. | Link company | Company association |
| 4 | Accounts/properties | Use accounts, properties, devices, or vehicles only when they represent real operating objects. | Add asset context | Object linked |
| 5 | Pipeline | Create one clean opportunity with owner, stage, and expected value. | Add deal | Deal created |
| 6 | Campaigns | Connect campaigns to source and audience so attribution does not become manual later. | Review campaign | Campaign viewed |
| 7 | Activity | Use activity history to decide the next best follow-up instead of guessing. | Open activity | Activity viewed |
| 8 | Lists | Put contacts in a list only when they share an action plan. | Create list | List created |
| 9 | Segments | Build dynamic segments for audiences that change over time. | Create segment | Segment created |
| 10 | Tags | Keep tags short and operational; avoid duplicate labels for the same idea. | Add tag | Tag applied |
| 11 | Suppression | Add suppression rules before launching outbound workflows. | Review suppression | Suppression saved |
| 12 | Forms & surveys | Use forms to capture structured data directly into records. | Review form | Form viewed |
| 13 | Calendars | Connect scheduling to contacts so meetings become CRM activity automatically. | Review calendar | Calendar viewed |
| 14 | Automations | Start with one automation that removes a repeated handoff. | Create automation | Automation created |
| 15 | Payment links | Use payment links when the next step is commitment, not just interest. | Create link | Payment link created |
| 16 | Documents | Attach contracts and signed files to the account or deal they support. | Open documents | Document viewed |
| 17 | Lead magnets | Connect lead magnets to segments before pushing traffic to them. | Review lead magnet | Lead magnet viewed |
| 18 | Training/scripts | Add talk tracks where reps actually decide what to say next. | Open training | Training viewed |
| 19 | Decks | Keep pitch decks attached to the audience or stage where they are used. | Open deck | Deck viewed |
| 20 | Legal contracts | Use contract builder for repeatable terms; use preview for stakeholder review. | Review contract | Contract viewed |
| 21 | Compliance | Check consent, suppression, and policy context before scaling outreach. | Review compliance | Compliance viewed |
| 22 | Data enrichment | Enrich only records with a known next action so credits and attention stay focused. | Enrich records | Enrichment run |
| 23 | Research | Use company and competitor research to improve segmentation and positioning. | Open research | Research viewed |
| 24 | Manager analytics | Compare owner activity, pipeline value, and follow-up aging together. | View analytics | Analytics viewed |
| 25 | AI review | Use AI review as a second pass, not as the only source of truth. | Run review | Review generated |
| 26 | Notifications | Tune notifications around stale deals, new leads, and blocked workflows. | Review alerts | Alert saved |
| 27 | Settings | Standardize CRM preferences before adding more team members. | Open settings | Settings saved |
| 28 | Entity registry | Check entity readiness before adding custom record types or panels. | Review registry | Registry viewed |
| 29 | Weekly cleanup | Merge duplicates, remove stale tags, and close dead opportunities. | Clean records | Cleanup action |
| 30 | Operating habit | Pick one CRM review rhythm: daily leads, weekly pipeline, or monthly account health. | Set routine | Repeat review |

## Retention Logic

- If the user creates records but no pipeline action, move tips toward deals and activity history.
- If the user visits automation before suppression, show consent and suppression education first.
- If the user views analytics without enough data, route them back to record quality and owner assignment.
