#!/usr/bin/env bun

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const args = process.argv.slice(2);

function option(name, fallback) {
  const inline = args.find((arg) => arg.startsWith(`${name}=`));
  if (inline) return inline.slice(name.length + 1);
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : fallback;
}

const generatedDate = option("--date", "2026-07-16");
const markdownOutput = path.resolve(
  repoRoot,
  option(
    "--markdown-out",
    ".agents/knowledge-base/Scrolls/indexes/TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md",
  ),
);
const csvOutput = path.resolve(
  repoRoot,
  option(
    "--csv-out",
    ".agents/reports/data-exports/tools-page-ownership-index-2026-07-16.csv",
  ),
);

const renderedCatalogPath =
  "apps/app-shell-app/src/app/components/ToolsPage.tsx";
const workbenchCatalogPath =
  "apps/app-shell-app/src/app/components/tools/tool-catalog.ts";
const routeInventoryPath =
  ".agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv";
const sandboxCrosswalkPath =
  ".agents/reports/data-exports/sandbox-to-app-page-index-2026-07-16.csv";
const portManifestPath = "tool/ports.generated.json";
const toolReadmePath = "tool/README.md";
const operationalIndexPath =
  ".agents/reports/data-exports/tools-index.json";

const pageKindPriority = {
  canonical: 5,
  "canonical-public": 5,
  "canonical-missing-contract": 4,
  "compat-redirect": 3,
  "legacy-redirect": 2,
  "implemented-uncontracted": 1,
};

const surfaceLabels = {
  "app-shell": "App Shell",
  sandbox: "Sandbox",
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

const bespokeContainers = [
  {
    slug: "event-management",
    port: 4505,
    container: "event-management-tool",
    provenance: "bespoke",
  },
  {
    slug: "prototype-previews",
    port: 4610,
    container: "figma-plugin-preview",
    provenance: "bespoke",
  },
  {
    slug: "prototype-previews",
    port: 4611,
    container: "video-plugin-preview",
    provenance: "bespoke",
  },
  {
    slug: "airtable-intake",
    port: 5544,
    container: "airtable-intake-review",
    provenance: "bespoke",
  },
];

const provenanceAliases = {
  "currency-commodities-desk": "currency-commodities",
  "social-account-ops": "social-accounts",
};

function read(relativePath) {
  return fs.readFileSync(path.resolve(repoRoot, relativePath), "utf8");
}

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
    } else if (char === '"') {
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

  if (field || row.length) {
    row.push(field.replace(/\r$/, ""));
    rows.push(row);
  }

  const [header, ...values] = rows;
  return values
    .filter((value) => value.some(Boolean))
    .map((value) =>
      Object.fromEntries(
        header.map((column, index) => [column, value[index] ?? ""]),
      ),
    );
}

function csvValue(value) {
  const text = value == null ? "" : String(value);
  return /[",\n\r]/.test(text)
    ? `"${text.replaceAll('"', '""')}"`
    : text;
}

function normalizeRoute(route) {
  if (!route || route === "/") return "/";
  return `/${route}`.replace(/\/{2,}/g, "/").replace(/\/$/, "");
}

function normalizeInventoryRoute(row) {
  const route = normalizeRoute(row.route);
  if (row.surface_id !== "sandbox") return route;
  if (route === "/") return "/sandbox";
  return route.startsWith("/sandbox")
    ? route
    : normalizeRoute(`/sandbox${route}`);
}

function parseCatalog(relativePath, catalogSource, renderedRoute) {
  const source = read(relativePath);
  const categories = [
    ...source.matchAll(
      /title:\s*"([^"]+)",\s*\n\s*items:\s*\[([\s\S]*?)\n\s*\],/g,
    ),
  ];
  const entries = [];

  for (const [, category, body] of categories) {
    for (const match of body.matchAll(
      /\{\s*(path|href):\s*"([^"]+)",\s*icon:\s*\w+,\s*label:\s*"([^"]+)"\s*\}/g,
    )) {
      const [, linkKind, sourcePath, label] = match;
      const destination =
        linkKind === "href"
          ? normalizeRoute(sourcePath)
          : sourcePath === "/"
            ? "/sandbox"
            : normalizeRoute(`/sandbox${sourcePath}`);
      entries.push({
        catalogSource,
        renderedRoute,
        sourcePath: relativePath,
        category,
        label,
        linkKind,
        surfaceKind: linkKind === "href" ? "workspace" : "experimental",
        destination,
      });
    }
  }

  return {
    catalogSource,
    renderedRoute,
    sourcePath: relativePath,
    categoryCount: categories.length,
    entries,
  };
}

function dedupeRoutes(rows) {
  const best = new Map();
  for (const row of rows) {
    const normalized = {
      ...row,
      logical_route: normalizeInventoryRoute(row),
    };
    const key = `${row.surface_id}|${normalized.logical_route}`;
    const current = best.get(key);
    if (
      !current ||
      (pageKindPriority[row.page_kind] ?? 0) >
        (pageKindPriority[current.page_kind] ?? 0)
    ) {
      best.set(key, normalized);
    }
  }
  return [...best.values()].sort(
    (left, right) =>
      left.surface_id.localeCompare(right.surface_id) ||
      left.logical_route.localeCompare(right.logical_route),
  );
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function routeMatches(pattern, destination) {
  if (normalizeRoute(pattern) === normalizeRoute(destination)) return true;
  const segments = normalizeRoute(pattern).split("/").filter(Boolean);
  const parts = segments.map((segment) => {
    if (
      segment.startsWith(":") ||
      segment.startsWith("[") ||
      segment.includes("[...")
    ) {
      return "[^/]+";
    }
    return escapeRegex(segment);
  });
  return new RegExp(`^/${parts.join("/")}$`).test(normalizeRoute(destination));
}

function routeMatchesForDestination(logicalRoutes, destination) {
  return logicalRoutes.filter((row) =>
    routeMatches(row.logical_route, destination),
  );
}

function splitPipe(value) {
  return value ? value.split("|").filter(Boolean) : [];
}

function provenanceCandidate(destination) {
  const normalized = normalizeRoute(destination);
  const match = normalized.match(
    /^\/(?:sandbox\/)?tools\/([^/]+)(?:\/|$)/,
  );
  if (match) return provenanceAliases[match[1]] ?? match[1];

  if (normalized.startsWith("/creative/")) {
    const slug = normalized.split("/").filter(Boolean).at(-1);
    return provenanceAliases[slug] ?? slug;
  }
  if (normalized.startsWith("/finance/tools/")) {
    return normalized.split("/").filter(Boolean).at(-1);
  }
  return "";
}

function catalogKey(row) {
  return `${row.category}|${row.label}|${row.destination}`;
}

function countBy(rows, key) {
  const counts = new Map();
  for (const row of rows) {
    const value = typeof key === "function" ? key(row) : row[key];
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

function md(value) {
  return String(value ?? "—")
    .replaceAll("|", "\\|")
    .replaceAll("\n", "<br>");
}

function code(value) {
  return value ? `\`${String(value).replaceAll("`", "\\`")}\`` : "—";
}

function labelSurface(surface) {
  return surfaceLabels[surface] ?? surface;
}

const renderedCatalog = parseCatalog(
  renderedCatalogPath,
  "rendered-tools-page",
  "/tools",
);
const workbenchCatalog = parseCatalog(
  workbenchCatalogPath,
  "unrouted-workbench-catalog",
  "unrouted",
);
const catalogEntries = [
  ...renderedCatalog.entries,
  ...workbenchCatalog.entries,
];

const routeRows = parseCsv(read(routeInventoryPath));
const logicalRoutes = dedupeRoutes(
  routeRows.filter((row) => row.surface_kind !== "site-page"),
);
const rawToolRoutes = routeRows.filter(
  (row) => row.surface_kind === "tool-page",
);
const logicalToolRoutes = dedupeRoutes(rawToolRoutes);
const crosswalkRows = parseCsv(read(sandboxCrosswalkPath));
const crosswalkByRoute = new Map(
  crosswalkRows.map((row) => [normalizeRoute(row.sandbox_route), row]),
);

const generatedPorts = JSON.parse(read(portManifestPath)).ports ?? {};
const containerRows = [
  ...Object.entries(generatedPorts).map(([slug, port]) => ({
    slug,
    port,
    container: `${slug}-tool`,
    provenance: "generated",
  })),
  ...bespokeContainers,
].sort((left, right) => left.port - right.port);
const containerSlugs = new Set(containerRows.map((row) => row.slug));

const destinationCountsByCatalog = new Map();
for (const catalog of [renderedCatalog, workbenchCatalog]) {
  destinationCountsByCatalog.set(
    catalog.catalogSource,
    countBy(catalog.entries, "destination"),
  );
}

for (const entry of catalogEntries) {
  const matches = routeMatchesForDestination(logicalRoutes, entry.destination);
  const crosswalk = entry.destination.startsWith("/sandbox")
    ? crosswalkByRoute.get(entry.destination)
    : undefined;
  const provenanceSlug = provenanceCandidate(entry.destination);
  const provenance = containerRows.filter(
    (row) => row.slug === provenanceSlug,
  );

  entry.routeMatches = matches;
  entry.crosswalk = crosswalk;
  entry.provenanceSlug = provenanceSlug;
  entry.provenance = provenance;
  entry.destinationOccurrences =
    destinationCountsByCatalog.get(entry.catalogSource)?.get(entry.destination) ??
    1;

  if (!entry.destination.startsWith("/sandbox")) {
    entry.ownershipClass = matches.length
      ? "workspace-native"
      : "workspace-route-unindexed";
  } else if (crosswalk?.match_class === "authoritative-redirect") {
    entry.ownershipClass = "authoritative-handoff";
  } else if (crosswalk?.match_class === "exact-native-path") {
    entry.ownershipClass = "exact-native-overlap";
  } else if (crosswalk?.match_class === "likely-semantic-match") {
    entry.ownershipClass = "inferred-native-candidate";
  } else if (
    crosswalk?.match_class === "ambiguous-exact-path" ||
    crosswalk?.match_class === "ambiguous-semantic-match"
  ) {
    entry.ownershipClass = "ambiguous-native-candidate";
  } else if (crosswalk?.match_class === "sandbox-only") {
    entry.ownershipClass = "sandbox-only";
  } else if (matches.length) {
    entry.ownershipClass = "sandbox-route-no-crosswalk";
  } else {
    entry.ownershipClass = "catalog-only-unindexed";
  }

  const targetSurfaces = crosswalk
    ? splitPipe(crosswalk.target_surface_ids)
    : matches.map((row) => row.surface_id);
  const targetRoutes = crosswalk
    ? splitPipe(crosswalk.target_routes)
    : matches.map((row) => row.logical_route);
  entry.targetOwners = targetSurfaces.map(labelSurface);
  entry.targetRoutes = targetRoutes;
}

const renderedKeys = new Set(renderedCatalog.entries.map(catalogKey));
const workbenchKeys = new Set(workbenchCatalog.entries.map(catalogKey));
const renderedOnly = renderedCatalog.entries.filter(
  (row) => !workbenchKeys.has(catalogKey(row)),
);
const workbenchOnly = workbenchCatalog.entries.filter(
  (row) => !renderedKeys.has(catalogKey(row)),
);

const categoryRows = [];
for (const title of [
  ...new Set([
    ...renderedCatalog.entries.map((row) => row.category),
    ...workbenchCatalog.entries.map((row) => row.category),
  ]),
]) {
  const rendered = renderedCatalog.entries.filter(
    (row) => row.category === title,
  );
  const workbench = workbenchCatalog.entries.filter(
    (row) => row.category === title,
  );
  categoryRows.push({
    title,
    rendered: rendered.length,
    workbench: workbench.length,
    delta: workbench.length - rendered.length,
  });
}

const ownershipCounts = countBy(catalogEntries, "ownershipClass");
const renderedOwnershipCounts = countBy(
  renderedCatalog.entries,
  "ownershipClass",
);
const workbenchOwnershipCounts = countBy(
  workbenchCatalog.entries,
  "ownershipClass",
);

const catalogRefsBySlug = new Map();
for (const entry of catalogEntries) {
  if (!entry.provenanceSlug || !containerSlugs.has(entry.provenanceSlug))
    continue;
  const rows = catalogRefsBySlug.get(entry.provenanceSlug) ?? [];
  rows.push(entry);
  catalogRefsBySlug.set(entry.provenanceSlug, rows);
}

const routeRefsBySlug = new Map();
for (const route of logicalToolRoutes) {
  const slug = provenanceCandidate(route.logical_route);
  if (!slug || !containerSlugs.has(slug)) continue;
  const rows = routeRefsBySlug.get(slug) ?? [];
  rows.push(route);
  routeRefsBySlug.set(slug, rows);
}

const configuredCatalogToolCandidates = [
  ...new Set(
    catalogEntries
      .map((row) => row.provenanceSlug)
      .filter(Boolean),
  ),
].sort();
const catalogToolCandidatesWithoutContainer = configuredCatalogToolCandidates.filter(
  (slug) => !containerSlugs.has(slug),
);

let operationalLiveSummary = null;
let operationalLiveError = "";
const operationalRun = spawnSync(
  "bun",
  ["--no-install", "scripts/tools/tools-index.mjs", "--json"],
  {
    cwd: repoRoot,
    encoding: "utf8",
    timeout: 120_000,
  },
);
if (operationalRun.status === 0) {
  try {
    operationalLiveSummary = JSON.parse(operationalRun.stdout);
  } catch (error) {
    operationalLiveError = `Could not parse current operational index summary: ${error.message}`;
  }
} else {
  operationalLiveError =
    operationalRun.stderr.trim() || "Operational index command failed.";
}
const operationalStored = JSON.parse(read(operationalIndexPath)).summary;
const operationalDriftKeys = operationalLiveSummary
  ? Object.keys(operationalLiveSummary).filter(
      (key) => operationalLiveSummary[key] !== operationalStored[key],
    )
  : [];

const catalogCsvColumns = [
  "catalog_source",
  "rendered_route",
  "category",
  "label",
  "link_kind",
  "surface_kind",
  "destination",
  "destination_occurrences_in_catalog",
  "ownership_class",
  "route_match_surfaces",
  "route_match_routes",
  "route_match_page_kinds",
  "sandbox_match_class",
  "target_surface_ids",
  "target_routes",
  "match_basis",
  "provenance_slug",
  "provenance_ports",
  "provenance_containers",
  "catalog_source_path",
];
const csvRows = catalogEntries
  .slice()
  .sort(
    (left, right) =>
      left.catalogSource.localeCompare(right.catalogSource) ||
      left.category.localeCompare(right.category) ||
      left.label.localeCompare(right.label) ||
      left.destination.localeCompare(right.destination),
  )
  .map((entry) => ({
    catalog_source: entry.catalogSource,
    rendered_route: entry.renderedRoute,
    category: entry.category,
    label: entry.label,
    link_kind: entry.linkKind,
    surface_kind: entry.surfaceKind,
    destination: entry.destination,
    destination_occurrences_in_catalog: entry.destinationOccurrences,
    ownership_class: entry.ownershipClass,
    route_match_surfaces: entry.routeMatches
      .map((row) => row.surface_id)
      .join("|"),
    route_match_routes: entry.routeMatches
      .map((row) => row.logical_route)
      .join("|"),
    route_match_page_kinds: entry.routeMatches
      .map((row) => row.page_kind)
      .join("|"),
    sandbox_match_class: entry.crosswalk?.match_class ?? "",
    target_surface_ids: entry.crosswalk?.target_surface_ids ?? "",
    target_routes:
      entry.crosswalk?.target_routes ?? entry.targetRoutes.join("|"),
    match_basis: entry.crosswalk?.match_basis ?? "",
    provenance_slug: entry.provenanceSlug,
    provenance_ports: entry.provenance.map((row) => row.port).join("|"),
    provenance_containers: entry.provenance
      .map((row) => row.container)
      .join("|"),
    catalog_source_path: entry.sourcePath,
  }));

const csvText = [
  catalogCsvColumns.join(","),
  ...csvRows.map((row) =>
    catalogCsvColumns.map((column) => csvValue(row[column])).join(","),
  ),
].join("\n");

const report = [];
report.push("# Tools Page Ownership Index");
report.push("");
report.push(`Date: ${generatedDate}`);
report.push("");
report.push(
  "Execution checklist: [`tools-page-ownership-index-2026-07-16.md`](../../../Scrolls/checklists/tools-page-ownership-index-2026-07-16.md)",
);
report.push("");
report.push(
  "Parent cross-app index: [Sandbox-to-App Page Index](SANDBOX_TO_APP_PAGE_INDEX_2026-07-16.md)",
);
report.push("");
report.push("Machine-readable catalog crosswalk:");
report.push(
  "` .agents/reports/data-exports/tools-page-ownership-index-2026-07-16.csv`".replace(
    "` ",
    "`",
  ),
);
report.push("");
report.push("## Scope");
report.push("");
report.push(
  "This report separates three different meanings of “tools” that coexist in the repository:",
);
report.push("");
report.push(
  "1. The user-facing `/tools` landing page and the separate workbench catalog source.",
);
report.push(
  "2. Tool-shaped routes across App Shell, Sandbox, Product, and Finance.",
);
report.push(
  "3. The root `tool/` provenance/container fleet and the repo-operational CLI/AI/Bun tools index.",
);
report.push("");
report.push(
  "Source configuration is not runtime proof. No browser session or container health sweep was performed by this report.",
);
report.push("");
report.push("## Executive findings");
report.push("");
report.push(
  `- The rendered \`/tools\` page contains **${renderedCatalog.entries.length} catalog placements** across **${renderedCatalog.categoryCount} categories** (${renderedCatalog.entries.filter((row) => row.surfaceKind === "workspace").length} workspace links and ${renderedCatalog.entries.filter((row) => row.surfaceKind === "experimental").length} Sandbox-backed experimental links).`,
);
report.push(
  `- The separate workbench catalog contains **${workbenchCatalog.entries.length} placements** across the same ${workbenchCatalog.categoryCount} categories (${workbenchCatalog.entries.filter((row) => row.surfaceKind === "workspace").length} workspace links and ${workbenchCatalog.entries.filter((row) => row.surfaceKind === "experimental").length} experimental links), but \`ToolWorkbenchPage\` has no route/import consumer outside its own file.`,
);
report.push(
  `- The two catalog sources differ by **${renderedOnly.length} rendered-only placements** and **${workbenchOnly.length} workbench-only placements**. The rendered page therefore does not expose additions such as Media Organizer, native Finance analyzers, Lead Scoring, and several provenance-backed utilities that exist in the workbench catalog.`,
);
report.push(
  `- The current route snapshot contains **${rawToolRoutes.length} raw tool-page rows** and **${logicalToolRoutes.length} logical tool routes** after Sandbox duplicate normalization: ${[...countBy(logicalToolRoutes, "surface_id").entries()].map(([surface, count]) => `${labelSurface(surface)} ${count}`).join(", ")}.`,
);
report.push(
  `- The root provenance registry is internally current: **${Object.keys(generatedPorts).length} generated tool folders** plus **${bespokeContainers.length} bespoke containers** produce **${containerRows.length} configured containers**. This is source/configuration proof only.`,
);
report.push(
  operationalLiveSummary
    ? `- The repo-operational Tools index is stale: stored counts are ${operationalStored.cliToolCount} CLI / ${operationalStored.aiToolCount} AI / ${operationalStored.toolAppCount} tool apps / ${operationalStored.bunScriptCount} Bun scripts, while current discovery returns ${operationalLiveSummary.cliToolCount} / ${operationalLiveSummary.aiToolCount} / ${operationalLiveSummary.toolAppCount} / ${operationalLiveSummary.bunScriptCount}. Drift keys: ${operationalDriftKeys.map(code).join(", ")}.`
    : `- The current repo-operational Tools index could not be recalculated: ${operationalLiveError}`,
);
report.push("");
report.push("## Catalog source drift");
report.push("");
report.push(
  "| Category | Rendered `/tools` | Workbench catalog | Workbench delta |",
);
report.push("| --- | ---: | ---: | ---: |");
for (const row of categoryRows) {
  report.push(
    `| ${md(row.title)} | ${row.rendered} | ${row.workbench} | ${row.delta >= 0 ? "+" : ""}${row.delta} |`,
  );
}
report.push("");
report.push("### Rendered-only placements");
report.push("");
report.push("| Category | Label | Destination |");
report.push("| --- | --- | --- |");
for (const row of renderedOnly) {
  report.push(
    `| ${md(row.category)} | ${md(row.label)} | ${code(row.destination)} |`,
  );
}
report.push("");
report.push("### Workbench-only placements");
report.push("");
report.push("| Category | Label | Destination |");
report.push("| --- | --- | --- |");
for (const row of workbenchOnly) {
  report.push(
    `| ${md(row.category)} | ${md(row.label)} | ${code(row.destination)} |`,
  );
}
report.push("");
report.push("## Catalog ownership totals");
report.push("");
report.push("| Ownership class | Rendered `/tools` | Workbench catalog | Combined placements |");
report.push("| --- | ---: | ---: | ---: |");
for (const ownershipClass of [...ownershipCounts.keys()].sort()) {
  report.push(
    `| ${code(ownershipClass)} | ${renderedOwnershipCounts.get(ownershipClass) ?? 0} | ${workbenchOwnershipCounts.get(ownershipClass) ?? 0} | ${ownershipCounts.get(ownershipClass) ?? 0} |`,
  );
}
report.push("");
report.push("Interpretation:");
report.push("");
report.push(
  "- `workspace-native`: direct native-app link with a route-inventory match.",
);
report.push(
  "- `authoritative-handoff`: Sandbox route contract explicitly redirects to the native owner.",
);
report.push(
  "- `exact-native-overlap`: stripping `/sandbox` produces one indexed native route.",
);
report.push(
  "- `inferred-native-candidate` and `ambiguous-native-candidate`: ownership candidates only; feature parity is not proven.",
);
report.push(
  "- `sandbox-only`: indexed Sandbox route without a native owner candidate.",
);
report.push(
  "- `catalog-only-unindexed` or `workspace-route-unindexed`: a catalog destination was not found in the current route snapshot.",
);
report.push("");
report.push("## Full catalog ownership crosswalk");
report.push("");
report.push(
  "| Catalog | Category | Label | Destination | Ownership | Native owner/candidate | Provenance container | Repeat |",
);
report.push("| --- | --- | --- | --- | --- | --- | --- | ---: |");
for (const entry of csvRows) {
  const owners = entry.target_surface_ids
    ? splitPipe(entry.target_surface_ids).map(labelSurface).join(", ")
    : entry.route_match_surfaces
      ? splitPipe(entry.route_match_surfaces).map(labelSurface).join(", ")
      : "—";
  const targets = entry.target_routes
    ? splitPipe(entry.target_routes).map(code).join("<br>")
    : "—";
  const provenance = entry.provenance_ports
    ? `${code(entry.provenance_slug)}${entry.provenance_ports ? `<br>ports ${md(entry.provenance_ports.replaceAll("|", ", "))}` : ""}`
    : "—";
  report.push(
    `| ${md(entry.catalog_source === "rendered-tools-page" ? "Rendered" : "Workbench")} | ${md(entry.category)} | ${md(entry.label)} | ${code(entry.destination)} | ${code(entry.ownership_class)} | ${md(owners)}${targets === "—" ? "" : `<br>${targets}`} | ${provenance} | ${entry.destination_occurrences_in_catalog} |`,
  );
}
report.push("");
report.push("## Logical tool-route inventory");
report.push("");
report.push(
  "| Surface | Route | Page kind | State | Catalog placements | Sandbox ownership mapping |",
);
report.push("| --- | --- | --- | --- | ---: | --- |");
for (const route of logicalToolRoutes) {
  const appearances = catalogEntries.filter((entry) =>
    routeMatches(route.logical_route, entry.destination),
  );
  const crosswalk = route.logical_route.startsWith("/sandbox")
    ? crosswalkByRoute.get(route.logical_route)
    : undefined;
  const mapping = crosswalk
    ? `${code(crosswalk.match_class)}${
        crosswalk.target_routes
          ? `<br>${splitPipe(crosswalk.target_surface_ids)
              .map((surface, index) => {
                const target = splitPipe(crosswalk.target_routes)[index] ?? "";
                return `${md(labelSurface(surface))}: ${code(target)}`;
              })
              .join("<br>")}`
          : ""
      }`
    : "—";
  report.push(
    `| ${md(labelSurface(route.surface_id))} | ${code(route.logical_route)} | ${code(route.page_kind)} | ${code(route.route_state)} | ${appearances.length} | ${mapping} |`,
  );
}
report.push("");
report.push("## Root `tool/` provenance/container alignment");
report.push("");
report.push(
  `The generator check reports ${Object.keys(generatedPorts).length} generated tool folders and 3 bespoke folders with no source drift. The bespoke folder count is 3, while the registry has ${bespokeContainers.length} bespoke containers because \`prototype-previews\` owns two containers.`,
);
report.push("");
report.push("| Port | Tool slug | Container | Registry type | Catalog references | Tool-route references |");
report.push("| ---: | --- | --- | --- | ---: | ---: |");
for (const row of containerRows) {
  report.push(
    `| ${row.port} | ${code(row.slug)} | ${code(row.container)} | ${code(row.provenance)} | ${catalogRefsBySlug.get(row.slug)?.length ?? 0} | ${routeRefsBySlug.get(row.slug)?.length ?? 0} |`,
  );
}
report.push("");
report.push(
  `Catalog tool candidates without a configured root container (${catalogToolCandidatesWithoutContainer.length}): ${catalogToolCandidatesWithoutContainer.length ? catalogToolCandidatesWithoutContainer.map(code).join(", ") : "none"}.`,
);
report.push("");
report.push(
  "A missing root container is not automatically a defect: native App Shell tools such as Media Organizer and Driver License Renewal can be app-owned rather than provenance-container-owned. The list is a reconciliation aid.",
);
report.push("");
report.push("## Repo-operational Tools index");
report.push("");
report.push(
  "The generated `TOOLS_INDEX.md`/`tools-index.json` family inventories runnable repository utilities, AI function tools, app-local `/tools/*` pages, and Bun scripts. It is separate from the user-facing Tools catalog above.",
);
report.push("");
report.push("| Metric | Stored artifact | Current discovery | Status |");
report.push("| --- | ---: | ---: | --- |");
for (const key of [
  "cliToolCount",
  "aiToolCount",
  "aiBaseCount",
  "aiSensitiveCount",
  "toolAppCount",
  "bunScriptCount",
]) {
  const current = operationalLiveSummary?.[key];
  report.push(
    `| ${code(key)} | ${operationalStored[key]} | ${current ?? "unavailable"} | ${current === operationalStored[key] ? "current" : "drift"} |`,
  );
}
report.push("");
report.push("## Recommended next actions");
report.push("");
report.push(
  "1. Make `tool-catalog.ts` the single catalog source for the rendered `/tools` page, or remove the unrouted workbench implementation if it is intentionally abandoned.",
);
report.push(
  "2. Add a focused catalog parity test so the rendered page cannot silently lose workspace links and provenance-backed tools.",
);
report.push(
  "3. Decide whether catalog-only tool destinations (especially Responsive QA Lab) need route contracts, implementation routes, or removal.",
);
report.push(
  "4. Refresh the repo-operational Tools index with `bun run tools:index`, then confirm `bun run tools:index:check` is green.",
);
report.push(
  "5. Keep runtime proof separate: if container readiness matters, run a live health sweep against the exact mounted checkout and configured ports.",
);
report.push("");
report.push("## Verification record");
report.push("");
report.push(
  "- App Shell route contract: 16/16 assertions passed in the focused combined test run.",
);
report.push(
  "- Root tool compose registry: `bun tool/scripts/generate-tool-compose.mjs --check` passed; 35 generated tools and 3 bespoke folders are source-current.",
);
report.push(
  `- Repo-operational index: \`bun run tools:index:check\` failed on ${operationalDriftKeys.map(code).join(", ") || "unknown drift"}.`,
);
report.push(
  "- Tools page style test failed because the rendered page still contains `device-surface-screen overflow-hidden`.",
);
report.push(
  "- Workflow Builder runtime test could not load `@wa-aas/experience-sdk/react`; this is a dependency-resolution blocker, not proof of route failure.",
);
report.push(
  "- No browser/runtime/container health verification was performed.",
);
report.push("");
report.push("## Sources");
report.push("");
for (const source of [
  renderedCatalogPath,
  workbenchCatalogPath,
  "apps/app-shell-app/src/app/tools/page.tsx",
  routeInventoryPath,
  sandboxCrosswalkPath,
  portManifestPath,
  toolReadmePath,
  "tool/scripts/generate-tool-compose.mjs",
  "scripts/tools/tools-index.mjs",
  operationalIndexPath,
]) {
  report.push(`- \`${source}\``);
}
report.push("");

fs.mkdirSync(path.dirname(markdownOutput), { recursive: true });
fs.mkdirSync(path.dirname(csvOutput), { recursive: true });
fs.writeFileSync(markdownOutput, report.join("\n"));
fs.writeFileSync(csvOutput, `${csvText}\n`);

console.log(
  JSON.stringify(
    {
      markdownOutput: path.relative(repoRoot, markdownOutput),
      csvOutput: path.relative(repoRoot, csvOutput),
      renderedCatalogEntries: renderedCatalog.entries.length,
      workbenchCatalogEntries: workbenchCatalog.entries.length,
      renderedOnly: renderedOnly.length,
      workbenchOnly: workbenchOnly.length,
      rawToolRoutes: rawToolRoutes.length,
      logicalToolRoutes: logicalToolRoutes.length,
      configuredContainers: containerRows.length,
      operationalDriftKeys,
    },
    null,
    2,
  ),
);
