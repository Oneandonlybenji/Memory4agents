#!/usr/bin/env node

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DEFAULT_OUT_DIR = path.join(
  ROOT,
  ".agents/knowledge-base/Scrolls/apps/CRMscrolls/research/philadelphia-accounting-firms-pbj-2025",
);

const OFFER = {
  key: "accountants-one-off",
  url: "https://leadcaravan.com/accountants",
  targetServices: ["tax", "bookkeeping", "payroll", "advisory", "CPA services"],
};

const SOURCES = {
  publicList: {
    name: "Philadelphia Business Journal 2025 largest accounting firms in Greater Philadelphia",
    url: "https://www.brinkersimpson.com/hubfs/Philadelphias%20Top%2035%20Accounting%20Firms%20by%20CPA%20Count%2C%202025%20-%20Philadelphia%20Business%20Journal.pdf",
    listYear: 2025,
    rankBasis: "Local CPAs in the Philadelphia Metro area",
  },
  currentPreview: {
    name: "Philadelphia Business Journal 2026 largest accounting firms in Greater Philadelphia preview",
    url: "https://www.bizjournals.com/philadelphia/subscriber-only/2026/02/13/here-are-the-biggest-accounting-firms-in-greater.html",
    listYear: 2026,
    limitation:
      "The current 2026 PBJ list is subscriber-gated beyond public preview text and the public list index exposes only the first two rows.",
  },
};

const PHILADELPHIA_PBJ_2025_ROWS = [
  {
    rank: 1,
    company: "PwC",
    sourceName: "PWC",
    websiteDomain: "pwc.com",
    streetAddress: "2001 Market St., Two Commerce Square #1800",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "267-330-3000",
    localCpas: 532,
    localEmployees: 1900,
  },
  {
    rank: 2,
    company: "EY",
    sourceName: "EY",
    websiteDomain: "ey.com/en_us",
    streetAddress: "2005 Market St. #700",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-448-5000",
    localCpas: 402,
    localEmployees: 1637,
  },
  {
    rank: 3,
    company: "KPMG LLP",
    sourceName: "KPMG LLP",
    websiteDomain: "kpmg.com/us",
    streetAddress: "1735 Market St.",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "267-256-7000",
    localCpas: 401,
    localEmployees: 1376,
  },
  {
    rank: 4,
    company: "CBIZ",
    sourceName: "CBIZ",
    websiteDomain: "cbiz.com",
    streetAddress: "1601 Market St. Fl. 4",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-297-2100",
    localCpas: 312,
    localEmployees: 804,
  },
  {
    rank: 5,
    company: "Deloitte",
    sourceName: "DELOITTE",
    websiteDomain: "deloitte.com",
    streetAddress: "1700 Market St.",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-246-2300",
    localCpas: 261,
    localEmployees: 2200,
  },
  {
    rank: 6,
    company: "BDO USA",
    sourceName: "BDO USA",
    websiteDomain: "bdo.com",
    streetAddress: "1801 Market St. #1200",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-564-1900",
    localCpas: 145,
    localEmployees: 403,
  },
  {
    rank: 7,
    company: "CLA (CliftonLarsonAllen LLP)",
    sourceName: "CLA (CLIFTONLARSONALLEN LLP)",
    websiteDomain: "claconnect.com/en",
    streetAddress: "150 S. Warner Rd. #310",
    city: "King of Prussia",
    state: "PA",
    postalCode: "19406",
    phone: "215-643-3900",
    localCpas: 133,
    localEmployees: 313,
  },
  {
    rank: 8,
    company: "Baker Tilly",
    sourceName: "BAKER TILLY",
    websiteDomain: "bakertilly.com",
    streetAddress: "1650 Market St. #4500",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-972-0701",
    localCpas: 133,
    localEmployees: 403,
  },
  {
    rank: 9,
    company: "RSM US LLP",
    sourceName: "RSM US LLP",
    websiteDomain: "rsmus.com",
    streetAddress: "30 S. 17th St. #710",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-765-4600",
    localCpas: 129,
    localEmployees: 535,
  },
  {
    rank: 10,
    company: "Grant Thornton",
    sourceName: "GRANT THORNTON",
    websiteDomain: "grantthornton.com",
    streetAddress: "2001 Market St. #800",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-561-4200",
    localCpas: 113,
    localEmployees: 362,
  },
  {
    rank: 11,
    company: "Kreischer Miller",
    sourceName: "KREISCHER MILLER",
    websiteDomain: "kmco.com",
    streetAddress: "100 Witmer Rd. #350",
    city: "Horsham",
    state: "PA",
    postalCode: "19044",
    phone: "215-441-4600",
    localCpas: 106,
    localEmployees: 257,
  },
  {
    rank: 12,
    company: "EisnerAmper",
    sourceName: "EISNERAMPER",
    websiteDomain: "eisneramper.com",
    streetAddress: "130 N. 18th St. #3000",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-881-8800",
    localCpas: 96,
    localEmployees: 220,
  },
  {
    rank: 13,
    company: "Herbein + Company Inc.",
    sourceName: "HERBEIN + COMPANY INC.",
    websiteDomain: "herbein.com",
    streetAddress: "2763 Century Blvd.",
    city: "Reading",
    state: "PA",
    postalCode: "19610",
    phone: "610-378-1175",
    localCpas: 80,
    localEmployees: 242,
  },
  {
    rank: 14,
    company: "Stephano Slack LLC",
    sourceName: "STEPHANO SLACK LLC",
    websiteDomain: "stephanoslack.com",
    streetAddress: "125 Strafford Ave. #200",
    city: "Wayne",
    state: "PA",
    postalCode: "19087",
    phone: "610-687-1600",
    localCpas: 55,
    localEmployees: 110,
  },
  {
    rank: 15,
    company: "Maillie LLP",
    sourceName: "MAILLIE LLP",
    websiteDomain: "maillie.com",
    streetAddress: "500 N. Lewis Rd.",
    city: "Royersford",
    state: "PA",
    postalCode: "19468",
    phone: "610-935-1420",
    localCpas: 54,
    localEmployees: 105,
  },
  {
    rank: 16,
    company: "Bowman & Company LLP",
    sourceName: "BOWMAN & COMPANY LLP",
    websiteDomain: "bowman.cpa",
    streetAddress: "601 White Horse Rd.",
    city: "Voorhees",
    state: "NJ",
    postalCode: "08043",
    phone: "856-435-6200",
    localCpas: 52,
    localEmployees: 132,
  },
  {
    rank: 17,
    company: "Isdaner & Co. LLC",
    sourceName: "ISDANER & CO. LLC",
    websiteDomain: "isdanerllc.com",
    streetAddress: "Three Bala Plaza #501",
    city: "Bala Cynwyd",
    state: "PA",
    postalCode: "19004",
    phone: "610-668-4200",
    localCpas: 45,
    localEmployees: 75,
  },
  {
    rank: 18,
    company: "Wipfli LLP",
    sourceName: "WIPFLI LLP",
    websiteDomain: "wipfli.com",
    streetAddress: "1717 Arch St. #750",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-989-3631",
    localCpas: 41,
    localEmployees: 117,
  },
  {
    rank: 19,
    company: "Global Tax Management",
    sourceName: "GLOBAL TAX MANAGEMENT",
    websiteDomain: "gtmtax.com",
    streetAddress: "656 E. Swedesford Rd. #200",
    city: "Wayne",
    state: "PA",
    postalCode: "19087",
    phone: "484-395-4036",
    localCpas: 31,
    localEmployees: 150,
  },
  {
    rank: 20,
    company: "Brinker Simpson & Co. LLC",
    sourceName: "BRINKER SIMPSON & CO. LLC",
    websiteDomain: "brinkersimpson.com",
    streetAddress: "1400 N. Providence Rd. Bldg. 2 #2000E",
    city: "Media",
    state: "PA",
    postalCode: "19063",
    phone: "610-544-5900",
    localCpas: 30,
    localEmployees: 73,
  },
  {
    rank: 21,
    company: "Baratz & Associates P.A.",
    sourceName: "BARATZ & ASSOCIATES P.A.",
    websiteDomain: "baratzcpa.com",
    streetAddress: "4B Eves Dr. #100",
    city: "Marlton",
    state: "NJ",
    postalCode: "08053",
    phone: "856-985-5688",
    localCpas: 30,
    localEmployees: 72,
  },
  {
    rank: 22,
    company: "Withum",
    sourceName: "WITHUM",
    websiteDomain: "withum.com",
    streetAddress: "1835 Market St. #1710",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-546-2140",
    localCpas: 29,
    localEmployees: 94,
  },
  {
    rank: 23,
    company: "DunlapSLK PC",
    sourceName: "DUNLAPSLK PC",
    websiteDomain: "dunlapslk.com",
    streetAddress: "1300 Horizon Dr. #106",
    city: "Chalfont",
    state: "PA",
    postalCode: "18914",
    phone: "267-594-3755",
    localCpas: 29,
    localEmployees: 64,
  },
  {
    rank: 24,
    company: "Armanino",
    sourceName: "ARMANINO",
    websiteDomain: "armanino.com",
    streetAddress: "1600 Market St. #3300",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-665-3960",
    localCpas: 28,
    localEmployees: 90,
  },
  {
    rank: 25,
    company: "Barsz Gowie Amon & Fultz",
    sourceName: "BARSZ GOWIE AMON & FULTZ",
    websiteDomain: "barszgowie.com",
    streetAddress: "1400 N. Providence Rd. Building 2 #1040",
    city: "Media",
    state: "PA",
    postalCode: "19063",
    phone: "610-565-1120",
    localCpas: 25,
    localEmployees: 70,
  },
  {
    rank: 26,
    company: "Fischer Cunnane & Associates",
    sourceName: "FISCHER CUNNANE & ASSOCIATES",
    websiteDomain: "fischercunnane.com",
    streetAddress: "11 Turner Ln.",
    city: "West Chester",
    state: "PA",
    postalCode: "19380",
    phone: "610-431-1003",
    localCpas: 18,
    localEmployees: 42,
  },
  {
    rank: 27,
    company: "Alloy Silverstein",
    sourceName: "ALLOY SILVERSTEIN",
    websiteDomain: "alloysilverstein.com",
    streetAddress: "900 N. Kings Hwy. #100",
    city: "Cherry Hill",
    state: "NJ",
    postalCode: "08034",
    phone: "856-667-4100",
    localCpas: 17,
    localEmployees: 49,
  },
  {
    rank: 28,
    company: "Wouch Maloney & Co. LLP",
    sourceName: "WOUCH MALONEY & CO. LLP",
    websiteDomain: "wm-cpa.com",
    streetAddress: "415 Sargon Wy. #J",
    city: "Horsham",
    state: "PA",
    postalCode: "19044",
    phone: "215-675-8364",
    localCpas: 17,
    localEmployees: 38,
  },
  {
    rank: 29,
    company: "Forvis Mazars",
    sourceName: "FORVIS MAZARS",
    websiteDomain: "forvismazars.us",
    streetAddress: "501 Office Center Dr. #300",
    city: "Fort Washington",
    state: "PA",
    postalCode: "19034",
    phone: "215-259-1000",
    localCpas: 15,
    localEmployees: 54,
  },
  {
    rank: 30,
    company: "Haefele Flanagan & Co. PC",
    sourceName: "HAEFELE FLANAGAN & CO. PC",
    websiteDomain: "hfco.com",
    streetAddress: "1000 S. Lenola Rd. Bldg 2 #200",
    city: "Maple Shade",
    state: "NJ",
    postalCode: "08052",
    phone: "856-722-5300",
    localCpas: 14,
    localEmployees: 41,
  },
  {
    rank: 31,
    company: "Whisman Giordano & Associates LLC",
    sourceName: "WHISMAN GIORDANO & ASSOCIATES LLC",
    websiteDomain: "whismangiordano.com",
    streetAddress: "111 Continental Dr. #210",
    city: "Newark",
    state: "DE",
    postalCode: "19713",
    phone: "302-266-0202",
    localCpas: 12,
    localEmployees: 40,
  },
  {
    rank: 32,
    company: "GMS Surgent",
    sourceName: "GMS SURGENT",
    websiteDomain: "gmssurgent.com",
    streetAddress: "237 W. Lancaster Ave. #1000",
    city: "Devon",
    state: "PA",
    postalCode: "19333",
    phone: "610-975-9122",
    localCpas: 6,
    localEmployees: 30,
  },
  {
    rank: 33,
    company: "EP Caine and Associates CPA LLC",
    sourceName: "EP CAINE AND ASSOCIATES CPA LLC",
    websiteDomain: "cainecpa.com",
    streetAddress: "175 Strafford Ave. #200",
    city: "Wayne",
    state: "PA",
    postalCode: "19087",
    phone: "610-525-2933",
    localCpas: 6,
    localEmployees: 15,
  },
  {
    rank: 34,
    company: "J. Miller & Associates LLC",
    sourceName: "J. MILLER & ASSOCIATES LLC",
    websiteDomain: "nonprofitcpas.net",
    streetAddress: "1617 John F. Kennedy Blvd. 20th Floor",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "215-600-1701",
    localCpas: 5,
    localEmployees: 9,
  },
  {
    rank: 35,
    company: "Milligan & Company LLC",
    sourceName: "MILLIGAN & COMPANY LLC",
    websiteDomain: "milligancpa.com",
    streetAddress: "105 N. 22nd St.",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19103",
    phone: "267-546-5195",
    localCpas: 3,
    localEmployees: 18,
  },
];

function parseArgs(argv) {
  const options = {
    outputDir: DEFAULT_OUT_DIR,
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
    else if (arg === "--backend-origin") options.backendOrigin = next().replace(/\/$/, "");
    else if (arg === "--login-email") options.loginEmail = next();
    else if (arg === "--login-password") options.loginPassword = next();
    else if (arg === "--session-cookie" || arg === "--crm-session-cookie") options.sessionCookie = next();
    else if (arg === "--import") options.importToCrm = true;
    else if (arg === "--help" || arg === "-h") {
      console.log(`Usage: node build-philadelphia-accounting-firm-research.mjs [options]

Options:
  --output-dir <dir>          Output directory. Default: ${DEFAULT_OUT_DIR}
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

  return options;
}

function slug(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function websiteUrl(domainOrPath) {
  const value = String(domainOrPath ?? "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function fullAddress(row) {
  return `${row.streetAddress}, ${row.city}, ${row.state} ${row.postalCode}`;
}

function fitForRow(row) {
  if (row.rank <= 10) {
    return {
      score: 7.2,
      tier: "major Philadelphia office",
      note:
        "Large national accounting firm with a substantial Philadelphia office; stronger as an enterprise account or office-level campaign than as a simple local-firm one-off.",
    };
  }
  if (row.rank <= 24) {
    return {
      score: 9.0,
      tier: "scaled regional or local-market leader",
      note:
        "Large enough to have growth capacity and a meaningful local CPA base, while still plausible for focused service-line campaigns and direct regional outreach.",
    };
  }
  return {
    score: 8.6,
    tier: "local specialist or smaller regional practice",
    note:
      "Local-market firm with enough published staff signal for targeted outreach and a practical fit for a one-time offer page, intake, booking, and follow-up package.",
  };
}

function normalizeRows(sourceRows, extractedAt) {
  return sourceRows.map((row) => {
    const fit = fitForRow(row);
    const recordKey = `accounting-philly-pbj2025-${String(row.rank).padStart(3, "0")}-${slug(row.company)}`;
    const address = fullAddress(row);
    const website = websiteUrl(row.websiteDomain);
    const fitReason =
      `${row.company} ranks #${row.rank} on Philadelphia Business Journal's 2025 Greater Philadelphia accounting firms list by local CPAs. ${fit.note}`;
    return {
      research_rank: row.rank,
      local_cpa_rank: row.rank,
      company: row.company,
      source_display_name: row.sourceName,
      website_domain: row.websiteDomain,
      website_url: website,
      address,
      street_address: row.streetAddress,
      city: row.city,
      state: row.state,
      postal_code: row.postalCode,
      country: "US",
      phone: row.phone,
      local_cpas: row.localCpas,
      local_employees: row.localEmployees,
      fit_score: fit.score,
      fit_tier: fit.tier,
      fit_reason: fitReason,
      target_decision_maker: "Managing Partner, Growth Partner, Marketing Director, or Philadelphia office leader",
      offer_url: OFFER.url,
      crm_record_key: recordKey,
      crm_status: "prospect",
      crm_stage: "Philadelphia accountant offer prospect",
      source_name: SOURCES.publicList.name,
      source_url: SOURCES.publicList.url,
      source_rank_basis: SOURCES.publicList.rankBasis,
      source_list_year: SOURCES.publicList.listYear,
      current_source_note: SOURCES.currentPreview.limitation,
      extracted_at: extractedAt,
    };
  });
}

function validateRows(rows) {
  const expectedCount = 35;
  if (rows.length !== expectedCount) {
    throw new Error(`Expected ${expectedCount} Philadelphia PBJ rows, got ${rows.length}`);
  }
  const keys = new Set();
  rows.forEach((row, index) => {
    if (row.local_cpa_rank !== index + 1) {
      throw new Error(`Expected row ${index + 1} to have rank ${index + 1}, got ${row.local_cpa_rank}`);
    }
    if (keys.has(row.crm_record_key)) throw new Error(`Duplicate CRM key: ${row.crm_record_key}`);
    keys.add(row.crm_record_key);
    if (!row.website_url) throw new Error(`Missing website URL for ${row.company}`);
    if (!Number.isFinite(row.local_cpas)) throw new Error(`Missing local CPA count for ${row.company}`);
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
    website: row.website_url,
    hq: `${row.city}, ${row.state}`,
    address: row.address,
    employeeCount: String(row.local_employees),
    city: row.city,
    state: row.state,
    country: row.country,
    about: `${row.company} is an accounting firm or Philadelphia-area office listed in Philadelphia Business Journal's 2025 Greater Philadelphia accounting firm ranking.`,
    overview: `PBJ local CPA rank #${row.local_cpa_rank}; ${row.local_cpas} local CPAs; ${row.local_employees} local employees; local office ${row.address}.`,
    notes: row.fit_reason,
    customFields: {
      lead_caravan_offer: {
        offer: OFFER.key,
        offer_url: row.offer_url,
        lead_source: "pbj_philadelphia_top35_local_cpas_2025",
        target_services: OFFER.targetServices,
        fit_score: row.fit_score,
        fit_tier: row.fit_tier,
        fit_reason: row.fit_reason,
        target_decision_maker: row.target_decision_maker,
        market: "Greater Philadelphia",
      },
      source_evidence: {
        source_name: row.source_name,
        source_url: row.source_url,
        source_rank_basis: row.source_rank_basis,
        source_list_year: row.source_list_year,
        current_source_name: SOURCES.currentPreview.name,
        current_source_url: SOURCES.currentPreview.url,
        current_source_limitation: row.current_source_note,
        source_display_name: row.source_display_name,
        local_cpa_rank: row.local_cpa_rank,
        local_cpas: row.local_cpas,
        local_employees: row.local_employees,
        website_domain: row.website_domain,
        website_url: row.website_url,
        local_office: {
          address: row.address,
          street_address: row.street_address,
          city: row.city,
          state: row.state,
          postal_code: row.postal_code,
          phone: row.phone,
        },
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

function buildReadme(rows) {
  const first = rows[0];
  const last = rows.at(-1);
  const totalLocalCpas = rows.reduce((sum, row) => sum + row.local_cpas, 0);
  const totalLocalEmployees = rows.reduce((sum, row) => sum + row.local_employees, 0);
  return `# Philadelphia Accounting Firm Research - PBJ 2025

Generated: ${new Date().toISOString()}

## What This Contains

- \`philadelphia-accounting-firms-pbj-top35-local-cpas-2025.csv\`: ${rows.length} Greater Philadelphia accounting firm leads selected from Philadelphia Business Journal's 2025 local-CPA ranking.
- \`philadelphia-accounting-firms-pbj-top35-local-cpas-2025.json\`: normalized rows, CRM payloads, and source metadata.

## Source Summary

- Public source: ${SOURCES.publicList.name}
- Public source URL: ${SOURCES.publicList.url}
- Rank basis: ${SOURCES.publicList.rankBasis}.
- Current-list check: ${SOURCES.currentPreview.name}
- Current-list URL: ${SOURCES.currentPreview.url}

## Why This Source

The user asked for top firms in the Philadelphia area. PBJ's local-CPA ranking is a better fit than a national revenue table because it ranks firms by local Philadelphia-area accounting presence, including local office address, phone, local CPAs, and local employees.

## Coverage Notes

- First selected row: rank ${first.local_cpa_rank}, ${first.company}, ${first.local_cpas} local CPAs, ${first.local_employees} local employees.
- Last selected row: rank ${last.local_cpa_rank}, ${last.company}, ${last.local_cpas} local CPAs, ${last.local_employees} local employees.
- Total local CPAs across selected rows: ${totalLocalCpas.toLocaleString("en-US")}.
- Total local employees across selected rows: ${totalLocalEmployees.toLocaleString("en-US")}.

## Limitations

- The latest PBJ 2026 list found during research is subscriber-gated beyond public preview text; the public index preview exposes only the first two rows. This bundle therefore uses the latest fully public ranked cohort found: PBJ 2025 top 35 by local CPAs.
- The import treats these as company prospects only. It does not create contacts, locations, offers, or a new CRM niche row.
- Fit score is Lead Caravan prospecting logic based on the accountant-offer ICP and local source evidence; it is not a PBJ rating.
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
      "User-Agent": "wa-aas-philadelphia-accounting-firm-import/1.0",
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
      "User-Agent": "wa-aas-philadelphia-accounting-firm-import/1.0",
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
    await sleep(250);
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

  const extractedAt = new Date().toISOString();
  const rows = normalizeRows(PHILADELPHIA_PBJ_2025_ROWS, extractedAt);
  validateRows(rows);

  const headers = [
    "research_rank",
    "local_cpa_rank",
    "company",
    "source_display_name",
    "website_domain",
    "website_url",
    "address",
    "street_address",
    "city",
    "state",
    "postal_code",
    "country",
    "phone",
    "local_cpas",
    "local_employees",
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
    "source_list_year",
    "current_source_note",
    "extracted_at",
  ];
  const csvName = "philadelphia-accounting-firms-pbj-top35-local-cpas-2025.csv";
  const jsonName = "philadelphia-accounting-firms-pbj-top35-local-cpas-2025.json";
  const importSummaryName = "philadelphia-accounting-firms-pbj-top35-local-cpas-2025-import-summary.json";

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
          count: rows.length,
          market: "Greater Philadelphia",
          rationale:
            "PBJ local-CPA count ranks the largest accounting firms by Philadelphia-area presence, which is the requested local market lens for the accountant offer.",
          source_limitation: SOURCES.currentPreview.limitation,
        },
        sources: SOURCES,
        rows,
        crm_payloads: rows.map(crmPayload),
      },
      null,
      2,
    )}\n`,
  );
  await writeFile(path.join(options.outputDir, "README.md"), buildReadme(rows));
  if (importSummary) {
    await writeFile(path.join(options.outputDir, importSummaryName), `${JSON.stringify(importSummary, null, 2)}\n`);
  }

  console.log(`Wrote ${rows.length} Philadelphia accounting firm leads to ${options.outputDir}`);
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
