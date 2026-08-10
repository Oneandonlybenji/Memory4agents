---
description: Video round for an existing client — video interview, script + shot list, round folder with footage lanes, DaVinci Resolve project via MCP, video brief + log
argument-hint: [client-name] [video-idea]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting, hallmark)
---

Run a **video round** for an existing client — scripted and edited video
deliverables (ad cutdowns, social reels, VSLs, testimonials, explainers),
from brief to platform-spec renders. Optional client name and/or video idea:
**$ARGUMENTS**.

Sibling rounds hand off here: `/new-ads` (video ad variants), `/new-social`
(reels), `/new-campaign` and `/new-sale` (video channel rows). When invoked
as a child of one of those, pull offer/angle/audience/deadline from the
parent brief instead of re-asking.

Deliverables, in order: resolve the client → video interview → round folder
with footage lanes → script + shot list → **DaVinci Resolve project**
(MCP-first, manual fallback) → `video-brief.md` → a row in the video log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Round ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug
  is a short lowercase-kebab name for the round (e.g. `testimonial-cutdowns`,
  `vsl-v1`, `july-reels`).

## 1. Video interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given in `$ARGUMENTS`, the conversation, or a parent brief.
Cover:

1. **Purpose & message** — what the video(s) must do (ad, reel, VSL,
   testimonial, explainer, case study) and the one message per video; the
   offer/CTA and destination.
2. **Deliverable spec matrix** — per deliverable: duration × aspect ratio ×
   platform (e.g. 30s 9:16 TikTok, 15s 1:1 Meta feed, 60s 16:9 YouTube).
   This matrix becomes the render list and the checklist.
3. **Footage source** — new shoot (who shoots, when), client-supplied
   (where it lands), existing library (`02-Assets/Footage/`), stock, or
   screen-capture; plus music/VO needs and licensing constraints.
4. **Script needs** — fully scripted, talking-points, or edit-only (footage
   exists, needs cutting); captions/subtitles required per platform.
5. **Brand & deadline** — brand kit to honor (`01-Brand/`), reference videos
   liked (links), must-say / must-not-say, and the ship date.

## 2. Create the round folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Video/<round-id>"/{01-Inputs/{Footage,Audio,Graphics},02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Inputs/Footage` | raw/source video for this round (copy or link from `02-Assets/Footage/`) |
| `01-Inputs/Audio` | music, VO, SFX + license notes |
| `01-Inputs/Graphics` | logos, lower-thirds, end cards, brand exports |
| `02-Working` | Resolve project exports (`.drp`), review cuts (`v1`, `v2`, …) |
| `03-Final` | approved renders — named `<deliverable>-<duration>-<aspect>-<platform>` |

When the round ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Video/<round-id>/` —
deliverables stay the client-facing lane.

If footage is client-supplied or from a shoot, its landing place is
`01-Inputs/Footage/` — record what's still missing in the brief; the edit
can't start without it.

## 3. Script + shot list

For each scripted deliverable, draft in `02-Working/`:

- `script-<deliverable>.md` — hook (first 3 seconds), body, CTA; one column
  for VO/dialogue, one for what's on screen. Invoke **`copywriting`** for
  hooks, VO lines, and CTA wording; **`hallmark`** if a net-new visual
  direction is needed beyond the brand kit.
- `shotlist-<deliverable>.md` — for shoots: shot, framing, location, talent,
  props. For edit-only rounds, replace with a **selects list** — which source
  clips/timestamps carry the story.

Captions/subtitles noted per platform from the interview — burned-in vs
sidecar (`.srt`) is a render-list property, not an afterthought.

## 4. DaVinci Resolve project (MCP-first)

The edit workspace for a video round is a **DaVinci Resolve project** named
`<Client Name> — Video <round-id>` — the Resolve peer of the Figma page other
rounds use.

1. `ToolSearch` for `+resolve` (also try `davinci`). If Resolve MCP tools are
   present: create the project, create bins mirroring `01-Inputs`
   (`Footage`, `Audio`, `Graphics`), import the media from the round folder,
   create one timeline per deliverable named from the spec matrix
   (`<deliverable>-<duration>-<aspect>`), and set render presets to match the
   matrix. Record the project name and timeline list in the brief.
2. **Fallback (until the MCP is wired):** give the user the manual steps:
   *open Resolve → New Project `<Client Name> — Video <round-id>` → create
   bins Footage/Audio/Graphics → import from `A:\Clients\<Client Name>\03-Design\Video\<round-id>\01-Inputs\`
   → one timeline per deliverable from the spec matrix*. Confirm back via
   `AskUserQuestion` that the project exists (there's no URL to paste — the
   project name is the reference).
3. Resolve projects live in Resolve's own database — export a `.drp` project
   backup to `02-Working/` at review milestones so the round folder stays
   self-contained.

> **One-time MCP setup (if step 1 finds no tools):** external scripting needs
> **DaVinci Resolve Studio** — on Studio, install
> [lordhoell/davinci-resolve-mcp](https://github.com/lordhoell/davinci-resolve-mcp)
> (full API, installer configures Claude Code). On the **free** edition, use
> [hiteshK03/davinci-resolve-mcp](https://github.com/hiteshK03/davinci-resolve-mcp)
> (bridge script run inside Resolve's Scripts menu — also the WSL-friendly
> option, since the bridge socket crosses the WSL↔Windows boundary). Either
> lands as a `claude mcp add` / project `.mcp.json` entry on the machine
> where Resolve runs. Until then, step 2's manual flow is the expected path.

## 5. Write the video brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Video/<round-id>/video-brief.md`:

```markdown
# <Client Name> — Video Round <round-id>

- **Created:** <YYYY-MM-DD>
- **Ship date:** <deadline>
- **Resolve project:** <project name or "pending">
- **Round folder:** A:\Clients\<Client Name>\03-Design\Video\<round-id>\
- **Parent:** <campaign/sale/ads round + brief link, or "standalone">

## Purpose & message
<what the videos must do, one message per video, CTA + destination>

## Deliverable spec matrix
| Deliverable | Duration | Aspect | Platform | Captions | Status |
| --- | --- | --- | --- | --- | --- |
| <name> | 30s | 9:16 | TikTok | burned-in | - [ ] |

## Footage & audio
<source per deliverable, what's landed in 01-Inputs vs still missing,
music/VO + licensing>

## Scripts & shot lists
<links to 02-Working/script-*.md and shotlist-*.md; approval status>

## Review & render checklist
- [ ] Footage complete in 01-Inputs
- [ ] Scripts approved
- [ ] Resolve project + timelines set up
- [ ] v1 review cut per deliverable
- [ ] Client feedback round
- [ ] Final renders in 03-Final (named per spec)
- [ ] .drp backup in 02-Working
- [ ] Copied to 04-Deliverables
```

The spec matrix rows each carry a `- [ ]` status — matrix + checklist
together are the round's burn-down.

## 6. Log the round

Append a row to the **Rounds** table in
`.agents/knowledge-base/Scrolls/indexes/video-log.md`:

```markdown
| <Client Name> | <round-id> | <n deliverables> | <YYYY-MM-DD> | <ship date> | <Resolve project or "pending"> | `A:\Clients\<Client Name>\03-Design\Video\<round-id>\` | open |
```

Statuses: `open` → `shipped` (renders delivered, `03-Final` copied to
`04-Deliverables`) → `archived`. Update the row in place as the round moves.

## 7. Report

Summarize: client, purpose, the deliverable spec matrix, footage status
(landed vs missing), script status, Resolve project name (or the manual/MCP
setup handoff), brief path, and the ship date. List anything pending —
missing footage and script approval are the usual blockers — so the round
can be picked up cleanly next session.
