#!/usr/bin/env bun

import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const args = process.argv.slice(2);

function readOption(name, fallback) {
  const inline = args.find((arg) => arg.startsWith(`${name}=`));
  if (inline) {
    return inline.slice(name.length + 1);
  }
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : fallback;
}

const routeSourcePath = path.resolve(
  repoRoot,
  readOption(
    "--route-source",
    ".agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv",
  ),
);
const crosswalkSourcePath = path.resolve(
  repoRoot,
  readOption(
    "--crosswalk-source",
    ".agents/reports/data-exports/sandbox-to-app-page-index-2026-07-16.csv",
  ),
);
const markdownOutput = readOption("--markdown-out");
const csvOutput = readOption("--csv-out");
const generatedDate = readOption("--date", "2026-07-16");

const profileId = readOption("--profile", "success-product-legal-tech-game");
const profiles = {
  "success-product-legal-tech-game": {
    title: "Customer Success, Product, Legal, Tech, and Game Page Index",
    checklist: "success-product-legal-tech-game-page-index-2026-07-16.md",
    targetSurfaces: ["success", "product", "legal", "tech", "game"],
    observations: [
      "Game is represented by a mounted catch-all page but has no app-local route contract in this inventory, so its single row remains `canonical-missing-contract`.",
      "Product and Tech contain the broadest Sandbox lineage. Legal and Customer Success have smaller but stronger explicit redirect handoffs.",
    ],
    verificationRows: [
      ["Customer Success route contract", "`bun test route-contract.test.ts` from `apps/customer-success-app/src/app`", "4 pass, 0 fail", "Canonical routes, redirects, readiness coverage, and backend ownership are aligned."],
      ["Product route contract", "`bun test route-contract.test.ts` from `apps/product-app/src/app`", "5 pass, 2 fail", "Route integrity passes, but policy assertions are stale: `/product/gl-postings` is now explicitly `dataPolicy: \"bridge\"` while the tests require no bridge routes and require every non-seeded route to be `backend`."],
      ["Legal route contract", "`bun test route-contract.test.ts` from `apps/legal-app/src/app`", "4 pass, 0 fail", "Canonical routes, delegated document redirects, readiness coverage, and backend ownership are aligned."],
      ["Tech route contract", "`bun test route-contract.test.ts` from `apps/tech-app/src/app`", "8 pass, 0 fail", "Canonical routes, root redirect, readiness, hidden/deferred classification, and production-navigation exclusions are aligned."],
      ["Game route source", "Source inspection of `apps/game-app/src/app/[[...path]]/page.next.tsx`", "Mounted catch-all found; no app-local route-contract test", "Game remains source-inventoried rather than contract-verified."],
      ["Shell manifest", "`bun run quality:shell-manifest`", "Passed; 12 apps checked", "The five apps remain structurally represented in the shell manifest set."],
    ],
  },
  "chat-crm-projects-finance-creative": {
    title: "Chat, CRM, Projects, Finance, and Creative Page Index",
    checklist: "chat-crm-projects-finance-creative-page-index-2026-07-16.md",
    targetSurfaces: ["chat", "crm", "projects", "finance", "creative"],
    observations: [
      "Chat has one canonical app entry route and no current Sandbox association; its internal inbox states are handled inside that app route rather than indexed as separate URL pages.",
      "CRM has the largest contract-to-router drift in this group: 62 routes are implementation-inventoried outside the canonical contract.",
      "Projects has nine implementation-inventoried routes and its focused parity test identifies the same nine router paths as missing from the contract.",
      "Finance has a smaller, mostly inferred Sandbox lineage, while Creative has the broadest association count in this group.",
    ],
    verificationRows: [
      ["Chat route contract", "`bun test route-contract.test.ts` from `apps/chat-app/src/app`", "3 pass, 0 fail", "The canonical entry route, readiness metadata, and release-smoke paths are aligned."],
      ["CRM route contract", "`bun test route-contract.test.ts` from `apps/crm-app/src/app`", "0 pass, 1 fail, 1 load error", "The suite could not start because `@wa-aas/contracts/crm-events` was unresolved from `apps/app-shell-app/contracts/crm/src/crm-events.ts`; route assertions were not exercised."],
      ["Projects route contract", "`bun test route-contract.test.ts` from `apps/project-management-app/src/app`", "7 pass, 1 fail", "Nine router-served pages are missing from the canonical contract: `/projects/scrolls`, `/projects/whiteboards`, `/projects/mind-maps`, `/projects/approvals`, `/projects/docs`, `/projects/integrations`, `/projects/slas`, `/projects/email-in`, and `/projects/automation/builder`."],
      ["Finance route contract", "`bun test route-contract.test.ts` from `apps/finance-app/src/app`", "5 pass, 0 fail", "Canonical routes, retained aliases, readiness coverage, personal-taxes policy, and card-management policy are aligned."],
      ["Creative route contract", "`bun test route-contract.test.ts` from `apps/creative-app/src/app`", "3 pass, 0 fail", "Canonical routes, readiness coverage, and GA versus non-GA data policy are aligned."],
      ["Shell manifest", "`bun run quality:shell-manifest`", "Passed; 12 apps checked", "The five apps remain structurally represented in the shell manifest set."],
    ],
  },
};
const profile = profiles[profileId];
if (!profile) {
  throw new Error(`Unknown profile "${profileId}". Expected one of: ${Object.keys(profiles).join(", ")}`);
}
const targetSurfaces = profile.targetSurfaces;
const surfaceLabels = {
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

const matchRank = {
  "authoritative-redirect": 5,
  "exact-native-path": 4,
  "ambiguous-exact-path": 3,
  "likely-semantic-match": 2,
  "ambiguous-semantic-match": 1,
  none: 0,
};

function parseCsv(text) {
  const records = [];
  let record = [];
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
      record.push(field);
      field = "";
    } else if (char === "\n") {
      record.push(field.replace(/\r$/, ""));
      records.push(record);
      record = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (field || record.length > 0) {
    record.push(field.replace(/\r$/, ""));
    records.push(record);
  }

  const [header, ...rows] = records;
  return rows
    .filter((row) => row.some(Boolean))
    .map((row) => Object.fromEntries(header.map((column, index) => [column, row[index] ?? ""])));
}

function csvValue(value) {
  const text = value == null ? "" : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function splitPipe(value) {
  return value ? value.split("|") : [];
}

function unique(values) {
  return [...new Set(values)];
}

function groupCount(rows, keyFn) {
  const counts = {};
  for (const row of rows) {
    const key = keyFn(row);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

function markdownLink(filePath) {
  return `[${filePath}](../../../../${filePath})`;
}

function strongestMatch(associations) {
  return associations.reduce(
    (strongest, association) => (
      matchRank[association.match_class] > matchRank[strongest]
        ? association.match_class
        : strongest
    ),
    "none",
  );
}

const routeRows = parseCsv(fs.readFileSync(routeSourcePath, "utf8"));
const crosswalkRows = parseCsv(fs.readFileSync(crosswalkSourcePath, "utf8"));

const nativeRows = routeRows
  .filter((row) => targetSurfaces.includes(row.surface_id))
  .sort((left, right) => (
    targetSurfaces.indexOf(left.surface_id) - targetSurfaces.indexOf(right.surface_id) ||
    left.route.localeCompare(right.route) ||
    left.page_kind.localeCompare(right.page_kind)
  ));

const associations = [];
for (const row of crosswalkRows) {
  const surfaceIds = splitPipe(row.target_surface_ids);
  const routes = splitPipe(row.target_routes);
  const pageKinds = splitPipe(row.target_page_kinds);

  surfaceIds.forEach((surfaceId, index) => {
    if (!targetSurfaces.includes(surfaceId)) {
      return;
    }
    associations.push({
      surface_id: surfaceId,
      sandbox_route: row.sandbox_route,
      sandbox_page_kind: row.sandbox_page_kind,
      match_class: row.match_class,
      target_route: routes[index] ?? "",
      target_page_kind: pageKinds[index] ?? "",
      match_basis: row.match_basis,
    });
  });
}

const enrichedRows = nativeRows.map((row) => {
  const rowAssociations = associations.filter((association) => (
    association.surface_id === row.surface_id &&
    association.target_route === row.route &&
    association.target_page_kind === row.page_kind
  ));
  return {
    ...row,
    associations: rowAssociations,
    strongest_match_class: strongestMatch(rowAssociations),
  };
});

const unresolvedTargets = associations.filter((association) => !nativeRows.some((row) => (
  row.surface_id === association.surface_id &&
  row.route === association.target_route &&
  row.page_kind === association.target_page_kind
)));

const markdown = [];
markdown.push(`# ${profile.title}`);
markdown.push("");
markdown.push(`Date: ${generatedDate}`);
markdown.push("");
markdown.push("Companion artifacts:");
markdown.push("- [Sandbox-to-App Page Index](SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md)");
markdown.push(`- [\`${profile.checklist}\`](../../../Scrolls/checklists/${profile.checklist})`);
markdown.push("");
markdown.push("## Purpose and proof boundary");
markdown.push("");
markdown.push("This focused report reverses the main Sandbox crosswalk for five native apps. It lists every indexed native route, shows which Sandbox pages point to or resemble that route, and identifies native pages with no Sandbox association.");
markdown.push("");
markdown.push("Explicit Sandbox redirects are authoritative. Exact matches are structural evidence. Semantic matches are inferred. Native-only routes are not automatically gaps, and this source inventory does not prove authenticated, backend, browser, or deployed runtime readiness.");
markdown.push("");
markdown.push("## Executive inventory");
markdown.push("");
markdown.push("| Surface | Canonical | Redirects | Inventory-only or missing-contract | Native rows | Rows with Sandbox association | Native-only rows | Sandbox association occurrences | Route source |");
markdown.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |");

for (const surfaceId of targetSurfaces) {
  const rows = enrichedRows.filter((row) => row.surface_id === surfaceId);
  const canonical = rows.filter((row) => ["canonical", "canonical-public"].includes(row.page_kind)).length;
  const redirects = rows.filter((row) => row.page_kind.endsWith("-redirect")).length;
  const inventoryOnly = rows.filter((row) => (
    row.page_kind === "implemented-uncontracted" ||
    row.page_kind === "canonical-missing-contract"
  )).length;
  const matched = rows.filter((row) => row.associations.length > 0).length;
  const associationCount = associations.filter((row) => row.surface_id === surfaceId).length;
  markdown.push(
    `| ${surfaceLabels[surfaceId]} | ${canonical} | ${redirects} | ${inventoryOnly} | ${rows.length} | ${matched} | ${rows.length - matched} | ${associationCount} | ${markdownLink(surfaceSourcePaths[surfaceId])} |`,
  );
}

markdown.push("");
markdown.push("## Strongest Sandbox evidence by native route");
markdown.push("");
markdown.push("Each native route is counted once under its strongest association class.");
markdown.push("");
markdown.push("| Surface | Authoritative redirect | Exact native path | Ambiguous exact | Likely semantic | Ambiguous semantic | No association |");
markdown.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: |");
for (const surfaceId of targetSurfaces) {
  const rows = enrichedRows.filter((row) => row.surface_id === surfaceId);
  const counts = groupCount(rows, (row) => row.strongest_match_class);
  markdown.push(
    `| ${surfaceLabels[surfaceId]} | ${counts["authoritative-redirect"] ?? 0} | ${counts["exact-native-path"] ?? 0} | ${counts["ambiguous-exact-path"] ?? 0} | ${counts["likely-semantic-match"] ?? 0} | ${counts["ambiguous-semantic-match"] ?? 0} | ${counts.none ?? 0} |`,
  );
}

markdown.push("");
markdown.push("## Main findings");
markdown.push("");
for (const surfaceId of targetSurfaces) {
  const rows = enrichedRows.filter((row) => row.surface_id === surfaceId);
  const matched = rows.filter((row) => row.associations.length > 0);
  const authoritative = rows.filter((row) => row.strongest_match_class === "authoritative-redirect");
  const exact = rows.filter((row) => (
    row.strongest_match_class === "exact-native-path" ||
    row.strongest_match_class === "ambiguous-exact-path"
  ));
  const inferred = rows.filter((row) => (
    row.strongest_match_class === "likely-semantic-match" ||
    row.strongest_match_class === "ambiguous-semantic-match"
  ));
  markdown.push(
    `- **${surfaceLabels[surfaceId]}:** ${rows.length} native route rows; ${matched.length} have at least one Sandbox association (${authoritative.length} authoritative, ${exact.length} exact-path, ${inferred.length} inferred), leaving ${rows.length - matched.length} native-only rows.`,
  );
}
for (const observation of profile.observations) {
  markdown.push(`- ${observation}`);
}
markdown.push("");
markdown.push("## Focused source verification");
markdown.push("");
markdown.push("| Surface or guard | Command | Result | Interpretation |");
markdown.push("| --- | --- | --- | --- |");
for (const [surface, command, result, interpretation] of profile.verificationRows) {
  markdown.push(`| ${surface} | ${command} | ${result} | ${interpretation} |`);
}
markdown.push("");

for (const surfaceId of targetSurfaces) {
  const rows = enrichedRows.filter((row) => row.surface_id === surfaceId);
  markdown.push(`## ${surfaceLabels[surfaceId]} — complete native page inventory`);
  markdown.push("");
  markdown.push("| Native route | Kind | State | Source status | Strongest Sandbox evidence | Associated Sandbox routes |");
  markdown.push("| --- | --- | --- | --- | --- | --- |");
  for (const row of rows) {
    const sandboxRoutes = row.associations.length > 0
      ? unique(row.associations.map((association) => (
        `\`${association.sandbox_route}\` (${association.match_class})`
      ))).join("<br>")
      : "—";
    markdown.push(
      `| \`${row.route}\` | \`${row.page_kind}\` | \`${row.route_state}\` | \`${row.source_status}\` | \`${row.strongest_match_class}\` | ${sandboxRoutes} |`,
    );
  }
  markdown.push("");

  const surfaceAssociations = associations
    .filter((association) => association.surface_id === surfaceId)
    .sort((left, right) => (
      left.sandbox_route.localeCompare(right.sandbox_route) ||
      left.target_route.localeCompare(right.target_route)
    ));
  markdown.push(`### ${surfaceLabels[surfaceId]} Sandbox association detail`);
  markdown.push("");
  if (surfaceAssociations.length === 0) {
    markdown.push("No Sandbox route in the current crosswalk targets or strongly matches this app.");
    markdown.push("");
  } else {
    markdown.push("| Sandbox route | Sandbox kind | Mapping class | Native target | Basis |");
    markdown.push("| --- | --- | --- | --- | --- |");
    for (const association of surfaceAssociations) {
      markdown.push(
        `| \`${association.sandbox_route}\` | \`${association.sandbox_page_kind}\` | \`${association.match_class}\` | \`${association.target_route}\` (${association.target_page_kind}) | ${association.match_basis.replaceAll("|", "\\|")} |`,
      );
    }
    markdown.push("");
  }
}

markdown.push("## Source and interpretation notes");
markdown.push("");
markdown.push("- `canonical` means the route is in the app's route contract.");
markdown.push("- `compat-redirect` and `legacy-redirect` are indexed aliases, not distinct destination pages.");
markdown.push("- `canonical-missing-contract` means the mounted page was inventoried without an app-local route contract.");
markdown.push("- A Sandbox association can appear against more than one native route when the original match was ambiguous.");
markdown.push(`- Unresolved focused association targets: ${unresolvedTargets.length}.`);
markdown.push("");

const csvColumns = [
  "surface_id",
  "surface_label",
  "native_route",
  "native_page_kind",
  "route_state",
  "auth_policy",
  "data_policy",
  "source_status",
  "strongest_sandbox_match_class",
  "sandbox_association_count",
  "sandbox_routes",
  "sandbox_match_classes",
  "sandbox_match_bases",
  "route_source",
  "implementation_source",
];
const csvLines = [csvColumns.join(",")];
for (const row of enrichedRows) {
  const output = {
    surface_id: row.surface_id,
    surface_label: surfaceLabels[row.surface_id],
    native_route: row.route,
    native_page_kind: row.page_kind,
    route_state: row.route_state,
    auth_policy: row.auth_policy,
    data_policy: row.data_policy,
    source_status: row.source_status,
    strongest_sandbox_match_class: row.strongest_match_class,
    sandbox_association_count: row.associations.length,
    sandbox_routes: unique(row.associations.map((association) => association.sandbox_route)).join("|"),
    sandbox_match_classes: unique(row.associations.map((association) => association.match_class)).join("|"),
    sandbox_match_bases: unique(row.associations.map((association) => association.match_basis)).join(" || "),
    route_source: row.route_source,
    implementation_source: row.implementation_source,
  };
  csvLines.push(csvColumns.map((column) => csvValue(output[column])).join(","));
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
    profile: profileId,
    routeSourcePath,
    crosswalkSourcePath,
    nativeRows: nativeRows.length,
    associationOccurrences: associations.length,
    unresolvedTargets: unresolvedTargets.length,
    markdownOutput: markdownOutput ?? null,
    csvOutput: csvOutput ?? null,
  }, null, 2));
}
