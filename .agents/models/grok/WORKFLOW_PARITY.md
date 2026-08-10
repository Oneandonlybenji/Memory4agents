# Grok Build workflow parity map

This map preserves behavior across the Claude, Codex, Gemini, and Grok
harnesses without pretending their native loading mechanisms are identical.

## Pickup map

| Capability | Claude Code | Codex | Gemini CLI | Grok Build |
| --- | --- | --- | --- | --- |
| Project instructions | root `CLAUDE.md` | root `AGENTS.md` | root `GEMINI.md` | root `AGENTS.md` plus `.grok/rules/*.md` |
| Specialist roles | `.claude/agents/*.md` | `.agents/models/codex/agents/*/prompt.md` in separate sessions | `.gemini/agents/*.md` native subagents | `.grok/agents/*.md` native subagents |
| Reusable commands | `.claude/commands/*.md` | repo/local Codex prompts | `.gemini/commands/**/*.toml` | `.grok/commands/*.md` |
| Skills | `.claude/skills/*/SKILL.md` | `~/.codex/skills` and plugins | `.gemini/skills/*/SKILL.md` | `.grok/skills/*/SKILL.md` |
| Saved fan-out | Claude Workflow JavaScript | conductor plus repo scripts | conductor plus native subagents | conductor plus native subagents; Rhai workflows are a separate format |
| Durable index | generated agent/skill operating index | same index | same index | same index |

The tracked Claude command, agent, and skill content remains canonical. Grok
translation and installation are deterministic:

```bash
bun run harness:grok:sync
bun run harness:grok:sync:check
```

## Tool translation

| Claude concept | Grok equivalent |
| --- | --- |
| `Read` | `read_file` |
| `Grep` | `grep` |
| `Glob` | `list_dir` |
| `Bash` | `run_terminal_command` |
| `Edit` | `search_replace` |
| `Write` | `write` |
| `AskUserQuestion` | `ask_user_question` |
| `Skill` | `skill` |
| `WebSearch` | `web_search` |
| `WebFetch` | `web_fetch` |
| `Agent(role)` | conductor calls `spawn_subagent` with `subagent_type: role` |
| `Workflow` | conductor-run sequence using native subagents and repo scripts |

Provider-specific MCP names are not copied into Grok agent permissions.
Generated command prompts tell Grok to use a matching installed MCP server
when available and otherwise follow the command's manual fallback.

## Scope and verification flow

1. Read the root context plus the nearest nested repo instructions.
2. Resolve ownership from `module-catalog.yml` and existing checklist work.
3. Define acceptance criteria.
4. Use the narrowest Grok specialist or work inline.
5. Run the smallest relevant checks.
6. Use `qa-verifier` for the final static gate and `runtime-prover` when the
   claim is about a running, browser, or public surface.
7. Keep unproven runtime, auth, data, deployment, or public claims open.

## Native discovery smoke

After running the sync command, start Grok Build from the repo root in a
trusted workspace and inspect:

```bash
grok inspect
grok inspect --json
```

Use `/agents` to inspect generated agent types and `/` to inspect project
commands and skills.

## Non-equivalent behavior

- Grok subagents inherit the active Grok model; Claude provider pins are not
  portable.
- Grok enforces one-level subagents. Generated children do not receive the
  `spawn_subagent` tool.
- Claude Workflow JavaScript is not loaded as a Grok primitive. Grok saved
  workflows use trusted `.grok/workflows/*.rhai` files, so this harness keeps
  workflow recipes in the conductor instead of copying incompatible scripts.
- The shared swarm claim and usage runtime has Codex and Claude launch
  adapters but no Grok CLI launch, model, or quota adapter yet.
- The repo can verify generated Grok sources and pickup links, but live CLI
  discovery still requires an installed, trusted, authenticated Grok session.
