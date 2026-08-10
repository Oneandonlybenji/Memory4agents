---
description: New service engagement for an existing client — scope interview, SOW + kickoff checklist, service folder, client brief update + service log
argument-hint: [client-name] [service]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Add a **new service engagement** to an existing client — the service line we
deliver to them (social management, email retainer, ads management, design
retainer, …), with scope, commercials, and a kickoff plan. Optional client
name and/or service: **$ARGUMENTS**.

This is the engagement layer of the client-ops family: `/new-offer` designs
what the *client* sells; `/new-service` defines what *we* deliver to the
client; the round commands (`/new-ads`, `/new-email`, `/new-social`,
`/new-decks`, `/new-leadmag`) then execute the cadence this service promises.
(Not to be confused with `/create-service`, which scaffolds a backend service
in this repo.)

Deliverables, in order: resolve the client → scope interview → service folder
under the client's brief lane → `sow.md` + kickoff checklist → update the
client's `client-brief.md` → a row in the service log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Service ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug
  names the service line (e.g. `social-management`, `email-retainer`,
  `ads-management`).
- Check the service log (step 5's file) for an existing active engagement of
  the same kind for this client — if one exists, ask whether this replaces it
  (mark the old row `ended`) or stop.

## 1. Scope interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given. Cover:

1. **Service & outcome** — what we're delivering and the result the client is
   buying, as they'd say it; one-line scope statement.
2. **Deliverables & cadence** — the concrete recurring deliverables and their
   frequency (e.g. 9 posts/week, 2 email campaigns/month, 1 ad round/quarter),
   and which round command each maps to.
3. **Commercials** — retainer or project price, billing cadence, term/minimum
   commitment, and — explicitly — **what's out of scope** (revision limits,
   channels not covered, paid-media spend ownership).
4. **Operations** — start date, approver + approval SLA, comms channel,
   turnaround expectations, access/credentials we need (accounts, ad
   platforms, ESP), and the success metrics for the first 90 days.

## 2. Create the service folder

Engagements are contractual, so they live in the brief lane, not the design
lane:

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/00-Brief/Services/<service-id>"
```

Design production for the service still happens through the round folders
under `03-Design/` — this folder holds the SOW, kickoff checklist, contracts,
and any scope-change notes.

## 3. Write the SOW + kickoff checklist

Write `/mnt/a/Clients/<Client Name>/00-Brief/Services/<service-id>/sow.md`:

```markdown
# <Client Name> — <Service Name> (SOW)

- **Engagement:** <service-id>
- **Created:** <YYYY-MM-DD>
- **Start date:** <date>
- **Term:** <e.g. monthly rolling, 3-month minimum>
- **Status:** proposed | active

## Outcome
<what the client is buying, in their words>

## Deliverables & cadence
| Deliverable | Cadence | Executed via |
| --- | --- | --- |
| <e.g. social content week> | weekly | /new-social |
| <e.g. email campaign> | 2×/month | /new-email |

## Commercials
<price, billing cadence, payment terms>

## Out of scope
<explicit exclusions, revision limits, spend ownership>

## Operations
<approver + SLA, comms channel, turnaround, access needed>

## Success metrics (first 90 days)
<the 2–4 numbers this engagement is judged on>

## Kickoff checklist
- [ ] SOW approved by client
- [ ] Billing set up (first invoice sent / subscription active)
- [ ] Access & credentials collected (<list from interview>)
- [ ] Comms channel confirmed with approver
- [ ] First round scheduled: run <matching /new-* command(s)>
- [ ] 90-day metrics baseline captured
```

Tick kickoff items `- [x]` as they complete — this checklist is the live
record of the engagement going from proposed to running.

## 4. Update the client's brief

Append the service line to the **Scope & services** section of
`/mnt/a/Clients/<Client Name>/00-Brief/client-brief.md` with a link to the
SOW, so the client brief stays the single entry point for the engagement.

## 5. Log the engagement

Append a row to the **Engagements** table in
`.agents/knowledge-base/Scrolls/indexes/service-log.md`:

```markdown
| <Client Name> | <service-id> | <Service Name> | <YYYY-MM-DD> | <start date> | <price/cadence> | `A:\Clients\<Client Name>\00-Brief\Services\<service-id>\` | proposed |
```

Statuses: `proposed` → `active` (kickoff checklist done) → `paused` /
`ended`. Update the row in place as the engagement moves.

## 6. Report

Summarize: client, service, deliverables × cadence table, commercials,
kickoff checklist state, SOW path, and log row. Call out which round
commands now recur for this client (and suggest `/schedule` for weekly
cadences). List anything pending — unsigned SOW, missing access — so kickoff
can be finished next session.
