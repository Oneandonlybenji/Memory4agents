# Gemini workflow parity map

This map preserves behavior across the Claude, Codex, and Gemini harnesses
without pretending their native loading mechanisms are identical.

## Pickup map

| Capability | Claude Code | Codex | Gemini CLI |
| --- | --- | --- | --- |
| Project instructions | root `CLAUDE.md` | root `AGENTS.md` | root `GEMINI.md` |
| Specialist roles | `.claude/agents/*.md` | `.agents/models/codex/agents/*/prompt.md` in separate sessions | `.gemini/agents/*.md` native subagents |
| Reusable commands | `.claude/commands/*.md` | repo/local Codex prompts | `.gemini/commands/**/*.toml` |
| Skills | `.claude/skills/*/SKILL.md` | `~/.codex/skills` and plugins | `.gemini/skills/*/SKILL.md` |
| Saved fan-out | Claude Workflow scripts | conductor plus repo scripts | conductor plus native subagents |
| Durable index | generated agent/skill operating index | same index | same index |

The tracked Claude command/agent/skill content remains canonical. Gemini
translation and installation are deterministic:

```bash
bun run harness:gemini:sync
bun run harness:gemini:sync:check
```

## Tool translation

| Claude concept | Gemini equivalent |
| --- | --- |
| `Read` | `read_file`, `read_many_files`, `list_directory` |
| `Grep` | `grep_search` |
| `Glob` | `glob` |
| `Bash` | `run_shell_command` |
| `Edit`, `Write` | `replace`, `write_file` |
| `AskUserQuestion` | `ask_user` |
| `Skill` | `activate_skill` |
| `Agent(role)` | native project subagent named `role` |
| `Workflow` | conductor-run sequence using native subagents and repo scripts |

Provider-specific MCP names are not copied into Gemini agent permissions.
Generated command prompts tell Gemini to use a matching installed MCP server
when available and otherwise follow the command's manual fallback.

## Scope and verification flow

1. Read the root context plus the nearest nested repo instructions.
2. Resolve ownership from `module-catalog.yml` and existing checklist work.
3. Define acceptance criteria.
4. Use the narrowest Gemini specialist or work inline.
5. Run the smallest relevant checks.
6. Use `qa-verifier` for the final static gate and `runtime-prover` when the
   claim is about a running/browser/public surface.
7. Keep unproven runtime, auth, data, deployment, or public claims open.

## Native discovery smoke

After running the sync command, start Gemini CLI from the repo root in a trusted
workspace and inspect:

```text
/memory show
/agents list
/commands list
/skills list
```

Use `/memory reload`, `/agents reload`, `/commands reload`, and `/skills reload`
after changing the tracked harness sources.

## Non-equivalent behavior

- Gemini subagents inherit the active Gemini model; Claude provider pins are
  not portable.
- Claude Workflow JavaScript is not loaded as a Gemini primitive. The Gemini
  conductor executes the same ordering rules with native subagents.
- The shared swarm claim/usage runtime has Codex and Claude launch adapters but
  no Gemini CLI launch/quota adapter yet.
- The repo can verify generated Gemini sources and local pickup links, but a
  live CLI discovery smoke still requires a trusted, authenticated Gemini
  session.
