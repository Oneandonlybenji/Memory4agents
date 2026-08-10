---
description: New point of contact for a client — reroute comms/approvals, working-with-us one-pager, record updates + shared people log
argument-hint: [client-name] [contact-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting)
---

The client has a **new point of contact** — the person we talk to day-to-day.
This command is the routing change: update every place the old contact is
wired, give the new person a compact "working with us" one-pager, and log
them. Optional client and/or contact name: **$ARGUMENTS**.

Sibling: `/new-stakeholder` is the deep version (full state-of-engagement
briefing pack for a decision-maker). Use `/new-poc` when the day-to-day
contact changes; if the new POC is also a new decision-maker who needs the
full history, run `/new-stakeholder` for them afterwards — both write to the
same people log, so nobody is double-entered (update the existing row
instead).

Deliverables, in order: resolve the client → contact interview → record
updates (the actual point of this command) → one-pager → intro draft → a row
in the stakeholder log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Contact slug: lowercase-kebab of their name (e.g. `sam-lee`).
- Check `.agents/knowledge-base/Scrolls/indexes/stakeholder-log.md` — if this
  person already has a row for this client, update that row's `Owns` instead
  of adding a duplicate.

## 1. Contact interview

Use `AskUserQuestion` (one round is usually enough). Skip anything already
given. Cover:

1. **Who** — name, role/title, email, phone.
2. **Replacing or additional** — do they replace the current POC (who?) or
   join alongside them (then: who owns what)?
3. **What routes through them** — day-to-day comms only, or also deliverable
   approvals and/or billing? Effective date.
4. **Channels** — email threads, Slack/WhatsApp/etc. they need to be added
   to; anything the old POC should be removed from.

## 2. Update the records (the point of this command)

Rewire everywhere the old contact appears — a missed spot means work keeps
routing to someone who left:

- `00-Brief/client-brief.md` Contact section — new POC marked **primary**;
  predecessor marked `(former POC — replaced by <name>, <date>)`, never
  deleted.
- Every active `00-Brief/Services/*/sow.md` Operations section — comms
  channel and, if approvals moved, the approver + SLA lines.
- Open round briefs (`03-Design/*/<round-id>/*-brief.md`) whose approval or
  delivery depends on the old contact — update and flag any ship date at
  risk from the handoff.
- `grep` the client's `00-Brief/` for the old contact's name/email to catch
  anything else (welcome drafts, stakeholder packs) and annotate rather than
  rewrite history.

## 3. Working-with-us one-pager

Write `/mnt/a/Clients/<Client Name>/00-Brief/Stakeholders/<slug>-poc-onepager.md`
— one page, operational only (no history):

```markdown
# Working with us — <Client Name> × <our side>

- **Prepared:** <YYYY-MM-DD> · **For:** <name, role>

## Your deliverables & cadence
<the deliverables × cadence table from the active SOW(s)>

## How things flow
<where drafts appear for review, how to approve + expected SLA, where finals
land (A:\Clients\<Client Name>\04-Deliverables\), the Figma file link>

## Open right now
<compact list: open rounds + anything currently waiting on the client side,
read from the round briefs — "none right now" if empty>

## Who to contact
<our side: who for what; their side: this POC + any other active roles>
```

Everything from real files (SOWs, round briefs, logs) — no filler.

## 4. Intro draft (don't send)

Draft `<slug>-intro-draft.md` next to the one-pager: short handoff/intro
note — welcome, the one-pager linked, current open items in one line each,
and the single next step. Invoke **`copywriting`** for tone. Sending is the
user's call — never email a client contact directly.

## 5. Log the contact

Append to (or update in) the **Stakeholders** table in
`.agents/knowledge-base/Scrolls/indexes/stakeholder-log.md` — same log as
`/new-stakeholder`, so the client's people stay in one roster:

```markdown
| <Client Name> | <Name> | <role> | day-to-day POC<, approvals if moved> | <YYYY-MM-DD> | <replaces or "additional"> | `A:\Clients\<Client Name>\00-Brief\Stakeholders\<slug>-poc-onepager.md` | active |
```

If they replaced someone, flip the predecessor's row to `former` in the same
edit.

## 6. Report

Summarize: who the new POC is and what routes through them, every record
touched in step 2 (list the files), any ship dates at risk from the handoff,
the one-pager and intro-draft paths, and the log changes (new row +
predecessor flipped). If the POC is also a new decision-maker, recommend
running `/new-stakeholder` for the full briefing pack.
