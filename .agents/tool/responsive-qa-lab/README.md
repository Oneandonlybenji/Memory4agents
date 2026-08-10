# Responsive QA Lab
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/responsive-qa-lab`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [manifest.json](manifest.json): manifest or structured metadata for this folder.
- [market-checklist.md](market-checklist.md): related documentation or notes for this folder.
- [notes.md](notes.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
`Responsive QA Lab` is a sandbox micro-app starter extracted from `/responsive-demo`.

## Why this should be a micro app

- It has one clear operator job: check a layout at the current viewport and log what needs to change.
- The workflow is utility-shaped, not workspace-shaped.
- It benefits from a tiny focused shell instead of sitting in the generic extra-pages bucket.

## Current source route

- Sandbox page: `/responsive-demo`
- Proposed micro-app route: `/tools/responsive-qa-lab`

## First pass

- Keep live viewport, orientation, and breakpoint state visible.
- Add a concise QA checklist with copyable notes.
- Keep the output local-first until a shared QA backend is warranted.
