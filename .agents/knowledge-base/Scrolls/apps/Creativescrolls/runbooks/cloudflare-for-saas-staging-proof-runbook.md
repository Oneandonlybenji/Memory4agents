# Cloudflare for SaaS — Landing-Page Custom-Domain Staging Proof

**Owner:** Creative App / platform-ops
**Updated:** 2026-06-08
**Purpose:** Stand up real Cloudflare-for-SaaS custom-domain publishing for creative landing pages and run an end-to-end DNS + SSL proof on a test domain. This is the last `[blocked]` item before the landing-page builder can launch.

## How the code works (so the steps below make sense)

The plumbing is already complete in source — this runbook only supplies credentials + DNS and verifies. Path:

- **Provision** (when a user adds a domain to a landing page): `CreativeCloudflareForSaasService.provision()` → `CloudflareForSaasGateway.createCustomHostname()` → `POST https://api.cloudflare.com/client/v4/zones/{ZONE_ID}/custom_hostnames`. (`services/chat/chat-gateway/.../creative/CreativeCloudflareForSaasService.kt`, gateway in `services/App-Shell/.../companysettings/CloudflareForSaasGateway.kt`.)
- **Poll** (verify button): `refresh()` → `GET .../custom_hostnames/{id}`. Domain flips to `verified` only when Cloudflare reports `hostname status = active` **and** `ssl status = active`.
- **Serve**: published page is read by hostname from the `creative_landing_page_projects` table — `FrontEndPreviewRepository.findPublishedCreativeLandingPageByCustomHostname()` (`services/App-Shell/.../frontend/FrontEndPreviewRepository.kt:293`) — gated on `publishState.status='published'` + domain `cloudflareHostnameStatus='active'` + `cloudflareSslStatus='active'`. Then Next middleware (`apps/app-shell-next/src/app/proxy.ts`) rewrites the custom host to `apps/customer-success/Active/wa-aas/src/app/(publishing)/custom-hostname/page.tsx`, which renders via `CreativeLandingPageRenderer`.

**Config keys** (chat-gateway `application.yml:337` ← env): `cloudflare.saas.{enabled,api-token,zone-id,zone-name,customer-cname-target,default-validation-method,custom-origin-server,certificate-authority}`. The `cloudflare-api` HTTP client base URL is already set (`application.yml:56`).

> **Prerequisite — shared database.** chat-gateway *writes* and App-Shell *reads* `creative_landing_page_projects`. In staging both must point at the **same** Postgres (`chatapp.datasource.*`), or published pages 404. Confirm before testing.

---

## Part A — Platform operator one-time setup (Cloudflare dashboard)

You need a Cloudflare account with the **platform zone** (e.g. `wa-aas.com`) added and DNS active.

1. **Get the Zone ID.** Dashboard → select the `wa-aas.com` zone → Overview → right rail "API" → copy **Zone ID**. → `CLOUDFLARE_ZONE_ID`.

2. **Create a scoped API token.** My Profile → API Tokens → Create Token → Custom token:
   - Permissions: **Zone › SSL and Certificates › Edit** (this group authorizes Custom Hostnames / Cloudflare for SaaS), and **Zone › Zone › Read**.
   - Zone Resources: Include → Specific zone → `wa-aas.com`.
   - Create, copy the token → `CLOUDFLARE_API_TOKEN`. (Verify a 403 isn't returned later — that means the SSL/Certificates:Edit scope is missing.)

3. **Enable Cloudflare for SaaS + set the fallback origin.** Zone → SSL/TLS → Custom Hostnames:
   - Set the **Fallback Origin** to the host that actually serves the customer-success `wa-aas` Next app at the edge (e.g. `edge.wa-aas.com`). This hostname must exist as a **proxied** (orange-cloud) DNS record in the zone pointing at the app's real origin, and must reach `active` before custom hostnames will serve. → `CLOUDFLARE_SAAS_CUSTOM_ORIGIN_SERVER`.
   - Decide the **CNAME target** customers will point their domains at — typically the same fallback-origin hostname. → `CLOUDFLARE_SAAS_CNAME_TARGET`.

4. **Set backend env** (in the real env file derived from `apps/app-shell-next/platform-ops/scripts/deploy/systemd/wa-aas-backend.env.example`):
   ```
   CLOUDFLARE_SAAS_ENABLED=true
   CLOUDFLARE_API_TOKEN=<token from step 2>
   CLOUDFLARE_ZONE_ID=<zone id from step 1>
   CLOUDFLARE_ZONE_NAME=wa-aas.com
   CLOUDFLARE_SAAS_CNAME_TARGET=edge.wa-aas.com
   CLOUDFLARE_SAAS_CUSTOM_ORIGIN_SERVER=edge.wa-aas.com
   CLOUDFLARE_SAAS_VALIDATION_METHOD=txt
   CLOUDFLARE_SAAS_CERTIFICATE_AUTHORITY=google
   ```
   `isConfigured()` requires `enabled + api-token + zone-id` all non-blank.

5. **Restart the backend** so Micronaut picks up the env. Sanity-check it's live (no "Cloudflare for SaaS is not configured" on publish).

## Part B — Per-page DNS + SSL proof (in the app)

Use a **test subdomain you control that is NOT inside `wa-aas.com`** — e.g. `lp-test.<your-domain>`. The code rejects platform-zone hostnames.

1. Open the builder (`/creative/landing-pages/builder`), create a page, add visible content, **Save**.
2. **Publish dropdown → add custom domain** → enter `lp-test.<your-domain>`. This provisions the Cloudflare custom hostname; the domain shows **pending** with:
   - an ownership **TXT** record (`_cf-custom-hostname.lp-test.<your-domain>` → value),
   - a **CNAME** target (`dnsTarget`, = your `CLOUDFLARE_SAAS_CNAME_TARGET`),
   - SSL **DCV** records (TXT/CNAME) under `sslValidationRecords`.
3. At your DNS provider for `<your-domain>`, add:
   - `CNAME  lp-test  →  edge.wa-aas.com` (the CNAME target),
   - the **ownership TXT** exactly as shown,
   - any **SSL DCV** TXT/CNAME records shown.
4. Back in the app, click **Verify / refresh**. Poll until the domain reads **verified** (Cloudflare `hostname=active` AND `ssl=active`). DNS + cert issuance can take minutes; watch `verificationStatusMessage` / `sslValidationErrors`.
5. **Publish** the page to `lp-test.<your-domain>`. `publishState.status` → `published`, domain status → `published`.
6. Open `https://lp-test.<your-domain>` in a browser → confirm the rendered landing page (valid cert, your content). This proves producer→serve end-to-end.
7. **Unpublish** → reload the URL → confirm the fallback/unavailable page. Re-publish to confirm recovery.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| "Cloudflare for SaaS is not configured" on publish | `enabled`/`api-token`/`zone-id` not all set, or backend not restarted. |
| 403 from Cloudflare on add-domain | API token missing **SSL and Certificates › Edit** on the zone. |
| "Custom hostname cannot be inside the platform-owned zone" | Don't use a `*.wa-aas.com` host; use a domain you control. |
| Domain stuck **pending** | DNS not propagated, or ownership TXT / DCV record mismatch. Re-check exact name+value; wait and re-verify. |
| Verified but page 404s | Fallback origin not `active`, or App-Shell/chat-gateway not on the same Postgres (see prerequisite). |
| Page serves but cert warning | SSL still issuing — wait for `ssl=active` before sharing the URL. |

## Exit criteria (then flip the launch gate)

- [ ] Test domain reaches `verified` (hostname+SSL active) and serves the published page over HTTPS.
- [ ] Unpublish → fallback; re-publish → recovers.
- [ ] Shared-Postgres confirmed across both runtimes.
- [ ] Flip `services/App-Shell/platform/app-registry/apps.yml` `id: creative` → `enabled: true` (flag `creative.enabled`) and promote landing-pages routes out of `alphaReadiness: "preview"` in `apps/creative-app/src/app/route-registry.ts`.
