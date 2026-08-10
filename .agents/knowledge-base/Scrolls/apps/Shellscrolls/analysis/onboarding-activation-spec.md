# Onboarding Activation Spec

## Purpose

Redesign onboarding in `apps/app-shell-next` so it gets a user to first value quickly instead of treating profile completion as the success condition.

This spec is grounded in the current implementation:

- authenticated users are routed to `/onboarding` until `profile.onboarded` is true
- onboarding saves profile metadata and redirects to `/launchpad`
- launchpad is generic and does not adapt to onboarding answers
- the current onboarding "invite team" step does not create real invites

## Current State

### Current flow

1. Account is created or user logs in.
2. If `profile.onboarded` is false, the user is redirected to `/onboarding`.
3. The onboarding page asks for:
   - first name
   - last name
   - company name
   - company size
   - industry
   - role
   - goals
   - invite emails
4. Completion posts to `/backend/profile/onboarding`.
5. Backend saves profile/company settings and marks the user `onboarded = true`.
6. User is sent to `/launchpad`.

### Problems in the current flow

- The product treats profile completion as onboarding completion.
- "Skip for now" still completes onboarding, so the state is not trustworthy.
- The flow does not validate the steps in a way that protects data quality.
- The launchpad is generic and does not help the user take the best first action.
- The "Invite Your Team" step implies real invitations, but onboarding only stores a comma-separated string.
- Checkout context is read in the onboarding page but not used.

## Product Goal

The user should reach first value quickly and understand what to do next.

For this product, onboarding is successful when the user has:

1. selected the job they want to accomplish first
2. been routed into the most relevant workspace
3. completed one meaningful first action
4. understood the next recommended action

Profile enrichment, company metadata, and team setup are secondary.

## Definition Of Done For Onboarding

Do not define onboarding as "form submitted."

Define onboarding as:

- `new`: account exists, no onboarding interaction yet
- `started`: user began onboarding
- `workspace_selected`: user chose their first product area/use case
- `activated`: user completed their first meaningful action

The existing boolean `onboarded` is too coarse to support this.

## Recommended V1 Experience

### Entry point

If the product still uses a modal as the first touchpoint, the modal should only do one job:

- welcome the user
- ask one high-signal question
- route them into the correct guided experience

It should not try to collect the full setup payload.

### V1 flow

#### Step 1: Choose the first job to do

Prompt:

"What do you want to do first?"

Options should map directly to product areas:

- Chat
- CRM
- Projects
- Finance
- Creative

This should determine the initial route after onboarding.

#### Step 2: Capture minimal personalization

Collect only the fields needed for tailoring:

- first name
- role
- primary goal

Keep this short. One screen is enough.

#### Step 3: Route to a guided first-run destination

Instead of sending every user to the same generic launchpad, route them to:

- a chosen workspace
- a lightweight first-run checklist or starter task

Examples:

- Chat: open chat with starter prompts or a seeded first workflow
- CRM: prompt for first list/import/create-contact action
- Projects: create first project/task from a starter template
- Finance: open the most useful first dashboard/task
- Creative: land on the first asset or workflow setup action

### What should move out of onboarding

These items should be progressive follow-up setup, not blocking onboarding:

- company size
- industry
- company name, unless immediately required by the chosen workspace
- team invitations
- broader company settings
- optional integrations

## Team Invites

The onboarding invite step should not stay in its current form.

There are two valid options:

1. Remove invites from onboarding for V1 and link to the existing Team surface later.
2. Wire onboarding directly into the existing team invitation API.

Recommendation for V1:

- remove invites from onboarding
- surface a post-activation CTA such as "Invite your team"
- send users to the Team page or call the real invitation API

This reduces friction and avoids promising behavior that does not happen today.

## Launchpad Behavior

The current launchpad should stop being the default next stop for all users.

Recommended behavior:

- if the user has not selected a workspace yet, show a slim chooser
- if the user selected a workspace during onboarding, route directly there
- if the user is already activated, let launchpad remain the general workspace switcher

Launchpad should become a navigation surface, not the primary onboarding outcome.

## Data Model Changes

### Backend

Replace or extend the current boolean with staged onboarding state.

Recommended shape:

- `onboarding_status`: `new | started | workspace_selected | activated`
- `onboarding_workspace`: nullable product/workspace id
- `onboarding_goal`: nullable string or enum
- `activated_at`: nullable timestamp

Keep the existing `onboarded` boolean temporarily only for compatibility if needed.

### Frontend

Frontend session/profile loading should expose:

- onboarding status
- selected onboarding workspace
- primary goal

This allows routing and first-run UI to respond correctly.

## Instrumentation

We currently do not appear to have onboarding event tracking in this flow.

V1 should add event capture for:

- `onboarding_viewed`
- `onboarding_started`
- `onboarding_workspace_selected`
- `onboarding_profile_submitted`
- `onboarding_skipped`
- `first_workspace_opened`
- `first_meaningful_action_completed`
- `invite_teammate_clicked`
- `invite_teammate_sent`
- `d1_returned`
- `d7_returned`

### Minimum analytics requirement

Before A/B testing, we need at least:

- event name
- user id
- organization id
- timestamp
- selected workspace
- selected goal

If there is no third-party analytics provider ready, a backend-owned event table is acceptable for V1.

## First Meaningful Action

We need one product-specific activation event per workspace.

Examples:

- Chat: first conversation started or first prompt submitted
- CRM: first contact/list/import created
- Projects: first project or task created
- Finance: first connected flow or first saved action
- Creative: first asset or generation workflow started

Do not mark a user `activated` until one of these happens.

## Experiment Plan

Once instrumentation exists, test these changes in order:

1. Short activation flow vs current multi-step setup flow
2. Generic launchpad vs direct workspace landing
3. Invite-before-value vs invite-after-value
4. Generic copy vs role/use-case-specific copy
5. Blank destination vs guided checklist destination

Primary metrics:

- onboarding completion rate
- first workspace open rate
- first meaningful action rate
- time to first value
- day 1 return
- day 7 return

## Implementation Slice

Build this in the smallest sequence that changes user experience meaningfully.

### Slice 1: Fix state semantics

- stop marking skipped users as fully onboarded
- add staged onboarding state in backend/profile/session payloads
- keep existing gating behavior while the new state is introduced

### Slice 2: Reduce the onboarding form

- remove company details and team invite from the critical path
- keep only:
  - first name
  - role
  - primary goal
  - initial workspace selection

### Slice 3: Personalize the destination

- route directly to the chosen workspace after onboarding
- add a first-run checklist or guided CTA there

### Slice 4: Reintroduce secondary setup progressively

- show company details later in Profile or company settings
- show invite teammates later in Team
- optionally prompt after the first successful action

## File-Level Mapping

### Frontend files likely to change

- `apps/app-shell-next/src/app/components/OnboardingPage.tsx`
  - replace the current 4-step setup form with the activation-first flow
- `apps/app-shell-next/src/app/onboarding/page.tsx`
  - update routing assumptions based on staged onboarding state
- `apps/app-shell-next/src/app/page.tsx`
  - update root redirect logic if needed
- `apps/app-shell-next/src/app/launchpad/page.tsx`
  - stop using launchpad as the default next destination for all new users
- workspace-specific first-run surfaces
  - add checklist or starter task entry points
- `apps/app-shell-next/src/app/components/backend/TeamPage.tsx`
  - retain this as the real invite surface for now

### Backend files likely to change

- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileService.kt`
  - stop equating skip with completed onboarding
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileController.kt`
  - adapt request handling to staged onboarding updates
- `services/chat-gateway/src/main/kotlin/chat/gateway/profile/ProfileResponse.kt`
  - expose staged onboarding fields
- `services/chat-gateway/src/main/resources/db/migration/*`
  - add onboarding status fields
- session/profile assembly files
  - include onboarding status and selected workspace in frontend-visible payloads

## Recommended Immediate Backlog

1. add staged onboarding state to backend and session payloads
2. redesign `OnboardingPage` around workspace selection and primary goal
3. stop using the invite-email textarea in onboarding
4. route users into a chosen workspace instead of generic launchpad
5. add first-run checklist support in the destination workspace
6. add basic onboarding event instrumentation

## Non-Goals For V1

- full experimentation framework
- full role-based branching for every persona
- complex company setup
- integration setup wizard
- polished team invitation workflow inside onboarding

## Summary

The current flow asks for too much too early and uses the wrong success condition.

The V1 fix is not a more polished setup form. It is a shorter activation flow:

- ask what the user wants to do first
- personalize just enough
- route them into the right workspace
- guide them to one meaningful action
- move the rest of setup after value is reached
