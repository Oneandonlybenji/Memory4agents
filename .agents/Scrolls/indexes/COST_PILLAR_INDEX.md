# Cost Pillar Index — what a checklist item costs in tokens, hours, and LOC

> **What this is.** The cost pillar of the checklist burn-down portfolio
> (`bun run checklist:portfolio`) — the denominator of **μ = R / (T/100k)**. Feeds
> [`cost-pillar.json`](./cost-pillar.json) and learns from the burn ledger
> [`cost-pillar-actuals.json`](./cost-pillar-actuals.json). Siblings:
> [return](./REVENUE_PILLAR_INDEX.md), [creative](./CREATIVE_PILLAR_INDEX.md),
> [risk](./RISK_PILLAR_INDEX.md).

## The cost formula

```text
Per open item, first matching class wins (order: trivial → light → epic → heavy; medium default):
  trivial {  1k tokens, 0.05h,   0 loc }  # flip a box, move a file — no verify loop
  light   {  4k tokens, 0.2h,    0 loc }  # verify/confirm/triage/decide — nothing ships
  epic    { 90k tokens, 4h,    200 loc }  # overhaul/rewrite/migrate-everything — one item
                                          # hiding a whole Moderate-tier task (the fat tail)
  heavy   { 35k tokens, 1.5h,   60 loc }  # build/implement — code + its verify loop
  medium  { 12k tokens, 0.6h,   15 loc }  # everything else

Per checklist:
  T = calibrationFactor · contextMultiplier · Σ item tokens    # hours likewise; LOC unmultiplied
  μ = R / (T / 100_000)
```

Class estimates anchor to the repo's cost tiers (CLAUDE.md): Light < 30k, Moderate 30–150k.
`epic` exists because verb-counting under-prices items like "migrate every subapp" — one line,
Moderate-tier cost. Order matters: epic's whole-system verbs are checked before heavy's.

## Context multipliers — where this repo's costs actually hide

The same item text costs very different tokens depending on what it touches. First match wins:

| Multiplier | × | Why (repo-measured) |
| --- | ---: | --- |
| backend-kotlin | 1.8 | Cold KSP backend builds run **~16 min** and need `-Xmx16g` — every verify loop pays it. |
| container-deploy | 1.5 | Container rebuild + `.next` cache-clear cycles; in-container builds OOM without `NODE_OPTIONS` overrides. |
| schema-migration | 1.4 | Migration guards (never edit applied migrations) + generated Kotlin/TS model sync add ceremony. |
| hollow-verify-apps | 1.2 | legal/product/success/finance/tech `check-types` compiles **zero files** — honest verification needs a real `next build`. |
| docs-only | 0.6 | No build/verify loop: write, regenerate the index, done. (Matches doc *signals*, not the Scrolls lane path — that once discounted the whole book.) |

## Calibration — the pillar that learns

The estimates above are priors. The **actuals ledger** closes the loop:

1. **Burn a checklist** from a portfolio wave.
2. **Append an entry** to [`cost-pillar-actuals.json`](./cost-pillar-actuals.json):
   `estimatedTokens` (the asset's `T` in `CHECKLIST_PORTFOLIO_REPORT.json` at burn time),
   `actualTokens` (session telemetry), `actualHours`, `outcome` (executed/partial/retired/merged).
3. Once **3+ samples** exist, `checklist:portfolio` applies
   `calibrationFactor = median(actual / estimated)` to the entire book and prints it in the
   report's equation block. Median, not mean — retired checklists produce near-zero ratios that
   would wreck a mean.

Retired/merged outcomes belong in the ledger too: "we spent 6k to learn this was dead" is real
cost data, and systematically high estimates on scaffolds is exactly what the ledger should reveal.

## How to tune

1. Edit [`cost-pillar.json`](./cost-pillar.json) — class regexes/estimates, multipliers,
   `calibration.minSamples`.
2. Prefer **feeding the ledger** over hand-tweaking class numbers — three real burns beat any
   argument about whether heavy is 35k or 40k.
3. Re-run `bun run checklist:portfolio`.
