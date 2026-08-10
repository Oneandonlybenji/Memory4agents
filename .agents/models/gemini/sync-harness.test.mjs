import assert from "node:assert/strict";
import test from "node:test";

import {
  buildExpectedFiles,
  buildGeminiAgent,
  buildGeminiCommand,
  commandPath,
  geminiTools,
  parseFrontmatter,
  translateAgentBody,
  translateCommandBody,
} from "./sync-harness.mjs";

test("parses Claude frontmatter without leaking it into the body", () => {
  const parsed = parseFrontmatter(`---
name: qa-verifier
description: Verify a change.
tools: Read, Bash, Grep, Glob, Skill
skills:
  - verify
---

Run checks.
`);
  assert.equal(parsed.attributes.name, "qa-verifier");
  assert.deepEqual(parsed.attributes.skills, ["verify"]);
  assert.equal(parsed.body, "Run checks.\n");
});

test("maps Claude tool permissions to Gemini tool names", () => {
  assert.deepEqual(geminiTools("Read, Bash, Grep, Glob, Skill"), [
    "read_file",
    "read_many_files",
    "list_directory",
    "run_shell_command",
    "grep_search",
    "glob",
    "activate_skill",
  ]);
});

test("generates a Gemini agent without provider-specific model pins", () => {
  const generated = buildGeminiAgent(`---
name: qa-verifier
model: sonnet
description: Verify a change.
tools: Read, Bash, Skill
skills:
  - verify
---

Claude Code uses the \`Skill\` tool, writes with \`Write\`, and runs via Bash.
`, "qa-verifier.md");
  assert.match(generated, /name: qa-verifier/);
  assert.match(generated, /kind: local/);
  assert.match(generated, /activate_skill/);
  assert.doesNotMatch(generated, /model: sonnet/);
  assert.match(generated, /Gemini CLI uses the `activate_skill` tool/);
  assert.match(generated, /writes with `write_file`/);
  assert.match(generated, /runs via `run_shell_command`/);
});

test("generates Gemini TOML commands with native argument and tool translations", () => {
  const generated = buildGeminiCommand(`---
description: Diagnose a bug
argument-hint: <bug>
allowed-tools: Agent(qa-verifier), AskUserQuestion
---

Fix **$ARGUMENTS** with Agent(qa-verifier), then AskUserQuestion.
`, "fix-bug.md");
  assert.match(generated, /description = "Diagnose a bug"/);
  assert.match(generated, /\{\{args\}\}/);
  assert.match(generated, /native project subagent/);
  assert.doesNotMatch(generated, /allowed-tools:/);
  assert.match(generated, /then ask_user/);
  assert.doesNotMatch(translateAgentBody("Use `Write` via Bash."), /`Write`|via Bash/);
});

test("ports the Claude checklist command to a Gemini namespace", () => {
  assert.equal(commandPath("checklist:claude.md"), "checklist/gemini.toml");
  assert.match(
    translateCommandBody("Use $ARGUMENTS"),
    /Use \{\{args\}\}/,
  );
});

test("the live source trees produce a full Gemini harness inventory", () => {
  const expected = buildExpectedFiles();
  assert.ok(expected.agents.size >= 19);
  assert.ok(expected.commands.size >= 31);
  assert.ok(
    [...expected.agents.keys()].some((file) => file.endsWith("repo-orchestrator.md")),
  );
  assert.ok(
    [...expected.commands.keys()].some((file) =>
      file.endsWith("commands/checklist/gemini.toml"),
    ),
  );
});
