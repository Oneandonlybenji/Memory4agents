# Your Solar Info Meta And Google Ads Campaign Brief

Date: 2026-06-06
Owner: Creative App
Project: `projects/yoursolarinfo`
Campaign id: `ysi_homeowner_quote_comparison_2026`
Status: Ready for Creative production planning; not approved for paid launch until the verification checklist is complete.

## Launch Scope

This first paid launch is a homeowner solar quote-comparison campaign for the existing Your Solar Info education and referral property. It should drive homeowners to compare solar quotes before signing, review roof fit, understand financing terms, check installer red flags, and validate utility assumptions.

Primary conversion: `homeowner_quote_click`.

Secondary conversion: `debt_review_click`, retargeting only.

Baseline page-view event: `ysi_page_view`.

Excluded from this launch: installer-partner acquisition, partner application traffic, debt-relief prospecting, lender positioning, government-program positioning, and any direct-installer language.

## Priority Markets

Use only the existing priority state pages for the state-guide campaign:

| State | Destination |
| --- | --- |
| Arizona | `/solar/arizona/` |
| California | `/solar/california/` |
| Florida | `/solar/florida/` |
| Massachusetts | `/solar/massachusetts/` |
| Nevada | `/solar/nevada/` |
| New Jersey | `/solar/new-jersey/` |
| New York | `/solar/new-york/` |
| Texas | `/solar/texas/` |

## Channel Plan

| Campaign | Weight | Channel | Landing pages | Role |
| --- | ---: | --- | --- | --- |
| Solar Quote Comparison | 45% | Google Search | `/solar/`, `/solar/compare-solar-quotes/`, relevant `/solar/<state>/` pages | Capture active quote-comparison, solar-worth-it, financing, checklist, and red-flag searches. |
| State Solar Guides | 20% | Google Search | Existing priority state pages only | Capture state-specific quote, utility, financing, and installer-review searches where the landing page supports the claim. |
| Homeowner Solar Education | 25% | Meta prospecting | `/solar/`, `/solar/compare-solar-quotes/`, selected state pages | Build education-first demand with homeowner and home-improvement audiences. |
| Quote Review Reminder | 10% | Meta retargeting | `/solar/compare-solar-quotes/` | Bring back visitors who viewed solar hub, quote checklist, or engaged social content. |

## Google Search Structure

### Campaign: Solar Quote Comparison

Recommended ad groups:

- `compare_solar_quotes`: compare solar quotes, compare solar installers, solar quote comparison, solar quote checklist.
- `solar_financing_options`: solar loan vs lease, cash vs loan solar, solar PPA vs lease, solar financing options.
- `is_solar_worth_it`: is solar worth it, is solar worth it in 2026, solar roof fit, solar utility bill review.
- `installer_red_flags`: solar installer red flags, solar scam checklist, questions before signing solar contract.

Copy angle: education-first quote review before signing.

Sample responsive search ad assets:

- Headlines:
  - Compare Solar Quotes
  - Review Before You Sign
  - Solar Quote Checklist
  - Check Financing Terms
  - Spot Installer Red Flags
  - Compare Cash Loan Lease PPA
  - Your Solar Info
  - Check Roof And Utility Fit
- Descriptions:
  - Compare roof fit, financing terms, installer assumptions, and utility details before choosing a solar option.
  - Use an education-first checklist to review solar quote terms before you sign.
  - Your Solar Info is an education and referral property, not a direct installer or government agency.

### Campaign: State Solar Guides

Create one ad group per priority state. Use utility, policy, storage, or market wording only when the destination page includes that context. Do not create thin city/county variants for this launch.

Sample state ad copy pattern:

- Headline: `<State> Solar Quote Guide`
- Headline: `Compare <State> Solar Options`
- Description: `Review quote terms, financing choices, utility assumptions, and installer questions for <State> homeowners.`

## Meta Structure

### Prospecting: Homeowner Solar Education

Placements: Feed, Reels, Stories.

Audiences:

- Homeowners.
- Home improvement.
- Energy efficiency.
- Solar interest.
- Lookalike audiences only after enough verified lead volume exists.

Formats:

- `1080x1080` carousel.
- `1080x1920` short video or story.
- `1200x628` link ad.

Primary message:

- Compare solar quotes before you sign.
- Check roof fit, financing terms, installer red flags, and utility assumptions.
- Your Solar Info is an education and referral property, not a direct installer or government agency.

### Retargeting: Quote Review Reminder

Audiences:

- Site visitors.
- Quote-checklist visitors.
- Solar hub visitors.
- Engaged social users.

Exclude completed leads where Meta/CRM matching supports the exclusion.

Copy angle: Still comparing solar quotes? Review the terms before you sign.

## Creative Variants

| Variant id | Format | Destination | Asset direction | CTA |
| --- | --- | --- | --- | --- |
| `quote_checklist_static` | Static/link ad | `/solar/compare-solar-quotes/` | Side-by-side quote/document visual using `projects/yoursolarinfo/assets/diagrams/home-trust-quote-comparison.svg`, `projects/yoursolarinfo/assets/diagrams/article-compare-solar-quotes-hero.svg`, or `projects/yoursolarinfo/assets/diagrams/article-compare-solar-quotes-primary-diagram-fallback.svg`. | Use the quote checklist |
| `state_guide_static_<state>` | Static/link ad | Existing state page | State/map card using `projects/yoursolarinfo/assets/diagrams/state-arizona-hero.svg` through `projects/yoursolarinfo/assets/diagrams/state-texas-hero.svg`, or matching utility-map/county-map variants. | Check solar fit |
| `financing_clarity_carousel` | Carousel | `/solar/solar-financing-options/` or `/solar/solar-panel-cost-cash-loan-lease-ppa/` | Cards for cash, loan, lease, and PPA using existing financing diagram assets. | Compare solar options |
| `installer_red_flags_short_video` | 6-15 second vertical video | `/solar/solar-scam-checklist/` or `/solar/compare-solar-quotes/` | Calm explainer: documents, assumptions, and questions to ask. No scare claims. | Review a solar quote |
| `retargeting_reminder_static` | Static/link ad | `/solar/compare-solar-quotes/` | Simple checklist reminder creative. | Use the quote checklist |

Approved CTA set:

- `Compare solar options`
- `Review a solar quote`
- `Check solar fit`
- `Use the quote checklist`

## UTM Contract

Use these exact UTM keys for every paid destination:

```text
utm_source=googleads|meta
utm_medium=paid_search|paid_social
utm_campaign=ysi_homeowner_quote_comparison_2026
utm_content=<creative_variant>
utm_term=<keyword_or_audience>
```

Examples:

```text
https://yoursolarinfo.com/solar/compare-solar-quotes/?utm_source=googleads&utm_medium=paid_search&utm_campaign=ysi_homeowner_quote_comparison_2026&utm_content=quote_checklist_static&utm_term=compare_solar_quotes
https://yoursolarinfo.com/solar/california/?utm_source=googleads&utm_medium=paid_search&utm_campaign=ysi_homeowner_quote_comparison_2026&utm_content=state_guide_static_california&utm_term=california_solar_quote_guide
https://yoursolarinfo.com/solar/compare-solar-quotes/?utm_source=meta&utm_medium=paid_social&utm_campaign=ysi_homeowner_quote_comparison_2026&utm_content=retargeting_reminder_static&utm_term=quote_checklist_visitors
```

## Measurement Notes

The existing static site analytics loader at `projects/yoursolarinfo/assets/analytics.js` pushes `ysi_page_view` and click events into `window.dataLayer`. It classifies paid traffic when `utm_source` includes `googleads` or `meta`, or `utm_medium` includes `paid`.

Preferred production setup:

- Use the shared GTM/pixel loader rather than separate hard-coded channel tags.
- Gate Google Ads, GA4, and Meta Pixel behavior behind the production consent model.
- Map `homeowner_quote_click` as the primary conversion.
- Map `debt_review_click` as a secondary retargeting/support signal only.
- Keep `ysi_page_view` as the baseline page-view event.

## Local Verification Evidence

Evidence captured 2026-06-06:

- `node projects/yoursolarinfo/scripts/check-paid-campaign-brief.mjs` passed.
- `node projects/yoursolarinfo/scripts/check-compliance-packet.mjs` passed.
- `node projects/yoursolarinfo/check-static-site.mjs` passed with 39 pages checked, 39 sitemap URLs checked, zero errors, and zero warnings.
- `node projects/yoursolarinfo/check-browser-render.mjs https://yoursolarinfo.com/` passed live Cloudflare browser proof with required slots present, no horizontal overflow, and no small buttons across the checked viewports.
- First-build Google and Meta copy/specs were added in `apps/creative-app/scrolls/strategies/your-solar-info-paid-creative-production-packet.md`.
- Internal copy review plus GTM, GA4, Google Ads, Meta Pixel, audience, and consent preview setup were documented in `apps/creative-app/scrolls/strategies/your-solar-info-paid-launch-qa-and-measurement-runbook.md`.

Run these repo-local checks before any external ad-platform work:

```bash
node projects/yoursolarinfo/scripts/check-paid-campaign-brief.mjs
node projects/yoursolarinfo/scripts/check-compliance-packet.mjs
node projects/yoursolarinfo/check-static-site.mjs
node projects/yoursolarinfo/check-browser-render.mjs https://yoursolarinfo.com/
```

The paid campaign brief checker validates the Creative brief, priority state destinations, core solar destinations, starter asset references, UTM examples, campaign weight total, approved CTA set, analytics event wiring, and forbidden-claim absence outside the compliance guardrails.

## Compliance Guardrails

Required language:

- Your Solar Info is an education and referral property.
- Your Solar Info is not a direct installer, contractor, lender, tax advisor, law firm, debt-relief provider, or government agency.
- Your Solar Info may be compensated if visitors choose a partner offer after referral.

Disallowed claims:

- No `free solar`.
- No `no cost`.
- No `government program`.
- No `guaranteed savings`.
- No `eliminate your bill`.
- No `tax credit guaranteed`.
- No guaranteed debt-relief, refund, cancellation, litigation-result, or tax-outcome language.

Do not imply:

- Your Solar Info installs solar systems.
- Your Solar Info lends money.
- Your Solar Info provides legal, tax, contractor, or financial advice.
- Your Solar Info is affiliated with a government agency or utility.

## Launch Verification Checklist

- [x] Core ad destinations resolve on `https://yoursolarinfo.com` in the live browser proof.
- [x] Checked ad and support destinations render without horizontal overflow in the live browser proof.
- [x] CTA click event wiring exists for `homeowner_quote_click` and `debt_review_click`; production preview still needs ad-platform confirmation.
- [ ] Google Ads, GA4/GTM, and Meta Pixel preview/test tools confirm expected events before production launch.
- [x] `node projects/yoursolarinfo/scripts/check-paid-campaign-brief.mjs` passes.
- [x] `node projects/yoursolarinfo/scripts/check-compliance-packet.mjs` passes.
- [x] `node projects/yoursolarinfo/check-static-site.mjs` passes.
- [x] `node projects/yoursolarinfo/check-browser-render.mjs https://yoursolarinfo.com/` passes after deploy.
- [x] Internal manual copy review against `projects/yoursolarinfo/COMPLIANCE_REVIEW_PACKET.md` is complete.
- [x] At least one Creative production copy/spec exists for each launch channel/format.
- [ ] Completed-lead exclusion is configured in Meta retargeting where available.

First-launch success threshold: clear event tracking, compliant copy, live landing pages, and at least one approved creative per channel/format.
