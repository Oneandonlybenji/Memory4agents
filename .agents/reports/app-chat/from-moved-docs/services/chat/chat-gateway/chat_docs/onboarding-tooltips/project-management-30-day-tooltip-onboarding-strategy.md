# Project Management 30-Day Tooltip Onboarding Strategy

App: `apps/project-management-app`  
Primary job: help teams organize work, assign ownership, track schedules, understand workload, and keep project state synced.

## Tooltip Rules

- Start with tasks, ownership, and schedule before portfolio analytics.
- Surface sync and offline tips only when state indicates queued, stale, failed, or offline work.
- Every tooltip event should include `tooltip_id`, `tooltip_day`, `project_area`, `sync_state`, `owner_status`, and `optimization_goal`.

## 30-Day Cadence

| Day | Tooltip Moment | Tooltip Copy | CTA | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | Dashboard | Start with the work item that has the nearest due date and no clear owner. | Open task | Task viewed |
| 2 | Tasks | Every task should have an owner, status, priority, and due date before it leaves triage. | Update task | Task updated |
| 3 | Project detail | Use project pages to keep milestones, tasks, and comments in one operating view. | Open project | Project viewed |
| 4 | Board view | Move cards when state changes, not just at the end of the week. | Update status | Status changed |
| 5 | Calendar view | Calendar view helps catch schedule collisions before deadlines move. | Open calendar | Calendar viewed |
| 6 | Timeline | Use timeline when dependencies matter more than individual task lists. | Open timeline | Timeline viewed |
| 7 | Team route | Add team context before assigning cross-functional work. | Open team | Team viewed |
| 8 | Team dashboard | Review team load before committing a new delivery date. | Review load | Team dashboard viewed |
| 9 | Team management | Keep roles and ownership current so assignments route correctly. | Manage team | Team updated |
| 10 | Team matrix | Use the team matrix to find gaps between responsibilities and active work. | Open matrix | Matrix viewed |
| 11 | Portfolio | Portfolio view is for risk and progress across projects, not task-level editing. | Open portfolio | Portfolio viewed |
| 12 | Portfolio metrics | Review metrics after owners and due dates are reliable. | View metrics | Metrics viewed |
| 13 | Data model | Check the data model before adding fields that affect reporting. | Review model | Schema viewed |
| 14 | Relationships | Use relationships to understand dependencies and handoffs across work. | Open map | Relationship map viewed |
| 15 | Data route | Review source data when project totals do not match expectations. | Open data | Data viewed |
| 16 | Workload | Use workload to rebalance assignments before burnout or missed dates. | Review workload | Workload viewed |
| 17 | Projects matrix | Use matrix view to compare initiatives by owner, deadline, and status. | Open projects matrix | Projects matrix viewed |
| 18 | Schedule | Confirm schedule before changing task priorities. | Review schedule | Schedule viewed |
| 19 | Migration map | Use migration map to track cutover work and ownership across systems. | Open migration | Migration viewed |
| 20 | Operations deals | Connect operational work to revenue-facing deals when delivery depends on sales context. | Open deals | Deals viewed |
| 21 | Operations conversations | Review customer conversations before changing delivery commitments. | Open conversations | Conversations viewed |
| 22 | Operations agents | Use agent views to understand automated work and handoff status. | Open agents | Agents viewed |
| 23 | Time log | Log time close to the work so estimates improve. | Add time | Time logged |
| 24 | Sync status | Queued work will sync when connection returns; review conflicts before continuing. | Review sync | Sync issue resolved |
| 25 | Offline use | When offline, focus on edits that can merge cleanly: status, notes, and ownership. | Continue offline | Offline update |
| 26 | Retry failed | Retry failed updates before making more changes on the same record. | Retry sync | Retry completed |
| 27 | Library/object library | Use library views for reusable patterns and project objects. | Open library | Library viewed |
| 28 | Weekly review | Close stale tasks, update blockers, and confirm next-week owners. | Run review | Review action |
| 29 | Risk prompt | If a task is blocked, record the blocker instead of only moving the due date. | Add blocker | Blocker saved |
| 30 | Operating habit | Set a rhythm: daily task triage, weekly schedule review, monthly portfolio review. | Set routine | Repeat session |

## Retention Logic

- If tasks are created without owners, keep ownership tooltips active.
- If sync errors appear, suppress advanced tips and focus on recovery.
- If the user only views portfolio pages, route them back to actionable tasks and schedules.
