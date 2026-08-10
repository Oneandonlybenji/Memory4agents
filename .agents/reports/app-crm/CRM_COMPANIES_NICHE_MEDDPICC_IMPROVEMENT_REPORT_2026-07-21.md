# CRM Companies, Niche, Enrichment, And MEDDPICC Improvement Report

Date: 2026-07-21  
Scope: canonical CRM Companies list and detail surfaces, company-enrichment
tooling, repo-owned company research, Your Solar Info niche research, and the
relationships needed to assign teams to offers across multi-person buying
committees.

Implementation strategy: [CRM Companies Account Play And MEDDPICC Strategy](../../knowledge-base/Scrolls/apps/CRMscrolls/strategies/CRM_COMPANIES_ACCOUNT_PLAY_MEDDPICC_STRATEGY_2026-07-21.md)  
Implementation checklist: [CRM Companies Account Play And MEDDPICC Implementation Checklist](../../apps/CRMscrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md)  
Review evidence record: [CRM Companies, Niche, And MEDDPICC Review](../../apps/CRMscrolls/checklists/crm-companies-niche-meddpicc-review-2026-07-21.md)

## Recommendation

Turn `/crm/companies` from a general company directory into a dense account
work queue backed by an **Account Play** relationship:

> one company + one offer + one niche + one assigned team + one buying
> committee + one MEDDPICC assessment.

This is the smallest model that supports the requested workflow without
incorrectly making MEDDPICC a single global property of a company. A company
can have several offers in motion, and the economic buyer, champion, decision
criteria, competitors, and delivery team can differ for each offer.

The first release should also make the existing Companies table materially
more useful before the larger relationship model lands: show more rows, link
niches, expose data quality and enrichment freshness, add selection and bulk
actions, and use the paged company endpoint that already exists.

## Evidence And Proof Boundary

This report is based on:

- source inspection of the canonical route owner at
  `apps/crm-app/src/features/people/pages/list/CompaniesPage.tsx`;
- source inspection of `CompanyDetailPage.tsx`, the niche workspace, research
  pages, DTOs, mappers, backend reads, enrichment scripts, and the two CRM data
  pipelines;
- the repo-owned `crm:company-enrichment:audit -- --json` command;
- read-only queries against the current local Postgres CRM data;
- inventory and review of the company-research and solar-research assets.

Rendered wide, narrow, light, and dark proof is not claimed. The running App
Shell and backend containers are mounted from checkout `61c89deb...`, not this
requested `f6d57...` checkout. Using that surface would attribute another
checkout's UI to this source. Performance timings are likewise unmeasured; the
performance findings below are source- and payload-shape risks, not measured
Core Web Vitals.

## Executive Findings

1. **The list is a directory, not an account queue.** It has strong search,
   filtering, Smart Views, custom fields, a column picker, and three density
   modes, but no selection, bulk assignment, offer/team coverage, enrichment
   freshness, buying-committee coverage, MEDDPICC rollup, or next action.

2. **The page can show only 10 companies at a time and defaults to comfortable
   density.** Six summary metrics and a large filter area appear before the
   table. Density and columns reset on navigation even though the Contacts page
   already has a preference-persistence pattern that can be reused.

3. **The browser receives and processes all 33,808 companies.** Search,
   filtering, sorting, rollups, and pagination run client-side over the full CRM
   snapshot. The backend already exposes `GET /backend/crm/companies` with
   query, niche, limit, and offset parameters, but the list does not use it.
   That endpoint still needs a total/facet envelope for a proper server-paged
   queue.

4. **Niche linking is not trustworthy yet.** Only 9,379 companies have a niche;
   24,429 are unassigned. Some company cohorts use niche keys that have no
   corresponding row in `crm_niches`, including 1,128 companies assigned to
   `niche-solar-companies`. The Niches workspace has Residential Solar under a
   different key, with no linked records. A text chip cannot become a reliable
   link until those aliases are reconciled.

5. **The visible enrichment button cannot run the productive enrichment
   lanes.** List and detail code accept only active Clearbit or People Data
   Labs providers. The database has People Data Labs paused, no Clearbit row,
   and all 10,006 stored company results come from CRM Identity Normalization
   or CRM Owned Site Discovery. The page therefore reports no runnable provider
   even though the repo has useful enrichment results and scripts.

6. **The solar research exists but the CRM points at the wrong path.** There
   are 88 Markdown/CSV assets under
   `sites/yoursolarinfo/internal/research/home-services-solar`. The CRM registry,
   hard-coded metadata, tests, and the stored `solar-niche` research row point
   at missing `projects/yoursolarinfo/research/home-services-solar` paths.

7. **Company Research is another disconnected company product.** The
   `/crm/research/companies` feature packages 1,720 funded-startup records from
   `funded-startup-prospects.json` and presents due diligence, contacts, fit,
   risk, and pipeline views. It does not read `crm_companies` or persist into
   `crm_company_targets`; that table currently has zero rows.

8. **The repo already has good MEDDPICC and rep-routing logic, but it is
   artifact-oriented.** The CRM data pipeline scores all eight MEDDPICC
   components and links champion/economic-buyer contact IDs. The sales pipeline
   maps gaps to activities, specialist reps, queues, risk flags, and review
   artifacts. None of that is a first-class company/offer/team workspace today.

9. **The live CRM has no persisted MEDDPICC coverage.** All 15 deals have zero
   MEDDPICC objects or component values. Of 7,391 contacts, 3,753 have titles
   that could indicate influence, but zero contacts have stored economic-buyer,
   champion, buying-role, or MEDDPICC-role fields. These titles are research
   candidates, not verified buyer roles.

10. **There is no normalized account-team or company-offer relationship.**
    Offers on company detail are inferred from contacts; contacts are matched to
    companies heuristically; deals use company names; company ownership is a
    string; and the current unit table is an empty property/lease model. This
    cannot safely support several teams, offers, and decision makers per
    company.

## Current Data Snapshot

The following is current local database evidence from 2026-07-21, not a
historical estimate.

| Measure | Count | Coverage / implication |
| --- | ---: | --- |
| Companies | 33,808 | Current company population |
| Companies with niche | 9,379 | 27.7% |
| Companies without niche | 24,429 | 72.3% |
| Companies with owner | 1,615 | 4.8% |
| Companies with website | 15,472 | 45.8% |
| Companies with domain | 13,054 | 38.6% |
| No usable website or domain | 18,462 | 54.6% |
| Companies with enrichment results | 10,006 | 29.6% |
| Companies missing industry | 24,314 | 71.9% |
| Companies missing size | 29,157 | 86.2% |
| Records in duplicate-name groups | 25,083 | 74.2%; review, not automatic deletion |
| Canonical company groups | 23,537 | Identity normalization can reduce paid lookup volume |
| Contacts | 7,391 | 3,047 carry a company name |
| Plausible senior-title contacts | 3,753 | Candidates only; no confirmed buyer roles |
| Niches | 15 | Several company niche keys have no canonical niche row |
| Offers | 109 | 107 have no niche; most have no owner |
| Deals | 15 | Zero persisted MEDDPICC objects/components |
| Company targets | 0 | Existing research target table is unused |
| Units | 0 | Current model is property/lease oriented |
| Company research items | 97 | 26 have an account link; one is the solar bundle |

### Largest Current Niche Cohorts

| Company niche value | Companies | Relationship issue |
| --- | ---: | --- |
| Unassigned | 24,429 | No niche route possible |
| Higher Education / Colleges | 3,045 | Canonical niche row exists |
| Government Contractor Invoice Factoring | 1,500 | Company cohort lacks matching niche workspace row |
| Solar Companies | 1,128 | Uses `niche-solar-companies`; no matching niche row |
| HVAC Services | 1,000 | Company cohort lacks matching niche workspace row |
| Landscaping Companies | 1,000 | Canonical niche row exists |
| Medical Aesthetics / Medical Spas | 1,000 | Canonical niche row exists |
| Roofing Contractors | 492 | Canonical niche row exists |
| Creator Community Low-Ticket Offers | 112 | Canonical niche row exists |
| Residential Solar | 102 | Uses `niche-solar-residential` |

The two solar cohorts should be aliases or members of one canonical solar
taxonomy. They should not silently remain two unrelated niches.

## What The Companies Page Already Does Well

- Search across normalized company identity and configured custom fields.
- Status, industry, niche, custom-property, and advanced Smart List filters.
- Saved Smart Views with personal/team visibility.
- Sortable value, engagement, contacts, and company identity fields.
- Column selection including custom properties.
- Comfortable, compact, and condensed density modes.
- Loading, fatal error, partial error, empty, retry, and pagination states.
- A fast row preview with previous/next navigation.
- A full detail page with contacts, activity, notes, sources, offers, custom
  fields, and stored enrichment provenance.
- Shared CRM page, table, filter, badge, and write-action components.

The proposal should extend these foundations rather than create another company
screen.

## Where The Current Page Falls Short

### Information Architecture And Density

- The primary operational object—an account to work—is below a status banner,
  six aggregate metrics, and a multi-row filter area.
- The default is comfortable density and 10 rows per page.
- Column and density choices are session state rather than persisted user
  preferences.
- There is no multi-select column or bulk action bar.
- “Market” combines niche and industry, making the more important niche
  relationship look like secondary text.
- “Plan,” “Engagement,” modeled “Revenue,” and “LTV” occupy default space even
  when the operator needs buyer coverage, assigned offer, team, and next action.
- The row preview repeats general facts in eight cards but does not show niche,
  offer, team, decision makers, MEDDPICC gaps, research, or enrichment age.

### Company Detail

- “Decision makers” are inferred from owner/founder/CEO/manager text or a lead
  score and limited to four. This is not a buying committee and can produce
  false confidence.
- Relevant offers are derived from associated contacts rather than attached to
  the company or an account play.
- The niche is text, not a link to `/crm/niches?selected=<nicheId>`.
- There is no account team, collaborator, capacity, territory, or offer owner.
- The overview is a long sequence of similarly weighted cards. Account action
  and risk do not dominate the hierarchy.
- The enrichment section has strong result provenance but only exposes the
  hard-coded provider mismatch described above.

### Copy

- “Current CRM account layer” does not tell a rep what to do.
- “Company directory” undersells the intended sales workflow.
- “Market” hides the distinction between industry and a strategic niche.
- “Plan,” “Revenue,” “LTV,” and “Engagement” do not consistently disclose when
  they are derived, modeled, or unavailable at row level.
- “No clear decision maker” is too definitive when the system has only
  heuristic title/score evidence.

Recommended title and description:

> **Companies**  
> Prioritize target accounts, cover the buying committee, and move the right
> offer with the right team.

Recommended table title:

> **Account work queue**  
> Companies ranked by fit, relationship coverage, qualification gaps, and next
> action.

### Accessibility

Source inspection shows generally good labels on list icon actions, filter
labels, live preview announcements, and reduced-motion handling. Remaining
risks to validate in rendered proof:

- detail-page tabs use buttons without `tablist`, `tab`, and `tabpanel`
  semantics;
- some detail copy buttons rely on a visually hidden-on-hover icon without an
  explicit accessible name;
- status and score meaning relies heavily on color and small text;
- the wide table and dense controls need keyboard and mobile horizontal-scroll
  proof;
- adding selection must include a named select-all checkbox, indeterminate
  state, row labels, and a focus-managed bulk bar.

### Performance And Scale

The current top-level CRM read loads the whole workspace model and
`useCompaniesData()` derives all companies in memory. `CompaniesPage` then
filters, sorts, summarizes, and paginates the entire array. With 33,808 company
records plus enrichment entries, this will become increasingly expensive even
though only 10 rows render.

The backend already has:

```text
GET /backend/crm/companies?query=&nicheId=&limit=200&offset=0
GET /backend/crm/companies/{recordKey}
```

Use that resource for the queue, but first return an envelope with `items`,
`total`, and server-computed facets/summary counts. Keep the all-in-one CRM
snapshot for smaller legacy surfaces until they are migrated deliberately.

## Enrichment Tooling Inventory

| Command | Current role | Companies-page opportunity |
| --- | --- | --- |
| `crm:company-enrichment:audit` | Read-only readiness and gap audit | Power data-health counts and saved queues |
| `crm:company-enrichment:providers` | Seed provider catalog; paid provider activation remains explicit | Show provider capability and activation state accurately |
| `crm:company-enrichment:normalize` | Derive safe domains from owned websites | Bulk “normalize identity” action |
| `crm:company-enrichment:discover-sites` | Extract owned sites from supported directory/profile pages | Bulk discovery queue with review state |
| `crm:company-enrichment:batch` | Plan canonical enrichment candidates without paid calls | Preview cost/eligibility before running providers |
| `crm:company-enrichment:external-discovery` | Queue unresolved site discovery | “Needs website research” Smart View |
| `crm:company-enrichment:search-sites` | Produce search candidates without mutating CRM | Review candidate sites in the UI |
| `crm:company-enrichment:import-discoveries` | Import manually verified site discoveries and evidence | Approve/reject promotion workflow |
| `crm:company-enrichment:promotions` | Review deterministic field promotions | Field-diff review with provenance |
| `docker:crm:backfill:solar-bestcompany` | Load BestCompany solar directory companies | Repeatable niche cohort import |
| `data-pipeline/scripts/page-view/company/page-view.mjs` | Crawl same-site pages and create a company research payload/report | “Research website” job attached to account play |

The UI should not simply expose every script as a button. It should expose a
single enrichment state machine:

```text
Needs identity -> Site candidates -> Human verification -> Safe promotion
              -> Provider eligible -> Provider run -> Fresh / stale result
```

Every row should show the latest stage, provider/source, confidence, verified
date, expiry, and review requirement. Bulk actions should enqueue jobs and show
progress; they should not freeze the page or make paid calls without a preview.

## Company Research And Solar Research Inventory

### CRM Company Research Feature

- `apps/crm-app/src/features/research/data/funded-startup-prospects.json`
  contains 1,720 VCBacked source records generated on 2026-06-21.
- `mock-company-research.ts` maps those records into a rich `CompanyTarget`
  model with fit, funding, contacts, risk, diligence, milestones, and offer
  recommendation data.
- `company-research.tsx` and `company-research-detail.tsx` render a standalone
  prospect pipeline.
- The feature does not use the live company API and does not persist to the
  empty `crm_company_targets` table.

Keep its useful fit/risk/pipeline presentation, but ingest its source records
through the same company identity and Account Play model. Do not maintain a
second company universe.

### Linkable Niche Artifacts

`libraries/artifacts/Niches` contains nine currently registry-visible files:

- college source notes plus all-eligible and top-1,000 CSVs;
- medspa source notes plus a top-1,000 CSV;
- solar source notes plus 128, 1,000, and 1,128-company CSVs.

These are cohort/source artifacts. They should be attached to niche imports and
source provenance, not repeated as ad hoc company custom fields.

### Your Solar Info Research

The active site-owned corpus contains 84 Markdown and four CSV files. It covers:

- detailed notes and a comparison matrix for Sunrun, Freedom Forever, Tesla
  Energy, Trinity Solar, Palmetto, Powur, and Sunnova;
- financing models and a growth playbook;
- state battlecards for Arizona, California, Florida, Massachusetts, New
  Jersey, Nevada, New York, and Texas;
- state priority, expansion, asset, local-competitor, and talk-track maps;
- competitor comparison sheets and county/utility guides;
- CRM call playbooks, rep battle sheets, setter/closer scripts, and utility
  objection scripts;
- manager scorecards and a CRM field map.

The strategic content is directly useful for account work. It distinguishes
dealer-led EPC, dense regional, marketplace/partner, product-led storage, and
capital-risk models. It also recommends measurable sales and operating signals
such as battery attachment, install cycle time, cancellation by channel,
financing mix, review score, referral share, and service load.

### Registry Repair Required

The document registry globs only:

- `libraries/artifacts/Niches/**/*.{md,csv}`; and
- missing `projects/yoursolarinfo/research/home-services-solar/**/*.{md,csv}`.

The stored solar research row uses the same missing project path. Some hard-coded
attachment names also disagree with the actual lowercase file names. Repair
this with a generated, tested research manifest rather than adding another
one-off glob:

```text
document id
canonical repo path
title and type
niche ids / aliases
company ids / domains
offer ids
state / utility / territory tags
source and researched-at date
freshness / review status
```

The manifest can feed both the Niches modal and the company Account Play drawer
without violating app/service import boundaries.

## Target Companies Experience

### 1. Dense Account Work Queue

Default to a persisted compact mode and 25 or 50 server-paged rows. Make the
summary strip collapsible and remember its state. Preserve comfortable and
condensed options for accessibility and preference.

Recommended default columns:

| Column | What it answers |
| --- | --- |
| Company | Which account and domain? |
| Niche | Which strategic market, and can I open it? |
| Fit / tier | Why is it a target now? |
| Coverage | How many linked contacts and confirmed buying roles? |
| MEDDPICC | Score/grade for the active play and the highest-risk gaps |
| Offers | Which offers are active or recommended? |
| Team | Who owns the play and who is collaborating? |
| Locations | How many branches/markets/operating locations are linked? |
| Enrichment | Fresh, stale, queued, blocked, or needs review? |
| Next action | What should the team do next and by when? |

Move Plan, modeled Revenue, Engagement, and LTV to optional columns unless a
saved view explicitly needs them.

Add row selection and a bulk bar for:

- assign primary/secondary niche;
- assign owner or account team;
- create or attach an Account Play to an offer;
- queue identity normalization or site discovery;
- queue buyer-role research;
- add to a Smart View/campaign/list;
- export the selected, permission-scoped records.

### 2. Niche Links And Cross-Niche Navigation

- Render niche chips as links to `/crm/niches?selected=<canonicalNicheId>`.
- Add “View companies” and “Create account play” actions inside the niche modal.
- Support a primary niche plus secondary/adjacent niches; do not overload one
  string when a company genuinely serves several markets.
- Store `confidence`, `source`, `assignedBy`, and `verifiedAt` on every
  company-niche relationship.
- Create a niche alias table or equivalent canonicalization map before linking.
  At minimum reconcile `niche-solar-companies` and
  `niche-solar-residential`.
- Attach state/territory overlays to the solar niche rather than creating a new
  niche for every state.

### 3. Account Play Drawer

Replace the general-facts preview with a fast work drawer. Suggested tabs:

1. **Plan** — company fit, active offer, objective, stage, owner/team, next
   action, risk, and recent activity.
2. **Buying committee** — confirmed and candidate stakeholders, role, evidence,
   sentiment, engagement, last touch, and missing roles.
3. **MEDDPICC** — eight components, score/grade, evidence, last verified date,
   owner, and recommended next question.
4. **Offers and plays** — active/recommended offers, messaging angle, proof,
   objections, status, and team capacity.
5. **Research** — company research, niche playbooks, state/utility assets,
   citations, researched-at date, and freshness.
6. **Enrichment** — jobs, result history, provider/source, field diffs,
   confidence, expiry, and approval state.

Keep “Open full page” for deeper activity, notes, and analytics.

### 4. Multiple Decision Makers With MEDDPICC

Do not make one contact “the decision maker.” Model a buying committee with
several explicit roles and evidence:

- economic buyer;
- champion;
- technical evaluator;
- operations stakeholder;
- finance stakeholder;
- procurement/paper-process owner;
- legal/security reviewer;
- influencer, coach, blocker, or incumbent advocate.

The economic buyer and champion map directly to MEDDPICC. Other roles provide
evidence for decision criteria, decision process, paper process, competition,
and pain. A person may hold more than one role, and every role can be `candidate`,
`confirmed`, `rejected`, or `stale`.

Recommended coverage summary on the company row:

```text
4/7 roles covered · EB confirmed · champion candidate · paper owner missing
```

Never promote a title or lead score directly to a confirmed MEDDPICC role. The
existing sales-pipeline behavior is correct: emit a research/review item and
let a user confirm the relationship.

### 5. Offer And Team Assignment

An assigned team should be scoped to an Account Play, not just the company:

- play owner / account executive;
- SDR or researcher;
- niche specialist;
- solution or technical specialist;
- closer;
- manager;
- optional delivery/offer owner.

Use workspace/organization membership as the identity source. Introduce a CRM
sales-team/team-membership model only if stable groups, capacity, territories,
or specialties must persist. Do not repurpose `crm_document_team_members`; it
belongs to document collaboration.

Reuse the sales pipeline's existing assignment factors:

- ownership and territory;
- niche/industry specialty;
- intent and MEDDPICC gap specialty;
- capacity and availability;
- conflict/duplicate-account protection.

The UI should show the recommendation and reason, then require approval for
assignment changes until routing precision is proven.

## Recommended Persistence Model

Names are illustrative; the owning data-contract and migration lanes should
choose final names.

### `crm_company_niches`

```text
company_id, niche_id, is_primary, confidence, source,
assigned_by_user_id, verified_at, created_at, updated_at
```

### `crm_account_plays`

```text
id, company_id, offer_id, primary_niche_id, status, priority,
objective, messaging_angle, stage, owner_user_id, next_step,
next_step_due_at, source, created_at, updated_at
```

### `crm_account_play_members`

```text
account_play_id, user_id, play_role, assignment_status,
capacity_snapshot, assignment_reason, assigned_by_user_id, assigned_at
```

### `crm_account_play_contacts`

```text
account_play_id, contact_id, buying_role, role_status, confidence,
evidence_json, last_verified_at, verified_by_user_id, notes
```

### `crm_account_play_meddpicc`

```text
account_play_id, component, status, score, value_json, evidence_json,
owner_user_id, last_verified_at, next_question, updated_at
```

The components are `metrics`, `economicBuyer`, `decisionCriteria`,
`decisionProcess`, `paperProcess`, `identifyPain`, `champion`, and
`competition`.

### `crm_research_documents` And Links

```text
document id, canonical path, title, type, source, researched_at,
freshness_status, metadata_json
```

Join documents to niches, companies, offers, account plays, and territories.
Avoid storing path arrays independently in company custom fields and research
payloads.

### Company Locations, Not Current Lease Units

If “more units” means branches, dealer locations, install crews, service areas,
or operating markets, use the existing company `locations` refs or introduce a
company-location join. The current `crm_units` DTO is for rent, lease dates,
vacancy, and properties; it is not an appropriate solar-company operating-unit
model. Show a location/market count in Companies only after those relationships
have data.

## SaaS Page Review Scorecard

| Lens | Verdict | Main evidence | Recommendation |
| --- | --- | --- | --- |
| UX / workflow | **Major improvement** | Strong directory controls, weak account action and no bulk workflow | Make the table the first operational surface and add Account Plays |
| Conversion / copy | **Major improvement** | “Directory,” “account layer,” and “Market” do not express the rep job | Lead with prioritization, committee coverage, offer, team, and next action |
| Visual hierarchy | **Needs cleanup** | Summary/card layers compete with the table; detail is card-heavy | Collapse analytics and establish queue -> drawer -> full record hierarchy |
| Shared components | **Targeted reuse** | Good CRM table/page/filter components already exist | Extend shared table selection/preferences; do not fork another grid |
| Accessibility | **Source-positive, runtime unproven** | Many labels/states are present; tab and dense-table semantics need work | Add proper tabs, named selection, color-independent status, keyboard proof |
| Performance | **High scale risk** | Full snapshot and client processing for 33,808 companies | Use server paging/search/facets and lazy-load drawer sections |

## Prioritized Delivery Plan

### Now — Data Truth And Dense Queue

1. Repair the solar research manifest/path and tests.
2. Create canonical niche aliases and seed missing niche workspace rows.
3. Reconcile the two solar niche keys without losing source provenance.
4. Fix enrichment provider capability selection so the UI reflects runnable
   normalization/discovery workflows and paused paid providers accurately.
5. Add a total/facet envelope to `/backend/crm/companies` and move the list to
   server paging/search/filtering.
6. Persist density, page size, visible columns, and collapsed-summary state.
7. Default to compact 25/50-row mode; make aggregate stats collapsible.
8. Make niche chips clickable and add selection plus safe bulk actions.
9. Add optional data-health/enrichment columns and Smart Views such as:
   “Needs niche,” “Needs website,” “Stale enrichment,” “No owner,” and
   “Duplicate review.”

Expected outcome: operators can see and clean materially more actionable
companies without waiting for the full account-strategy model.

### Next — Account Plays, Teams, And Buying Committees

1. Add company-niche many-to-many relationships.
2. Add Account Plays and attach offer, niche, owner, team, status, and next
   action.
3. Replace string/heuristic contact matching with stable company-contact links.
4. Add buying-committee roles with candidate/confirmed/rejected/stale states.
5. Persist MEDDPICC per Account Play and roll up score/gaps to Companies.
6. Reuse sales-pipeline assignment scoring to recommend team members.
7. Connect repo research documents and company research to Account Plays.

Expected outcome: one company can support multiple offers, teams, and decision
makers without overwriting one another.

### Later — Automation And Optimization

1. Capacity-aware automatic routing with human approval thresholds.
2. Research/enrichment freshness SLAs and recurring queues.
3. Offer/niche/account scoring learned from outcomes.
4. MEDDPICC gap-to-task automation and manager coaching queues.
5. Solar-specific play templates by operating model, state, utility, financing
   type, and competitor.
6. Analytics for committee coverage, time-to-role-confirmation, offer
   conversion, enrichment cost, and team performance.

## Acceptance Criteria

### Dense Queue

- A user can see at least 25 companies in compact mode without changing code.
- Density, page size, visible columns, and collapsed stats persist per user.
- Filtering and sorting do not require loading all company/enrichment records.
- The response includes total count and facet counts from the same applied
  filters.
- All selection and bulk actions are keyboard operable and permission scoped.

### Niche Navigation

- Every displayed niche resolves to one canonical niche record or is visibly
  marked unresolved.
- Clicking the niche opens the matching Niches modal.
- The niche modal can open its company queue with the niche filter applied.
- Solar Companies and Residential Solar resolve through a documented alias or
  migration with no lost company provenance.
- Research documents render from paths that exist in this checkout.

### Enrichment

- The Companies UI can represent normalization, owned-site discovery, manual
  review, paid-provider eligibility, run state, freshness, and failure.
- An active productive provider is not hidden by a Clearbit/PDL name allowlist.
- Paused or uncredentialed paid providers cannot run.
- Field promotions display old value, proposed value, source, confidence, and
  approval state.
- Bulk jobs show progress and are idempotent.

### Account Plays And MEDDPICC

- A company can have multiple Account Plays for different offers.
- Every Account Play has one offer, one primary niche, an owner, a status, and
  a next action.
- Several contacts can be assigned distinct buying roles to one play.
- Economic buyer and champion point to stable contact IDs.
- Title/lead-score inference creates candidates only.
- Every MEDDPICC component stores evidence, status, owner, and freshness.
- The company row shows rollup score and missing critical roles for the chosen
  active play.
- Team recommendations explain specialty, capacity, and gap-fit reasons and
  require approval until routing is proven.

## Suggested Focused Verification

- Unit tests for niche alias resolution and company-to-niche link generation.
- Registry tests proving every generated research path exists with exact case.
- API tests for company paging, total counts, filters, facets, and tenant scope.
- UI tests for persisted table preferences and 25/50-row modes.
- UI tests for select-all, partial selection, bulk-bar keyboard flow, and
  permission-disabled actions.
- Contract tests for Account Play, team member, committee role, and MEDDPICC
  evidence payloads.
- Sales-pipeline tests proving buyer-role suggestions remain review-only.
- Browser proof at desktop and mobile widths in light and dark themes against a
  server confirmed to be mounted from this checkout.
- Performance proof with the 33,808-company dataset: payload size, time to first
  usable table, filter response, drawer lazy-load, and interaction latency.

## Bottom Line

The repo already contains most of the raw ingredients: a capable company list,
10,006 enrichment results, disciplined enrichment scripts, deep solar niche
research, a 1,720-record Company Research dataset, MEDDPICC scoring, and
capacity/specialty-aware rep routing. The missing piece is not another dashboard.
It is a trustworthy relationship layer and a denser work queue that bring those
ingredients together.

Fix the niche/research/provider drift first, use the paged backend resource,
then add Account Plays as the durable link between a company, niche, offer,
team, buying committee, and MEDDPICC evidence.
