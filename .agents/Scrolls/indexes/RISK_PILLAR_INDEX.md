# Risk Pillar Index — σ, the uncertainty on a checklist's estimated lift

> **What this is.** The risk pillar of the checklist burn-down portfolio
> (`bun run checklist:portfolio`) — σ in **Sharpe = μ/σ** and in the selection utility
> **U = μ − λ·σ·(1 + ρ·categoryShare)**. Feeds [`risk-pillar.json`](./risk-pillar.json).
> Siblings: [return](./REVENUE_PILLAR_INDEX.md), [creative](./CREATIVE_PILLAR_INDEX.md),
> [cost](./COST_PILLAR_INDEX.md).

## The risk formula

```text
σ = base                                  0.30   # no estimate here is better than ±30%
  + untriagedScaffold (if generated, 0 done)  +0.30   # scaffold priors may be stale-report noise
  + staleness:  >30d +0.10   ·   >90d +0.20          # highest matching tier only
  + heavyFractionWeight · heavyFrac           +0.20·hf # building has more failure modes than verifying
  + blockedSignals (human-gated/external)     +0.15   # tokens can stall with zero lift realized
  − provenPattern (swipe/benchmark/template)  −0.05   # pattern-matched to something that already worked
  clamped to [0.10, 0.90]
```

## Why each component (repo-grounded)

- **base 0.30** — every number upstream (R, T) is a heuristic prior; ±30% is the honest floor
  for an estimate nobody has burned against yet.
- **untriaged scaffold +0.30** — the 578 generated checklists inherit their source report's
  staleness. Many will resolve to "retire/merge" in Phase 1: that's *variance*, and it cuts both
  ways (cheap wins or zero lift). The penalty melts the moment the first triage row is checked,
  which is exactly why triage-first burns are cheap information.
- **staleness tiers** — this repo drifts fast (mass moves, renames, concurrent agents); a
  quarter-old checklist describes a different repo.
- **heavy-work fraction ·0.20** — build/migrate items hit the failure modes verifying never does:
  boundary rules, hollow type-checks, cache-poisoned builds, container OOMs.
- **blocked signals +0.15** — the repo's known human/external gates: DNS edits are human-gated
  (no Cloudflare API credential on disk), Apple Pay needs Square domain registration, the prod
  cutover needs production credentials, live deploys are human-gated. High-R work often carries
  this — high return *and* high risk is the realistic price of the money path.
- **proven pattern −0.05** — swipe-file/benchmark/template work copies something that already
  worked here; execution variance is genuinely lower.

## How risk interacts with the portfolio

λ (`--lambda`, default 2) prices how much σ hurts; ρ = 0.6 correlates same-category σ so the
optimizer diversifies. Because untriaged scaffolds carry +0.30, early waves naturally prefer a
*spread* of cheap triage phases — buying information that collapses σ across the whole book —
over concentrating in one deep build. That emergent behavior is the pillar working as intended.

## How to tune

1. Edit [`risk-pillar.json`](./risk-pillar.json) — component weights, staleness tiers,
   blocked/proven signal regexes, floor/cap.
2. **Calibrate with surprise**: when a burn's actual outcome differs wildly from its estimate
   (retired instead of executed, 5× cost), the component that should have predicted it is the
   one to raise.
3. Re-run `bun run checklist:portfolio`.
