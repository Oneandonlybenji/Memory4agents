---
description: Design a client offer — offer interview, market/pricing research, value stack + guarantee, offer folder, Figma page, offer brief + log
argument-hint: [client-name] [offer-idea]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, WebSearch, WebFetch, Skill(copywriting, deep-research), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Design a **sellable offer** for an existing client — the packaged thing they
sell (core service/product + pricing + guarantee + bonuses + name), not an ad
or a magnet. Optional client name and/or offer idea: **$ARGUMENTS**.

Deliverables, in order: resolve the client → offer interview → market &
pricing research (`research.md`) → offer folder under the client's asset tree
→ the offer itself (value stack, pricing, guarantee, name) → a **new page in
the client's Figma file** carrying the offer one-pager → `offer-brief.md` → a
row in the offer log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client` — this command designs an
  offer for onboarded clients, it does not onboard.
- Offer ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug is
  a short lowercase-kebab name for the offer (from the interview; e.g.
  `roof-tuneup-499`, `done-for-you-books`, `founders-tier`).

## 1. Offer interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given in `$ARGUMENTS` or the conversation. Cover:

1. **Core thing & dream outcome** — what the client actually delivers, and
   the result the buyer is really paying for, stated as the buyer would say
   it ("phone rings with booked jobs", not "SEO services").
2. **Buyer & current state** — who buys (role, industry, budget authority),
   what they do today instead (competitor, DIY, nothing), and the #1
   objection heard in sales conversations.
3. **Economics** — the client's cost to deliver, current price (if any),
   floor price, and capacity limits (how many can they fulfill per month).
4. **Proof & risk** — results/testimonials/case studies on hand, and how much
   risk the client can genuinely absorb (refund, redo, pay-on-results) — a
   guarantee they can't honor is off the table.
5. **Levers & deadline** — anything already decided (price point, bundle
   contents, deadline for launching the offer) and where the offer will be
   sold (sales call, landing page, proposal doc).

## 2. Market & pricing research

Ground the offer in what the market already sees. Fan out
`WebSearch`/`WebFetch` across:

- **Competing offers** — 3–5 direct competitors: what's in their package, at
  what price, with what guarantee. Capture exact package/pricing-page
  wording and URLs.
- **Price anchors** — going-rate ranges for this service/market (directories,
  marketplaces, "how much does X cost" content) so the price lands with
  intent, not by copying.
- **Objection language** — how buyers describe hesitation and disappointment
  (reviews of competitors, forum threads). Each recurring objection becomes a
  guarantee, bonus, or FAQ line.
- **Differentiation room** — what nobody in the comp set promises or
  guarantees; that gap is where this offer positions.

If the user asks for a deeper pass (or the market is opaque/contested),
invoke the **`deep-research`** skill with the market question instead of
hand-rolling the fan-out.

Write the findings to
`/mnt/a/Clients/<Client Name>/03-Design/Offers/<offer-id>/01-Research/research.md`
(create the folder tree in step 3 first if needed) with sections: **Market
snapshot**, **Competitor offers** (package / price / guarantee table with
URLs), **Price anchors**, **Objection language** (quoted), **Positioning
gap**. Every claim from the web keeps its source URL.

## 3. Create the offer folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Offers/<offer-id>"/{01-Research,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Research` | `research.md`, competitor pricing captures |
| `02-Working` | offer drafts, value-stack iterations, Figma exports in progress |
| `03-Final` | the approved offer one-pager / pricing page copy / proposal insert |

When the offer ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Offers/<offer-id>/` —
deliverables stay the client-facing lane.

## 4. Construct the offer

Build the offer from the interview + research, and pressure-test it against
the **value equation**: dream outcome × perceived likelihood, over time delay
× effort. Draft in `02-Working/offer-draft.md`:

1. **Value stack** — the core deliverable plus 2–5 components that each kill
   a researched objection (name each component, state what it's worth alone).
2. **Pricing** — the price, its structure (one-time / retainer / tiered), and
   why it holds against the researched anchors. Respect the client's floor
   and capacity from the interview.
3. **Guarantee** — the strongest risk-reversal the client can actually honor
   (from interview Q4), phrased as a promise, with its trigger conditions.
4. **Scarcity/urgency** — only what's true (capacity limit, cohort date,
   founding price); never invent one.
5. **Name** — a name that says outcome + timeframe/container (e.g. "90-Day
   Booked-Solid System"). Invoke the **`copywriting`** skill for the name and
   the one-pager copy (headline, stack bullets, guarantee wording, CTA).

If the economics don't survive the pressure-test (price floor above market
anchor, guarantee the client can't fund), surface the conflict to the user
via `AskUserQuestion` rather than papering over it — a broken offer isn't a
deliverable.

## 5. New page in the client's Figma file

The offer lives in the client's design file (the **Figma file** column of the
roster row) on a **new page** named `Offer — <offer-id>`.

1. `ToolSearch` for `+figma`. If only `authenticate` tools are present, ask
   the user to run `/mcp` and authenticate "claude.ai Figma", then re-run
   `ToolSearch`.
2. If the tools can create a page and add content in the client's file:
   create the page, then place **two text frames** — the research summary
   (competitor table, price anchors, positioning gap) and the offer one-pager
   (name, value stack, price, guarantee, CTA) — so design starts with the
   thinking on the canvas. Record the page URL (the `?node-id=` link).
3. **Fallback (expected case):** give the user the client's Figma file link
   with the steps: *open the file → add a page named `Offer — <offer-id>` →
   paste in `research.md` + `offer-draft.md` (paths given) → copy the page
   link*. Ask for the URL back via `AskUserQuestion`.
4. If the roster row has no Figma file at all, fall back to the clients
   project (URL at the top of the clients index) and have the user create the
   client file first — then update the roster row.

## 6. Write the offer brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Offers/<offer-id>/offer-brief.md`:

```markdown
# <Client Name> — Offer <offer-id>

- **Created:** <YYYY-MM-DD>
- **Launch date:** <deadline>
- **Figma page:** <url or "pending">
- **Offer folder:** A:\Clients\<Client Name>\03-Design\Offers\<offer-id>\

## The offer
<name — one-sentence pitch>

## Buyer & dream outcome
<who buys, the outcome in their words, current alternative>

## Value stack
<component — what it does — standalone worth, one line each>

## Pricing
<price + structure, floor, capacity limit, anchor rationale>

## Guarantee
<the promise + trigger conditions>

## Research summary
<positioning gap + 3–5 key findings; full detail in 01-Research/research.md>

## Deliverable checklist
- [ ] Research on Figma page
- [ ] Value stack + pricing approved by client
- [ ] Guarantee wording approved by client
- [ ] One-pager designed in Figma
- [ ] Final copy/asset in 03-Final
- [ ] Copied to 04-Deliverables
```

Adjust the checklist to where the offer sells (a landing page adds page-build
rows; a sales-call offer adds a proposal-insert row).

## 7. Log the offer

Append a row to the **Offers** table in
`.agents/knowledge-base/Scrolls/indexes/offer-log.md`:

```markdown
| <Client Name> | <offer-id> | <price> | <YYYY-MM-DD> | <launch date> | [Figma](<url>) | `A:\Clients\<Client Name>\03-Design\Offers\<offer-id>\` | open |
```

Statuses: `open` → `shipped` (offer approved + final assets in
`04-Deliverables`) → `archived`. Update the row in place as the offer moves.

## 8. Report

Summarize: client, the offer in one sentence (name + price + guarantee),
research highlights, offer folder path, Figma page URL, brief path, the
deliverable checklist, and the launch date. List anything pending (client
approval on price/guarantee, Figma page) so the offer can be picked up
cleanly next session.
