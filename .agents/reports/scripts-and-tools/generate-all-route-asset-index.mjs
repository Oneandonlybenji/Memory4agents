#!/usr/bin/env bun

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const repoRoot = process.cwd();
const routeOutput = path.join(
  repoRoot,
  ".agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv",
);
const assetOutput = path.join(
  repoRoot,
  ".agents/reports/data-exports/all-apps-tools-sites-asset-inventory-2026-07-15.csv",
);

const ignoredDirectoryNames = new Set([
  ".astro",
  ".git",
  ".next",
  ".turbo",
  "Active",
  "build",
  "dist",
  "node_modules",
]);
const sourceExtensions = new Set([
  ".astro",
  ".css",
  ".html",
  ".js",
  ".jsx",
  ".json",
  ".mjs",
  ".scss",
  ".ts",
  ".tsx",
]);
const assetExtensions = new Set([
  ".avif",
  ".css",
  ".gif",
  ".ico",
  ".jpeg",
  ".jpg",
  ".js",
  ".json",
  ".lottie",
  ".md",
  ".mp3",
  ".mp4",
  ".otf",
  ".pdf",
  ".png",
  ".svg",
  ".ttf",
  ".webm",
  ".webp",
  ".woff",
  ".woff2",
]);

function exists(relativePath) {
  return fs.existsSync(path.join(repoRoot, relativePath));
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(repoRoot, relativePath), "utf8"));
}

function walk(relativeRoot, predicate = () => true) {
  const absoluteRoot = path.join(repoRoot, relativeRoot);
  if (!fs.existsSync(absoluteRoot)) return [];
  const results = [];
  const visit = (absoluteDirectory) => {
    for (const entry of fs.readdirSync(absoluteDirectory, { withFileTypes: true })) {
      if (entry.isDirectory() && ignoredDirectoryNames.has(entry.name)) continue;
      const absolutePath = path.join(absoluteDirectory, entry.name);
      if (entry.isDirectory()) visit(absolutePath);
      else if (entry.isFile() && predicate(absolutePath)) {
        results.push(path.relative(repoRoot, absolutePath).replaceAll(path.sep, "/"));
      }
    }
  };
  visit(absoluteRoot);
  return results.sort();
}

function normalizeRoute(route) {
  if (!route) return "/";
  const value = route.startsWith("/") ? route : `/${route}`;
  if (value === "/") return value;
  return value.replace(/\/{2,}/g, "/").replace(/\/$/, "");
}

function nextPageRoute(appRoot, file) {
  const appPrefix = `${appRoot}/src/app/`;
  if (!file.startsWith(appPrefix)) return null;
  const relative = file
    .slice(appPrefix.length)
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

function astroPageRoute(siteRoot, file) {
  const prefix = `${siteRoot}/src/pages/`;
  if (!file.startsWith(prefix)) return null;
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

function builtHtmlRoute(siteRoot, file) {
  const prefix = `${siteRoot}/dist/`;
  if (!file.startsWith(prefix) || !file.endsWith(".html")) return null;
  let relative = file.slice(prefix.length);
  if (relative === "index.html") return "/";
  relative = relative.replace(/\/index\.html$/, "").replace(/\.html$/, "");
  return normalizeRoute(relative);
}

function routeIsPage(route) {
  return !route.startsWith("/api/") && route !== "/robots.txt" && route !== "/sitemap.xml";
}

function routeKind(route, defaultKind = "page") {
  if (route.includes("/tools/") || route === "/tools" || route.startsWith("/sandbox/tools/")) {
    return "tool-page";
  }
  if (route === "/404") return "error-page";
  return defaultKind;
}

function csvValue(value) {
  const text = value == null ? "" : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function writeCsv(file, rows, columns) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const lines = [columns.join(",")];
  for (const row of rows) lines.push(columns.map((column) => csvValue(row[column])).join(","));
  fs.writeFileSync(file, `${lines.join("\n")}\n`);
}

async function importModule(relativePath) {
  return import(pathToFileURL(path.join(repoRoot, relativePath)).href);
}

const pageFileCache = new Map();
function pageFilesFor(appRoot) {
  if (!pageFileCache.has(appRoot)) {
    pageFileCache.set(
      appRoot,
      walk(`${appRoot}/src/app`, (file) => /\/page(?:\.next)?\.(tsx?|jsx?)$/.test(file)),
    );
  }
  return pageFileCache.get(appRoot);
}

function implementationFor(appRoot, route, fallback) {
  const pages = pageFilesFor(appRoot);
  const exact = pages.find((file) => nextPageRoute(appRoot, file) === normalizeRoute(route));
  return exact ?? fallback ?? pages.find((file) => file.includes("[[...path]]") || file.includes("[...path]")) ?? "";
}

const routeRows = [];

function addRoute(row) {
  const normalized = normalizeRoute(row.route);
  const key = `${row.surface_kind}|${row.surface_id}|${row.page_kind}|${normalized}`;
  if (routeRows.some((candidate) => candidate._key === key)) return;
  routeRows.push({
    _key: key,
    surface_kind: row.surface_kind,
    surface_id: row.surface_id,
    page_kind: row.page_kind,
    route: normalized,
    base_path: row.base_path ?? "",
    route_state: row.route_state ?? "unknown",
    auth_policy: row.auth_policy ?? "unknown",
    data_policy: row.data_policy ?? "unknown",
    source_status: row.source_status ?? "source-present",
    registry_status: row.registry_status ?? "not-applicable",
    route_source: row.route_source ?? "",
    implementation_source: row.implementation_source ?? "",
    local_runtime_status: row.local_runtime_status ?? "not-exercised",
    public_runtime_status: row.public_runtime_status ?? "not-exercised",
    asset_scope: row.asset_scope ?? row.surface_id,
    notes: row.notes ?? "",
  });
}

const subapps = readJson("apps/app-shell-app/platform/app-shell/src/manifest/subapps.json");
const subappById = new Map(subapps.map((entry) => [entry.id, entry]));
const contractSpecs = [
  ["app-shell", "apps/app-shell-app", "apps/app-shell-app/src/app/route-contract.ts", "appShellNextRouteContract"],
  ["chat", "apps/chat-app", "apps/chat-app/src/app/route-contract.ts", "chatRouteContract"],
  ["creative", "apps/creative-app", "apps/creative-app/src/app/route-contract.ts", "creativeRouteContract"],
  ["success", "apps/customer-success-app", "apps/customer-success-app/src/app/route-contract.ts", "successRouteContract"],
  ["finance", "apps/finance-app", "apps/finance-app/src/app/route-contract.ts", "financeRouteContract"],
  ["legal", "apps/legal-app", "apps/legal-app/src/app/route-contract.ts", "legalRouteContract"],
  ["product", "apps/product-app", "apps/product-app/src/app/route-contract.ts", "productRouteContract"],
  ["projects", "apps/project-management-app", "apps/project-management-app/src/app/route-contract.ts", "projectsRouteContract"],
  ["tech", "apps/tech-app", "apps/tech-app/src/app/route-contract.ts", "techRouteContract"],
  ["sandbox", "apps/app-shell-app", "apps/app-shell-app/src/sandbox/src/app/route-contract.ts", "sandboxRouteContract"],
];

const canonicalBySurface = new Map();
for (const [surfaceId, appRoot, contractPath, exportName] of contractSpecs) {
  const module = await importModule(contractPath);
  const contract = module[exportName];
  const manifest = subappById.get(surfaceId);
  const canonical = new Set();
  canonicalBySurface.set(surfaceId, canonical);
  const catchAll = surfaceId === "sandbox"
    ? "apps/app-shell-app/src/app/sandbox/[[...path]]/page.tsx"
    : implementationFor(appRoot, contract.basePath);
  for (const route of contract.canonicalRoutes) {
    const normalized = normalizeRoute(route.path);
    if (!routeIsPage(normalized)) continue;
    canonical.add(normalized);
    const readiness = contract.routeReadiness.find((entry) => normalizeRoute(entry.path) === normalized);
    addRoute({
      surface_kind: routeKind(normalized, surfaceId === "sandbox" ? "sandbox-page" : "app-page"),
      surface_id: surfaceId,
      page_kind: "canonical",
      route: normalized,
      base_path: contract.basePath,
      route_state: readiness?.state,
      auth_policy: readiness?.authPolicy ?? manifest?.authPolicy,
      data_policy: readiness?.dataPolicy,
      source_status: implementationFor(appRoot, normalized, catchAll) ? "contracted-and-wired" : "contracted-no-page-match",
      registry_status: manifest ? "subapp-manifest" : "shell-owned",
      route_source: contractPath,
      implementation_source: implementationFor(appRoot, normalized, catchAll),
      notes: readiness?.note ?? manifest?.maturity?.note ?? "",
    });
  }
  for (const redirect of contract.compatRedirects) {
    if (!routeIsPage(redirect.from)) continue;
    addRoute({
      surface_kind: routeKind(redirect.from, surfaceId === "sandbox" ? "sandbox-page" : "app-page"),
      surface_id: surfaceId,
      page_kind: "compat-redirect",
      route: redirect.from,
      base_path: contract.basePath,
      route_state: "redirect",
      auth_policy: manifest?.authPolicy,
      source_status: "contracted-redirect",
      registry_status: manifest ? "subapp-manifest" : "shell-owned",
      route_source: contractPath,
      implementation_source: implementationFor(appRoot, redirect.from, catchAll),
      notes: `Redirects to ${redirect.to}`,
    });
  }
  for (const redirect of contract.legacyRedirects) {
    if (!routeIsPage(redirect.from)) continue;
    addRoute({
      surface_kind: routeKind(redirect.from, surfaceId === "sandbox" ? "sandbox-page" : "app-page"),
      surface_id: surfaceId,
      page_kind: "legacy-redirect",
      route: redirect.from,
      base_path: contract.basePath,
      route_state: "redirect",
      auth_policy: manifest?.authPolicy,
      source_status: "contracted-redirect",
      registry_status: manifest ? "subapp-manifest" : "shell-owned",
      route_source: contractPath,
      implementation_source: implementationFor(appRoot, redirect.from, catchAll),
      notes: `Redirects to ${redirect.to}`,
    });
  }
}

const appShellCanonical = canonicalBySurface.get("app-shell") ?? new Set();
for (const file of pageFilesFor("apps/app-shell-app")) {
  const route = nextPageRoute("apps/app-shell-app", file);
  if (!route || !routeIsPage(route) || appShellCanonical.has(route)) continue;
  addRoute({
    surface_kind: route.startsWith("/sandbox/") ? "sandbox-page" : "app-page",
    surface_id: "app-shell",
    page_kind: "implemented-uncontracted",
    route,
    base_path: "/",
    route_state: "unknown",
    auth_policy: "unknown",
    data_policy: "unknown",
    source_status: "filesystem-page-missing-contract",
    registry_status: "shell-owned",
    route_source: file,
    implementation_source: file,
    notes: "Filesystem App Router page is not documented by the App Shell canonical route contract.",
  });
}

const projectsCanonical = canonicalBySurface.get("projects") ?? new Set();
const projectsRouterPath = "apps/project-management-app/src/app/routes.ts";
const projectsRouterSource = fs.readFileSync(path.join(repoRoot, projectsRouterPath), "utf8");
const projectsServedRoutes = new Set();
if (/index:\s*true/.test(projectsRouterSource)) projectsServedRoutes.add("/projects");
for (const match of projectsRouterSource.matchAll(/path:\s*"([^"]+)"/g)) {
  const value = match[1];
  if (value === "*") continue;
  projectsServedRoutes.add(normalizeRoute(value.startsWith("/") ? value : `/projects/${value}`));
}
for (const route of projectsServedRoutes) {
  if (projectsCanonical.has(route)) continue;
  addRoute({
    surface_kind: routeKind(route, "app-page"),
    surface_id: "projects",
    page_kind: "implemented-uncontracted",
    route,
    base_path: "/projects",
    route_state: route === "/projects/github" ? "internal-allowlisted" : "unknown",
    auth_policy: "session-required",
    data_policy: "unknown",
    source_status: "router-page-missing-contract",
    registry_status: "subapp-manifest",
    route_source: projectsRouterPath,
    implementation_source: projectsRouterPath,
    notes: route === "/projects/github"
      ? "Router-only route is explicitly allowlisted as internal by the parity test."
      : "Router serves this page but the canonical Projects route contract does not list it.",
  });
}

const crmContractPath = "apps/app-shell-app/contracts/crm/src/routes.ts";
const crmModule = await importModule(crmContractPath);
const crmContract = crmModule.crmRouteContract;
const crmCanonical = new Set(crmContract.canonicalRoutes.map((route) => normalizeRoute(route.path)));
canonicalBySurface.set("crm", crmCanonical);
for (const route of crmContract.canonicalRoutes) {
  const normalized = normalizeRoute(route.path);
  const readiness = crmContract.routeReadiness.find((entry) => normalizeRoute(entry.path) === normalized);
  addRoute({
    surface_kind: "app-page",
    surface_id: "crm",
    page_kind: "canonical",
    route: normalized,
    base_path: crmContract.basePath,
    route_state: readiness?.state,
    auth_policy: readiness?.authPolicy,
    data_policy: readiness?.dataPolicy,
    source_status: "contracted-and-wired",
    registry_status: "subapp-manifest",
    route_source: crmContractPath,
    implementation_source: "apps/crm-app/src/app/crm-route-manifest.ts",
    notes: readiness?.note ?? "",
  });
}
for (const kind of ["compatRedirects", "legacyRedirects"]) {
  for (const redirect of crmContract[kind]) {
    addRoute({
      surface_kind: "app-page",
      surface_id: "crm",
      page_kind: kind === "compatRedirects" ? "compat-redirect" : "legacy-redirect",
      route: redirect.from,
      base_path: crmContract.basePath,
      route_state: "redirect",
      auth_policy: "session-required",
      source_status: "contracted-redirect",
      registry_status: "subapp-manifest",
      route_source: crmContractPath,
      implementation_source: "apps/crm-app/src/app/crm-route-manifest.ts",
      notes: `Redirects to ${redirect.to}`,
    });
  }
}

const experienceAudit = readJson("apps/app-shell-app/model-inventory/design-tokenization-by-experience.json");
for (const experience of experienceAudit.experiences) {
  if (!['crm', 'sandbox'].includes(experience.experience_name)) continue;
  const surfaceId = experience.experience_name;
  const canonical = canonicalBySurface.get(surfaceId) ?? new Set();
  for (const route of experience.route_paths) {
    const normalized = normalizeRoute(route);
    if (canonical.has(normalized)) continue;
    addRoute({
      surface_kind: routeKind(normalized, surfaceId === "sandbox" ? "sandbox-page" : "app-page"),
      surface_id: surfaceId,
      page_kind: "implemented-uncontracted",
      route: normalized,
      base_path: `/${surfaceId}`,
      route_state: surfaceId === "sandbox" ? "internal" : "unknown",
      auth_policy: subappById.get(surfaceId)?.authPolicy,
      data_policy: "unknown",
      source_status: "implementation-inventory-only",
      registry_status: "subapp-manifest",
      route_source: "apps/app-shell-app/model-inventory/experience-route-map.csv",
      implementation_source: surfaceId === "crm"
        ? "apps/crm-app/src/app/crm-route-manifest.ts"
        : "apps/app-shell-app/src/app/sandbox/[[...path]]/page.tsx",
      notes: "Route is present in the page inventory but absent from the canonical route contract.",
    });
  }
}

addRoute({
  surface_kind: "app-page",
  surface_id: "crm",
  page_kind: "implemented-uncontracted",
  route: "/crm/sign/session/:token",
  base_path: "/crm",
  route_state: "public-signing",
  auth_policy: "public-token",
  data_policy: "backend",
  source_status: "implementation-only",
  registry_status: "subapp-manifest",
  route_source: "apps/crm-app/src/app/routes.ts",
  implementation_source: "apps/crm-app/src/app/features/documents/pages/sign.tsx",
  notes: "Public signing router is implemented separately from the CRM canonical route contract.",
});

addRoute({
  surface_kind: "app-page",
  surface_id: "game",
  page_kind: "canonical-missing-contract",
  route: "/game",
  base_path: "/game",
  route_state: "experimental",
  auth_policy: subappById.get("game")?.authPolicy,
  data_policy: "backend",
  source_status: "manifest-and-page-no-route-contract",
  registry_status: "subapp-manifest",
  route_source: "apps/app-shell-app/platform/app-shell/src/manifest/subapps.json",
  implementation_source: "apps/game-app/src/app/[[...path]]/page.next.tsx",
  notes: "Game is a single-page surface with in-page sections and no app route contract.",
});

const publicRoutes = subappById.get("front-end").publicRouteOwnership.routes;
const publicPageFiles = pageFilesFor("sites/wa-aas");
for (const route of publicRoutes) {
  const normalized = normalizeRoute(route);
  const exact = publicPageFiles.find((file) => nextPageRoute("sites/wa-aas", file) === normalized);
  const catchAll = publicPageFiles.find((file) => file.includes("[shareToken]"));
  addRoute({
    surface_kind: "public-app-page",
    surface_id: "front-end",
    page_kind: "canonical-public",
    route: normalized,
    base_path: "/",
    route_state: "live",
    auth_policy: "public",
    data_policy: "mixed",
    source_status: exact || (normalized.includes(":shareToken") && catchAll) ? "manifest-and-canonical-page" : "manifest-no-page-match",
    registry_status: "subapp-manifest",
    route_source: "apps/app-shell-app/platform/app-shell/src/manifest/subapps.json",
    implementation_source: exact ?? (normalized.includes(":shareToken") ? catchAll : ""),
    notes: "Canonical implementation ownership is sites/wa-aas/src/app; apps/front-end is a compatibility runtime.",
  });
}

const sitesRegistry = readJson("apps/app-shell-app/platform-ops/scripts/config/sites.registry.json");
const registeredSiteById = new Map(sitesRegistry.sites.map((site) => [site.id, site]));
const tenantsModule = await importModule("apps/app-shell-app/src/config/tenants.ts");
const attachedHosts = new Set(tenantsModule.TENANT_REGISTRY.map((entry) => entry.hostname));
const siteDirectories = fs.readdirSync(path.join(repoRoot, "sites"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(repoRoot, "sites", entry.name, "package.json")))
  .map((entry) => entry.name)
  .sort();

function siteRegistryStatus(siteId) {
  if (siteId === "_starter-template") return "template-only";
  if (siteId === "leadcarvan" || siteId === "wa-aas") return "core-host-special-case";
  const registry = registeredSiteById.get(siteId);
  if (!registry) return "missing-sites-registry";
  return registry.domains.some((domain) => attachedHosts.has(domain.replace(/^www\./, "")))
    ? "tenant-attached"
    : "config-only-not-tenant-attached";
}

for (const siteId of siteDirectories) {
  const siteRoot = `sites/${siteId}`;
  const registryStatus = siteRegistryStatus(siteId);
  if (siteId === "wa-aas") {
    for (const file of pageFilesFor(siteRoot)) {
      const route = nextPageRoute(siteRoot, file);
      if (!routeIsPage(route)) continue;
      addRoute({
        surface_kind: "site-page",
        surface_id: siteId,
        page_kind: "canonical-next-page",
        route,
        base_path: "/",
        route_state: "live",
        auth_policy: "public",
        data_policy: "mixed",
        source_status: "filesystem-page",
        registry_status: registryStatus,
        route_source: file,
        implementation_source: file,
        notes: "Canonical WA-AAS public runtime page.",
      });
    }
    continue;
  }

  if (siteId === "yoursolarinfo" || siteId === "yourhvacinfo") {
    const module = await importModule(`${siteRoot}/src/lib/site.mjs`);
    for (const page of module.collectPages()) {
      addRoute({
        surface_kind: "site-page",
        surface_id: siteId,
        page_kind: "generated-static-page",
        route: page.route,
        base_path: "/",
        route_state: registryStatus === "tenant-attached" ? "live-configured" : "source-only",
        auth_policy: "public",
        data_policy: "static-generated",
        source_status: "renderer-generated",
        registry_status: registryStatus,
        route_source: `${siteRoot}/src/lib/site.mjs`,
        implementation_source: `${siteRoot}/src/pages/[...route].astro`,
        notes: page.title,
      });
    }
    continue;
  }

  for (const file of walk(`${siteRoot}/src/pages`, (absolute) => /\.(astro|tsx?|jsx?|mjs)$/.test(absolute))) {
    const route = astroPageRoute(siteRoot, file);
    if (!routeIsPage(route)) continue;
    addRoute({
      surface_kind: siteId === "_starter-template" ? "site-template-page" : "site-page",
      surface_id: siteId,
      page_kind: route.includes(":") || route.includes("*") ? "dynamic-source-page" : "static-source-page",
      route,
      base_path: "/",
      route_state: registryStatus === "tenant-attached" || registryStatus === "core-host-special-case" ? "live-configured" : "source-only",
      auth_policy: "public",
      data_policy: "static",
      source_status: "filesystem-page",
      registry_status: registryStatus,
      route_source: file,
      implementation_source: file,
      notes: siteId === "_starter-template" ? "Scaffold route; not a deployed site." : "",
    });
  }

  if (siteId !== "_starter-template") {
    const knownRoutes = new Set(
      routeRows
        .filter((row) => row.surface_id === siteId)
        .map((row) => row.route),
    );
    for (const file of walk(`${siteRoot}/dist`, (absolute) => absolute.endsWith(".html"))) {
      const route = builtHtmlRoute(siteRoot, file);
      if (!route || knownRoutes.has(route)) continue;
      knownRoutes.add(route);
      addRoute({
        surface_kind: "site-page",
        surface_id: siteId,
        page_kind: "built-concrete-page",
        route,
        base_path: "/",
        route_state: "build-verified",
        auth_policy: "public",
        data_policy: "static",
        source_status: "current-build-output",
        registry_status: registryStatus,
        route_source: file,
        implementation_source: file,
        notes: "Concrete page emitted from a dynamic Astro source route in the current audit build.",
      });
    }
  }
}

function appSurfaceConfig(root, extraSourceRoots = []) {
  const topLevelComponentRoots = fs.existsSync(path.join(repoRoot, root))
    ? fs.readdirSync(path.join(repoRoot, root), { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && /(?:^|_)components$/.test(entry.name))
      .map((entry) => `${root}/${entry.name}`)
    : [];
  return {
    root,
    publicRoot: `${root}/public`,
    sourceRoots: [`${root}/src/app`, ...topLevelComponentRoots, ...extraSourceRoots],
    sourceFiles: [],
  };
}

function siteSurfaceConfig(siteId) {
  const root = `sites/${siteId}`;
  const sourceFiles = fs.readdirSync(path.join(repoRoot, root), { withFileTypes: true })
    .filter((entry) => entry.isFile() && /^site-config\.(?:js|mjs|ts)$/.test(entry.name))
    .map((entry) => `${root}/${entry.name}`);
  return {
    root,
    publicRoot: `${root}/public`,
    sourceRoots: [siteId === "wa-aas" ? `${root}/src/app` : `${root}/src`],
    sourceFiles: siteId === "wa-aas" ? [] : sourceFiles,
  };
}

const surfaceConfigs = new Map([
  ["app-shell", appSurfaceConfig("apps/app-shell-app", ["apps/app-shell-app/shell_pages"])],
  ["chat", appSurfaceConfig("apps/chat-app")],
  ["creative", appSurfaceConfig("apps/creative-app")],
  ["crm", appSurfaceConfig("apps/crm-app")],
  ["success", appSurfaceConfig("apps/customer-success-app")],
  ["finance", appSurfaceConfig("apps/finance-app")],
  ["front-end", appSurfaceConfig("apps/front-end")],
  ["game", appSurfaceConfig("apps/game-app")],
  ["legal", appSurfaceConfig("apps/legal-app")],
  ["product", appSurfaceConfig("apps/product-app")],
  ["projects", appSurfaceConfig("apps/project-management-app")],
  ["sandbox", appSurfaceConfig("apps/app-shell-app", ["apps/app-shell-app/shell_pages", "apps/app-shell-app/src/sandbox"])],
  ["tech", appSurfaceConfig("apps/tech-app")],
  ...siteDirectories.map((siteId) => [siteId, siteSurfaceConfig(siteId)]),
]);

function readSurfaceSource(config) {
  const files = new Set(config.sourceFiles);
  for (const sourceRoot of config.sourceRoots) {
    for (const file of walk(sourceRoot, (absolute) => sourceExtensions.has(path.extname(absolute).toLowerCase()))) {
      files.add(file);
    }
  }
  return [...files]
    .sort()
    .filter((file) => !/(?:^|\/)(?:__tests__|test-results)(?:\/|$)/.test(file))
    .filter((file) => !/\.(?:test|spec)\.[^.]+$/.test(file))
    .filter((file) => !file.includes("/components/controller/docs/source-app/"))
    .filter((file) => !file.includes("/clientSuccessSites/sources/") || !file.endsWith(".generated.ts"))
    .map((file) => ({ file, text: fs.readFileSync(path.join(repoRoot, file), "utf8") }));
}

function assetType(file) {
  const extension = path.extname(file).toLowerCase();
  if ([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"].includes(extension)) return "raster-image";
  if ([".svg", ".ico"].includes(extension)) return "vector-or-icon";
  if ([".woff", ".woff2", ".ttf", ".otf"].includes(extension)) return "font";
  if ([".mp4", ".webm", ".mp3"].includes(extension)) return "media";
  if ([".md", ".pdf"].includes(extension)) return "document";
  if ([".js", ".css", ".json", ".lottie"].includes(extension)) return "runtime-static";
  return "other";
}

function looksPlaceholder(value) {
  return /placeholder|sample|stub|demo|mock|todo|coming-soon/i.test(value);
}

const assetRows = [];
const assetRowKeys = new Set();
const assetStats = new Map();
for (const [surfaceId, config] of surfaceConfigs) {
  const sourceFiles = readSurfaceSource(config);
  const publicRoot = config.publicRoot;
  const publicFiles = walk(publicRoot, (absolute) => assetExtensions.has(path.extname(absolute).toLowerCase()));
  const seen = new Set();
  for (const file of publicFiles) {
    const webPath = `/${file.slice(`${publicRoot}/`.length)}`;
    const reference = sourceFiles.find((entry) => entry.text.includes(webPath) || entry.text.includes(path.basename(file)));
    const placeholder = looksPlaceholder(file);
    const stats = fs.statSync(path.join(repoRoot, file));
    const key = `${surfaceId}|${webPath}`;
    seen.add(webPath);
    assetRowKeys.add(key);
    assetRows.push({
      surface_kind: surfaceId.startsWith("_") || siteDirectories.includes(surfaceId) ? "site" : "app",
      surface_id: surfaceId,
      asset_path: webPath,
      asset_type: assetType(file),
      bytes: stats.size,
      reference_state: reference ? "referenced" : "not-directly-referenced",
      delivery_state: placeholder ? "placeholder-file" : reference ? "local-live" : "local-present-indirect-or-unused",
      source_file: reference?.file ?? file,
      notes: placeholder ? "Filename indicates a placeholder, sample, demo, mock, or stub asset." : "",
      _key: key,
    });
  }

  const localPattern = /["'`(]((?:\/(?:assets|images|fonts|videos|media|icons)[^"'`)\s?#]*|\/[^"'`)\s?#]*\.(?:svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|mp4|webm|pdf)))/gi;
  for (const entry of sourceFiles) {
    for (const match of entry.text.matchAll(localPattern)) {
      const assetPath = match[1];
      const assetPathWithoutQuery = assetPath.split(/[?#]/, 1)[0];
      if (
        assetPath.includes("${") ||
        assetPath.includes("\\") ||
        assetPath.endsWith("/") ||
        !assetExtensions.has(path.extname(assetPathWithoutQuery).toLowerCase())
      ) continue;
      if (seen.has(assetPath)) continue;
      const relative = assetPath.replace(/^\//, "");
      const candidates = [path.join(repoRoot, publicRoot, relative)];
      const delivered = candidates.some((candidate) => fs.existsSync(candidate));
      if (delivered) continue;
      seen.add(assetPath);
      assetRows.push({
        surface_kind: siteDirectories.includes(surfaceId) ? "site" : "app",
        surface_id: surfaceId,
        asset_path: assetPath,
        asset_type: assetType(assetPath),
        bytes: 0,
        reference_state: "referenced",
        delivery_state: looksPlaceholder(assetPath) ? "placeholder-missing" : "missing-local-reference",
        source_file: entry.file,
        notes: "Referenced local asset was not found under the surface public root.",
        _key: `${surfaceId}|${assetPath}`,
      });
      assetRowKeys.add(`${surfaceId}|${assetPath}`);
    }
  }

  const externalPattern = /https?:\/\/[^\s"'`)<>]+/gi;
  for (const entry of sourceFiles) {
    for (const match of entry.text.matchAll(externalPattern)) {
      const url = match[0].replace(/[.,;:]$/, "");
      if (!/\.(svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|mp4|webm|pdf)(?:[?#]|$)|(?:assets?|cdn|cloudinary|unsplash|pexels|youtube|vimeo)\./i.test(url)) continue;
      const key = `${surfaceId}|${url}`;
      if (assetRowKeys.has(key)) continue;
      assetRowKeys.add(key);
      assetRows.push({
        surface_kind: siteDirectories.includes(surfaceId) ? "site" : "app",
        surface_id: surfaceId,
        asset_path: url,
        asset_type: "external-asset",
        bytes: 0,
        reference_state: "referenced",
        delivery_state: /(?:^|\.)example\.(?:com|test)(?:\/|$)|localhost|127\.0\.0\.1|placeholder|sample|mock|demo/i.test(url)
          ? "external-placeholder-or-local"
          : "external-live-unverified",
        source_file: entry.file,
        notes: "Remote asset requires deployed/network verification and an ownership, rights, cache, and fallback review.",
        _key: key,
      });
    }
  }

  const rows = assetRows.filter((row) => row.surface_id === surfaceId);
  assetStats.set(surfaceId, {
    total: rows.length,
    live: rows.filter((row) => row.delivery_state.startsWith("local-live")).length,
    missing: rows.filter((row) => row.delivery_state.includes("missing")).length,
    placeholders: rows.filter((row) => row.delivery_state.includes("placeholder")).length,
    external: rows.filter((row) => row.delivery_state.startsWith("external")).length,
  });
}

const localRuntimeBySurface = new Map([
  ["app-shell", "local-stack-not-listening"],
  ["chat", "local-stack-not-listening"],
  ["creative", "local-stack-not-listening"],
  ["crm", "local-stack-not-listening"],
  ["success", "local-stack-not-listening"],
  ["finance", "local-stack-not-listening"],
  ["front-end", "build-verified-local-stack-not-listening"],
  ["game", "local-stack-not-listening"],
  ["legal", "local-stack-not-listening"],
  ["product", "local-stack-not-listening"],
  ["projects", "local-stack-not-listening"],
  ["sandbox", "local-stack-not-listening"],
  ["tech", "local-stack-not-listening"],
  ["_starter-template", "build-blocked-missing-astro"],
  ["bookwithbenji", "build-verified-no-local-server"],
  ["keystroke-lock", "build-verified-snapshot-fallback-no-local-server"],
  ["leadcarvan", "build-verified-no-local-server"],
  ["oneandonlybenji", "build-verified-no-local-server"],
  ["wa-aas", "build-verified-local-stack-not-listening"],
  ["yourhvacinfo", "build-verified-no-local-server"],
  ["yoursolarinfo", "build-verified-no-local-server"],
]);
const publicRuntimeBySurface = new Map([
  ["front-end", "public-redirects-to-leadcaravan"],
  ["wa-aas", "public-redirects-to-leadcaravan"],
  ["leadcarvan", "public-root-and-sampled-routes-200"],
  ["yoursolarinfo", "public-root-and-sampled-routes-200"],
  ["bookwithbenji", "public-root-and-booking-200"],
  ["oneandonlybenji", "public-root-200-sampled-route-canonical-redirect"],
  ["yourhvacinfo", "public-dns-unresolved"],
  ["keystroke-lock", "public-domain-serves-wix-not-repo-site"],
  ["_starter-template", "not-applicable"],
]);

for (const row of routeRows) {
  row.local_runtime_status = localRuntimeBySurface.get(row.surface_id) ?? row.local_runtime_status;
  row.public_runtime_status = publicRuntimeBySurface.get(row.surface_id) ?? row.public_runtime_status;
}

const exactAssetEvidence = new Map([
  ["leadcarvan|/assets/social-preview.jpg", "local-live-public-verified-image"],
  ["leadcarvan|https://leadcaravan.com/assets/social-preview.jpg", "external-same-origin-public-verified-image"],
  ["yoursolarinfo|/assets/sourced/solar-panels-house-roof.jpg", "local-live-public-verified-image"],
  ["yoursolarinfo|/assets/diagrams/partner-sample-consumer-journey-lead-handoff-workflow-fallback.svg", "placeholder-file-publicly-served"],
  ["bookwithbenji|/assets/booking-hero-v2.png", "local-live-public-misrouted-as-html"],
  ["bookwithbenji|https://bookwithbenji.com/assets/booking-hero-v2.png", "external-same-origin-public-misrouted-as-html"],
  ["oneandonlybenji|/assets/brand-hero-v2.png", "local-live-public-misrouted-as-html"],
  ["oneandonlybenji|https://oneandonlybenji.com/assets/brand-hero-v2.png", "external-same-origin-public-misrouted-as-html"],
]);
for (const row of assetRows) {
  const exact = exactAssetEvidence.get(`${row.surface_id}|${row.asset_path}`);
  if (exact) row.delivery_state = exact;
  else if (row.surface_id === "yourhvacinfo" && row.delivery_state.startsWith("local-live")) {
    row.delivery_state = "local-live-public-dns-unresolved";
  } else if (row.surface_id === "keystroke-lock" && row.delivery_state.startsWith("local-live")) {
    row.delivery_state = "local-live-public-domain-serves-wix";
  }
}

for (const row of routeRows) {
  const stats = assetStats.get(row.asset_scope) ?? { total: 0, live: 0, missing: 0, placeholders: 0, external: 0 };
  row.asset_count = stats.total;
  row.local_live_asset_count = stats.live;
  row.missing_asset_count = stats.missing;
  row.placeholder_asset_count = stats.placeholders;
  row.external_asset_count = stats.external;
}

routeRows.sort((a, b) =>
  a.surface_kind.localeCompare(b.surface_kind) ||
  a.surface_id.localeCompare(b.surface_id) ||
  a.route.localeCompare(b.route) ||
  a.page_kind.localeCompare(b.page_kind),
);
assetRows.sort((a, b) => a.surface_id.localeCompare(b.surface_id) || a.asset_path.localeCompare(b.asset_path));

writeCsv(routeOutput, routeRows, [
  "surface_kind",
  "surface_id",
  "page_kind",
  "route",
  "base_path",
  "route_state",
  "auth_policy",
  "data_policy",
  "source_status",
  "registry_status",
  "route_source",
  "implementation_source",
  "local_runtime_status",
  "public_runtime_status",
  "asset_scope",
  "asset_count",
  "local_live_asset_count",
  "missing_asset_count",
  "placeholder_asset_count",
  "external_asset_count",
  "notes",
]);
writeCsv(assetOutput, assetRows, [
  "surface_kind",
  "surface_id",
  "asset_path",
  "asset_type",
  "bytes",
  "reference_state",
  "delivery_state",
  "source_file",
  "notes",
]);

console.log(JSON.stringify({
  routeOutput: path.relative(repoRoot, routeOutput),
  routeRows: routeRows.length,
  assetOutput: path.relative(repoRoot, assetOutput),
  assetRows: assetRows.length,
}, null, 2));
