---
status: active
source-report: .agents/reports/app-crm/CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md
source-basename: CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON — execution checklist

Source report: `CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md` (`.agents/reports/app-crm/CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS CRM vs. Salesforce, HubSpot & GoHighLevel — sections: TL;DR positioning; Feature-by-feature; Where WA-AAS CRM genuinely wins; Where it's behind (honest gaps); Recommended priority order (to rival as a sales CRM); Evidence / source paths.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR positioning

- [ ] Assess & close: **GoHighLevel (GHL)** is the closest *philosophical* match. The WA-AAS CRM is an **all-in-one agency/SMB stack**: contacts + outreach (Twilio/Infobip SMS, sending domains, cold outreach), funnels/forms, calendar booking, payment links, decks & lead magnets, automations — GHL's exact playbook.
- [ ] Assess & close: **Salesforce** is the closest *architecturally*. The repo has enterprise bones GHL lacks: backend service ownership, a review/approval queue before mutations, audit trails, data-ownership manifests, enrichment pipelines, segmentation, a 61-table schema. But Salesforce's depth (forecasting, CPQ, custom-object builder, AppExchange, reporting engine) is largely **deferred or absent**.
- [ ] Assess & close: **HubSpot** sits in the middle on both axes — easiest onboarding, polished reporting/sequences/marketing hub. The WA-AAS CRM matches its *surface breadth* but not its reporting/dashboard polish or ecosystem.

### Phase 3 — Where WA-AAS CRM genuinely wins

- [ ] Assess & close: **All-in-one without per-seat tax** — GHL-style breadth (outreach + funnels + calendar + payments + content) in one codebase, but unlike GHL it's owned and extendable with no platform lock-in or sub-account pricing.
- [ ] Assess & close: **Enterprise data discipline GHL lacks** — review queue before mutations, audit metadata, data-ownership manifests, backend-service-owned writes (UI never mutates the DB directly). Closer to Salesforce governance than to a typical SMB tool.
- [ ] Assess & close: **Documents + e-signature + clause library built in** — Salesforce and HubSpot push this to paid add-ons (DocuSign, etc.).
- [ ] Assess & close: **Cross-app monorepo wiring** — sits next to chat, finance, and creative apps over shared services. None of the three give you that natively; they require integration.

### Phase 4 — Where it's behind (honest gaps)

- [ ] Assess & close: **Reporting/dashboards is the #1 gap.** This is Salesforce's and HubSpot's core moat. The repo has analytics *snapshots* but no dashboard UI or report builder — the most-felt absence for a CRM.
- [ ] Assess & close: **The sales engine is mostly deferred.** Pipeline kanban, deal management, forecasting, lead-routing UI, manager dashboards — schema and even backend services exist, but ~80 routes are feature-flag-gated/staged, not GA. Today it's strong on *marketing/outreach* (GHL-like) and thin on *sales execution* (Salesforce-like).
- [ ] Assess & close: **No custom-object/field builder UI** — the table exists, but there's no self-serve admin customization, which both Salesforce and HubSpot lean on heavily.
- [ ] Assess & close: **No mobile app, no marketplace/ecosystem** — acceptable for an internal/owned tool, a real gap if competing commercially.

### Phase 5 — Recommended priority order (to rival as a sales CRM)

- [ ] Assess & close: **Ship a reporting/dashboard layer** — biggest perceived gap vs. all three.
- [ ] Assess & close: **Promote the deferred sales suite to GA** — pipeline kanban + deal management + lead-routing UI (routes already exist in `crm-production-scope.ts`).
- [ ] Assess & close: **Add a custom-field/object admin builder.**

### Phase 6 — Evidence / source paths

- [ ] Assess & close: `apps/crm-app/src/app/crm-routes.ts` — full route table (159 routes)
- [ ] Assess & close: `apps/crm-app/src/app/crm-production-scope.ts` — GA vs. deferred gating
- [ ] Assess & close: `apps/crm-app/db/postgres-schema/3002_crm_010_crm_core.sql` — 61-table CRM schema
- [ ] Assess & close: `apps/crm-app/db/postgres-schema/schema-catalog.md` — entity documentation
- [ ] Assess & close: `apps/crm-app/src/features/{crm-core,sales-records,sales-outreach,growth,documents,decks,lead-magnets,legal}/` — feature modules
- [ ] Assess & close: `apps/crm-app/src/features/{twilio,infobip,calendar}/` — integration surfaces
- [ ] Assess & close: `services/crm/{data-pipeline,sales-pipeline,external-api-handler,review-queue,signal-connectors,job-post-listener}/` — backend services
- [ ] Assess & close: `libraries/contracts/crm/src/data-models.ts` — TypeScript entity contracts

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
