# Checklist Index — Report

> Companion report for [`.agents/Scrolls/checklists/checklist-index.md`](../../../../Scrolls/checklists/checklist-index.md).

## Purpose / what it catalogs
The canonical, hand-curated directory of standalone checklist Markdown in the repo. It groups roughly 60 active checklists by topic (Outreach & Deliverability, CRM & Sales, Finance & Payments, Platform Foundation, Security & Auth, Sites & Marketing), each with a one-line description of scope and, for several, a status callout (e.g. "DONE + verified", "OPEN — proposed roadmap, not started"). It also states the placement rule for new checklists (`app/checklists/` vs plain `checklists/` vs `by-source/<original-path>/`) and a required pre-task search command to avoid duplicate planning.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated (this is a human-authored directory/README-style index, not a generated data dump; `index:check:write`/`index:check` here validate its link integrity, not regenerate its content).

## Coverage & known gaps
The master `.agents/INDEX.md` catalog rates this file 🟡 87% (55/63 links resolve), with named broken links including `../app/checklists/`, `../../../apps/crm-app/scrolls/checklists/crm-pipeline-kanban-forecasting-implementation-checklist-2026-06-18.md`, and `github-actions-gap-closure-checklist.md` (+5 more). That means roughly 8 of the ~63 links in this file are currently dead — a real, measured gap, not a guess. Content-wise the file appears actively maintained (status annotations dated as recently as 2026-07-10/07-11), but its own "Canonical Locations" section links to `../app/checklists/`, which is one of the broken targets — worth fixing directly since it's a structural nav link, not just a checklist reference.

## How to use it
Use this before creating any new checklist: run the file's own suggested `rg` search over `.agents/knowledge-base/Scrolls/checklists` and `.agents/knowledge-base/Scrolls/app/checklists` to check for existing in-progress work, per the Required Pre-Task Check section. Navigate by topic heading rather than reading linearly; status prefixes ("DONE + verified", "OPEN") on individual entries tell you whether a linked checklist is closed-out or still live before you open it.
