# Site, Shell, App, and Tool Separation of Concerns

Date: 2026-07-24  
Status: permanent surface architecture guideline  
Owner: platform-architecture with platform-ui and product owners

## Permanence and checklist adoption

This is the permanent responsibility guideline for customer-facing and
operator-facing surfaces. A later ADR may evolve the contract deliberately,
but a feature, checklist, generated report, or temporary implementation must
not silently replace it.

When a surface-related checklist moves from Red to Yellow, it must state that it
adopts this guideline and the machine-readable contract:

```md
Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->
```

`checklists:refresh` enforces that declaration for checklist paths or contents
that reference App Shell, apps, sites, the design system, brand/niche surfaces,
Sandbox, or tools. A checklist caught only by a broad scope signal may use the
documented non-surface exception marker described in the checklist-refresh
README; the exception must include a concrete reason and does not weaken this
guideline for actual surface work.

## Decision

WA-AAS product surfaces use four distinct responsibility classes:

1. **Site** — a standalone public acquisition, education, brand-authoring, and
   shell-handoff surface. A site consumes generated projections and never
   becomes the authenticated account-policy runtime.
2. **Shell** — the host, identity/policy entry, navigation, route registry,
   readiness, and cross-app coordination layer.
3. **App** — a domain workspace that owns its routes, workflows, presentation,
   and domain-facing API adapters.
4. **Tool** — a bounded task surface or operator utility with an explicit
   lifecycle, owner, runtime, data posture, and promotion path.

The classes describe responsibility, not merely folders. A tool can be rendered
inside the shell while remaining app-owned. An app can consume shell packages
without importing shell source. A standalone `tool/` container is a launch or
provenance surface until promotion names the production owner.

Machine-readable policy:
`launch/shell-app-tool-boundaries.json`.

Current drift report:
`.agents/reports/platform-and-devops/SHELL_APP_TOOL_SEPARATION_DRIFT.md`.

## Responsibility matrix

| Concern | Site | Shell | App | Tool |
| --- | --- | --- | --- | --- |
| Global auth/session/onboarding | Public handoff only | Owns | Consumes | Consumes through host |
| Brand guideline and application | Authors/previews and consumes a generated projection | Resolves the account profile and applies semantic roles | Inherits; extends app-local roles only | Inherits when hosted; declares limits when standalone |
| Global navigation and workspace discovery | Public links only | Owns | Declares metadata | Declares launch/offering metadata |
| Domain routes and workflows | Public conversion journey only | Routes/hosts only | Owns | Owns one bounded task or delegates |
| Domain business rules and persistence | Must not own authenticated rules | Must not own by convenience | Owns through backend/contracts | Must name authority; local-only state must be explicit |
| Niche activation | Captures intent and renders its generated niche projection | Resolves durable account/workspace activation plus rollout availability | Consumes the evaluated activation | Declares niche eligibility; does not self-enable |
| Purchased tool access | Shows public offer/handoff only | Discovers, upsells, and gates | May own the tool workflow | Requires an account attachment plus RBAC/backend policy |
| Cross-app coordination | Public handoff | Registry, commands, routes, shared policy | Uses public contracts/events | Emits typed result or review artifact |
| Experimentation | Public experiment with explicit promotion owner | Hosts the Sandbox boundary | Owns domain experiments after assignment | Valid starting state with promotion decision |
| Production readiness | Build/public-host and generated-projection proof | Shell/proxy/access proof | Domain/runtime proof | Offering, attachment, data, auth, and owner proof |

## Permanent experience flow

The four responsibility classes share five separate policy dimensions. They
must remain separate even when one UI presents them together:

1. **Brand profile** — a versioned account-level contract containing allowlisted
   semantic color roles, assets, typography references, voice, and assignments.
   A site's brand guideline is an authoring and preview surface for this profile.
   Standalone sites consume generated CSS/JSON snapshots; the authenticated shell
   resolves the active account profile and applies it before routed apps render.
2. **Niche activation** — a durable account/workspace association with a stable
   niche profile. The profile names its site, applicable apps, routes,
   capabilities, and eligible tool offerings. Apps consume the same evaluated
   activation instead of copying identifiers and URLs.
3. **Rollout flag** — a release-safety override. A flag may suppress a niche,
   app, or tool, but it does not prove that an account configured or purchased
   anything.
4. **Tool offering** — a stable offering joins tool launch metadata, catalog
   placement, product SKU, price, owner, and fulfillment policy. It describes
   what can be sold, not what an account already owns.
5. **Account tool entitlement** — a persisted attachment records purchase,
   trial, support, or admin assignment. Actual access is the intersection of that
   attachment, rollout availability, RBAC, resource ownership, and MFA policy.

The required flow is:

```text
site brand authoring
  -> validated BrandProfile
  -> generated site projection + persisted account assignment
  -> authenticated capability manifest
  -> shell applies semantic roles
  -> apps and hosted tools inherit

NicheProfile + account/workspace activation
  -> capability manifest
  -> shell/app/tool niche behavior
  -> feature flag may suppress availability, never grant purchase

ToolOffering
  -> checkout product
  -> webhook or audited assignment
  -> AccountToolEntitlement
  -> shell discovery/upsell + direct-route and backend enforcement
```

The machine-readable permanence clause and required review questions live in
`launch/shell-app-tool-boundaries.json` under `experienceArchitecture`.

## Allowed interaction paths

### Site to brand profile and shell

Sites stay standalone. They may author and preview a validated brand profile,
consume generated token/content artifacts, and hand users into shell-owned auth,
checkout, and onboarding. They may not import app/service runtime code or mutate
account entitlements from browser-only state.

### Shell to app

The shell discovers apps through `subapps.json`, `apps.yml`, and the canonical
app/command registry. It may proxy, frame, gate, and report readiness. It must
not import domain components or become the app's persistence owner.

### App to shell

Apps consume published packages, generated contracts, registry declarations,
and authenticated route handoffs. Imports from
`apps/app-shell-app/src/**` are boundary violations even when they seem faster.

### App to app

Use a shared library/contract, backend API, event, shell command, or route
handoff. Direct sibling-app imports and shared mutable app-local state are
migration debt.

### Shell or app to tool

Launch or embed a tool through an explicit catalog/route contract. The host may
provide auth, layout, entitlements, and typed inputs. Rendering location does
not transfer ownership of domain rules or data.

The existing route/RBAC `ToolEntitlement` policy and a purchased
`AccountToolEntitlement` are different contracts. The first answers whether an
identity may perform an action; the second answers whether the account has the
offering attached. Production access requires both.

### Tool to product

Tools may call authenticated APIs, consume generated contracts, and produce
reviewable artifacts. They may not import app/service implementations or write
to an undeclared product store. Promotion requires an owning app decision and
a production data decision.

## Tool lifecycle classes

| Class | Owner and behavior |
| --- | --- |
| `shell-native` | Platform task whose policy and UI are genuinely shell-wide. |
| `app-owned` | Domain tool; the app owns route, rules, permissions, and data. |
| `sandbox-prototype` | Evaluation surface with no implied production authority. |
| `standalone-container` | `tool/` launch/provenance runtime with explicit local contract. |
| `service-operator` | Service-owned CLI or review workflow; no independent product database. |
| `repo-cli` | Repository automation, indexed separately from user-facing product tools. |

## Sources of truth

- Module ownership: `module-catalog.yml`
- Import/layer rules: `launch/boundaries.yml`
- Shell workspace registry: `services/App-Shell/platform/app-registry/apps.yml`
- Routed subapps: `apps/app-shell-app/platform/app-shell/src/manifest/subapps.json`
- Cross-app identity/commands:
  `apps/app-shell-app/platform/app-shell/src/registry/app-command-registry.json`
- User-facing tool catalog:
  `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`
- Standalone tool launch contracts: `tool/<slug>/launch.json`
- Tool container ports: `tool/ports.generated.json`
- Design-system primitives and semantic roles: `design_system/base`
- Site generated-projection precedent: `libraries/forms-schema`
- Account plan and subscription state:
  `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing`

The current repo does not yet have one canonical runtime `BrandProfile`,
`NicheProfile`, `ToolOffering`, or `AccountToolEntitlement`. Those names define
the target contracts required by this guideline; until implemented, local CSS,
app constants, route-derived permissions, and plan tiers must not be described
as equivalent sources of truth.

Generated indexes and reports are projections. They do not replace these
authoritative sources.

## Drift and cleanup workflow

```bash
bun run architecture:surface-drift
bun run architecture:surface-drift:check
```

The writer produces a Markdown report, a JSON export, and one checklist draft
for the shell, each app, and each discovered tool. Drafts are regenerated and
must not be used as the human execution record. Review them, move accepted rows
into the canonical Shell/App/Tools Scrolls checklist lane, then close those
rows only with the matching source, test, runtime, browser, or backend proof.

The check command is read-only and fails when generated artifacts no longer
match current registries, launch contracts, boundary debt, or source paths.

## Promotion test

Before a tool or shell-hosted experiment becomes production:

- the owning app/team is named;
- the canonical route and catalog entry agree;
- a stable offering id and product SKU are registered when the tool is sellable;
- account/workspace attachment and fulfillment behavior are explicit;
- auth, permission, and entitlement policy are explicit;
- route/RBAC entitlement is kept separate from purchased account entitlement;
- production data authority and write path are explicit;
- app/service implementation is not copied into the shell or `tool/`;
- the exact runtime and verification lane are recorded.
