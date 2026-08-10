# Lead Caravan Site Completion Assessment — 2026-07-01

**Question answered:** what remains to finish the Lead Caravan site (`sites/leadcarvan/`, public host `https://leadcaravan.com`)?

**Method:** live probes (local ports, public host, docker), working-tree inspection, and a sweep of the existing Lead Caravan checklist lanes — all verified today, 2026-07-01, not from memory notes.

**Companion artifacts:**
- Strategy: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-site-completion-strategy-2026-07-01.md`
- Execution checklist: `.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md`

---

## Executive summary

The work splits into three layers with a strict dependency order:

1. **The public site is DOWN.** `https://leadcaravan.com` returns **530** on every route because both upstream origins (backend `:8080`, App Shell `:3000`) are stopped. Everything else queues behind this.
2. **Marketing-site launch polish.** An uncommitted shared-checkout-kit migration sits in the working tree (at risk from a known concurrent `git reset --hard` agent), the last build attempt failed, and four launch items are human/external-gated (Square domain registration, conversion secrets, analytics token, inbox confirmation).
3. **Logged-in product surface.** ~36 open checklist items across onboarding, profile/team, and booking lanes — most are live-proof re-verifications blocked by layer 1, plus two tooling blockers (missing Gradle wrapper, a `next/server` test-resolution failure).

## Layer 1 — Public outage (blocks everything)

Verified 2026-07-01:

| Probe | Result |
| --- | --- |
| `https://leadcaravan.com` `/login` `/launchpad` | **530** (Cloudflare: origin unreachable) |
| `127.0.0.1:3012` (static marketing origin) | 200 — healthy |
| `127.0.0.1:8080` (backend) | connection refused — `wa-aas-backend` exited 1 |
| `127.0.0.1:3000` (App Shell) | connection refused — `wa-aas-app-shell` exited 137 on 2026-06-30 |
| leadcaravan cloudflared + fallback containers | running, but no healthy upstream |

Root-cause diagnosis and a 5-item recovery checklist already exist:
`.agents/Scrolls/checklists/leadcaravan-login-launchpad-diagnosis-2026-07-01.md` (recovery items all open). The `wa-aas-app-shell-bridge` owns docker alias `app-shell` and forwards to `host.docker.internal:3000`, which is dead — so both the containerized and host-serving paths are down.

Note: earlier today `/` and `/login` still returned 200 via the static fallback while only protected routes 502'd; by the time of this assessment the whole host 530s. The outage is degrading, not stable.

## Layer 2 — Marketing-site launch items

### 2a. Uncommitted checkout-kit migration (code, at risk)

`git status sites/leadcarvan` shows the shared-checkout-kit migration on disk but uncommitted:

- `D public/checkout.js` — **intentional**: `src/components/CheckoutShell.astro` now imports the vendored headless core (`src/lib/checkout/leadcarvan-checkout`, `src/lib/checkout/core/*` from `@wa-aas/checkout-core`). Astro bundles it; the standalone JS driver is superseded.
- Stale doc drift: `CheckoutShell.astro:2-5` comments still describe the old `checkout.js` loading model.
- Also modified/uncommitted: `package.json`, `public/styles.css`, `public/sitemap.xml`, `src/data/niches.ts`, niche/template page changes, deletion of `src/pages/projects/integrated-factoring.astro` and the whole `templates/Niches/**` doc tree.
- **Risk:** a concurrent Codex agent in this checkout has previously run `git reset --hard HEAD`, which would wipe all of this. Committing is urgent and independent of the outage.

### 2b. Build health

- Last attempt (2026-06-30) failed: `ENOMEM` during `bun run --cwd sites/leadcarvan build`, then a stale `dist/.prerender/prerender-entry.*.mjs` import error on retry. Known fix: `rm -rf dist .astro` before rebuilding (documented failure mode once a page gained a hoisted client script).
- `dist/` is from 2026-06-30 21:43 and predates current working-tree edits — a fresh green build is required before any deploy.

### 2c. Human/external-gated launch items (cannot be done in code)

1. **Apple Pay:** register `leadcaravan.com` with Square (Dashboard/API) — the Apple Pay button will not appear until then. Then a **real-device test** of tier/custom amounts in the wallet sheet (`paymentRequest.update({total})` propagation; silent-failure mode = sheet shows a stale total while the server charges the real amount).
2. **Conversion tracking secrets:** `BaseLayout.astro:86-135` has a full env-driven emitter (GA4/Meta/TikTok/Clarity/Reddit/LinkedIn/Bing) reading `LEADCARAVAN_*` env vars — all currently blank, so nothing emits. `LEADCARAVAN_CONVERSIONS_*` is registered in `env/registry.mjs`; real provider values must be provisioned in the configured stores. (Open item in `leadcaravan-conversion-tracking-fix-2026-06-23.md`.)
3. **Cloudflare Web Analytics:** still a commented-out snippet with literal `"token": "YOUR_TOKEN_HERE"` in `src/pages/index.astro:~244`.
4. **Contact inbox:** confirm `hello@leadcaravan.com` (used site-wide: footer, contact page, legal pages, booking confirms) is a real, monitored mailbox.
5. **Visual verification:** the Three.js hero backdrop, reveal animations, and light/dark themes have **never been eyeballed** (no GPU/browser in the dev env). Human pass needed on index/services/pricing in both themes + reduced-motion.

### 2d. Design-polish leftovers (nice-to-have)

11 open items in `.agents/Scrolls/checklists/LEADCARVAN_DESIGN_UPGRADES.md`. The substantive ones need server data + JS (checkout price binding, live custom-amount total, deposit order-summary row, shared CheckoutSummary/step indicator); the rest are polish (contact 2-step indicator, login context-panel rework, about lower half, site-map icons, pricing FAQ accordion).

### 2e. Resolved / stale-memory corrections (no action)

- The `#proof` section is **not** placeholder testimonials. `src/pages/index.astro:192-213` is a deliberate "proof ladder" that explicitly withholds case studies/logos/numbers until real proof exists; `case-studies.astro` keeps an intentionally empty slot. Earlier notes about "replace placeholder testimonials" are obsolete.
- `sites/leadcarvan/src` **is tracked in git** now (96 files) — the old "src is untracked" note is stale.
- Google Pay showing on desktop Chrome is correct SDK behavior, not a bug.

## Layer 3 — Logged-in product surface (separate lane, heavier)

| Checklist | Open | Nature of remaining work |
| --- | --- | --- |
| `leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md` | 18 | Almost all are live-public/authenticated re-probes blocked by the layer-1 outage; plus `api/auth/signup/route.test.ts` blocked by a `next/server` module-resolution failure. |
| `leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md` | 12 | Agency-tab authorization proof, storage-used row wiring/removal, managed-domain ownership decision, App Shell typecheck + focused tests after wiring. |
| `leadcaravan-niche-booking-calendar-checklist-2026-06-20.md` | 6 | Kotlin unit/contract tests exist but cannot run: this checkout has **no root Gradle wrapper and no `gradle` on PATH**; full repo checks pending. |

Cross-cutting tooling blockers named in multiple lanes: the missing Gradle wrapper (blocks all backend compile/test proof) and the `next/server` resolver issue (blocks signup-route API proof).

## Dependency picture

```
Recover origins (8080 + 3000)  ──►  public 530 fixed  ──►  live re-probes across all lanes
Commit checkout migration      ──►  fresh green build ──►  deploy-safe dist/
Square domain reg + secrets    ──►  wallet + conversion tracking live
Gradle wrapper + next/server fix ─►  backend & signup test proof
```

The only work not blocked by anything: **committing the working tree** and the **human-gated externals**. Start there and at origin recovery, in parallel.
