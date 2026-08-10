# Your Solar Info Paid Launch QA And Measurement Runbook

Date: 2026-06-06
Owner: Creative App
Campaign id: `ysi_homeowner_quote_comparison_2026`
Status: Internal QA and measurement setup spec complete; external platform preview remains open.

## Scope

This runbook translates the Creative campaign brief and production packet into the final pre-publish QA steps for Google Ads, Meta Ads, GTM, GA4, and consent-aware measurement.

Source artifacts:

- `apps/creative-app/scrolls/strategies/your-solar-info-meta-google-ads-campaign-brief.md`
- `apps/creative-app/scrolls/strategies/your-solar-info-paid-creative-production-packet.md`
- `projects/yoursolarinfo/COMPLIANCE_REVIEW_PACKET.md`
- `projects/yoursolarinfo/assets/analytics.js`

## Internal Copy Review

Internal copy review completed on 2026-06-06 against `projects/yoursolarinfo/COMPLIANCE_REVIEW_PACKET.md`.

Approved local scope:

- Google Search quote-checklist RSA copy.
- Google Search California state-guide RSA copy as the state adaptation template.
- Meta quote-checklist static/link copy.
- Meta financing carousel copy.
- Meta installer red-flags vertical video copy.
- Meta retargeting reminder copy.

Review outcome:

- [x] Copy presents Your Solar Info as education and referral.
- [x] Copy does not position Your Solar Info as a direct installer, lender, law firm, tax advisor, or public agency.
- [x] Copy uses quote review, financing clarity, roof fit, installer questions, and utility assumptions as the primary education angles.
- [x] Debt/document review remains a retargeting or support path only.
- [x] Installer partner acquisition remains excluded from the first paid launch.
- [x] Final URLs use `utm_campaign=ysi_homeowner_quote_comparison_2026`.

Open approval boundary:

- [ ] Account owner or counsel completes final launch approval after reviewing the exact ads inside Google Ads and Meta Ads.

## GTM And GA4 Mapping

Use the existing static site analytics loader as the page data source. It pushes these dataLayer events:

| Event | Source | Launch role |
| --- | --- | --- |
| `ysi_page_view` | Page load | Baseline traffic and retargeting audience seed. |
| `homeowner_quote_click` | CTA click with `data-event` | Primary conversion. |
| `debt_review_click` | CTA click with `data-event` | Secondary retargeting/support signal. |

Required dataLayer parameters already present:

- `source_category`
- `content_group`
- `page_route`
- `href` on click events

Recommended GA4 events:

| dataLayer event | GA4 event | Conversion setting |
| --- | --- | --- |
| `ysi_page_view` | `page_view` or `ysi_page_view` | Not a conversion. |
| `homeowner_quote_click` | `generate_lead` plus custom event `homeowner_quote_click` | Mark as primary conversion. |
| `debt_review_click` | `debt_review_click` | Do not optimize first-launch bidding against this event. |

## Google Ads Conversion Mapping

Recommended conversion actions:

| Conversion action | Source event | Optimization |
| --- | --- | --- |
| `YSI Homeowner Quote Click` | `homeowner_quote_click` | Primary. Include in account-level conversion goals for this campaign. |
| `YSI Debt Review Click` | `debt_review_click` | Secondary. Observe only for retargeting and funnel diagnostics. |

Google Ads preview checklist:

- [ ] Open GTM Preview on `https://yoursolarinfo.com/solar/compare-solar-quotes/` with a campaign UTM URL.
- [ ] Confirm the initial page event includes `utm_source=googleads`, `utm_medium=paid_search`, and `source_category=paid search`.
- [ ] Click a primary quote CTA and confirm `homeowner_quote_click`.
- [ ] Confirm GA4 receives the mapped event.
- [ ] Confirm Google Ads receives `YSI Homeowner Quote Click`.
- [ ] Confirm no debt-review conversion fires unless the visitor clicks a document-review CTA.

## Meta Pixel And Audience Mapping

Recommended Meta events:

| Site event | Meta event | Launch role |
| --- | --- | --- |
| `ysi_page_view` | `PageView` | Retargeting seed. |
| `homeowner_quote_click` | `Lead` plus custom parameter `ysi_event=homeowner_quote_click` | Primary lead action. |
| `debt_review_click` | Custom event `DebtReviewClick` | Retargeting/support only. |

Recommended Meta audiences:

| Audience | Rule |
| --- | --- |
| `YSI Solar Hub Visitors` | URL contains `/solar/`. |
| `YSI Quote Checklist Visitors` | URL contains `/solar/compare-solar-quotes/`. |
| `YSI State Guide Visitors` | URL contains one of the eight priority state routes. |
| `YSI Engaged Social Users` | Meta engagement source, 365 days or account-standard window. |
| `YSI Completed Leads` | `Lead` event or CRM upload match, when available. |

Retargeting exclusion rule:

- Exclude `YSI Completed Leads` from `Quote Review Reminder` once the event or CRM-upload audience is live.

Meta preview checklist:

- [ ] Open Meta Pixel helper or Events Manager Test Events with a Meta campaign UTM URL.
- [ ] Confirm page view is received.
- [ ] Click a primary quote CTA and confirm the `Lead` event mapping.
- [ ] Confirm the custom event parameter identifies `homeowner_quote_click`.
- [ ] Confirm `DebtReviewClick` does not fire from quote-only CTAs.
- [ ] Confirm completed-lead exclusion is attached to retargeting before publishing.

## Consent Handling

Do not publish paid tags until production consent behavior is configured.

Minimum expected behavior:

- Page-level dataLayer events may initialize for site analytics routing.
- Advertising tags must wait for the consent state required by the production policy.
- Google Ads, GA4 advertising features, and Meta Pixel should not send advertising events before the required consent state is available.
- Consent state should be testable in GTM Preview before campaign publication.

## Final External Publish Gate

The campaign can move from Creative-ready to publish-ready only when these external items are complete:

- [ ] Google Ads preview confirms policy status, final URLs, and conversion mapping.
- [ ] Meta Ads preview confirms policy status, final URLs, event mapping, and retargeting exclusion.
- [ ] GTM/GA4/Meta Pixel preview confirms event firing after consent handling.
- [ ] Account owner completes final manual approval in Google Ads and Meta Ads.
