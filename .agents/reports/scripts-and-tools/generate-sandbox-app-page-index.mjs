#!/usr/bin/env bun

import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const args = process.argv.slice(2);

function readOption(name, fallback = undefined) {
  const prefix = `${name}=`;
  const inline = args.find((arg) => arg.startsWith(prefix));
  if (inline) {
    return inline.slice(prefix.length);
  }

  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : fallback;
}

const sourcePath = path.resolve(
  repoRoot,
  readOption(
    "--source",
    ".agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv",
  ),
);
const markdownOutput = readOption("--markdown-out");
const csvOutput = readOption("--csv-out");
const generatedDate = readOption("--date", "2026-07-16");
const sourceLabel = readOption(
  "--source-label",
  ".agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv",
);

const targetSurfaces = [
  "app-shell",
  "front-end",
  "chat",
  "crm",
  "projects",
  "success",
  "finance",
  "creative",
  "product",
  "legal",
  "tech",
  "game",
];

const surfaceLabels = {
  "app-shell": "App Shell",
  "front-end": "Public front-end",
  chat: "Chat",
  crm: "CRM",
  projects: "Projects",
  success: "Customer Success",
  finance: "Finance",
  creative: "Creative",
  product: "Product",
  legal: "Legal",
  tech: "Tech",
  game: "Game",
};

const surfaceSourcePaths = {
  "app-shell": "apps/app-shell-app/src/app/route-contract.ts",
  "front-end": "apps/app-shell-app/platform/public-ui/src/routes.ts",
  chat: "apps/chat-app/src/app/route-contract.ts",
  crm: "apps/app-shell-app/contracts/crm/src/routes.ts",
  projects: "apps/project-management-app/src/app/route-contract.ts",
  success: "apps/customer-success-app/src/app/route-contract.ts",
  finance: "apps/finance-app/src/app/route-contract.ts",
  creative: "apps/creative-app/src/app/route-contract.ts",
  product: "apps/product-app/src/app/route-contract.ts",
  legal: "apps/legal-app/src/app/route-contract.ts",
  tech: "apps/tech-app/src/app/route-contract.ts",
  game: "apps/game-app/src/app/[[...path]]/page.next.tsx",
};

const pageKindPriority = {
  canonical: 5,
  "canonical-public": 5,
  "canonical-missing-contract": 4,
  "compat-redirect": 3,
  "legacy-redirect": 2,
  "implemented-uncontracted": 1,
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];

    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.replace(/\r$/, ""));
    rows.push(row);
  }

  const [header, ...values] = rows;
  return values
    .filter((value) => value.some((entry) => entry.length > 0))
    .map((value) => Object.fromEntries(header.map((column, index) => [column, value[index] ?? ""])));
}

function csvValue(value) {
  const text = value == null ? "" : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function normalizeRoute(route) {
  if (!route || route === "/") {
    return "/";
  }

  return `/${route}`
    .replace(/\/{2,}/g, "/")
    .replace(/\/$/, "");
}

function normalizeSandboxRoute(route) {
  const normalized = normalizeRoute(route);
  if (normalized === "/") {
    return "/sandbox";
  }
  return normalized.startsWith("/sandbox")
    ? normalized
    : normalizeRoute(`/sandbox${normalized}`);
}

function sandboxSuffix(route) {
  const suffix = normalizeSandboxRoute(route).slice("/sandbox".length);
  return suffix || "/";
}

function routeTokens(route) {
  const synonyms = {
    todo: "tasks",
    "to-do": "tasks",
    task: "tasks",
    timelog: "time",
    "time-log": "time",
    conversations: "conversation",
    contacts: "contact",
    companies: "company",
    clients: "client",
    projects: "project",
    products: "product",
    integrations: "integration",
    automations: "automation",
    workflows: "workflow",
    reports: "report",
    approvals: "approval",
  };
  const ignored = new Set([
    "sandbox",
    "dashboard",
    "page",
    "home",
    "overview",
    "management",
    "account",
    "create",
    "information",
    "info",
    "route",
    "id",
    "path",
    "token",
  ]);

  return new Set(
    normalizeRoute(route)
      .split("/")
      .flatMap((segment) => segment.replace(/^:/, "").split(/[-_]/))
      .map((token) => synonyms[token] ?? token)
      .filter((token) => token.length > 1 && !ignored.has(token)),
  );
}

function diceScore(leftRoute, rightRoute) {
  const left = routeTokens(leftRoute);
  const right = routeTokens(rightRoute);
  if (left.size === 0 || right.size === 0) {
    return 0;
  }

  const intersection = [...left].filter((token) => right.has(token)).length;
  return (2 * intersection) / (left.size + right.size);
}

function redirectTarget(row) {
  const match = row.notes?.match(/^Redirects to (.+)$/);
  return match?.[1] ? normalizeRoute(match[1]) : null;
}

function inferOwnerHint(route) {
  const suffix = sandboxSuffix(route);
  const firstSegment = suffix.split("/").filter(Boolean)[0] ?? "";
  const publicPaths = new Set([
    "about",
    "api",
    "careers",
    "changelog",
    "community",
    "contact",
    "cookies",
    "docs",
    "features",
    "help",
    "integrations-marketplace",
    "press",
    "pricing",
    "privacy",
    "security",
    "status",
    "terms",
  ]);

  if (publicPaths.has(firstSegment)) return "front-end";
  if (["launchpad", "onboarding", "profile", "workspace"].includes(firstSegment)) return "app-shell";
  if (["contacts", "companies", "crm", "niches"].includes(firstSegment)) return "crm";
  if ([
    "accounts-payable",
    "accounts-receivable",
    "bank-accounts",
    "board",
    "card-management",
    "expenses",
    "income",
    "invoice-customizer",
    "invoices",
    "ledger",
  ].includes(firstSegment)) return "finance";
  if ([
    "airtable",
    "analytics",
    "campaigns",
    "cms",
    "editor",
    "email-lists",
    "landing-pages",
    "marketing",
    "media",
    "promotions",
  ].includes(firstSegment)) return "creative";
  if ([
    "factories",
    "product",
    "product-overview",
    "retail-locations",
    "reviews",
    "shipments",
    "warehouses",
  ].includes(firstSegment)) return "product";
  if ([
    "activity",
    "appointment-matrix",
    "library",
    "meetings",
    "object-library",
    "people",
    "projects",
    "tasks",
    "workload",
  ].includes(firstSegment)) return "projects";
  if ([
    "agents",
    "api-docs",
    "datasets",
    "database-management",
    "extra-pages",
    "hooks-management",
    "models",
    "responsive-demo",
    "tech",
  ].includes(firstSegment)) return "tech";

  return null;
}

function uniqueBy(rows, keyFn, preferFn = () => 0) {
  const output = new Map();
  for (const row of rows) {
    const key = keyFn(row);
    const existing = output.get(key);
    if (!existing || preferFn(row) > preferFn(existing)) {
      output.set(key, row);
    }
  }
  return [...output.values()];
}

function markdownLink(label, filePath) {
  return `[${label}](../../../../${filePath})`;
}

const rows = parseCsv(fs.readFileSync(sourcePath, "utf8"));

const sandboxRows = uniqueBy(
  rows
    .filter((row) => row.surface_id === "sandbox")
    .map((row) => ({ ...row, normalized_route: normalizeSandboxRoute(row.route) })),
  (row) => row.normalized_route,
  (row) => pageKindPriority[row.page_kind] ?? 0,
).sort((left, right) => left.normalized_route.localeCompare(right.normalized_route));

const nativeRows = uniqueBy(
  rows
    .filter((row) => targetSurfaces.includes(row.surface_id))
    .map((row) => ({ ...row, normalized_route: normalizeRoute(row.route) })),
  (row) => `${row.surface_id}|${row.page_kind}|${row.normalized_route}`,
).sort((left, right) => (
  targetSurfaces.indexOf(left.surface_id) - targetSurfaces.indexOf(right.surface_id) ||
  left.normalized_route.localeCompare(right.normalized_route) ||
  left.page_kind.localeCompare(right.page_kind)
));

const canonicalNativeRows = nativeRows.filter((row) => (
  row.page_kind === "canonical" ||
  row.page_kind === "canonical-public" ||
  row.page_kind === "canonical-missing-contract" ||
  row.page_kind === "implemented-uncontracted"
));

const nativeByRoute = new Map();
for (const row of nativeRows) {
  const candidates = nativeByRoute.get(row.normalized_route) ?? [];
  candidates.push(row);
  nativeByRoute.set(row.normalized_route, candidates);
}

function mapSandboxRow(row) {
  const explicitTarget = redirectTarget(row);
  if (explicitTarget) {
    const sandboxTarget = explicitTarget.startsWith("/sandbox")
      ? sandboxRows.find((candidate) => (
        candidate.normalized_route === normalizeSandboxRoute(explicitTarget)
      ))
      : null;
    const exactTargets = sandboxTarget
      ? [{
        surface_id: "sandbox",
        normalized_route: sandboxTarget.normalized_route,
        page_kind: sandboxTarget.page_kind,
      }]
      : nativeByRoute.get(explicitTarget) ?? [];
    return {
      ...row,
      match_class: "authoritative-redirect",
      matches: exactTargets.length > 0
        ? exactTargets
        : [{
          surface_id: "unresolved",
          normalized_route: explicitTarget,
          page_kind: "redirect-target-not-in-index",
        }],
      match_basis: `Sandbox route contract redirects to ${explicitTarget}.`,
    };
  }

  const suffix = sandboxSuffix(row.normalized_route);
  const exactTargets = nativeByRoute.get(suffix) ?? [];
  if (exactTargets.length > 0) {
    return {
      ...row,
      match_class: exactTargets.length === 1 ? "exact-native-path" : "ambiguous-exact-path",
      matches: exactTargets,
      match_basis: `Removing the /sandbox prefix produces the indexed app path ${suffix}.`,
    };
  }

  const ownerHint = inferOwnerHint(row.normalized_route);
  const scoredAll = canonicalNativeRows
    .map((candidate) => ({
      candidate,
      score: diceScore(suffix, candidate.normalized_route),
    }))
    .filter(({ score }) => score >= 0.45);
  const hintedScores = ownerHint
    ? scoredAll.filter(({ candidate }) => candidate.surface_id === ownerHint)
    : [];
  const scored = (hintedScores.length > 0 ? hintedScores : scoredAll)
    .sort((left, right) => (
      right.score - left.score ||
      targetSurfaces.indexOf(left.candidate.surface_id) - targetSurfaces.indexOf(right.candidate.surface_id) ||
      left.candidate.normalized_route.localeCompare(right.candidate.normalized_route)
    ));

  if (scored.length === 0) {
    return {
      ...row,
      match_class: "sandbox-only",
      matches: [],
      match_basis: "No explicit redirect, exact native path, or strong route-token match was found.",
    };
  }

  const bestScore = scored[0].score;
  const bestMatches = scored
    .filter(({ score }) => score === bestScore)
    .slice(0, 3);
  const nextScore = scored.find(({ score }) => score < bestScore)?.score ?? 0;
  const confident = bestScore >= 0.65 && bestMatches.length === 1 && bestScore - nextScore >= 0.15;

  return {
    ...row,
    match_class: confident ? "likely-semantic-match" : "ambiguous-semantic-match",
    matches: bestMatches.map(({ candidate }) => candidate),
    match_basis: `Route-token similarity ${bestScore.toFixed(2)}; inferred only, not an ownership contract.`,
  };
}

const crosswalk = sandboxRows.map(mapSandboxRow);

const matchCounts = Object.fromEntries(
  [...new Set(crosswalk.map((row) => row.match_class))]
    .sort()
    .map((matchClass) => [
      matchClass,
      crosswalk.filter((row) => row.match_class === matchClass).length,
    ]),
);

const sandboxKindCounts = Object.fromEntries(
  [...new Set(sandboxRows.map((row) => row.page_kind))]
    .sort()
    .map((pageKind) => [
      pageKind,
      sandboxRows.filter((row) => row.page_kind === pageKind).length,
    ]),
);

const markdown = [];
markdown.push("# Sandbox-to-App Page Index");
markdown.push("");
markdown.push(`Date: ${generatedDate}`);
markdown.push("");
markdown.push("Execution checklist:");
markdown.push("[`sandbox-to-app-page-index-2026-07-16.md`](../../../Scrolls/checklists/sandbox-to-app-page-index-2026-07-16.md)");
markdown.push("");
markdown.push("Focused companion report:");
markdown.push("[Customer Success, Product, Legal, Tech, and Game Page Index](SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026-07-16.md)");
markdown.push("[Chat, CRM, Projects, Finance, and Creative Page Index](CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026-07-16.md)");
markdown.push("");
markdown.push("Source inventory:");
markdown.push(`- Current route snapshot: \`${sourceLabel}\``);
markdown.push("- Canonical route contracts and router inventories listed in the per-app table below.");
markdown.push("");
markdown.push("## Purpose and interpretation");
markdown.push("");
markdown.push("This index answers two separate questions:");
markdown.push("");
markdown.push("1. Which page paths currently exist in the merged Sandbox/Tools router?");
markdown.push("2. Which page paths currently exist in the native App Shell and app route inventories?");
markdown.push("");
markdown.push("The crosswalk does not claim feature parity. An explicit Sandbox compatibility redirect is an authoritative ownership handoff. An exact path match is structural evidence. Semantic matches are inferred candidates and remain labeled as such. Runtime/browser readiness was not tested by this indexing pass.");
markdown.push("");
markdown.push("## Inventory totals");
markdown.push("");
markdown.push("| Inventory | Count |");
markdown.push("| --- | ---: |");
markdown.push(`| Unique Sandbox logical page paths | ${sandboxRows.length} |`);
markdown.push(`| Sandbox canonical paths | ${sandboxKindCounts.canonical ?? 0} |`);
markdown.push(`| Sandbox compatibility redirects | ${sandboxKindCounts["compat-redirect"] ?? 0} |`);
markdown.push(`| Sandbox legacy redirects | ${sandboxKindCounts["legacy-redirect"] ?? 0} |`);
markdown.push(`| Sandbox implementation/inventory-only paths | ${sandboxKindCounts["implemented-uncontracted"] ?? 0} |`);
markdown.push(`| Native app route rows in this index | ${nativeRows.length} |`);
markdown.push("");
markdown.push("## Crosswalk totals");
markdown.push("");
markdown.push("| Mapping class | Count | Meaning |");
markdown.push("| --- | ---: | --- |");
for (const [matchClass, count] of Object.entries(matchCounts)) {
  const meanings = {
    "authoritative-redirect": "The Sandbox route contract explicitly hands the path to another route.",
    "exact-native-path": "Removing `/sandbox` produces one indexed native app path.",
    "ambiguous-exact-path": "Removing `/sandbox` produces a path owned by more than one indexed surface.",
    "likely-semantic-match": "One strong route-token match exists; this is an inferred candidate.",
    "ambiguous-semantic-match": "Multiple or weaker semantic candidates exist.",
    "sandbox-only": "No explicit, exact, or strong semantic app match was found.",
  };
  markdown.push(`| \`${matchClass}\` | ${count} | ${meanings[matchClass] ?? ""} |`);
}
markdown.push("");
markdown.push("## Per-app page inventory");
markdown.push("");
markdown.push("| Surface | Canonical | Redirects | Inventory-only | Total indexed rows | Route source |");
markdown.push("| --- | ---: | ---: | ---: | ---: | --- |");
for (const surfaceId of targetSurfaces) {
  const surfaceRows = nativeRows.filter((row) => row.surface_id === surfaceId);
  const canonicalCount = surfaceRows.filter((row) => (
    row.page_kind === "canonical" ||
    row.page_kind === "canonical-public" ||
    row.page_kind === "canonical-missing-contract"
  )).length;
  const redirectCount = surfaceRows.filter((row) => row.page_kind.endsWith("-redirect")).length;
  const inventoryCount = surfaceRows.filter((row) => row.page_kind === "implemented-uncontracted").length;
  markdown.push(
    `| ${surfaceLabels[surfaceId]} | ${canonicalCount} | ${redirectCount} | ${inventoryCount} | ${surfaceRows.length} | ${markdownLink(surfaceSourcePaths[surfaceId], surfaceSourcePaths[surfaceId])} |`,
  );
}
markdown.push("");
markdown.push("## Sandbox-to-app crosswalk — all unique Sandbox paths");
markdown.push("");
markdown.push("| Sandbox route | Provenance | Mapping | Native route candidate(s) | Basis |");
markdown.push("| --- | --- | --- | --- | --- |");
for (const row of crosswalk) {
  const targets = row.matches.length > 0
    ? row.matches
      .map((match) => `${surfaceLabels[match.surface_id] ?? match.surface_id}: \`${match.normalized_route}\` (${match.page_kind})`)
      .join("<br>")
    : "—";
  markdown.push(
    `| \`${row.normalized_route}\` | \`${row.page_kind}\` | \`${row.match_class}\` | ${targets} | ${row.match_basis.replaceAll("|", "\\|")} |`,
  );
}
markdown.push("");
markdown.push("## Native app routes — complete compact listing");
markdown.push("");
for (const surfaceId of targetSurfaces) {
  const surfaceRows = nativeRows.filter((row) => row.surface_id === surfaceId);
  markdown.push(`<details><summary>${surfaceLabels[surfaceId]} — ${surfaceRows.length} indexed route rows</summary>`);
  markdown.push("");
  markdown.push("```text");
  for (const row of surfaceRows) {
    markdown.push(`${row.page_kind.padEnd(28)} ${row.normalized_route}`);
  }
  markdown.push("```");
  markdown.push("");
  markdown.push("</details>");
  markdown.push("");
}
markdown.push("## Main ownership observations");
markdown.push("");
markdown.push("- Explicit Sandbox redirects are the strongest migration evidence and should be preferred over name similarity.");
markdown.push("- Exact `/product/**` and `/tech/**` overlaps show that substantial native Product and Tech route families coexist with Sandbox implementations; route presence alone does not prove the native version has identical controls or data.");
markdown.push("- Public/company paths such as About, Careers, Contact, Docs, Pricing, Privacy, Security, Status, and Terms also exist in the public front-end inventory.");
markdown.push("- App Shell owns workspace/account/tool entry paths such as Launchpad, Onboarding, Profile, `/tools`, and `/tools/workflow-builder`.");
markdown.push("- Sandbox-only and ambiguous rows are the review queue for future promotion, consolidation, or deletion decisions.");
markdown.push("");
markdown.push("## Source and proof limits");
markdown.push("");
markdown.push("- The route snapshot was regenerated from current source during this task. Normal writes to `.agents/reports/**` were blocked by the checkout's read-only process view, so the generator was redirected to a temporary output for reconciliation.");
markdown.push("- The Markdown and CSV are source indexes. They do not prove local, authenticated, browser, backend, or public runtime readiness.");
markdown.push("- `implemented-uncontracted` means a router/model inventory path was found outside the canonical route contract. It may be active, stale, aliased, or intentionally internal.");
markdown.push("- Semantic matches are deliberately conservative and should be reviewed before changing route ownership.");
markdown.push("");

const csvColumns = [
  "sandbox_route",
  "sandbox_page_kind",
  "sandbox_route_state",
  "sandbox_source_status",
  "match_class",
  "target_surface_ids",
  "target_routes",
  "target_page_kinds",
  "match_basis",
  "sandbox_route_source",
  "sandbox_implementation_source",
];
const csvLines = [csvColumns.join(",")];
for (const row of crosswalk) {
  const outputRow = {
    sandbox_route: row.normalized_route,
    sandbox_page_kind: row.page_kind,
    sandbox_route_state: row.route_state,
    sandbox_source_status: row.source_status,
    match_class: row.match_class,
    target_surface_ids: row.matches.map((match) => match.surface_id).join("|"),
    target_routes: row.matches.map((match) => match.normalized_route).join("|"),
    target_page_kinds: row.matches.map((match) => match.page_kind).join("|"),
    match_basis: row.match_basis,
    sandbox_route_source: row.route_source,
    sandbox_implementation_source: row.implementation_source,
  };
  csvLines.push(csvColumns.map((column) => csvValue(outputRow[column])).join(","));
}

function writeOutput(outputPath, content) {
  if (!outputPath) {
    return;
  }
  const absolutePath = path.resolve(repoRoot, outputPath);
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  fs.writeFileSync(absolutePath, `${content}\n`);
}

writeOutput(markdownOutput, markdown.join("\n"));
writeOutput(csvOutput, csvLines.join("\n"));

if (!markdownOutput && !csvOutput) {
  process.stdout.write(`${markdown.join("\n")}\n`);
} else {
  console.log(JSON.stringify({
    sourcePath,
    sandboxRows: sandboxRows.length,
    nativeRows: nativeRows.length,
    matchCounts,
    markdownOutput: markdownOutput ?? null,
    csvOutput: csvOutput ?? null,
  }, null, 2));
}
