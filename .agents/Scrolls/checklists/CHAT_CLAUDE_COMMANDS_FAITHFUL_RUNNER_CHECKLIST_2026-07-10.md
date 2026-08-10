<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Chat App — Faithful Claude-Command Runner (follow-up scope)

> Status: **SCOPED / NOT STARTED** · Effort: L · Risk: **high (RCE-class)** · Human-gated
> Parent work (shipped 2026-07-10): the *selectable* + *LLM-completion run* half — all
> 34 `.claude/commands` are pickable in the chat AgentHome composer and run as a
> single-shot LLM reply. See "What already shipped" below.

## Context

The chat app's AgentHome composer now surfaces every Claude workspace command
(`/new-ads`, `/new-site`, `/create-api`, `/green`, …) in its slash picker, generated
from `.claude/commands/*.md`. Picking one primes the composer with `/name `; sending
expands the command body (with `$ARGUMENTS` substituted) and sends it through the
existing `requestLlmAssistantReply` loop.

**Limitation of the shipped version:** it is a *single-shot LLM completion*. The model
produces the plan/copy/analysis the command describes but **does not** run the command's
real tools — no `Bash`, no `Write`/`Edit`, no `Agent` subagents, no `Skill`, no Figma MCP.
The framing prompt tells the model to flag any step that needs a real agent session.

This checklist scopes the **faithful** version: actually executing the command's tools.

## Current safe chat integration (2026-07-25)

The live chat path is intentionally restricted while the faithful runner remains human-gated:

- The generated chat catalog contains only `/verify-change`.
- `services/chat/chat-gateway` owns the server catalog and checks `chat:run_commands` on the authenticated session before an allowlisted command enters the LLM tool run.
- The path remains an LLM completion and does not execute Bash, Write, Edit, Agent, Skill, or Figma tools.
- Focused client coverage passed (21 tests). Browser/container HTTP proof reached the exact checkout's chat container, but the authenticated command submit remained read-only because the backend source build hit the environment's Gradle/KSP heap limit before serving.

## Why this is human-gated (do not build off a checkbox)

- **RCE-class surface.** Faithful execution means a chat button triggers `Bash`/`Write`/
  subagent runs on a backend with filesystem + tool access. That is arbitrary code
  execution wired to a UI. It needs auth, sandboxing, allow-listing, and audit.
- **Boundary constraint.** `apps/**` must **not** import `services/**`
  (`launch/boundaries.yml`). The runner must be a `services/**` endpoint the chat
  frontend calls over HTTP — not an in-app import.
- **Repo norm.** Everything shell/deploy/tool-executing here is human-gated. Match it.

## Design options (pick one during a real scoping session)

- [ ] **A. Claude Agent SDK runner service** — a new `services/**` runtime that takes
      `{ command, args, workspaceContext }`, loads the command's prompt + `allowed-tools`,
      and runs the Agent SDK loop with a scoped toolset. Streams results back (SSE/WS).
- [ ] **B. `claude` CLI subprocess** — the service shells to `claude -p <expanded prompt>`
      in a sandboxed working dir with a locked-down `--allowedTools`. Simpler to stand up,
      harder to sandbox cleanly.
- [ ] **C. Deferred/queued job** — the command becomes a background task (existing task/
      workflow lane) a human approves before tools fire. Safest; least "instant".

## Checklist (whichever option)

- [ ] Threat model: what tools each command needs vs. what the runner grants (least privilege).
- [ ] Per-command `allowed-tools` allow-list enforcement (the frontmatter already declares it).
- [ ] Execution sandbox: dedicated working dir / container, no access to secrets/`.env`,
      no network unless the command needs it, wall-clock + token budget caps.
- [ ] AuthN/AuthZ: which workspace users may run which commands; entitlement gate reuse.
- [ ] `services/**` endpoint + generated contract; frontend calls it via the existing
      `api/backend` proxy (respect boundaries — no `apps→services` import).
- [ ] Streaming results into the AgentHome thread (reuse `appendAssistantMessage`), with a
      clear "running in agent session" state distinct from the LLM-completion reply.
- [ ] Audit events for every tool invocation (extend `reportChatAssistantAuditEvent`).
- [ ] Kill switch / feature flag, off by default.
- [ ] Human sign-off before enabling in any non-local environment.

## What already shipped (2026-07-10, the LLM-completion half)

- `scripts/tools/gen-claude-command-catalog.mjs` + `bun run gen:chat-claude-commands`
  → generates `apps/chat-app/src/app/data/claudeCommand{Catalog,Bodies}.generated.ts`.
- `apps/chat-app/src/app/logic/claudeCommands.ts` — `parseClaudeCommand` +
  `expandClaudeCommandPrompt` (dynamic-imports bodies; substitutes `$ARGUMENTS`; frames
  the prompt so the model won't falsely claim it ran tools). Unit-tested.
- `agentHomeComposerConfig.AGENT_HOME_SLASH_COMMANDS` → the generated suggestions;
  `AgentHomeView.tsx` consumes it (replaced the 4 generic placeholders).
- `useChatMessageActions.handleSendMessage` expands a matched command before the assistant
  reply (`promptSource: 'command'`); plain messages/unknown slashes are unchanged.
