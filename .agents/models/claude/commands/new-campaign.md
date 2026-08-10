---
description: Cross-channel campaign for an existing client — goal/offer/timeline interview, channel plan that composes the round commands, campaign folder, Figma page, campaign brief + log
argument-hint: [client-name] [campaign-idea]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting, hallmark), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Plan a **cross-channel campaign** for an existing client — one goal, one
offer, one timeframe, coordinated across channels. Optional client name
and/or campaign idea: **$ARGUMENTS**.

This is the orchestration layer of the client-ops family: the campaign
defines the goal, message, and timeline, then **composes the round commands**
(`/new-ads`, `/new-email`, `/new-social`, `/new-decks`, `/new-leadmag`,
`/new-video`) as its channel executions. The campaign brief is where those rounds are
coordinated; each round still gets its own folder, brief, and log row.

Deliverables, in order: resolve the client → campaign interview → campaign
folder → channel plan (+ kick off channel rounds) → Figma page →
`campaign-brief.md` → a row in the campaign log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Campaign ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the
  slug names the campaign (e.g. `summer-launch`, `black-friday`,
  `webinar-funnel`).

## 1. Campaign interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given. Cover:

1. **Goal & KPI** — what the campaign must achieve, as one number (leads,
   bookings, sales, registrations) and the target; what kind of campaign
   (launch, promo, lead-gen, webinar/event, reactivation).
2. **Offer & message** — what's being promoted (if it came from
   `/new-offer`, pull the offer brief from
   `A:\Clients\<Client Name>\`'s offer folder and reference it instead of
   re-asking), the core angle/hook, and the destination (landing page, form,
   booking link).
3. **Channels & budget** — which channels run (paid ads, email, organic
   social, deck/webinar, lead magnet, video), any paid budget and who owns
   spend. Video can be a channel of its own (VSL, YouTube) or feed the
   others (ad cutdowns, reels) — either way it's a `/new-video` round.
4. **Timeline** — launch date, end date, and the phases (tease → launch →
   push → close is the default; adjust to the answers).
5. **Audience** — who it targets, which list/segment for email, any
   exclusions.

## 2. Create the campaign folder

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Campaigns/<campaign-id>"/{01-Inputs,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Inputs` | offer brief, key visual sources, audience/list exports |
| `02-Working` | the campaign key visual + shared assets in progress |
| `03-Final` | approved campaign-level assets (key visual, master copy doc) |

Channel deliverables do **not** live here — they live in each round's own
folder (`03-Design/Ads/…`, `03-Design/Emails/…`, …). This folder holds only
what's shared across channels.

## 3. Build the channel plan (compose the round commands)

For each channel from the interview, decide the round(s) it needs and build
the channel plan table:

| Channel | Round command | Round ID | Ship date | Status |
| --- | --- | --- | --- | --- |
| Paid ads | `/new-ads` | *(filled when run)* | <date> | to-run |
| Email | `/new-email` | … | <date> | to-run |
| Organic social | `/new-social` | (campaign rows in the week's calendar) | <dates> | to-run |
| Lead magnet | `/new-leadmag` | … | <date> | to-run |
| Webinar deck | `/new-decks` | … | <date> | to-run |
| Video | `/new-video` | … | <date> | to-run |

Then ask the user: **kick off which rounds now?** For each chosen channel,
execute that command's flow now (its interview can be short — the campaign
brief already answers offer/angle/audience/deadline; pass those through
instead of re-asking), then write the resulting round ID back into this
table. Rounds not kicked off stay `to-run` with the command to run and the
context to hand it.

For organic social, don't create a separate round — the campaign injects
rows into the relevant weeks' `/new-social` calendars; note the target weeks.

## 4. Figma page for the campaign

Add a page named `Campaign — <campaign-id>` to the client's Figma file
(roster row) — same MCP-first / paste-the-link-back flow as `/new-ads`
step 3. This page carries the campaign key visual and shared concept the
channel rounds derive from.

## 5. Write the campaign brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Campaigns/<campaign-id>/campaign-brief.md`:

```markdown
# <Client Name> — Campaign <campaign-id>

- **Created:** <YYYY-MM-DD>
- **Runs:** <launch date> → <end date>
- **Goal / KPI:** <one number + target>
- **Offer:** <what's promoted; link to offer brief if from /new-offer>
- **Figma page:** <url or "pending">
- **Campaign folder:** A:\Clients\<Client Name>\03-Design\Campaigns\<campaign-id>\

## Message
<core angle/hook, destination URL, must-say / must-not-say>

## Audience
<targets, email list/segment, exclusions>

## Timeline
| Phase | Dates | What happens |
| --- | --- | --- |
| Tease | … | … |
| Launch | … | … |

## Channel plan
<the table from step 3 — round IDs filled in as rounds kick off>

## Budget
<paid budget, who owns spend | "organic only">

## Campaign checklist
- [ ] Key visual approved (Figma page)
- [ ] <channel> round shipped (per channel-plan row)
- [ ] All channels live on launch date
- [ ] Wrap-up: results vs KPI recorded below

## Wrap-up (fill at campaign end)
<result vs KPI, what worked, what to keep/change next campaign>
```

For the angle/hook options, invoke **`copywriting`**; for the key-visual
direction, **`hallmark`**.

## 6. Log the campaign

Append a row to the **Campaigns** table in
`.agents/knowledge-base/Scrolls/indexes/campaign-log.md`:

```markdown
| <Client Name> | <campaign-id> | <YYYY-MM-DD> | <launch> → <end> | <goal/KPI> | <channels> | `A:\Clients\<Client Name>\03-Design\Campaigns\<campaign-id>\` | planned |
```

Statuses: `planned` → `live` (launch date hit, channels shipped) →
`wrapped` (wrap-up section filled). Update the row in place.

## 7. Report

Summarize: client, campaign, goal/KPI, timeline, the channel plan table with
which rounds were kicked off now vs left `to-run` (and exactly which command
+ context runs each), Figma page, brief path. The `to-run` list is the
handoff — make it executable verbatim next session.
