import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, ".agents/apps/CRMscrolls/research/us-roofing-companies-2026");

const NATIONAL_SOURCE = {
  name: "Roofing Contractor 2025 Top 100 Roofing Contractors",
  articleUrl: "https://www.roofingcontractor.com/articles/101123-exclusive-2025s-top-100-roofing-contractors",
  visualisationId: "24492288",
  visualisationUrl: "https://public.flourish.studio/visualisation/24492288/visualisation.json",
};

const REGIONAL_SOURCE = {
  name: "Roofing Contractor 2025 Top 100 Roofing Contractors by Region",
  articleUrl: "https://www.roofingcontractor.com/articles/101702-the-top-100-roofing-contractors-by-region",
  visualisationId: "26456001",
  visualisationUrl: "https://public.flourish.studio/visualisation/26456001/visualisation.json",
};

function slugHeader(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/%/g, "pct")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      accept: "application/json",
      "user-agent": "wa-aas-research-generator/1.0",
    },
  });
  if (!response.ok) {
    throw new Error(`Fetch failed for ${url}: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

function parseFlourishRows(payload) {
  const rows = payload?.data?.rows;
  if (!Array.isArray(rows) || rows.length < 2) {
    throw new Error(`Unexpected Flourish row payload for ${payload?.name ?? "unknown source"}`);
  }
  const headers = rows[0].map(slugHeader);
  return rows
    .slice(1)
    .filter((row) => row.some((cell) => String(cell ?? "").trim() !== ""))
    .map((row) => {
      const item = {};
      headers.forEach((header, index) => {
        item[header] = String(row[index] ?? "").trim();
      });
      return item;
    });
}

function numeric(value) {
  const cleaned = String(value ?? "").replace(/[^0-9.-]/g, "");
  if (!cleaned) return "";
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : "";
}

function csvEscape(value) {
  const stringValue = String(value ?? "");
  if (/[",\n\r]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

function toCsv(rows, headers) {
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((header) => csvEscape(row[header])).join(","));
  }
  return `${lines.join("\n")}\n`;
}

function buildReadme({ rows, nationalPayload, regionalPayload }) {
  const totalRevenue = rows.reduce((sum, row) => sum + Number(row.revenue_usd_2024 || 0), 0);
  const top = rows[0];
  const last = rows.at(-1);
  return `# US Roofing Company Research - 2026

Generated: 2026-06-21

## What This Contains

- \`us-roofing-companies-public-top-100-2026.csv\`: ${rows.length} revenue-ranked roofing companies from Roofing Contractor's 2025 Top 100 list.
- \`us-roofing-companies-public-top-100-2026.json\`: the same normalized rows plus source metadata.

## Important Limitation

I found a credible public revenue ranking for the top 100 roofing contractors, not a credible public top 1000 revenue ranking. Roofing Contractor states its Top 100 list is based on annual revenue, and its 2025 list ranks contractors by self-reported 2024 revenue. Rows beyond 100 would require a different definition of "top" or a licensed business database.

Do not call this a top 1000 by revenue list. The source-backed public ranking currently stops at 100.

## Source Summary

- National ranking: ${NATIONAL_SOURCE.name}
- National article: ${NATIONAL_SOURCE.articleUrl}
- National data embed: ${NATIONAL_SOURCE.visualisationUrl}
- National Flourish published_at: ${nationalPayload.published_at}
- Regional enrichment: ${REGIONAL_SOURCE.name}
- Regional article: ${REGIONAL_SOURCE.articleUrl}
- Regional data embed: ${REGIONAL_SOURCE.visualisationUrl}
- Regional Flourish published_at: ${regionalPayload.published_at}

The regional value is named \`submitted_market_region\` in the CSV because Roofing Contractor says contractors chose the region that best described their market, whether by office location or where they do the most business. It should not be treated as headquarters geography.

## Coverage Notes

- Rank 1: ${top.company}, ${top.city}, ${top.state}, $${Number(top.revenue_usd_2024).toLocaleString("en-US")} in 2024 revenue.
- Rank ${last.public_revenue_rank}: ${last.company}, ${last.city}, ${last.state}, $${Number(last.revenue_usd_2024).toLocaleString("en-US")} in 2024 revenue.
- Total listed 2024 revenue across the public Top 100: $${totalRevenue.toLocaleString("en-US")}.
- The 2025 Top 100 cutoff in this extracted list is rank ${last.public_revenue_rank}.

## Options For Rows 101-1000

Use one of these explicit definitions before generating a 1000-row list:

1. Revenue-ranked: requires a licensed/private database such as D&B, ZoomInfo, IBISWorld company tables, Data Axle, Openmart, Rentech, or a purchased roofing-contractor lead dataset. Public sources were not enough.
2. Sales-prospect ranked: combine Roofing Contractor Top 100 with Google Places/SerpApi or another licensed places API, ranking by review count, rating, website presence, service-area breadth, certifications, and commercial/residential fit.
3. Certification ranked: combine manufacturer directories such as GAF, Owens Corning, CertainTeed, and state roofing associations, then rank by certification tier and public review volume.

## Suggested CRM Import Rule

Import the top 100 rows as \`source=roofing_contractor_top_100_2025\` and \`rank_basis=public_self_reported_2024_revenue\`. Keep any later rows 101-1000 in a separate \`rank_basis\` so the CRM does not mix revenue-ranked companies with prospect-ranked companies.
`;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const [nationalPayload, regionalPayload] = await Promise.all([
    fetchJson(NATIONAL_SOURCE.visualisationUrl),
    fetchJson(REGIONAL_SOURCE.visualisationUrl),
  ]);

  const nationalRows = parseFlourishRows(nationalPayload);
  const regionalRows = parseFlourishRows(regionalPayload);
  const regionByRank = new Map(
    regionalRows
      .filter((row) => row.national_rank && row.company)
      .map((row) => [row.national_rank, row.region]),
  );

  const rows = nationalRows.map((row) => ({
    research_rank: numeric(row.rank),
    public_revenue_rank: numeric(row.rank),
    company: row.company,
    city: row.city,
    state: row.state,
    submitted_market_region: regionByRank.get(row.rank) ?? "",
    peak_employees: row.peak_number_of_employees,
    revenue_usd_2024: numeric(row.total_2024_revenue_in_dollars),
    commercial_work_pct: numeric(row.pct_of_commercial_work),
    residential_work_pct: numeric(row.pct_of_residential_work),
    involved_with_private_equity: row.involved_with_private_equity,
    platform_name: row.platform_name,
    rank_basis: "public_self_reported_2024_revenue",
    source_name: NATIONAL_SOURCE.name,
    source_article_url: NATIONAL_SOURCE.articleUrl,
    source_visualisation_id: NATIONAL_SOURCE.visualisationId,
    source_visualisation_published_at: nationalPayload.published_at,
  }));

  const headers = [
    "research_rank",
    "public_revenue_rank",
    "company",
    "city",
    "state",
    "submitted_market_region",
    "peak_employees",
    "revenue_usd_2024",
    "commercial_work_pct",
    "residential_work_pct",
    "involved_with_private_equity",
    "platform_name",
    "rank_basis",
    "source_name",
    "source_article_url",
    "source_visualisation_id",
    "source_visualisation_published_at",
  ];

  await writeFile(
    path.join(OUT_DIR, "us-roofing-companies-public-top-100-2026.csv"),
    toCsv(rows, headers),
  );
  await writeFile(
    path.join(OUT_DIR, "us-roofing-companies-public-top-100-2026.json"),
    `${JSON.stringify(
      {
        generated_at: "2026-06-21",
        limitation:
          "Public, source-backed revenue ranking found for top 100 only. No credible public top 1000 revenue ranking was found.",
        sources: {
          national: {
            ...NATIONAL_SOURCE,
            published_at: nationalPayload.published_at,
            title: nationalPayload.name,
          },
          regional: {
            ...REGIONAL_SOURCE,
            published_at: regionalPayload.published_at,
            title: regionalPayload.name,
          },
        },
        rows,
      },
      null,
      2,
    )}\n`,
  );
  await writeFile(path.join(OUT_DIR, "README.md"), buildReadme({ rows, nationalPayload, regionalPayload }));

  console.log(`Wrote ${rows.length} rows to ${OUT_DIR}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
