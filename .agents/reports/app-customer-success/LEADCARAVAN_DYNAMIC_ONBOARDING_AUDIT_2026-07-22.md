# Lead Caravan Dynamic Onboarding Audit

Date: 2026-07-22  
Status: Complete for current-source review; authenticated browser proof remains open because the running containers are mounted from a different checkout and the local browser capture lane did not produce a usable artifact.  
Scope: Lead Caravan public acquisition, niche pages, inquiry and quiz capture, App Shell account creation and onboarding, Launchpad, registry/entitlements, and app/niche handoff.

Derived implementation artifacts:

- [Dynamic onboarding strategy](../../knowledge-base/Scrolls/strategies/leadcaravan-dynamic-onboarding-strategy-2026-07-22.md)
- [Dynamic onboarding implementation checklist](../../Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md)

## Outcome

Lead Caravan is not dynamically onboarding customers end to end today.

The public site already captures useful niche, company, funnel, campaign, and quiz context. App Shell already owns secure identity, payment gating, profile drafts, organization/workspace access, permissions, app visibility, and Launchpad. The missing piece is a server-owned claim and provisioning contract that joins those two systems.

Today the two lanes are separate:

```text
Lead Caravan niche page / quiz / contact
        -> CRM contact + form submission + activity
        -> audit/contact CTA

Login / create account
        -> generic profile + "First Last Organization" + "Primary Workspace"
        -> role + goals + first-app + security onboarding
        -> Launchpad survey event + static first-task links
        -> independently initialized apps
```

There is no durable join from the first lane to the second. A solar visitor can submit rich solar qualification context, create an account, and still arrive as a generic organization with a generic app recommendation and no app-specific setup plan.

The recommended product direction is one resumable App Shell onboarding instance per organization/workspace, created from a short-lived opaque context claim, resolved against one canonical niche catalog, and executed through versioned, idempotent app bootstrap adapters.

## What already works

- The public Lead Caravan site has clear niche pages, niche-aware contact links, a playbook quiz, UTM capture, and a CRM-backed field overlay.
- Inquiry and quiz submissions create CRM contacts, form submissions, and activities rather than disappearing into client-only analytics.
- The public onboarding fallback sanitizes its allowed return parameters.
- App Shell onboarding is session-gated, payment-gated, resumable, and persisted through both session storage and `/backend/profile/onboarding/draft`.
- Account creation establishes real organization/workspace membership and a valid authenticated access context.
- Launchpad filters app cards through effective registry enablement and granted access before opening them.
- The repository has cross-app lifecycle events and app-specific bootstrap concepts that can be reused as observability, even though they do not yet form an onboarding orchestrator.

These are strong foundations. The work is mainly contract consolidation, truthful state, and orchestration rather than a ground-up rewrite.

## Current journey and gaps

| Stage | Current behavior | Dynamic-onboarding gap |
| --- | --- | --- |
| Discover | Homepage routes the primary CTA to `/contact`; niche pages route to `/contact?niche=<slug>` and template previews. | The niche is treated as lead-form context, not a future workspace blueprint. |
| Qualify | The niche-fit quiz branches on industry/trade and submits answers, contact details, UTM fields, and source path. | The result ends in an audit CTA. It does not mint an account-claim context or a "continue with this playbook" route. |
| Capture | The inquiry engine overlays live CRM niche fields and persists the niche and custom fields to CRM. | CRM lead identity is not securely linkable to the future authenticated user/organization. |
| Authenticate | Login/create-account accepts `returnTo`; signup accepts identity, invite token, and return target. | Signup has no `onboardingContextToken`, campaign claim, niche ID, or lead/submission claim. |
| Provision core access | Registration immediately creates a generic organization and primary workspace with broad baseline app access. | Organization/workspace naming, app bundle, settings, and initial data cannot be derived from the claimed company/niche before provisioning. |
| Core onboarding | Four steps collect role, goals, first app, and security; company name is optional. | Industry, company size, data readiness, sources, and teammates are carried in payload types but not collected here. There is no canonical niche ID. |
| Recommend apps | A static role/goal heuristic recommends CRM, Creative, Finance, Legal, Projects, or Chat. The selectable list comes from static shell apps. | The recommendation ignores niche, plan, product, quiz answers, CRM context, registry enablement, and current permissions. It can offer an app that Launchpad later considers unavailable. |
| Continue in Launchpad | Launchpad filters by registry/access, offers static first-task and integration links, and optionally asks a setup survey. | Survey answers are published as an event only, so they cannot drive durable setup. First tasks are app-level constants, not a generated niche plan. |
| Enter apps | Apps load their own organization/workspace data. CRM has real niche entities; Solar has explicit cross-app constants/flags. | No general app bootstrap assignment tells each app what to create, which prerequisite is missing, or what completion means for this customer. |

## Priority findings

### P0 — join anonymous acquisition context to authenticated onboarding

The public site has the data, but account creation cannot claim it. Add a server-created `onboardingContextToken` to the post-quiz/contact account CTA. The token must be opaque, short-lived, single-use, and bound to a server record; do not put quiz answers, email, budget, or other sensitive values into query parameters.

Recommended flow:

1. Public inquiry or quiz creates the existing CRM records plus an `onboarding_context` record.
2. The response can return an opaque claim token when the visitor explicitly chooses to continue to account creation.
3. Login/create-account preserves only that token and a validated internal return target.
4. After email verification, App Shell claims the context for the authenticated user and target organization in one idempotent transaction.
5. Direct signups without a context token continue through the generic fallback.

The claim must require verified identity or a second proof step; matching an email string alone is not sufficient authorization to attach CRM data to an account.

### P0 — establish one canonical niche identity and alias map

There are currently multiple valid but differently shaped niche sources:

| Source | Purpose today | Drift risk |
| --- | --- | --- |
| `sites/leadcarvan/src/data/niches.ts` | Eleven marketing pages and template metadata. | Marketing slugs such as `electrician`, `cabinet-maker`, `mergers-acquisitions`, and `digital-product` are not shared stable IDs. |
| `libraries/forms-schema/src/quiz-configs/niche-fit.ts` | Quiz segments and conditional qualification branches. | Values include `electrical`, `cabinetry`, `ma_advisory`, and `digital_products`, which do not match the marketing slugs 1:1. |
| `crm_niches` plus `crm_custom_properties` | Live Lead Caravan contact-field catalog. | Names are slugified at runtime and can be edited independently of marketing and app configuration. |
| App registry feature flags | Workspace visibility and cross-app releases. | Only `solar.enabled` models a niche, and it is an explicit exception rather than a catalog-driven system. |
| CRM and app-local code | Operational niche records and Solar-specific routes/defaults. | App behavior includes aliases, fuzzy name matching, and hard-coded Solar IDs because no platform-wide niche contract exists. |

Create a versioned catalog with at least:

- immutable `nicheId`;
- canonical slug and display name;
- accepted aliases for marketing, quiz, CRM, imports, and legacy URLs;
- lifecycle status and replacement ID;
- applicable products/plans;
- recommended and optional apps;
- required profile questions and integrations;
- per-app bootstrap recipe IDs;
- first-task routes and copy;
- blueprint version.

Marketing copy can remain site-owned, and CRM can remain the live owner of contact fields. Both should reference the same immutable `nicheId` instead of trying to become one giant shared content file.

### P0 — persist a real onboarding instance and state machine

Profile fields are not enough to model provisioning, retries, app assignments, and evidence. Add queryable onboarding records rather than deriving state from UI steps or analytics events.

Minimum server model:

| Record | Required information |
| --- | --- |
| `onboarding_contexts` | ID, source, CRM contact/submission refs, canonical niche ID, normalized qualification snapshot, campaign/UTM refs, plan/product hints, schema version, expiry, claim status. |
| `onboarding_instances` | User, organization, workspace, claimed context ID, blueprint ID/version, current state, selected plan, role/goals snapshot, error/degraded reason, timestamps. |
| `onboarding_app_assignments` | App ID, entitlement decision, enabled decision, recommendation reason, prerequisites, bootstrap recipe/version, state, first-task route, retry/error fields. |
| `onboarding_tasks` | Stable task key, owner app, required/optional status, completion state, completion evidence and timestamp. |

Recommended state machine:

```text
context_captured
  -> identity_pending
  -> context_claimed
  -> core_profile_required
  -> core_provisioning
  -> app_bootstrap_pending
  -> ready
  -> activated

Any provisioning state may become blocked or degraded and must be safely retryable.
```

Analytics events should describe transitions, not be the only storage for the transition inputs.

### P0 — make core provisioning context-aware and idempotent

`RegistrationService` currently creates `First Last Organization` and `Primary Workspace` before it can know the company or niche. Preserve that safe fallback, but when a valid context token exists resolve it before or atomically with default access creation. Use the claimed company name, stable niche ID, plan, and requested product to seed organization/workspace settings.

Provisioning must be idempotent by `(organizationId, workspaceId, blueprintVersion)`. Refreshes, email-confirmation retries, webhook retries, and worker restarts must not create duplicate organizations, tasks, pipelines, templates, or projects.

### P0 — recommend only apps the customer can actually use

The onboarding selector currently enumerates static shell apps and uses only role/goals. Launchpad later applies effective registry enablement and access. Move that effective app calculation earlier and make recommendations from the intersection of:

```text
niche blueprint
AND purchased product/plan
AND organization feature flags
AND granted permissions
AND app operational readiness
```

The UI should explain why an app is recommended and should never recommend a disabled, unentitled, or unavailable app. A missing optional app should produce a fallback assignment, not a dead-end handoff.

### P0 — add a versioned app bootstrap protocol

Each app needs a small registry-owned onboarding descriptor and an app-owned server adapter. The descriptor should declare:

- app ID and supported niche/blueprint IDs;
- required feature flag, permissions, and plan capabilities;
- required integrations or source data;
- bootstrap recipe and version;
- first useful route;
- activation event or evidence contract;
- retry and degraded-mode behavior.

The App Shell orchestrator decides assignments and calls adapters; the owning app creates its own data. App Shell should not reach into every app's tables.

Example for a service-business blueprint:

- CRM: create/attach the company, canonical niche, pipeline stages, qualification fields, and a first lead-review task.
- Chat: offer channel connection and niche-specific response templates only when the required channel is available.
- Projects: create a delivery/setup checklist from a versioned recipe.
- Creative: attach a template bundle only when Creative is entitled and enabled.
- Product/Finance/Customer Success: assign only when the purchased product and customer job require them; do not expose every app by default.

Solar can be the first adapter-backed vertical because it already has a stable explicit ID, feature flag, cross-app links, CRM defaults, and app-level assets. The implementation should generalize the contract before adding the second niche.

### P0 — make progress truthful

Completing the current four-step onboarding calls `existingProgressSteps()`, which returns tasks including channel connection, contact sync, teammate invitation, business hours, routing, and test messaging. Those tasks are not performed by the four-step UI.

Remove wholesale completion. Mark each task complete only when its owner records verifiable evidence. A skipped, unavailable, or not-applicable task needs its own state; it must not be presented as completed.

The Launchpad survey also needs durable storage. Today it captures first job, data readiness, team involvement, and next setup task but only publishes `shell.onboarding.survey.submitted`. Those values are exactly the inputs a dynamic plan needs and should update the onboarding instance before app assignments are finalized.

### P0 — align runtime provenance before implementation proof

On 2026-07-22:

- `https://leadcaravan.com` returned the public marketing page with a Login link to `app.leadcaravan.com`.
- `https://leadcaravan.com/onboarding?niche=solar` and `https://app.leadcaravan.com/onboarding?niche=solar&workspace=crm` returned session-gated redirects to login.
- The direct live login request with a `returnTo` query returned a canonical redirect to `/login`; this needs a browser/authenticated follow-up to establish whether the intended return state is lost in the actual login flow.
- The running `wa-aas-app-shell` and `wa-aas-leadcaravan-fallback` containers were mounted from checkout `61c89deb…`, not this requested `f6d57a3b…` checkout.
- Local Playwright/Chromium capture did not yield a usable browser artifact, so authenticated rendering, hydration, and post-login return behavior are not claimed here.

Do not use that live host as proof of changes in this checkout until the mount is corrected or the matching checkout is explicitly selected.

## Target end-to-end experience

1. A visitor opens a niche page or quiz. The site resolves a canonical niche ID while preserving site-owned copy and CRM-owned fields.
2. The visitor completes the quiz or inquiry. The backend stores the CRM lead plus a versioned onboarding context.
3. The result offers `Continue with this playbook`, which starts login/create-account with an opaque claim token.
4. After identity verification, App Shell shows the claimed company/niche and asks only for missing high-value inputs.
5. App Shell computes a blueprint from niche, plan, role/goals, first job, data readiness, and current entitlements.
6. The customer reviews the organization/workspace name and recommended app bundle. Unavailable apps are absent or clearly deferred.
7. The orchestrator provisions core access and app assignments. Each app adapter reports ready, degraded, blocked, or skipped.
8. Launchpad shows one truthful checklist assembled from those assignments and deep-links to the exact first useful action in each app.
9. Activation occurs when real evidence is recorded, such as a CRM import, connected channel, published asset, first project milestone, or another app-owned event.

## Implementation sequence

### Phase 1 — context and catalog

1. Add immutable niche IDs, alias normalization, and a versioned onboarding blueprint schema.
2. Add `onboarding_contexts` and the opaque context-claim API.
3. Extend signup/login handoff with `onboardingContextToken` while retaining the safe generic path.
4. Persist the current Launchpad survey fields into the onboarding instance.

### Phase 2 — core orchestration

1. Add onboarding instance, task, and app-assignment persistence.
2. Make organization/workspace provisioning context-aware and idempotent.
3. Compute available/recommended apps from blueprint, plan, flags, permissions, and readiness.
4. Replace bulk progress completion with evidence-backed task transitions.

### Phase 3 — first app adapters

1. Implement CRM first because it owns the live niche and lead records.
2. Implement Chat and Projects for a complete lead-to-response-to-delivery path.
3. Add Creative conditionally for template-backed plans.
4. Use Residential Solar as the first blueprint, then prove a second niche through the same contract before calling the system generic.

### Phase 4 — rollout and measurement

1. Gate dynamic onboarding by blueprint version and organization feature flag.
2. Provide operator visibility into claim, provisioning, retries, assignments, and failure reasons.
3. Track time to core ready, time to first useful app action, task drop-off, adapter failure rate, and activation by niche/plan/source.
4. Keep the generic path as a fallback and support rollback to a previous blueprint version.

## Acceptance criteria

- A completed niche quiz can continue to account creation using an opaque, expiring, single-use claim token; no sensitive qualification values appear in the URL.
- After verified login, the claimed niche, company, and relevant answers are attached to exactly one user/organization/workspace or are rejected with a recoverable explanation.
- Marketing, quiz, CRM, and app aliases resolve to one immutable niche ID.
- Direct signups with no prior Lead Caravan context still complete successfully.
- The onboarding app list is the effective intersection of blueprint, plan, feature flags, permissions, and operational readiness.
- Provisioning and every app bootstrap adapter are retry-safe and create no duplicates.
- Launchpad reads one queryable onboarding instance and shows ready, blocked, degraded, skipped, and completed states accurately.
- No setup task is completed without app- or backend-owned evidence.
- CRM, Chat, Projects, and any conditionally assigned app receive the same organization/workspace/niche context and blueprint version.
- Source tests cover alias mapping, claim security, assignment calculation, and idempotency.
- Backend integration proof covers context claim, organization/workspace creation, assignments, and retries against PostgreSQL.
- Authenticated browser proof covers quiz/account handoff, resume after verification, app availability, truthful progress, and first-app deep links.
- Live/public proof is run only against containers or a deployment verified to originate from the exact reviewed checkout.

## Evidence map

- Public marketing and niche ownership: `sites/leadcarvan/src/data/niches.ts`, `sites/leadcarvan/src/pages/niches/[slug].astro`, `sites/leadcarvan/src/pages/onboarding.astro`, `sites/leadcarvan/src/pages/create-account.astro`, `sites/leadcarvan/src/components/SiteHeader.astro`.
- Inquiry and quiz ownership: `libraries/forms-schema/src/configs/leadcarvan.ts`, `libraries/forms-schema/src/quiz-configs/niche-fit.ts`, `sites/leadcarvan/public/form-engine.js`, `sites/leadcarvan/public/quiz-engine.js`.
- Public-to-CRM persistence: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanInquiryService.kt`, `LeadCaravanCrmForwarder.kt`, `LeadCaravanNicheCatalogRepository.kt`.
- Account and access creation: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/SignupRequest.kt`, `RegistrationService.kt`, `chat/gateway/access/AccessModels.kt`.
- App Shell onboarding: `apps/app-shell-app/src/app/onboarding/page.tsx`, `apps/app-shell-app/src/app/components/OnboardingPage.tsx`, `apps/app-shell-app/src/app-shell/onboarding/essentials.ts`, `chat/gateway/profile/ProfileService.kt`.
- Launchpad continuation: `apps/app-shell-app/src/app/launchpad/page.tsx`, `apps/app-shell-app/src/app/components/LaunchpadOnboardingSurvey.tsx`.
- Registry and app/niche behavior: `services/App-Shell/platform/app-registry/apps.yml`, `feature-flags.yml`, `apps/app-shell-app/src/app/components/backend/ProfilePage.appHub.ts`, `apps/crm-app/src/features/crm-core/mappers.ts`, `solar-research.ts`.

## Decision

Do not begin by adding more onboarding questions or more static niche conditionals. Build the context claim, canonical niche identity, persistent onboarding instance, and entitlement-aware app assignments first. Those four pieces turn the data and app infrastructure already present into a dynamic system; without them, additional screens will only collect more context that cannot reliably control provisioning.
