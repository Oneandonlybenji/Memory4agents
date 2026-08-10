---
description: Define a new client product — product interview, market validation research, product spec + MVP scope, product folder, Figma page, product brief + log
argument-hint: [client-name] [product-idea]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, WebSearch, WebFetch, Skill(copywriting, deep-research), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Define a **new product** for an existing client — the thing itself (what it
is, who it's for, why it wins, what v1 contains), upstream of `/new-offer`
which packages and prices it. Optional client name and/or product idea:
**$ARGUMENTS**.

Deliverables, in order: resolve the client → product interview → market
validation research (`research.md`) → product folder under the client's asset
tree → product spec + MVP scope → a **new page in the client's Figma file**
carrying the research + spec → `product-brief.md` → a row in the product log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client` — this command defines a
  product for onboarded clients, it does not onboard.
- Product ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug
  is a short lowercase-kebab name for the product (from the interview; e.g.
  `estimator-app`, `onboarding-course`, `maintenance-kit`).

## 1. Product interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given in `$ARGUMENTS` or the conversation. Cover:

1. **The idea & the job** — what the product is (as far as it's known) and
   the job the buyer hires it for, in the buyer's words. Push past the
   feature to the outcome ("stop losing bids to slow quotes", not "an app").
2. **Type & delivery** — digital (SaaS/app, course, template pack, community)
   vs physical vs productized service; how it gets built and delivered, and
   who maintains it after launch.
3. **Buyer & today's alternative** — who buys, what they use today
   (competitor, spreadsheet, nothing), and why they'd switch.
4. **Client's unfair advantage** — audience, data, distribution, expertise,
   or brand the client already has that makes *them* the right ones to ship
   this. If there's none, flag it — that's a validation risk, not a detail.
5. **Constraints & deadline** — build budget, who builds it (client, us, a
   vendor), regulatory/platform constraints, and the target launch window.

## 2. Market validation research

Validate demand before speccing. Fan out `WebSearch`/`WebFetch` across:

- **Demand signals** — search/interest evidence for the job to be done
  (query patterns, forum threads asking for exactly this, waitlists or
  crowdfunded lookalikes). Capture verbatim asks; they feed positioning.
- **Competitive landscape** — 3–5 closest alternatives: what they do, what
  they charge, their strongest complaint themes (reviews, comparison posts).
  Note whether the space is crowded-and-validated or empty-and-unproven —
  both are findings.
- **Switching friction** — what locks buyers into today's alternative
  (contracts, data, habit) and what has made switchers move.
- **Market sizing sanity check** — rough top-down numbers with sources; an
  order-of-magnitude gut-check, not a TAM slide.

If the user asks for a deeper pass (or the category is contested/regulated),
invoke the **`deep-research`** skill with the validation question instead of
hand-rolling the fan-out.

Write the findings to
`/mnt/a/Clients/<Client Name>/03-Design/Products/<product-id>/01-Research/research.md`
(create the folder tree in step 3 first if needed) with sections: **Job to be
done**, **Demand signals** (quoted, with URLs), **Competitive landscape**
(what / price / top complaints table with URLs), **Switching friction**,
**Verdict** — a plain go / go-with-changes / don't-build call with the
reasoning. Every claim from the web keeps its source URL.

If the verdict is **don't-build**, stop after writing the research and the
brief (steps 6–8 still run, checklist reduced to the research rows) and give
the user the reasoning — a validated "no" is a deliverable.

## 3. Create the product folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Products/<product-id>"/{01-Research,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Research` | `research.md`, competitor captures, demand evidence |
| `02-Working` | product spec drafts, MVP scope iterations, Figma exports in progress |
| `03-Final` | the approved product spec + launch-ready assets |

When the product definition ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Products/<product-id>/` —
deliverables stay the client-facing lane.

## 4. Product spec + MVP scope

Draft `02-Working/product-spec.md` from the interview + research:

1. **One-liner** — for <buyer> who <job>, <product name> is a <type> that
   <outcome>, unlike <today's alternative>.
2. **Core features** — the 3–7 capabilities that deliver the job; each maps
   to a demand signal or complaint from the research (cite which).
3. **MVP line** — split the feature list into **v1 (must ship)** vs **later**;
   v1 is the smallest set that lets a real buyer complete the job once.
4. **Non-goals** — what this product deliberately won't do, so scope
   conversations have a written anchor.
5. **Success measure** — the one number that says v1 worked (activations,
   completed jobs, pre-orders), and the timeframe to read it.
6. **Working name** — invoke the **`copywriting`** skill for the name and
   one-liner wording.

Pricing, guarantee, and packaging are **not** specced here — when the product
is validated and defined, hand off to `/new-offer` to make it sellable.

## 5. New page in the client's Figma file

The product lives in the client's design file (the **Figma file** column of
the roster row) on a **new page** named `Product — <product-id>`.

1. `ToolSearch` for `+figma`. If only `authenticate` tools are present, ask
   the user to run `/mcp` and authenticate "claude.ai Figma", then re-run
   `ToolSearch`.
2. If the tools can create a page and add content in the client's file:
   create the page, then place **two text frames** — the research summary
   (demand signals, competitor table, verdict) and the product spec
   (one-liner, v1 feature list, non-goals, success measure) — so design and
   client review start with the thinking on the canvas. Record the page URL
   (the `?node-id=` link).
3. **Fallback (expected case):** give the user the client's Figma file link
   with the steps: *open the file → add a page named
   `Product — <product-id>` → paste in `research.md` + `product-spec.md`
   (paths given) → copy the page link*. Ask for the URL back via
   `AskUserQuestion`.
4. If the roster row has no Figma file at all, fall back to the clients
   project (URL at the top of the clients index) and have the user create the
   client file first — then update the roster row.

## 6. Write the product brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Products/<product-id>/product-brief.md`:

```markdown
# <Client Name> — Product <product-id>

- **Created:** <YYYY-MM-DD>
- **Launch window:** <target>
- **Figma page:** <url or "pending">
- **Product folder:** A:\Clients\<Client Name>\03-Design\Products\<product-id>\
- **Verdict:** <go / go-with-changes / don't-build>

## One-liner
<for <buyer> who <job>, <name> is a <type> that <outcome>, unlike <alternative>>

## Buyer & job to be done
<who buys, the job in their words, today's alternative, why they'd switch>

## Research summary
<verdict reasoning + 3–5 key findings; full detail in 01-Research/research.md>

## v1 scope
<must-ship features; non-goals; success measure + timeframe>

## Build & constraints
<who builds it, budget, platform/regulatory constraints, unfair advantage>

## Deliverable checklist
- [ ] Research + verdict on Figma page
- [ ] Product spec approved by client
- [ ] v1 scope frozen
- [ ] Design/prototype in Figma
- [ ] Final spec in 03-Final
- [ ] Copied to 04-Deliverables
- [ ] Handed off to /new-offer for packaging & pricing
```

Adjust the checklist to the product type (a SaaS/app adds build-lane rows; a
course adds curriculum/recording rows; a don't-build verdict keeps only the
research rows).

## 7. Log the product

Append a row to the **Products** table in
`.agents/knowledge-base/Scrolls/indexes/product-log.md`:

```markdown
| <Client Name> | <product-id> | <type> | <verdict> | <YYYY-MM-DD> | <launch window> | [Figma](<url>) | `A:\Clients\<Client Name>\03-Design\Products\<product-id>\` | open |
```

Statuses: `open` → `shipped` (spec approved + final assets in
`04-Deliverables`, or a delivered don't-build verdict) → `archived`. Update
the row in place as the product moves.

## 8. Report

Summarize: client, the one-liner, the verdict with its reasoning, research
highlights, v1 scope, product folder path, Figma page URL, brief path, the
deliverable checklist, and the launch window. List anything pending (client
approval, Figma page, the `/new-offer` handoff) so the product can be picked
up cleanly next session.
