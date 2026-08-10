# Revenue Pillar Index — where this repo makes money, and the lift formula

> **What this is.** The hand-curated **return pillar** of the checklist burn-down portfolio
> (`bun run checklist:portfolio`). It maps every income-generating surface in the repo into
> sections, gives each a base lift score and a completion curve, and feeds the machine file
> [`revenue-pillar.json`](./revenue-pillar.json) that the portfolio script consumes.
> **This file is curated, not generated** — tune the JSON, and this doc explains why the
> numbers are what they are. Sibling pillars (cost, risk) still live as heuristics inside
> `checklist-portfolio.mjs`.

## The lift formula

```text
For a checklist matched to section S with completion c = done / total:

  R(c) = baseLift_S · (1 − f_S(c)) + Σ boosts          # remaining realizable lift

  f_threshold(c)   = c²        # payments: lift arrives only near completion —
                               # a half-built checkout ships nothing, so the
                               # REMAINING lift stays high until the end
  f_linear(c)      = c         # content/SEO/product: each shipped unit earns
  f_diminishing(c) = √c        # pipeline/infra: early wins carry most value

  μ = R / (T / 100k)           # the portfolio return on token capital
```

A red checklist (c = 0) carries its full `baseLift + boosts`. A yellow checklist's remaining
lift depends on its curve: at c = 0.5, threshold work still holds 75% of its lift (finish it!),
linear holds 50%, diminishing only ~29% (the cream is gone — deprioritize).

## The sections (ordered by base lift)

| Section | Base | Curve | What it is / how it earns |
| --- | ---: | --- | --- |
| **direct-payments** | 95 | threshold | The live money path. `sites/leadcarvan/src/lib/checkout/` + `checkout-deposit.astro` + `CheckoutShell.astro`; Square charge/webhook→finance mirror is real (SANDBOX live 2026-07-10), Auth.Net + NMI server-selected providers wired, Apple/Google Pay frontend-only. The checkout-kit extraction (`@wa-aas/checkout-contracts`/`checkout-core`) multiplies this across every site. **Highest-lift single item in the repo: the sandbox→production cutover.** |
| **recurring-revenue** | 90 | threshold | The unbuilt half of the Square integration — refunds, customers, cards, **subscriptions**. Turns one-off deposits into recurring income. Nothing ships until it's complete → threshold curve. |
| **lead-generation** | 75 | linear | The `/sites` funnels: leadcarvan (+ bookwithbenji, oneandonlybenji, yoursolarinfo, yourhvacinfo, keystroke-lock, wa-aas, `_starter-template`). Heroes/CTAs, contact forms, `/guides` SEO lane, niches rich-content, JSON-LD structured data, pixels, campaigns. Each shipped page/guide compounds traffic → leads → checkout, roughly linearly. |
| **sales-pipeline** | 65 | diminishing | CRM as the conversion engine: pipeline/deals, MEDDPICC reviews, weekly outreach cadence, sources (502 FB groups imported), enrichment. Converts what lead-generation captures; diminishing because the first pipeline hygiene wins matter most. |
| **client-delivery-saas** | 55 | linear | The sellable platform: app.leadcaravan.com login → launchpad, product app surfaces (chat, PM, customer-success, product, game, legal, tech), tenant onboarding, Cloudflare-for-SaaS client DNS onboarding. Retention + seat expansion. |
| **revenue-measurement** | 40 | diminishing | Finance app + the real `airtable_finance_base` data + dashboards. Measures/protects income (pricing, collections) rather than creating it. |
| **enablement-platform** | 25 | diminishing | Infra, deploys, tunnels, CI, schema, env promotion. A multiplier on everything above — earns lift only by unblocking the earning sections. |
| **overhead-docs** | 8 | diminishing | Indexes, report hygiene, agent tooling docs. Near-zero direct revenue; keeps the machine navigable. |
| _unclassified (default)_ | 20 | linear | Anything no rule matches — deliberately mediocre so misclassification is visible, not flattering. |

**Boosts (additive):** prod cutover / go-live / production credentials **+15** (unlocks real
charging); conversion / pricing / CTA **+10**; retention / churn **+8**; security / RLS / auth
**+8** (revenue protection — a breach is negative lift).

## Current-state notes that should steer tuning

- **Square is sandbox, not production.** Until the prod cutover, every direct-payments
  completion is *potential* lift. That cutover item deserves its +15 boost and first-burn priority.
- **The checkout kit extraction is in-flight** — checkout still lives inside leadcarvan, so
  payment lift currently accrues to one site only. Completing the kit re-rates every other
  site's checkout work from `lead-generation` (75) toward `direct-payments` (95).
- **Finance shows airtable data, not LC transactions** — the LC finance org is empty, so
  measurement work informs but doesn't yet close the loop on live revenue.
- **Digital wallets are frontend-only** (Apple Pay needs Square domain registration) — the
  remaining work is small and threshold-shaped.

## How to tune

1. Edit [`revenue-pillar.json`](./revenue-pillar.json) — section `baseLift`, `curve`, `match`
   regexes, and `boosts`. First matching section wins (rules are ordered most-specific first).
2. Re-run `bun run checklist:portfolio` — the report's "Return pillar" section shows how the
   book re-priced, and each asset row shows its matched section.
3. Keep this doc's rationale in sync when a number moves — the JSON says *what*, this says *why*.
