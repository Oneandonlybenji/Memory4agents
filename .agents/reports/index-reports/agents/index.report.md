# Agent Index — Report

> Companion report for [`index.md`](../../../agents/index.md).

## Purpose / what it catalogs
A short jump-table for `.agents/agents/`: links to the master `.agents/INDEX.md`, `AGENT_CONTEXT.md`, `multi-agent-system.md`, `workflow-agents.md`, and each domain agent pod's README (CRM, Creative, Project-management, Tech specialists, Legal UI agent), plus a "Use Guide" telling readers where to start and where generated reviews vs. active checklists belong.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated navigation stub. It is a tiny, link-only file (24 lines) — the refresh/check commands validate link integrity across `.agents/` (feeding `.agents/INDEX.md`'s 🟢/🟡/🔴 ratings) rather than generating this file's content, which is authored prose.

## Coverage & known gaps
Covers the pods actually present under `.agents/agents/.agent.*` at last edit (crm, creative, project-management, tech, legal) — no obvious gaps observed in this pass; all links are relative and point to plausible sibling files. Since the agent-skill operating index read in this same batch lists 12 normal-agent pods (adding app-shell, chat, customer-success, finance-app, frontend, game, product to this file's five), this index appears to be an older/narrower hand-picked "fast lookup" subset rather than the full pod list — worth confirming whether that's intentional curation or drift.

## How to use it
Use as the very first stop when starting agent-related work in `.agents/agents/` — it tells you to read `../AGENTS.md` for repo-wide rules, then `AGENT_CONTEXT.md` to locate the closest app/service doc, then `workflow-agents.md` for execution order. It's short enough to read in full rather than grep.
