#!/usr/bin/env bun
import { existsSync } from "node:fs";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const SCAN_ROOTS = [".agents/models/codex", ".agents/models/claude"];
const STALE_PREFIXES = ["packages/", "domains/", "platform/"];
const findings = [];

function walkMarkdownFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkMarkdownFiles(full));
      continue;
    }
    if (entry.isFile() && entry.name.endsWith(".md")) {
      out.push(full);
      continue;
    }
  }
  return out;
}

function hasPrefix(value, prefixes) {
  return prefixes.some((prefix) => value.startsWith(prefix));
}

function existsOrGlobRoot(value) {
  const trimmed = value.replace(/[)\]}>.,:;"']+$/g, "").trim();
  if (trimmed.includes("**")) {
    return true;
  }
  const check = trimmed.includes("*") ? trimmed.split("*")[0] : trimmed;
  return existsSync(resolve(process.cwd(), check));
}

for (const root of SCAN_ROOTS) {
  for (const file of walkMarkdownFiles(root)) {
    const lines = readFileSync(file, "utf8").split(/\r?\n/);
    lines.forEach((line, index) => {
      const tokenRegex = /`([^`\n]+)`/g;
      let match;
      while ((match = tokenRegex.exec(line)) !== null) {
        const value = match[1].trim();
        if (!hasPrefix(value, STALE_PREFIXES)) {
          continue;
        }
        if (!existsOrGlobRoot(value)) {
          findings.push({ file, line: index + 1, value });
        }
      }
    });
  }
}

if (findings.length) {
  console.error("instruction-path-drift: stale path references detected");
  for (const finding of findings) {
    console.error(`${finding.file}:${finding.line}: ${finding.value}`);
  }
  process.exit(1);
}

console.log("instruction-path-drift: no stale packages/domains/platform path refs detected");
