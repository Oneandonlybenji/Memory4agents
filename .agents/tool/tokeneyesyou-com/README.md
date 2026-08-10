---
title: "tokeneyesyou.com"
description: "WCAG audit runner micro app for route coverage, report outputs, and accessibility finding triage."
route: "/tools/tokeneyesyou-com"
category: "tools"
status: "prototype"
indexable: true
last_reviewed: "2026-04-22"
tags:
  - "micro-app"
  - "wcag"
  - "accessibility"
  - "qa"
---

# tokeneyesyou.com
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/tokeneyesyou-com`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- This folder currently contains only generated output or files documented elsewhere.
<!-- readme:auto:folder-contents:end -->
## Goal
Create a focused starter UI around `scripts/quality/run-wcag-audit.mjs` so a frontend operator can prepare a WCAG audit run, confirm the sandbox route is included, and review a starter queue shaped like the script's Markdown and JSON output.

## Current attachment
- UI route: `/tools/tokeneyesyou-com`
- Audit seed path: `/sandbox/tools/tokeneyesyou-com`
- Runner script: `scripts/quality/run-wcag-audit.mjs`
- Report output: `reports/wcag/wcag-audit-*.md` and `reports/wcag/wcag-audit-*.json`

## Starter workflow
1. Choose a project-size preset.
2. Copy the generated Bun command.
3. Run the audit locally against the active frontend stack.
4. Use the Markdown report for the release note and the JSON report for a future persisted queue.

## Later backend work
- Add a controlled backend endpoint that runs the script or reads the latest report artifact.
- Persist the latest JSON payload and expose top findings to the UI.
- Add filtering by app, route, viewport, impact, owner, and status.
- Connect finding ownership to the project/task system.
