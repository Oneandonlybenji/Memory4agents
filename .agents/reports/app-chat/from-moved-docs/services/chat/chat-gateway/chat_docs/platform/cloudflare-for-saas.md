# Cloudflare For SaaS

This repo can now accept first-party app traffic on arbitrary custom hostnames behind Cloudflare for SaaS.

The main changes already in code are:

- Next.js request-origin handling now trusts `X-Forwarded-Host` and `X-Forwarded-Proto` before deriving absolute URLs.
- Browser mutation protection now accepts the current request origin instead of only a fixed allowlist.
- Micronaut CSRF checks now accept the current forwarded request origin in addition to the configured static origin list.
- Launchpad production workspace links now stay on the current host by using relative paths instead of forcing `https://wa-aas.com`.

## Cloudflare side

1. Add the platform zone to Cloudflare and enable Cloudflare for SaaS.
2. Create a proxied fallback origin in the zone.
3. Point the fallback origin at the app-shell entrypoint that currently fronts `apps/app-shell-app`.
4. Create custom hostnames per customer using the Custom Hostnames API or dashboard.
5. Have each customer point their hostname at the Cloudflare-provided target.

Relevant Cloudflare docs:

- Getting started:
  `https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/start/getting-started/`
- Connection details:
  `https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/reference/connection-details/`
- Custom metadata:
  `https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/domain-support/custom-metadata/`
- Delegated DCV:
  `https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/security/certificate-management/issue-and-validate/validate-certificates/delegated-dcv/`

Linode deployment reference:

- [linode-cloudflare-for-saas.md](/home/benjamin/workspace/WA-AAS/docs/platform/linode-cloudflare-for-saas.md)

## Recommended hostname model

Use one platform hostname as the Cloudflare fallback origin, for example:

```text
edge.wa-aas.com
```

Then onboard customer hostnames such as:

```text
app.customer.com
portal.customer.com
go.customer.com
```

Cloudflare forwards the original `Host` header by default, so the app will continue to see `app.customer.com` instead of `edge.wa-aas.com`.
Use subdomains first for landing-page production aliases. Apex domains require the separate preflight and rollback checklist before activation.

## Suggested API flow

The backend scaffold in this repo now exposes:

- `GET /backend/company-settings/custom-domains`
- `POST /backend/company-settings/custom-domains`
- `GET /backend/company-settings/custom-domains/{customHostnameId}`
- `POST /backend/company-settings/custom-domains/{customHostnameId}/landing-page`
- `GET /backend/front-end/public/custom-domain?hostname={hostname}`

`GET` lists persisted custom hostnames for the active organization and refreshes their Cloudflare state when the Cloudflare SaaS integration is configured.
`POST` provisions a Cloudflare custom hostname using the active organization and workspace context, stores those IDs in Cloudflare `custom_metadata`, and returns generated DNS instructions.
`GET` polls Cloudflare for the current activation / DCV state and rejects records that do not belong to the active organization.
The landing-page binding route maps one verified custom hostname to one published front-end preview. The public custom-domain lookup serves only active, verified hostname bindings to published previews.

Create a custom hostname:

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/custom_hostnames" \
  --request POST \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --json '{
    "hostname": "app.customer.com",
    "ssl": {
      "method": "txt",
      "type": "dv"
    }
  }'
```

Fetch validation details after creation:

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/custom_hostnames/$CUSTOM_HOSTNAME_ID" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

If you want per-customer routing metadata later, store it on the custom hostname:

```json
{
  "custom_metadata": {
    "tenant_id": "org_123",
    "workspace_id": "ws_456",
    "plan": "pro"
  }
}
```

## App-specific caveats

- `PUBLIC_APP_ORIGIN` is still used in some platform-owned flows and defaults to `https://wa-aas.com`.
- Outbound/legal/support copy still references `wa-aas.com` and `@wa-aas.com`.
- `NEXT_PUBLIC_WHOP_REDIRECT_URL` remains platform-domain driven.
- Apex customer domains require the client DNS risk checklist, provider-supported flattening, lowered TTL, an explicit rollback record, and a documented `www` behavior before activation.

## Recommended next steps

1. Stand up a dedicated fallback hostname such as `edge.wa-aas.com`.
2. Decide whether customer domains should only brand the app shell or also drive auth emails, checkout return URLs, and plugin manifests.
3. Add delete / rotate flows for retired custom hostnames.
4. Add background reconciliation if you want Cloudflare status updates without a UI page load.
