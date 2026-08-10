<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Cloudflare For SaaS Client DNS Onboarding Checklist

Use this checklist when onboarding a customer hostname from the Customer Success Active workspace into
the App-Shell custom-domain flow.

## Preflight

- [ ] Confirm the client has an active organization/workspace in App-Shell.
- [ ] Confirm the landing page is published and has a stable preview URL in the Front-End studio.
- [ ] Confirm the domain target is `app.<client-domain>` or `go.<client-domain>` by default (subdomain first).
- [ ] Confirm customer DNS can be pointed to the SaaS hostname (`CLOUDFLARE_SAAS_CNAME_TARGET` for subdomains, or supported apex alias path).
- [ ] Confirm no existing conflicting DNS record already points to another host.

## App-Shell onboarding steps

- [ ] Open **Company Settings → Landing Page Domains**.
- [ ] In **Customer Hostname**, enter one hostname at a time (for example `app.client.com`).
- [ ] Set DNS scope to `subdomain` (default).
- [ ] Set validation method to `txt` (unless client DNS policy requires HTTP token).
- [ ] Click **Provision Domain**.
- [ ] Save the returned `hostname`.
- [ ] Save the returned `id`.
- [ ] Save the returned `cnameTarget` and DNS `records`.
- [ ] If using an apex domain, confirm client is using an `ALIAS`/`ANAME`/flattened CNAME pattern.
- [ ] If using an apex domain, check **Apex preflight completed** before provisioning.
- [ ] If using an apex domain, use a separate full-DNS preflight and rollback checklist.

## DNS provisioning

- [ ] Ask customer DNS admin to add the required CNAME target from `Customer DNS target`.
- [ ] Ask customer DNS admin to add any generated TXT/ownership records from `DNS Instructions`.
- [ ] Ask customer DNS admin to add any required SSL validation record from `SSL Validation Records`.
- [ ] Keep DNS records in place until activation reaches stable pass.
- [ ] Confirm DNS propagation: hostname resolves to the expected Cloudflare target.
- [ ] Confirm App-Shell still shows the new domain under persisted domains.

## Bind landing page preview

- [ ] In App-Shell, select the newly provisioned hostname from persisted domains.
- [ ] Load published landing pages list.
- [ ] Choose the correct published preview.
- [ ] Click **Bind Published Landing Page**.
- [ ] Confirm the domain is still listed as persisted.
- [ ] Confirm binding shows selected preview ID/share token.

## Validation

- [ ] Refresh custom-domain status and wait for `status = active`.
- [ ] Refresh custom-domain status and wait for `ssl_status = active`.
- [ ] Confirm `frontEndPreviewId` is set for the custom domain.
- [ ] Verify `https://app.client.com` serves the published preview.
- [ ] Verify browser/network check returns only active/verified custom-hostname behavior.
- [ ] Confirm `/backend/front-end/public/custom-domain?hostname=app.client.com` resolves to the expected published preview (not setup-pending).
- [ ] Confirm no unresolved validation errors are shown in App-Shell.

## Security and handoff

- [ ] Keep `CLOUDFLARED_*` and token files out of git.
- [ ] Add rollback note in the client handoff: how to remove/replace DNS records if onboarding must be reverted.
- [ ] Add rollback note in the client handoff: what to do if records fail validation repeatedly.
- [ ] Archive onboarding evidence with an App-Shell domain status screenshot.
- [ ] Archive onboarding evidence with DNS change proof from DNS provider.

## API path (optional / scripted onboarding)

- Provision domain call: `POST /backend/company-settings/custom-domains`.
- Provision payload should include `hostname`, `validationMethod: txt`, `dnsScope: subdomain | apex`, `purpose: landing_page`.
- For apex domains include `apexPreflightAccepted: true`.
- Bind landing page call: `POST /backend/company-settings/custom-domains/{customHostnameId}/landing-page`.
- Bind payload should include `frontEndPreviewId` or `shareToken`.
- List and inspect domains with `GET /backend/company-settings/custom-domains`.
- Refresh a domain with `GET /backend/company-settings/custom-domains/{customHostnameId}`.
- Unmapped or unverified hostnames should render setup-pending, not the default App-Shell homepage.
