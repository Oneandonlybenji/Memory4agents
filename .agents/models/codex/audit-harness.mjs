#!/usr/bin/env node

import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPT_DIR, "..", "..", "..");
const AGENT_ROOT = join(SCRIPT_DIR, "agents");
const MANIFEST_PATH = join(AGENT_ROOT, "manifest.json");
const BASE_INSTRUCTION_MAX_BYTES = 14_000;
const ROLE_CONTRACT_MAX_BYTES = 6_000;
const ROLE_PROMPT_MAX_BYTES = 1_500;
const args = new Set(process.argv.slice(2));
const problems = [];
const warnings = [];

function rel(path) {
  return relative(REPO_ROOT, path).split(sep).join("/");
}

function read(path) {
  return readFileSync(path, "utf8");
}

function readJson(path) {
  try {
    return JSON.parse(read(path));
  } catch (error) {
    problems.push(`invalid JSON ${rel(path)}: ${error.message}`);
    return {};
  }
}

function walkFiles(root, predicate = () => true, found = []) {
  let entries = [];
  try {
    entries = readdirSync(root, { withFileTypes: true });
  } catch {
    return found;
  }
  for (const entry of entries) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) walkFiles(path, predicate, found);
    else if (entry.isFile() && predicate(path)) found.push(path);
  }
  return found;
}

function bytes(path) {
  try {
    return statSync(path).size;
  } catch {
    return 0;
  }
}

function roleDirectories() {
  return readdirSync(AGENT_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(AGENT_ROOT, entry.name, "agent.md")))
    .map((entry) => entry.name)
    .sort();
}

function claudeRoles() {
  const root = resolve(REPO_ROOT, ".agents/models/claude/agents");
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name.replace(/\.md$/, ""))
    .sort();
}

function validateManifest(manifest) {
  const names = new Set();
  for (const agent of manifest.agents || []) {
    if (!agent.name || names.has(agent.name)) {
      problems.push(`missing or duplicate manifest role ${agent.name || "<empty>"}`);
      continue;
    }
    names.add(agent.name);
    if (!agent.description || agent.description.length > 180) {
      problems.push(`${agent.name} needs a concise native description of 180 characters or less`);
    }
    for (const key of ["agent", "prompt", "schema"]) {
      const path = join(AGENT_ROOT, agent[key] || "");
      if (!agent[key] || !existsSync(path)) {
        problems.push(`${agent.name} missing ${key}: ${agent[key] || "<unset>"}`);
      } else if (key === "schema") {
        readJson(path);
      }
    }
    const agentBytes = bytes(join(AGENT_ROOT, agent.agent || ""));
    const promptBytes = bytes(join(AGENT_ROOT, agent.prompt || ""));
    if (agentBytes + promptBytes > ROLE_CONTRACT_MAX_BYTES) {
      problems.push(
        `${agent.name} role contract is ${agentBytes + promptBytes} bytes; budget is ${ROLE_CONTRACT_MAX_BYTES}`,
      );
    }
    if (promptBytes > ROLE_PROMPT_MAX_BYTES) {
      problems.push(
        `${agent.name} prompt is ${promptBytes} bytes; budget is ${ROLE_PROMPT_MAX_BYTES}`,
      );
    }
  }

  const manifestRoles = [...names].sort();
  const directoryRoles = roleDirectories();
  for (const role of manifestRoles.filter((role) => !directoryRoles.includes(role))) {
    problems.push(`manifest role has no role directory: ${role}`);
  }
  for (const role of directoryRoles.filter((role) => !manifestRoles.includes(role))) {
    problems.push(`role directory is absent from manifest: ${role}`);
  }

  for (const [alias, target] of Object.entries(manifest.role_aliases || {})) {
    if (!names.has(target)) problems.push(`role alias ${alias} targets missing ${target}`);
  }
  for (const [role, path] of Object.entries(manifest.pod_routes || {})) {
    if (!existsSync(resolve(REPO_ROOT, path))) {
      problems.push(`pod route ${role} targets missing ${path}`);
    }
  }

  const covered = new Set([
    ...names,
    ...Object.keys(manifest.role_aliases || {}),
    ...Object.keys(manifest.pod_routes || {}),
  ]);
  for (const role of claudeRoles().filter((role) => !covered.has(role))) {
    problems.push(`Claude role has no Codex role, alias, or pod route: ${role}`);
  }

  return { manifestRoles, directoryRoles };
}

function validateInstructionPaths() {
  const paths = [
    resolve(REPO_ROOT, "AGENTS.md"),
    resolve(REPO_ROOT, ".agents/AGENTS.md"),
    resolve(REPO_ROOT, ".agents/agents/AGENT_CONTEXT.md"),
    resolve(REPO_ROOT, ".agents/Scrolls/checklists/README.md"),
    resolve(REPO_ROOT, ".agents/models/claude/skills/checklist-discipline/SKILL.md"),
    ...walkFiles(SCRIPT_DIR, (path) => path.endsWith(".md")),
  ];
  for (const path of paths) {
    const lines = read(path).split(/\r?\n/);
    lines.forEach((line, index) => {
      if (line.includes(".agents/apps/") && !/\bretired\b/i.test(line)) {
        problems.push(`${rel(path)}:${index + 1} uses retired .agents/apps lane`);
      }
      if (/Codex does not have a native nested|not nested `Agent/i.test(line)) {
        problems.push(`${rel(path)}:${index + 1} has stale manual-only Codex guidance`);
      }
    });
  }
}

function collectChecklistDemand() {
  const indexPath = resolve(REPO_ROOT, ".agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json");
  const index = readJson(indexPath);
  const entries = Object.values(index.checklists || {}).filter((item) =>
    ["yellow", "yellow3"].includes(item.status),
  );
  const patterns = [
    ["runtime-prover", /\b(runtime|browser|playwright|smoke|health|live|public|e2e|authenticated|route proof|docker|container)\b/i],
    ["platform-ops", /\b(ci|cd|deploy|deployment|docker|compose|cloudflare|linode|server|launcher|build|start|release|rollback|backup|observability|logging|monitor|alert|sre|infrastructure)\b/i],
    ["security-auditor", /\b(security|secret|auth|rbac|rls|permission|tenant|session|csrf|xss|rate[- ]?limit|threat|vulnerab|compliance|soc ?2)\b/i],
    ["test-author", /\b(test|tests|testing|spec|coverage|regression|playwright|axe|visual[- ]regression)\b/i],
    ["docs-scribe", /\b(report|index|documentation|docs|readme|adr|scrolls|strategy|manifest|backlink|link integrity)\b/i],
    ["design-system-steward", /\b(design[- ]system|token|css|style|theme|component|font|color|layout|responsive|a11y|accessibility|animation|motion)\b/i],
    ["schema-migrator", /\b(schema|migration|sql|database|postgres|table|column|data model|contract)\b/i],
    ["integration-engineer", /\b(integrat|api|webhook|provider|registry|workflow|event|mcp|sync|connector)\b/i],
    ["backend-builder", /\b(backend|service|controller|endpoint|kotlin|job|queue|repository)\b/i],
    ["frontend-builder", /\b(frontend|ui|page|component|css|style|route|react|next\.js|astro)\b/i],
  ];
  const roleSignals = Object.fromEntries(patterns.map(([name]) => [name, 0]));
  const nonVerifierRoleSignals = Object.fromEntries(patterns.map(([name]) => [name, 0]));
  let openTasks = 0;
  let verifierFollowups = 0;

  for (const item of entries) {
    const path = resolve(REPO_ROOT, item.path);
    if (!existsSync(path)) {
      warnings.push(`indexed checklist missing during demand scan: ${item.path}`);
      continue;
    }
    let heading = "";
    for (const line of read(path).split(/\r?\n/)) {
      const headingMatch = line.match(/^#{1,6}\s+(.+)/);
      if (headingMatch) heading = headingMatch[1];
      const taskMatch = line.match(/^- \[ \]\s+(.+)/);
      if (!taskMatch) continue;
      openTasks += 1;
      const text = `${heading} ${taskMatch[1]}`;
      const verifier = /verification follow-up|recheck verifier/i.test(text);
      if (verifier) verifierFollowups += 1;
      for (const [role, pattern] of patterns) {
        if (!pattern.test(text)) continue;
        roleSignals[role] += 1;
        if (!verifier) nonVerifierRoleSignals[role] += 1;
      }
    }
  }

  return {
    activeChecklists: entries.length,
    yellowChecklists: entries.filter(
      (item) => item.status === "yellow" && item.lane !== "yellow-3",
    ).length,
    yellow3Checklists: entries.filter(
      (item) => item.status === "yellow3" || item.lane === "yellow-3",
    ).length,
    openTasks,
    verifierFollowups,
    roleSignals,
    nonVerifierRoleSignals,
  };
}

function instructionBudget() {
  const basePaths = [
    resolve(REPO_ROOT, "AGENTS.md"),
    resolve(REPO_ROOT, ".agents/AGENTS.md"),
    resolve(REPO_ROOT, ".agents/models/codex/agents/CODEX_AGENT_BOOTSTRAP.md"),
  ];
  const baseBytes = basePaths.reduce((sum, path) => sum + bytes(path), 0);
  if (baseBytes > BASE_INSTRUCTION_MAX_BYTES) {
    problems.push(
      `base Codex instruction set is ${baseBytes} bytes; budget is ${BASE_INSTRUCTION_MAX_BYTES}`,
    );
  }
  return {
    baseBytes,
    approximateBaseTokens: Math.ceil(baseBytes / 4),
    budgetBytes: BASE_INSTRUCTION_MAX_BYTES,
  };
}

function validateLocalNativeAgents() {
  if (!args.has("--local")) return null;
  const result = spawnSync(
    process.execPath,
    [resolve(SCRIPT_DIR, "sync-agents.mjs"), "--check"],
    { cwd: REPO_ROOT, encoding: "utf8" },
  );
  if (result.status !== 0) {
    problems.push("local .codex/agents runtime is not synchronized");
  }
  return {
    status: result.status,
    output: `${result.stdout || ""}${result.stderr || ""}`.trim(),
  };
}

function skillSurfaceCounts() {
  const roots = [
    join(homedir(), ".codex/skills"),
    join(homedir(), ".codex/plugins/cache"),
  ];
  return {
    skillFiles: roots.reduce(
      (sum, root) => sum + walkFiles(root, (path) => path.endsWith(`${sep}SKILL.md`)).length,
      0,
    ),
    note: "User and plugin skills are environment-owned; this repo owns only its curated sync set.",
  };
}

const manifest = readJson(MANIFEST_PATH);
const roster = validateManifest(manifest);
validateInstructionPaths();
const demand = collectChecklistDemand();
const instructions = instructionBudget();
const localNative = validateLocalNativeAgents();
const skills = skillSurfaceCounts();

const result = {
  ok: problems.length === 0,
  roster: {
    roles: roster.manifestRoles.length,
    aliases: Object.keys(manifest.role_aliases || {}).length,
    podRoutes: Object.keys(manifest.pod_routes || {}).length,
  },
  demand,
  instructions,
  skills,
  localNative,
  problems,
  warnings,
};

if (args.has("--json")) {
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
} else {
  console.log(
    `[codex-harness-audit] ${result.roster.roles} roles, ${result.roster.aliases} aliases, ${result.roster.podRoutes} pod routes`,
  );
  console.log(
    `[codex-harness-audit] ${demand.activeChecklists} active checklists, ${demand.openTasks} open tasks, ${demand.verifierFollowups} verifier follow-ups`,
  );
  console.log(
    `[codex-harness-audit] base instructions ${instructions.baseBytes} bytes (~${instructions.approximateBaseTokens} tokens), budget ${instructions.budgetBytes}`,
  );
  if (localNative?.output) console.log(localNative.output);
  for (const warning of warnings) console.warn(`[codex-harness-audit] warning: ${warning}`);
  for (const problem of problems) console.error(`[codex-harness-audit] error: ${problem}`);
  if (!problems.length) console.log("[codex-harness-audit] passed");
}

process.exit(problems.length ? 1 : 0);
