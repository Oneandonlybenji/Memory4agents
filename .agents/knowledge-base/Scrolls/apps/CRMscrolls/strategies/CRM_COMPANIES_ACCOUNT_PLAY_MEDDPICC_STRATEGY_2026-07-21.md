# CRM Companies Account Play And MEDDPICC Strategy

Date: 2026-07-21  
Status: Proposed; implementation not started  
Owner: `crm-team` with CRM frontend, contract, backend, data, and runtime-proof lanes  
Primary route: `/crm/companies`  
Source report: [CRM Companies, Niche, Enrichment, And MEDDPICC Improvement Report](../../../../../reports/app-crm/CRM_COMPANIES_NICHE_MEDDPICC_IMPROVEMENT_REPORT_2026-07-21.md)  
Execution checklist: [CRM Companies Account Play And MEDDPICC Implementation Checklist](../../../../../apps/CRMscrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md)  
Review evidence record: [CRM Companies, Niche, And MEDDPICC Review](../../../../../apps/CRMscrolls/checklists/crm-companies-niche-meddpicc-review-2026-07-21.md)

## Objective

Turn the Companies surface into a dense, trustworthy account work queue where
operators can:

- see materially more companies per screen;
- navigate between companies and canonical niches;
- attach one or more offers to a specific company sales motion;
- assign an accountable, capacity-aware team to that motion;
- map several decision makers and stakeholders without guessing their roles;
- manage MEDDPICC evidence and gaps for each offer-specific pursuit;
- use company, niche, solar, and enrichment research from one workflow.

The durable business object is an **Account Play**:

```text
Company + Offer + Primary Niche + Assigned Team
        + Buying Committee + MEDDPICC Evidence + Next Action
```

MEDDPICC belongs to the Account Play or linked deal, not to the company as a
single global score. One company can be pursued with different offers, teams,
buyers, criteria, and competitors at the same time.

## Baseline

The 2026-07-21 report established the following current state:

- 33,808 companies are loaded into the browser snapshot and reduced to 10 rows
  per Companies page;
- 24,429 companies have no niche and only 1,615 have an owner;
- 10,006 companies have stored enrichment results, but the visible enrichment
  action only accepts active Clearbit or People Data Labs providers;
- People Data Labs is paused, Clearbit is absent, and productive results come
  from CRM Identity Normalization and CRM Owned Site Discovery;
- 88 current Your Solar Info research files exist under
  `sites/yoursolarinfo/internal/research/home-services-solar`, while CRM points
  at a missing `projects/yoursolarinfo/...` path;
- the bundled Company Research feature contains 1,720 funded-startup records
  but does not join the live CRM company universe;
- all 15 current deals have no persisted MEDDPICC object or component values;
- zero contacts have confirmed economic-buyer, champion, buying-role, or
  MEDDPICC-role fields;
- `crm_company_targets` and `crm_units` both contain zero rows.

These numbers are baselines, not permanent constants. Every implementation run
must re-query the exact mounted runtime before using them as migration counts.

## Target Outcome

At completion, `/crm/companies` is the entry point for five connected jobs:

1. **Prioritize** — filter and rank companies by niche, fit, data quality,
   buying-committee coverage, active offer, assigned team, MEDDPICC risk, and
   next action.
2. **Research** — inspect current company, niche, state, competitor, and
   enrichment evidence with provenance and freshness.
3. **Plan** — create an Account Play for a company and offer, define the motion,
   and select its primary niche.
4. **Cover** — identify candidate stakeholders, confirm buying roles, and expose
   missing committee coverage.
5. **Execute** — assign a team, close MEDDPICC gaps, and move the next action
   into the existing CRM task/activity/deal workflows.

The list remains useful for simple company management. Account Play capability
is additive and must not make a basic company record require a deal or offer.

## Architecture Decisions

### 1. Evolve `crm_company_targets` Into The Account Play Root

Default implementation decision: use the existing, currently empty
`crm_company_targets` table as the persistence root for Account Plays instead
of adding a parallel `crm_account_plays` aggregate.

Rationale:

- it already carries organization/workspace scope and a company foreign key;
- its existing target/deal fields are compatible with a sales pursuit;
- it has zero live rows, so an additive migration has low data-conversion risk;
- it avoids leaving Company Research, company targets, and Account Plays as
  three competing concepts.

Keep the physical table name for compatibility. Use **Account Play** as the UI
and contract term. The preflight ADR must reject this default only if an actual
consumer requires incompatible semantics.

Add typed columns for high-value query and integrity fields—offer, niche, owner,
status, priority, next action, and due date—and keep flexible narrative details
in JSON only where they are not filter/join keys.

### 2. Normalize Relationships Instead Of Adding More Strings

Use stable IDs and tenant-scoped foreign keys for:

- company-to-niche relationships;
- company-to-contact relationships;
- Account Play-to-offer and primary niche;
- Account Play-to-team members;
- Account Play-to-buying-committee contacts;
- Account Play-to-MEDDPICC evidence;
- research-document links.

Names remain display snapshots, not relationship keys. Do not join deals,
contacts, offers, or niches by label once a stable relationship exists.

### 3. Support Primary And Secondary Niches

Create a company-niche relationship that records:

```text
company, niche, primary flag, confidence, source,
assigned by, verified at, created at, updated at
```

Create a canonical alias map before rendering links. At minimum reconcile
`niche-solar-companies` and `niche-solar-residential`. Preserve each company's
source cohort and assignment evidence during reconciliation.

State, utility, competitor, and territory are overlays or research tags, not
new top-level niches by default.

### 4. Treat Buying Roles As Evidence-Backed Assertions

A buying-committee relationship contains:

- contact ID;
- role;
- status: `candidate`, `confirmed`, `rejected`, or `stale`;
- confidence and evidence;
- verifier and last-verified timestamp;
- play-specific notes and next action.

Supported roles should include economic buyer, champion, technical evaluator,
operations, finance, procurement/paper process, legal/security, influencer,
coach, blocker, and incumbent advocate.

Title and lead-score inference may create candidates. It must never create a
confirmed economic buyer or champion.

### 5. Persist MEDDPICC Per Account Play

Persist all eight components:

```text
metrics
economicBuyer
decisionCriteria
decisionProcess
paperProcess
identifyPain
champion
competition
```

Each component stores status, structured value, evidence, owner, freshness,
and the next question. Compute the score/grade from component state in one
shared domain helper. Do not let frontend and pipelines invent different
scoring formulas.

Economic buyer and champion reference confirmed buying-committee relationships.
The other components can cite contacts, activities, documents, notes, and
enrichment/research artifacts.

### 6. Assign Teams To Account Plays, Not Entire Companies

Source people from existing organization/workspace memberships. Add Account
Play membership for play-specific roles such as account executive, SDR,
researcher, niche specialist, technical specialist, closer, and manager.

Do not reuse `crm_document_team_members`; it belongs to document collaboration.
Only add a separate CRM team/group aggregate if repeated groups, capacity,
territory, or specialty management cannot be represented by play membership
plus existing workspace identity.

Reuse the current sales pipeline's specialty, MEDDPICC-gap, territory,
availability, and capacity factors to recommend assignments. Recommendations
remain review-only until precision and authorization are proven.

### 7. Use A Backend Research Catalog Instead Of App-To-Site Imports

The Your Solar Info corpus remains site-owned under
`sites/yoursolarinfo/internal/research/home-services-solar`. Because standalone
sites are an architectural boundary, CRM frontend code must not directly
import that tree.

Create a generated manifest and backend catalog/allowlist that expose logical
document metadata and preview content through a tenant-authorized CRM API. The
catalog records canonical path, type, title, niche/company/offer/state tags,
source, researched-at date, and freshness.

This replaces the missing `projects/yoursolarinfo/...` glob without copying
the research into another hand-maintained source tree.

### 8. Use The Existing Paged Company Resource

The backend already exposes a paged company resource. Extend its response to an
envelope with:

```text
items, total, limit, offset, applied filters, facets, summary
```

Add server-side sort and the filters required by the work queue. The Companies
page must stop depending on the all-entity CRM snapshot for list rendering.
Detail and drawer sections should load their heavier Account Play, committee,
research, and enrichment data lazily.

### 9. “Units” Means Density Or Operating Locations Here

For display density, support 25 and 50 row pages with persisted compact mode.

For business units, show branches, markets, dealer locations, service areas, or
operating locations through company location relationships. Do not reuse the
current lease/vacancy-oriented `crm_units` model for solar operating units.

## Target Relationship Map

```text
Company
  |-- Company Niche(s) --------> Canonical Niche ----> Research Documents
  |-- Company Contact(s) ------> Contact
  |-- Location(s) ------------> Branch / Market / Service Area
  `-- Company Target ----------> Account Play
                                  |-- Offer
                                  |-- Primary Niche
                                  |-- Play Members -> Workspace Users
                                  |-- Buying Committee -> Contacts
                                  |-- MEDDPICC Components -> Evidence
                                  |-- Research Links
                                  `-- Tasks / Activities / Deal
```

## Owning Lanes

| Lane | Primary paths | Responsibility |
| --- | --- | --- |
| CRM frontend | `apps/crm-app/src/features/people`, `features/offers`, `features/research`, shared CRM components | Queue, drawer, detail, preferences, selection, accessibility |
| Shared CRM contracts | `apps/app-shell-app/contracts/crm` | Wire models, enums, route/API types, scoring inputs/outputs |
| CRM backend | `services/crm/crm-service` plus chat-gateway CRM integration runtime | Tenant-scoped reads/writes, account-play service, facets, research catalog |
| Database migrations | `services/chat/chat-gateway/src/main/resources/db/migration/crm` | Additive schema, indexes, foreign keys, tenancy/RLS alignment |
| CRM schema mirror | `apps/crm-app/db/postgres-schema` via its generator | App compatibility pack; never hand-diverge from migration source |
| Enrichment tooling | root `scripts/dev`, `scripts/quality`, company page-view tooling | Identity/discovery/review job planning and evidence |
| Qualification/routing | `services/crm/crm-service/data-pipeline`, `services/crm/crm-service/sales-pipeline` | MEDDPICC evidence suggestions and team recommendations |
| Solar research source | `sites/yoursolarinfo/internal/research/home-services-solar` | Canonical research content; no CRM frontend import |
| Proof artifacts | implementation checklist plus scoped artifacts | Source/test, API, DB, runtime, browser, performance, deploy evidence |

The current `module-catalog.yml` still lists old pipeline locations without the
`crm-service` segment. Update catalog ownership when implementation begins so
future work resolves the real paths.

## Delivery Sequence

### Phase 0 — Preflight And Decisions

Outcome: implementation starts from the exact checkout and one accepted
contract/data design.

1. Confirm Docker bind mounts and capture a fresh database baseline.
2. Inspect overlapping uncommitted CRM changes before editing.
3. Write an ADR confirming or rejecting `crm_company_targets` as the Account
   Play root.
4. Define enums, permissions, tenancy, retention, audit, and event needs.
5. Define the company list API envelope and filter/sort contract.
6. Define feature flags and rollback behavior.

Exit gate: ADR, wire contract, migration plan, permission matrix, baseline, and
proof plan are approved; no schema/UI implementation begins before this gate.

### Phase 1 — Data Truth And Quick Wins

Outcome: niche, research, and enrichment links tell the truth before the page
depends on them.

Parallel workstreams:

- canonicalize niche aliases and add missing niche records;
- generate and serve the solar research catalog from the existing site path;
- replace provider-name allowlists with provider capability/status checks;
- add data-health Smart Views for missing niche, website/domain, owner,
  enrichment, and duplicate review.

Exit gate: both solar cohorts resolve to a canonical niche; research paths exist
and preview; productive enrichment lanes appear correctly; no paid provider can
run while paused or uncredentialed.

### Phase 2 — Dense Server-Backed Company Queue

Outcome: operators can work 25 or 50 rows without loading all 33,808 companies.

1. Add total/facets/sort/filter support to the paged backend resource.
2. Add focused indexes and query tests.
3. Move Companies list data to a dedicated server query.
4. Persist page size, density, columns, collapsed summaries, and saved views.
5. Make niche chips route to the canonical niche modal.
6. Add high-value data-health/enrichment columns.
7. Add accessible selection and safe bulk operations.
8. Lazy-load drawer data.

Exit gate: API, source tests, keyboard/mobile/browser proof, and a 33,808-record
performance run all pass against this checkout.

### Phase 3 — Account Play Foundation

Outcome: companies can have several offer-specific pursuits with stable IDs.

1. Apply additive Account Play and company-niche/contact relationship schema.
2. Add shared contract types and validation.
3. Add tenant-scoped repositories, services, controllers, and audit events.
4. Add read models for queue rollups and detailed play views.
5. Add create/edit/archive Account Play UI.
6. Link company, offer, niche, owner, next action, and optional deal.
7. Preserve derived offer information with a visible provenance label until
   explicit links replace it.

Exit gate: create/read/update/archive and tenant-isolation tests pass; direct DB
readback proves the relationships; the existing company flow still works when
no Account Play exists.

### Phase 4 — Buying Committee, MEDDPICC, And Team Assignment

Outcome: a rep can see missing stakeholders and qualification gaps for a
specific offer motion.

1. Add play contacts, role states, evidence, and verification audit.
2. Add all eight MEDDPICC component records and shared scoring.
3. Add play members sourced from workspace membership.
4. Convert current title/score signals into candidate research items only.
5. Reuse pipeline routing logic for explained team suggestions.
6. Add Plan, Buying Committee, MEDDPICC, Offers, Research, and Enrichment drawer
   tabs.
7. Show compact committee coverage and critical gaps in the queue.

Exit gate: multiple decision makers and offers work without overwrites;
economic buyer/champion require confirmed contact links; team assignments are
authorized, audited, and reviewable.

### Phase 5 — Research And Enrichment Workflow Integration

Outcome: repo research and enrichment evidence are actionable from an Account
Play.

1. Link catalog documents to niches, companies, offers, territories, and plays.
2. Ingest Company Research records through company identity resolution instead
   of maintaining a second company universe.
3. Expose website page-view research as a queued job with stored artifacts.
4. Show enrichment eligibility, progress, results, freshness, field diffs, and
   approval state.
5. Turn MEDDPICC gaps into reviewable research/tasks, not automatic claims.

Exit gate: every displayed fact has provenance/freshness; duplicate companies
are review items; external/paid actions require eligibility and approval.

### Phase 6 — Automation, Analytics, And Release

Outcome: the workflow can be operated and improved safely in production.

1. Add manager queues and role-ready saved views.
2. Measure niche coverage, committee coverage, MEDDPICC completeness, next-step
   hygiene, assignment acceptance, conversion, and enrichment cost.
3. Add feature-flagged rollout and rollback checks.
4. Run source/test, API, DB, exact-runtime, browser, performance, and deployed
   proof as separate gates.
5. Retire stale path/provider/derived relationship compatibility only after
   observation and readback prove the new flow.

Exit gate: production rollout meets success measures with no unresolved tenant,
authorization, data-loss, or rollback blocker.

## Dependency And Parallelism Rules

| Work | Dependency | Can run in parallel with |
| --- | --- | --- |
| Solar research catalog | Phase 0 API/ownership decision | Niche alias and provider capability work |
| Niche aliases/backfill | Canonical taxonomy decision | Research catalog, enrichment capability work |
| Dense queue UI | Company list API envelope | Account Play schema design after shared types stabilize |
| Account Play backend | ADR, schema, permissions, contracts | Queue visual design and preference work |
| Buying committee/MEDDPICC | Account Play IDs and company-contact links | Play member/team model |
| Team recommendations | Account Play members and current pipeline inputs | Committee UI after role enums stabilize |
| Research/enrichment tabs | Catalog/job APIs and Account Play links | Analytics event design |
| Automation | Proven manual workflow | Nothing that would bypass manual review gates |

Do not begin automatic role confirmation, paid enrichment, or automatic team
assignment before the manual workflow and audit trail are proven.

## Rollout And Compatibility

1. Use additive migrations and new indexes; do not rename or drop current
   company/niche/target columns in the first release.
2. Feature-flag Account Play queue columns and the new drawer.
3. Dual-read explicit and derived offer/niche/contact links with provenance;
   explicit links win.
4. Backfill in dry-run batches with counts, collisions, and rollback artifacts.
5. Keep candidate and confirmed committee roles distinct during all backfills.
6. Keep the old general company preview available as a fallback until exact
   checkout desktop/mobile proof and observation pass.
7. Remove stale `projects/yoursolarinfo/...` compatibility only after every
   stored research reference is migrated and read back.

## Success Measures

### Queue And Data Quality

- 25 and 50 row modes are usable and persisted.
- Company list interactions do not require loading the full CRM snapshot.
- Niche, owner, website/domain, industry, size, and enrichment coverage trend
  from the report baseline with cohort-level provenance.
- Every displayed niche resolves or is explicitly marked unresolved.

### Account Plays

- A company can carry several offer-specific plays without data overwrite.
- Every active play has an offer, owner, primary niche, status, and next action.
- Every team assignment references a workspace user and records who assigned it.

### Buying Committee And MEDDPICC

- Candidate and confirmed roles are counted separately.
- Economic buyer and champion reference confirmed contacts.
- Every MEDDPICC component exposes evidence, owner, freshness, and next question.
- Queue rollups match detail calculations from the same shared scoring contract.

### Research And Enrichment

- All served research paths exist with exact case and authorized preview.
- Productive local enrichment lanes are visible; paused/uncredentialed paid
  lanes remain disabled.
- Field promotions are reviewable and idempotent.
- Company Research records resolve to canonical companies or explicit review
  items rather than silent duplicates.

## Proof Matrix

| Proof lane | Required evidence |
| --- | --- |
| Source/contract | Scoped diff, contract tests, dependency/boundary checks |
| Database | Migration apply, constraints/indexes, tenant scope, count/readback, rollback plan |
| Backend/API | Focused repository/controller tests, authenticated request/response, authorization failures |
| Frontend | Focused unit/interaction tests, typecheck, lint, production build |
| Runtime | Exact checkout/mount, healthy service, correct route and backend source |
| Browser | Desktop/mobile, light/dark, keyboard, loading/error/empty/large-data states |
| Performance | Payload size, first usable queue, search/filter latency, drawer lazy-load, interaction latency |
| Deployed/public | Release provenance, deployed route, auth behavior, telemetry, rollback readiness |

No row in the execution checklist may use one lane as a substitute for another.

## Risks And Controls

| Risk | Control |
| --- | --- |
| A second “account” concept conflicts with billing Accounts | Use “Account Play” in CRM sales UI and `crm_company_targets` as the compatible persistence root |
| Niche reconciliation destroys source cohorts | Store alias, source, confidence, and verification before changing canonical IDs |
| Titles become false buyer confirmations | Candidate-only inference; explicit human confirmation and audit |
| MEDDPICC differs between UI and pipelines | One shared scoring/component contract with parity tests |
| Bulk enrichment causes unplanned paid calls | Capability/credential checks, cost preview, queue, explicit approval |
| Team assignment crosses tenant or permission boundaries | Workspace membership source, tenant-scoped FKs, authorization tests |
| Research import violates standalone site boundaries | Backend catalog/allowlist; no CRM frontend import from `sites/**` |
| 33,808-row queue remains slow despite pagination | Server totals/facets, indexed filters, lazy detail, measured performance gate |
| Duplicate companies contaminate plays | Identity normalization and duplicate review before automatic linking |
| Another checkout is mistaken for current proof | Resolve container/process mount provenance before runtime or browser claims |

## Stop Conditions

Pause implementation and leave checklist rows open when:

- the running database or browser is mounted from another checkout;
- the ADR cannot establish one Account Play source of truth;
- tenant/permission behavior is undefined;
- a backfill would overwrite niche, offer, contact, or role evidence;
- provider credentials/cost behavior are unknown;
- automatic routing or role promotion cannot remain reviewable;
- a required source/test, API, DB, browser, performance, or deployed proof lane
  has not actually run.

The [execution checklist](../../../../../apps/CRMscrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md)
is the live implementation record for this strategy.
