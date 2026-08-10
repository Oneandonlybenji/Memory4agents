# Legal Document and Signing Runbook

## Scope

- Applies to Wave 3 legal surface behavior in `apps/legal-app`.
- Document execution and signing are currently delegated to CRM routes via compatibility redirects.
- Legal workspace reads and contract actions are backend-owned; CRM remains the document artifact and signing execution owner.
- Ownership decision date: 2026-05-25. Keep document artifacts, templates, signing sessions, and signing callbacks in CRM until an explicit follow-up ADR changes that boundary.

## Current ownership

- App owner: `apps/legal-app` (`/legal` workspace surfaces).
- Execution owner: `apps/crm-tool` for document lifecycle, templates, obligations, and sign-off routes.
- Backend contract source for this app: `services/App-Shell/app-shell` (`/backend/legal`) for overview, status metadata, contract review, clause, obligation, and contract action acknowledgement.

## Detection

1. Confirm the legal surface is being visited under production mode (`releaseLevel: "production"` in `ClientRoot.tsx`).
2. Validate route policy and read model:
   - `/legal/contracts` should remain `session-required`, backend-owned, and fallback-disabled in current config.
   - `/legal/documents*` compatibility redirects should land on CRM (`/crm/documents*`).
3. When users report signing issues:
   - Re-check `GET /backend/legal` and `GET /backend/legal/status`.
   - Re-check `POST /backend/legal/contracts/actions` for Legal-side action acknowledgement.
   - Validate that service session/auth is still present on the request.
   - Verify contract handoff route remains intact (`/crm/documents`, `/crm/documents/*`).
4. Monitor `legal.navigation.viewed` and `legal.workspace.bootstrapped` to detect route-coverage shifts.

## Response playbook

1. If a legal route fails with unavailable data:
   - Confirm whether the issue is app-level (legal view model) or backend-level (`/backend/legal` health).
   - For immediate continuity, route users to CRM-compatible documents paths.
2. If execution links do not open correctly:
   - Confirm `legalCompatRedirects` in `apps/legal-app/src/app/route-contract.ts`.
   - Validate CRM route availability and any CRM-side auth/session changes.
3. If the issue is restricted to `/legal/contracts` backend content:
   - Keep CRM document routes available while Legal backend health is restored.
   - Log with service owners and attach the affected backend/session traces.

## Recovery and stabilization

1. Keep production UX on backend-owned Legal routes before returning to GA.
2. Keep development-only seed usage out of production runtime.
3. If CRM handoff is degraded, communicate to operators:
   - use CRM direct links for document execution,
   - avoid advancing legal workflow states that depend on signing callbacks from the legal app.
4. Re-run Wave 3 app smoke checks for:
   - `apps/legal-app/src/app/legal-route-smoke.test.ts`
   - `apps/legal-app/src/app/legal-api-contract.test.ts`
   - `apps/legal-app/src/app/route-contract.test.ts`
5. Revalidate `/backend/legal/status` plus `legal.route.*` telemetry after any config or route-policy change.

## Rollback

- Keep route visibility conservative if deployed staging smoke or Legal backend health fails.
- Preserve CRM handoff via compatibility redirects so document operations continue in a fallback-safe path.
