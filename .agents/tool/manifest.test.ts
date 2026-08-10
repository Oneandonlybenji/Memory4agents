import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "bun:test";

const toolRoot = import.meta.dir;

describe("sandbox tool manifests", () => {
  test("all package manifests are valid JSON objects", () => {
    const manifests = readdirSync(toolRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && !entry.name.startsWith("_"))
      .map((entry) => join(toolRoot, entry.name, "manifest.json"))
      .filter((manifestPath) => existsSync(manifestPath));

    expect(manifests.length).toBeGreaterThan(0);

    for (const manifestPath of manifests) {
      const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
      expect(manifest).toBeObject();
    }
  });
});
