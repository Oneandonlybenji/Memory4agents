# Claude model workspace

This is Claude's peer of `.agents/models/codex/` — instruction stubs, task mirrors, and the
native Claude Code wiring (subagents + slash commands). The canonical project router is the
**root `CLAUDE.md`**; read it first. This file is the jump table for the Claude-specific tree.

## Read this first

Before editing, read (trust the filesystem over prose docs — see Caveats):

1. `repo.manifest.json` (root symlink → `launch/`)
2. `launch/boundaries.yml`
3. `module-catalog.yml` (root symlink → `launch/`)
4. The nearest relevant `README.md` / `AGENTS.md` in the area you are changing

Before turning a request into a new checklist, search for existing in-progress work:

```bash
rg -n -i "<area|feature|route|service|keywords>" .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps/*scrolls/checklists
rg -n "^\s*[-*] \[[^xX]*\]" .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps/*scrolls/checklists
```

If a matching open item exists, continue/update it instead of duplicating.

For multi-step or multi-file work, **track progress against a checklist** in those lanes — adopt the matching one or create one when none fits. Capture the steps as `- [ ]` items, and mark each `- [x]` the moment you finish it (not in a batch at the end), so the checklist stays the live record of done vs remaining. As the main session (the conductor), you own this burn-down: the `repo-orchestrator` subagent emits the plan, you turn it into the checklist and tick items off as the specialist subagents complete them. Skip only for trivial one-step changes.

## What lives here

- `skills/*/SKILL.md` — Claude Code **skills** (model-invoked knowledge: which checks to run, how
  to change the DB safely, token/security/placement rules). Surfaced via `/.claude/skills →
  ../.agents/models/claude/skills`; auto-load by `description` match and are also `/name`-invokable.
  Read `SKILLS_STRATEGY.md` before adding one. **Skills are the successor to the old
  `*.instructions.md` stubs** — six trivial stubs (architecture, database, deployment, repo,
  security, ui) were retired in favor of skills.
- `*.instructions.md` — **all retired (last four deleted 2026-07-24).** Skills own this layer now;
  subagents preload their domain skill via `skills:` frontmatter and invoke the rest with the
  `Skill` tool. Don't add new instruction stubs.
- `tasks/001-006` — reference task definitions (Goal / Dependencies / Acceptance Criteria),
  mirrored from `models/codex/tasks/`.
- `agents/*.md` — Claude Code **subagents**. Surfaced to the harness via the root symlink
  `/.claude/agents → ../.agents/models/claude/agents`. Use `/agents` to list them.
- `commands/*.md` — Claude Code **slash commands** (task recipes). Surfaced via
  `/.claude/commands → ../.agents/models/claude/commands`. Use `/help` to list them. They are thin
  **dispatchers** that route to specialist subagents, not inline builders.
- `RYG_COMMANDS.md` — how to use the `/red`, `/yellow`, `/green` checklist-backlog commands (scout
  already-done work, then execute the rest toward green; multi-terminal swarm + locking). Backed by
  `workflows/{ryg-scout,green-execute}.js` and `green-lock.sh`.
- `ORCHESTRATION.md` — how the subagents fit together: the conductor model (subagents are one level
  deep), the standard pipeline (locate → plan → build → verify), per-agent model pins, and when to use
  a subagent vs inline vs a Workflow. **Read it before reaching for a subagent or adding a command.**
- `SKILLS_STRATEGY.md` — the **skills** primitive (model-invoked knowledge) and the decision rule
  that keeps skills/commands/agents/workflows from overlapping. Read it before adding a skill or a
  `*.instructions.md` stub; skills are the stubs' successor. Skills live at `skills/*/SKILL.md`,
  surfaced via `/.claude/skills → ../.agents/models/claude/skills`.
- `workflows/*.js` — saved multi-agent `Workflow` scripts. Surfaced via `/.claude/workflows →
  ../.agents/models/claude/workflows`. `cross-cutting-change` fans schema+backend+UI work across the
  specialists. Invoke with the `Workflow` tool (`name: "cross-cutting-change"`, `args: "<brief>"`).
- `check-fable-pinning.sh` — audits / sets per-subagent `model:` pins (`--pin <agent> <model>`).

## Shared, not copied

The knowledge base is model-agnostic — reference it, never duplicate it:

- `.agents/MEMORY.md` — auto-generated repo memory ("where does X live / who owns it").
  Regenerate with `bun run memory:refresh` after structure/ownership changes.
- `.agents/Scrolls/` — organized doc set (architecture/ADRs, checklists, reports, research).
- `.agents/reports/` — local report lane. New report artifacts go in a category folder
  described by `.agents/reports/README.md`; do not write new files directly at the
  report root. Use `.agents/reports/REPORTS_MANIFEST.csv` to trace old flat paths.
- `.agents/knowledge-base/` — policies, build guides, design-system notes, prompt recipes.

## Architecture rules (`launch/boundaries.yml`)

- `apps/**` must not import `services/**`
- `apps/subapps/*/**` must not import other subapps directly
- `domains/**` stay pure — no app/service/platform/infra imports
- `infra/**` must not import product code from `apps/**` or `services/**`

Prefer generated clients/contracts over hand-written duplicates. Find the owning module in
`module-catalog.yml` before adding or moving a file.

## Estimate cost up front (tokens + time)

Before non-trivial work, state a rough token budget and wall-clock estimate so scope can be corrected early; re-estimate if scope grows. Both are order-of-magnitude — pick a tier, don't bill.

- **Tokens** (≈ 4 chars/token): Light < 30k (single-file edit, one `rg` + read), Moderate 30–150k (multi-file change in one module + scoped checks), Heavy 150k+ (cross-cutting, full `build`/`qa` logs, multi-agent fan-out).
- **Time** (wall-clock; builds dominate): Quick < 1 min (edits, `lint`/`check-types`/`test:changed`), Short 1–5 min (`qa:fast`, single Next app build), Long 5 min+ (full `build`/`qa`, backend build via chat-gateway ~16 min cold).

Surprise costs: whole-reading a big index (grep `.agents/MEMORY.md` ~18k tokens instead of reading it) and cold builds (warn before any Long-tier build). See the root `CLAUDE.md` for the full per-operation table.

## Verification

Run the smallest relevant checks; widen for shared architecture/contracts/routing changes:

```bash
bun run lint
bun run check-types
bun run check:repo-structure
bun run test:changed
bun run qa            # or qa:fast
bun run security:secrets
```

There is **no** root `bun run test` or `bun run repo:validate`. Use app-/service-/package-local
`test`/`lint`/`check-types` scripts where they exist.

## Drift Checks

Trust the filesystem and root `CLAUDE.md` over generated prose. Current anchors:

- Checklists live under `.agents/Scrolls/checklists/` (RYG-tracked) and `.agents/knowledge-base/Scrolls/apps/*scrolls/checklists/`.
- Reports live under `.agents/reports/<category>/`; see `.agents/reports/README.md`.
- Boundaries are at `launch/boundaries.yml`.
- Shared libs live under `libraries/` (for example `libraries/platform/ui` and `libraries/platform/public-ui`), not legacy `packages`.
