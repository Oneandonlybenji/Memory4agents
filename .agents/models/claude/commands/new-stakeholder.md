---
description: New stakeholder on a client's side — stakeholder interview, auto-assembled state-of-engagement briefing pack, contact/approver updates + stakeholder log
argument-hint: [client-name] [stakeholder-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting)
---

A **new stakeholder** joined an existing client (new marketing lead, new
approver, new owner, agency-side counterpart). Get them up to date: assemble
a briefing pack from the client's real current state, and update our records
so approvals/comms route correctly. Optional client and/or stakeholder name:
**$ARGUMENTS**.

Deliverables, in order: resolve the client → stakeholder interview →
**auto-assembled** state-of-engagement pack → contact/approver record updates
→ welcome note draft → a row in the stakeholder log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Stakeholder slug: lowercase-kebab of their name (e.g. `jane-doe`).

## 1. Stakeholder interview

Use `AskUserQuestion` (one round is usually enough). Skip anything already
given. Cover:

1. **Who** — name, role/title, email (+ phone if they'll be an approver).
2. **What they own** — approver of deliverables? billing contact? day-to-day
   counterpart? observer? If they **replace** an existing contact in any of
   those roles, note who they replace.
3. **Comms** — which channels/threads they join, and their preferences if
   known.
4. **Briefing depth** — quick orientation (what we do + what's live) or full
   history (everything shipped to date).

## 2. Assemble the briefing pack (from real state — don't ask, read)

Read the client's actual current state before writing a word:

- `00-Brief/client-brief.md` — scope, contacts, Figma file link.
- `00-Brief/Services/*/sow.md` — active engagements, deliverables × cadence,
  kickoff checklist state.
- The client's rows in the logs
  (`.agents/knowledge-base/Scrolls/indexes/{service-log,campaign-log,ad-refresh-log,email-refresh-log,social-refresh-log,deck-refresh-log}.md`)
  — filter to this client, note everything `open`/`live`/`proposed`.
- Open round briefs (`03-Design/*/<round-id>/*-brief.md`) for unchecked
  deliverable items — these are the things awaiting work or **their
  approval**.
- `04-Deliverables/` — recently shipped work (full-history depth: list it;
  quick depth: last few items).

Write `/mnt/a/Clients/<Client Name>/00-Brief/Stakeholders/<slug>-briefing.md`:

```markdown
# <Client Name> — Briefing for <Stakeholder Name>

- **Prepared:** <YYYY-MM-DD>
- **For:** <name, role — what they own going forward>

## Who we are & what we deliver
<one paragraph + the deliverables × cadence table from the active SOW(s)>

## What's live right now
<active campaigns with goal + dates; open rounds per channel with ship dates;
this week's social status>

## Waiting on your side
<unchecked items that need client approval/input, each with what and by when>

## Recently shipped
<per briefing depth: last few deliverables or the full history, with dates>

## How we work
<approval flow + SLA, comms channel, who to contact for what, the Figma file
link, where deliverables land (A:\Clients\<Client Name>\04-Deliverables\)>

## Key contacts
<our side + client side, updated with this stakeholder>
```

Everything in the pack must come from the files read above — if a section
has no real data (e.g. no live campaign), say "none right now" rather than
inventing filler.

## 3. Update the records

- **Client brief:** add the stakeholder to the Contact section of
  `00-Brief/client-brief.md`; if they replace someone, mark the predecessor
  `(former — replaced by <name>, <date>)` rather than deleting.
- **Active SOWs:** if they become the approver or billing contact, update the
  Operations section of each affected
  `00-Brief/Services/*/sow.md` — approvals routing to the wrong person is the
  expensive failure here.
- **Open round briefs:** only if a ship date depends on the old approver,
  note the change there too.

## 4. Welcome note (draft, don't send)

Draft a short welcome/intro note into the briefing pack's folder
(`<slug>-welcome-draft.md`): who we are, the one-paragraph engagement
summary, the briefing pack attached/linked, and the single next step (usually
a 30-minute walkthrough call). Invoke **`copywriting`** for tone. Leave
sending to the user — never email a client contact directly.

## 5. Log the stakeholder

Append a row to the **Stakeholders** table in
`.agents/knowledge-base/Scrolls/indexes/stakeholder-log.md`:

```markdown
| <Client Name> | <Stakeholder Name> | <role> | <owns> | <YYYY-MM-DD> | <replaces or "net new"> | `A:\Clients\<Client Name>\00-Brief\Stakeholders\<slug>-briefing.md` | active |
```

Statuses: `active` → `former` (update in place when they leave; that's also
the trigger to run this command for their successor).

## 6. Report

Summarize: who was added and what they own, what changed in which records
(brief/SOWs), the briefing pack path, what's in the "waiting on your side"
list, and the welcome draft path. Flag any approver handoff explicitly —
that's the change most likely to block in-flight rounds.
