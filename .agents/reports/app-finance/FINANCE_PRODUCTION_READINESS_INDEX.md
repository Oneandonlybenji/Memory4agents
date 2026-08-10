# Finance App — Production Readiness Index

Generated 2026-06-08 from a production-readiness assessment of `apps/finance-app`.
This is the **index** (gap inventory + cross-references). The actionable, checkbox-tracked
work lives in the companion checklist:
`.agents/apps/Financescrolls/checklists/finance-production-readiness.md`.

## Status Summary

- **Module:** `finance-app` (`module-catalog.yml`) — owner `finance-team`, status `transitional`.
- **Overall:** ~85% production-ready. The app is past scaffolding — real backend contracts,
  a Kotlin gateway backend, 34 frontend test files + a parallel Kotlin suite, 49 passing
  contract tests, code-level startup guardrails, fully tokenized CSS.
- **Nature of remaining work:** mostly **operational / release-engineering**, not feature code.
  Stand up a real environment with the real-data flags, wire+own a live ingestion scheduler,
  prove failure-state UX against that environment, and unblock the backend route-inventory test.

## Architecture Map (source of truth)

| Layer | Path |
| --- | --- |
| Frontend app | `apps/finance-app/src/app` (catch-all route; client-side routing) |
| Data layer | `apps/finance-app/src/features/finance/api.ts` (calls `fetchBackendApi`) |
| Runtime gates | `apps/finance-app/src/app/runtime-env.ts` |
| Backend (real API) | `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/` |
| Contracts | `apps/app-shell-next/contracts/finance` (`@wa-aas/finance-contracts`) |
| Content | `apps/app-shell-next/content/finance` (`@wa-aas/content-finance`) |
| Source-of-truth checklist | `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md` |

## Gap Inventory

### P0 — Production blockers (operational)

1. **Production runtime posture not configured anywhere** *(Finish Checklist Gate 1)*
   Code enforces safe flags, but no prod/staging target has set them, and none is recorded.
   Needs: `FINANCE_INTEGRATIONS_ENABLED=true`, `FINANCE_INGESTION_WRITE_ENABLED=true`,
   `FINANCE_SEEDED_FALLBACK_ENABLED=false`, `FINANCE_TESTING_BANNER_ENABLED=false`,
   `FINANCE_INGESTION_TOKEN` ≥ 32 chars — verified on a named deployment target.

2. **No real upstream ingestion schedule** *(Gate 2 / Remaining External)*
   Snapshot ingestion works on demand (proven locally via `PUT /backend/finance/snapshot`),
   but nothing feeds it on a schedule. Wire a source adapter from
   `services/finance/personal-db/scripts/finance` (or another upstream) and assign an
   operational owner. Without this, live data goes stale.

### P1 — Pre-GA verification

3. **Failure-state UX unproven against real backend** *(Gate 4)*
   Empty / loading / error states when live data is unavailable or stale: not verified.
   Runtime banners (hidden when healthy / visible when stale-unavailable): not verified in browser.
   No stale/unavailable scenario has been run against a controlled backend state.

4. **Backend route-inventory test blocked** *(Remaining External)*
   `services/chat/chat-gateway/gradlew :app-shell:test --tests …AppDomainApiServiceTest`
   fails during KSP/Kotlin build-output cleanup before assertions run, so backend
   contract-drift coverage isn't executing. Resolve the build-output blocker; record a green run.

### P2 — Promotion decisions (deferred, decision-gated)

5. **Preview routes pending promotion** *(Gate 5)*
   `/finance/approvals` and `/finance/reports` are intentionally preview-only.
   - Promote approvals → verify role enforcement, approval audit retention, reviewer
     visibility, sensitive employee-field handling.
   - Promote reports → verify download authorization, export retention policy,
     sensitive-column coverage, `download_count` audit behavior.
   - `/finance/invoice-customizer` stays lab-only until it has a Finance-owned backend contract.

### P3 — Code cleanup (low risk, fold into a PR)

6. **Orphaned legacy directories** — `apps/finance-app/finance_pages/` (10 tracked `.tsx`)
   and the root `apps/finance-app/finance_components/` are dead (zero importers; live surface
   is all under `src/app/`). Safe to delete.

7. **~32 `any` / `as any`** in `apps/finance-app/src` — worth a tightening pass for a
   money-handling app; not a blocker.

## Cross-References

- Finish Checklist (truth source): `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md`
- Ingestion runbook: `apps/finance-app/scrolls/runbooks/INGESTION_RUNBOOK.md`
- Tokenization checklist: `.agents/apps/Financescrolls/checklists/finance-app.md`
- Component checklist: `.agents/apps/Financescrolls/checklists/finance-components.md`
- Card service checklist: `.agents/apps/Financescrolls/checklists/card-management-service-checklist.md`
