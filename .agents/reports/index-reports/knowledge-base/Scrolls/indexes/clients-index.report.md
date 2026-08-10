# Clients Index — Report

> Companion report for [`clients-index.md`](../../../../../knowledge-base/Scrolls/indexes/clients-index.md).

## Purpose / what it catalogs

The active/archived client roster for design-and-build engagements. It is a cross-session jump
table with one row per onboarded client (Client, Onboarded date, Figma file link, `A:\Clients\...`
asset-folder path, CRM record, Status) plus a second "Archived clients" table for finished
engagements. It links out to the Figma clients project and states that the true source of truth
per client is the brief at `A:\Clients\<Client Name>\00-Brief\client-brief.md` — this index is
navigation, not content.

As of this pass, both tables are **empty** — only header rows and an HTML comment showing the row
template that `/new-client` appends.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated content, appended-to by automation. The file's own header says rows are
  "Appended by the `/new-client` slash command" (`.agents/models/claude/commands/new-client.md`) —
  that command is the real content generator for new rows. `index:check:write`/`index:check` operate
  one level up: they regenerate/validate the **master** `.agents/INDEX.md` link-integrity entry that
  points at this file, not this file's row content.

## Coverage & known gaps

No clients are currently onboarded — the roster is genuinely empty, not stale (matches "no clients
yet" reality, not drift). Nothing to cross-check against the filesystem beyond the empty state
being intentional (template comment still in place). If a client is onboarded outside `/new-client`,
this index will silently miss it — that's a process gap, not a file defect.

## How to use it

Reach for this before starting client work to see who's active and where their Figma/asset/CRM
links are. To onboard a new client, use the `/new-client` skill/command rather than hand-editing a
row (keeps the row format consistent with the template comment). To archive a finished engagement,
move its row from Active to Archived rather than deleting it.
