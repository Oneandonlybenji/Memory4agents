# Client DNS Onboarding Runbook

Scope: customer landing-page hostnames served through the existing Cloudflare for SaaS custom-hostname flow.

## Phases

1. Subdomain onboarding is the default.
   - Customer points `app.client.com` or `go.client.com` to `CLOUDFLARE_SAAS_CNAME_TARGET`.
   - App-Shell provisions the Cloudflare custom hostname and shows ownership / SSL validation records.
   - App-Shell binds the verified hostname to one published front-end preview.
2. Apex onboarding is gated.
   - Require the apex/full-DNS checklist before provisioning.
   - Customer uses ALIAS, ANAME, flattened CNAME, or Cloudflare CNAME flattening to target the same SaaS hostname.
3. Full DNS delegation is managed service only.
   - Do not automate nameserver delegation in v1.
   - Use a separate zone-import, MX-preservation, SPF/DKIM/DMARC-preservation, and approval runbook.

## Activation

1. Confirm `company_custom_domains.status = active` and `ssl_status = active`.
2. Confirm `purpose = landing_page`.
3. Bind `front_end_preview_id` or `share_token` to a published preview.
4. Verify the public hostname returns the preview through `/backend/front-end/public/custom-domain`.

Unmapped or unverified hostnames must render the setup-pending page, not the WA-AAS homepage.
