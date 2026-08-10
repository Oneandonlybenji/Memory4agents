#!/usr/bin/env bun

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
    ".agents/knowledge-base/Scrolls/indexes/STANDALONE_SITES_ROUTING_INDEX_2026-07-16.md",
  ),
);
const csvOutput = path.resolve(
  repoRoot,
  option(
    "--csv-out",
    ".agents/reports/data-exports/standalone-sites-routing-index-2026-07-16.csv",
  ),
);

const sitesRegistryPath =
  "apps/app-shell-app/platform-ops/scripts/config/sites.registry.json";
const tenantRegistryPath = "apps/app-shell-app/src/config/tenants.ts";
const composeSitesPath = "launch/compose.sites.yaml";
const platformTunnelPath = "launch/cloudflared/wa-aas.yml";
const leadTunnelPath = "launch/cloudflared/leadcaravan-legacy.yml";

const buildEvidence = {
  "_starter-template": {
    status: "blocked-missing-astro",
    detail: "`astro: command not found`; standalone dependencies are not installed.",
  },
  bookwithbenji: { status: "pass", detail: "Astro built 3 pages." },
  "keystroke-lock": {
    status: "pass-snapshot-fallback",
    detail: "Astro built 6 pages; live site-content request timed out and the committed snapshot was used.",
  },
  leadcarvan: { status: "pass", detail: "Astro built 117 pages." },
  oneandonlybenji: { status: "pass", detail: "Astro built 8 pages." },
  "wa-aas": {
    status: "pass",
    detail: "Next built static `/` plus dynamic public catch-all.",
  },
  yourhvacinfo: { status: "pass", detail: "Astro built 12 pages plus robots and sitemap handlers." },
  yoursolarinfo: { status: "pass", detail: "Astro built 39 pages plus robots and sitemap handlers." },
};

const testEvidence = {
  leadcarvan: "24/24 focused route/auth/booking tests passed",
  "wa-aas":
    "26 assertions passed; route-contract suite blocked by missing @wa-aas/experience-sdk/react",
  oneandonlybenji:
    "site-local check script is stale: it scans the source root as built output and reports false /dist routes plus missing public/* files",
};

const publicProbeEvidence = {
  leadcarvan: {
    verdict: "sampled-routes-healthy",
    samples: [
      ["https://leadcaravan.com/", 200, "https://leadcaravan.com/", "text/html; charset=utf-8"],
      ["https://leadcaravan.com/contact", 200, "https://leadcaravan.com/contact", "text/html; charset=utf-8"],
      ["https://leadcaravan.com/templates/solar", 200, "https://leadcaravan.com/templates/solar", "text/html; charset=utf-8"],
      ["https://leadcaravan.com/login", 200, "https://leadcaravan.com/login", "text/html; charset=utf-8"],
    ],
  },
  bookwithbenji: {
    verdict: "pages-healthy-asset-misrouted",
    samples: [
      ["https://bookwithbenji.com/", 200, "https://bookwithbenji.com/", "text/html; charset=utf-8"],
      ["https://bookwithbenji.com/booking/", 200, "https://bookwithbenji.com/booking", "text/html; charset=utf-8"],
      [
        "https://bookwithbenji.com/assets/booking-hero-v2.png",
        200,
        "https://bookwithbenji.com/assets/booking-hero-v2.png",
        "text/html; charset=utf-8",
      ],
    ],
  },
  oneandonlybenji: {
    verdict: "pages-healthy-asset-misrouted",
    samples: [
      ["https://oneandonlybenji.com/", 200, "https://oneandonlybenji.com/", "text/html; charset=utf-8"],
      ["https://oneandonlybenji.com/projects/", 200, "https://oneandonlybenji.com/projects/", "text/html; charset=utf-8"],
      [
        "https://oneandonlybenji.com/assets/brand-hero-v2.png",
        200,
        "https://oneandonlybenji.com/assets/brand-hero-v2.png",
        "text/html; charset=utf-8",
      ],
    ],
  },
  yoursolarinfo: {
    verdict: "sampled-routes-healthy",
    samples: [
      ["https://yoursolarinfo.com/", 200, "https://yoursolarinfo.com/", "text/html"],
      ["https://yoursolarinfo.com/solar/", 200, "https://yoursolarinfo.com/solar/", "text/html"],
      [
        "https://yoursolarinfo.com/partners/solar-installers/apply/",
        200,
        "https://yoursolarinfo.com/partners/solar-installers/apply/",
        "text/html",
      ],
      ["https://yoursolarinfo.com/sitemap.xml", 200, "https://yoursolarinfo.com/sitemap.xml", "text/xml"],
    ],
  },
  yourhvacinfo: {
    verdict: "dns-unresolved",
    samples: [
      ["https://yourhvacinfo.com/", 0, "https://yourhvacinfo.com/", ""],
      ["https://yourhvacinfo.com/hvac/", 0, "https://yourhvacinfo.com/hvac/", ""],
      ["https://yourhvacinfo.com/sitemap.xml", 0, "https://yourhvacinfo.com/sitemap.xml", ""],
    ],
  },
  "keystroke-lock": {
    verdict: "external-wix-not-repo-routes",
    samples: [
      ["https://keystrokelock.com/", 200, "https://www.keystrokelock.com/", "text/html; charset=UTF-8"],
      ["https://keystrokelock.com/download/", 404, "https://www.keystrokelock.com/download", "text/html; charset=UTF-8"],
      ["https://keystrokelock.com/privacy/", 404, "https://www.keystrokelock.com/privacy", "text/html; charset=UTF-8"],
    ],
  },
  "wa-aas": {
    verdict: "wrong-owner-redirects-to-leadcaravan",
    samples: [
      ["https://wa-aas.com/", 200, "https://leadcaravan.com/", "text/html; charset=utf-8"],
      ["https://wa-aas.com/login", 200, "https://leadcaravan.com/login", "text/html; charset=utf-8"],
      ["https://wa-aas.com/features", 200, "https://leadcaravan.com/features", "text/html; charset=utf-8"],
      [
        "https://wa-aas.com/crm",
        200,
        "https://leadcaravan.com/login?returnTo=%2Fcrm&proxyAlert=no_session",
        "text/html; charset=utf-8",
      ],
    ],
  },
};

function read(relativePath) {
  return fs.readFileSync(path.resolve(repoRoot, relativePath), "utf8");
}

function readJson(relativePath) {
  return JSON.parse(read(relativePath));
}

function normalizeRoute(route) {
  if (!route || route === "/") return "/";
  return `/${route}`.replace(/\/{2,}/g, "/").replace(/\/$/, "");
}

function walk(relativeRoot, predicate = () => true) {
  const absoluteRoot = path.resolve(repoRoot, relativeRoot);
  if (!fs.existsSync(absoluteRoot)) return [];
  const rows = [];
  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (
        entry.name === "node_modules" ||
        entry.name === ".git" ||
        entry.name === ".astro"
      )
        continue;
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(absolute);
      else if (entry.isFile() && predicate(absolute)) {
        rows.push(path.relative(repoRoot, absolute).replaceAll(path.sep, "/"));
      }
    }
  };
  visit(absoluteRoot);
  return rows.sort();
}

function astroSourceRoute(siteRoot, file) {
  const prefix = `${siteRoot}/src/pages/`;
  let relative = file.slice(prefix.length).replace(/\.(astro|tsx?|jsx?|mjs)$/, "");
  relative = relative.replace(/\.(txt|xml)$/, ".$1");
  const segments = relative.split("/").map((segment) => {
    const catchAll = segment.match(/^\[\.\.\.(.+)\]$/);
    if (catchAll) return `*${catchAll[1]}`;
    const dynamic = segment.match(/^\[(.+)\]$/);
    return dynamic ? `:${dynamic[1]}` : segment;
  });
  if (segments.at(-1) === "index") segments.pop();
  return normalizeRoute(segments.join("/"));
}

function nextSourceRoute(siteRoot, file) {
  const prefix = `${siteRoot}/src/app/`;
  let relative = file
    .slice(prefix.length)
    .replace(/(?:^|\/)page(?:\.next)?\.[^.]+$/, "")
    .replace(/\/$/, "");
  const segments = relative
    .split("/")
    .filter(Boolean)
    .filter((segment) => !(segment.startsWith("(") && segment.endsWith(")")))
    .map((segment) => {
      const optionalCatchAll = segment.match(/^\[\[\.\.\.(.+)\]\]$/);
      if (optionalCatchAll) return `*${optionalCatchAll[1]}`;
      const catchAll = segment.match(/^\[\.\.\.(.+)\]$/);
      if (catchAll) return `*${catchAll[1]}`;
      const dynamic = segment.match(/^\[(.+)\]$/);
      return dynamic ? `:${dynamic[1]}` : segment;
    });
  return normalizeRoute(segments.join("/"));
}

function builtHtmlRoute(siteRoot, file) {
  const relative = file.slice(`${siteRoot}/dist/`.length);
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) {
    return normalizeRoute(relative.slice(0, -"/index.html".length));
  }
  return normalizeRoute(relative.replace(/\.html$/, ""));
}

function builtDocumentPath(siteRoot, file) {
  const relative = file.slice(`${siteRoot}/dist/`.length);
  return `/${relative}`;
}

function dynamicPatternMatches(pattern, route) {
  const patternSegments = normalizeRoute(pattern).split("/").filter(Boolean);
  const routeSegments = normalizeRoute(route).split("/").filter(Boolean);
  if (patternSegments.length !== routeSegments.length) return false;
  return patternSegments.every(
    (segment, index) =>
      segment.startsWith(":") ||
      segment.startsWith("*") ||
      segment === routeSegments[index],
  );
}

function outputCandidate(distRoot, targetPath) {
  const decoded = decodeURIComponent(targetPath);
  const withoutLeading = decoded.replace(/^\/+/, "");
  const base = path.resolve(repoRoot, distRoot);
  const target = path.resolve(base, withoutLeading);
  if (!target.startsWith(base)) return null;
  const candidates = [
    target,
    `${target}.html`,
    path.join(target, "index.html"),
  ];
  if (targetPath === "/") candidates.unshift(path.join(base, "index.html"));
  return candidates.find((candidate) => fs.existsSync(candidate)) ?? null;
}

function classifyTarget(site, currentDocumentPath, rawTarget) {
  const target = rawTarget.trim();
  if (
    !target ||
    target === "#" ||
    target.startsWith("#") ||
    /^(mailto:|tel:|javascript:|data:)/i.test(target)
  ) {
    return { kind: "ignored", target, resolved: true };
  }

  let pathname = target;
  if (/^https?:\/\//i.test(target)) {
    const url = new URL(target);
    const ownedHosts = new Set(
      (site.registry?.domains ?? []).map((domain) => domain.replace(/^www\./, "")),
    );
    if (!ownedHosts.has(url.hostname.replace(/^www\./, ""))) {
      return { kind: "external", target, resolved: true };
    }
    pathname = `${url.pathname}${url.search}${url.hash}`;
  } else if (target.startsWith("//")) {
    return { kind: "external", target, resolved: true };
  } else if (!target.startsWith("/")) {
    const base = new URL(`https://${site.primaryDomain}${currentDocumentPath}`);
    pathname = new URL(target, base).pathname;
  }

  pathname = pathname.split("#")[0].split("?")[0] || "/";
  if (
    pathname.startsWith("/backend/") ||
    pathname.startsWith("/api/auth/") ||
    pathname.startsWith("/api/checkout/")
  ) {
    return { kind: "runtime-handler", target: pathname, resolved: true };
  }

  const resolvedFile = outputCandidate(`sites/${site.id}/dist`, pathname);
  return {
    kind: path.extname(pathname) ? "asset" : "route",
    target: pathname,
    resolved: Boolean(resolvedFile),
    resolvedFile: resolvedFile
      ? path.relative(repoRoot, resolvedFile).replaceAll(path.sep, "/")
      : "",
  };
}

const sitesRegistry = readJson(sitesRegistryPath);
const registryById = new Map(sitesRegistry.sites.map((site) => [site.id, site]));
const tenantSource = read(tenantRegistryPath);
const tenantHosts = new Set(
  [...tenantSource.matchAll(/hostname:\s*"([^"]+)"/g)].map((match) => match[1]),
);
const composeSource = read(composeSitesPath);
const composeServices = new Set(
  [...composeSource.matchAll(/^\s{2}([a-z0-9-]+):\s*$/gm)].map(
    (match) => match[1],
  ),
);
const platformTunnel = read(platformTunnelPath);
const leadTunnel = read(leadTunnelPath);
const platformTunnelHosts = new Set(
  [...platformTunnel.matchAll(/hostname:\s*([^\s]+)/g)].map((match) => match[1]),
);
const leadTunnelHosts = new Set(
  [...leadTunnel.matchAll(/hostname:\s*([^\s]+)/g)].map((match) => match[1]),
);

const siteIds = fs
  .readdirSync(path.resolve(repoRoot, "sites"), { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() &&
      fs.existsSync(path.resolve(repoRoot, "sites", entry.name, "package.json")),
  )
  .map((entry) => entry.name)
  .sort();

const siteModels = [];
const routeRows = [];
const brokenTargetRows = [];

for (const siteId of siteIds) {
  const siteRoot = `sites/${siteId}`;
  const registry = registryById.get(siteId);
  const primaryDomain =
    registry?.domains?.[0] ??
    (siteId === "_starter-template" ? "example.com" : `${siteId}.com`);
  const sourcePageFiles =
    siteId === "wa-aas"
      ? walk(`${siteRoot}/src/app`, (absolute) =>
          /\/page(?:\.next)?\.(tsx?|jsx?)$/.test(absolute),
        )
      : walk(`${siteRoot}/src/pages`, (absolute) =>
          /\.(astro|tsx?|jsx?|mjs)$/.test(absolute),
        ).filter((file) => !/\/(?:robots\.txt|sitemap\.xml)\.(?:ts|js|mjs)$/.test(file));
  const sourceRoutes = sourcePageFiles.map((file) => ({
    route:
      siteId === "wa-aas"
        ? nextSourceRoute(siteRoot, file)
        : astroSourceRoute(siteRoot, file),
    file,
  }));
  const builtFiles =
    siteId === "wa-aas"
      ? []
      : walk(`${siteRoot}/dist`, (absolute) => absolute.endsWith(".html"));

  const site = {
    id: siteId,
    stack: siteId === "wa-aas" ? "Next.js" : "Astro",
    registry,
    primaryDomain,
    sourceRoutes,
    builtFiles,
    build: buildEvidence[siteId] ?? { status: "unknown", detail: "" },
  };

  const tenantAttached = registry?.domains?.some((domain) =>
    tenantHosts.has(domain.replace(/^www\./, "")),
  );
  const coreHost =
    siteId === "wa-aas" || siteId === "leadcarvan";
  const composeService = registry?.compose?.service ?? "";
  const buildService = registry?.compose?.buildService ?? "";
  const composeDeclared =
    composeServices.has(composeService) ||
    composeService === "front-end" ||
    composeService === "leadcaravan-fallback";
  const sourceComposeService =
    siteId === "leadcarvan"
      ? "leadcaravan-marketing"
      : composeService;
  const sourceComposeDeclared =
    composeServices.has(sourceComposeService) ||
    sourceComposeService === "front-end";
  const tunnelHosts =
    siteId === "leadcarvan" ? leadTunnelHosts : platformTunnelHosts;
  const edgeDeclared =
    registry?.edge === "external-wix" ||
    registry?.edge === "unattached" ||
    registry?.domains?.some((domain) => tunnelHosts.has(domain));

  Object.assign(site, {
    tenantAttached,
    coreHost,
    composeService,
    buildService,
    composeDeclared,
    sourceComposeService,
    sourceComposeDeclared,
    edgeDeclared,
    public: publicProbeEvidence[siteId] ?? {
      verdict: siteId === "_starter-template" ? "not-applicable" : "not-probed",
      samples: [],
    },
  });

  const rowDefinitions =
    siteId === "_starter-template" || siteId === "wa-aas"
      ? sourceRoutes.map((source) => ({
          route: source.route,
          source,
          buildOutput: "",
          pageKind:
            source.route.includes(":") || source.route.includes("*")
              ? "dynamic-source-page"
              : "source-page",
        }))
      : builtFiles.map((file) => {
          const route = builtHtmlRoute(siteRoot, file);
          const source =
            sourceRoutes.find((entry) => entry.route === route) ??
            sourceRoutes.find((entry) => dynamicPatternMatches(entry.route, route)) ??
            (siteId === "yoursolarinfo" || siteId === "yourhvacinfo"
              ? {
                  route: "*route",
                  file: `${siteRoot}/src/pages/[...route].astro`,
                }
              : null);
          return {
            route,
            source,
            buildOutput: file,
            pageKind: source?.route === route ? "built-static-page" : "built-generated-page",
          };
        });

  for (const definition of rowDefinitions) {
    let linkCount = 0;
    let localTargetCount = 0;
    let brokenCount = 0;
    const broken = [];

    if (definition.buildOutput) {
      const html = read(definition.buildOutput);
      const targets = [
        ...html.matchAll(
          /(?:^|\s)(?:href|src|action)\s*=\s*(["'])(.*?)\1/gi,
        ),
      ].map((match) => match[2]);
      linkCount = targets.length;
      const documentPath = builtDocumentPath(siteRoot, definition.buildOutput);
      for (const target of targets) {
        const classified = classifyTarget(site, documentPath, target);
        if (
          classified.kind === "route" ||
          classified.kind === "asset" ||
          classified.kind === "runtime-handler"
        ) {
          localTargetCount += 1;
        }
        if (!classified.resolved) {
          brokenCount += 1;
          broken.push(`${classified.kind}:${classified.target}`);
          brokenTargetRows.push({
            site: siteId,
            sourceRoute: definition.route,
            targetKind: classified.kind,
            target: classified.target,
          });
        }
      }
    }

    let routeVerdict = "source-only";
    if (definition.buildOutput && brokenCount === 0) routeVerdict = "built-links-resolve";
    else if (definition.buildOutput && brokenCount > 0)
      routeVerdict = "built-broken-local-targets";
    if (siteId === "wa-aas") routeVerdict = "dynamic-runtime-source-owned";
    if (siteId === "_starter-template") routeVerdict = "template-build-blocked";

    routeRows.push({
      site_id: siteId,
      stack: site.stack,
      route: definition.route,
      page_kind: definition.pageKind,
      route_source: definition.source?.file ?? "",
      build_output: definition.buildOutput,
      build_status: site.build.status,
      route_verdict: routeVerdict,
      internal_target_count: localTargetCount,
      broken_local_target_count: brokenCount,
      broken_local_targets: [...new Set(broken)].join("|"),
      registry_status: registry
        ? "registered"
        : siteId === "_starter-template"
          ? "template-only"
          : "missing",
      tenant_status: coreHost
        ? "core-host-special-case"
        : tenantAttached
          ? "tenant-attached"
          : registry?.edge === "external-wix"
            ? "external-domain"
            : "not-tenant-attached",
      compose_service: composeService,
      source_compose_service: sourceComposeService,
      compose_status:
        composeDeclared && sourceComposeDeclared
          ? "declared"
          : "missing-or-indirect",
      edge: registry?.edge ?? "",
      edge_status: edgeDeclared ? "declared-or-intentional" : "missing",
      deployment_status: registry?.deploymentStatus ?? "",
      primary_domain: primaryDomain,
      public_probe_verdict: site.public.verdict,
      notes:
        definition.buildOutput && linkCount === 0
          ? "Built page contains no href/src/action targets."
          : "",
    });
  }

  siteModels.push(site);
}

function countBy(rows, key) {
  const result = new Map();
  for (const row of rows) {
    const value = typeof key === "function" ? key(row) : row[key];
    result.set(value, (result.get(value) ?? 0) + 1);
  }
  return result;
}

function md(value) {
  return String(value ?? "—")
    .replaceAll("|", "\\|")
    .replaceAll("\n", "<br>");
}

function code(value) {
  return value ? `\`${String(value).replaceAll("`", "\\`")}\`` : "—";
}

function csvValue(value) {
  const text = value == null ? "" : String(value);
  return /[",\n\r]/.test(text)
    ? `"${text.replaceAll('"', '""')}"`
    : text;
}

const csvColumns = [
  "site_id",
  "stack",
  "route",
  "page_kind",
  "route_source",
  "build_output",
  "build_status",
  "route_verdict",
  "internal_target_count",
  "broken_local_target_count",
  "broken_local_targets",
  "registry_status",
  "tenant_status",
  "compose_service",
  "source_compose_service",
  "compose_status",
  "edge",
  "edge_status",
  "deployment_status",
  "primary_domain",
  "public_probe_verdict",
  "notes",
];
const csvText = [
  csvColumns.join(","),
  ...routeRows
    .slice()
    .sort(
      (left, right) =>
        left.site_id.localeCompare(right.site_id) ||
        left.route.localeCompare(right.route),
    )
    .map((row) =>
      csvColumns.map((column) => csvValue(row[column])).join(","),
    ),
].join("\n");

const totalBuiltRoutes = routeRows.filter((row) =>
  row.page_kind.startsWith("built-"),
).length;
const totalBrokenTargets = brokenTargetRows.length;
const siteRouteCounts = countBy(routeRows, "site_id");
const brokenBySite = countBy(brokenTargetRows, "site");

const report = [];
report.push("# Standalone Sites Routing Index");
report.push("");
report.push(`Date: ${generatedDate}`);
report.push("");
report.push(
  "Execution checklist: [`standalone-sites-routing-index-2026-07-16.md`](../../../Scrolls/checklists/standalone-sites-routing-index-2026-07-16.md)",
);
report.push("");
report.push(
  "Related broad audit: [`ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md`](../../../reports/frontend-and-design/ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md)",
);
report.push("");
report.push(
  "Machine-readable route index: `.agents/reports/data-exports/standalone-sites-routing-index-2026-07-16.csv`",
);
report.push("");
report.push("## Scope and proof lanes");
report.push("");
report.push(
  "This focused index covers every package under `sites/*`: the seven deployable standalone sites plus `_starter-template`. It reconciles source routes, fresh build output, internal static links/assets, the site registry, tenant registry, compose services, tunnel/edge declarations, and sampled public HTTP behavior.",
);
report.push("");
report.push(
  "Build success does not prove DNS, edge ownership, browser rendering, backend handlers, forms, auth, or payment execution. Those lanes remain separately labeled.",
);
report.push("");
report.push("## Executive findings");
report.push("");
report.push(
  `- The seven deployable sites all build from the current checkout. The six Astro builds emitted **${totalBuiltRoutes} concrete HTML routes**; WA-AAS built the static root and dynamic catch-all while retaining **${siteRouteCounts.get("wa-aas") ?? 0} source-owned public page routes**.`,
);
report.push(
  `- The starter scaffold still fails before routing proof because its standalone \`astro\` dependency is not installed.`,
);
report.push(
  `- The built-HTML crawl found **${totalBrokenTargets} unresolved local route/asset references** across ${brokenBySite.size} site(s). See the broken-target section for exact paths.`,
);
report.push(
  "- Public route samples are healthy for Lead Caravan and Your Solar Info. Book With Benji and OneAndOnlyBenji serve page routes but return HTML for their current hero PNG URLs.",
);
report.push(
  "- `wa-aas.com` is not routed to its declared public platform owner: every sampled route redirects to the corresponding Lead Caravan route.",
);
report.push(
  "- Your HVAC Info remains intentionally non-live and DNS-unresolved. Keystroke Lock remains externally served by Wix; repo-specific nested routes return 404.",
);
report.push(
  "- The route audit wrapper is not solid: `bun run dev:domain:origins` still crashes because `parseDockerPortPairs` is no longer exported.",
);
report.push(
  "- Registry/config drift remains: the domain ownership map records `wa-aas.com` as contested by App Shell and the `wa-aas` site; Book/One are labeled `cloudflare-pages` in the site registry while the current site README says tunnel tenants; and Lead Caravan source builds to `leadcaravan-marketing` while the registered live origin is `leadcaravan-fallback`.",
);
report.push("");
report.push("## Site routing summary");
report.push("");
report.push(
  "| Site | Routes indexed | Build | Static link crawl | Registry / origin | Public proof | Overall |",
);
report.push("| --- | ---: | --- | --- | --- | --- | --- |");
for (const site of siteModels) {
  const count = siteRouteCounts.get(site.id) ?? 0;
  const broken = brokenBySite.get(site.id) ?? 0;
  const registrySummary = site.registry
    ? `${site.registry.deploymentStatus}; ${site.composeService || "no service"}`
    : site.id === "_starter-template"
      ? "template only"
      : "missing";
  let overall = "yellow";
  if (
    ["sampled-routes-healthy"].includes(site.public.verdict) &&
    broken === 0 &&
    site.build.status === "pass"
  ) {
    overall = "green";
  }
  if (
    site.public.verdict === "wrong-owner-redirects-to-leadcaravan" ||
    site.public.verdict === "pages-healthy-asset-misrouted" ||
    broken > 0
  ) {
    overall = "red";
  }
  if (
    site.public.verdict === "dns-unresolved" &&
    site.registry?.deploymentStatus === "non-live" &&
    broken === 0
  ) {
    overall = "yellow-intentional";
  }
  if (site.id === "_starter-template") overall = "yellow";
  report.push(
    `| ${code(site.id)} | ${count} | ${code(site.build.status)}<br>${md(site.build.detail)} | ${broken === 0 ? "no unresolved local targets" : `${broken} unresolved targets`} | ${md(registrySummary)}<br>${code(site.sourceComposeService || site.composeService)} | ${code(site.public.verdict)} | ${code(overall)} |`,
  );
}
report.push("");
report.push("## Registry, tenant, compose, and edge reconciliation");
report.push("");
report.push(
  "| Site | Domains | Tenant/core status | Registered service | Source-serving service | Edge | Config findings |",
);
report.push("| --- | --- | --- | --- | --- | --- | --- |");
for (const site of siteModels.filter((entry) => entry.id !== "_starter-template")) {
  const findings = [];
  if (site.id === "wa-aas") {
    findings.push("domain ownership map conflicts between App Shell and site entry");
  }
  if (
    ["bookwithbenji", "oneandonlybenji"].includes(site.id) &&
    site.registry?.edge === "cloudflare-pages"
  ) {
    findings.push("registry says Cloudflare Pages; sites README says tunnel tenant");
  }
  if (site.id === "leadcarvan") {
    findings.push("live registry uses fallback :3012; source compose service is marketing :3014");
    findings.push("file-format clean URLs require fallback/custom try_files behavior");
  }
  if (site.id === "bookwithbenji") {
    findings.push("file-format output on stock nginx lacks an explicit $uri.html rule");
  }
  if (site.id === "yourhvacinfo") {
    findings.push("registered as non-live/unattached; absent from generated platform tunnel");
  }
  if (site.id === "keystroke-lock") {
    findings.push("external Wix ownership is intentional until cutover");
  }
  report.push(
    `| ${code(site.id)} | ${md(site.registry?.domains?.join("<br>") ?? "—")} | ${site.coreHost ? "core-host special case" : site.tenantAttached ? "tenant attached" : site.registry?.edge === "external-wix" ? "external" : "not attached"} | ${code(site.composeService)} | ${code(site.sourceComposeService)} | ${code(site.registry?.edge)} | ${findings.length ? findings.map(md).join("<br>") : "aligned"} |`,
  );
}
report.push("");
report.push("## Public route samples");
report.push("");
report.push("| Site | Requested URL | Status | Final URL | Content type | Assessment |");
report.push("| --- | --- | ---: | --- | --- | --- |");
for (const site of siteModels) {
  for (const sample of site.public.samples) {
    const [requested, status, effective, contentType] = sample;
    let assessment = "route responded";
    if (status === 0) assessment = "DNS unresolved";
    else if (requested.endsWith(".png") && !contentType.startsWith("image/"))
      assessment = "asset misrouted as HTML";
    else if (
      new URL(requested).hostname.replace(/^www\./, "") !==
      new URL(effective).hostname.replace(/^www\./, "")
    )
      assessment = "cross-domain redirect";
    else if (status >= 400) assessment = "route missing on public owner";
    report.push(
      `| ${code(site.id)} | ${code(requested)} | ${status || "000"} | ${code(effective)} | ${code(contentType)} | ${md(assessment)} |`,
    );
  }
}
report.push("");
report.push("## Broken built-page targets");
report.push("");
if (brokenTargetRows.length === 0) {
  report.push("No unresolved local built-page targets were found.");
} else {
  report.push("| Site | Source route | Target kind | Unresolved target |");
  report.push("| --- | --- | --- | --- |");
  for (const row of brokenTargetRows) {
    report.push(
      `| ${code(row.site)} | ${code(row.sourceRoute)} | ${code(row.targetKind)} | ${code(row.target)} |`,
    );
  }
}
report.push("");
report.push("## Complete route index");
report.push("");
report.push(
  "| Site | Route | Kind | Source | Build output | Link status | Public status |",
);
report.push("| --- | --- | --- | --- | --- | --- | --- |");
for (const row of routeRows
  .slice()
  .sort(
    (left, right) =>
      left.site_id.localeCompare(right.site_id) ||
      left.route.localeCompare(right.route),
  )) {
  report.push(
    `| ${code(row.site_id)} | ${code(row.route)} | ${code(row.page_kind)} | ${code(row.route_source)} | ${code(row.build_output)} | ${row.broken_local_target_count === 0 ? code(row.route_verdict) : `${code(row.route_verdict)}<br>${row.broken_local_target_count} broken`} | ${code(row.public_probe_verdict)} |`,
  );
}
report.push("");
report.push("## Verification record");
report.push("");
report.push("- Deployable builds:");
for (const [site, evidence] of Object.entries(buildEvidence)) {
  report.push(`  - ${code(site)}: ${code(evidence.status)} — ${evidence.detail}`);
}
report.push("- Focused tests/checks:");
for (const [site, evidence] of Object.entries(testEvidence)) {
  report.push(`  - ${code(site)}: ${evidence}.`);
}
report.push(
  "- Domain-origin wrapper: failed before probes on the missing `parseDockerPortPairs` export.",
);
report.push(
  "- Public HTTP: sampled with redirect-following `curl` on 2026-07-16; exact results are listed above.",
);
report.push(
  "- Local HTTP/browser proof: not collected; the static sites were built and crawled from `dist/`, and WA-AAS was source/build tested.",
);
report.push("");
report.push("## Priority fixes");
report.push("");
report.push(
  "1. Restore `wa-aas.com` hostname ownership so platform/auth/product routes do not cross-brand redirect to Lead Caravan.",
);
report.push(
  "2. Fix the source-owned broken assets: make Book With Benji's nested confirmation-page asset URLs root-relative and restore/remove Your HVAC Info's missing `/styles.css` reference.",
);
report.push(
  "3. Fix Book With Benji and OneAndOnlyBenji public static-asset routing so hero PNG paths return image bytes and correct content types.",
);
report.push(
  "4. Repair `bun run dev:domain:origins` and add it to the site-routing acceptance lane.",
);
report.push(
  "5. Reconcile `sites.registry.json`, `sites/README.md`, tenant registry, and tunnel docs around Cloudflare Pages versus tunnel ownership.",
);
report.push(
  "6. Add an explicit clean-URL nginx configuration for file-format Astro sites, or keep them behind an owner that implements `$uri.html` resolution.",
);
report.push(
  "7. Repair or retire `sites/oneandonlybenji/check-site.mjs`; it currently treats its source directory as deployed output.",
);
report.push(
  "8. Install/freeze `_starter-template` dependencies in its validation lane so the scaffold build is reproducible.",
);
report.push("");
report.push("## Sources");
report.push("");
for (const source of [
  "sites/README.md",
  sitesRegistryPath,
  tenantRegistryPath,
  "apps/app-shell-app/platform-ops/scripts/config/domains.mjs",
  composeSitesPath,
  platformTunnelPath,
  leadTunnelPath,
  "launch/cloudflared/README.md",
  "sites/*/astro.config.mjs",
  "sites/wa-aas/src/app",
  "sites/*/src/pages",
  "sites/*/dist",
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
      sites: siteModels.length,
      routeRows: routeRows.length,
      builtRoutes: totalBuiltRoutes,
      brokenLocalTargets: totalBrokenTargets,
      brokenSites: [...brokenBySite.entries()],
    },
    null,
    2,
  ),
);
