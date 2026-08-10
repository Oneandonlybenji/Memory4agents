#!/usr/bin/env node

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DEFAULT_OUT_DIR = path.join(
  ROOT,
  ".agents/knowledge-base/Scrolls/apps/CRMscrolls/research/us-accounting-firms-2026",
);

const IPA_SOURCE = {
  name: "INSIDE Public Accounting 2026 IPA 500",
  url: "https://insidepublicaccounting.com/ipa-top-500-firms/",
};

function parseArgs(argv) {
  const options = {
    outputDir: DEFAULT_OUT_DIR,
    rankStart: 101,
    rankEnd: 200,
    backendOrigin: "http://127.0.0.1:8080",
    importToCrm: false,
    loginEmail: process.env.WA_AAS_ACCOUNTING_IMPORT_EMAIL ?? "",
    loginPassword: process.env.WA_AAS_ACCOUNTING_IMPORT_PASSWORD ?? "",
    sessionCookie: process.env.CRM_SESSION_COOKIE ?? "",
  };

  for (let index = 2; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = () => {
      index += 1;
      if (index >= argv.length) throw new Error(`Missing value for ${arg}`);
      return argv[index];
    };
    if (arg === "--output-dir") options.outputDir = path.resolve(next());
    else if (arg === "--rank-start") options.rankStart = Number(next());
    else if (arg === "--rank-end") options.rankEnd = Number(next());
    else if (arg === "--backend-origin") options.backendOrigin = next().replace(/\/$/, "");
    else if (arg === "--login-email") options.loginEmail = next();
    else if (arg === "--login-password") options.loginPassword = next();
    else if (arg === "--session-cookie" || arg === "--crm-session-cookie") options.sessionCookie = next();
    else if (arg === "--import") options.importToCrm = true;
    else if (arg === "--help" || arg === "-h") {
      console.log(`Usage: node build-us-accounting-firm-research.mjs [options]

Options:
  --output-dir <dir>          Output directory. Default: ${DEFAULT_OUT_DIR}
  --rank-start <number>       First IPA rank to include. Default: 101
  --rank-end <number>         Last IPA rank to include. Default: 200
  --import                    Import generated records through /backend/crm/companies
  --backend-origin <origin>   Backend origin for --import. Default: http://127.0.0.1:8080
  --login-email <email>       Login email for --import, or WA_AAS_ACCOUNTING_IMPORT_EMAIL
  --login-password <value>    Login password for --import, or WA_AAS_ACCOUNTING_IMPORT_PASSWORD
  --session-cookie <cookie>   Existing session cookie/header for --import, or CRM_SESSION_COOKIE
`);
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (!Number.isInteger(options.rankStart) || !Number.isInteger(options.rankEnd)) {
    throw new Error("--rank-start and --rank-end must be integers");
  }
  if (options.rankEnd < options.rankStart) {
    throw new Error("--rank-end must be >= --rank-start");
  }
  return options;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      accept: "text/html",
      "user-agent": "wa-aas-accounting-firm-research/1.0",
    },
  });
  if (!response.ok) throw new Error(`Fetch failed for ${url}: ${response.status} ${response.statusText}`);
  return response.text();
}

function decodeHtml(value) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&rsquo;|&#8217;/gi, "'")
    .replace(/&ldquo;|&#8220;/gi, '"')
    .replace(/&rdquo;|&#8221;/gi, '"')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

function parseMoney(value) {
  const numeric = String(value ?? "").replace(/[^0-9.-]/g, "");
  if (!numeric) return "";
  const parsed = Number(numeric);
  return Number.isFinite(parsed) ? parsed : "";
}

function slug(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function parseFirmAndHq(value) {
  const parts = decodeHtml(value).split(/\s+\/\s+/).filter(Boolean);
  const company = parts.shift() ?? "";
  const hq = parts.join(" / ");
  const [cityPart, ...stateParts] = hq.split(",").map((part) => part.trim()).filter(Boolean);
  return {
    company,
    hq,
    hqCity: cityPart ?? "",
    hqState: stateParts.join(", "),
  };
}

function parseIpaRows(html) {
  const rows = [];
  const rowPattern =
    /<tr[^>]*>\s*<td[^>]*class="column-1"[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*class="column-2"[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*class="column-3"[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*class="column-4"[^>]*>([\s\S]*?)<\/td>\s*<\/tr>/gi;
  let match;
  while ((match = rowPattern.exec(html))) {
    const rank = Number(decodeHtml(match[1]));
    if (!Number.isInteger(rank)) continue;
    const firm = parseFirmAndHq(match[2]);
    rows.push({
      ipaRank: rank,
      ...firm,
      managingPartnerCeo: decodeHtml(match[3]),
      netRevenueText: decodeHtml(match[4]),
      netRevenueUsd: parseMoney(match[4]),
    });
  }
  return rows;
}

function fitForRank(rank) {
  if (rank <= 125) return { score: 8.2, tier: "larger regional" };
  if (rank <= 175) return { score: 8.7, tier: "mid-market regional" };
  return { score: 9.0, tier: "smaller top-200 regional" };
}

function normalizeRows(sourceRows, options, extractedAt) {
  const selected = sourceRows.filter((row) => row.ipaRank >= options.rankStart && row.ipaRank <= options.rankEnd);
  return selected.map((row, index) => {
    const fit = fitForRank(row.ipaRank);
    const recordKey = `accounting-ipa500-2026-${String(row.ipaRank).padStart(3, "0")}-${slug(row.company)}`;
    const fitReason =
      `${row.company} is an established ${fit.tier} accounting firm with enough scale for a paid ` +
      "one-off lead-generation package, while still being close enough to regional growth motions for a focused offer page, intake path, and follow-up system.";
    return {
      import_rank: index + 1,
      ipa_rank: row.ipaRank,
      company: row.company,
      hq: row.hq,
      hq_city: row.hqCity,
      hq_state: row.hqState,
      country: "US",
      managing_partner_ceo: row.managingPartnerCeo,
      net_revenue_usd: row.netRevenueUsd,
      net_revenue_text: row.netRevenueText,
      fit_score: fit.score,
      fit_tier: fit.tier,
      fit_reason: fitReason,
      target_decision_maker: "Managing Partner, CEO, Growth Partner, or Marketing Director",
      offer_url: "https://leadcaravan.com/accountants",
      crm_record_key: recordKey,
      crm_status: "prospect",
      crm_stage: "Accountant offer prospect",
      source_name: IPA_SOURCE.name,
      source_url: IPA_SOURCE.url,
      source_rank_basis: "Public IPA 500 net-revenue ranking",
      extracted_at: extractedAt,
    };
  });
}

function crmPayload(row) {
  return {
    recordKey: row.crm_record_key,
    externalId: row.crm_record_key,
    name: row.company,
    status: row.crm_status,
    firmType: "CPA / accounting firm",
    industry: "Accounting",
    nicheName: "Accountants",
    stage: row.crm_stage,
    hq: row.hq,
    city: row.hq_city,
    state: row.hq_state,
    country: row.country,
    about: `${row.company} is a US accounting firm listed in the 2026 IPA 500.`,
    overview: `IPA rank ${row.ipa_rank}; reported net revenue ${row.net_revenue_text}; headquarters ${row.hq}.`,
    notes: row.fit_reason,
    customFields: {
      lead_caravan_offer: {
        offer: "accountants-one-off",
        offer_url: row.offer_url,
        lead_source: "ipa_500_2026_mid_market_slice",
        target_services: ["tax", "bookkeeping", "payroll", "advisory"],
        fit_score: row.fit_score,
        fit_tier: row.fit_tier,
        fit_reason: row.fit_reason,
        target_decision_maker: row.target_decision_maker,
      },
      source_evidence: {
        source_name: row.source_name,
        source_url: row.source_url,
        source_rank_basis: row.source_rank_basis,
        ipa_rank: row.ipa_rank,
        net_revenue_usd: row.net_revenue_usd,
        net_revenue_text: row.net_revenue_text,
        hq: row.hq,
        managing_partner_ceo: row.managing_partner_ceo,
        extracted_at: row.extracted_at,
      },
    },
  };
}

function csvEscape(value) {
  const stringValue = String(value ?? "");
  if (/[",\n\r]/.test(stringValue)) return `"${stringValue.replace(/"/g, '""')}"`;
  return stringValue;
}

function toCsv(rows, headers) {
  return `${[headers.join(","), ...rows.map((row) => headers.map((header) => csvEscape(row[header])).join(","))].join("\n")}\n`;
}

function buildReadme(rows, options) {
  const first = rows[0];
  const last = rows.at(-1);
  const totalRevenue = rows.reduce((sum, row) => sum + Number(row.net_revenue_usd || 0), 0);
  return `# US Accounting Firm Research - 2026

Generated: ${new Date().toISOString()}

## What This Contains

- \`us-accounting-firms-ipa500-ranks-${options.rankStart}-${options.rankEnd}-2026.csv\`: ${rows.length} accounting firm leads selected from the 2026 IPA 500.
- \`us-accounting-firms-ipa500-ranks-${options.rankStart}-${options.rankEnd}-2026.json\`: normalized rows, CRM payloads, and source metadata.

## Source Summary

- Source: ${IPA_SOURCE.name}
- Source URL: ${IPA_SOURCE.url}
- Source basis: public net-revenue ranking of US CPA firms.
- Selected slice: IPA ranks ${options.rankStart}-${options.rankEnd}.

## Why This Slice

Lead Caravan's accountant offer is a one-time package for offer pages, qualified intake, booking handoff, and follow-up paths. Ranks ${options.rankStart}-${options.rankEnd} are large enough to have budget and growth needs but are more likely than the top national firms to benefit from focused regional service-line campaigns.

## Coverage Notes

- First selected row: rank ${first.ipa_rank}, ${first.company}, ${first.hq}, ${first.net_revenue_text}.
- Last selected row: rank ${last.ipa_rank}, ${last.company}, ${last.hq}, ${last.net_revenue_text}.
- Total reported net revenue across selected rows: $${totalRevenue.toLocaleString("en-US")}.

## Limitations

- The source provides firm name, headquarters, MP/CEO, and net revenue, but not official website domains. Website fields are intentionally left blank rather than guessed.
- The import treats these as company prospects only. It does not create contacts, locations, offers, or a new CRM niche row.
- The fit score is Lead Caravan prospecting logic based on the accountant-offer ICP and source rank slice; it is not a third-party rating.
`;
}

function splitSetCookie(header) {
  if (!header) return [];
  return header.split(/,(?=\s*[^;,]+=)/).map((entry) => entry.trim()).filter(Boolean);
}

function cookieHeaderFromResponse(response) {
  const cookies =
    typeof response.headers.getSetCookie === "function"
      ? response.headers.getSetCookie()
      : splitSetCookie(response.headers.get("set-cookie"));
  return cookies.map((cookie) => cookie.split(";")[0]).filter(Boolean).join("; ");
}

function csrfFromCookie(cookieHeader) {
  for (const entry of cookieHeader.split(";")) {
    const [name, value] = entry.trim().split("=");
    if ((name === "__Host-wa_aas_csrf" || name === "wa_aas_csrf") && value) return value;
  }
  return "";
}

async function readJsonResponse(response) {
  const text = await response.text();
  if (!text.trim()) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function login(options) {
  if (options.sessionCookie) {
    const cookieHeader = options.sessionCookie.includes("=")
      ? options.sessionCookie
      : `session=${options.sessionCookie}`;
    return { cookieHeader, csrfToken: csrfFromCookie(cookieHeader), source: "provided-session-cookie" };
  }
  if (!options.loginEmail || !options.loginPassword) {
    throw new Error("--import requires --session-cookie or login credentials via flags/env");
  }
  const response = await fetch(`${options.backendOrigin}/backend/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "wa-aas-accounting-firm-import/1.0",
    },
    body: JSON.stringify({ email: options.loginEmail, password: options.loginPassword }),
  });
  const body = await readJsonResponse(response);
  if (!response.ok) {
    throw new Error(`Login failed: HTTP ${response.status} ${typeof body === "string" ? body : JSON.stringify(body)}`);
  }
  const cookieHeader = cookieHeaderFromResponse(response);
  if (!cookieHeader) throw new Error("Login succeeded without cookies");
  return { cookieHeader, csrfToken: csrfFromCookie(cookieHeader), source: "backend-login" };
}

async function crmRequest(options, auth, method, pathName, body = null) {
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    const headers = {
      Cookie: auth.cookieHeader,
      "User-Agent": "wa-aas-accounting-firm-import/1.0",
    };
    if (auth.csrfToken) headers["X-CSRF-Token"] = auth.csrfToken;
    if (body) headers["Content-Type"] = "application/json";
    const response = await fetch(`${options.backendOrigin}${pathName}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    const responseBody = await readJsonResponse(response);
    if (response.status !== 429 || attempt === 4) {
      return { ok: response.ok, status: response.status, body: responseBody, attempts: attempt };
    }
    const retryAfterSeconds =
      Number(response.headers.get("retry-after")) ||
      Number(responseBody?.retryAfterSeconds) ||
      60;
    await sleep((retryAfterSeconds + 1) * 1000);
  }
  throw new Error("unreachable crm retry state");
}

async function importRows(options, rows) {
  const auth = await login(options);
  const results = [];
  for (const row of rows) {
    const payload = crmPayload(row);
    const encodedKey = encodeURIComponent(row.crm_record_key);
    const existing = await crmRequest(options, auth, "GET", `/backend/crm/companies/${encodedKey}`);
    const method = existing.ok ? "PUT" : "POST";
    const pathName = existing.ok ? `/backend/crm/companies/${encodedKey}` : "/backend/crm/companies";
    const write = await crmRequest(options, auth, method, pathName, payload);
    const readBack = write.ok
      ? await crmRequest(options, auth, "GET", `/backend/crm/companies/${encodedKey}`)
      : { ok: false, status: null, body: null };
    results.push({
      recordKey: row.crm_record_key,
      company: row.company,
      operation: method === "PUT" ? "updated" : "created",
      writeStatus: write.status,
      writeOk: write.ok,
      writeAttempts: write.attempts,
      readBackStatus: readBack.status,
      readBackOk: readBack.ok && readBack.body?.id === row.crm_record_key,
      readBackAttempts: readBack.attempts ?? 0,
      error: write.ok ? null : write.body,
    });
    await sleep(100);
  }
  return {
    imported_at: new Date().toISOString(),
    backend_origin: options.backendOrigin,
    auth_source: auth.source,
    attempted: results.length,
    created: results.filter((result) => result.operation === "created" && result.writeOk).length,
    updated: results.filter((result) => result.operation === "updated" && result.writeOk).length,
    failed: results.filter((result) => !result.writeOk || !result.readBackOk).length,
    read_back_ok: results.filter((result) => result.readBackOk).length,
    results,
  };
}

async function main() {
  const options = parseArgs(process.argv);
  await mkdir(options.outputDir, { recursive: true });

  const html = await fetchText(IPA_SOURCE.url);
  const sourceRows = parseIpaRows(html);
  const extractedAt = new Date().toISOString();
  const rows = normalizeRows(sourceRows, options, extractedAt);
  const expected = options.rankEnd - options.rankStart + 1;
  if (rows.length !== expected) {
    throw new Error(`Expected ${expected} rows from IPA ranks ${options.rankStart}-${options.rankEnd}, got ${rows.length}`);
  }

  const headers = [
    "import_rank",
    "ipa_rank",
    "company",
    "hq",
    "hq_city",
    "hq_state",
    "country",
    "managing_partner_ceo",
    "net_revenue_usd",
    "net_revenue_text",
    "fit_score",
    "fit_tier",
    "fit_reason",
    "target_decision_maker",
    "offer_url",
    "crm_record_key",
    "crm_status",
    "crm_stage",
    "source_name",
    "source_url",
    "source_rank_basis",
    "extracted_at",
  ];
  const csvName = `us-accounting-firms-ipa500-ranks-${options.rankStart}-${options.rankEnd}-2026.csv`;
  const jsonName = `us-accounting-firms-ipa500-ranks-${options.rankStart}-${options.rankEnd}-2026.json`;
  const importSummaryName = `us-accounting-firms-ipa500-ranks-${options.rankStart}-${options.rankEnd}-2026-import-summary.json`;

  let importSummary = null;
  if (options.importToCrm) {
    importSummary = await importRows(options, rows);
  }

  await writeFile(path.join(options.outputDir, csvName), toCsv(rows, headers));
  await writeFile(
    path.join(options.outputDir, jsonName),
    `${JSON.stringify(
      {
        generated_at: extractedAt,
        selection: {
          rank_start: options.rankStart,
          rank_end: options.rankEnd,
          count: rows.length,
          rationale:
            "Mid-market/regional accounting firms are a better fit for Lead Caravan's one-off accountant offer than the largest national firms.",
        },
        source: IPA_SOURCE,
        rows,
        crm_payloads: rows.map(crmPayload),
      },
      null,
      2,
    )}\n`,
  );
  await writeFile(path.join(options.outputDir, "README.md"), buildReadme(rows, options));
  if (importSummary) {
    await writeFile(path.join(options.outputDir, importSummaryName), `${JSON.stringify(importSummary, null, 2)}\n`);
  }

  console.log(`Wrote ${rows.length} accounting firm leads to ${options.outputDir}`);
  console.log(`CSV: ${csvName}`);
  console.log(`JSON: ${jsonName}`);
  if (importSummary) {
    console.log(
      `Import: attempted=${importSummary.attempted} created=${importSummary.created} updated=${importSummary.updated} failed=${importSummary.failed} readBackOk=${importSummary.read_back_ok}`,
    );
    if (importSummary.failed > 0) process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
