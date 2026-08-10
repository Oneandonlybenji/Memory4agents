# On-prem workflow parity map

This is the local-model peer of the Claude, Codex, Gemini, and Grok workflow
parity docs. It explains how to translate repo-owned command and agent recipes
when the active executor is a local/on-prem model.

## 1. Scope Discovery

- Read root `AGENTS.md` and `.agents/AGENTS.md`.
- Confirm ownership and location from `module-catalog.yml`.
- Search `.agents/Scrolls/checklists` and
  `.agents/knowledge-base/Scrolls/apps/*scrolls/checklists`.
- Read the nearest relevant `README.md` or nested `AGENTS.md` before editing.

## 2. Role Dispatch

- Claude `Agent(role)` means: open `.on-prem/agents/<role>.md` and run it as a
  separate local-model session when the runtime supports separate sessions;
  otherwise keep the role scoped inline and return the same handoff fields.
- Gemini/Grok native subagents map to the same generated role prompt.
- Codex separate role sessions map to separate local-model terminals or prompt
  files.
- Subagents remain one level deep. Specialists return to the conductor and do
  not spawn other specialists.

## 3. Command Translation

Generated on-prem commands live in `.on-prem/commands/*.md`.

Translation rules:

- Claude `$ARGUMENTS` remains `$ARGUMENTS` so wrappers can substitute however
  they run the prompt.
- `AskUserQuestion` means ask the user directly and continue only when the
  answer is required.
- `Skill(name)` means read `.on-prem/skills/<name>/SKILL.md` before executing
  the procedure.
- `Workflow` means the conductor follows the saved recipe manually; JavaScript
  Claude workflow files are not portable to a generic local runtime.
- Provider-specific MCP names require an installed local equivalent. Otherwise,
  use the command's documented manual fallback.

## 4. Local Runtime Proof

The source harness can be checked without a local model:

```bash
bun run harness:on-prem:test
bun run harness:on-prem:sync:check
bun run agent:skill:refresh:check
```

Runtime proof needs a configured local executor. Valid proof should capture:

- concrete model id, for example `qwen2.5-coder:14b`, `local-code`, or another
  machine-local id;
- endpoint or executor family, for example Ollama, Docker Model Runner, or
  OpenClaw local;
- exact prompt or command file;
- stdout/stderr or structured response;
- any token, latency, or reset data actually exposed by the runtime.

If those fields are missing, report on-prem runtime parity as unproven rather
than complete.

## 5. Checklist Work

On-prem checklist work is allowed only with the same discipline as other
providers:

- one conductor;
- at most two independent writers;
- one final QA verifier;
- batch cap of five checklists;
- one checklist owned by only one provider at a time;
- checkbox flips only after current source or runtime proof.

The shared claim/runtime launcher currently supports Codex and Claude workers,
not on-prem workers. Treat on-prem shared-launch and usage parity as open until
an adapter is added.
