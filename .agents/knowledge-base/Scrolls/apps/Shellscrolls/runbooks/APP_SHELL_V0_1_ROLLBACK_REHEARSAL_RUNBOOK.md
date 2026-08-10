# App Shell v0.1 Rollback Rehearsal Runbook

Last reviewed: 2026-06-04

Scope: controlled first-user rollback paths for App Shell v0.1. Capture build SHA, environment, operator, command output, request IDs, and support lookup state for every rehearsal.

## shell-deploy

Trigger: App Shell deploy causes auth, onboarding, launchpad, profile, team, registry, or workspace route regression.

Rehearsal command:

```sh
bun run deploy:linode --app-shell-next --dry-run --local-jar
```

Evidence required: identify the previous shell artifact or commit, rerun `bun run shell:healthcheck`, rerun `bun run quality:app-shell-data --json`, and capture the affected route request IDs.

## backend-deploy

Trigger: backend deploy causes `/backend/session/check`, `/backend/profile`, `/backend/app-domains`, billing, entitlement, or visible app data regression.

Rehearsal command:

```sh
bun run deploy:linode --backend --dry-run --local-jar --skip-remote-build
```

Evidence required: identify the previous backend JAR or commit, prove backend health, rerun shell-path session/profile/app-domain probes, and capture backend 5xx or app proxy event IDs.

## routing-proxy-config

Trigger: App Shell proxy, Caddy, Cloudflare, rewrite, app registry, or feature-flag config sends users to the wrong surface.

Rehearsal command:

```sh
bun run quality:app-shell-data --json
```

Evidence required: capture route-contract and registry diffs, rerun direct URL denial coverage, rerun selected route probes from the integrated shell base URL, and preserve proxy alert query parameters or platform-event IDs.

## bad-entitlement-state

Trigger: checkout, provider webhook, manual grant, billing state, or app registry drift grants or denies first-user access incorrectly.

Rehearsal command:

```sh
bun test apps/app-shell-next/src/app/proxy.test.ts
```

Evidence required: capture `/backend/organization-admin/support-lookup` output for the impacted user, restore the intended entitlement source, rerun allowed and denied route probes, and preserve `shell.entitlement.denied` or `shell.direct_url.denied` event IDs.

## Support Snapshot

Before and after rollback, support should capture the read-only lookup fields exposed by `/backend/organization-admin/support-lookup`: user ID, email, organization ID/name, workspace ID/name, plan tier, access status, entitlement state, onboarding status, onboarding workspace, last activation event type/action/time, payment customer reference, and subscription reference.

## Proxy Alert Triage

`proxyAlert=no_session`: confirm the browser has a valid shell session cookie, verify the login redirect preserves `returnTo`, and capture the denied route plus user/browser details.

`proxyAlert=session_check_failed`: treat as backend unavailable until proven otherwise. Check `/backend/session/check`, backend health, shell proxy rewrites, and `shell.backend.unavailable` or `shell.session_check.failed` events.

`proxyAlert=session_check_rejected`: treat as auth/session rejection. Check session expiry, active organization/workspace context, entitlement state, and direct URL denial events before asking the user to retry.
