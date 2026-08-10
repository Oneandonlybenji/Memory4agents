---
description: Interview me for a new site, then build it from the starter template
argument-hint: [site-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, Skill(sites-design-system, copywriting, hallmark, sites-structured-data)
---

Build a new standalone site under `sites/` from the starter template at
`sites/_starter-template/`. Optional name: **$ARGUMENTS**.

## 1. Interview (ask before building)

Use `AskUserQuestion` to gather what you can't infer. Cover, at minimum:

1. **What is the site?** — product/business, one-line purpose, target visitor.
2. **What goes in it?** — which sections (hero is assumed; offer features,
   pricing, FAQ, about, testimonials, contact/CTA, etc.), the actual copy or
   bullet points for each, primary call-to-action + where it goes (link/email).
3. **Brand look** — primary color (hex or vibe), light/dark preference, any
   font preference, name + tagline.
4. **Routing** — production origin, and whether it's served under a path prefix
   (sets `base` in `astro.config.mjs`).

If `$ARGUMENTS` gave a name, confirm the folder slug; otherwise ask. Skip any
question the user already answered in their message.

## 2. Honor the conventions (read first)

- Invoke the **`sites-design-system`** skill — `/sites` CSS is **vendored into
  `public/`**; NEVER `@import` the repo design system (it 404s in prod →
  unstyled). Keep `<link>` order tokens → motion → styles.
- For headline/subhead/body copy, invoke **`copywriting`**.
- For a greenfield look that isn't generic AI-slop, invoke **`hallmark`**.
- For SEO/JSON-LD, invoke **`sites-structured-data`**.

## 3. Build

1. `cp -r "sites/_starter-template" "sites/<slug>"` (lowercase-kebab slug).
2. Edit `sites/<slug>/public/tokens.css` — set `--brand-h`/`--brand-s` or exact
   brand hexes on `--primary`/`--accent`. Verify dark mode still has AA contrast.
3. Edit `sites/<slug>/src/data/site.ts` — fill name, SEO, nav, hero, features,
   CTA, footer with the real copy. Add/remove `features.items` to match.
4. Add any new sections the user asked for as components under
   `src/components/`, fed from `site.ts`, rendered in `src/pages/index.astro`.
   Reuse existing classes in `styles.css`; add new styles there using semantic
   tokens only — no raw hex.
5. Set `site` (+ `base`) in `astro.config.mjs`; update `package.json` `name` and
   the dev/preview `--port` to a free port (this port is also the tunnel
   **origin** in step 7 — note it down); replace `public/assets/favicon.svg`.
6. Update `template.manifest.json` and the README header for the new site.

## 4. Attach it to a domain (optional — only if the user gave a hostname)

The app-shell already owns DNS/domain attachment via the Cloudflare tunnel; a
site is "attached" by registering it as a **tenant** and creating its DNS
record. Do NOT hand-write nginx/cloudflared configs.

1. Append one entry to `apps/app-shell-app/src/config/tenants.ts`
   `TENANT_REGISTRY` (the single source of truth — see its header comment):
   ```ts
   { hostname: "<their-domain.com>", origin: "http://127.0.0.1:<dev-port>", www: true },
   ```
   Use the dev/preview port from step 5 as the origin.
2. Regenerate the cloudflared ingress so the new hostname routes:
   ```bash
   bun run cf:tunnel:generate   # writes launch/cloudflared/wa-aas.yml
   bun run cf:tunnel:check      # confirm no drift
   ```
3. Create the DNS CNAME (hostname → tunnel). Either:
   - **UI:** App-Shell → Company Settings → DNS → **Managed Site DNS**, find the
     site, click provision; or
   - **API:** `POST /api/admin/cloudflare/site-domains` with `{ "siteHostname": "<their-domain.com>" }`.

   This calls Cloudflare's API and is **env-gated** — it only does real work when
   `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ZONE_ID`, `CLOUDFLARE_TUNNEL_ID` (and
   `CLOUDFLARE_ACCOUNT_ID`, `PUBLIC_APP_HOST`) are set. **You cannot verify the
   live DNS call locally without those secrets — say so; don't claim it's live.**
4. For a *customer-owned* domain (Cloudflare-for-SaaS custom hostname rather than
   a tunnel-routed tenant), use the existing custom-domain flow instead — see
   `sites/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md`.

## 5. Verify, then report

```bash
cd "sites/<slug>" && bun install && bun run check-types && bun run build
```

Confirm: builds clean, both light + dark render, `rg "@import" public` points
nowhere outside the root, every `var(--x)` in `styles.css` is defined in
`tokens.css`. Then report files created, the dev command
(`cd sites/<slug> && bun run dev`), and anything still needing real content
(images, legal copy).

Do not commit or deploy unless asked.
