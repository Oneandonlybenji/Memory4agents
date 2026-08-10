---
description: Run a time-boxed sale/promo for an existing client — sale interview, promo research, mechanics + promo calendar, sale folder, Figma page, sale brief + log
argument-hint: [client-name] [sale-idea]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, WebSearch, WebFetch, Skill(copywriting, deep-research), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Plan a **time-boxed sale or promotion** for an existing client — a campaign
with a start, an end, and a reason-why, run on top of something the client
already sells. Optional client name and/or sale idea: **$ARGUMENTS**.

This is not `/new-offer` (the evergreen package itself) and not `/new-ads`
(one creative round) — a sale wraps an existing offer in mechanics, a
deadline, and a promo calendar, and may spawn ad/email rounds as children.

Deliverables, in order: resolve the client → sale interview → promo research
(`research.md`) → sale folder under the client's asset tree → sale mechanics
+ promo calendar → a **new page in the client's Figma file** carrying the
plan → `sale-brief.md` → a row in the sale log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- If the thing being discounted has an offer brief (check
  `.agents/knowledge-base/Scrolls/indexes/offer-log.md` and
  `03-Design/Offers/*/offer-brief.md`), read it — its price floor and
  guarantee are constraints the sale must respect.
- Sale ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug is
  a short lowercase-kebab name for the sale (from the interview; e.g.
  `black-friday`, `spring-tuneup`, `founders-close`).

## 1. Sale interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given in `$ARGUMENTS` or the conversation. Cover:

1. **What's on sale & why now** — the offer/product being promoted, and the
   true reason-why for the sale (season, capacity gap, launch anniversary,
   inventory, cash goal). A sale without a reason reads as desperation —
   push for the honest one.
2. **The deal** — discount, bonus stack, extended guarantee, payment plan, or
   bundle; and the margin floor it must respect (from the offer brief or the
   interview). Bonuses usually beat discounts — surface that choice.
3. **Dates & deadline mechanics** — start/end dates, whether the deadline is
   hard (price goes up, bonus disappears, doors close) and what enforces it.
   No fake countdowns.
4. **Channels & list** — where it runs (email list + size, social, ads,
   site banner, SMS) and roughly how many people will see it.
5. **Goal** — the number that defines success (revenue, units, bookings) and
   any capacity ceiling that caps it.

## 2. Promo research

Ground the sale in what buyers in this market are used to seeing. Fan out
`WebSearch`/`WebFetch` across:

- **Competitor promos** — what nearby competitors have run recently or run
  seasonally: deal structure, depth, framing, deadline mechanics. Capture
  wording and URLs.
- **Discount norms** — typical promo depth for this category, so the deal is
  compelling without torching price integrity or margin.
- **Timing** — seasonal demand patterns and calendar collisions (holidays,
  industry events, competing sale seasons) around the chosen dates.
- **Angle language** — how buyers talk about waiting for deals in this
  category (reviews, forums); feeds the hook and the last-call framing.

If the user asks for a deeper pass, invoke the **`deep-research`** skill with
the promo question instead of hand-rolling the fan-out.

Write the findings to
`/mnt/a/Clients/<Client Name>/03-Design/Sales/<sale-id>/01-Research/research.md`
(create the folder tree in step 3 first if needed) with sections: **Competitor
promos** (deal / depth / framing table with URLs), **Discount norms**,
**Timing check**, **Angle language** (quoted), **Recommendation** — deal
structure + depth + framing this sale should use. Every claim from the web
keeps its source URL.

## 3. Create the sale folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Sales/<sale-id>"/{01-Research,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Research` | `research.md`, competitor promo captures |
| `02-Working` | mechanics drafts, promo calendar iterations, WIP creative |
| `03-Final` | approved sale assets per channel, final calendar |

When the sale ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Sales/<sale-id>/` —
deliverables stay the client-facing lane.

## 4. Sale mechanics + promo calendar

Draft `02-Working/sale-plan.md` from the interview + research:

1. **The deal, stated plainly** — what the buyer gets, what it normally
   costs, what it costs during the sale, and the reason-why. Sanity-check
   against the margin floor and any capacity ceiling; if the math breaks,
   surface it via `AskUserQuestion` rather than shipping a loss-maker.
2. **Deadline mechanics** — exactly what changes at the deadline and what
   enforces it. Only true scarcity/urgency; if nothing real enforces the
   deadline, redesign the deal until something does.
3. **Promo calendar** — dated sends/posts from announce to close. Default
   arc: tease (optional) → announce → value/proof touch → objection touch →
   48-hour warning → last-call day (morning + final hours). Map each touch
   to its channel; weight toward the final 48 hours, where most sales land.
4. **Channel asset matrix** — per channel: what needs making (emails, ad
   sizes, social posts, site banner, SMS), how many, and who makes it. These
   rows become the deliverable checklist. For the creative itself, hand off
   to `/new-ads` (ad round), `/new-email` (email round), or `/new-video`
   (video cutdowns/promos) as children of this sale rather than duplicating
   their lanes here.
5. **Projection sanity check** — audience size × plausible conversion vs the
   goal from the interview. If the list can't mathematically hit the goal,
   say so now, not after the sale.

Invoke the **`copywriting`** skill for the sale name, hook, and the
announce/last-call subject lines and headlines.

## 5. New page in the client's Figma file

The sale lives in the client's design file (the **Figma file** column of the
roster row) on a **new page** named `Sale — <sale-id>`.

1. `ToolSearch` for `+figma`. If only `authenticate` tools are present, ask
   the user to run `/mcp` and authenticate "claude.ai Figma", then re-run
   `ToolSearch`.
2. If the tools can create a page and add content in the client's file:
   create the page, then place **two text frames** — the research summary
   (competitor promo table, recommendation) and the sale plan (deal,
   deadline mechanics, promo calendar, asset matrix) — so creative work
   starts with the plan on the canvas. Record the page URL (the `?node-id=`
   link).
3. **Fallback (expected case):** give the user the client's Figma file link
   with the steps: *open the file → add a page named `Sale — <sale-id>` →
   paste in `research.md` + `sale-plan.md` (paths given) → copy the page
   link*. Ask for the URL back via `AskUserQuestion`.
4. If the roster row has no Figma file at all, fall back to the clients
   project (URL at the top of the clients index) and have the user create
   the client file first — then update the roster row.

## 6. Write the sale brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Sales/<sale-id>/sale-brief.md`:

```markdown
# <Client Name> — Sale <sale-id>

- **Created:** <YYYY-MM-DD>
- **Runs:** <start date> → <end date>
- **Figma page:** <url or "pending">
- **Sale folder:** A:\Clients\<Client Name>\03-Design\Sales\<sale-id>\
- **Promotes:** <offer/product + link to its brief if one exists>

## The deal
<what the buyer gets, normal vs sale price, the reason-why>

## Deadline mechanics
<what changes at close, what enforces it>

## Goal & projection
<goal number, audience size × conversion sanity check, capacity ceiling>

## Research summary
<recommendation + 3–5 key findings; full detail in 01-Research/research.md>

## Promo calendar
<dated touch list: date — channel — touch — status>

## Deliverable checklist
- [ ] Plan + research on Figma page
- [ ] Deal + dates approved by client
- [ ] <channel> assets × <n>  (one row per channel-asset group)
- [ ] Announce touch shipped
- [ ] Last-call touches shipped
- [ ] Results logged (vs goal)
- [ ] Copied to 04-Deliverables
```

Build the asset rows from the channel asset matrix — one `- [ ]` per
channel-asset group so the sale has a burn-down. Keep the **Results logged**
row: a sale isn't archived until actuals are written next to the goal.

## 7. Log the sale

Append a row to the **Sales** table in
`.agents/knowledge-base/Scrolls/indexes/sale-log.md`:

```markdown
| <Client Name> | <sale-id> | <deal> | <start> → <end> | <goal> | [Figma](<url>) | `A:\Clients\<Client Name>\03-Design\Sales\<sale-id>\` | open |
```

Statuses: `open` (planning) → `live` (running) → `shipped` (closed, results
logged in the brief, `03-Final` copied to `04-Deliverables`) → `archived`.
Update the row in place as the sale moves.

## 8. Report

Summarize: client, the deal in one sentence (what + depth + reason-why +
dates), the goal and whether the projection supports it, research highlights,
sale folder path, Figma page URL, brief path, the promo calendar, and the
deliverable checklist. List anything pending (client approval on the deal,
Figma page, child `/new-ads` / `/new-email` rounds to spawn) so the sale can
be picked up cleanly next session.
