#!/usr/bin/env bun

// DURABLE COPY — see .agents/reports/platform-and-devops/BUILD_SYSTEM_POLYGLOT_PLAN.md.
// This is the footprint/duplicate/hotspot-enhanced measure-build-times.mjs. The
// in-tree edits were lost to a concurrent apps/app-shell-next -> apps/app-shell-app
// rename + 9p mount flake; this copy preserves them. Once the restructure settles,
// replace the canonical file (apps/app-shell-app/platform-ops/scripts/dev/measure-build-times.mjs)
// with this content. Adjust DEFAULT_OUTPUT below if the app dir was renamed.

import { mkdirSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { ROOT_DIR } from "../shared/process-utils.mjs";

const SIZE_TIMEOUT_MS = 90_000;
const WALK_FILE_CAP = 600_000;

const DEFAULT_OUTPUT = "apps/app-shell-next/.turbo/runtime/build-time-measurements/latest.json";
const COMMANDS = Object.freeze([
  {
    id: "install",
    label: "bun install --frozen-lockfile",
    command: "bun",
    args: ["install", "--frozen-lockfile"],
    heavy: true,
    timeoutMs: 180_000,
  },
  {
    id: "build-dry-run",
    label: "bun run build -- --dry-run",
    command: "bun",
    args: ["run", "build", "--", "--dry-run"],
    timeoutMs: 60_000,
  },
  {
    id: "build-production-profile",
    label: "bun run build -- --scope profile:production",
    command: "bun",
    args: ["run", "build", "--", "--scope", "profile:production"],
    heavy: true,
    budgetMs: 180_000,
    timeoutMs: 600_000,
  },
  {
    id: "build-all",
    label: "bun run build -- --scope all",
    command: "bun",
    args: ["run", "build", "--", "--scope", "all"],
    heavy: true,
    budgetMs: 480_000,
    timeoutMs: 900_000,
  },
  {
    id: "dev-skip-start",
    label: "bun run dev -- --skip-start",
    command: "bun",
    args: ["run", "dev", "--", "--skip-start"],
    budgetMs: 10_000,
    timeoutMs: 180_000,
  },
  {
    id: "dev-all-skip-start",
    label: "bun run dev:all -- --skip-start",
    command: "bun",
    args: ["run", "dev:all", "--", "--skip-start"],
    timeoutMs: 240_000,
  },
  {
    id: "start-dry-run",
    label: "bun run start -- --dry-run",
    command: "bun",
    args: ["run", "start", "--", "--dry-run"],
    timeoutMs: 60_000,
  },
]);

function usage() {
  console.log(`Usage: bun scripts/dev/measure-build-times.mjs [options]

Options:
  --quick             Run only non-heavy commands. This is the default.
  --include-builds    Include install, production profile build, and all build.
  --dry-run           Print the planned commands without executing them.
  --cycles <count>    Run the selected command list more than once. Defaults to 1.
  --json              Print JSON instead of a human summary.
  --output <path>     Write JSON results. Defaults to ${DEFAULT_OUTPUT}.

Size / footprint analysis (du-based, no builds required):
  --no-analyze        Skip the footprint / compile-unit / duplicate / hotspot analysis.
  --analyze-only      Only run the size analysis; skip the timing commands entirely.
  --deep              Add the heavy passes: per-class duplicate scan across module
                      build dirs and nested node_modules duplication. Slower on 9p.
  -h, --help          Show this message.`);
}

function parseArgs(argv) {
  let includeBuilds = false;
  let dryRun = false;
  let json = false;
  let output = DEFAULT_OUTPUT;
  let cycles = 1;
  let analyze = true;
  let analyzeOnly = false;
  let deep = false;

  for (let index = 2; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--quick") {
      includeBuilds = false;
      continue;
    }
    if (arg === "--include-builds") {
      includeBuilds = true;
      continue;
    }
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }
    if (arg === "--json") {
      json = true;
      continue;
    }
    if (arg === "--no-analyze") {
      analyze = false;
      continue;
    }
    if (arg === "--analyze-only") {
      analyzeOnly = true;
      analyze = true;
      continue;
    }
    if (arg === "--deep") {
      deep = true;
      continue;
    }
    if (arg === "--cycles") {
      const value = Number(argv[index + 1]);
      if (!Number.isInteger(value) || value < 1) {
        throw new Error("Missing or invalid value for --cycles");
      }
      cycles = value;
      index += 1;
      continue;
    }
    if (arg === "--output") {
      const value = argv[index + 1];
      if (!value || value.startsWith("-")) {
        throw new Error("Missing value for --output");
      }
      output = value;
      index += 1;
      continue;
    }
    if (arg === "-h" || arg === "--help") {
      usage();
      process.exit(0);
    }
    throw new Error(`Unknown argument: ${arg}`);
  }

  return { analyze, analyzeOnly, cycles, deep, dryRun, includeBuilds, json, output };
}

function tail(value, maxLength = 4000) {
  if (!value || value.length <= maxLength) {
    return value || "";
  }

  return value.slice(value.length - maxLength);
}

function runMeasurement(definition, cycle) {
  const timeoutMs = definition.timeoutMs ?? null;
  const usesExternalTimeout = process.platform !== "win32" && timeoutMs;
  const command = usesExternalTimeout ? "timeout" : definition.command;
  const args = usesExternalTimeout ? ["-k", "5s", `${Math.ceil(timeoutMs / 1000)}s`, definition.command, ...definition.args] : definition.args;
  const startedAt = performance.now();
  const result = spawnSync(command, args, {
    cwd: ROOT_DIR,
    encoding: "utf8",
    maxBuffer: 50 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
    shell: process.platform === "win32",
    timeout: usesExternalTimeout ? undefined : timeoutMs,
  });
  const durationMs = performance.now() - startedAt;
  const timedOut = result.status === 124 || result.error?.code === "ETIMEDOUT" || result.signal === "SIGTERM";

  return {
    id: definition.id,
    cycle,
    label: definition.label,
    command: [definition.command, ...definition.args].join(" "),
    status: result.status ?? (timedOut ? 124 : 1),
    durationMs: Math.round(durationMs),
    budgetMs: definition.budgetMs ?? null,
    withinBudget: definition.budgetMs ? durationMs <= definition.budgetMs : null,
    timeoutMs,
    timedOut,
    stdoutTail: tail(result.stdout),
    stderrTail: tail(result.stderr),
    error: result.error ? String(result.error) : null,
  };
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(value >= 100 || unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function walkBytes(targetPath, deadline) {
  let bytes = 0;
  let files = 0;
  let capped = false;
  const stack = [targetPath];
  while (stack.length > 0) {
    if (files > WALK_FILE_CAP || performance.now() > deadline) {
      capped = true;
      break;
    }
    const current = stack.pop();
    let stats;
    try {
      stats = statSync(current);
    } catch {
      continue;
    }
    if (stats.isDirectory()) {
      let entries;
      try {
        entries = readdirSync(current);
      } catch {
        continue;
      }
      for (const entry of entries) {
        stack.push(path.join(current, entry));
      }
    } else if (stats.isFile()) {
      bytes += stats.size;
      files += 1;
    }
  }
  return { bytes, capped, files };
}

// Disk usage of a path in bytes. Prefers `du` (fast on real FS); falls back to a
// capped JS walk so the script never hangs on a slow 9p mount or odd platform.
function duBytes(targetPath, { timeoutMs = SIZE_TIMEOUT_MS } = {}) {
  const absolute = path.resolve(ROOT_DIR, targetPath);
  if (!existsSync(absolute)) {
    return { path: targetPath, exists: false, bytes: 0 };
  }
  if (process.platform !== "win32") {
    const seconds = Math.ceil(timeoutMs / 1000);
    const result = spawnSync(
      "timeout",
      ["-k", "5s", `${seconds}s`, "du", "-sb", "--", absolute],
      { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
    );
    if (result.status === 0 && result.stdout) {
      const parsed = Number.parseInt(result.stdout.trim().split(/\s+/)[0], 10);
      if (Number.isFinite(parsed)) {
        return { path: targetPath, exists: true, bytes: parsed, via: "du" };
      }
    }
  }
  const walked = walkBytes(absolute, performance.now() + timeoutMs);
  return { path: targetPath, exists: true, bytes: walked.bytes, files: walked.files, capped: walked.capped, via: "walk" };
}

function findPaths(args, { timeoutMs = SIZE_TIMEOUT_MS } = {}) {
  if (process.platform === "win32") {
    return [];
  }
  const seconds = Math.ceil(timeoutMs / 1000);
  const result = spawnSync(
    "timeout",
    ["-k", "5s", `${seconds}s`, "find", ...args],
    { cwd: ROOT_DIR, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 },
  );
  if (!result.stdout) {
    return [];
  }
  return result.stdout.split("\n").map((line) => line.trim()).filter(Boolean);
}

// Every Gradle module = a build.gradle.kts. dirname is the module root.
function findGradleModules() {
  const files = findPaths([
    "services",
    "-name", "build.gradle.kts",
    "-not", "-path", "*/node_modules/*",
    "-not", "-path", "*/build/*",
  ]);
  return files
    .map((file) => path.dirname(file))
    .map((dir) => path.relative(ROOT_DIR, path.resolve(ROOT_DIR, dir)))
    .sort();
}

function collectCompileUnits(deep) {
  const buildRoot = process.env.GRADLE_BUILD_ROOT_DIR;
  const units = [];

  // JVM / Gradle modules.
  for (const moduleDir of findGradleModules()) {
    const srcDir = existsSync(path.resolve(ROOT_DIR, moduleDir, "src/main/kotlin"))
      ? path.join(moduleDir, "src/main/kotlin")
      : path.join(moduleDir, "src");
    const src = duBytes(srcDir);
    // In-tree build dir (present when GRADLE_BUILD_ROOT_DIR is unset).
    const inTreeBuild = duBytes(path.join(moduleDir, "build"));
    // Relocated build dir off the 9p mount (when the env var is set). Gradle names it
    // after the project (`path.removePrefix(":").replace(':','-')`), which for these
    // top-level includes equals the directory basename.
    const buildDirName = path.basename(moduleDir);
    let relocatedBuild = null;
    if (buildRoot) {
      relocatedBuild = duBytes(path.join(buildRoot, buildDirName), { timeoutMs: 30_000 });
    }
    const jars = listJars(path.join(moduleDir, "build/libs"))
      .concat(buildRoot ? listJars(path.join(buildRoot, buildDirName, "libs")) : []);
    units.push({
      kind: "jvm",
      module: moduleDir,
      srcBytes: src.exists ? src.bytes : 0,
      buildBytes: (inTreeBuild.exists ? inTreeBuild.bytes : 0) + (relocatedBuild?.exists ? relocatedBuild.bytes : 0),
      buildRelocated: Boolean(relocatedBuild?.exists),
      jars,
      jarBytes: jars.reduce((sum, jar) => sum + jar.bytes, 0),
    });
  }

  // Next / TS app outputs (coarse): any .next or dist dir under apps/ + the shared root .next.
  const outputDirs = findPaths([
    "apps",
    "-maxdepth", "6",
    "(", "-name", ".next", "-o", "-name", "dist", ")",
    "-type", "d",
    "-not", "-path", "*/node_modules/*",
  ]);
  if (existsSync(path.resolve(ROOT_DIR, ".next"))) {
    outputDirs.push(".next");
  }
  for (const dir of outputDirs) {
    const rel = path.relative(ROOT_DIR, path.resolve(ROOT_DIR, dir));
    const size = duBytes(rel, { timeoutMs: 30_000 });
    units.push({ kind: "web-output", module: rel, srcBytes: 0, buildBytes: size.exists ? size.bytes : 0, jars: [], jarBytes: 0 });
  }

  return units;
}

function listJars(libsDir) {
  const absolute = path.resolve(ROOT_DIR, libsDir);
  if (!existsSync(absolute)) {
    return [];
  }
  let entries;
  try {
    entries = readdirSync(absolute);
  } catch {
    return [];
  }
  const jars = [];
  for (const entry of entries) {
    if (!entry.endsWith(".jar")) {
      continue;
    }
    try {
      const stats = statSync(path.join(absolute, entry));
      jars.push({ name: path.join(path.relative(ROOT_DIR, absolute), entry), bytes: stats.size });
    } catch {
      // ignore
    }
  }
  return jars;
}

function collectFootprint() {
  const candidates = [
    "node_modules",
    ".turbo",
    "apps/app-shell-next/.turbo",
    ".next",
    "dist",
  ];
  const gradleUserHome = process.env.GRADLE_USER_HOME
    || path.join(os.tmpdir(), "wa-aas-gradle", "chat-gateway");
  const buildRoot = process.env.GRADLE_BUILD_ROOT_DIR;

  const entries = candidates.map((candidate) => ({ label: candidate, ...duBytes(candidate) }));
  entries.push({ label: "GRADLE_USER_HOME", ...duBytes(gradleUserHome, { timeoutMs: 45_000 }), resolved: gradleUserHome });
  if (buildRoot) {
    entries.push({ label: "GRADLE_BUILD_ROOT_DIR", ...duBytes(buildRoot, { timeoutMs: 45_000 }), resolved: buildRoot });
  }

  const present = entries.filter((entry) => entry.exists);
  const totalBytes = present.reduce((sum, entry) => sum + entry.bytes, 0);
  return { entries: entries.sort((a, b) => b.bytes - a.bytes), totalBytes };
}

// Deep pass: which compiled classes are emitted into more than one module build dir.
// Cheap signal (no hashing): same class relative path + identical size across modules
// => the same code being recompiled/duplicated (the app-shell-embedded-everywhere case).
function collectDuplicateClasses() {
  const buildRoot = process.env.GRADLE_BUILD_ROOT_DIR;
  const classRoots = [];
  for (const moduleDir of findGradleModules()) {
    classRoots.push({ module: moduleDir, dir: path.resolve(ROOT_DIR, moduleDir, "build/classes") });
    if (buildRoot) {
      const buildDirName = path.basename(moduleDir);
      classRoots.push({ module: moduleDir, dir: path.resolve(buildRoot, buildDirName, "classes") });
    }
  }

  const byClass = new Map(); // relPath -> [{module, bytes}]
  let scanned = 0;
  let capped = false;
  for (const root of classRoots) {
    if (!existsSync(root.dir)) {
      continue;
    }
    const deadline = performance.now() + 45_000;
    const stack = [root.dir];
    while (stack.length > 0) {
      if (scanned > WALK_FILE_CAP || performance.now() > deadline) {
        capped = true;
        break;
      }
      const current = stack.pop();
      let stats;
      try {
        stats = statSync(current);
      } catch {
        continue;
      }
      if (stats.isDirectory()) {
        let entries;
        try {
          entries = readdirSync(current);
        } catch {
          continue;
        }
        for (const entry of entries) {
          stack.push(path.join(current, entry));
        }
      } else if (stats.isFile() && current.endsWith(".class")) {
        scanned += 1;
        const rel = path.relative(root.dir, current);
        const list = byClass.get(rel) ?? [];
        if (!list.some((item) => item.module === root.module)) {
          list.push({ module: root.module, bytes: stats.size });
        }
        byClass.set(rel, list);
      }
    }
  }

  let duplicatedClasses = 0;
  let wastedBytes = 0;
  const byPackage = new Map();
  for (const [rel, list] of byClass) {
    if (list.length < 2) {
      continue;
    }
    duplicatedClasses += 1;
    const unitBytes = list[0].bytes;
    wastedBytes += unitBytes * (list.length - 1);
    const pkg = path.dirname(rel).split(path.sep).join(".");
    const agg = byPackage.get(pkg) ?? { pkg, classes: 0, wastedBytes: 0, modules: new Set() };
    agg.classes += 1;
    agg.wastedBytes += unitBytes * (list.length - 1);
    for (const item of list) {
      agg.modules.add(item.module);
    }
    byPackage.set(pkg, agg);
  }

  const topPackages = [...byPackage.values()]
    .map((agg) => ({ pkg: agg.pkg, classes: agg.classes, wastedBytes: agg.wastedBytes, modules: [...agg.modules].sort() }))
    .sort((a, b) => b.wastedBytes - a.wastedBytes)
    .slice(0, 15);

  return { scanned, capped, distinctClasses: byClass.size, duplicatedClasses, wastedBytes, topPackages };
}

function collectNodeModulesDuplication() {
  const dirs = findPaths(["services", "apps", "libraries", "-name", "node_modules", "-type", "d", "-prune"]);
  let totalBytes = 0;
  const sized = [];
  for (const dir of dirs.slice(0, 200)) {
    const rel = path.relative(ROOT_DIR, path.resolve(ROOT_DIR, dir));
    const size = duBytes(rel, { timeoutMs: 20_000 });
    if (size.exists) {
      totalBytes += size.bytes;
      sized.push({ path: rel, bytes: size.bytes });
    }
  }
  return {
    nestedCount: dirs.length,
    measured: sized.length,
    totalBytes,
    largest: sized.sort((a, b) => b.bytes - a.bytes).slice(0, 10),
  };
}

function buildHotspots({ compileUnits, footprint, duplicateClasses, timingResults }) {
  const hotspots = [];

  const slowest = (timingResults ?? [])
    .filter((result) => !result.skipped && Number.isFinite(result.durationMs))
    .sort((a, b) => b.durationMs - a.durationMs)[0];
  if (slowest) {
    hotspots.push({
      kind: "slowest-command",
      label: slowest.id,
      metric: `${(slowest.durationMs / 1000).toFixed(1)}s`,
      suggestion: "Largest single time sink in this run; profile this command first.",
    });
  }

  const biggestBuild = [...compileUnits].sort((a, b) => b.buildBytes - a.buildBytes)[0];
  if (biggestBuild && biggestBuild.buildBytes > 0) {
    hotspots.push({
      kind: "largest-build-output",
      label: biggestBuild.module,
      metric: formatBytes(biggestBuild.buildBytes),
      suggestion: "Heaviest compile output; check incremental compilation and cache hits here.",
    });
  }

  const biggestSrc = compileUnits.filter((u) => u.kind === "jvm").sort((a, b) => b.srcBytes - a.srcBytes)[0];
  if (biggestSrc && biggestSrc.srcBytes > 0) {
    hotspots.push({
      kind: "largest-source",
      label: biggestSrc.module,
      metric: formatBytes(biggestSrc.srcBytes),
      suggestion: "Largest source set; a change here invalidates the most downstream compilation.",
    });
  }

  const biggestFootprint = footprint.entries.find((entry) => entry.exists && entry.bytes > 0);
  if (biggestFootprint) {
    hotspots.push({
      kind: "largest-footprint",
      label: biggestFootprint.label,
      metric: formatBytes(biggestFootprint.bytes),
      suggestion: "Biggest on-disk consumer; prune/cache target.",
    });
  }

  if (duplicateClasses && duplicateClasses.wastedBytes > 0) {
    hotspots.push({
      kind: "duplicate-compilation",
      label: `${duplicateClasses.duplicatedClasses} classes in >=2 module build dirs`,
      metric: formatBytes(duplicateClasses.wastedBytes),
      suggestion: "Same classes compiled into multiple modules — candidate for a shared library/thin jars.",
    });
  }

  return hotspots;
}

function analyzeWorkspace({ deep, timingResults }) {
  const startedAt = performance.now();
  const compileUnits = collectCompileUnits(deep);
  const footprint = collectFootprint();
  const duplicateClasses = deep ? collectDuplicateClasses() : null;
  const nodeModules = deep ? collectNodeModulesDuplication() : null;
  const hotspots = buildHotspots({ compileUnits, footprint, duplicateClasses, timingResults });

  const jvmUnits = compileUnits.filter((u) => u.kind === "jvm");
  const totals = {
    compileUnits: compileUnits.length,
    jvmModules: jvmUnits.length,
    sourceBytes: jvmUnits.reduce((sum, u) => sum + u.srcBytes, 0),
    buildBytes: compileUnits.reduce((sum, u) => sum + u.buildBytes, 0),
    jarBytes: compileUnits.reduce((sum, u) => sum + u.jarBytes, 0),
    footprintBytes: footprint.totalBytes,
  };

  return {
    deep,
    durationMs: Math.round(performance.now() - startedAt),
    totals,
    footprint,
    compileUnits: compileUnits.sort((a, b) => b.buildBytes - a.buildBytes),
    duplicateClasses,
    nodeModules,
    hotspots,
  };
}

function printAnalysis(analysis) {
  const t = analysis.totals;
  console.log("");
  console.log(`Workspace footprint (analysis ${(analysis.durationMs / 1000).toFixed(1)}s${analysis.deep ? ", deep" : ""}):`);
  console.log(`  measured on-disk total : ${formatBytes(t.footprintBytes)}`);
  console.log(`  compile units          : ${t.compileUnits} (${t.jvmModules} JVM modules)`);
  console.log(`  JVM source             : ${formatBytes(t.sourceBytes)}`);
  console.log(`  build outputs          : ${formatBytes(t.buildBytes)}`);
  console.log(`  jars                   : ${formatBytes(t.jarBytes)}`);

  console.log("");
  console.log("Largest on-disk paths:");
  for (const entry of analysis.footprint.entries.filter((e) => e.exists && e.bytes > 0).slice(0, 8)) {
    console.log(`  ${formatBytes(entry.bytes).padStart(9)}  ${entry.label}${entry.capped ? " (capped)" : ""}`);
  }

  console.log("");
  console.log("Heaviest compile units (by build output):");
  for (const unit of analysis.compileUnits.filter((u) => u.buildBytes > 0).slice(0, 10)) {
    const src = unit.srcBytes > 0 ? `, src ${formatBytes(unit.srcBytes)}` : "";
    const jar = unit.jarBytes > 0 ? `, jar ${formatBytes(unit.jarBytes)}` : "";
    console.log(`  ${formatBytes(unit.buildBytes).padStart(9)}  ${unit.module} [${unit.kind}]${src}${jar}`);
  }

  if (analysis.duplicateClasses) {
    const d = analysis.duplicateClasses;
    console.log("");
    console.log(`Duplicate compilation: ${d.duplicatedClasses}/${d.distinctClasses} classes appear in >=2 module build dirs, ~${formatBytes(d.wastedBytes)} duplicated${d.capped ? " (scan capped)" : ""}`);
    for (const pkg of d.topPackages.slice(0, 8)) {
      console.log(`  ${formatBytes(pkg.wastedBytes).padStart(9)}  ${pkg.pkg || "(root)"} — ${pkg.classes} classes across ${pkg.modules.length} modules`);
    }
  }

  if (analysis.nodeModules) {
    const n = analysis.nodeModules;
    console.log("");
    console.log(`node_modules: ${n.nestedCount} nested dirs, ${formatBytes(n.totalBytes)} across ${n.measured} measured`);
  }

  console.log("");
  console.log("Hotspots to improve:");
  if (analysis.hotspots.length === 0) {
    console.log("  (none detected)");
  }
  for (const hotspot of analysis.hotspots) {
    console.log(`  [${hotspot.kind}] ${hotspot.label} — ${hotspot.metric}`);
    console.log(`      -> ${hotspot.suggestion}`);
  }
}

function writePayload(output, payload) {
  const outputPath = path.resolve(ROOT_DIR, output);
  mkdirSync(path.dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`);
}

function printSummary(payload) {
  console.log(`Build time measurement: ${payload.mode}`);
  for (const result of payload.results) {
    if (result.skipped) {
      console.log(`SKIP ${result.id}${result.cycle ? ` cycle ${result.cycle}` : ""}: ${result.reason}`);
      continue;
    }

    const status = result.timedOut ? "timeout" : result.status === 0 ? "ok" : `exit ${result.status}`;
    const budget = result.budgetMs ? `, budget ${Math.round(result.budgetMs / 1000)}s` : "";
    const cycle = result.cycle ? ` cycle ${result.cycle}` : "";
    console.log(`${status.toUpperCase()} ${result.id}${cycle}: ${(result.durationMs / 1000).toFixed(1)}s${budget}`);
  }
  console.log(`Wrote ${payload.output}`);
}

let parsed;
try {
  parsed = parseArgs(process.argv);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  usage();
  process.exit(1);
}

const selectedCommands = [];
if (!parsed.analyzeOnly) {
  for (let cycle = 1; cycle <= parsed.cycles; cycle += 1) {
    for (const definition of COMMANDS) {
      if (!parsed.includeBuilds && definition.heavy) {
        selectedCommands.push({
          id: definition.id,
          cycle,
          label: definition.label,
          command: [definition.command, ...definition.args].join(" "),
          skipped: true,
          reason: "heavy command; rerun with --include-builds",
        });
        continue;
      }

      if (parsed.dryRun) {
        selectedCommands.push({
          id: definition.id,
          cycle,
          label: definition.label,
          command: [definition.command, ...definition.args].join(" "),
          timeoutMs: definition.timeoutMs ?? null,
          skipped: true,
          reason: "dry run",
        });
        continue;
      }

      selectedCommands.push(runMeasurement(definition, cycle));
    }
  }
}

const analysis = parsed.analyze && !parsed.dryRun
  ? analyzeWorkspace({ deep: parsed.deep, timingResults: selectedCommands })
  : null;

const payload = {
  generatedAt: new Date().toISOString(),
  mode: parsed.dryRun ? "dry-run" : (parsed.analyzeOnly ? "analyze-only" : (parsed.includeBuilds ? "full" : "quick")),
  cycles: parsed.cycles,
  output: parsed.output,
  results: selectedCommands,
  analysis,
};

writePayload(parsed.output, payload);

if (parsed.json) {
  console.log(JSON.stringify(payload, null, 2));
} else {
  printSummary(payload);
  if (analysis) {
    printAnalysis(analysis);
  }
}

const failed = payload.results.some((result) => !result.skipped && result.status !== 0);
process.exit(failed ? 1 : 0);
