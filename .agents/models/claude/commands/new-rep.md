---
description: Attach the sales rep who sold the deal to the account — deal/promises interview, sale-to-delivery handoff note, promise-vs-SOW check, attribution + shared team log
argument-hint: [client-name] [rep-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch
---

Attach the **sales rep who sold the deal** to a client account: record
attribution, capture what was actually promised during the sale, and check
those promises against what delivery is signed up for. Optional client and/or
rep name: **$ARGUMENTS**.

Where it sits (our-side people all share the **team log**): `/new-am` owns
the account, `/new-teammember` delivers on it, `/new-rep` **sold it** —
attribution plus the sale-to-delivery handoff. Run it right after
`/new-client` (or after any new `/new-service` deal the rep closed).

Deliverables, in order: resolve the client → deal interview → sale-handoff
note (promises made, in writing) → **promise-vs-SOW check** → record updates
→ a row in the team log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Slug: lowercase-kebab of the rep's name.
- Check `.agents/knowledge-base/Scrolls/indexes/team-log.md` — if the rep
  already has a row for this client, update it; if they sold an *additional*
  deal (new service), extend their row's `Owns` and add the new deal to their
  existing handoff note instead of creating a second file.

## 1. Deal interview

Use `AskUserQuestion` (one round usually). Skip anything already given. Cover:

1. **Who** — rep name, email.
2. **The deal** — what was sold (which service/offer — match it to the
   `00-Brief/Services/<service-id>/` engagement or the client's initial
   scope), close date, price/terms as the rep understood them.
3. **What was promised** — expectations set during the sale that delivery
   must honor: timelines quoted, results implied, discounts or extras thrown
   in, "we can also do X" moments. Push here — the unwritten sales promise is
   the #1 source of delivery conflict; "none" is an acceptable answer but ask
   twice.
4. **Ongoing role** — hands-off after close, or involved in renewal/upsell?
   Commission/attribution notes (plain attribution is enough; this is not a
   compensation system).

## 2. Write the sale-handoff note

Write `/mnt/a/Clients/<Client Name>/00-Brief/Team/<slug>-sale-handoff.md`:

```markdown
# <Client Name> — Sale Handoff (<Rep Name>)

- **Prepared:** <YYYY-MM-DD> · **Closed:** <date> · **Rep:** <name>
- **Deal:** <what was sold> · **Terms as sold:** <price/term>
- **Ongoing role:** <hands-off | renewal/upsell involved> · **Attribution:** <note>

## Promises made in the sale
<each expectation set, one line each, with any date attached — "none beyond
the SOW" if genuinely clean>

## Promise vs SOW check
<see step 3 — each promise marked ✓ covered / ✗ NOT in SOW>

## Deal context worth keeping
<why they bought, who else they considered, objections that almost killed it
— useful for renewal conversations>
```

## 3. Promise-vs-SOW check (the point of this command)

Read the matching `00-Brief/Services/*/sow.md` (or `client-brief.md` scope if
no SOW yet) and check every promise from the interview against it:

- **✓ covered** — the SOW's deliverables/terms include it.
- **✗ NOT in SOW** — promised but not signed up for. For each: flag it in
  the report, add it to the SOW's out-of-scope/notes or deliverables (user's
  call — ask), and if an AM handoff pack exists
  (`00-Brief/Team/*-am-handoff.md`), append it to its **Open commitments &
  risks** section so the account owner sees it.
- Also check the reverse where cheap: terms the rep quoted vs terms the SOW
  carries (price, term length) — a mismatch there is urgent, surface it
  first.

## 4. Update the records

- `00-Brief/client-brief.md` — **Our team** section: add the rep with
  `(sold the deal — <deal>, <close date>)`.
- The matching `00-Brief/Services/*/sow.md` — add a `Sold by: <rep>` line in
  its header block, and whatever step 3 agreed about uncovered promises.

## 5. Log the rep

Append to (or update in) the **Team** table in
`.agents/knowledge-base/Scrolls/indexes/team-log.md`:

```markdown
| <Client Name> | <Rep Name> | Sales Rep | sold <deal-id> — <hands-off | renewal/upsell> | <close date> | `A:\Clients\<Client Name>\00-Brief\Team\<slug>-sale-handoff.md` | active |
```

Reps stay `active` while attribution matters (renewal/upsell role); flip to
`off-account` only when they truly detach.

## 6. Report

Summarize: rep + deal + attribution, the promises captured, and — lead with
this — **every ✗ NOT-in-SOW promise and any terms mismatch**, each with what
was done about it (added to SOW / flagged to AM / user deferred). Then the
handoff note path and log row. If the account has an AM, name them as the
person who must acknowledge the flagged promises.
