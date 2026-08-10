# Figma backlog

Figma and image-editing docs collected here on 2026-08-02 from across `.agents/`.
21 files, moved (not copied) — the old paths no longer exist and inbound references
were rewritten to point here.

Split by the two topics rather than flat-by-type (the davinci backlog is flat, since
it covers one topic):

```
backlog/
├── figma/
│   ├── checklists/    6
│   ├── legacy/        3   archived + legacy-lane variants
│   ├── research/      1
│   └── from-reports/  1
└── image-editing/
    ├── checklists/    6
    ├── from-reports/  3
    └── strategies/    1
```

## Known consequences of the move

- **The 12 checklists are no longer counted by the RYG generator.** It scans
  `.agents/Scrolls/checklists/` and the app `*scrolls/checklists/` lanes; this folder
  is in neither. Same trade-off as `.agents/mcp/davinci/backlog/`.
- `from-reports/` is deliberately **not** named `reports/` — the repo-wide `**/reports/`
  gitignore rule would have made it untracked.
- `legacy/` preserves a lifecycle distinction that would otherwise be lost: those three
  came from `Scrolls/archive/`, a `checklists/legacy/` lane, and a `docs/archive/` lane.
  They are not active backlog. Note `figma-creative-assets-checklist.md` exists in both
  `figma/checklists/` and `figma/legacy/` — two genuinely different files that shared a
  basename; a flat move would have silently clobbered one.

## Judgment calls worth reviewing

The three `leadcaravan-*-image-*` checklists in `image-editing/checklists/` are site
image-asset work (gallery upgrade, light/dark variants, source upgrade) with no Figma
involvement. They matched "image editing" but belong to the leadcaravan site lane —
easy to pull back to `Sitesscrolls/` if that reads wrong.

## Deliberately left in place

| Kept at old path | Why |
| --- | --- |
| `knowledge-base/Scrolls/{checklists,strategies}/docker-volumes-images-*` | Docker *container* images — false positive |
| `models/claude/skills/hallmark/references/{imagery-kit,h6-photographic-fold,08-photographic}.md` | design references inside a wired skill |
| `models/claude/skills/{pdf,pptx}/scripts/*image*.py`, `thumbnail.py` | skill scripts, not docs |
| `reports/frontend-and-design/component-index/by-area/tool-xx-4-creative-manager-plugin-figma.md` | generated; regenerates at the old path |
