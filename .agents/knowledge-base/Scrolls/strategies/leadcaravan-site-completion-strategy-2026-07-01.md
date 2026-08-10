# Lead Caravan Site Completion Strategy — 2026-07-01

Operating plan for finishing the Lead Caravan site, derived from
`.agents/reports/strategy-and-assessments/LEADCARAVAN_SITE_COMPLETION_ASSESSMENT_2026-07-01.md`.
Executed via `.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md`.

## Objective

`https://leadcaravan.com` serving end-to-end (marketing pages, checkout with wallets, login → `/launchpad`), with the in-flight checkout-kit migration committed, launch-gated externals provisioned, and the product-surface checklist debt burned down against a live host.

## Sequencing rationale

Two facts dictate the order:

1. **Most open checklist items across every Lead Caravan lane are live-proof re-verifications** — they cannot even be attempted while the public host 530s. Origin recovery is therefore the highest-leverage single action in the whole program.
2. **The only work not blocked by the outage** is committing the working tree, fixing local tooling, and the human-gated externals. These run in parallel with recovery, not after it.

## Lanes

### Lane A — Origin recovery (unblocks everything) — infra, agent-executable
Restart/recover `wa-aas-backend` (`:8080`) and the App Shell origin (`:3000` / docker alias `app-shell`), verify locally, then re-run the public probes. The step-by-step recovery items already exist in `.agents/Scrolls/checklists/leadcaravan-login-launchpad-diagnosis-2026-07-01.md` — execute and mark them **there**; the completion checklist only carries the gate. Watch for: `wa-aas-app-shell-bridge` forwards to `host.docker.internal:3000`, so decide container-vs-host serving before restarting; the app-shell exit 137 suggests OOM kill — check memory headroom.

### Lane B — Protect and land the in-flight code (urgent, independent) — site-builder
Commit the uncommitted `sites/leadcarvan` working tree (checkout-kit migration, niches/template changes) onto a branch. This is urgent because a concurrent Codex agent in this checkout has previously run `git reset --hard HEAD`. Fix the stale `checkout.js` comment in `CheckoutShell.astro:2-5` in the same change. Then produce a fresh green build (`rm -rf dist .astro` first — known stale-prerender failure mode; use `NODE_OPTIONS=--max-old-space-size=4096` if ENOMEM recurs).

### Lane C — Human-gated launch externals — needs Benjamin / dashboards
Square domain registration for Apple Pay (+ real-device tier/custom wallet test), real Meta/GA4/TikTok conversion values into the `LEADCARAVAN_CONVERSIONS_*` stores, Cloudflare Web Analytics token, confirm `hello@leadcaravan.com` is monitored, and a visual pass (hero Three.js scene, light/dark, reduced-motion). None of this is agent-completable; the checklist marks each item's external owner action explicitly.

### Lane D — Tooling unblocks (enables layer-3 proof) — backend/test tooling
Two blockers gate ~half the product-surface proof: no root Gradle wrapper/`gradle` binary in this checkout (blocks all Kotlin compile/test reruns) and the `next/server` resolution failure in `api/auth/signup/route.test.ts` (blocks signup API proof). Fixing these converts many "Recheck verifier Unknown" rows into runnable checks.

### Lane E — Product-surface burn-down (after A) — existing checklists
Once the host is live and Lane D lands, re-run the live probes and tests in the three existing lanes and mark rows **in place** (per artifact-workflow rules, don't duplicate rows into new lists):
- `leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md` (18 open)
- `leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md` (12 open)
- `leadcaravan-niche-booking-calendar-checklist-2026-06-20.md` (6 open)

### Lane F — Design polish (optional, last)
The 11 open rows in `LEADCARVAN_DESIGN_UPGRADES.md`; the substantive ones (checkout price binding / live totals / deposit row) need server data + JS and pair naturally with Lane B's checkout core.

## Risks and standing constraints

- **Concurrent-agent wipeout:** uncommitted work in this checkout is at risk from another agent's `git reset --hard`. Mitigation: Lane B commits first, before any long-running lane.
- **Degrading outage:** the public host went from partial 502s (morning) to full 530s (midday) on 2026-07-01 — the static fallback path also stopped serving. Treat serving topology as unstable until Lane A completes and records what actually serves each route.
- **Memory pressure:** app-shell exited 137 (OOM signature) and the site build hit ENOMEM the same day. Check host memory before stacking builds; avoid concurrent `--continuous` backend builds.
- **No invented proof:** the site's proof ladder deliberately ships no testimonials/logos/case studies until real ones exist. Do not "fill in" proof content as part of finishing.
- **Live payments:** leadcarvan checkout takes real Square charges. Any checkout change must keep the charge path intact; prefer testing with the wallet sheet on a real device (Lane C), not by live-charging.

## Definition of done

1. Public `/`, `/login → /launchpad`, `/checkout` all serve without 5xx, recorded with probe output.
2. Working tree clean; checkout-kit migration merged; fresh `astro build` green.
3. Lane C externals either provisioned or explicitly deferred by the owner with a dated note.
4. The three product-surface checklists have no rows that are open *solely* because the host was down or tooling was missing.
