# App Shell 30-Day Tooltip Onboarding Strategy

App: `apps/app-shell-app`  
Primary job: help a new account finish setup, choose the right workspace, invite a team, understand billing, and return to the best next action.

## Tooltip Rules

- Trigger one primary tooltip per session, with a maximum of three secondary nudges.
- Do not show purchase-oriented tips after a successful checkout unless they point to activation or retention.
- Suppress tips while auth, checkout, or profile save requests are pending.
- Every tooltip event should include `tooltip_id`, `tooltip_day`, `route_section`, `funnel_name`, `conversion_stage`, and `optimization_goal`.

## 30-Day Cadence

| Day | Tooltip Moment | Tooltip Copy | CTA | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | First launchpad visit | Start with the workspace that matches the job you came here to finish. | Pick workspace | Workspace opened |
| 2 | Incomplete profile | Add your role and company context so every app can personalize defaults. | Finish profile | Profile saved |
| 3 | Return visit | Your launchpad keeps the fastest path back to recent work. | Open recent app | App opened |
| 4 | Onboarding route | Each setup step saves progress automatically, so you can come back without losing context. | Continue setup | Step advanced |
| 5 | Pricing visit | Compare plans by the workflow you need this month, not by every feature at once. | Select plan | Plan selected |
| 6 | Cart visit | Create an account before payment so the order can attach to your workspace. | Create account | Auth redirect |
| 7 | Checkout success | Continue to onboarding now while your selected plan and product context are still attached. | Continue onboarding | Onboarding opened |
| 8 | Profile page | Review account, company, and organization settings before inviting teammates. | Review profile | Profile section viewed |
| 9 | Team page | Invite the first teammate who owns day-to-day execution. | Invite teammate | Invite created |
| 10 | Tools route | Use the tools directory when you know the job but not the owning app. | Browse tools | Tool opened |
| 11 | Launchpad | Pin the app you expect to use every week. | Open primary app | Repeat app open |
| 12 | Profile integrations | Connect the integration that removes the most manual copying first. | Connect integration | Credential saved |
| 13 | Navigation change | Use the shell nav to switch apps without losing your current account context. | Switch app | Route changed |
| 14 | Settings/profile | Confirm notification and security settings before scaling usage. | Review settings | Settings saved |
| 15 | Launchpad return | Your best next action is based on the workspace and setup progress already captured. | Resume setup | Onboarding resumed |
| 16 | Team context | Assign workspace ownership so follow-up work does not sit with one person. | Add owner | Team context saved |
| 17 | Billing/profile | Keep billing contact details current so checkout and renewals have fewer support steps. | Update billing | Billing saved |
| 18 | Auth challenge | Two-factor verification protects workspace changes and billing actions. | Complete verification | 2FA completed |
| 19 | Legal pages | Review terms and privacy details before enabling client-facing flows. | Open policy | Legal page viewed |
| 20 | Launchpad | Try one adjacent app only after your primary workspace has useful data. | Explore app | Second app opened |
| 21 | Profile company settings | Company settings create shared defaults for apps, teams, and customer-facing pages. | Configure company | Company saved |
| 22 | Team security | Review organization security before inviting broader teams. | Review security | Security panel viewed |
| 23 | App route failure | If a workspace route is unavailable, use launchpad to continue in a related app. | Back to launchpad | Recovery navigation |
| 24 | Tools directory | Tool pages are best for focused jobs; app workspaces are best for repeated operations. | Open tool | Tool opened |
| 25 | Profile integrations | Reconnect credentials when a provider needs fresh authorization. | Reconnect | Reconnect completed |
| 26 | Launchpad | Revisit the workspace that created the most activity this week. | Resume work | Repeat session |
| 27 | Team page | Add role notes so teammates know what each workspace is responsible for. | Update team | Team saved |
| 28 | Profile audit/security | Check recent account activity before expanding access. | Review activity | Activity viewed |
| 29 | Billing/plan | Upgrade only when the next workflow is blocked by current plan limits. | Review plan | Plan viewed |
| 30 | Launchpad | Keep your default workspace current; it improves every follow-up prompt and recommendation. | Set default | Default app selected |

## Retention Logic

- If the user has not completed onboarding by day 7, prioritize `shell.onboarding.step_viewed`, `shell.onboarding.step_advanced`, and `shell.onboarding.deferred` nudges.
- If the user completed purchase but has no app activity within 48 hours, show post-purchase activation tips on launchpad and onboarding.
- If the user has active app usage but no team invite by day 14, shift tips toward collaboration and ownership.
