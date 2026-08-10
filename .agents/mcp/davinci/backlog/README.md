# DaVinci backlog

Video-editing and Resolve docs collected here on 2026-08-02 from across `.agents/`.
31 files, moved (not copied) — the old paths no longer exist, and ~225 inbound
references were rewritten to point here.

| Folder | Count | Came from |
| --- | --- | --- |
| `checklists/` | 11 | `.agents/Scrolls/checklists/`, `Creativescrolls/`, `Toolsscrolls/` |
| `video-swarm/` | 10 | `.agents/agents/.agent.creative/Video Swarm/` (agents + docs) |
| `from-reports/` | 5 | `.agents/reports/` (see `REPORTS_MANIFEST.csv`) |
| `blockers/` | 2 | `.agents/blocker/tools/{video-editor,resolve-cli}/` |
| `strategies/` | 1 | `.agents/knowledge-base/Scrolls/strategies/` |
| `research/` | 1 | `Creativescrolls/research/` |
| `tools/` | 1 | `Sandboxscrolls/tools/` |

## Known consequences of the move

- **The 11 checklists are no longer counted by the RYG generator.** It scans
  `.agents/Scrolls/checklists/` and the app `*scrolls/checklists/` lanes; this folder is
  in neither. Red/yellow/green totals dropped accordingly. To restore tracking, either
  add this path to the generator's lane list or move the checklists back.
- `from-reports/` is deliberately **not** named `reports/` — the repo-wide `**/reports/`
  gitignore rule would have made it untracked.

## Deliberately left in place

| Kept at old path | Why |
| --- | --- |
| `.agents/models/*/commands/new-video.md` (5 trees) | `.claude/commands` symlinks here; moving breaks `/new-video` |
| `.agents/knowledge-base/Scrolls/indexes/video-log.md` | `/new-video` appends to this exact path |
| `.agents/reports/frontend-and-design/component-index/by-area/tool-xx-5-*.md` | generated; regenerates at the old path |
| `.agents/Scrolls/architecture/adrs/adr-2026-07-27-creative-resolve-handoff-contract.md` | ADR — belongs in the ADR lane |
| `.agents/tool/video-editor/` | micro-app source + `manifest.test.ts`, not docs |
