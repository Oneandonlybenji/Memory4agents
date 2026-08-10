# Yearly Retention Strategy

Scope: cross-app WA-AAS retention strategy for `app-shell-app`, `chat-app`, `crm-tool`, `finance-app`, `project-management`, `creative-app`, and `sandbox`.

## Objective

Turn first-month activation into a 12-month operating habit. The retention system should keep users returning because each app remembers context, surfaces the next useful action, and proves value through saved time, completed work, revenue movement, financial clarity, delivery reliability, or reusable creative output.

## Retention Principles

- Anchor every retention play to a real job completed inside an app.
- Move users from setup to habit before asking for expansion.
- Use cross-app handoffs only when they reduce work, not as generic discovery.
- Treat team invites, integrations, repeat sessions, and saved defaults as retention infrastructure.
- Measure both activity and quality: a user returning to clean up bad data is not the same as a user returning to advance work.

## Year One Lifecycle

| Phase | Timeline | Primary Goal | Product Motion | Core Success Metric |
| --- | --- | --- | --- | --- |
| Activation | Days 1-30 | Complete setup and first useful workflow | Tooltips, onboarding steps, launchpad next actions | Onboarding completed, first app habit started |
| Habit Formation | Months 2-3 | Make weekly usage predictable | Recurring prompts, saved views, reminders, owner queues | 4 active weeks in 8 weeks |
| Workflow Depth | Months 4-6 | Expand from viewing to operating | Templates, automations, integrations, reports | Repeat actions per active app |
| Team Expansion | Months 7-9 | Spread usage across roles | Team invites, ownership, permissions, shared workflows | Multi-user active account |
| Renewal Readiness | Months 10-11 | Prove value before renewal | ROI summaries, activity recaps, health checks | Renewal risk reduced, value recap viewed |
| Renewal and Expansion | Month 12 | Renew, upgrade, or expand use case | Executive summary, plan fit, next-year roadmap | Renewal, upgrade, or expansion accepted |

## Monthly Retention Cadence

| Month | Retention Theme | In-Product Play | Lifecycle Message | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | Activation | Complete onboarding, choose primary app, finish first workflow | Get the workspace useful before exploring everything. | Onboarding completed and one app used twice |
| 2 | Weekly Habit | Prompt weekly review in the user’s primary app | Keep one repeatable review rhythm so work does not depend on memory. | Three weekly return sessions |
| 3 | Data Quality | Nudge users to clean records, owners, accounts, projects, or assets | Better inputs make every follow-up faster. | Data quality action completed |
| 4 | Workflow Depth | Promote saved views, templates, filters, or reusable patterns | Save the way you work so next time starts faster. | Saved view/template created |
| 5 | Integrations | Recommend one integration based on repeated manual behavior | Connect the system that removes the most copying. | Integration connected |
| 6 | Midyear Value Check | Show a value recap by app and workflow | Here is what WA-AAS helped move in the last six months. | Value recap viewed |
| 7 | Team Expansion | Ask users to invite the teammate tied to the active workflow | Bring in the person who owns the next handoff. | Team invite accepted |
| 8 | Cross-App Handoff | Suggest one relevant handoff between apps | Move context instead of re-entering it. | Cross-app workflow completed |
| 9 | Automation | Recommend one automation only after repeat behavior exists | Automate the task you have already proven is recurring. | Automation created |
| 10 | Renewal Risk Review | Surface stale data, unused apps, and blocked workflows | Clean up risk before the renewal conversation. | Risk action completed |
| 11 | Renewal Proof | Present executive-ready usage and outcome summary | Review the work, savings, revenue, or clarity created this year. | Renewal summary viewed |
| 12 | Renewal and Expansion | Offer plan fit, upgrade paths, and next-year setup | Keep what works, expand what proved value, retire what did not. | Renewal or expansion action |

## App-Specific Retention Loops

| App | Habit Loop | Monthly Retention Prompt | Annual Value Proof |
| --- | --- | --- | --- |
| App Shell | Launchpad to best next action | Return to the workspace with the most recent unfinished work. | Setup completion, app usage breadth, team/account health |
| Chat | Inbox triage to owner follow-up | Review unresolved conversations and response windows. | Conversations resolved, meetings booked, response time improved |
| CRM | Record quality to pipeline/growth action | Clean stale records, update pipeline, and review segments. | Contacts managed, deals advanced, automations run, campaigns attributed |
| Finance | Cash/approval review to close rhythm | Review cash, approvals, vendors, and reports before the week closes. | Spend controlled, approvals cleared, cash visibility improved |
| Projects | Task ownership to schedule confidence | Update blockers, owners, due dates, and schedule risk. | Tasks completed, projects advanced, workload balanced |
| Creative | Campaign planning to performance learning | Review active campaigns, assets, conversions, and ROI. | Campaigns launched, assets reused, conversion setup completed |
| Sandbox | Experiment review to graduation | Mark experiments as keep, graduate, merge, or retire. | Experiments promoted, retired, or documented with owner app |

## Retention Tooltip Strategy

Use tooltips after the first 30 days sparingly. The tooltip should appear only when it helps the user resume a habit, recover value, or deepen a workflow.

| Trigger | Tooltip Intent | Example CTA |
| --- | --- | --- |
| No activity for 7 days | Resume the last valuable workflow | Continue where you left off |
| Three views with no action | Convert browsing into a small action | Save one update |
| Repeated manual behavior | Suggest template, saved view, or automation | Save this workflow |
| Team handoff missing | Invite or assign the right owner | Add owner |
| Data stale | Refresh or reconcile before decisions | Review stale items |
| Integration missing | Remove repeated copy/paste work | Connect provider |
| Renewal window opens | Show value and risk summary | Review annual value |

## Event Taxonomy

Retention events should reuse existing platform event metadata where possible and add retention-specific metadata only when needed.

Required metadata:

- `retention_phase`
- `retention_month`
- `retention_play`
- `primary_app`
- `workflow_area`
- `habit_signal`
- `risk_signal`
- `expansion_signal`
- `optimization_goal`

Recommended event names:

- `retention.habit_prompt.viewed`
- `retention.habit_prompt.completed`
- `retention.value_recap.viewed`
- `retention.risk_review.viewed`
- `retention.risk_action.completed`
- `retention.expansion_prompt.viewed`
- `retention.expansion_action.completed`
- `retention.renewal_summary.viewed`

## Health Scoring

| Score Area | Positive Signals | Risk Signals |
| --- | --- | --- |
| Activation | Onboarding completed, first workflow completed | Deferred onboarding, no primary app selected |
| Habit | Weekly active sessions, repeat route usage | Long gaps, repeated browsing without action |
| Data Quality | Records updated, owners assigned, stale items cleared | Missing owners, stale records, failed sync |
| Collaboration | Invites accepted, shared ownership, handoffs completed | Single-user dependency, no team context |
| Workflow Depth | Templates, saved views, automations, integrations | Manual repetition, unused integrations |
| Value Proof | Reports viewed, outcomes captured, recap opened | No measurable activity before renewal |

## Renewal Playbook

| Window | Action | Owner | Product Surface |
| --- | --- | --- | --- |
| 120 days before renewal | Start passive health scoring and risk detection | Product | Shell, app events |
| 90 days before renewal | Show team and workflow health nudges | Product | Launchpad, primary app |
| 60 days before renewal | Generate app-level value recap | Product + CS | Shell, reports |
| 45 days before renewal | Prompt cleanup of stale data and blocked workflows | Product | Primary app |
| 30 days before renewal | Present renewal summary and plan fit | Product + Sales/CS | Shell billing/profile |
| 14 days before renewal | Surface unresolved risks and expansion opportunities | CS + Product | Shell, CRM |
| Renewal week | Confirm renewal, upgrade, downgrade, or next-year focus | Sales/CS | Billing/profile |

## Reporting Dashboard

The yearly retention dashboard should answer:

- Which app is the account’s primary habit?
- Which workflows repeat weekly?
- Which team members are active, blocked, or missing?
- Which integrations reduce manual work?
- Which data objects are stale or unowned?
- Which outcomes can be shown before renewal?
- Which expansion path is justified by actual usage?

## Implementation Notes

- Connect this strategy to the 30-day tooltip docs in `docs/onboarding-tooltips/`.
- Start with read-only tracking and tooltip strategy before adding automated lifecycle messaging.
- Keep yearly retention prompts account-aware: a finance-heavy account should not receive creative-first retention prompts unless usage supports it.
- Build renewal summaries from platform events, app-specific activity, and saved user context rather than static marketing copy.
