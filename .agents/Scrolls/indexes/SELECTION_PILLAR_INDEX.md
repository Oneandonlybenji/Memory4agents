# Selection Pillar Index — the allocator: how tokens get committed to checklists

> **What this is.** The fifth and final pillar of the checklist burn-down portfolio
> (`bun run checklist:portfolio`) — the selection mechanism that turns per-asset μ/σ into an
> actual wave of work under a token budget. Feeds [`selection-pillar.json`](./selection-pillar.json).
> Siblings: [return](./REVENUE_PILLAR_INDEX.md), [creative](./CREATIVE_PILLAR_INDEX.md),
> [cost](./COST_PILLAR_INDEX.md), [risk](./RISK_PILLAR_INDEX.md).

## The selection formula

```text
Repeat until budget exhausted or nothing clears the bar:
  next pick = argmax  U = μ − λ·σ·(1 + ρcat·categoryShare + ρsec·sectionShare)

subject to the mandate:
  asset tokens   ≤ maxAssetShare    · budget    # no whale eats the wave (25%)
  category total ≤ maxCategoryShare · budget    # hard diversification floor (40%)
  stop when best U ≤ minUtility                 # idle tokens beat negative-utility burns
  pins.include   → forced in first (conviction picks, U ignored)
  pins.exclude   → never selected  (reserved-for-human work)
```

## Why each knob

- **λ (risk aversion, default 2)** — the price of variance in lift-points. It sets the *regime*:
  λ≈1 chases μ and eats scaffold variance (exploration); λ≈3 buys triage-first, proven-pattern
  waves (safety). Tune per wave: early waves want λ low *because* triage collapses σ cheaply.
- **ρcat = 0.6 (same category)** — the MPT covariance analogue. Same-category checklists share
  staleness and domain risk: one rotten report lane invalidates its siblings together, so their
  σ's don't diversify away. As a category's token share grows, every further same-category pick
  is penalized → diversification emerges without ever being commanded.
- **ρsec = 0.4 (same return-section)** — funnel correlation, new with this pillar. Two assets
  priced by `direct-payments` both depend on the same funnel prior being right; if it's wrong,
  they're wrong together — even across different categories.
- **ρcross = 0.1** — background repo-wide correlation (shared toolchain, shared drift). Used in
  the portfolio σₚ computation.
- **maxAssetShare / maxCategoryShare** — hard mandate caps beneath the soft ρ penalty. The soft
  penalty *prices* concentration; the caps *forbid* it. Both exist because a high-enough μ can
  outbid any soft penalty.
- **minUtility = 0** — the stopping rule. When the best remaining pick costs more risk-adjusted
  lift than it returns, unspent budget is the correct allocation.
- **pins** — the investor's mandate override: `include` force-selects conviction picks (the prod
  cutover deserves this regardless of its σ), `exclude` fences off work reserved for humans.

## The naive-Sharpe comparison

Every run also selects by raw Sharpe ranking — no ρ, no caps — at the same budget, and the
report prints both portfolios' μₚ/σₚ/category-count side by side. **The delta is the measured
value of diversification**: expect naive to show slightly higher μₚ and visibly higher σₚ with
fewer categories. If the two ever converge, the book has become homogeneous and the ρ values
need re-examination.

## Interaction with the other pillars

Selection consumes what the other four produce: return pillars set μ's numerator, cost sets its
denominator, risk sets σ. λ and ρ then decide how those numbers *trade*. Tuning order that works:
fix mispriced R first (it moves picks the most), then calibrate cost from the burn ledger, then
adjust λ per wave, and only then fine-tune ρ — correlation is the subtlest signal and needs the
others to be roughly right before it's identifiable.

## How to tune

1. Edit [`selection-pillar.json`](./selection-pillar.json) — λ, ρ structure, budget/frontier,
   mandate caps, pins. CLI flags `--budget`/`--lambda` still override per run.
2. Watch the naive-vs-MPT delta across waves — it is the pillar's own health metric.
3. Re-run `bun run checklist:portfolio`.
