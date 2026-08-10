# Events Index 1 — Platform / eventing-layer events

_Generated 2026-06-26. Part 1 of 3. See also: [Analytics](./EVENTS_INDEX_2_ANALYTICS.md), [Calendar](./EVENTS_INDEX_3_CALENDAR.md)._

Structured observability events. Each app emits via `sendPlatformEvent(appId, eventName, metadata)`
(from `@wa-aas/app-shell/platform-events/runtime`) → HTTP `POST /backend/platform-events`.

Event lists for the larger apps are **representative, not exhaustive** — read the cited
`platform-events.ts` / contract file for the authoritative, complete list.

## Source of truth (backend)
- **Catalog:** `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventCatalog.kt`
  — defines apps + events across 4 lanes (`ACQUISITION_LIFECYCLE`, `ANALYTICS_LIFECYCLE`, `OPERATIONAL`, `WORKFLOW_DOMAIN`) with PII/retention/workflow metadata.

## Cross-app events (`"*"` scope)
`app.session.started`, `app.route.changed`, `app.workspace.bootstrapped`,
`api.rate_limit.alert`, `security.csrf.blocked`, `security.public_token.denied`, `security.webhook.verification_failed`,
`security.auth.{session_idle_timeout, session_revoked, login_failed, login_blocked, login_succeeded, two_factor_challenge_issued, two_factor_failed}`.

## Per-app

| App | File | App ID | Approx # | Event namespace / notable events |
|-----|------|--------|----------|----------------------------------|
| app-shell-app | `apps/app-shell-app/src/app/observability/platform-events.ts` | `app-shell-app` | ~48+ | `shell.*` — auth (`shell.auth.sign_in.*`, `…two_factor…`), onboarding, pricing/cart/checkout, profile, team; backend `order.{created,paid,failed}` |
| chat-app | `apps/chat-app/src/app/observability/platform-events.ts` (consts in `apps/app-shell-app/platform/contracts/chat-events.ts`) | `chat-app` | ~41 + 6 | `chat.*`, `assistant.prompt.submitted`, `assistant.response.generated`, `chat.room.created`, `chat.message.created`, integration/webhook/api-key events |
| creative-app | `apps/creative-app/src/app/util/platform-events.ts` | `creative-app` | ~20 | `creative.*` — `creative.campaign.{created,launch_requested,paused}`, `creative.asset.{created,approved,archived,…}`, `creative.report.export_requested` |
| crm-app | `apps/crm-app/src/app/observability/platform-events.ts` | `crm-tool` | ~9 FE + domain | `crm.*` lifecycle + backend domain `crm.contact.*`, `crm.deal.{created,stage_changed,won,lost}`, `crm.lead.{qualified,disqualified}`, enrichment; `document.{created,sent,signed,…}` |
| customer-success-app | `apps/customer-success-app/src/app/observability/platform-events.ts` (consts in `apps/app-shell-app/contracts/customer-success/src/index.ts`) | `customer-success` | ~9 | `success.*` — `success.dashboard.viewed`, `success.escalation.created`, `success.export.generated`, `success.lifecycle.stale` |
| finance-app | `apps/finance-app/src/app/observability/platform-events.ts` (consts in `apps/app-shell-app/contracts/finance/src/api-contract.ts`) | `finance-app` | ~22 | `finance.*` — ingestion lifecycle, `finance.expense.{submitted,reviewed}`, `finance.snapshot.*`, `finance.card.*` |
| legal-app | `apps/legal-app/src/app/observability/platform-events.ts` | `legal-app` | ~6 | `legal.*` — `legal.backend.miss`, `legal.data.stale`, `legal.mutation.failed` |
| product-app | `apps/product-app/src/app/observability/platform-events.ts` | `product-app` | ~6 FE + 9 | `product.*` lifecycle/health + backend domain `product.inventory.*`, `product.cogs.recognized`, `product.po.received`, `product.valuation.changed` |
| project-management-app | `apps/project-management-app/src/app/observability/platform-events.ts` | `project-management` | ~36+ | `projects.*` — richest domain set: `projects.task.*` (created/moved/completed/assignee/priority/due_date/dependency/comment), subtasks, sprints, custom fields, command palette |
| tech-app | `apps/tech-app/src/lib/observability/platform-events.ts` | `tech-app` | ~9 | `tech.*` lifecycle/mode/onboarding. Sandbox variant emits `tools.*` / `sandbox.*` (`apps/app-shell-app/src/sandbox/src/lib/observability/platform-events.ts`) |
| front-end | (Kotlin catalog only — no TS file) | `front-end` | 1 | `front_end.route.load_failed` |
| game-app | — | — | 0 | No platform-events layer implemented |

## Regenerate / verify
- Authoritative list: `PlatformEventCatalog.kt` (backend) + per-app `platform-events.ts` (frontend).
- Find emit sites: `rg "sendPlatformEvent\(" apps`.
