---
status: active
source-report: .agents/reports/frontend-and-design/EMAIL_BUILDER_PARITY_PLAN.md
source-basename: EMAIL_BUILDER_PARITY_PLAN.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/EMAIL_BUILDER_PARITY_PLAN_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# EMAIL_BUILDER_PARITY_PLAN — execution checklist

Source report: `EMAIL_BUILDER_PARITY_PLAN.md` (`.agents/reports/frontend-and-design/EMAIL_BUILDER_PARITY_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Email Builder — Klaviyo/Beehiiv Parity Plan — sections: 1. What exists today (verified); 2. Target parity scope (core overlap of Klaviyo + Beehiiv); 3. Architecture decisions; 4. Phased roadmap; 5. Verification per phase; 6. Open questions for the user.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/creative-landing-page-builder-market-parity-multiphase-checklist-2026-06-15.md` — 28/153 done (18%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/EMAIL_BUILDER_PARITY_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 3. Architecture decisions

- [ ] Assess & close: **Render target = React Email, not the LP HTML exporter.** Pipeline: `EmailBuilderElement` tree → map each block to a React Email component → `render()` → email-safe HTML.
- [ ] Assess & close: **Serializer is a standalone module in the shared content package**, not UI-coupled. Lives in `@wa-aas/content-email-templates` under a new `./builder` export. Editor imports it; output is a plain HTML string with merge-tag placeholders (`{{first_name}}`).
- [ ] Assess & close: **Cross-language send boundary:** the send service (`chat-gateway`) is **Kotlin** and cannot run react-email. Therefore the **editor compiles to email-safe HTML with merge-tag placeholders on save and stores that HTML**; the Kotlin send service does only token substitution + delivery on stored HTML. This decouples the boundary cleanly.
- [ ] Assess & close: **Constrained, email-specific block set** (not the LP's ~30 web blocks/animations/4 breakpoints): `section`, `columns`, `text`, `heading`, `button`, `image`, `divider`, `spacer`, `social`, `logo`, `code/html`, plus merge-tag aware text. Email canvas = ~600px, two previews (desktop/mobile), no animation, no CSS grid.

### Phase 3 — 4. Phased roadmap

- [ ] Assess & close: **Verified:** creative-app `tsc --noEmit` 0 errors; biome lint passes (a11y warnings only, matching the landing builder). **Full Next prod build not run** (expensive + pre-existing unrelated workspace-resolve breakage).
- [ ] Assess & close: **Out of scope this pass (still TODO):** backend persistence (currently localStorage only), a "Start from template" picker seeded from the 30+ existing React Email templates, rich-text WYSIWYG toolbar for the text block (currently HTML field), and the disabled "Send test" button (Phase 2).
- [ ] Assess & close: **Verification:**
- [ ] Assess & close: Migration static guards: `applied-edit-check` ✓, `naming-guard` ✓ (after manifest back-fill), `ownership-guard` ✓, `quality:backend-boundaries` ✓ for `/backend/email`.
- [ ] Assess & close: Migration **executed** on a scratch Postgres as a non-superuser owner: all DDL + the `DO`-block RLS policies + both functions create cleanly. RLS proven enforced (a non-owner role with **no tenant context** sees 0 rows on a direct read) while `email_public_archive`/`email_public_unsubscribe` correctly return their token-addressed row via the ownership bypass; unsubscribe is idempotent and flips subscriber→`unsubscribed` + writes exactly one suppression. **This is the real proof the public pages work in production.**
- [ ] Assess & close: Kotlin: the authored `chat.gateway.email` domain compiled `BUILD SUCCESSFUL` (`:compileKotlin`).
- [ ] Assess & close: **Data-layer end-to-end replay (2026-06-15):** every `EmailRepository` SQL query (upsert/ON CONFLICT, the suppression-filtered eligibleRecipients JOIN, createSend RETURNING, the getSend multi-table JOIN) replayed in order against an isolated Postgres **as the non-owner app role under full RLS with tenant GUCs bound** — the faithful production setup. Whole compose→audience→send→archive→unsubscribe chain ran error-free: suppression correctly excluded a recipient, the public archive/unsubscribe SECURITY DEFINER functions returned the right data under no-context, and side effects (status→unsubscribed, suppression rows) were correct. This proves the raw SQL layer (compiled but previously unrun). NOT covered: the Kotlin HTTP/service wiring, the live Mailgun POST, and the browser UI (chosen non-disruptive scope — the running shared :8080 backend is a stale build without the email code, so a true browser test would require rebuilding/restarting it). NOTE: a concurrent process subsequently added cold-email-domain integration (`EmailService` → `CrmSendingDomainRepository.findVerifiedColdEmailDomainForFromAddress`) to these files; that addition is self-consistent but has **not been recompiled** in this pass.
- [ ] Assess & close: **Pre-existing CI reds this branch inherits (NOT introduced here):** duplicate Flyway version `V148` across app-shell/chat-gateway (fails `db:migrations:doctor`/`source-check`; both V148 files are already-applied so neither can be renumbered); a pre-existing app-shell `/backend/crm/webhooks` boundary violation; `db:schema:contracts` crashes on a missing `libraries/contracts/platform/src/tenant.ts` (same missing-`*-contracts` family that breaks `bun install`).

### Phase 4 — 5. Verification per phase

- [ ] Assess & close: Phase 1: serializer unit test (asserts `<table`, inline `style=`, no `<div`/flex in output); editor `check-types`/`lint`; manual preview render.
- [ ] Assess & close: Phase 2+: `db-change` skill for migrations, `security-secrets` for ESP creds, service tests, `verify` skill for the smallest relevant checks.

### Phase 5 — 6. Open questions for the user

- [ ] Assess & close: Preferred ESP / send transport (Resend, Postmark, SES, Cloudflare Email Service)? Affects Phase 2.
- [ ] Assess & close: Newsletter (Beehiiv) web-archive/hosted-version needed, or transactional+campaign only?
- [ ] Assess & close: Persistence: should email documents live in the existing `creative_*` schema or a new `email_*` schema?

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/EMAIL_BUILDER_PARITY_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
