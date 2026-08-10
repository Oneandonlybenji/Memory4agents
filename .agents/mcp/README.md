# MCP

Per-server notes, config, and working knowledge for the MCP servers this repo connects to.

One folder per server:

- `davinci/` — DaVinci Resolve MCP (Resolve Studio scripting API).
- `figma/` — Figma MCP (design context, Code Connect, design-to-code).

Each server folder carries the same six lanes:

| Lane | Holds |
| --- | --- |
| `checklists/` | execution checklists for work driven through that server |
| `reports/` | findings and run write-ups — **gitignored** (see below) |
| `strategies/` | strategy docs and approach notes |
| `projects/` | per-project working state |
| `clients/` | per-client material |
| `indexes/` | generated indexes over the lanes above |

Keep server-specific setup, quirks, and task recipes in the matching folder.

## Gitignore note

`reports/` matches the repo-wide `**/reports/` rule (`.gitignore:242`), so
`.agents/mcp/*/reports/` is local-only and will not be committed. That follows the
repo convention that reports are regenerable; if a specific report must be tracked,
`git add -f` it deliberately.
