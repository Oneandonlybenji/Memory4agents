# Claude Slash-Command Index

_Generated 2026-07-16 · source: `.agents/models/claude/commands/*.md` (loaded by the harness via `.claude/commands → .agents/models/claude/commands`)_

34 user-invocable slash commands. These are **agent instructions** (markdown prompt files), invoked as `/<name>` in a Claude Code session — they are **not** `bun run` scripts and share **zero names** with `package.json` (see the overlap report). Some commands *shell out* to `bun run` scripts as steps; those edges are called out in the "→ bun" column and detailed in `COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md`.

Companion generator: `bun run gen:chat-claude-commands` reads these same files to emit the chat-app slash-command picker (TS catalog), **not** a human doc — this index is the human-readable view.

---

## 1. Repo engineering / scaffolding (10)

Boundary-aware code-generation and change commands. These map onto the repo's architecture layers (`apps`, `services`, `domains`, `libraries`, eventing, workflows).

| Command | What it does | → bun |
| --- | --- | --- |
| `/create-service` | Scaffold a new backend service under `services/**` per `boundaries.yml`. | — |
| `/create-api` | Add a new API endpoint backed by a generated contract. | — |
| `/create-domain` | Create a new **pure** domain model under `domains/**` (no app/service imports). | — |
| `/create-event` | Define a new event in the eventing layer. | — |
| `/create-table` | Add a table/data model and keep generated Kotlin/TS models in sync. | — |
| `/create-subapp` | Register a thin subapp shell pointing at the real owning module. | — |
| `/create-workflow` | Create a new workflow in the workflows layer. | — |
| `/refactor-module` | Refactor a module while preserving boundaries and behavior. | — |
| `/fix-bug` | Diagnose and fix a bug **with a regression test**. | — |
| `/verify-change` | Verify the current change with the smallest relevant checks (wraps the `verify` skill). | `lint` · `check-types` · `test:changed` · `qa` |

## 2. Checklist / RYG automation (4)

Drive the repo's checklist lanes (`.agents/Scrolls/checklists`, RYG roadmap milestones). Adversarially verified before flipping any box.

| Command | What it does | → bun |
| --- | --- | --- |
| `/checklist:claude` | Plan and launch reset-aware Claude checklist agents. | `checklist:claude*` **(dangling at root — see overlap)** |
| `/green` | Drive checklists toward green — execute real work (easy-wins/catch-up/focus), launch a focus-fire swarm, or spec a new checklist. | — |
| `/red` | Scout **red** RYG roadmap-milestone checklists for already-done tasks and check them off (verified). | — |
| `/yellow` | Scout **yellow** (worked-on) RYG checklists for already-done tasks and check them off (verified). | — |

## 3. Client-agency workflow — `new-*` (20)

A parallel product surface: these run **client-agency operations** (interviews, asset folders, Figma workspaces, briefs, logs) — distinct from the repo-engineering `create-*` set. Grouped by object type.

### 3a. People & roles on an account (7)

| Command | What it does |
| --- | --- |
| `/new-client` | Onboard a new client — intake interview, `A:\Clients` asset folder, Figma project, brief + roster index. |
| `/new-am` | Attach the internal **account manager** — ownership interview, AM handoff pack, our-side rewiring + team log. |
| `/new-dmaker` | Record the **decision-maker** (economic buyer) — decision-rights interview, exec briefing, authority rewiring + people log. |
| `/new-rep` | Attach the **sales rep** who sold the deal — deal/promises interview, sale→delivery handoff, promise-vs-SOW check. |
| `/new-poc` | New **point of contact** — reroute comms/approvals, working-with-us one-pager, record + people log updates. |
| `/new-stakeholder` | New client-side **stakeholder** — interview, auto-assembled state-of-engagement briefing, approver updates + log. |
| `/new-teammember` | New internal **team member** on an account — role interview, onboarding pack, access checklist, team log. |

### 3b. Offers & engagements (6)

| Command | What it does |
| --- | --- |
| `/new-offer` | Design a client offer — interview, market/pricing research, value stack + guarantee, offer folder, Figma page, brief + log. |
| `/new-product` | Define a new client product — interview, market validation, product spec + MVP scope, folder, Figma page, brief + log. |
| `/new-service` | New service engagement — scope interview, SOW + kickoff checklist, service folder, brief update + service log. |
| `/new-campaign` | Cross-channel campaign — goal/offer/timeline interview, channel plan composing the round commands, folder, Figma page, brief + log. |
| `/new-sale` | Time-boxed sale/promo — sale interview, promo research, mechanics + promo calendar, folder, Figma page, brief + log. |
| `/new-leadmag` | Lead magnet — problem research, magnet folder, Figma page in the client file, leadmag brief + log. |

### 3c. Creative rounds (5)

| Command | What it does |
| --- | --- |
| `/new-ads` | Ad creative refresh — refresh interview, dated round folder, Figma workspace, ad brief + round log. |
| `/new-decks` | Deck creative refresh — refresh interview, dated round folder, Figma/pptx workspace, deck brief + round log. |
| `/new-email` | Email creative refresh — refresh interview, dated round folder, email-builder workspace, email brief + round log. |
| `/new-social` | Weekly social refresh — carry-over interview, week folder, content calendar, Figma page + weekly log. |
| `/new-video` | Video round — video interview, script + shot list, footage-lane folder, DaVinci Resolve project via MCP, brief + log. |

### 3d. Build (2)

| Command | What it does | → bun |
| --- | --- | --- |
| `/new-site` | Interview, then build a new marketing site from the starter template. | `cf:tunnel:generate` · `cf:tunnel:check` · `check-types` · `build` · `dev` |
| `/new-tool` | Interview, run the Airtable intake script to generate a tool's backend+frontend from the tool template, and containerize it in the Docker "tools" group. | `airtable:intake` **(dangling at root)** · `security:secrets` |

---

### Notes

- **`create-*` vs `new-*`** are two different worlds that happen to share a verb: `create-*` scaffolds **repo code** inside the monorepo's architecture; `new-*` runs **agency client operations** (folders on `A:\`, Figma, briefs). Don't conflate them.
- Dangling `→ bun` edges (`checklist:claude*`, `airtable:intake`) reference scripts that do **not** resolve from repo root today — see the overlap report §"Dangling edges".
