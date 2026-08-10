# Slash-Commands vs `bun run` Scripts — Overlap Report

_Generated 2026-07-16 · pairs with `COMMANDS_INDEX_2026-07-16.md` and `BUN_RUN_SCRIPTS_INDEX_2026-07-16.md`_

## TL;DR

Two **different invocation surfaces** that barely overlap by name and mostly overlap by **who calls whom**:

| | Slash commands | `bun run` scripts (root) |
| --- | ---: | ---: |
| Count | **34** | **224** |
| Invoked by | `/name` in a Claude session | `bun run name` in a shell |
| Nature | Markdown **agent prompts** | Real executable **package.json scripts** |
| Home | `.agents/models/claude/commands/*.md` | root `/package.json` (⚠ diverged from `launch/`) |
| Name overlap | **0 of 34** share a name with any root script | — |

The interesting overlap is **directional edges**, not shared names:
- **Commands → scripts:** 3 commands shell out to `bun run` steps. Some edges resolve; two **dangle** (target scripts absent from root).
- **Scripts → commands:** 2 scripts *manage the commands themselves* (generate the chat picker, mirror to codex).

---

## 1. What each surface is (and isn't)

**Slash commands** are prompt files the harness loads. Running `/create-service` doesn't execute a program — it loads instructions that *drive an agent* to scaffold a service. They fall into three worlds:
- **Repo engineering** (`create-*`, `refactor-module`, `fix-bug`, `verify-change`) — generate/modify monorepo code inside the architecture boundaries.
- **Checklist/RYG** (`checklist:claude`, `green`, `red`, `yellow`) — drive the checklist lanes.
- **Client-agency ops** (`new-*` ×20) — run agency operations (interviews, `A:\Clients` folders, Figma, briefs, logs). *Not repo code.*

**`bun run` scripts** are the 224 real scripts in root `package.json` — build/dev/start orchestration, verification/QA gates, index & governance generators, CRM pipelines, DB/schema, Figma/Cloudflare/tools. These are what actually run on the machine.

So: **commands orchestrate agents; scripts orchestrate the repo.** A command is the higher-level, human-intent entry point; a script is the concrete executable it (sometimes) calls.

---

## 2. Name overlap: none

All 34 command slugs were checked against the 224 root script names — **zero matches**. The surfaces are name-disjoint by design. (Confirmed programmatically 2026-07-16.) Do **not** expect `bun run create-service` to exist — that's a `/create-service` slash command only.

---

## 3. Directional overlap — the real edges

### 3a. Commands → scripts (a command runs `bun run …` as a step)

| Command | `bun run` steps it invokes | Resolve from root? |
| --- | --- | --- |
| `/verify-change` | `lint`, `check-types`, `test:changed`, `qa` (via the `verify` skill) | ✅ all present |
| `/new-site` | `cf:tunnel:generate`, `cf:tunnel:check`, `check-types`, `build`, `dev` | ✅ all present |
| `/new-tool` | `airtable:intake`, `security:secrets` | ⚠️ `security:secrets` ✅ · **`airtable:intake` ✗ absent at root** |
| `/checklist:claude` | `checklist:claude`, `checklist:claude:plan`, `checklists:claude` | ⚠️ **none present at root or in launch** |

These edges are the **true "overlap"**: the point where an agent command hands off to real execution. `/verify-change` is the cleanest — it's essentially a thin agent wrapper over the QA scripts.

### 3b. Scripts → commands (a script manages the command set)

| Script | Relationship to commands |
| --- | --- |
| `gen:chat-claude-commands` | Reads `.claude/commands/*.md` → emits the chat-app slash-command **picker catalog** (TS). The programmatic consumer of the command files. |
| `commands:sync:codex` / `:check` | Mirrors the Claude slash-commands into the codex model tree (+ drift gate). |

(Adjacent, for skills rather than commands: `skills:sync:codex`, `agent:skill:refresh`, `skills:check` — same "wiring" family.)

**Net:** the command files are *source data* that a couple of scripts index and mirror; a few commands are *callers* of scripts. That's the whole overlap.

---

## 4. Dangling edges (broken/unresolved today)

Two command→script edges point at scripts that don't resolve from the repo root:

1. **`airtable:intake`** — `/new-tool` step 48 runs `bun run airtable:intake`. Not in root **or** `launch/` `package.json`. Likely lives in a tool sub-package or is aspirational; from repo root it will fail.
2. **`checklist:claude` / `:plan` / `checklists:claude`** — `/checklist:claude` references these. **Absent from both** root and `launch/`. The command doc appears to predate (or postdate) the scripts it names.

> These aren't fatal — the commands may resolve them in a sub-package cwd or the doc may be illustrative — but as written they don't resolve from root and are worth reconciling.

---

## 5. The root ↔ launch divergence (context for the whole picture)

`CLAUDE.md` describes root `package.json` as a symlink to `launch/package.json` ("327 scripts"). **On this branch it's a real, diverged file:**

| Set | Count |
| --- | ---: |
| Root scripts | 224 |
| Launch scripts | 382 |
| Shared names | 105 |
| Root-only | 119 |
| **Launch-only** | **277** |

The launch-only 277 aren't long-tail variants — **whole workflow families are missing from root**:

| Launch-only family | Count | | Launch-only family | Count |
| --- | ---: | --- | --- | ---: |
| `quality:*` | 38 | | `env:*` | 6 |
| `checklists:*` | 37 | | `backup:*` | 4 |
| `build:*` | 30 | | `design:*` | 4 |
| `test:*` | 25 | | `deploy:*`, `migration:*`, `token:*`, `audit:*` | 2 each |
| `start:*` | 15 | | `mobile:*`, `code:*`, `cold:*`, `front:*` | 3 each |
| `check-types:*` | 13 | | `media`, `import`, `e2e`, `campaign`, … | 1 each |
| `dev:*`, `db:*` | 11 / 10 | | | |

**Implications:**
- `bun run <x>` **from the repo root** uses the 224-script set. Commands that call e.g. `checklists:*` scripts will miss them at root (they live only in `launch/`) — part of why the `/checklist:claude` edges dangle.
- The canonical generated `scripts/SCRIPT_INVENTORY.md` is **stale** (dated 2026-06-30, "170 root commands") — the `quality:scripts:inventory:check` gate is red until someone runs `quality:scripts:inventory:write`.
- A reader whose mental model is "327 / the launch set" will see the root surface as broken. It isn't — it's a **reduced runnable surface** on this branch.

---

## 6. Recommendations

1. **Reconcile root ↔ launch `package.json`.** Decide whether root should re-become the symlink (restoring the full 382-script surface) or stay a deliberate subset. Right now it's an *accidental* subset (a diverged file), which is the worst of both.
2. **Fix the dangling command edges.** Either add `airtable:intake` / `checklist:claude*` to the reachable `package.json`, or update `/new-tool` and `/checklist:claude` to call scripts that exist.
3. **Regenerate the canonical inventory** — `bun run quality:scripts:inventory:write` — to clear the stale gate, then these hand-written indexes can point at it as the source of truth.
4. **Keep these three docs together.** They live in the gitignored report lane (`.agents/reports/platform-and-devops/`); if any should be tracked, `git add -f` deliberately.

---

### Method / provenance
- Commands: 34 files in `.agents/models/claude/commands/`, frontmatter descriptions + `rg 'bun run'` for edges.
- Scripts: root `package.json` (224) vs `launch/package.json` (382), compared programmatically.
- Edge resolution checked against both `package.json` script maps on 2026-07-16.
