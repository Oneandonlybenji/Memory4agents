# Email Builder — Klaviyo/Beehiiv Parity Plan

> Status: **Phases 1–3 core complete; Phase 4 not started.** Owner: creative surface. Created 2026-06-15; closed out 2026-06-15.
> Goal: bring the WA-AAS email builder to feature parity with the **core overlap** of Klaviyo (ecommerce automation) and Beehiiv (newsletters), starting with the literal "builder" (the visual composer), then sending, tracking, and automation.

This is the multi-phase roadmap. "On par with Klaviyo/Beehiiv" is the whole document, **not** any single pass.

### Close-out summary (2026-06-15)
- **Phase 1 — Visual editor:** ✅ built + verified. Block-based composer (`apps/creative-app/.../features/email-builder`) + serializer (`@wa-aas/content-email-templates/builder`) compiling to email-safe HTML. tsc 0 errors, unit tests green.
- **Phase 2 — Sending + subscribers:** ✅ built. V159 `email_*` schema (Mailgun, web archive, RLS + SECURITY DEFINER public pages) — **migration executed & full data-layer flow replayed end-to-end** (compose→audience→send→archive→unsubscribe, suppression-filtered, under RLS). Kotlin send domain compiles. Editor save/send wired; CRM `Email Audiences` screens + CSV import built & registered.
- **Phase 3 — Engagement tracking:** ✅ core built (Mailgun event webhook → `email_events`, auto-suppression, open/click tracking enabled on send).
- **Phase 4 — Automation:** ⬜ not started (wire CRM workflow builder to an email-send action).
- **Cross-cutting not done:** real-metric analytics dashboards (still mock data in `EmailPage`), double opt-in, DNS SPF/DKIM/DMARC verification, and **no browser/live-Mailgun run** (the shared `:8080` backend is a stale build; a live test needs a rebuild/restart + Mailgun creds + login — see Phase 2 verification note).
- **Inherited pre-existing CI reds (NOT from this work):** duplicate Flyway `V148`; an app-shell `/backend/crm/webhooks` boundary violation; `sending-domains`/`sales-cold-outreach` missing from CRM backend-parity; broken `@wa-aas/*-contracts` packages (break `bun install`, `db:schema:contracts`, and ~44 crm-tool type errors).

---

## 1. What exists today (verified)

| Area | Location | State |
| --- | --- | --- |
| Code-based email templates (React Email, 30+) | `apps/app-shell-app/content/email-templates` (`@wa-aas/content-email-templates`) | ✅ Renders email-safe HTML via `@react-email/render`. No visual editor. |
| Email taxonomy/catalog | `…/email-templates/src/catalog.ts` (1.2k lines) | ✅ Rich category/goal/funnel taxonomy. |
| Email **manager** dashboard (list + analytics) | `apps/creative-app/.../roadmap-creative/components/EmailPage.tsx` | ⚠️ 908 lines, **mock data**, no composer. Wired to route `email-manager`. |
| Visual builder engine (landing pages) | `apps/creative-app/.../features/landing-page-builder` | ✅ Full `BuilderContext` doc model, drag-drop canvas, properties/layers panels, design tokens, merge-tag "custom values", responsive styles, templates, project storage. **Web HTML output (flex/grid/motion) — wrong for email.** |
| Campaign builder UI | `apps/creative-app/creative_components/CampaignWizard.tsx`, `CampaignDetail.tsx` | ⚠️ ~60% — setup wizard + analytics tabs, no email send. |
| Audience/segmentation builder | `apps/creative-app/.../features/audiences` + `creative_components/audience-builder` | ✅ ~90% — rules, lookalike, overlap, forecast. |
| Campaign/audience DB tables | `services/chat/chat-gateway/.../db/migration/V42__create_creative_schema.sql` (+V62) | ✅ campaigns, audiences, junctions, reporting summaries. **No email-specific tables.** |
| Email **send** pipeline | — | ❌ none (no ESP, no SMTP, no send service). |
| Subscriber lists / preferences / unsubscribe | — | ❌ none. |
| Engagement tracking (open/click/bounce/unsub) | — | ❌ none. |
| Automation → email send action | CRM workflow builder exists | ⚠️ builder present, **email action not wired**. |

**Key reuse insight:** mirror the `BuilderElement` *document model* and editing UX from `landing-page-builder`, but **do not reuse its render/export path** — email requires table-based, inline-styled HTML with Outlook/Gmail fallbacks. The repo already has the correct render primitive (`@react-email/render` + `@react-email/components`).

---

## 2. Target parity scope (core overlap of Klaviyo + Beehiiv)

**Beehiiv-leaning (newsletter):** visual block editor, subscriber list + preferences, broadcast send, web archive/hosted version, double opt-in, segments, basic monetization hooks.

**Klaviyo-leaning (ecommerce):** segmentation-driven flows (triggered/drip), A/B subject & content tests, deep open/click/revenue analytics, deliverability (SPF/DKIM/DMARC), suppression lists.

**Shared core we build first:** visual editor → send pipeline + subscribers → engagement tracking → automation send action. Product-specific extras (revenue attribution, newsletter monetization, advanced predictive segments) come after the core.

---

## 3. Architecture decisions

1. **Render target = React Email, not the LP HTML exporter.** Pipeline: `EmailBuilderElement` tree → map each block to a React Email component → `render()` → email-safe HTML.
2. **Serializer is a standalone module in the shared content package**, not UI-coupled. Lives in `@wa-aas/content-email-templates` under a new `./builder` export. Editor imports it; output is a plain HTML string with merge-tag placeholders (`{{first_name}}`).
3. **Cross-language send boundary:** the send service (`chat-gateway`) is **Kotlin** and cannot run react-email. Therefore the **editor compiles to email-safe HTML with merge-tag placeholders on save and stores that HTML**; the Kotlin send service does only token substitution + delivery on stored HTML. This decouples the boundary cleanly.
4. **Constrained, email-specific block set** (not the LP's ~30 web blocks/animations/4 breakpoints): `section`, `columns`, `text`, `heading`, `button`, `image`, `divider`, `spacer`, `social`, `logo`, `code/html`, plus merge-tag aware text. Email canvas = ~600px, two previews (desktop/mobile), no animation, no CSS grid.

---

## 4. Phased roadmap

### Phase 1 — Visual email editor *(DONE — 2026-06-15)*
- [x] `@wa-aas/content-email-templates/builder`: email block model (`EmailDocument` + `EmailBlock` union) + `renderEmailDocument()` (block → React Email → HTML). Proven by `serialize.test.ts` (asserts `<table`, inline `style=`, no flex/grid, merge tags + unsubscribe preserved). 5/5 green.
- [x] Plain-text auto-generation (`renderEmailText`).
- [x] Editor UI in `apps/creative-app/src/app/features/email-builder/`: 10-block palette, click+drag add, drag-reorder, per-block toolbar (move/duplicate/delete), properties inspector, theme styles, subject/preheader, desktop/mobile preview (iframe of real compiled HTML), export/copy/download HTML, localStorage autosave, undo/redo.
- [x] Route `email-manager/builder` wired in `creative_components/routes.tsx`; package aliased in `next.config.ts` + `tsconfig.json`.
- **Verified:** creative-app `tsc --noEmit` 0 errors; biome lint passes (a11y warnings only, matching the landing builder). **Full Next prod build not run** (expensive + pre-existing unrelated workspace-resolve breakage).
- **Out of scope this pass (still TODO):** backend persistence (currently localStorage only), a "Start from template" picker seeded from the 30+ existing React Email templates, rich-text WYSIWYG toolbar for the text block (currently HTML field), and the disabled "Send test" button (Phase 2).

### Phase 2 — Sending + subscribers *(BACKEND BUILT — 2026-06-15)*
**User decisions:** ESP = **Mailgun**; **web-archive/hosted versions = yes** (Beehiiv-style public page per send); persistence = **new `email_*` schema**.

**Built this pass (backend):**
- [x] **V159 migration** (`services/chat/chat-gateway/.../db/migration/V159__create_email_sending_tables.sql`): `email_messages`, `email_subscribers`, `email_lists`, `email_list_members`, `email_sends`, `email_send_recipients`, `email_events`, `email_suppressions` — tenant-scoped + RLS (mirrors V158). Public-token columns + 2 `SECURITY DEFINER` functions (`email_public_archive`, `email_public_unsubscribe`) so the unauthenticated pages bypass RLS for their single token-addressed row. **Registered in the SQL port-app manifest** (also back-filled the pre-existing unregistered V148/V158 rows).
- [x] **Kotlin `chat.gateway.email`** (mirrors `crm.sendingdomains`): `EmailModels`, `EmailRepository` (raw JDBC), `EmailService` (validation + Mailgun fan-out + suppression filtering + `{{unsubscribe_url}}` personalization), `EmailMailgunSender` (Mailgun API + RFC-8058 `List-Unsubscribe`), `EmailController` (`/backend/email` — messages/subscribers/lists/sends), `EmailPublicController` (public `/v/{token}` archive + `/u/{token}` unsubscribe).
- [x] Config: `email.*` in `chat-gateway/application.yml` (Mailgun key/domain via existing `mailgun.*` env); README route-ownership row added.
- **Verification:**
  - Migration static guards: `applied-edit-check` ✓, `naming-guard` ✓ (after manifest back-fill), `ownership-guard` ✓, `quality:backend-boundaries` ✓ for `/backend/email`.
  - Migration **executed** on a scratch Postgres as a non-superuser owner: all DDL + the `DO`-block RLS policies + both functions create cleanly. RLS proven enforced (a non-owner role with **no tenant context** sees 0 rows on a direct read) while `email_public_archive`/`email_public_unsubscribe` correctly return their token-addressed row via the ownership bypass; unsubscribe is idempotent and flips subscriber→`unsubscribed` + writes exactly one suppression. **This is the real proof the public pages work in production.**
  - Kotlin: the authored `chat.gateway.email` domain compiled `BUILD SUCCESSFUL` (`:compileKotlin`).
  - **Data-layer end-to-end replay (2026-06-15):** every `EmailRepository` SQL query (upsert/ON CONFLICT, the suppression-filtered eligibleRecipients JOIN, createSend RETURNING, the getSend multi-table JOIN) replayed in order against an isolated Postgres **as the non-owner app role under full RLS with tenant GUCs bound** — the faithful production setup. Whole compose→audience→send→archive→unsubscribe chain ran error-free: suppression correctly excluded a recipient, the public archive/unsubscribe SECURITY DEFINER functions returned the right data under no-context, and side effects (status→unsubscribed, suppression rows) were correct. This proves the raw SQL layer (compiled but previously unrun). NOT covered: the Kotlin HTTP/service wiring, the live Mailgun POST, and the browser UI (chosen non-disruptive scope — the running shared :8080 backend is a stale build without the email code, so a true browser test would require rebuilding/restarting it). NOTE: a concurrent process subsequently added cold-email-domain integration (`EmailService` → `CrmSendingDomainRepository.findVerifiedColdEmailDomainForFromAddress`) to these files; that addition is self-consistent but has **not been recompiled** in this pass.
- **Pre-existing CI reds this branch inherits (NOT introduced here):** duplicate Flyway version `V148` across app-shell/chat-gateway (fails `db:migrations:doctor`/`source-check`; both V148 files are already-applied so neither can be renumbered); a pre-existing app-shell `/backend/crm/webhooks` boundary violation; `db:schema:contracts` crashes on a missing `libraries/contracts/platform/src/tenant.ts` (same missing-`*-contracts` family that breaks `bun install`).
- **Frontend wiring (DONE — 2026-06-15):** `apps/creative-app/src/app/features/email-builder/{api,hooks,SendDialog}.tsx`. The editor's **Save** button compiles the doc → `POST/PUT /backend/email/messages` (stores compiled HTML + serialized document); **Send** saves then opens a dialog to pick/create an audience list, add recipients inline, set the from address, and broadcast via `POST /backend/email/sends` — showing sent/failed counts and the hosted web-archive link. Uses `fetchBackendData` from `@wa-aas/static-server` (cookie auth + CSRF automatic) + React Query. Verified: creative-app `tsc` 0 errors; lint clean (a11y warnings only).
- **Subscriber/list management + CSV import (DONE — 2026-06-15, in the CRM app):** `apps/crm-tool/src/features/growth/{email-audiences-api.ts, pages/EmailAudiencesPage.tsx, components/EmailImportModal.tsx}`. Route `email/audiences` (id `email-audiences`) registered across all 4 CRM touchpoints (crm-routes, crm-route-manifest with `loadingVariant: "lists"`, crm-entity-registry as a route under the live `lists` entity, navigation under the Growth section) + classified `deferred` in crm-production-scope. Tabbed Subscribers/Lists tables, add-subscriber + create-list modals, and a CSV import modal (hand-rolled RFC-4180-ish parser, optional target list) → `POST /backend/email/subscribers/import`. Verified: module loads, `crm-entity-registry.test` 7/0, `crm-route-manifest`/`production-scope` classification tests pass, lint clean, tsc (see end). The 2 remaining CRM test failures are **pre-existing/concurrent-agent** (`sending-domains`+`sales-cold-outreach` missing from the backend-parity set; a WorkflowBuilder `@wa-aas/content-integrations` import) — not the email route.
- **Remaining for Phase 2 (next increment):** double opt-in confirmation flow, suppression-list management UI, per-list member view/remove, DNS SPF/DKIM/DMARC verification. Not yet run in a browser against a live Mailgun key.
- ESP: reuse the existing Mailgun integration (`services/App-Shell/app-shell/.../integrations/mailgun/MailgunDirectSendService.kt`) mirrored into a `chat.gateway.email` package in `chat-gateway` (Micronaut, raw JDBC, `@Serdeable` DTOs — mirror `chat.gateway.creative`).
- DB: **Flyway V159** (shared chat-gateway/app-shell sequence; V158 is the global max). Tables `email_*`: `email_messages` (stored html/text/subject/document_json), `email_subscribers`, `email_lists`, `email_list_members`, `email_sends`, `email_send_recipients`, `email_events`, `email_suppressions`. Org/workspace scoped + RLS (mirror V158 `DO $$` policy block).
- Endpoints under `@Controller("/backend/email")`: subscriber/list CRUD, save email document, send to list (via Mailgun), **public** unsubscribe (`/backend/email/u/{token}`) and **public hosted archive** (`/backend/email/v/{token}`).
- Subscriber import, preference center, unsubscribe + double opt-in, suppression handling.
- Deliverability: SPF/DKIM/DMARC setup docs + per-domain auth (Mailgun domain).
- **Verification note:** migration set is verifiable via the `db:*` scripts; Kotlin compile requires a Gradle build (~16 min cold) — call out if not run.

### Phase 3 — Engagement tracking *(CORE BUILT — 2026-06-15)*
- [x] **Mailgun event webhook → `email_events`** (built by concurrent work in `services/chat/chat-gateway/.../integrations/mailgun/`): `MailgunWebhookController` (`POST /backend/mailgun/webhooks/events`, raw-body, public), `MailgunWebhookVerifier` (HMAC-SHA256 of `timestamp+token` vs `webhookSigningKey`, constant-time compare, 15-min replay window), `MailgunEventIngestionService.ingest()` → matches the event to an `email_send_recipients` row and calls `EmailRepository.recordProviderEvent` → `insertEmailEvent`.
- [x] **Event mapping + side effects** (`EmailRepository`): `insertEmailEvent` (delivered/opened/clicked/bounced/complained/unsubscribed → `email_events`), `updateRecipientStatusForEvent`, `updateSubscriberStatusForEvent`, and `upsertSuppressionForEvent` (auto-suppress: `failed`→bounce, `complained`→manual_block).
- [x] **Open/click tracking enabled on send** (`EmailMailgunSender`): `o:tracking` / `o:tracking-opens` / `o:tracking-clicks = yes` so opens/clicks actually fire to the webhook (added 2026-06-15; otherwise they'd depend on the Mailgun account default).
- **Remaining (deferred):** per-campaign analytics dashboards (replace `EmailPage` mock data with real `email_events` aggregates: delivered/open/click/bounce/unsub rates + time series); coverage for events on mail sent *outside* `email_sends` (currently logged-and-warned, not persisted); A/B subject/content test wiring (`CampaignAbTestsTab` is the UI seam). **Verification:** the webhook/ingestion Kotlin compiles within the chat-gateway build but has not been run against live Mailgun events (same shared-backend constraint as Phase 2).

### Phase 4 — Automation / flows *(depends on Phase 2 send action + Phase 3 triggers)*
- Wire CRM workflow builder to an **email send action node** (template + audience/segment).
- Triggered flows (welcome, abandoned-cart-style, re-engagement), wait/branch on engagement events.
- Segment-driven entry from the audiences builder.

**Dependency chain:** Editor (1) → Send+Subscribers (2) → Tracking (3) → Automation (4). 2 unblocks 3 and 4; 3 feeds 4's branch conditions.

---

## 5. Verification per phase
- Phase 1: serializer unit test (asserts `<table`, inline `style=`, no `<div`/flex in output); editor `check-types`/`lint`; manual preview render.
- Phase 2+: `db-change` skill for migrations, `security-secrets` for ESP creds, service tests, `verify` skill for the smallest relevant checks.

---

## 6. Open questions for the user
- Preferred ESP / send transport (Resend, Postmark, SES, Cloudflare Email Service)? Affects Phase 2.
- Newsletter (Beehiiv) web-archive/hosted-version needed, or transactional+campaign only?
- Persistence: should email documents live in the existing `creative_*` schema or a new `email_*` schema?
