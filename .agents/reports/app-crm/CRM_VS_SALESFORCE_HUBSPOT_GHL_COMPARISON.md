# WA-AAS CRM vs. Salesforce, HubSpot & GoHighLevel

**Date:** 2026-06-18
**Scope:** Feature-and-positioning comparison of the repo's CRM app (`apps/crm-app` + `services/crm/**`) against three commercial CRMs.
**Method:** WA-AAS column derived from the actual codebase — entities (`apps/crm-app/db/postgres-schema/3002_crm_010_crm_core.sql`), routes (`apps/crm-app/src/app/crm-routes.ts`), GA-vs-deferred gating (`apps/crm-app/src/app/crm-production-scope.ts`), and backend services under `services/crm/**`. GA = generally available; staged/deferred = code/schema present but feature-flag-gated.

---

## TL;DR positioning

- **GoHighLevel (GHL)** is the closest *philosophical* match. The WA-AAS CRM is an **all-in-one agency/SMB stack**: contacts + outreach (Twilio/Infobip SMS, sending domains, cold outreach), funnels/forms, calendar booking, payment links, decks & lead magnets, automations — GHL's exact playbook.
- **Salesforce** is the closest *architecturally*. The repo has enterprise bones GHL lacks: backend service ownership, a review/approval queue before mutations, audit trails, data-ownership manifests, enrichment pipelines, segmentation, a 61-table schema. But Salesforce's depth (forecasting, CPQ, custom-object builder, AppExchange, reporting engine) is largely **deferred or absent**.
- **HubSpot** sits in the middle on both axes — easiest onboarding, polished reporting/sequences/marketing hub. The WA-AAS CRM matches its *surface breadth* but not its reporting/dashboard polish or ecosystem.

**One-line read:** *A self-hosted GoHighLevel with Salesforce-grade data governance.* Today's GA surface is an outreach/marketing CRM; the sales-execution engine is built in schema/services but mostly staged.

---

## Feature-by-feature

Legend: ✅ strong/GA · 🟡 partial/staged · ⚠️ weak/add-on · ❌ absent · 🔴 notable gap

| Capability | WA-AAS CRM | Salesforce | HubSpot | GoHighLevel |
|---|---|---|---|---|
| Contacts / Companies / Deals | ✅ GA (contacts, companies, accounts, deals tables) | ✅ Deep | ✅ Deep | ✅ Basic |
| Pipeline / Kanban / stages | 🟡 Schema exists; UI **deferred** | ✅ Best-in-class | ✅ Strong | ✅ Good |
| Sales forecasting | ❌ Not present | ✅ Core strength | ✅ Yes | ⚠️ Weak |
| Custom objects / field builder | 🟡 `crm_custom_properties` table, no UI builder | ✅ Unmatched | ✅ Yes (tiered) | ⚠️ Limited |
| Reporting / dashboards | 🔴 Weakest gap — admin snapshots only, no dashboard UI | ✅ Industry-leading | ✅ Excellent | ⚠️ Basic |
| Automation / workflows | 🟡 Trigger-action tables + templates; full builder deferred | ✅ Flow Builder | ✅ Strong | ✅ Strong |
| Email/SMS outreach | ✅ GA (cold outreach, sending domains, Twilio, Infobip) | ⚠️ Add-on | ✅ Marketing Hub | ✅ Core strength |
| Funnels / forms / surveys | ✅ Forms GA; surveys present | ⚠️ Add-on | ✅ Yes | ✅ Core strength |
| Calendar / booking | ✅ GA | ⚠️ Add-on | ✅ Meetings | ✅ Core strength |
| Payment links / invoicing | ✅ Payment links GA | ⚠️ via CPQ/Billing | ✅ Commerce Hub | ✅ Yes |
| Documents / e-signature | ✅ GA (signers, audit trail, clause library) | ⚠️ via add-ons | ⚠️ Limited | ⚠️ Limited |
| Content (decks, lead magnets) | 🟡 Tables + routes, deferred | ❌ | ⚠️ Partial | ⚠️ Partial |
| Data enrichment | ✅ Pipeline + providers + results | ✅ Partners | ✅ Breeze/partners | ⚠️ Limited |
| Lead scoring / routing | 🟡 Backend service exists, UI deferred | ✅ Einstein | ✅ Yes | ⚠️ Basic |
| AI features | 🟡 AI review results, conversation optimizer | ✅ Einstein/Agentforce | ✅ Breeze | ⚠️ Emerging |
| Mobile app | ❌ No evidence | ✅ | ✅ | ✅ |
| Marketplace / ecosystem | ❌ | ✅ AppExchange | ✅ App Market | ⚠️ Small |
| Multi-tenant / agency sub-accounts | ⚠️ Unclear (ownership tracking exists) | ✅ (orgs) | ⚠️ | ✅ Core strength (SaaS resale) |

---

## Where WA-AAS CRM genuinely wins

1. **All-in-one without per-seat tax** — GHL-style breadth (outreach + funnels + calendar + payments + content) in one codebase, but unlike GHL it's owned and extendable with no platform lock-in or sub-account pricing.
2. **Enterprise data discipline GHL lacks** — review queue before mutations, audit metadata, data-ownership manifests, backend-service-owned writes (UI never mutates the DB directly). Closer to Salesforce governance than to a typical SMB tool.
3. **Documents + e-signature + clause library built in** — Salesforce and HubSpot push this to paid add-ons (DocuSign, etc.).
4. **Cross-app monorepo wiring** — sits next to chat, finance, and creative apps over shared services. None of the three give you that natively; they require integration.

---

## Where it's behind (honest gaps)

1. **Reporting/dashboards is the #1 gap.** This is Salesforce's and HubSpot's core moat. The repo has analytics *snapshots* but no dashboard UI or report builder — the most-felt absence for a CRM.
2. **The sales engine is mostly deferred.** Pipeline kanban, deal management, forecasting, lead-routing UI, manager dashboards — schema and even backend services exist, but ~80 routes are feature-flag-gated/staged, not GA. Today it's strong on *marketing/outreach* (GHL-like) and thin on *sales execution* (Salesforce-like).
3. **No custom-object/field builder UI** — the table exists, but there's no self-serve admin customization, which both Salesforce and HubSpot lean on heavily.
4. **No mobile app, no marketplace/ecosystem** — acceptable for an internal/owned tool, a real gap if competing commercially.

---

## Recommended priority order (to rival as a *sales* CRM)

1. **Ship a reporting/dashboard layer** — biggest perceived gap vs. all three.
2. **Promote the deferred sales suite to GA** — pipeline kanban + deal management + lead-routing UI (routes already exist in `crm-production-scope.ts`).
3. **Add a custom-field/object admin builder.**

---

## Evidence / source paths

- `apps/crm-app/src/app/crm-routes.ts` — full route table (159 routes)
- `apps/crm-app/src/app/crm-production-scope.ts` — GA vs. deferred gating
- `apps/crm-app/db/postgres-schema/3002_crm_010_crm_core.sql` — 61-table CRM schema
- `apps/crm-app/db/postgres-schema/schema-catalog.md` — entity documentation
- `apps/crm-app/src/features/{crm-core,sales-records,sales-outreach,growth,documents,decks,lead-magnets,legal}/` — feature modules
- `apps/crm-app/src/features/{twilio,infobip,calendar}/` — integration surfaces
- `services/crm/{data-pipeline,sales-pipeline,external-api-handler,review-queue,signal-connectors,job-post-listener}/` — backend services
- `libraries/contracts/crm/src/data-models.ts` — TypeScript entity contracts

> Commercial-CRM columns (Salesforce, HubSpot, GoHighLevel) reflect general product knowledge as of the assistant's knowledge cutoff and may not capture the latest releases. The WA-AAS column is grounded in the codebase at the date above.
