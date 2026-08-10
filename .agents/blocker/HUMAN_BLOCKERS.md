# Human Blockers — Consolidated Register

Generated: 2026-08-01
Scope: all 64 surfaces in this tree · all **1090** candidate rows read
Per-surface docs: [README.md](README.md)

The 1090 candidate rows are not 1090 problems. Read end to end, they collapse
into **12 themes and roughly 45 distinct human actions** — the same blockers
restated across surfaces. This is the actionable list.

## How this was produced (and why the counts here differ)

I read every row rather than pattern-matching them, because pattern-matching
provably fails on this corpus. Calibrated against App Shell, where a hand audit
had already established 119 real blockers, three successive regex classifiers
scored **873** (over-accepting: kept "reconcile Solid builder, pass check-types"),
then **165**, then **184** — but that last one found only **11** of App Shell's
known 119. **~9% recall against ground truth.** Any number in this file produced
by keyword matching would have been wrong by roughly 10×, so none of them are.

What the per-surface docs still give you is provenance: every row cites its
source checklist and line. This file gives you the *actions*.

## The shape of it

| | |
| --- | --- |
| Candidate rows across 64 surfaces | 1090 |
| Rows that are one repeated decision batch | **84** (2 rows × 42 tools) |
| Surfaces holding over half the total | creative (230), crm (186), project-management (153) |
| Distinct human actions after dedupe | **~45**, in 12 themes |
| Blocked behind a single missing thing | **a deployed public host** — the largest single cause |

**If you only fix one thing:** stand up a deployed staging/production host with
DNS and TLS. Theme 3 and Theme 4 below are prerequisites for most of Themes
5–10 — dozens of rows across product, legal, customer-success, chat, PM and
creative say nothing more than "blocked until a deployed staging URL exists".

---

## 1. Choose and fund a payment/checkout provider 🔴 **biggest cross-cutting blocker**

Affects: creative · crm · project-management · chat · sites/leadcaravan

- [ ] **Choose exactly one production checkout provider** and disable the rest in production UI. Candidates already wired: Square, Authorize.Net, Stripe, Sezzle, Paddle, Whop, NMI.
- [ ] Create production products/prices in the provider dashboard; map price/product IDs to plan keys (`starter-monthly`, `professional-yearly`, …).
- [ ] Set production provider credentials + webhook signing secret; register the live webhook endpoint separately from sandbox.
- [ ] Decide billing model: one-time access, recurring subscription, or manually invoiced.
- [ ] Decide whether billing is organization-level only or workspace-level (Projects).
- [ ] **Complete a real low-value transaction** end to end in production as the final smoke.

*Note: App Shell's H3 decision already narrowed this — entitlement activation is manual/admin-granted for v0.1, so webhook idempotency/replay automation is deferred. That narrowing does **not** propagate to creative/crm, whose checklists still assume full automation.*

## 2. Confirm pricing and packaging 🔴

Affects: creative · crm · project-management · tech · sandbox

- [ ] Confirm final pricing for Starter, Professional, and Enterprise — monthly **and** yearly (creative: 6 separate rows).
- [ ] Finalize plan entitlements, usage limits, downgrade behaviour, cancellation semantics.
- [ ] Review contract commercial clauses: pricing, term length, renewal, cancellation, liability, governing law, payment (crm).
- [ ] Write the pricing/packaging assumption for tech and sandbox micro-apps.

## 3. Production DNS, TLS, and domains 🔴 **prerequisite for most of the rest**

Affects: creative · chat · project-management · sites/leadcaravan · sites/keystroke-lock · sites/yourhvacinfo

- [ ] Choose production app hostname and API hostname.
- [ ] Add CNAME, ownership TXT, and SSL DCV records at the DNS provider.
- [ ] Enable Cloudflare SSL/TLS `Full (strict)`; install origin certificate on app nodes; configure Caddy with production hostnames.
- [ ] Cloudflare for SaaS: API token, zone ID/name, CNAME target, fallback origin, validation method.
- [ ] **DNS cutover is explicitly human-gated** (leadcaravan ADR); rollback = repoint CNAME to tunnel.
- [ ] Resolve registry/DNS ownership for keystroke-lock and yourhvacinfo before any public-host or consent proof.

## 4. A deployed public host + deploy access 🔴 **the largest single cause of blocked rows**

Affects: nearly every surface

- [ ] Provision production app node(s), Postgres, and Redis.
- [ ] Populate the deployment secret store (App Shell B0/S2 — see [apps/app-shell](apps/app-shell/HUMAN_SHELL_BLOCKERS.md)).
- [ ] Stand up a **deployed staging URL**. Explicitly blocking, verbatim: product's GA route smoke, mobile smoke, standard-user visibility and admin-gating checks; legal's 7 `/legal/*` staging smokes; customer-success's 6 `/success/*` route smokes; creative's publish proof; chat's production-health checks.
- [ ] Deploy SIP edge and rtpengine/media relay in **at least two regions** (product/telephony).
- [ ] Run deploy preflight and resolve every missing credential or invalid URL.

## 5. Obtain non-payment provider credentials 🔴

Affects: creative · crm · chat · legal · product · sandbox · app-shell · tools

**AI / model** — [ ] Confirm provider choice (recommended fal.ai primary) and **supply/fund the API credential** (explicitly `[owner-gated]`); [ ] decide whether a second provider is needed (OpenAI `gpt-image-1` or Stability); [ ] select one real external **video/motion** provider to replace the `local-dev` placeholder; [ ] run a live Replicate Flux-Schnell job and persist a real non-SVG image. *No live AI provider is integrated in this checkout, so AI red-team proof is impossible today.*

**Communications** — [ ] Mailgun: API key, domain, from address, webhook signing key, inbound owner; [ ] Ably realtime key; [ ] Twilio Lookup live credentials; [ ] Cloudflare Stream account — **BLOCKED, no credentials**, which blocks managed-hub dry-runs and provider screenshots.

**Enrichment** — [ ] Activate People Data Labs, Clearbit, Coresignal, Crunchbase for real API runs (crm).

**Other** — [ ] Real **e-signature** provider (legal — signature routing is status-model only today); [ ] live **crypto** market-data and **FX/commodities** sources (shared provider decision across crypto-analyzer, currency-commodities, housing-analyzer); [ ] Multilogin API key if still wanted; [ ] error-monitoring DSN + log-sink credentials + alert routing; [ ] auto-meet geocoding, calendar free/busy, route-matrix and map providers (env keys already staged — see App Shell B11).

**Hygiene** — [ ] **Rotate the Airtable PAT — it was shared in chat.** Treat as a live credential incident, not a P2.

## 6. Manual human evidence 🔴 — irreducible

- [ ] Full authenticated **manual walkthrough** of all GA routes (creative).
- [ ] App Shell first-user smoke on the public HTTPS host: tester identity, build SHA, screenshots, request IDs (S7).
- [ ] Human visual pass in a real browser — light + dark, Three.js hero backdrop (leadcaravan).
- [ ] Manual keyboard pass: tab order, stage movement, sheet close, focus restore (crm).
- [ ] Manual Windows 11 checklist against a temp media library, **not** real user directories (desktop).
- [ ] Run the manual Figma Desktop runbook and paste the plugin result JSON (creative).

## 7. Legal, compliance, and vendor terms 🔴

- [ ] Confirm **vendor DPAs / security terms** for Mailgun, Twilio, object storage, analytics, monitoring, and any identity-verification provider (crm).
- [ ] Complete telephony **legal classification**: customer of upstream, reseller, intermediate provider, or gateway provider (product) — and complete **E911** provider integration or prove upstream emergency-service ownership.
- [ ] Game: monetization policy review (ads, IAP, subscriptions, DLC, loot boxes); content-rating declarations (mature, violent, gambling-like, UGC, online interaction); privacy policy, terms, support contact for web launch.
- [ ] Review model choices for commercial rights, use restrictions, safety limitations, and data-retention terms (creative).
- [ ] EU/UK advanced or qualified signatures: route to an approved provider path (crm).

## 8. Owner scope and product decisions 🟡 — cheapest to clear

- [ ] **42 tools × 2 rows = 84 identical rows**: `Promotion owning-app decision` and `Promotion production-data decision`, all `pending`/`missing`. **One decision session clears 84 rows — the highest-leverage item in this register.** (finance and game were resolved on 2026-08-01: both are apps.)
- [ ] Decide whether personal inboxes are read-only or send-capable for the first production pass (chat).
- [ ] Decide the workflow execution boundary: synchronous dry-run, queued run, Temporal, or existing workflow service (PM).
- [ ] Decide whether FX hedge / manual FX action tracking is in scope (finance — needs a finance owner).
- [ ] Decide classification of generated mirror imports: production debt gate, or documented cleanup path (creative).
- [ ] Rename demo routes/READMEs so they don't read as production tools (sandbox).

## 9. Ops readiness: backups, rollback, on-call 🔴

- [ ] Configure Postgres backups, point-in-time restore, migration operator access, webhook replay access, and **name a rollback owner** (PM).
- [ ] Complete rollback rehearsals — app, backend, DB restore/forward-fix, webhook replay (PM, creative, product).
- [ ] Identify the managed production backup source and a **disposable restore target that cannot mutate production**; schedule recurring restore drills (product).
- [ ] Assign support ownership for billing lookup, webhook replay, account recovery, and tenant incidents (PM).
- [ ] Ensure operators have logs, alerts, backups, and rollback instructions (creative).

## 10. Security and privacy sign-off 🔴

- [ ] Security review confirming tenancy isolation, billing authorization, webhook signatures, and secret handling (chat).
- [ ] Incident-response rehearsal for provider key leak, poisoned document, unsafe generated asset, public asset leak (creative).
- [ ] Classic web/app red-team pass against authenticated runtime or staging (creative).
- [ ] App Shell S8: token-bearing pages, no-store, analytics/log/referrer token safety, accessibility baseline.
- [ ] Finance owner signs off on representative values for liquidity, cash flow, balances, vendor spend.

## 11. Store and platform submission (game only) 🔴

- [ ] Steam coming-soon page live **at least 2 weeks** before release.
- [ ] Google Play pre-launch / open testing before production release.
- [ ] Sign / notarize / certify the release candidate where the platform requires it.
- [ ] Press kit: logo, screenshots, trailer, fact sheet, studio contact, rating info, embargo.
- [ ] Launch calendar: store review, rating review, trailer delivery, announcement beats, embargo.

## 12. Analytics and consent provisioning 🟡

- [ ] Create Clarity + GA4 properties, set env IDs, rebuild and deploy (leadcaravan — explicitly marked `(open, human)`).
- [ ] Provision real Meta/GA4/TikTok values for `LEADCARAVAN_CONVERSIONS_*` in the secret store.
- [ ] Add the Cloudflare Web Analytics token (replaces a committed `YOUR_TOKEN_HERE` placeholder).

---

## Suggested order

1. **Theme 8's 84 promotion decisions** — one session, no dependencies, clears 8% of the corpus.
2. **Theme 3 + 4** — DNS/TLS and a deployed host. Unblocks the largest share of everything else.
3. **Theme 1 + 2** — payment provider and pricing. These gate all revenue-path proof.
4. **Theme 5** — provider credentials, in the order the surfaces need them.
5. **Themes 6, 9, 10** — manual evidence, ops rehearsals, security sign-off. All require 3+4 first.
6. **Themes 7, 11, 12** — legal, store submission, analytics. Parallelisable, long external lead times, so start 7 and 11 **early** despite their position here.

## Caveats

- **Theme membership is judgement, not measurement.** I read every row and grouped by the action required; another reader would draw some lines differently.
- **~45 actions is a floor, not a ceiling.** Rows that were vague ("production readiness evidence") were folded into the nearest theme rather than becoming their own action.
- **The per-surface docs remain the provenance.** Every claim here traces to rows cited with `file:line` in [README.md](README.md)'s linked docs.
- **This doc owns no rows.** Close each item in its source checklist.
