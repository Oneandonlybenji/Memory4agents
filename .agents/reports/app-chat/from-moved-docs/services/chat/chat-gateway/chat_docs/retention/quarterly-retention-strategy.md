# Quarterly Retention Strategy

Scope: cross-app WA-AAS retention strategy for `app-shell-app`, `chat-app`, `crm-tool`, `finance-app`, `project-management`, `creative-app`, and `sandbox`.

## Objective

Use each quarter as a focused retention cycle: confirm the account is active, deepen the workflows that proved value, recover stalled usage before it becomes churn risk, and prepare a concise value story before the next quarterly business review.

## Quarterly Retention Principles

- Every quarter should have one primary app habit and one secondary expansion path.
- Start with health and usage proof before recommending more features.
- Use quarterly prompts to clean stale data, refresh team ownership, and reconnect integrations.
- Keep the quarter measurable: one business outcome, one workflow metric, and one risk metric per account.

## 90-Day Lifecycle

| Phase | Days | Goal | Product Motion | Success Signal |
| --- | --- | --- | --- | --- |
| Quarter Setup | 1-15 | Pick the quarter’s focus workflow | Launchpad prompt, primary app reminder, team ownership check | Focus workflow selected |
| Habit Reinforcement | 16-45 | Build repeat weekly usage | Weekly review prompts, saved views, reminders, owner queues | 3 active weeks in a 30-day window |
| Depth and Expansion | 46-70 | Add one deeper workflow | Template, automation, integration, report, or cross-app handoff | Depth action completed |
| Risk Recovery | 71-82 | Fix blockers before quarter close | Stale data cleanup, failed sync recovery, inactive owner prompts | Risk action completed |
| Quarterly Value Review | 83-90 | Show outcome and next-quarter recommendation | Value recap, health score, expansion prompt | Quarterly recap viewed |

## Quarterly Cadence

| Week | Retention Theme | In-Product Play | Lifecycle Message | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | Choose Focus | Ask user to confirm the app/workflow they want to improve this quarter. | Pick one workflow so WA-AAS can keep the quarter focused. | Focus selected |
| 2 | Baseline Health | Review onboarding, data freshness, team ownership, and integrations. | Clean the basics before adding more work. | Health check viewed |
| 3 | First Weekly Habit | Prompt the first scheduled review in the primary app. | Build a repeat rhythm before expanding. | Weekly review completed |
| 4 | Data Cleanup | Clear stale records, unowned tasks, unresolved conversations, or old assets. | Better inputs make the rest of the quarter faster. | Cleanup completed |
| 5 | Saved Workflow | Create a saved view, template, filter, or routine. | Save how you work so next week starts faster. | Saved workflow created |
| 6 | Collaboration | Invite or assign the person who owns the next handoff. | Retention improves when ownership is shared. | Owner/invite completed |
| 7 | Integration | Recommend one integration only if repeated manual behavior is visible. | Connect the system that removes the most copying. | Integration connected |
| 8 | Cross-App Handoff | Suggest one app handoff tied to actual usage. | Move context across apps instead of re-entering it. | Handoff completed |
| 9 | Automation or Template | Promote automation/template only after repeat actions exist. | Automate the task you have already repeated. | Automation/template used |
| 10 | Risk Check | Surface inactive owners, failed sync, stale data, or missing setup. | Fix quarter risk before it reaches review week. | Risk action completed |
| 11 | Value Recap Draft | Generate a draft recap with usage, outcomes, and unresolved blockers. | Review the quarter’s value before deciding what to do next. | Recap draft viewed |
| 12 | Quarter Close | Recommend keep, expand, repair, or retire for each active workflow. | Use the quarter close to decide next quarter’s focus. | Quarter recap completed |

## App-Specific Quarterly Plays

| App | Quarterly Focus | Quarter Setup Prompt | Quarter Close Proof |
| --- | --- | --- | --- |
| App Shell | Keep users returning to the best next action | Choose the workspace that owns this quarter’s goal. | Active apps, completed setup, team/account health |
| Chat | Improve response quality and follow-up completion | Choose the inbox queue or owner group to improve. | Threads resolved, meetings scheduled, response windows improved |
| CRM | Improve record quality and revenue follow-up | Choose the pipeline, segment, or record group to clean up. | Records updated, deals advanced, automations/campaigns used |
| Finance | Improve cash clarity and approval discipline | Choose the finance review rhythm for the quarter. | Approvals cleared, vendor reviews completed, reports viewed |
| Projects | Improve delivery reliability | Choose the project, team, or schedule risk to manage. | Tasks completed, blockers cleared, schedule reviewed |
| Creative | Improve campaign throughput and performance learning | Choose the campaign or channel to optimize. | Campaigns launched, assets reused, conversions reviewed |
| Sandbox | Improve experiment hygiene | Choose experiments to graduate, merge, or retire. | Experiments documented, promoted, or retired |

## Quarterly Tooltip Strategy

Quarterly tooltips should be milestone-based, not daily. They should appear around quarter setup, midpoint depth, risk recovery, and quarter close.

| Trigger | Tooltip Intent | Tooltip Copy Direction | CTA |
| --- | --- | --- | --- |
| New quarter starts | Set focus | Pick one workflow to improve this quarter. | Choose focus |
| No active week by day 21 | Recover habit | Resume the workflow before the quarter loses momentum. | Resume work |
| Three repeated manual actions | Add depth | Save or automate this repeated step. | Save workflow |
| No teammate/owner by week 6 | Expand ownership | Add the person who owns the next handoff. | Add owner |
| Integration gap detected | Reduce friction | Connect the provider that removes this manual step. | Connect provider |
| Stale data by week 10 | Recover value | Clean stale items before quarter review. | Review stale items |
| Quarter close window | Prove value | Review what moved this quarter and what needs attention. | Review recap |

## Event Taxonomy

Required metadata for quarterly retention events:

- `retention_phase`
- `retention_quarter`
- `retention_week`
- `quarter_focus`
- `primary_app`
- `workflow_area`
- `quarter_health_score`
- `risk_signal`
- `expansion_signal`
- `optimization_goal`

Recommended event names:

- `retention.quarter_focus.selected`
- `retention.quarter_health.viewed`
- `retention.weekly_review.completed`
- `retention.saved_workflow.created`
- `retention.quarter_risk.viewed`
- `retention.quarter_risk_action.completed`
- `retention.quarter_value_recap.viewed`
- `retention.quarter_close.completed`

## Quarterly Health Score

| Score Area | Healthy | Watch | At Risk |
| --- | --- | --- | --- |
| Activity | Active in 3+ weeks this quarter | Active in 1-2 weeks | No meaningful activity |
| Primary Workflow | Repeat action completed | Only views/no action | No selected focus |
| Data Quality | Stale items cleared | Stale items visible | Missing owners or failed sync |
| Collaboration | Owner or teammate active | Single-user active | No owner for active workflow |
| Workflow Depth | Saved view, template, integration, or automation used | Basic usage only | Repeated manual work ignored |
| Value Proof | Recap viewed and outcome captured | Recap generated only | No measurable outcome |

## Quarterly Review Playbook

| Window | Action | Owner | Product Surface |
| --- | --- | --- | --- |
| Day 1 | Prompt quarter focus selection | Product | Launchpad |
| Day 14 | Show health baseline and setup gaps | Product | Shell + primary app |
| Day 30 | Confirm first weekly habit | Product | Primary app |
| Day 45 | Recommend saved workflow or template | Product | Primary app |
| Day 60 | Recommend integration, team owner, or cross-app handoff | Product + CS | Primary app + shell |
| Day 75 | Surface quarter risks and cleanup actions | Product | Primary app |
| Day 85 | Generate quarterly value recap | Product + CS | Shell/reporting |
| Day 90 | Close quarter and recommend next focus | CS + Product | Shell |

## Reporting Dashboard

The quarterly retention dashboard should answer:

- What is the account’s quarter focus?
- Which app is the primary retention habit?
- Did the user complete three active weeks?
- What workflow deepened this quarter?
- Which stale data, sync, owner, or integration risks remain?
- Which teammate or role should be added next?
- What is the recommended next-quarter focus?

## Implementation Notes

- Connect this doc to the 30-day onboarding tooltip docs and the yearly retention strategy.
- Use quarterly prompts for account-level planning, not granular daily education.
- A quarter can close as `keep`, `expand`, `repair`, or `retire` for each active workflow.
- Renewal planning should consume quarterly recaps so month 12 does not require rebuilding the value story from scratch.
