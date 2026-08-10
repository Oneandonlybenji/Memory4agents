---
description: Main internal account manager for a client account — ownership interview, AM handoff pack, our-side rewiring + shared team log
argument-hint: [client-name] [am-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting)
---

Assign or replace the **account manager** — the main internal owner of a
client account: owns the client relationship, the delivery cadence, QBRs,
escalations, and scope/upsell conversations. Optional client and/or AM name:
**$ARGUMENTS**.

Where it sits (both write to the **team log**): `/new-teammember` adds anyone
on our side to an account; `/new-am` designates **the** account owner — an
account has exactly one `active` AM at a time. Client-side mirror:
`/new-dmaker` (their authority) ↔ `/new-am` (ours).

Deliverables, in order: resolve the client → ownership interview → AM handoff
pack (state + risks + commitments) → our-side rewiring → a row in the team
log (predecessor demoted in the same edit).

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options. (Taking over
  several accounts? Run once per client — packs are account-specific.)
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Slug: lowercase-kebab of the AM's name.
- Check `.agents/knowledge-base/Scrolls/indexes/team-log.md` for the current
  `account manager (owner)` on this client — this command usually **replaces**
  them; confirm before demoting. If the person already has a team-log row
  (e.g. added earlier via `/new-teammember`), promote that row instead of
  double-entering.

## 1. Ownership interview

Use `AskUserQuestion` (one round usually). Skip anything already given. Cover:

1. **Who** — name, email; new hire or promoted from the account team (if
   they're already on the account, their existing context shortens the pack).
2. **Taking over from** — who was AM before (or "first AM"), and what the
   predecessor keeps, if anything (e.g. stays on delivery as designer).
3. **Relationship handoff** — state of the relationship (healthy / at-risk /
   renewal coming), any open commitments made to the client that aren't
   written in briefs yet (the dangerous ones), and known client
   sensitivities.
4. **Cadence & authority** — the client-facing rhythm they now own (QBR,
   monthly report — check what `/new-dmaker` agreed, if a main
   decision-maker row exists), and what they may commit to without checking
   (discount ceiling, scope flex).

## 2. AM handoff pack (from real state — don't ask what you can read)

Read the account's actual state: `00-Brief/client-brief.md`, active
`00-Brief/Services/*/sow.md`, this client's rows across all the logs
(service, campaign, ad/email/social/deck refresh, stakeholder, team), open
round briefs and their unchecked items, past campaign wrap-ups, recent
`04-Deliverables/`.

Write `/mnt/a/Clients/<Client Name>/00-Brief/Team/<slug>-am-handoff.md`:

```markdown
# <Client Name> — AM Handoff for <Name>

- **Prepared:** <YYYY-MM-DD> · **Takes over:** <date> · **From:** <predecessor or "first AM">

## Account in one page
<client, offer, services × cadence, commercials + renewal date, current KPI status>

## People map
<their side: main decision-maker + what they decide, POC, stakeholders (from
the stakeholder log); our side: team on the account + what each owns (from
the team log)>

## Relationship state
<healthy/at-risk + why, client sensitivities, how the last few rounds went
(approval friction, revision counts if the briefs show them)>

## Open commitments & risks
<everything promised but not yet delivered: unchecked round items with dates,
pending renewals/decisions, and the interview's unwritten commitments —
each with owner and due date>

## Your cadence & authority
<QBR/report rhythm owed to the decision-maker, escalation path, what you can
commit without checking>

## Handoff checklist
- [ ] Intro to client (POC + decision-maker) made by predecessor
- [ ] Comms channels handed over (owner/admin where relevant)
- [ ] Open commitments above confirmed with predecessor
- [ ] Next QBR/report scheduled
- [ ] Team log + records updated (step 3)
```

Everything from real files; the **open commitments** section is the heart of
the pack — an AM handoff fails on the promise nobody wrote down, so push on
interview question 3 until that section is honest.

## 3. Rewire our side

- `00-Brief/client-brief.md` — **Our team** line: new AM marked
  `(account owner)`; predecessor demoted to their remaining role or marked
  former.
- Every active `00-Brief/Services/*/sow.md` Operations section — our-side
  owner/contact.
- Stakeholder/POC one-pagers (`00-Brief/Stakeholders/*.md`) — their "who to
  contact" sections point at the new AM.
- Open round briefs only where the AM was named owner of an item.

## 4. Log

In the **Team** table of
`.agents/knowledge-base/Scrolls/indexes/team-log.md`: add (or promote) the
AM's row with `Owns` = `account manager (owner)`, and demote the
predecessor's row in the same edit — never two `active` AMs on one client.

```markdown
| <Client Name> | <Name> | Account Manager | account manager (owner) | <takeover date> | `A:\Clients\<Client Name>\00-Brief\Team\<slug>-am-handoff.md` | onboarding |
```

`onboarding` → `active` when the handoff checklist is green.

## 5. Report

Summarize: who owns the account now and from when, what the predecessor
keeps, the handoff pack path, the **open commitments & risks** list (this is
the part the user must sanity-check), records touched, and the handoff
checklist state. If the account has no main decision-maker row yet, suggest
`/new-dmaker` so the AM knows who their counterpart is.
