# Checklist Burn-Down Portfolio — tokens as capital, red checklists as assets

> **Snapshot:** 2026-07-24T13:46:28.434Z · universe: **686** red checklists · budget **1.00M** tokens · λ=2.
> Regenerate with `bun run checklist:portfolio`. Estimates are heuristic **priors** — burn the selected
> portfolio (triage phases re-price assets fast), then re-run for the next wave.

## The equation

```text
Per open item (verb-classified — the COST pillar, cost-pillar.json):
  tokens ∈ {trivial:1k, light:4k, epic:90k, heavy:35k, medium:12k}   hours ∈ {0.05, 0.2, 4, 1.5, 0.6}   loc ∈ {0, 0, 200, 60, 15}
Per checklist (asset):
  T = calibrationFactor · contextMultiplier · Σ tokens   # (backend-kotlin ×1.8 … docs ×0.6)
      calibrationFactor = 1 (uncalibrated — 0/3 burn samples in cost-pillar-actuals.json; log actuals to make estimates learn)
  R_revenue  = baseLift_section · (1 − f_curve(completion)) + boosts   # remaining lift, 0..130
  R_creative = kViews · engagement · funnel · (1 − f_curve(completion)) + boosts
  R = max(R_revenue, R_creative)   # one funnel per asset — the stronger value story wins
      (tuned in revenue-pillar.json + creative-pillar.json — the return pillars)
  μ = R / (T / 100k)    # expected lift per 100k tokens
  σ = 0.3 + 0.3·[untriaged scaffold] +0.2·[>90d] +0.1·[>30d] + 0.2·heavyFrac + 0.15·[blocked] − 0.05·[proven]  (∈ [0.1, 0.9]) — the RISK pillar, risk-pillar.json
  Sharpe = μ / σ
Portfolio (the SELECTION pillar, selection-pillar.json — λ=2, budget 1.00M):
  next pick = argmax  U = μ − λ·σ·(1 + 0.6·categoryShare + 0.4·sectionShare)
  mandate: asset ≤ 25% · category ≤ 40% of budget · stop at U ≤ 0
  → concentration is penalized softly (ρ) and capped hard (mandate); diversification emerges.
```

## Return pillar — how the book prices by section

Tuned in [`revenue-pillar.json`](../../Scrolls/indexes/revenue-pillar.json) + [`creative-pillar.json`](../../Scrolls/indexes/creative-pillar.json); rationale in [`REVENUE_PILLAR_INDEX.md`](../../Scrolls/indexes/REVENUE_PILLAR_INDEX.md) and [`CREATIVE_PILLAR_INDEX.md`](../../Scrolls/indexes/CREATIVE_PILLAR_INDEX.md). `creative-*` sections price attention (views → funnel → lift); each asset takes max(revenue, creative).

| Section | Assets | Book tokens | Avg R | Best asset |
| --- | ---: | ---: | ---: | --- |
| direct-payments | 18 | 13.39M | 106 | `LEADCARVAN_FOOTER_INDEX_CHECKLIST_2026-07-23.md` |
| recurring-revenue | 4 | 3.34M | 96 | `user-profile-page-benchmark-checklist.md` |
| lead-generation | 58 | 28.23M | 80 | `LEADCARVAN_HEADERS_INDEX_CHECKLIST_2026-07-23.md` |
| creative-ad-creative | 5 | 745k | 76 | `TOOL_XX_4_CREATIVE_MANAGER_PLUGIN_FIGMA_CHECKLIST_2026-07-23.md` |
| sales-pipeline | 69 | 35.17M | 71 | `market-checklist.md` |
| client-delivery-saas | 130 | 81.09M | 60 | `market-checklist.md` |
| creative-video-motion | 25 | 6.58M | 57 | `STABLE_TOOL_PROMOTION_INVENTORY_REPORT_CHECKLIST_2026-07-23.md` |
| revenue-measurement | 16 | 9.22M | 44 | `ALGORITHM_INDEX_2026_07_10_CHECKLIST_2026-07-23.md` |
| creative-social-swipe | 1 | 45k | 29 | `market-checklist.md` |
| enablement-platform | 64 | 29.24M | 28 | `SEARCH_PLATFORM_RUNTIME_DATABASE_PROOF_2026_07_16_CHECKLIST_2026-07-23.md` |
| unclassified | 5 | 283k | 23 | `market-checklist.md` |
| creative-copy-content | 2 | 375k | 22 | `UNSPLASH_IMAGE_INDEX_CHECKLIST_2026-07-23.md` |
| creative-media-pipeline | 10 | 1.15M | 20 | `market-checklist.md` |
| creative-brand-design | 27 | 4.60M | 14 | `APPS_FRONT_END_CHECKLIST_2026-07-23.md` |
| overhead-docs | 252 | 18.84M | 9 | `WA_AAS_PUBLIC_PAGE_BEST_PRACTICES_INDEX_REPORT_CHECKLIST_2026-07-23.md` |

## Ranked assets (top 40 of 686 by Sharpe)

| # | Checklist | Section | Category | Open | Hours | Tokens | LOC | R | μ | σ | Sharpe |
| ---: | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | `market-checklist.md` | sales-pipeline | app-sandbox | 4 | 0.9 | 17k | 30 | 73 | 419.54 | 0.25 | 1678.16 |
| 2 | `LEADCARVAN_HEADERS_INDEX_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.55 | 974.03 |
| 3 | `SITES_STARTER_TEMPLATE_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 6 | 0.8 | 15k | 0 | 75 | 500 | 0.55 | 909.09 |
| 4 | `SITES_BOOKWITHBENJI_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.6 | 892.86 |
| 5 | `SITES_KEYSTROKE_LOCK_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.6 | 892.86 |
| 6 | `SITES_ONEANDONLYBENJI_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.6 | 892.86 |
| 7 | `SITES_WA_AAS_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.6 | 892.86 |
| 8 | `SITES_YOURHVACINFO_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.6 | 892.86 |
| 9 | `SITES_YOURSOLARINFO_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.6 | 892.86 |
| 10 | `WEEKLY_OUTREACH_CADENCE_CHECKLIST_2026-07-23.md` | lead-generation | app-crm | 5 | 0.7 | 14k | 0 | 75 | 535.71 | 0.6 | 892.86 |
| 11 | `TOOL_XX_4_CREATIVE_MANAGER_PLUGIN_FIGMA_CHECKLIST_2026-07-23.md` | creative-ad-creative | frontend-and-design | 6 | 0.8 | 15k | 0 | 75.6 | 504 | 0.6 | 840 |
| 12 | `TOOL_XX_5_CREATIVE_MANAGEMENT_PLUGIN_VIDEO_CHECKLIST_2026-07-23.md` | creative-ad-creative | frontend-and-design | 6 | 0.8 | 15k | 0 | 75.6 | 504 | 0.6 | 840 |
| 13 | `SITES_LEADCARVAN_CHECKLIST_2026-07-23.md` | lead-generation | frontend-and-design | 6 | 0.8 | 15k | 0 | 75 | 500 | 0.6 | 833.33 |
| 14 | `ADR_2026_05_25_ADAPTER_PROMOTION_CHECKLIST_2026-07-23.md` | sales-pipeline | app-crm | 5 | 0.7 | 14k | 0 | 65 | 464.29 | 0.6 | 773.81 |
| 15 | `APPS_CRM_APP_CHECKLIST_2026-07-23.md` | sales-pipeline | frontend-and-design | 5 | 0.7 | 14k | 0 | 65 | 464.29 | 0.6 | 773.81 |
| 16 | `market-checklist.md` | client-delivery-saas | app-sandbox | 5 | 1.4 | 28k | 15 | 65 | 232.14 | 0.3 | 773.81 |
| 17 | `market-checklist.md` | client-delivery-saas | app-tech | 5 | 1.4 | 28k | 15 | 65 | 232.14 | 0.3 | 773.81 |
| 18 | `market-checklist.md` | creative-media-pipeline | app-sandbox | 3 | 0.5 | 9k | 0 | 20.159999999999997 | 224 | 0.3 | 746.67 |
| 19 | `APPS_APP_SHELL_APP_CHECKLIST_2026-07-23.md` | client-delivery-saas | frontend-and-design | 5 | 0.7 | 14k | 0 | 55 | 392.86 | 0.6 | 654.76 |
| 20 | `DEPENDENCY_GYR_INDEX_CHECKLIST_2026-07-23.md` | client-delivery-saas | platform-and-devops | 5 | 0.7 | 14k | 0 | 55 | 392.86 | 0.6 | 654.76 |
| 21 | `START_CHECKLIST_2026-07-23.md` | client-delivery-saas | platform-and-devops | 5 | 0.7 | 14k | 0 | 55 | 392.86 | 0.6 | 654.76 |
| 22 | `market-checklist.md` | sales-pipeline | app-sandbox | 4 | 1.7 | 34k | 15 | 65 | 193.45 | 0.3 | 644.84 |
| 23 | `INDEX_REPORTS_SITES_LEADCARVAN_INDEX_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 8 | 1 | 20k | 15 | 75 | 367.65 | 0.6 | 612.75 |
| 24 | `PAGES_INDEX_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 8 | 1 | 20k | 15 | 75 | 367.65 | 0.6 | 612.75 |
| 25 | `SECTION_INDEX_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 8 | 1 | 20k | 15 | 75 | 367.65 | 0.6 | 612.75 |
| 26 | `COMPONENT_STATE_INDEX_CHECKLIST_2026-07-23.md` | client-delivery-saas | frontend-and-design | 6 | 0.8 | 15k | 0 | 55 | 366.67 | 0.6 | 611.11 |
| 27 | `TOOL_SHELL_APPS_CHECKLIST_2026-07-23.md` | client-delivery-saas | frontend-and-design | 6 | 0.8 | 15k | 0 | 55 | 366.67 | 0.6 | 611.11 |
| 28 | `ALGORITHM_INDEX_2026_07_10_CHECKLIST_2026-07-23.md` | revenue-measurement | strategy-and-assessments | 5 | 0.7 | 14k | 0 | 50 | 357.14 | 0.6 | 595.24 |
| 29 | `LEADCARVAN_HEADERS_INDEX_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 8 | 1.3 | 25k | 30 | 85 | 337.3 | 0.6 | 562.17 |
| 30 | `ICON_SLOT_INDEX_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 8 | 1.3 | 25k | 30 | 75 | 297.62 | 0.6 | 496.03 |
| 31 | `MARKETING_PIXEL_TRACKING_INDEX_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 8 | 1.3 | 25k | 30 | 75 | 297.62 | 0.6 | 496.03 |
| 32 | `SEARCH_PLATFORM_RUNTIME_DATABASE_PROOF_2026_07_16_CHECKLIST_2026-07-23.md` | enablement-platform | backend-and-data | 3 | 0.4 | 8k | 0 | 25 | 297.62 | 0.6 | 496.03 |
| 33 | `market-checklist.md` | sales-pipeline | app-sandbox | 5 | 2.2 | 44k | 45 | 65 | 147.73 | 0.3 | 492.42 |
| 34 | `EVENTS_INDEX_2_ANALYTICS_CHECKLIST_2026-07-23.md` | revenue-measurement | frontend-and-design | 5 | 0.7 | 14k | 0 | 40 | 285.71 | 0.6 | 476.19 |
| 35 | `APP_LOADING_EXPERIENCE_INDEX_REPORT_CHECKLIST_2026-07-23.md` | sales-pipeline | index-reports | 9 | 1.3 | 26k | 30 | 65 | 251.94 | 0.6 | 419.9 |
| 36 | `WA_AAS_WORKFLOW_BUILDER_NODE_INDEX_REPORT_CHECKLIST_2026-07-23.md` | sales-pipeline | index-reports | 9 | 1.3 | 26k | 30 | 65 | 251.94 | 0.6 | 419.9 |
| 37 | `LEADCARVAN_CREATIVE_BUILDER_TESTING_MATRIX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 9 | 1.5 | 31k | 45 | 75 | 245.1 | 0.6 | 408.5 |
| 38 | `LEADCARVAN_SURVEY_QUESTION_INDEX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 9 | 1.5 | 31k | 45 | 75 | 245.1 | 0.6 | 408.5 |
| 39 | `PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026_07_17_REPORT_CHECKLIST_2026-07-23.md` | lead-generation | index-reports | 9 | 1.5 | 31k | 45 | 75 | 245.1 | 0.6 | 408.5 |
| 40 | `APPS_FINANCE_APP_CHECKLIST_2026-07-23.md` | revenue-measurement | frontend-and-design | 5 | 0.8 | 17k | 0 | 40 | 238.1 | 0.6 | 396.83 |

## Selected portfolio — 49 checklists, 994k of 1.00M tokens

Portfolio expected return **μₚ = 308** lift/100k · portfolio risk **σₚ = 0.31** (diversified below single-asset σ).

| Burn order | Checklist | Category | Tokens | Hours | μ | σ | U at pick |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | `LEADCARVAN_HEADERS_INDEX_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 535.71 | 0.55 | 534.61 |
| 2 | `WEEKLY_OUTREACH_CADENCE_CHECKLIST_2026-07-23.md` | app-crm | 14k | 0.7 | 535.71 | 0.6 | 534.03 |
| 3 | `SITES_BOOKWITHBENJI_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 535.71 | 0.6 | 533.67 |
| 4 | `SITES_KEYSTROKE_LOCK_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 535.71 | 0.6 | 533.55 |
| 5 | `SITES_ONEANDONLYBENJI_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 535.71 | 0.6 | 533.49 |
| 6 | `SITES_WA_AAS_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 535.71 | 0.6 | 533.45 |
| 7 | `SITES_YOURHVACINFO_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 535.71 | 0.6 | 533.43 |
| 8 | `SITES_YOURSOLARINFO_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 535.71 | 0.6 | 533.41 |
| 9 | `TOOL_XX_4_CREATIVE_MANAGER_PLUGIN_FIGMA_CHECKLIST_2026-07-23.md` | frontend-and-design | 15k | 0.8 | 504 | 0.6 | 502.17 |
| 10 | `TOOL_XX_5_CREATIVE_MANAGEMENT_PLUGIN_VIDEO_CHECKLIST_2026-07-23.md` | frontend-and-design | 15k | 0.8 | 504 | 0.6 | 502.1 |
| 11 | `SITES_STARTER_TEMPLATE_CHECKLIST_2026-07-23.md` | frontend-and-design | 15k | 0.8 | 500 | 0.55 | 497.96 |
| 12 | `SITES_LEADCARVAN_CHECKLIST_2026-07-23.md` | frontend-and-design | 15k | 0.8 | 500 | 0.6 | 497.76 |
| 13 | `ADR_2026_05_25_ADAPTER_PROMOTION_CHECKLIST_2026-07-23.md` | app-crm | 14k | 0.7 | 464.29 | 0.6 | 463.03 |
| 14 | `APPS_CRM_APP_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 464.29 | 0.6 | 462.44 |
| 15 | `market-checklist.md` | app-sandbox | 17k | 0.9 | 419.54 | 0.25 | 419.01 |
| 16 | `DEPENDENCY_GYR_INDEX_CHECKLIST_2026-07-23.md` | platform-and-devops | 14k | 0.7 | 392.86 | 0.6 | 391.66 |
| 17 | `START_CHECKLIST_2026-07-23.md` | platform-and-devops | 14k | 0.7 | 392.86 | 0.6 | 391.59 |
| 18 | `APPS_APP_SHELL_APP_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 392.86 | 0.6 | 391.1 |
| 19 | `INDEX_REPORTS_SITES_LEADCARVAN_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 20k | 1 | 367.65 | 0.6 | 366.19 |
| 20 | `PAGES_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 20k | 1 | 367.65 | 0.6 | 366.12 |
| 21 | `SECTION_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 20k | 1 | 367.65 | 0.6 | 366.06 |
| 22 | `COMPONENT_STATE_INDEX_CHECKLIST_2026-07-23.md` | frontend-and-design | 15k | 0.8 | 366.67 | 0.6 | 364.99 |
| 23 | `TOOL_SHELL_APPS_CHECKLIST_2026-07-23.md` | frontend-and-design | 15k | 0.8 | 366.67 | 0.6 | 364.96 |
| 24 | `ALGORITHM_INDEX_2026_07_10_CHECKLIST_2026-07-23.md` | strategy-and-assessments | 14k | 0.7 | 357.14 | 0.6 | 355.94 |
| 25 | `LEADCARVAN_HEADERS_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 25k | 1.3 | 337.3 | 0.6 | 335.71 |
| 26 | `SEARCH_PLATFORM_RUNTIME_DATABASE_PROOF_2026_07_16_CHECKLIST_2026-07-23.md` | backend-and-data | 8k | 0.4 | 297.62 | 0.6 | 296.42 |
| 27 | `ICON_SLOT_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 25k | 1.3 | 297.62 | 0.6 | 295.99 |
| 28 | `MARKETING_PIXEL_TRACKING_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 25k | 1.3 | 297.62 | 0.6 | 295.94 |
| 29 | `EVENTS_INDEX_2_ANALYTICS_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 285.71 | 0.6 | 284.15 |
| 30 | `APP_LOADING_EXPERIENCE_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 26k | 1.3 | 251.94 | 0.6 | 250.48 |
| 31 | `WA_AAS_WORKFLOW_BUILDER_NODE_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 26k | 1.3 | 251.94 | 0.6 | 250.43 |
| 32 | `LEADCARVAN_CREATIVE_BUILDER_TESTING_MATRIX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 31k | 1.5 | 245.1 | 0.6 | 243.38 |
| 33 | `LEADCARVAN_SURVEY_QUESTION_INDEX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 31k | 1.5 | 245.1 | 0.6 | 243.34 |
| 34 | `PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026_07_17_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 31k | 1.5 | 245.1 | 0.6 | 243.3 |
| 35 | `APPS_FINANCE_APP_CHECKLIST_2026-07-23.md` | frontend-and-design | 17k | 0.8 | 238.1 | 0.6 | 236.6 |
| 36 | `market-checklist.md` | app-tech | 28k | 1.4 | 232.14 | 0.3 | 231.51 |
| 37 | `market-checklist.md` | app-sandbox | 28k | 1.4 | 232.14 | 0.3 | 231.49 |
| 38 | `market-checklist.md` | app-sandbox | 9k | 0.5 | 224 | 0.3 | 223.38 |
| 39 | `STABLE_TOOL_PROMOTION_INVENTORY_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 25k | 1.3 | 222.22 | 0.6 | 220.73 |
| 40 | `CHAT_PROVIDER_ABLY_MATRIX_CHECKLIST_2026-07-23.md` | app-chat | 25k | 1.3 | 218.25 | 0.6 | 216.96 |
| 41 | `PROJECTS_ADMIN_ACCORDION_PAGE_INDEX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 31k | 1.5 | 212.42 | 0.6 | 210.86 |
| 42 | `WORKFLOW_BUILDER_RYG_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 31k | 1.5 | 212.42 | 0.6 | 210.83 |
| 43 | `market-checklist.md` | app-sandbox | 34k | 1.7 | 193.45 | 0.3 | 192.78 |
| 44 | `LOADING_ANIMATION_INDEX_REPORT_CHECKLIST_2026-07-23.md` | index-reports | 30k | 1.5 | 186.67 | 0.6 | 185.14 |
| 45 | `SCRIPT_TEST_INDEX_CHECKLIST_2026-07-23.md` | platform-and-devops | 14k | 0.7 | 178.57 | 0.6 | 177.34 |
| 46 | `EVENTS_INDEX_3_CALENDAR_CHECKLIST_2026-07-23.md` | frontend-and-design | 38k | 1.9 | 171.05 | 0.6 | 169.54 |
| 47 | `market-checklist.md` | app-sandbox | 44k | 2.2 | 147.73 | 0.3 | 147.04 |
| 48 | `APPS_CREATIVE_APP_CHECKLIST_2026-07-23.md` | frontend-and-design | 14k | 0.7 | 144 | 0.6 | 142.58 |
| 49 | `DESIGN_SYSTEM_MIRRORED_COMPONENTS_CHECKLIST_2026-07-23.md` | frontend-and-design | 21k | 1 | 119.05 | 0.6 | 117.62 |

**Allocation by category (the diversification the ρ-penalty bought):**

| Category | Tokens | Share |
| --- | ---: | ---: |
| index-reports | 397k | 40% |
| frontend-and-design | 320k | 32% |
| app-sandbox | 132k | 13% |
| platform-and-devops | 42k | 4% |
| app-crm | 28k | 3% |
| app-tech | 28k | 3% |
| app-chat | 25k | 3% |
| strategy-and-assessments | 14k | 1% |
| backend-and-data | 8k | 1% |

## MPT vs naive Sharpe — what diversification bought

Same budget, two allocators: the ρ-and-mandate selector above vs a raw Sharpe ranking (no covariance, no caps).

| Allocator | Picked | Spent | μₚ | σₚ | μₚ/σₚ | Categories |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MPT (ρ + mandate) | 49 | 994k | 308 | 0.31 | 993.5 | 9 |
| Naive Sharpe | 47 | 991k | 301.75 | 0.28 | 1077.7 | 10 |

_If these two rows converge, the book has become homogeneous — re-examine ρ (see SELECTION_PILLAR_INDEX.md)._

## Efficient frontier (budget sweep)

| Budget | Picked | Spent | μₚ | σₚ | Categories |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 250k | 16 | 247k | 455.39 | 0.34 | 6 |
| 500k | 30 | 493k | 404.37 | 0.34 | 7 |
| 1.00M | 49 | 994k | 308 | 0.31 | 9 |
| 2.50M | 82 | 2.49M | 193.25 | 0.29 | 13 |
| 5.00M | 154 | 4.99M | 129.86 | 0.27 | 15 |

## Caveats (read before spending real tokens)

- **R is a prior, not dollars** — category proximity to revenue plus keyword boosts. Triage refines it; treat early waves as exploration that re-prices the book.
- **Untriaged scaffolds carry σ +0.30 deliberately**: many will resolve to "retire/merge" in Phase 1 at a fraction of estimated cost — that variance is real and works in your favor.
- **Costs are verb-heuristics**; a checklist whose items hide big scope ("migrate the backend") will be under-priced. Re-run after every wave — this is a burn-down *loop*, not a one-shot plan.

---

_Generated by `checklist:portfolio` (`checklist-portfolio.mjs`). Gitignored report lane; regenerate rather than hand-edit._
