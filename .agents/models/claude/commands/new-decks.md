---
description: Deck creative refresh for an existing client — refresh interview, dated round folder, Figma/pptx workspace, deck brief + round log
argument-hint: [client-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting, hallmark, pptx, pdf), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Run a **deck creative refresh round** for an existing client — sales decks,
pitch decks, investor updates, webinar decks, report decks. Optional client
name: **$ARGUMENTS**.

Deliverables, in order: resolve the client → refresh interview → dated round
folder under the client's asset tree → design workspace (Figma and/or direct
`.pptx`) → `deck-brief.md` → a row in the deck-refresh log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Round ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug is
  a short lowercase-kebab name for the round (e.g. `sales-deck-v2`,
  `investor-q3`).

## 1. Refresh interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given. Cover:

1. **Round name & why now** — short slug; what's driving the refresh (rebrand,
   new offer/pricing, stale narrative, new audience, recurring update).
2. **Deck types & count** — sales/pitch, investor, webinar, report/QBR, …;
   how many decks and roughly how many slides each. Each deck becomes a
   checklist block in the brief.
3. **Audience & delivery format** — who it's presented to and what ships:
   PDF export, editable `.pptx`, Google Slides, or a Figma presentation link.
   The format decides the workspace in step 3.
4. **Narrative & content** — the core story/argument, must-have slides
   (problem, offer, proof, pricing, team, …), data/proof points to include,
   and the closing CTA.
5. **References & deadline** — the current/old deck (path or link — copy into
   `01-Inputs`), decks or styles they like, and the presentation/ship date.

## 2. Create the round folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Decks/<round-id>"/{01-Inputs,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Inputs` | the old deck, brand assets, data/charts, references for this round |
| `02-Working` | outlines, WIP exports, review copies |
| `03-Final` | approved decks — one subfolder per deck (PDF/PPTX/links) |

When the round ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Decks/<round-id>/`.

If the user pointed at the current deck or data sources, copy them into
`01-Inputs` now so the round is self-contained.

## 3. Design workspace (pick by delivery format)

- **Figma-designed decks** (PDF export or Figma presentation link): add a
  page named `Decks — <round-id>` to the client's Figma file (roster row) —
  same MCP-first / paste-the-link-back flow as `/new-ads` step 3. Slide
  frames at 1920×1080 (16:9) unless the client specifies otherwise.
- **Editable `.pptx` deliverable:** build it directly with the **`pptx`**
  skill — outline first in `02-Working/outline.md`, then generate the deck
  into `02-Working/`, iterate, and drop the approved copy in `03-Final`.
  Use the client's brand colors/fonts from `01-Brand`.
- **Google Slides:** external — the user creates the doc; record the link in
  the brief and log, treat it like the Figma paste-back.
- Either way, write the slide outline (narrative → one line per slide) into
  the brief before designing; get the outline approved before visual work.
- Optional: the creative app has a deck-management surface at
  `/creative/decks` (preview-stage) — register the deck there only if the
  user asks; it is not the production tool.

For narrative, headlines, and slide copy, invoke the **`copywriting`** skill;
for a net-new visual direction, **`hallmark`**; for polished PDF handoffs,
**`pdf`**.

## 4. Write the deck brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Decks/<round-id>/deck-brief.md`:

```markdown
# <Client Name> — Deck Refresh <round-id>

- **Created:** <YYYY-MM-DD>
- **Ship date:** <deadline>
- **Delivery format:** <PDF | PPTX | Google Slides | Figma link>
- **Figma page:** <url | "n/a — pptx-direct">
- **Round folder:** A:\Clients\<Client Name>\03-Design\Decks\<round-id>\

## Why this round
<rebrand / new offer / stale narrative / new audience / recurring>

## Audience
<who sees it, setting (live pitch, async send, webinar)>

## Narrative
<the core story in 3–5 sentences>

## Slide outline — <deck name> (~<n> slides)
1. <slide title — one-line purpose>
2. ...

## Data & proof points
<metrics, case studies, testimonials to include — sources in 01-Inputs>

## References
<old deck (in 01-Inputs), style references>

## Deliverable checklist
- [ ] <deck name> — outline approved
- [ ] <deck name> — designed
- [ ] <deck name> — exported to 03-Final (<format>)
- [ ] ...
```

Repeat the outline section and the three checklist rows per deck so the round
has a real burn-down.

## 5. Log the round

Append a row to the **Rounds** table in
`.agents/knowledge-base/Scrolls/indexes/deck-refresh-log.md`:

```markdown
| <Client Name> | <round-id> | <YYYY-MM-DD> | <ship date> | <format> | `A:\Clients\<Client Name>\03-Design\Decks\<round-id>\` | open |
```

Statuses: `open` → `shipped` (delivered; `03-Final` copied to
`04-Deliverables`) → `archived`. Update the row in place as the round moves.

## 6. Report

Summarize: client, round folder path, workspace (Figma page URL / pptx path /
Slides link), brief path, the deliverable checklist, and the ship date. List
anything pending so the round can be picked up cleanly next session.
