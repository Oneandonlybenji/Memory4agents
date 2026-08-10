---
description: Weekly social refresh for an existing client — carry-over interview, week folder, content calendar, Figma page + weekly log
argument-hint: [client-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting, hallmark), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Run the **weekly social refresh** for an existing client. Optional client
name: **$ARGUMENTS**. Designed to be re-run every week — repeat runs carry
last week's setup forward and only ask what's new.

Deliverables, in order: resolve the client + week → carry-over check →
interview (full or light) → week folder under the client's asset tree → this
week's content calendar in `social-brief.md` → Figma page → a row in the
social log.

## 0. Resolve the client and the week

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Week ID: ISO week from `date +%G-W%V` (e.g. `2026-W27`). If that week's
  folder already exists for this client, ask whether to resume it (continue
  filling its calendar) or stop — never create a duplicate week.

## 1. Carry-over check (what makes this weekly)

Look for the client's most recent previous week:
`ls /mnt/a/Clients/<Client Name>/03-Design/Social/` (week IDs sort
lexicographically). If one exists, read its `social-brief.md` and carry
forward: platforms, per-platform cadence, content pillars, brand/caption
rules, and hashtag sets. Then run the **light interview** (step 2b). If none
exists, run the **full interview** (step 2a).

## 2a. Full interview (first week only)

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Cover:

1. **Platforms & cadence** — Instagram, TikTok, LinkedIn, X, Facebook,
   YouTube Shorts, …; posts per platform per week; best posting days/times if
   the client has them.
2. **Content pillars** — the 3–5 recurring themes (e.g. education, proof/
   testimonials, behind-the-scenes, offers) and roughly how the weekly mix
   splits across them.
3. **Formats** — reels/video, carousels, statics, stories, text posts — per
   platform.
4. **Voice & rules** — caption tone, emoji/hashtag policy, standing hashtag
   sets, must-not-say lines, link/CTA destinations.
5. **This week's focus** — see 2b; ask it in the same run.

## 2b. Light interview (every week)

Only what changes week to week:

1. **This week's focus** — theme, active offer/launch, dates or events to hit.
2. **Changes to the standing setup** — any platform/cadence/pillar tweaks
   (default: same as last week).
3. **Inputs** — new raw material to use (shoot folders, testimonials, wins)
   — copy into `01-Inputs`.
4. **Approval deadline** — when the week's content must be approved/scheduled.

## 3. Create the week folder

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Social/<week-id>"/{01-Inputs,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Inputs` | raw media for the week, testimonials, screenshots, source docs |
| `02-Working` | WIP designs, draft captions, cutdowns |
| `03-Final` | approved posts — named `<day>-<platform>-<format>` per asset |

When the week ships (scheduled/posted), copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Social/<week-id>/`.

## 4. Write the week's brief + content calendar

Write `/mnt/a/Clients/<Client Name>/03-Design/Social/<week-id>/social-brief.md`:

```markdown
# <Client Name> — Social Week <week-id>

- **Created:** <YYYY-MM-DD>
- **Approval deadline:** <date>
- **Figma page:** <url or "pending">
- **Week folder:** A:\Clients\<Client Name>\03-Design\Social\<week-id>\
- **Carried over from:** <previous week-id or "first week — full setup below">

## This week's focus
<theme, offer, dates/events>

## Standing setup
<platforms × cadence, pillars + mix, formats, voice & rules, hashtag sets —
carried forward; note any changes made this week>

## Content calendar
| Day | Platform | Format | Pillar | Concept / hook | Status |
| --- | --- | --- | --- | --- | --- |
| Mon | Instagram | Reel | Education | <hook> | - [ ] |
| ... | | | | | |

## Inputs this week
<what landed in 01-Inputs and what it's for>
```

Build the calendar from cadence × pillars × this week's focus — one row per
planned post, each with a `- [ ]` status so the week has a burn-down. Draft
the concepts/hooks yourself (invoke **`copywriting`** for hooks and captions;
**`hallmark`** for any net-new visual direction) — the calendar should leave
this step ready to design, not a blank grid.

Reel/video rows that need real editing (cutdowns, multi-clip edits, VO —
anything beyond an in-app template) hand off to **`/new-video`**: one child
round can cover the whole week's video rows. Spawn it with this brief as the
parent and note its round ID next to those calendar rows.

## 5. Figma page for the week

Add a page named `Social — <week-id>` to the client's Figma file (roster
row) — same MCP-first / paste-the-link-back flow as `/new-ads` step 3. Lay
working frames out per calendar row when tooling allows. (The creative app's
`/creative/social-posts` surface is preview-stage; the canonical template
library is `/creative/templates`. Reference either only if the user asks.)

## 6. Log the week

Append a row to the **Weeks** table in
`.agents/knowledge-base/Scrolls/indexes/social-refresh-log.md`:

```markdown
| <Client Name> | <week-id> | <YYYY-MM-DD> | <approval deadline> | <n posts> | `A:\Clients\<Client Name>\03-Design\Social\<week-id>\` | open |
```

Statuses: `open` → `shipped` (approved + scheduled/posted; `03-Final` copied
to `04-Deliverables`) → `archived`. Update the row in place.

## 7. Report

Summarize: client, week ID, what was carried over vs changed, the content
calendar (or its shape + count), Figma page, brief path, and the approval
deadline. List pending items. If the user wants this to recur without asking,
suggest pairing it with `/schedule` (weekly) — the carry-over logic makes
repeat runs cheap.
