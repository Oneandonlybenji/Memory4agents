# Cloudflare Security Audit Checklist

**Applies to zones:** wa-aas.com, yoursolarinfo.com, oneandonlybenji.com,
bookwithbenji.com, leadcarvan.com

**How to use this document:**
1. Run `bash launch/cloudflare/scripts/cf-audit.sh` to pull current zone settings.
2. Open the Cloudflare dashboard for each zone listed below.
3. Work through each item. Tick it off and note the date when confirmed good.
4. Items marked **[IaC]** are already codified in `launch/env/infra/terraform/` —
   verify Terraform matches live state but do not hand-edit these in the dashboard.
5. Items marked **[Dashboard only]** have no Terraform support in this repo and
   must be configured/verified manually.
6. Items marked **[All zones]** apply identically to all five zones.

> **Why this checklist exists:**
> Zone-level WAF, SSL/TLS mode, Access policies, rate limits, and bot/DDoS posture
> are NOT visible via the Cloudflare Developer Platform MCP and were NOT inspected
> programmatically at the time this checklist was authored. This is how the operator
> closes that gap.

---

## Legend

| Symbol | Meaning |
| --- | --- |
| [ ] | Not yet verified |
| [x] | Confirmed good |
| [!] | Needs remediation |
| **[IaC]** | Managed by `launch/env/infra/terraform/` |
| **[Dashboard only]** | No Terraform in this repo — configure in dashboard |
| **[All zones]** | Identical requirement for every zone |

---

## 1. SSL / TLS Mode

### What "good" looks like

SSL/TLS mode = **Full (strict)**. This means Cloudflare terminates TLS at the
edge, then makes an HTTPS connection to the origin using a valid certificate
(Cloudflare Origin CA cert or a public CA cert). "Full" (non-strict) allows
self-signed origin certs and is weaker.

### Where to click

Dashboard → (zone) → SSL/TLS → Overview → select **Full (strict)**.

### Checklist

- [ ] **[Dashboard only] [All zones]** SSL/TLS mode = Full (strict)
  - wa-aas.com
  - yoursolarinfo.com
  - oneandonlybenji.com
  - bookwithbenji.com
  - leadcarvan.com

**Note:** `CLOUDFLARE_ORIGIN_CERT_LOCAL_PATH` and `CLOUDFLARE_ORIGIN_KEY_LOCAL_PATH`
are referenced in `CONFIGURATION.md`. Confirm Origin CA cert is installed on the
origin server for each zone that uses Full (strict).

### cf-audit.sh check

```
--- raw ssl setting ---
```
Expected value: `"value":"full_strict"` (or `"full"` as Cloudflare's internal id).
The dashboard label "Full (strict)" maps to API value `"full_strict"`.

---

## 2. Always Use HTTPS

### What "good" looks like

All HTTP requests (port 80) are 301-redirected to HTTPS. Prevents credential
exposure over plaintext.

### Where to click

Dashboard → (zone) → SSL/TLS → Edge Certificates → **Always Use HTTPS: ON**.

### Checklist

- [ ] **[Dashboard only] [All zones]** Always Use HTTPS = on
  - wa-aas.com
  - yoursolarinfo.com
  - oneandonlybenji.com
  - bookwithbenji.com
  - leadcarvan.com

### cf-audit.sh check

```
--- raw always_use_https ---
```
Expected: `"value":"on"`.

---

## 3. Minimum TLS Version

### What "good" looks like

Minimum TLS = **1.2** (TLS 1.0 and 1.1 are deprecated, vulnerable to BEAST/POODLE).
TLS 1.3 may be enabled in addition; it is not a replacement for setting min TLS.

### Where to click

Dashboard → (zone) → SSL/TLS → Edge Certificates → **Minimum TLS Version: 1.2**.

### Checklist

- [ ] **[Dashboard only] [All zones]** Minimum TLS version = 1.2 (or 1.3)
  - wa-aas.com
  - yoursolarinfo.com
  - oneandonlybenji.com
  - bookwithbenji.com
  - leadcarvan.com

### cf-audit.sh check

```
--- raw min_tls_version ---
```
Expected: `"value":"1.2"`.

---

## 4. DNSSEC

### What "good" looks like

DNSSEC = **Enabled** and status = `active`. The DS record must be configured at
the registrar. Prevents DNS cache poisoning / BGP hijacking of DNS records.

### Where to click

Dashboard → (zone) → DNS → Settings → **DNSSEC: Enable DNSSEC**.
Then copy the DS record and add it to the registrar's DNS settings.

### Checklist

- [ ] **[Dashboard only]** wa-aas.com — DNSSEC enabled + DS record at registrar
- [ ] **[Dashboard only]** yoursolarinfo.com — DNSSEC enabled + DS record at registrar
- [ ] **[Dashboard only]** oneandonlybenji.com — DNSSEC enabled + DS record at registrar
- [ ] **[Dashboard only]** bookwithbenji.com — DNSSEC enabled + DS record at registrar
- [ ] **[Dashboard only]** leadcarvan.com — DNSSEC enabled + DS record at registrar

### cf-audit.sh check

Look for:

```json
{ "status": "active", "enabled": true }
```

in the DNSSEC section output.

---

## 5. WAF Managed Rulesets

### What "good" looks like

The **Cloudflare Managed Ruleset** and **OWASP Core Ruleset** are deployed at
**Block** (or at minimum **Log**) action. These protect against SQLi, XSS,
RCE, and other common web exploits. Available on Pro plan and above.

### Where to click

Dashboard → (zone) → Security → WAF → **Managed rules** → confirm both rulesets
are listed and set to Block.

### Checklist

- [ ] **[Dashboard only] [All zones]** Cloudflare Managed Ruleset — deployed, action = Block
- [ ] **[Dashboard only] [All zones]** OWASP Core Ruleset — deployed, action = Block
- [ ] **[Dashboard only] [All zones]** Review any rule overrides / exceptions — confirm they are intentional

### cf-audit.sh check

The `Zone-level rulesets` section shows active rulesets. Look for entries with
`phase: http_request_firewall_managed` and confirm they are enabled.

### Cross-reference with IaC

The Terraform in `launch/env/infra/terraform/cloudflare-lb.tf` manages the load
balancer topology only (monitor + pools + LB). WAF managed rulesets are **not**
codified in that IaC — they are dashboard-only for this repo.

---

## 6. Rate Limiting — /api/auth and /api/admin

### What "good" looks like

A rate-limit rule blocks or challenges IPs that exceed a threshold on authentication
and admin endpoints. Recommended thresholds (adjust to observed traffic):

| Path pattern | Threshold | Window | Action |
| --- | --- | --- | --- |
| `/api/auth/*` | 10 req | 60 s | Block (or Managed Challenge) |
| `/api/auth/login` | 5 req | 60 s | Block |
| `/api/admin/*` | 20 req | 60 s | Block |

### Where to click

Dashboard → (zone) → Security → WAF → **Rate limiting rules** → Create rule.

Match: Field = URI Path, Operator = starts with, Value = `/api/auth/`
(repeat for `/api/admin/`).

### Checklist

- [ ] **[Dashboard only]** wa-aas.com — rate limit on `/api/auth/*` configured
- [ ] **[Dashboard only]** wa-aas.com — rate limit on `/api/admin/*` configured
- [ ] **[Dashboard only]** Other zones — confirm whether these paths exist; add
      rules if API endpoints are present

### cf-audit.sh check

See `Rate limiting rules (legacy endpoint)` and `Zone-level rulesets` sections.
New-style rate limits appear as rulesets with phase `http_ratelimit`.

---

## 7. Bot Fight Mode

### What "good" looks like

**Bot Fight Mode** (or Super Bot Fight Mode on Pro+) is enabled. This scores
incoming traffic and challenges or blocks automated bot traffic.

### Where to click

**Free plan:** Dashboard → (zone) → Security → Bots → **Bot Fight Mode: On**.

**Pro+ plan:** Dashboard → (zone) → Security → Bots → **Super Bot Fight Mode**:
configure Definitely Automated = Block, Verified Bots = Allow.

### Checklist

- [ ] **[Dashboard only] [All zones]** Bot Fight Mode (or Super Bot Fight Mode) = On
  - wa-aas.com
  - yoursolarinfo.com
  - oneandonlybenji.com
  - bookwithbenji.com
  - leadcarvan.com

### cf-audit.sh check

Bot Fight Mode setting appears as `security_level` + `bot_fight_mode` in the
`Zone settings` section of the audit script output.

---

## 8. DDoS Managed Rules (L7)

### What "good" looks like

The **Cloudflare DDoS L7 managed ruleset** is active and set to at least
**High** sensitivity for production zones. Cloudflare enables this automatically
on proxied zones, but verify the sensitivity has not been lowered.

### Where to click

Dashboard → (zone) → Security → DDoS → **HTTP DDoS Attack Protection**:
confirm ruleset is listed, action = Block, sensitivity = High.

Override rules (lowered sensitivity) should be reviewed and justified.

### Checklist

- [ ] **[Dashboard only] [All zones]** DDoS L7 managed ruleset active + sensitivity = High
- [ ] **[Dashboard only] [All zones]** No unjustified override rules weakening sensitivity

### cf-audit.sh check

The `Zone-level rulesets` section includes rulesets with phase
`ddos_l7`. Confirm at least one entry with `"kind":"managed"` and phase
`ddos_l7` is present.

---

## 9. Cloudflare Access — /api/admin/*

### What "good" looks like

An **Access Application** is placed in front of `/api/admin/` (and any other
internal-only paths) so that unauthenticated requests never reach the origin.
Access policies enforce SSO / SAML / OTP identity checks at the Cloudflare edge.

### Where to click

Dashboard → (account) → Zero Trust → Access → **Applications** → Create application.

- Application type: Self-hosted
- Domain: wa-aas.com
- Path: `/api/admin/`
- Policy: allow only authorized users (email/group/identity provider)

### Checklist

- [ ] **[Dashboard only]** wa-aas.com — Access application protecting `/api/admin/*`
- [ ] **[Dashboard only]** Confirm Access policy lists only authorized identities
- [ ] **[Dashboard only]** Confirm `cf-access-*` cookies are not cached by Cloudflare
      (Cache Rule: bypass cache for `/api/admin/*`)

### cf-audit.sh check

The `Cloudflare Access applications` section lists Access apps for the account
(requires `CLOUDFLARE_ACCOUNT_ID` env var).

---

## 10. API Token Scope Review and Rotation

### What "good" looks like

Each API token has the **minimum permissions** needed for its purpose. Tokens
are rotated on a schedule (90 days or after any suspected exposure).

### Minimum-privilege guide for this repo

| Token purpose | Minimum permissions |
| --- | --- |
| `cf-audit.sh` (read-only audit) | Zone: Zone Settings Read, Zone: Firewall Services Read, Zone: DNS Read |
| Terraform (IaC) | Zone: DNS Edit, Account: Load Balancing Edit |
| Tunnel token (`CLOUDFLARE_TUNNEL_TOKEN`) | Account: Cloudflare Tunnel Edit |
| SaaS / origin (`CLOUDFLARE_API_TOKEN`) | Zone: Zone Edit (for custom hostnames), Zone: SSL and Certs Edit |
| Deploy scripts (canary flip) | Account: Load Balancing Edit |

Avoid using the **Global API Key** or **broad account-level** tokens. Create
one narrow-scoped token per integration.

### Where to click

Dashboard → (account) → **My Profile** → API Tokens → review each token:
1. Confirm permissions match the table above (principle of least privilege).
2. Confirm expiry is set or add a calendar reminder for manual rotation.
3. Revoke any token that is no longer in use.

### Rotation runbook

See `apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md` for
the general rotation workflow. Cloudflare-specific steps:

1. Create a new token with the same permissions in the Cloudflare dashboard.
2. Update the secret in your secret store / CI secrets.
3. Deploy / restart the dependent service.
4. Confirm it works, then **revoke** the old token in the dashboard.

### Checklist

- [ ] **[Dashboard only]** Review all API tokens — confirm minimum permissions
- [ ] **[Dashboard only]** Confirm each production token has an expiry or 90-day rotation reminder
- [ ] **[Dashboard only]** Revoke stale / broad-scoped tokens
- [ ] **[Dashboard only]** Terraform token — scope limited to Zone: DNS Edit + Account: LB Edit
- [ ] **[Dashboard only]** Tunnel token — scope limited to Tunnel Edit only

### Cross-reference with IaC

`launch/env/infra/terraform/variables.tf` declares `cloudflare_api_token` as a
sensitive Terraform variable. The token used for Terraform must have at minimum
Zone: DNS Edit and Account: Load Balancing Edit (as documented in that file's
description field).

---

## 11. Cache Rules and Tiered Cache

### What "good" looks like

- **Tiered Cache** is enabled. This reduces origin load by using Cloudflare's
  upper-tier PoPs as a cache shield (available on Pro+ plans as "Tiered Cache
  Smart Topology").
- Cache rules ensure **authenticated/admin/API paths are NOT cached**:
  `/api/*`, `/api/admin/*`, and any path that returns user-specific content
  should have cache bypassed.
- Static assets (`/_next/static/*`, `/images/*`, `/fonts/*`) should be cached
  aggressively (long TTL, cache-control immutable).

### Where to click

**Tiered Cache:** Dashboard → (zone) → Caching → Tiered Cache → Enable Smart Tiered
Cache Topology.

**Cache Rules:** Dashboard → (zone) → Caching → Cache Rules → add rules:

| Rule | Match | Cache behavior |
| --- | --- | --- |
| Bypass API | URI path starts with `/api/` | Bypass |
| Bypass auth | URI path starts with `/api/auth/` | Bypass |
| Bypass admin | URI path starts with `/api/admin/` | Bypass |
| Static assets | URI path starts with `/_next/static/` | Cache + Edge TTL 1 year |

### Checklist

- [ ] **[Dashboard only]** wa-aas.com — Tiered Cache enabled
- [ ] **[Dashboard only]** wa-aas.com — Cache bypass rule for `/api/*` in place
- [ ] **[Dashboard only]** wa-aas.com — Cache bypass rule for `/api/admin/*` in place
- [ ] **[Dashboard only]** wa-aas.com — Long-TTL cache rule for `/_next/static/*`
- [ ] **[Dashboard only]** Other zones — verify cache rules if applicable

### cf-audit.sh check

The `Cache rules (new rules engine)` and `Page rules (legacy)` sections of the
audit script show configured rules.

### Cross-reference with IaC

The Terraform in this repo does not manage cache rules. All cache configuration
is dashboard-only.

---

## Audit script quick reference

```bash
# Set env vars (never commit these)
export CLOUDFLARE_API_TOKEN="your-token-here"
export CLOUDFLARE_ZONE_ID="your-zone-id-here"
export CLOUDFLARE_ACCOUNT_ID="your-account-id-here"  # optional

# Run the audit
bash launch/cloudflare/scripts/cf-audit.sh
```

The script prints labelled sections matching each checklist item above.

---

## Workstream C cross-reference

The following checklist items are **already codified** in
`launch/env/infra/terraform/` (Workstream C / IaC). Do not duplicate them in
the dashboard — verify the Terraform output matches live state instead.

| Item | Terraform resource |
| --- | --- |
| Load balancer topology (monitor + pools + LB) | `cloudflare_load_balancer.*` in `cloudflare-lb.tf` |
| Blue/green origin health monitor (`/healthz`) | `cloudflare_load_balancer_monitor.healthz` |
| Traffic steering (initial weights) | `cloudflare_load_balancer.edge` |
| Runtime canary weights (deploy scripts) | **Not** IaC — owned by `flip-active-color.sh` / `canary-rollout.sh` |

Everything else in this checklist — SSL/TLS mode, HTTPS redirect, min TLS,
DNSSEC, WAF rules, rate limits, Bot Fight Mode, DDoS rules, Access policies,
API token governance, and cache rules — is **dashboard-only** and must be
verified and managed manually.

---

*Last updated: 2026-06-10. Re-run `cf-audit.sh` after any zone configuration change.*
