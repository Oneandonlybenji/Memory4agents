#!/usr/bin/env node

import fs from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROMPT_SOURCE_DIR = path.join(SCRIPT_DIR, "prompts");
const SKILL_SOURCE_DIR = path.join(SCRIPT_DIR, "skills", "codex-ryg-checklists");
const CODEX_HOME = process.env.CODEX_HOME || path.join(homedir(), ".codex");
const PROMPT_DEST_DIR = path.join(CODEX_HOME, "prompts");
const SKILL_DEST_DIR = path.join(CODEX_HOME, "skills", "codex-ryg-checklists");
const PROMPTS = ["red.md", "yellow.md", "green.md"];

function parseArgs(argv) {
  return {
    check: argv.includes("--check"),
    dryRun: argv.includes("--dry-run"),
    help: argv.includes("--help") || argv.includes("-h"),
  };
}

function usage() {
  console.log(`Usage: node .agents/models/codex/sync-ryg-prompts.mjs [--check|--dry-run]

Syncs repo-managed Codex RYG prompt files into ~/.codex/prompts and the
codex-ryg-checklists skill into ~/.codex/skills.

Options:
  --check    Report drift and exit 1 if any destination differs.
  --dry-run  Print planned writes without writing.
  -h, --help Show this message.`);
}

function syncFile(source, destination, options) {
  const sourceText = fs.readFileSync(source, "utf8");
  const destinationExists = fs.existsSync(destination);
  const destinationText = destinationExists ? fs.readFileSync(destination, "utf8") : "";
  const changed = sourceText !== destinationText;
  const relativeDestination = destination.replace(`${CODEX_HOME}${path.sep}`, "~/.codex/");

  if (!changed) {
    return { changed: false, destination: relativeDestination, status: "current" };
  }

  if (options.check || options.dryRun) {
    return { changed: true, destination: relativeDestination, status: destinationExists ? "drift" : "missing" };
  }

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, sourceText);
  return { changed: true, destination: relativeDestination, status: destinationExists ? "updated" : "created" };
}

function syncAll(options) {
  const results = [];
  for (const promptName of PROMPTS) {
    results.push(syncFile(path.join(PROMPT_SOURCE_DIR, promptName), path.join(PROMPT_DEST_DIR, promptName), options));
  }
  results.push(syncFile(path.join(SKILL_SOURCE_DIR, "SKILL.md"), path.join(SKILL_DEST_DIR, "SKILL.md"), options));
  return results;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    usage();
    return;
  }

  const results = syncAll(options);
  for (const result of results) {
    console.log(`${result.status}: ${result.destination}`);
  }

  if (options.check && results.some((result) => result.changed)) {
    process.exitCode = 1;
  }
}

main();
