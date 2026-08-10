---
description: Ad creative refresh for an existing client — refresh interview, dated round folder, Figma workspace, ad brief + round log
argument-hint: [client-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting, hallmark), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Run an **ad creative refresh round** for an existing client. Optional client
name: **$ARGUMENTS**.

Deliverables, in order: resolve the client → refresh interview → dated round
folder under the client's asset tree → Figma workspace for the round →
`ad-brief.md` → a row in the ad-refresh log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client` — this command refreshes
  ads for onboarded clients, it does not onboard.
- Round ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug is
  a short lowercase-kebab name for the round (ask in the interview; e.g.
  `spring-sale`, `q3-retargeting`).

## 1. Refresh interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given. Cover:

1. **Round name & why now** — short slug for the round; what's driving the
   refresh (fatigue, new offer, seasonal, new channel).
2. **Platforms & placements** — Meta, Google, TikTok, YouTube, LinkedIn, …;
   feed/story/reel/search/display placements.
3. **Formats & volume** — sizes/aspect ratios (1:1, 9:16, 16:9, banner set),
   static vs video vs carousel, and how many variants per format. **Video
   variants** stay rows in this round's checklist, but the scripting/edit/
   render work is a child `/new-video` round — note them here, spawn it after
   step 4, and link its round ID next to those rows.
4. **Angle & copy inputs** — the offer, hooks/angles to test, must-say and
   must-not-say lines, CTA + destination URL.
5. **References & deadline** — past winners to iterate on (paths or links),
   competitor ads or style references, and the ship date.

## 2. Create the round folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Ads/<round-id>"/{01-Inputs,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Inputs` | source assets, past winners, references pulled for this round |
| `02-Working` | WIP exports and iterations |
| `03-Final` | approved creatives, named per platform/format |

When the round ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Ads/<round-id>/` — deliverables
stay the client-facing lane.

If the user named past winners, copy them into `01-Inputs` now so the round is
self-contained.

## 3. Figma workspace for the round

Ads for a client live in that client's design file (the **Figma file** column
of the roster row). The round gets a **page** in that file named
`Ads — <round-id>`.

1. `ToolSearch` for `+figma`. If only `authenticate` tools are present, ask
   the user to run `/mcp` and authenticate "claude.ai Figma", then re-run
   `ToolSearch`.
2. If a tool can create a page/frames in the client's file, use it and record
   the page URL (the `?node-id=` link).
3. **Fallback (expected case):** give the user the client's Figma file link
   with the steps: *open the file → add a page named `Ads — <round-id>` →
   copy the page link*. Ask for the URL back via `AskUserQuestion`.
4. If the roster row has no Figma file at all, fall back to the clients
   project (URL at the top of the clients index) and have the user create the
   client file first — then update the roster row.

## 4. Write the ad brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Ads/<round-id>/ad-brief.md`:

```markdown
# <Client Name> — Ad Refresh <round-id>

- **Created:** <YYYY-MM-DD>
- **Ship date:** <deadline>
- **Figma page:** <url or "pending">
- **Round folder:** A:\Clients\<Client Name>\03-Design\Ads\<round-id>\

## Why this round
<fatigue / new offer / seasonal / channel expansion>

## Platforms & placements
<platform: placements>

## Formats & volume
<format × variant count matrix>

## Angle & copy
<offer, hooks to test, must-say / must-not-say, CTA + destination URL>

## References
<past winners (now in 01-Inputs), competitor/style references>

## Deliverable checklist
- [ ] <platform> <format> × <n variants>
- [ ] ...
```

Build the deliverable checklist rows from the formats × volume answers — one
`- [ ]` per platform+format so the round has a burn-down.

When drafting actual ad copy variants for the round, invoke the
**`copywriting`** skill; for net-new visual directions, **`hallmark`**.

## 5. Log the round

Append a row to the **Rounds** table in
`.agents/knowledge-base/Scrolls/indexes/ad-refresh-log.md`:

```markdown
| <Client Name> | <round-id> | <YYYY-MM-DD> | <ship date> | [Figma](<url>) | `A:\Clients\<Client Name>\03-Design\Ads\<round-id>\` | open |
```

Statuses: `open` → `shipped` (creatives delivered, `03-Final` copied to
`04-Deliverables`) → `archived`. Update the row in place as the round moves.

## 6. Report

Summarize: client, round folder path, Figma page URL, brief path, the
deliverable checklist, and the ship date. List anything pending (Figma page,
references not yet collected) so the round can be picked up cleanly next
session.
