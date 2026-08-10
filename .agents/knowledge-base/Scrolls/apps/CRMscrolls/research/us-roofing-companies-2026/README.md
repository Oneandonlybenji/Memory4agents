# US Roofing Company Research - 2026

Generated: 2026-06-21

## What This Contains

- `us-roofing-companies-public-top-100-2026.csv`: 100 revenue-ranked roofing companies from Roofing Contractor's 2025 Top 100 list.
- `us-roofing-companies-public-top-100-2026.json`: the same normalized rows plus source metadata.

## Important Limitation

I found a credible public revenue ranking for the top 100 roofing contractors, not a credible public top 1000 revenue ranking. Roofing Contractor states its Top 100 list is based on annual revenue, and its 2025 list ranks contractors by self-reported 2024 revenue. Rows beyond 100 would require a different definition of "top" or a licensed business database.

Do not call this a top 1000 by revenue list. The source-backed public ranking currently stops at 100.

## Source Summary

- National ranking: Roofing Contractor 2025 Top 100 Roofing Contractors
- National article: https://www.roofingcontractor.com/articles/101123-exclusive-2025s-top-100-roofing-contractors
- National data embed: https://public.flourish.studio/visualisation/24492288/visualisation.json
- National Flourish published_at: 2025-08-08T20:15:20.540Z
- Regional enrichment: Roofing Contractor 2025 Top 100 Roofing Contractors by Region
- Regional article: https://www.roofingcontractor.com/articles/101702-the-top-100-roofing-contractors-by-region
- Regional data embed: https://public.flourish.studio/visualisation/26456001/visualisation.json
- Regional Flourish published_at: 2025-11-25T20:12:07.582Z

The regional value is named `submitted_market_region` in the CSV because Roofing Contractor says contractors chose the region that best described their market, whether by office location or where they do the most business. It should not be treated as headquarters geography.

## Coverage Notes

- Rank 1: Tecta America, Rosemont, Ill., $1,500,000,000 in 2024 revenue.
- Rank 100: Amstill Roofing, Houston, Texas, $21,282,821 in 2024 revenue.
- Total listed 2024 revenue across the public Top 100: $12,610,593,402.
- The 2025 Top 100 cutoff in this extracted list is rank 100.

## Options For Rows 101-1000

Use one of these explicit definitions before generating a 1000-row list:

1. Revenue-ranked: requires a licensed/private database such as D&B, ZoomInfo, IBISWorld company tables, Data Axle, Openmart, Rentech, or a purchased roofing-contractor lead dataset. Public sources were not enough.
2. Sales-prospect ranked: combine Roofing Contractor Top 100 with Google Places/SerpApi or another licensed places API, ranking by review count, rating, website presence, service-area breadth, certifications, and commercial/residential fit.
3. Certification ranked: combine manufacturer directories such as GAF, Owens Corning, CertainTeed, and state roofing associations, then rank by certification tier and public review volume.

## Suggested CRM Import Rule

Import the top 100 rows as `source=roofing_contractor_top_100_2025` and `rank_basis=public_self_reported_2024_revenue`. Keep any later rows 101-1000 in a separate `rank_basis` so the CRM does not mix revenue-ranked companies with prospect-ranked companies.
