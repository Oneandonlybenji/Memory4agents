---
description: Main decision-maker (economic buyer) on a client account — decision-rights interview, executive briefing pack, authority rewiring + shared people log
argument-hint: [client-name] [decision-maker-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting)
---

Register or replace the **main decision-maker** on a client account — the
economic buyer: the person who owns the budget, signs scope changes and
renewals, and ultimately judges whether the engagement lives or dies.
Optional client and/or name: **$ARGUMENTS**.

Where it sits among the people commands (all share one people log):
- `/new-poc` — who we talk to day-to-day (routing).
- `/new-stakeholder` — a decision-maker joins; operational state-of-engagement
  briefing.
- `/new-dmaker` — **the** account authority changes; executive briefing +
  decision-rights rewiring. An account has exactly one `main decision-maker`
  at a time.

Deliverables, in order: resolve the client → decision-rights interview →
**executive** briefing pack (outcomes, not operations) → authority rewiring
across records → a row in the stakeholder log (predecessor demoted, not
deleted).

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Slug: lowercase-kebab of their name.
- Check `.agents/knowledge-base/Scrolls/indexes/stakeholder-log.md` for the
  current `main decision-maker` row on this client — this command usually
  **replaces** them; confirm with the user before demoting.

## 1. Decision-rights interview

Use `AskUserQuestion` (one round usually). Skip anything already given. Cover:

1. **Who** — name, title, email; how they arrived (new hire, promotion,
   founder stepping back in, board/investor).
2. **What they decide** — budget ceiling, scope changes, renewals/term,
   deliverable sign-off (or is that delegated — to whom?). What stays with
   the old decision-maker, if anything.
3. **What they judge us on** — the numbers or outcomes that make them renew
   vs churn, in their words if known; their known opinions of the work so far
   (arrived skeptical? champion? blank slate?).
4. **Cadence** — how they want to be engaged: monthly report, QBR, ad-hoc
   only; and whether the current comms/approval flow via the POC stays.

## 2. Executive briefing pack (outcomes, not operations)

Read the real state first — client brief, active SOWs, campaign/round logs
filtered to this client, wrap-up sections of past campaign briefs, recent
`04-Deliverables/` — then write
`/mnt/a/Clients/<Client Name>/00-Brief/Stakeholders/<slug>-exec-briefing.md`.
This pack is judged by whether a busy executive reads it in five minutes:

```markdown
# <Client Name> — Executive Briefing for <Name>

- **Prepared:** <YYYY-MM-DD> · **Role:** main decision-maker (<decides>)

## The engagement in three sentences
<what we deliver, since when, for what outcome>

## Results to date
<KPIs and shipped outcomes with numbers where the logs/wrap-ups have them;
"no wrapped campaigns yet — first results land <date>" if young>

## What's running now and what it will produce
<live campaigns + active services, each with its target and date>

## Commercials
<current price/term per SOW, renewal date, anything pending signature>

## Decisions we'll bring to you
<the rights from the interview, each with when it typically comes up>

## Your cadence
<the reporting/QBR rhythm agreed in the interview>
```

No operational detail (that's the stakeholder/POC packs); every number from a
real file, gaps stated honestly.

## 3. Rewire authority

- `00-Brief/client-brief.md` — record the main decision-maker in the Contact
  section; demote the predecessor to their remaining role (or `former`).
- Every active `00-Brief/Services/*/sow.md` — update who signs scope changes
  and renewals; deliverable-approval lines only if sign-off moved.
- If renewal or budget decisions were pending with the predecessor, flag each
  one explicitly in the report — those are the deals that die in handoffs.

## 4. Log

In the **Stakeholders** table of
`.agents/knowledge-base/Scrolls/indexes/stakeholder-log.md`: add (or update)
their row with `Owns` = `main decision-maker (<decides>)`, and in the same
edit demote the predecessor's row. One `main decision-maker` per client at a
time — the log should never show two `active` ones.

```markdown
| <Client Name> | <Name> | <title> | main decision-maker (budget, renewals) | <YYYY-MM-DD> | <replaces or "net new"> | `A:\Clients\<Client Name>\00-Brief\Stakeholders\<slug>-exec-briefing.md` | active |
```

## 5. Report

Summarize: who now holds the account's authority and over what, what the
predecessor keeps, records touched, the exec briefing path, their success
criteria and cadence, and — most important — any pending budget/renewal
decisions caught mid-handoff. Suggest `/new-stakeholder` for them only if
they also want operational depth; suggest scheduling the first QBR/report per
the agreed cadence.
