# Chat App 30-Day Tooltip Onboarding Strategy

App: `apps/chat-app`  
Primary job: help teams triage conversations, keep customer context visible, respond faster, and connect chat activity to revenue workflows.

## Tooltip Rules

- Prioritize tooltips near the inbox, composer, contact context, owner assignment, and follow-up actions.
- Suppress tips while the user is actively typing, recording, or placing a call.
- Every tooltip event should include `tooltip_id`, `tooltip_day`, `conversation_state`, `channel_id`, `owner_status`, and `optimization_goal`.

## 30-Day Cadence

| Day | Tooltip Moment | Tooltip Copy | CTA | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | First inbox view | Start with the newest unassigned conversation so nothing slips before ownership is clear. | Open unassigned | Conversation opened |
| 2 | Sidebar list | Use inbox filters to separate urgent customer messages from general team chatter. | Apply filter | Filter used |
| 3 | Composer focus | Keep replies short first, then add context from the customer panel before sending. | Draft reply | Message drafted |
| 4 | Contact context panel | Link the conversation to a CRM record so future replies carry customer history. | Link contact | CRM link created |
| 5 | Owner assignment | Assign an owner before the second reply so accountability is visible. | Assign owner | Owner set |
| 6 | Voice panel | Use voice notes when tone matters more than a long typed response. | Record voice | Voice message sent |
| 7 | Schedule panel | Turn promising conversations into meetings while the thread is still warm. | Schedule meeting | Meeting scheduled |
| 8 | Message details | Check read state and last activity before sending another follow-up. | Review activity | Activity viewed |
| 9 | Revenue callout | High-intent conversations should move into a pipeline or follow-up list. | Add to pipeline | Pipeline action |
| 10 | Owner watchlist | Watch owner queues to find conversations waiting too long for a response. | Open watchlist | Watchlist viewed |
| 11 | Channel switch | Keep channel context visible before replying across phone, email, and chat. | Switch channel | Channel opened |
| 12 | Search/filter | Search by customer, location, or topic instead of scrolling through the thread list. | Search inbox | Search used |
| 13 | Attachment handling | Attach only the file needed for the next decision; keep thread history readable. | Add attachment | Attachment sent |
| 14 | Follow-up pause | If the customer goes quiet, schedule a reminder instead of sending repeated messages. | Set reminder | Reminder created |
| 15 | CRM panel | Check related deals before offering pricing or next steps. | View deal | Deal viewed |
| 16 | Location context | Use location details when routing field work or local follow-up. | Open location | Location viewed |
| 17 | Phone dialer | Call from the thread when written replies are slowing the outcome. | Start call | Call started |
| 18 | Templates/reuse | Save repeated replies as reusable patterns once you have sent them twice. | Save template | Template saved |
| 19 | Notifications | Tune alerts around ownership, urgency, and missed response windows. | Review alerts | Alert setting saved |
| 20 | Conversation status | Mark resolved threads so the active inbox stays focused. | Resolve thread | Thread resolved |
| 21 | Team handoff | Add a handoff note when changing owners so the next person has context. | Add note | Note saved |
| 22 | Integration state | Reconnect chat integrations when sync status blocks fresh conversation data. | Reconnect | Reconnect completed |
| 23 | Analytics prompt | Review response speed by owner before adding more inbox volume. | View metrics | Metrics viewed |
| 24 | Customer sentiment | Use message tone and history before escalating or discounting. | Review history | History viewed |
| 25 | Bulk triage | Clear low-value threads in batches so high-intent conversations stay visible. | Bulk update | Bulk action |
| 26 | Meeting follow-up | After meetings, return to the originating thread and record the next step. | Add follow-up | Follow-up added |
| 27 | Lost response recovery | Re-open stalled conversations with a single useful next action. | Reopen stalled | Stalled thread reopened |
| 28 | Collaboration | Mention the teammate who can answer the question fastest. | Mention teammate | Mention sent |
| 29 | Weekly review | Review unresolved conversations before the next week starts. | Review queue | Queue reviewed |
| 30 | Habit close | Keep one daily inbox review block so response quality does not depend on alerts alone. | Set routine | Repeat session |

## Retention Logic

- If the user sends messages but never assigns owners, show ownership tooltips until assignment happens.
- If meetings are scheduled but no follow-up is recorded, prioritize day 26 style prompts.
- If the user opens chat three times without sending, show composer and context-panel tooltips before advanced features.
