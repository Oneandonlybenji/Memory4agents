# How to launch a site and attach it to a domain

End-to-end guide: scaffold a new standalone site, run it, attach it to a domain
from the App-Shell UI (no code edit, no redeploy), and — once — set up the
tunnel so UI-added domains route live.

There are three audiences here:

- **Part 1–2 (anyone):** create and run a site.
- **Part 3 (operator/admin):** attach a domain from the UI. Everyday flow.
- **Part 4 (operator, one-time):** switch the tunnel to remote-managed mode so
  Part 3 routes with zero redeploy.

Related: `sites/_starter-template/README.md` (template internals),
`apps/app-shell-app/platform-ops/scripts/deploy/README.md` (deploy runbook),
`.agents/Scrolls/architecture/adrs/adr-2026-06-22-self-service-tenant-domains-and-remote-tunnel.md`
(the decision), and `sites/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md`
(for *customer-owned* domains, a different path).

---

## Part 1 — Create the site

### Option A — guided (recommended)

In Claude Code, run the slash command and answer the questions (what the site
is, what sections/content, brand look, routing):

```
/new-site
```

It copies `sites/_starter-template/` to `sites/<your-slug>/`, fills in the brand
tokens and copy, and tells you the dev command. A portable copy of the same
interview lives in `sites/_starter-template/PROMPT.md`.

### Option B — by hand

```bash
cp -r "sites/_starter-template" "sites/my-site"
cd "sites/my-site"
bun install
```

Then edit:

1. `public/tokens.css` — set `--brand-h` / `--brand-s` (or drop in exact brand
   hexes on `--primary` / `--accent`). Dark mode derives automatically.
2. `src/data/site.ts` — name, SEO, nav, hero, features, CTA, footer copy.
3. `astro.config.mjs` — `site` (production origin) and `base` if served under a
   path prefix.
4. `public/assets/favicon.svg` — your mark.

> **Style rule:** never `@import` the repo design system. `public/` is the served
> web root, so a cross-repo import 404s in production and ships the site
> unstyled. Tokens are vendored in `public/` on purpose. (See the
> `sites-design-system` skill.)

---

## Part 2 — Run and build it

```bash
cd "sites/my-site"
bun run dev          # http://localhost:<port>  (starter default: 4399)
bun run check-types  # astro check
bun run build        # static output to dist/
```

Confirm both light and dark render and the build is clean. **Note the dev/preview
port** — it becomes the tunnel *origin* in Part 3.

---

## Part 3 — Attach the site to a domain (self-service, no code edit)

DNS and routing are owned by the App-Shell's Cloudflare tunnel. You attach a
domain by registering it as a tenant — **from the UI, no `tenants.ts` edit, no
redeploy.**

1. Open **App-Shell → Company Settings → DNS → "Managed Site DNS"**.
2. Under **Add a domain**, enter:
   - **Hostname** — e.g. `example.com`
   - **Origin URL** — `http://127.0.0.1:<port>` (the port from Part 2)
   - **www** — leave checked to also route `www.example.com`
3. Click **Add Domain**.

What happens: the shell persists the tenant to the database
(`local_ops.cloudflare_*`), creates the Cloudflare CNAME
(`example.com → <tunnel-id>.cfargotunnel.com`), and syncs tunnel routing. The
status message tells you which:

- **`Routing is live`** — the tunnel is in remote-managed mode (Part 4 done);
  the domain serves immediately.
- **`DNS is set; run cf:tunnel:generate …`** — the tunnel is in file-config mode;
  DNS + persistence are done, but to make it *route* an operator runs:
  ```bash
  bun run cf:tunnel:generate   # writes launch/cloudflared/wa-aas.yml
  bun run cf:tunnel:check      # confirm no drift
  ```
  then reloads cloudflared. (Do Part 4 once to remove this manual step.)

To remove a UI-added domain: select it and click **Remove Domain** (deletes the
tenant and its CNAME). Domains defined in `tenants.ts` are read-only here.

**Requirements for the DNS write to do real work** (env on the app-shell
backend): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ZONE_ID`, `CLOUDFLARE_TUNNEL_ID`
(+ `CLOUDFLARE_ACCOUNT_ID`, `PUBLIC_APP_HOST`). Without them the form reports
"Cloudflare is not configured."

**Customer-owned domains** (the customer points their own DNS at us via
Cloudflare for SaaS) use a different flow — see
`sites/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md`.

---

## Part 4 — One-time: make UI-added domains route with zero redeploy

By default the connectors serve the committed `launch/cloudflared/wa-aas.yml`, so
a UI-added domain needs `cf:tunnel:generate` + a reload before it routes. Switch
the HA connector pair to **remote-managed (token) mode** once and Part 3 routes
live every time.

> **Gates:** this is an operator action that needs Cloudflare secrets and prod
> access. It's also governed by ADR 2026-06-22 (accepted) and the standing
> requirement to record account/zone identity + a locked Terraform backend.
> A botched cutover can take every host offline (1033), so follow the order.

**Seed first, switch second** — seeding remote config while the file-config
connectors still serve is a safe no-op.

1. On the app-shell backend, set the CF env plus:
   ```bash
   CLOUDFLARE_REMOTE_TUNNEL_CONFIG_WRITES_ENABLED=true
   ```
   and restart the backend. (Example: `.../deploy/systemd/wa-aas-backend.env.example`.)

2. Seed and verify the remote ingress (connectors still file-config):
   ```bash
   curl -X POST https://<host>/api/admin/cloudflare/sync-core
   curl https://<host>/api/admin/cloudflare/status   # confirm every hostname is present
   ```

3. Bring up the token-mode connectors, confirm readiness, then stop the
   file-config pair:
   ```bash
   export CLOUDFLARE_TUNNEL_TOKEN=...   # Cloudflare Zero Trust → Tunnels
   docker compose -f launch/compose.yaml -f launch/compose.cloudflared-remote.yaml \
     --profile shell --profile edge-remote up -d cloudflared-remote-1 cloudflared-remote-2
   curl http://localhost:20000/ready && curl http://localhost:20001/ready
   docker compose -f launch/compose.yaml --profile edge stop cloudflared cloudflared-2
   ```
   (Single-connector alternative: `CLOUDFLARE_TUNNEL_TOKEN=... bun run tunnel:cloudflare`.)

4. Probe every public hostname. From now on, "Add a domain" returns
   `Routing is live`.

**Rollback:** stop `edge-remote`, `--profile edge up` the file-config pair. The
committed `wa-aas.yml` is unchanged, so it's always a safe fallback.

**Not touched:** `leadcaravan.com` keeps its own legacy connector
(`cloudflared-leadcaravan`); this cutover doesn't migrate it.

---

## Quick reference

| Task | Command / location |
| --- | --- |
| New site (guided) | `/new-site` |
| New site (manual) | `cp -r sites/_starter-template sites/<slug>` |
| Run a site | `cd sites/<slug> && bun run dev` |
| Attach a domain | App-Shell → Company Settings → DNS → Add a domain |
| Regenerate tunnel file | `bun run cf:tunnel:generate` |
| Check tunnel drift | `bun run cf:tunnel:check` |
| Seed remote ingress | `POST /api/admin/cloudflare/sync-core` |
| Tunnel status | `GET /api/admin/cloudflare/status` |
| Remote-mode connectors | `docker compose -f launch/compose.yaml -f launch/compose.cloudflared-remote.yaml --profile shell --profile edge-remote up -d` |

## Troubleshooting

- **"Cloudflare is not configured"** — backend missing `CLOUDFLARE_API_TOKEN` /
  `CLOUDFLARE_ZONE_ID` / `CLOUDFLARE_TUNNEL_ID`.
- **Add says `…is a Load Balancer / edge hostname`** — `edge.*` / SaaS-edge names
  are owned by the Load Balancer, not the tunnel (ADR 2026-06-14). Use a normal
  hostname.
- **DNS created but the site 404s / 1033s** — routing not applied. File-config:
  run `cf:tunnel:generate` + reload. Remote-managed: re-run `sync-core` and check
  `/status`.
- **Site renders unstyled in production** — a cross-repo `@import` escaped
  `public/`. Vendor the tokens into the site's `public/` instead.
