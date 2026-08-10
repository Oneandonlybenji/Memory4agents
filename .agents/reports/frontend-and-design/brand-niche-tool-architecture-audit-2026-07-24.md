# Brand, Niche, and Tool Surface Architecture Audit

Date: 2026-07-24  
Status: source/configuration audit complete; target architecture proposed; permanent checklist gate implemented  
Owner: platform architecture with platform UI, App Shell, billing, and product owners  
Checklist: `.agents/Scrolls/checklists/BRAND_NICHE_TOOL_ARCHITECTURE_DRIFT_AUDIT_2026-07-24.md`

```mermaid
flowchart LR
  DS["design_system/base<br/>primitive + semantic tokens"] --> UI["@wa-aas/ui<br/>shared React contract"]
  DS --> SITEV["site token snapshots<br/>7 public/tokens.css files"]
  DS --> TOOLV["tool token snapshots<br/>one vendorer"]
  UI --> SHELL["App Shell<br/>static brand.css + app themes"]
  SHELL --> APPS["routed apps<br/>12 style entrypoints"]
  SITEV --> SITES["standalone sites"]
  TOOLV --> TOOLS["standalone/hosted tools"]

  SITES -. "hostname/origin only" .-> TENANT["tenant registry"]
  TENANT --> SHELL

  FLAG["feature-flags.yml<br/>solar.enabled"] --> SHELL
  FLAG --> APPS
  NICHECOPY["copied Solar ids, URLs,<br/>routes, and public env flags"] --> APPS

  TOOLLAUNCH["tool launch.json<br/>20 capsules"] --> TOOLCAT["shell tool catalog"]
  TOOLCAT --> RBAC["route-derived ToolEntitlement<br/>permissions + MFA"]
  PLANS["plan catalog + org subscription"] --> ORGPLAN["organization plan tier"]

  BRANDGAP["Missing canonical BrandProfile<br/>and account assignment"] -.-> SHELL
  NICHEGAP["Missing canonical NicheProfile<br/>and durable activation"] -.-> SHELL
  OFFERGAP["Missing ToolOffering + SKU join"] -.-> TOOLCAT
  ATTACHGAP["Missing AccountToolEntitlement"] -.-> RBAC

  classDef sound fill:#e7f7ed,stroke:#237a43,color:#153d25;
  classDef warning fill:#fff4d6,stroke:#a96b00,color:#5f3c00;
  classDef critical fill:#ffe4e6,stroke:#b42336,color:#5d1520;
  class DS,UI,TOOLV,FLAG,PLANS sound;
  class SITEV,SHELL,APPS,SITES,TENANT,NICHECOPY,TOOLLAUNCH,TOOLCAT,RBAC,ORGPLAN,TOOLS warning;
  class BRANDGAP,NICHEGAP,OFFERGAP,ATTACHGAP critical;
```

## Executive conclusion

The repository has most of the right lower-level pieces, but not the four
cross-surface product contracts needed for the requested business flow.

What is already sound:

- the design system has a declared primitive/semantic/component ownership model;
- standalone sites and tools correctly avoid impossible cross-root runtime
  imports and have token-vendoring checks;
- App Shell has app registries, feature-flag evaluation, route policy, RBAC, MFA,
  checkout, organization billing, and subscription state;
- `libraries/forms-schema` proves that one authored niche contract can generate
  identical standalone-site and backend projections with a drift gate.

What is missing:

1. a canonical, versioned `BrandProfile` assigned to an account and projected to
   its site, shell, apps, and hosted tools;
2. a canonical `NicheProfile` plus durable account/workspace activation, distinct
   from a release flag;
3. a sellable `ToolOffering` that joins a tool, catalog entry, owner, SKU, price,
   and fulfillment behavior;
4. a persisted `AccountToolEntitlement` that attaches an offering to an account
   or workspace and is enforced by the backend as well as the shell.

The shortest path is not another UI library. It is one platform contract and
capability-manifest pipeline, using the existing registry and code-generation
patterns. The site remains standalone; it emits or consumes a generated brand
projection. The shell resolves the active account context and applies it. Apps
inherit the same evaluated context. Tools appear as available or locked
offerings, and checkout fulfillment creates a durable account attachment.

## Audit scope and limits

This audit inspected repository boundaries, package ownership, token sources,
site projections, App Shell theme/registry code, routed-app niche wiring, tool
launch/catalog/RBAC code, checkout products, billing models, subscription
migrations, and the current shell/app/tool drift report.

It is source/configuration proof only. It does not prove:

- public-host styling;
- an authenticated browser receiving account-specific brand or niche context;
- database state for a proposed account-tool attachment;
- checkout-provider webhook fulfillment for a tool SKU;
- direct-route and backend denial for an unattached tool.

The installed Brooks audit package referenced shared coverage/decay guidance
files that were absent in this environment. The available architecture guide was
used; findings below still use source → consequence → remedy and explicitly call
out dependency disorder, knowledge duplication, change propagation, cognitive
load, and testability seams.

## Current flow, by layer

### 1. Libraries and design system

`design_system/base` owns primitive tokens, semantic themes, utilities, and the
base CSS order; React components belong to `libraries/platform/ui`
(`.agents/knowledge-base/design-system/STYLE_OWNERSHIP.md:5-23`). App themes are
layered after shared tokens and recorded under the app-shell style tree
(`.agents/knowledge-base/design-system/STYLE_OWNERSHIP.md:25-39`).

The public library alias is stable, but physical ownership is harder to reason
about: `libraries/content`, `libraries/contracts`, and `libraries/platform` are
symlinks into `apps/app-shell-app` (`libraries/README.md:8-24`). This works for
imports, but it increases search and ownership ambiguity precisely where a new
cross-surface contract should live.

The strongest reusable pattern is `libraries/forms-schema`: a single niche-aware
source generates a canonical JSON artifact and vendors the same artifact into a
standalone site and the backend; `forms:check` fails on stale copies
(`libraries/forms-schema/README.md:3-33`). Brand and niche projections should use
this pattern.

### 2. Standalone sites

Sites correctly vendor design-system material because their public roots cannot
resolve cross-repo imports. Lead Caravan documents this boundary directly
(`sites/leadcarvan/public/tokens.css:1-18`) and uses a separate site-owned brand
namespace rather than overwriting design primitives
(`sites/leadcarvan/public/tokens.css:91-103`). Book With Benji has a clear
project-semantic → site-semantic bridge (`sites/bookwithbenji/public/tokens.css:1-42`).

The repository currently has seven `sites/*/public/tokens.css` snapshots. The
site color gate compares overlapping primitive names and explicitly keeps brand
values in a site namespace (`design_system/scripts/check-site-color-primitives.mjs:5-35`).
The motion gate covers vendored motion blocks.

This protects primitives, not a brand profile. Each site still defines its own
brand bridge and semantic mapping. There is no typed schema that can say “this
site's account uses brand profile version 12” and then generate both its
standalone CSS/JSON and the runtime shell projection.

### 3. Tenant routing and App Shell theming

The tenant registry is a routing registry: its contract contains only
`hostname`, `origin`, and optional `www`
(`apps/app-shell-app/src/config/tenants.ts:32-43`). Its committed entries route
three site domains but do not bind a domain to an organization, brand profile,
niche activation, or offering catalog
(`apps/app-shell-app/src/config/tenants.ts:51-63`).

All 12 routed app style entrypoints import the same shell `brand.css`. That file
defines one static primary/secondary/accent set
(`apps/app-shell-app/platform/app-shell/src/style/brand.css:79-92`).
`subapps.json` selects a fixed stylesheet and fixed accent per app; for example,
Chat and CRM have static accent values
(`apps/app-shell-app/platform/app-shell/src/manifest/subapps.json:78-124`).

The theme bootstrap restores only light/dark/system from local storage
(`apps/app-shell-app/platform/app-shell/src/components/workspace-theme-bootstrap-script.ts:6-25`).
Appearance preferences include theme, density, font size, and a user accent
string (`apps/app-shell-app/platform/app-shell/src/settings/features/appearance/fields.ts:4-35`).
Those are user preferences, not an account brand contract.

The visible Brand and Brand Management pages are Sandbox fixtures with local
arrays for colors, assets, metrics, and campaigns
(`apps/app-shell-app/src/sandbox/src/pages/account-management/BrandPage.tsx:27-50`;
`apps/app-shell-app/src/sandbox/src/pages/account-management/BrandManagementPage.tsx:37-150`).
They must not be treated as a live control plane.

### 4. Niche flags and app consumption

The feature-flag registry has one cross-app niche switch, `solar.enabled`,
described as spanning Product, CRM, Chat, Creative, and Projects
(`services/App-Shell/platform/app-registry/feature-flags.yml:29-31`).
The flag engine supports deterministic plan/role/region rules and explicit
tenant/user overrides
(`apps/app-shell-app/platform/app-shell-sdk/src/featureFlagRules.ts:22-45,79-117`).
This is a good rollout mechanism.

The durable niche definition is not centralized. `apps.yml` repeats
`niche-solar-residential` in app onboarding metadata for Chat, CRM, Projects, and
Creative (`services/App-Shell/platform/app-registry/apps.yml:35-63,115-143`).
Product, Creative, Chat, Projects, and CRM also repeat Solar ids, URLs, query
routes, aliases, or public build flags in local source:

- `apps/product-app/src/app/models/offer-workspace.ts:412-423`
- `apps/creative-app/src/app/data/your-solar-info-project-linkage.ts:9-27`
- `apps/chat-app/src/app/logic/chatApp.ts:41-46`
- `apps/project-management-app/src/app/logic/solarTaskBoard.ts:1-5`
- `apps/crm-app/src/features/crm-core/solar-research.ts:4-10`

The audit found nine non-test, non-generated files across those five apps that
embed the same niche id. Chat, Product, and Projects also read
`NEXT_PUBLIC_SOLAR_NICHE_ENABLED`, creating a second build-time projection of
the registry flag.

A rollout flag answers “may this code path be available?” It should not answer
“which niche did this account configure?” A `NicheProfile` and
account/workspace activation must be durable; the feature flag can then suppress
that activation for release safety.

### 5. Tool registration and access

The tool layer has a useful one-way token vendorer. It flattens canonical design
tokens and checks registered runtime/template snapshots
(`tool/scripts/vendor-ds-tokens.mjs:1-18,50-90`). This is the right approach for
standalone runtimes.

The current `tools:tokens:check` is not green: all three registered snapshots
are stale. Those files were already staged/modified when this audit began
(`tool/_runtime/vendor/tokens.css`, `tool/_tool-template/public/vendor/tokens.css`,
and `tool/event-management/public/vendor/tokens.css`), so this task did not
overwrite them. Reconcile that in the owning change, run `tools:tokens:sync`,
and then re-run the check.

The user-facing tool catalog is handwritten in App Shell. It derives each
`ToolEntitlement` from category, label, and route
(`apps/app-shell-app/src/app/components/tools/tool-catalog.ts:433-460`).
That entitlement describes owner, app/service, permissions, tenancy, resource
ownership, MFA, and route policy
(`apps/app-shell-app/src/app-shell/security/tool-entitlements.ts:15-40`).
Access is currently the conjunction of required permissions and MFA
(`apps/app-shell-app/src/app-shell/security/tool-entitlements.ts:305-313`).
The proxy enforces that policy on shell-native tool routes
(`apps/app-shell-app/src/app/proxy.ts:897-955`).

This is good RBAC, but it is not a purchased entitlement. The identity type has
only permissions and MFA; it has no account offering/grant set
(`apps/app-shell-app/src/app-shell/security/tool-entitlements.ts:42-45`).
The Tools page filters unavailable entries out
(`apps/app-shell-app/src/app/components/ToolsPage.tsx:63-82`), so it cannot show
a locked offering with an upsell action.

There are 20 authored `tool/*/launch.json` capsules. They generate test checkout
ids such as `tool-workflow-builder-test` and say promotion must verify plan
mapping and workspace entitlements
(`tool/workflow-builder/launch.json:10-39`). None of the 20 currently declares
the `lifecycleClass` required by the architecture contract
(`launch/shell-app-tool-boundaries.json:160-184`). The generator and the
permanent contract therefore disagree.

### 6. Checkout, subscriptions, and account state

The checkout catalog defines one media product plus the Starter, Professional,
and Enterprise plan/cycle matrix
(`apps/app-shell-app/src/lib/products.ts:1-17,25-95`). None of the 20 generated
`tool-*-test` plan ids is registered there.

Backend billing persists organization plan tier and cycle, and subscriptions
are also organization-level
(`services/chat/chat-gateway/src/main/resources/db/migration/platform/V29__add_organization_billing_settings.sql:1-29`;
`services/chat/chat-gateway/src/main/resources/db/migration/platform/V129__add_recurring_billing_subscriptions.sql:10-49`).
Paid-order fulfillment parses only the known plan/cycle slug shape and upgrades
the organization's coarse plan
(`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationBillingService.kt:448-465,573-590`).

The session response exposes organization/workspace identity, permissions, plan
tier, access status, and Chat-oriented workspace entitlements, but no brand
profile, niche activation set, tool offerings, or account-tool grants
(`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionCheckResponse.kt:10-38`;
`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt:269-280`).

Targeted source searches found no account-tool or workspace-tool attachment
table/model/service. The repository can sell a plan and enforce route
permissions, but it cannot yet persist “account A owns tool offering B.”

## Findings

### Critical 1 — No brand control plane

Source: site-local brand bridges, hostname-only tenant records, static
`brand.css`, local appearance preferences, and Sandbox fixtures.

Consequence: changing a site's guideline cannot safely and deterministically
customize the corresponding account's shell, apps, and hosted tools. Each
surface can look correct in isolation while representing a different brand
version.

Remedy: define `BrandProfileV1`, persist account/site/workspace assignments,
generate standalone-site projections, and include the resolved profile/version
in an authenticated capability manifest. Apply only allowlisted semantic roles,
not arbitrary CSS.

### Critical 2 — “Tool entitlement” conflates RBAC with purchase

Source: route-derived `ToolEntitlement` contains permissions/MFA but no offering
or account attachment; billing stores only an organization plan tier.

Consequence: a tool can be navigationally visible or permission-allowed without
being purchased, while an unavailable tool disappears instead of becoming an
upsell. Checkout cannot fulfill an individual tool grant.

Remedy: add `ToolOfferingV1` and persisted `AccountToolEntitlementV1`.
Production access must require both the purchased/trial/admin attachment and
the existing RBAC/resource/MFA policy. The backend action must enforce the same
intersection as the direct route.

### High 3 — Niche knowledge is duplicated across five apps

Source: the registry flag is central, but niche ids, domain, routes, aliases,
app participation, and build-time env flags are copied locally.

Consequence: adding a second niche multiplies edits and makes cross-app route
drift likely. A build-time flag can disagree with the shell's evaluated
tenant/user override.

Remedy: add `NicheProfileV1` to the existing platform registry contract, store
account/workspace activations separately, generate app/site projections where
runtime consumption is impossible, and retire per-app public niche env flags.

### High 4 — Tool generator and permanent lifecycle contract disagree

Source: 20 launch capsules exist, zero declare `lifecycleClass`, while the
contract requires it.

Consequence: every newly generated sellable tool starts with known architecture
debt; the generated drift report warns rather than preventing creation-time
drift.

Remedy: make `create-tool.mjs` emit and validate lifecycle, stable offering id,
owner, SKU posture, brand inheritance, niche eligibility, and fulfillment
state. Add a creation-time contract test before migrating existing capsules.

### Medium 5 — Site drift gates stop below the brand-profile layer

Source: color and motion gates protect vendored primitives, but site brand
bridges remain independently authored.

Consequence: primitives stay clean while semantic brand meaning can diverge.
The system can prove “red-500 matches” but not “the active account's primary
action, logo, type, and voice are profile version 12 everywhere.”

Remedy: generate a small `brand-profile.css` and `brand-profile.json` per site,
and add a check equivalent to `forms:check`. Keep site-only presentation tokens
on top of that generated bridge.

### Medium 6 — Registry and physical ownership produce cognitive load

Source: tenant registry, app registry, feature flags, subapp manifest, command
registry, tool catalog, launch capsules, port registry, products, and billing
are individually sensible but have no join contract. Shared contracts and UI
also physically live under App Shell behind library symlinks.

Consequence: engineers can update the right fact in the wrong registry, and
ordinary searches can miss the physical source. Change propagation depends on
tribal knowledge.

Remedy: keep the existing owners, but introduce stable ids and referential
integrity checks across their projections. Put wire types in the existing
platform-contract package first; handle physical package relocation as a
separate migration.

### Medium 7 — Brand-management UI overstates readiness

Source: Sandbox Brand pages use static local arrays and action-looking buttons.

Consequence: discovery can mistake a visual fixture for an account brand
authority, encouraging code to integrate against a non-persistent surface.

Remedy: label it prototype-only now. Promote it only after it reads/writes the
canonical brand API with versioning, preview, validation, audit history, and
rollback.

## Target contract

Use the existing platform-contract import lane (`libraries/contracts/platform`,
physically under App Shell today) for wire shapes. Use the App Shell backend and
platform registry as the authority for definitions and assignments. Do not
create an app-local brand or niche library.

```ts
type BrandProfileV1 = {
  id: string;
  version: number;
  accountId: string;
  assignments: {
    siteIds: string[];
    workspaceIds?: string[];
  };
  semanticTokens: {
    action: string;
    actionHover: string;
    accent: string;
    surface?: string;
    text?: string;
    focus?: string;
  };
  assets: {
    logoUrl?: string;
    markUrl?: string;
    faviconUrl?: string;
  };
  typography: {
    headingFamily?: string;
    bodyFamily?: string;
  };
  voice?: {
    name: string;
    traits: string[];
  };
  status: "draft" | "active" | "retired";
};

type NicheProfileV1 = {
  id: string;
  slug: string;
  name: string;
  siteId?: string;
  rolloutFlagKey?: string;
  appBindings: Array<{
    appId: string;
    route: string;
    role: "primary" | "supporting";
  }>;
  eligibleToolOfferingIds: string[];
};

type ToolOfferingV1 = {
  id: string;
  toolId: string;
  owner: string;
  owningAppId?: string;
  backendService?: string;
  lifecycleClass: string;
  catalog: {
    category: string;
    label: string;
    route: string;
  };
  commerce: {
    productSlug: string;
    billingMode: "included" | "one-time" | "subscription" | "contact-sales";
  };
  nicheIds: string[];
  brandMode: "inherit-account" | "standalone-declared";
};

type AccountToolEntitlementV1 = {
  accountId: string;
  workspaceId?: string;
  offeringId: string;
  state: "trialing" | "active" | "grace" | "suspended" | "canceled";
  source: "checkout" | "plan" | "support" | "admin" | "promotion";
  provider?: string;
  providerSubscriptionItemId?: string;
  limits?: Record<string, number>;
  effectiveAt: string;
  expiresAt?: string;
};

type SurfaceCapabilityManifestV1 = {
  accountId: string;
  workspaceId?: string;
  brandProfile: BrandProfileV1;
  nicheActivations: NicheProfileV1[];
  evaluatedFlags: Record<string, boolean>;
  attachedTools: AccountToolEntitlementV1[];
  availableToolOfferings: ToolOfferingV1[];
  version: string;
};
```

The capability manifest is a projection, not a new authority. It joins current
account assignments, registry definitions, rollout evaluation, RBAC-relevant
session context, and commerce state for one request.

## Target flow and enforcement

| Stage | Authority | Projection/consumer | Required gate |
| --- | --- | --- | --- |
| Brand authoring | Brand API + versioned profile | Site preview/editor | schema, safe token allowlist, asset policy |
| Standalone site build | Active profile version | generated CSS/JSON in `sites/<site>` | generated-artifact drift check |
| Authenticated entry | account/workspace assignments | capability manifest | backend authorization and cache/version policy |
| Shell render | capability manifest | root semantic CSS vars, logo/voice context | invalid profile falls back safely |
| App render | shell/profile context | app-local semantic extension | no copied account brand/niche constants |
| Niche behavior | profile + durable activation + flag evaluation | shell/apps/tools | activation and rollout remain distinct |
| Tool discovery | offering catalog + account attachments | available and locked/upsell cards | stable offering id and CTA |
| Checkout | product catalog | provider checkout | offering↔SKU referential check |
| Fulfillment | verified webhook/admin workflow | account-tool entitlement row | idempotency, audit, provider reference |
| Direct route/action | attachment + flag + RBAC + ownership + MFA | proxy and backend policy | fail closed at both layers |

## Migration slices

### Slice 0 — Permanent architecture gate — complete

- The permanent strategy now includes Site, BrandProfile, NicheProfile,
  rollout-vs-activation, ToolOffering, and AccountToolEntitlement rules.
- The machine contract carries the same five dimensions and review questions.
- Surface-related Red→Yellow transitions must cite both artifacts and include
  `<!-- checklist-refresh:surface-architecture:permanent -->`.
- A documented false-positive exemption is allowed only with a concrete reason.
- The gate fails closed if the machine contract loses any required dimension.

Evidence:

- `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md:7-29,31-117`
- `launch/shell-app-tool-boundaries.json:24-78,307-349`
- `services/project-management/project-mangement-service/checklist-refresh/src/surface-architecture-gate.js:4-75,109-167`
- `services/project-management/project-mangement-service/checklist-refresh/src/index.js:1337-1385,1946-2040`

### Slice 1 — Contract and projection spine

Owner: platform contracts + App Shell registry.

1. Add the five versioned wire shapes above to the existing platform-contract
   package.
2. Add authored `brands.yml`, `niches.yml`, and `tool-offerings.yml` definitions
   beside the current App Shell registry, or extend an existing registry schema
   if ownership review prefers fewer files.
3. Add referential checks for account/site/app/tool ids and product slugs.
4. Extend registry SDK parsing; generate standalone snapshots rather than
   importing registry runtime into sites.

Exit proof: schema/unit tests, registry drift test, generated projection check,
and one invalid-reference negative test.

### Slice 2 — One brand end to end

Owner: platform UI + App Shell + one site owner.

Use Your Solar Info as the first vertical slice:

1. persist one brand profile and site/account assignment;
2. generate the site's semantic CSS/JSON bridge;
3. include profile id/version in the authenticated manifest;
4. apply safe CSS custom properties before shell/app paint;
5. prove Shell, CRM, and Projects inherit it without local constants.

Exit proof: source/codegen, authenticated browser, computed-style, fallback,
reduced-motion/forced-colors, and public-host proof kept separate.

### Slice 3 — Consolidate Solar niche metadata

Owner: platform registry + Product, CRM, Chat, Creative, Projects.

1. Create one Solar `NicheProfile`.
2. Generate or consume app bindings from that profile.
3. Persist account/workspace activation.
4. Retain `solar.enabled` only as rollout suppression.
5. Remove `NEXT_PUBLIC_SOLAR_NICHE_ENABLED` after split-app runtime delivery is
   proven.

Exit proof: one golden contract test across all five apps, plus direct URL and
authenticated runtime proof.

### Slice 4 — Sell and attach one tool

Owner: billing + App Shell + the selected tool's owning app/service.

1. Pick one production-ready tool; do not start with all 39.
2. Register its stable offering and real product slug.
3. Add an RLS-scoped account/workspace tool-entitlement table and repository.
4. Fulfill via idempotent verified webhook; support/admin grants use audited
   service methods, not direct UI state.
5. Add attachment and offering data to the capability manifest.
6. Show a locked upsell card when available but unattached.
7. Enforce the same decision at direct route and backend action.

Exit proof: migration/repository tests, webhook replay test, session/API
readback, locked/upsell browser path, paid fulfillment, and negative direct
route/backend tests.

### Slice 5 — Align the tool generator and drift gate

Owner: Tooling Platform.

1. Extend `create-tool.mjs` to require lifecycle and offering posture.
2. Generate one catalog projection rather than copying category/label/route.
3. Make missing lifecycle, owner, product mapping, or fulfillment policy an
   error for sellable tools.
4. Keep prototype and local-only tools valid with explicit non-sellable states.

Exit proof: generator golden test, migration of existing launch capsules, and a
current `architecture:surface-drift:check`.

## Testability seams and observability

Add stable decision reasons to the capability API and access events:

- `brand_profile_applied` / `brand_profile_fallback`;
- `niche_inactive` / `niche_rollout_disabled`;
- `tool_not_attached`;
- `tool_rollout_disabled`;
- `tool_permission_denied`;
- `tool_mfa_required`;
- `tool_entitlement_active`.

Do not send raw brand CSS, billing secrets, or provider payloads to analytics.
Log stable ids, versions, decision reason, account/workspace scope, and request
correlation only.

The clean unit seam is a pure resolver:

```text
resolveSurfaceCapabilities(
  account assignments,
  registry definitions,
  evaluated flags,
  identity permissions,
  billing/tool attachments
) -> manifest + decision reasons
```

Then test adapters separately: DB repositories, registry parser, generated site
projection, session endpoint, shell CSS application, proxy policy, backend
action policy, and checkout fulfillment.

## Validation snapshot

| Check | Result | Interpretation |
| --- | --- | --- |
| checklist surface-gate unit suite | pass: 5 tests, 0 failures | adoption, exemption, scope, and permanent-dimension fail-closed behavior are covered |
| checklist refresh + verifier smoke | pass | a surface Red→Yellow transition receives an architecture follow-up and clears only after adoption |
| contract JSON/invariant check | pass | all five permanent experience dimensions are present |
| `forms:check` | pass | the existing generated niche-form precedent is in sync |
| `quality:app-style-contracts` | pass for 11 apps | app style ownership contracts remain valid; Creative and Success retain reported warnings |
| `architecture:surface-drift:check` | pass: 53 surfaces, 103 findings | generated Shell/App/Tool snapshot matches current sources |
| `quality:design-tokens` | fail: 5 debt files, 8 debt findings | known source debt remains; no report was rewritten by check mode |
| `tools:tokens:check` | fail: 3 of 3 snapshots stale | pre-existing staged/modified generated snapshots were preserved |
| report shape and representative evidence paths | pass | one Mermaid flow, balanced fences, and inspected source paths exist |
| scoped `git diff --check` | pass | no whitespace errors in the gate/contract/guideline changes |

The two failing token checks are not evidence that the new gate failed. They are
current design-system debt surfaced by this audit and remain open work. Runtime,
browser, database, billing-provider, and public-host claims remain unproven.

## Architecture risks

| Risk | Current signal | Control |
| --- | --- | --- |
| Dependency disorder | shared package paths physically live under App Shell | stable public imports now; plan relocation separately |
| Model distortion | “tenant,” “flag,” and “entitlement” each carry multiple meanings | explicit BrandProfile, NicheActivation, RolloutFlag, ToolOffering, AccountToolEntitlement vocabulary |
| Knowledge duplication | Solar ids/routes copied across five apps | canonical niche profile and generated/runtime projection |
| Accidental complexity | many registries without stable joins | stable ids plus referential gates, not a replacement mega-registry |
| Change propagation | site semantic changes do not reach runtime shell | versioned brand projection and manifest |
| Cognitive overload | Sandbox fixture resembles a control plane | prototype labeling until real API promotion |
| Testability gap | frontend filter can hide tools without proving backend denial | one pure resolver plus route and backend negative tests |
| Commerce ambiguity | generated tool checkout ids are absent from product catalog | offering↔SKU gate and audited fulfillment |

## Permanent decision

The permanent architecture is now:

1. **Sites author/preview brand intent and consume generated projections.**
2. **An account BrandProfile customizes Shell; apps and hosted tools inherit it.**
3. **NicheProfile + durable activation configures account/workspace behavior.**
4. **Feature flags control rollout only.**
5. **ToolOffering defines what can be sold.**
6. **AccountToolEntitlement records what is attached.**
7. **RBAC, resource ownership, and MFA still decide what the current identity may
   do.**
8. **Red→Yellow surface checklists must explicitly adopt this architecture or
   document a genuine non-surface exemption.**

This eliminates the most dangerous drift: making brand, niche, rollout,
permission, plan, and purchase look like interchangeable booleans.
