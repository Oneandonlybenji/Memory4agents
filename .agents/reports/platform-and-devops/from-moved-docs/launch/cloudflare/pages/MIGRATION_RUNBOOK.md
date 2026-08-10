# Brand Sites — Tunnel → Cloudflare Pages Migration Runbook

Move `oneandonlybenji.com`, `bookwithbenji.com`, and `leadcaravan.com` off the
Cloudflare Tunnel onto Cloudflare Pages, removing them from the connector's
failure domain.

All **[GATED]** steps require live Cloudflare credentials and must be performed
by a human operator.  Do not automate these until the account identity is
confirmed.

Current status as of 2026-06-14: this is a migration runbook, not a completed
cutover record. `oneandonlybenji.com`, `bookwithbenji.com`, and
`yoursolarinfo.com` remain tunnel-served by `launch/cloudflared/wa-aas.yml`;
`leadcaravan.com` has Pages config prepared but still requires live DNS/HTTP and
inquiry-form proof before any dedicated recovery tunnel can be retired.

---

## Pre-flight requirements

Before starting any site:

- [ ] You have a Cloudflare API token with:
  - **Pages: Edit** on the target account
  - **DNS: Edit** on the relevant zone
- [ ] Wrangler CLI is authenticated: `npx wrangler whoami`
- [ ] The tunnel connector is healthy: `docker compose -f launch/compose.yaml ps cloudflared`
- [ ] DNS for all domains is currently proxied through Cloudflare (orange-cloud)

---

## Site 1: oneandonlybenji.com

**Source:** `apps/customer-success-app/Active/oneandonlybenji`
**Framework:** Plain static HTML — no build step.
**Current origin:** `http://oneandonlybenji:80` in `wa-aas.yml` (tenant registry
origin `http://127.0.0.1:4173`).

### Steps

1. **[GATED] Create the Pages project.**

   ```bash
   npx wrangler pages project create oneandonlybenji
   ```

   Or use the Cloudflare Dashboard: **Workers & Pages → Create → Pages → Connect to Git**
   (or Direct Upload).

2. **[GATED] Deploy the site.**

   ```bash
   npx wrangler pages deploy apps/customer-success-app/Active/oneandonlybenji \
     --project-name oneandonlybenji \
     --branch main
   ```

3. **[GATED] Attach custom domains.**

   In the Dashboard: **Pages → oneandonlybenji → Custom domains → Add domain**
   - Add `oneandonlybenji.com`
   - Add `www.oneandonlybenji.com`

   Or via CLI:
   ```bash
   npx wrangler pages domain add oneandonlybenji oneandonlybenji.com
   npx wrangler pages domain add oneandonlybenji www.oneandonlybenji.com
   ```

   Cloudflare will automatically update the DNS records for proxied (orange-cloud)
   domains — no manual CNAME change required if the zone is already in Cloudflare.

4. **Smoke-test the Pages deployment** (preview URL before DNS cut-over).

   - Open the `*.pages.dev` preview URL shown after deploy.
   - Check: homepage loads, `/contact/`, `/projects/`, `/point-of-view/`, social image.
   - Run: `node apps/customer-success-app/Active/oneandonlybenji/check-launch.mjs`
     (point it at the preview URL if it supports `--url` override, or test manually).

5. **[GATED] Cut DNS.**

   If the domain is in Cloudflare DNS, attaching the custom domain in step 3
   automatically re-points the record.  Verify the record changed:

   ```bash
   dig oneandonlybenji.com CNAME +short
   # expected: <pages-project>.pages.dev  (or the Pages CNAME target)
   ```

6. **Verify post-cut.**

   ```bash
   node apps/customer-success-app/Active/oneandonlybenji/check-launch.mjs
   ```
   Wait for `LAUNCH_RUNTIME_CHECK_REPORT.md` to show all checks green.

7. **[GATED] Remove from tunnel/registry (post-verification only).**

   See [Entries to remove](#entries-to-remove) below.

### Rollback

If the Pages deployment is broken after DNS cut-over:
1. In the Cloudflare Dashboard, remove the custom domain from the Pages project.
2. Re-add a CNAME record pointing to the previous origin (the tunnel CNAME:
   `008f829b-7d67-4192-a904-9bb30328bfb7.cfargotunnel.com`).
3. Restore the tunnel ingress entry if it was already removed.

---

## Site 2: bookwithbenji.com

**Source:** `apps/customer-success-app/Active/bookwithbenji`
**Framework:** Astro (static) — build required.
**Current origin:** `http://bookwithbenji:80` in `wa-aas.yml` (tenant registry
origin `http://127.0.0.1:4174`).

### Steps

1. **Build the site locally to verify it builds clean.**

   ```bash
   cd apps/customer-success-app/Active/bookwithbenji
   bun run build
   # Inspect dist/ — should contain index.html, booking.html, robots.txt, sitemap.xml
   ```

2. **[GATED] Create the Pages project.**

   ```bash
   npx wrangler pages project create bookwithbenji
   ```

3. **[GATED] Deploy the built output.**

   ```bash
   # From repo root (after building):
   npx wrangler pages deploy apps/customer-success-app/Active/bookwithbenji/dist \
     --project-name bookwithbenji \
     --branch main
   ```

   For Git-connected deployments, set in the Dashboard:
   - Root directory: `apps/customer-success-app/Active/bookwithbenji`
   - Build command: `bun run build`
   - Output directory: `dist`

4. **[GATED] Attach custom domains.**

   ```bash
   npx wrangler pages domain add bookwithbenji bookwithbenji.com
   npx wrangler pages domain add bookwithbenji www.bookwithbenji.com
   ```

5. **Smoke-test the preview deployment.**

   - Open the `*.pages.dev` preview URL.
   - Navigate to `/`, `/booking.html` — verify CTA links and redirect behavior.
   - Check `site-config.js` has the real `bookingUrl` (not a placeholder).

6. **[GATED] Cut DNS** (same as site 1, step 5).

7. **Verify post-cut** — navigate to `https://bookwithbenji.com` and confirm the
   booking CTA works end-to-end.

8. **[GATED] Remove from tunnel/registry (post-verification only).**

   See [Entries to remove](#entries-to-remove) below.

### Rollback

Same as site 1: remove custom domain from Pages project and restore CNAME to
`008f829b-7d67-4192-a904-9bb30328bfb7.cfargotunnel.com`.

---

## Site 3: leadcaravan.com (critical — has API dependency)

**Source:** `apps/customer-success-app/Active/leadcarvan`
**Framework:** Plain static HTML + `_worker.js` inquiry proxy.
**Current origin:** app-shell platform route in `wa-aas.yml`; the legacy
leadcarvan marketing recovery path may still use dedicated tunnel
`be9ca09b-cb9a-45b0-a9d5-63d2fb199652` until public proof shows the Pages or
app-shell path is canonical.

> **Warning:** This site has a backend dependency.  The contact form POSTs to
> `/backend/front-end/public/lead-carvan/inquiries` which must reach the
> app-shell gateway.  The `_worker.js` in `launch/cloudflare/pages/leadcarvan/`
> handles the proxy; it must be present in the deploy directory.

### Pre-requisite: copy `_worker.js` into the source directory

The Pages advanced-mode worker must be at the root of the deployed directory.
Before deploying, copy it into the source:

```bash
cp launch/cloudflare/pages/leadcarvan/_worker.js \
   apps/customer-success-app/Active/leadcarvan/_worker.js
```

> Note: this file is intentionally kept in `launch/cloudflare/pages/leadcarvan/`
> (owned by this workstream) and NOT checked into the source dir yet.  Copy it
> in as part of the deploy prep so the source dir remains clean until the
> cutover is confirmed.  Once confirmed, commit it to the source dir.

### Steps

1. **Verify the app-shell gateway is publicly reachable.**

   ```bash
   curl -s -o /dev/null -w "%{http_code}" \
     https://wa-aas.com/backend/front-end/public/lead-carvan/inquiries
   # Expect 405 (Method Not Allowed for GET) or 200, NOT 000/502/503.
   ```

   If the gateway is not reachable, do NOT proceed — the proxy worker has
   nowhere to forward to.

2. **[GATED] Set the `GATEWAY_ORIGIN` secret.**

   ```bash
   npx wrangler pages secret put GATEWAY_ORIGIN --project-name leadcarvan
   # Enter value: https://wa-aas.com
   ```

3. **[GATED] Create the Pages project.**

   ```bash
   npx wrangler pages project create leadcarvan
   ```

4. **Prepare the deploy directory.**

   ```bash
   cp launch/cloudflare/pages/leadcarvan/_worker.js \
      apps/customer-success-app/Active/leadcarvan/_worker.js
   ```

5. **[GATED] Deploy the site.**

   ```bash
   npx wrangler pages deploy apps/customer-success-app/Active/leadcarvan \
     --project-name leadcarvan \
     --branch main
   ```

6. **[GATED] Attach custom domains.**

   ```bash
   npx wrangler pages domain add leadcarvan leadcaravan.com
   npx wrangler pages domain add leadcarvan www.leadcaravan.com
   ```

7. **Smoke-test on the preview URL.**

   - Open the `*.pages.dev` preview URL.
   - Navigate to `/` and `/contact`.
   - Submit a test inquiry — verify it reaches the gateway and is rejected/accepted
     per the backend contract (not a 502/503).
   - Verify `CF-Connecting-IP` reaches the gateway (check gateway rate-limiter logs).
   - Verify `.md` files (README.md, LAUNCH.md) return 404 (not exposed).

8. **[GATED] Set up apex → www redirect.**

   In the Cloudflare Dashboard:
   - **Bulk Redirects → Create** (or Page Rules):
   - Source: `https://leadcaravan.com/*`
   - Target: `https://www.leadcaravan.com/$1`
   - Type: 301, Preserve query string

9. **[GATED] Cut DNS** (attach custom domains in step 6 handles this if the
   zone is already in Cloudflare).

10. **End-to-end verification.**

    - Submit a real test inquiry from `https://www.leadcaravan.com/contact`.
    - Confirm submission arrives in the gateway logs.
    - Confirm the honeybot field (`companyWebsite`) rejection works.

11. **[GATED] Retire the dedicated leadcarvan tunnel (post-verification only).**

    See [Entries to remove](#entries-to-remove) below.

### Rollback

1. Remove the custom domains from the Pages project.
2. Restore CNAME records to `be9ca09b-cb9a-45b0-a9d5-63d2fb199652.cfargotunnel.com`.
3. Restart the `leadcarvan-cloudflared` container:
   ```bash
   docker run -d --name leadcarvan-cloudflared --network host --restart unless-stopped \
     -v /home/benjamin/.cloudflared/be9ca09b-cb9a-45b0-a9d5-63d2fb199652.json:/etc/cloudflared/creds.json:ro \
     -v "$PWD/apps/customer-success-app/Active/.deploy/leadcarvan-cloudflared-config.yml:/etc/cloudflared/config.yml:ro" \
     cloudflare/cloudflared:2026.5.2 \
     tunnel --no-autoupdate --config /etc/cloudflared/config.yml run
   ```

---

## Entries to remove after each site is verified on Pages

> **Do NOT edit these files yourself** — they are owned by Workstream B (tunnel
> registry) and Workstream A (tenant registry).  File a handoff to those
> agents with this list after each site passes end-to-end verification.

### After oneandonlybenji.com is verified

**Tenant registry and generated tunnel config**:
- Remove the `oneandonlybenji.com` entry from `apps/app-shell-app/src/config/tenants.ts`.
- Run `bun run cf:tunnel:generate`.
- Verify `oneandonlybenji.com` and `www.oneandonlybenji.com` are absent from
  `launch/cloudflared/wa-aas.yml` only after Pages live proof is recorded.

### After bookwithbenji.com is verified

**Tenant registry and generated tunnel config**:
- Remove the `bookwithbenji.com` entry from `apps/app-shell-app/src/config/tenants.ts`.
- Run `bun run cf:tunnel:generate`.
- Verify `bookwithbenji.com` and `www.bookwithbenji.com` are absent from
  `launch/cloudflared/wa-aas.yml` only after Pages live proof is recorded.

### After leadcaravan.com is verified

**Dedicated leadcarvan tunnel** (owned by the operator who provisioned it):
- Stop and remove the `leadcarvan-cloudflared` container.
- Archive or delete `apps/customer-success-app/Active/.deploy/leadcarvan-cloudflared-config.yml`.
- Revoke the tunnel credential at `/home/benjamin/.cloudflared/be9ca09b-cb9a-45b0-a9d5-63d2fb199652.json`.
- Delete the tunnel from the Cloudflare Dashboard:
  **Zero Trust → Networks → Tunnels → be9ca09b-cb9a-45b0-a9d5-63d2fb199652 → Delete**.

**Tunnel ingress in `launch/cloudflared/wa-aas.yml`**:
- If Pages becomes canonical for `leadcaravan.com`, remove
  `leadcaravan.com` and `www.leadcaravan.com` from the generated core hostnames
  only after app-shell platform routing no longer depends on those hostnames.
  That is a separate platform-domain decision, not an automatic Pages cleanup.

**Tenant registry**:
- `leadcaravan.com` is the platform public host, not a tenant registry entry.
  Do not remove tenant entries for it unless that source changes.

---

## Migration order recommendation

Migrate in this order to reduce risk:

1. **oneandonlybenji.com** — simplest (pure static, no API calls).
2. **bookwithbenji.com** — simple (Astro build, no API calls).
3. **leadcaravan.com** — last (API proxy dependency; requires gateway to be publicly reachable; dedicated tunnel to retire).

---

## Verification summary checklist

### oneandonlybenji.com
- [ ] Pages project created and deployed
- [ ] Custom domains attached (`oneandonlybenji.com`, `www.oneandonlybenji.com`)
- [ ] `check-launch.mjs` passes on the live domain
- [ ] Social preview image loads (`/assets/social-preview.jpg`)
- [ ] `oneandonlybenji.com` tenant entry removed and `wa-aas.yml` regenerated

### bookwithbenji.com
- [ ] Pages project created and deployed (Astro build clean)
- [ ] Custom domains attached (`bookwithbenji.com`, `www.bookwithbenji.com`)
- [ ] Booking CTA navigates to the real booking provider URL
- [ ] `bookwithbenji.com` tenant entry removed and `wa-aas.yml` regenerated

### leadcaravan.com
- [ ] Gateway publicly reachable before deploy
- [ ] `GATEWAY_ORIGIN` secret set
- [ ] `_worker.js` present in deploy directory
- [ ] Pages project created and deployed
- [ ] Custom domains attached (`leadcaravan.com`, `www.leadcaravan.com`)
- [ ] Apex → www redirect configured
- [ ] Inquiry form submission verified end-to-end
- [ ] Honeypot rejection verified
- [ ] Dedicated tunnel `be9ca09b` retired
- [ ] Dedicated leadcarvan recovery artifacts removed only after live Pages proof
