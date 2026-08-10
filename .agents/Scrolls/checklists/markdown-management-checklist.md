<!-- burn-phase: 2 (Core value) — set 2026-07-23 by checklist:phases --apply -->
# Markdown Management Checklist

Use this checklist with the [Markdown Management Strategy](markdown-management-strategy.md). It converts the strategy gaps into trackable work without changing source ownership by itself.

## Source Of Truth

- [ ] Confirm every active markdown file has an owning layer from `repo.manifest.json`.
  - Started 2026-05-25: [Markdown Ownership Audit](markdown-ownership-audit.md) found `1092` of `1575` markdown files under manifest layer roots and `483` files outside layer roots that need exception, move, archive, or deletion decisions.
- [ ] For each duplicated topic, pick one canonical owner using `module-catalog.yml`.
- [ ] Replace duplicate active docs with move pointers or archive entries.
- [ ] Keep root-level markdown limited to repo entrypoints, agent instructions, and migration pointers.
- [ ] Document ownership exceptions in the owning README or ADR.

## Largest Clusters

- [ ] Triage `roadmap/sandbox-apps` and classify each markdown file as promote, archive, or delete.
  - Started 2026-05-25: [Markdown Roadmap Triage](markdown-roadmap-triage.md) classified `roadmap/sandbox-apps` by file class: `263` files across `76` entries default to archive/reference unless a module owner promotes an entry.
- [ ] Triage `apps/sandbox` and separate experimental docs from production-relevant docs.
  - Started 2026-05-25: [Markdown Sandbox Triage](markdown-sandbox-triage.md) separated `259` files into active sandbox operations, experimental tool/micro-app docs, and research/reference niche material.
- [ ] Triage `apps/tech` and reconcile mirrored tool docs against sandbox or service-owned sources.
  - Started 2026-05-25: [Markdown Tech Triage](markdown-tech-triage.md) classified `257` files and identified source-of-truth gaps across mirrored tools, micro-apps, and niche research.
- [ ] Triage `services/App-Shell/memory` and keep active operational docs separate from knowledge-base archives.
  - Started 2026-05-25: [Markdown Memory Triage](markdown-memory-triage.md) classified `161` files and separated operational docs, runtime/schema entrypoints, curated knowledge-base material, and explicit archive folders.
- [ ] Triage `services/sandbox` and keep agent definitions, scripts, and tool docs clearly separated.
  - Started 2026-05-25: [Markdown Services Sandbox Triage](markdown-services-sandbox-triage.md) classified `64` files and separated canonical agent definitions from service tooling, generated inventories, reports, and pipeline docs.

## README Hygiene

- [ ] Ensure every active module entrypoint README names purpose, owner, local contents, and validation commands.
- [ ] Preserve generated README navigation and folder snapshot blocks.
- [ ] Refresh `packages/docs/README_INDEX.md` after adding, moving, or deleting README files.
- [ ] Fix README links so they resolve relative to the file location.
- [ ] Avoid adding hand-maintained README inventory sections that duplicate generated blocks.

## Link And Reference Quality

- [ ] Replace root-relative markdown links in authored docs with file-relative links.
- [ ] Search for inbound links before moving or deleting markdown files.
- [ ] Replace links to copies with links to canonical source docs.
- [ ] Remove links to machine-local absolute paths, editor URLs, and private locations.
- [ ] Check archived docs for stale links only when they are still referenced by active docs.

## Checklist Management

- [ ] Keep active completion checklists under `.agents/knowledge-base/Scrolls/checklists/`.
- [ ] Add active checklists to `.agents/knowledge-base/Scrolls/checklists/checklist-index.md` when manual routing metadata is needed.
- [ ] Update source checklist items when work completes.
- [ ] Archive completed readiness checklists after closeout.
- [ ] Use `services/sandbox/repo-markdown-ingestor` only when a task explicitly requests Projects task sync.

## Generated And Report Markdown

- [ ] Mark generated reports and inventories clearly in their headers.
- [ ] Store generated markdown in existing `reports/`, artifact, script inventory, or model inventory locations.
- [ ] Include dates in generated snapshots that can have multiple versions.
- [ ] Keep generated docs out of active strategy/checklist folders unless they are curated.
- [ ] Re-run the generator before editing generated markdown by hand.

## Archive And Deletion

- [ ] Archive docs that preserve decisions, migration history, or support context.
- [ ] Delete superseded stubs, duplicate copies, and generated noise with no active references.
- [ ] Use existing `archive/` or `doc-archive/` folders instead of creating new root-level archive trees.
- [ ] Leave move pointers only where callers or docs still refer to the old path.
- [ ] Never delete unrelated dirty markdown while doing markdown cleanup.

## Validation

- [ ] Run `node scripts/quality/check-memory.mjs` after editing `services/App-Shell/memory`.
- [ ] Run `bun run quality:readmes` after changing READMEs or README links.
- [ ] Run a markdown inventory count after repo-wide markdown refactors.
- [ ] Document any validation failure with the failing command and whether it is pre-existing.
- [ ] Update the [Markdown Management Strategy](markdown-management-strategy.md) when management policy changes.
