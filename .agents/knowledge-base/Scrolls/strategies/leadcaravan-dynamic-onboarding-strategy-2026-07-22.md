# Lead Caravan Dynamic Onboarding Strategy — 2026-07-22

Status: In implementation — core context/claim and dynamic plan rendering landed; adapters, rollout, and runtime proof remain gated  
Owner lane: App Shell onboarding with Lead Caravan, CRM, registry, and assigned-app owners  
Source audit: [Lead Caravan Dynamic Onboarding Audit](../../../reports/app-customer-success/LEADCARAVAN_DYNAMIC_ONBOARDING_AUDIT_2026-07-22.md)  
Execution record: [Lead Caravan Dynamic Onboarding Implementation Checklist](../../../Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md)
Architecture decision: [Lead Caravan Dynamic Onboarding Boundary ADR](../../../Scrolls/architecture/adrs/adr-2026-07-22-leadcaravan-dynamic-onboarding-boundary.md)

## Objective

Turn the current disconnected Lead Caravan acquisition and App Shell setup paths into one secure, resumable, niche-aware onboarding system that:

- claims public quiz/inquiry context after verified authentication;
- provisions the correct organization/workspace context;
- recommends only enabled, entitled, usable apps;
- gives each assigned app a versioned, retry-safe bootstrap recipe;
- shows truthful setup and activation progress in Launchpad;
- preserves a safe generic path for users who did not start on Lead Caravan.

The first production blueprint should be Residential Solar because the repo already has a Solar niche ID, feature flag, CRM defaults, and cross-app paths. A second materially different niche must pass through the same contract before the system is considered generic.

## North-star experience

```text
Niche page / quiz / inquiry
  -> server-owned onboarding context
  -> opaque one-time claim token
  -> login / create account / email verification
  -> claimed company + niche + qualification snapshot
  -> App Shell onboarding instance
  -> effective app assignments
  -> idempotent app bootstrap adapters
  -> truthful Launchpad checklist
  -> app-owned activation evidence
```

The customer should not have to repeat facts already supplied on Lead Caravan. App Shell should ask only for missing, high-value inputs, explain why each app is assigned, and surface a recoverable status when setup cannot complete automatically.

## Strategic decisions

### 1. App Shell owns orchestration; owning apps own their data

App Shell owns the onboarding instance, state machine, assignment calculation, retries, and Launchpad status. CRM, Chat, Projects, Creative, Product, Finance, Customer Success, and other apps own their own bootstrap mutations and activation evidence.

Do not build an App Shell service that writes directly into every app's tables. Define a small versioned adapter contract and let each owner implement it.

### 2. Public context is captured early but trusted only after a secure claim

Lead Caravan can create the context record at inquiry/quiz time. It must not provision private resources or attach CRM history to a user before authentication and identity verification.

The browser carries only an opaque, expiring, single-use token. Sensitive answers, company details, budgets, contact identity, and campaign metadata remain server-side.

### 3. One immutable niche identity joins several owner-specific sources

The marketing site should continue to own niche copy and templates. CRM should continue to own live contact fields. The quiz should continue to own its question/branch presentation. The registry and apps should continue to own access and behavior.

All of them must reference one immutable `nicheId` plus an alias map. Do not force all content into one file, and do not keep joining systems through mutable names or independently invented slugs.

### 4. A blueprint is a versioned decision snapshot, not live scattered conditionals

An onboarding blueprint combines niche, plan/product, role/goals, first job, data readiness, registry flags, permissions, and operational readiness into a durable snapshot. The snapshot records why apps and tasks were assigned so later catalog changes do not silently rewrite an in-flight customer's plan.

### 5. Progress requires evidence

UI completion, event emission, and provisioning completion are different states. A task becomes complete only when its owning backend or app records the named evidence. Unsupported, skipped, blocked, degraded, and failed states remain distinct.

### 6. The generic direct-signup path stays first-class

If there is no claim token, App Shell continues to create valid default access and asks the essential generic questions. Dynamic onboarding is an enrichment of the stable auth/access path, not a requirement for all signups.

## Target platform model

### Context layer

`onboarding_contexts` holds public-source context, CRM references, canonical niche ID, normalized qualification data, campaign references, schema version, expiry, and claim status. It is created by Lead Caravan public endpoints and claimed once after verified authentication.

### Instance layer

`onboarding_instances` binds a user, organization, workspace, claimed context, blueprint/version, current state, and recoverable failure information. It is the queryable source for resume and support.

### Assignment layer

`onboarding_app_assignments` records the effective decision for each app: recommended, optional, unavailable, not entitled, assigned, bootstrapping, ready, degraded, blocked, failed, or skipped. It also holds adapter version, prerequisites, and the first useful route.

### Task layer

`onboarding_tasks` records stable task keys, owner app, required/optional status, state, evidence, and timestamps. Launchpad renders this data instead of inferring completion from a static list.

### Registry descriptor

Each app registry entry needs onboarding metadata or a linked descriptor covering applicable blueprints/niches, plan capabilities, permissions/flags, prerequisites, bootstrap adapter/version, first-task route, and activation evidence contract.

## State machine

```text
context_captured
  -> identity_pending
  -> context_claimed
  -> core_profile_required
  -> core_provisioning
  -> app_bootstrap_pending
  -> ready
  -> activated
```

`blocked`, `degraded`, and `failed` are recoverable states attached to the provisioning stage or app assignment that produced them. Retries use stable idempotency keys based on organization, workspace, blueprint version, app, and adapter version.

## Delivery lanes

### Lane 0 — runtime provenance and baseline proof

Owner: runtime/App Shell operations.

Before implementation proof, align the selected runtime with this `f6d57a3b…` checkout or explicitly move execution to the currently mounted `61c89deb…` checkout. Record exact mounts, public host, route, browser session, and backend origin. The audit's public HTTP evidence remains useful, but it is not proof that this checkout renders live.

Gate: authenticated current-flow evidence exists for quiz/contact → auth → onboarding → Launchpad, with the exact checkout provenance recorded.

### Lane 1 — canonical niche and blueprint contracts

Owner: platform contracts/forms schema with Lead Caravan and CRM review.

Define immutable niche IDs, aliases, lifecycle status, blueprint schema/version, app recommendations, prerequisites, and task recipe references. Map the existing marketing slugs, quiz values, CRM names/slugs, and Solar constants without breaking public URLs or CRM records.

Gate: contract tests prove every current Lead Caravan niche/quiz value resolves deterministically or is explicitly unsupported.

### Lane 2 — context capture and secure claim

Owner: Lead Caravan frontend/backend plus Auth.

Create context records from the existing public inquiry and quiz persistence path. Return an opaque continuation token only after an explicit continue-to-account action. Preserve it through login, create account, verification, and resume. Claim it once after verified identity and bind it to the correct organization/workspace.

Gate: expiry, replay, wrong-user, duplicate-account, invite, and generic-signup paths are tested; no sensitive context appears in URLs, logs, or analytics payloads.

### Lane 3 — core onboarding instance and provisioning

Owner: App Shell profile/access.

Persist the onboarding instance and survey inputs, resolve missing core questions, and make default organization/workspace creation context-aware while preserving generic fallback. Replace bulk progress completion with task state backed by evidence.

Gate: retries produce one organization/workspace and one onboarding instance; no unperformed setup task is reported complete.

### Lane 4 — effective app assignment

Owner: App Shell registry/entitlements.

Calculate assignments from the intersection of blueprint, purchased plan/product, organization flags, granted permissions, and app readiness. Onboarding and Launchpad must consume the same effective result.

Gate: a disabled, unentitled, denied, or unhealthy app cannot be recommended as ready; every missing optional app has a deterministic fallback.

### Lane 5 — pilot app adapters

Owner: CRM first, then Chat and Projects; Creative conditional.

CRM claims or creates the customer/company/niche records and the first qualification/pipeline task. Chat offers channel setup and templates only when its prerequisites are available. Projects creates the versioned delivery/setup checklist. Creative attaches a template bundle only for entitled plans.

Gate: Residential Solar reaches ready/activated with idempotent database readback, then a second niche passes through the same interfaces without new App Shell conditionals.

### Lane 6 — dynamic onboarding and Launchpad UX

Owner: App Shell frontend with accessibility review.

Show claimed context, ask only missing questions, explain recommendations, allow safe edits, and render assignment/task state with retry and support paths. Keep the experience resumable on mobile and keyboard accessible.

Gate: authenticated browser proof covers continue-with-playbook, resume, unavailable apps, degraded setup, retry, and first useful app deep links.

### Lane 7 — observability, support, and rollout

Owner: App Shell operations/product analytics.

Expose onboarding instance and adapter health to authorized support/admin users. Publish transition events from durable state changes. Roll out by blueprint version and organization flag with rollback to the generic path.

Gate: operators can identify and retry a failed assignment without raw SQL, and dashboards distinguish context claim, core ready, app ready, and activated.

## Dependency order

```text
runtime provenance
  -> niche/blueprint contract
  -> context claim
  -> onboarding persistence/core provisioning
  -> effective assignments
  -> app adapters
  -> dynamic UI + Launchpad
  -> guarded rollout
```

UI prototypes may run alongside contract work, but production UI must not invent a separate state model. App adapter scaffolding may run alongside core persistence once the adapter contract is stable.

## Pilot scope

The smallest meaningful pilot is:

- Lead Caravan niche-fit quiz and niche-aware inquiry;
- opaque continuation into account creation;
- Residential Solar blueprint;
- CRM required, Chat and Projects assigned when ready, Creative conditional;
- one truthful Launchpad plan;
- one app-owned activation event per assigned app;
- generic direct signup preserved;
- one second niche, preferably a non-Solar home-service niche, proving alias and recipe reuse.

Finance, Legal, Product, Customer Success, and broad all-app automation are not pilot requirements unless the selected product/plan explicitly needs them.

## Release strategy

1. Ship schema and read-only decision output behind an internal flag.
2. Shadow-calculate assignments for existing signups and compare them with current static recommendations without changing UX.
3. Enable claim/context display for internal and test organizations.
4. Enable Solar adapter provisioning for a controlled cohort.
5. Add the second niche and compare activation/drop-off.
6. Make dynamic onboarding the Lead Caravan default only after rollback, support, and runtime proof are green.

Every onboarding instance stores its blueprint and adapter versions so in-flight customers can finish on the version they started with.

## Risks and mitigations

- Identity misattachment: require verified identity and single-use server claims; never attach by email match alone.
- Duplicate resources on retries: require idempotency keys and database uniqueness at context, instance, assignment, and app recipe boundaries.
- Niche drift: use immutable IDs and tested aliases; retain owner-specific copy/field data behind references.
- Registry/parser drift: evolve registry schema through its real generator/validation lane, not an unvalidated YAML-only field.
- Broad default permissions: calculate onboarding assignments independently from baseline entry grants and continue enforcing route/backend authorization.
- Partial app outages: represent degraded/blocked state and let the rest of the plan continue when safe.
- False completion: require evidence owned by the relevant backend/app and remove wholesale progress marking.
- Runtime-source mismatch: verify mounts before every live/public proof claim.

## Related existing checklist ownership

Generic Shell onboarding items already tracked in `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/onboarding-completeness-checklist-2026-06-03.md` remain owned there. This strategy's implementation checklist owns the Lead Caravan context claim, canonical niche/blueprint, dynamic assignment, app-adapter, and end-to-end proof gaps. When work satisfies both, record evidence in both files rather than closing one by implication.

The public auth/live rechecks in `.agents/Scrolls/checklists/leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md` also remain in that existing lane.

## Definition of done

1. A Lead Caravan quiz/inquiry can continue through verified auth without re-entry and without leaking context in the URL.
2. Marketing, quiz, CRM, App Shell, registry, and assigned apps agree on one canonical niche identity and blueprint version.
3. Core access and app bootstrap are idempotent, retryable, observable, and tenant-safe.
4. Only enabled, entitled, permitted, and operationally ready apps are presented as ready recommendations.
5. Launchpad progress is driven by durable assignments/tasks and app-owned evidence.
6. Solar and a second niche complete through the same contract with no new App Shell niche conditional.
7. Generic direct signup still works.
8. Source, backend, database, authenticated browser, and exact-checkout live/public proof lanes are all recorded separately and green.
