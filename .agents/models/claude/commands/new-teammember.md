---
description: New internal team member on a client account — role interview, auto-assembled onboarding pack (state + how we operate), access checklist, record updates + team log
argument-hint: [client-name] [teammate-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting)
---

A **new team member on our side** joins a client account and needs to get up
to speed. Assemble their onboarding pack from the account's real state, give
them the operating manual for how this account runs (folders, Figma, logs,
and the `/new-*` commands), and track their access + ownership. Optional
client and/or teammate name: **$ARGUMENTS**.

Siblings: `/new-stakeholder` and `/new-poc` handle **client-side** people
(shared stakeholder log). This command is **our side** and writes to the team
log instead.

Deliverables, in order: resolve the client → role interview →
**auto-assembled** onboarding pack → access checklist → record updates → a
row in the team log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options. (If the
  teammate joins **several** accounts, run once per client — packs are
  account-specific by design.)
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Teammate slug: lowercase-kebab of their name (e.g. `ana-cruz`).
- Check `.agents/knowledge-base/Scrolls/indexes/team-log.md` — if this person
  already has a row for this client, update their `Owns` instead of
  double-entering.

## 1. Role interview

Use `AskUserQuestion` (one round is usually enough). Skip anything already
given. Cover:

1. **Who** — name, role (designer, copywriter, media buyer, account manager,
   dev, …), email.
2. **What they own on this account** — which channels/round types are theirs
   (e.g. designs the `/new-ads` rounds; writes `/new-email` copy; runs the
   weekly `/new-social`), and whether they talk to the client directly or
   work through the account lead.
3. **Start date & first task** — when they start and the first round/item
   they'll pick up (find real candidates in the open rounds before asking —
   offer them as options).
4. **Access** — what they already have vs need: A: drive/share, the client's
   Figma file, client comms channel, ad platforms/ESP/analytics as relevant
   to the role.

## 2. Assemble the onboarding pack (from real state — don't ask, read)

Read the account's actual state first: `00-Brief/client-brief.md`, active
`00-Brief/Services/*/sow.md`, this client's rows across the logs
(`service-log`, `campaign-log`, `ad-refresh-log`, `email-refresh-log`,
`social-refresh-log`, `deck-refresh-log`, `stakeholder-log`), open round
briefs, and recent `04-Deliverables/`.

Write `/mnt/a/Clients/<Client Name>/00-Brief/Team/<slug>-onboarding.md`:

```markdown
# <Client Name> — Onboarding for <Name> (<role>)

- **Prepared:** <YYYY-MM-DD> · **Starts:** <date> · **Owns:** <channels/rounds>

## The account in one page
<who the client is, what they sell (offer), what we deliver (services ×
cadence table), the KPI(s) the engagement is judged on>

## People
<client side: POC + approver + SLA (from stakeholder log/SOWs); our side: who
else is on the account and what they own>

## Live right now
<active campaigns, open rounds per channel with ship dates, this week's
social status — flag anything the new teammate's role touches>

## Your first task
<the specific round/item from the interview, with its brief path and what
"done" looks like there>

## Brand & voice rules
<must-say/must-not-say, tone, visual rules — pulled from briefs; link the
client's Figma file>

## How this account operates
- Folder map: `A:\Clients\<Client Name>\` — 00-Brief (contracts, SOWs,
  people) · 01-Brand · 02-Assets · 03-Design (working rounds) ·
  04-Deliverables (client-facing finals) · 05-Archive
- Rounds run through slash commands: /new-ads, /new-email, /new-social
  (weekly, carry-over), /new-decks, /new-leadmag; campaigns coordinate them
  via /new-campaign. Each round has a brief with a `- [ ]` burn-down — tick
  items as you finish them.
- Logs (cross-session state): `.agents/knowledge-base/Scrolls/indexes/*-log.md`
- Approvals: <flow + SLA from the SOW> — finals ship from 03-Final →
  04-Deliverables.

## Access checklist
- [ ] A: drive / share access
- [ ] Client Figma file (<link>)
- [ ] Client comms channel (<which>)
- [ ] <role-specific: ad platform / ESP / analytics — from the interview>
```

Everything from the files read above — sections with no real data say "none
right now", not filler. Tick access items `- [x]` as they're granted; the
pack is done when the checklist is green and the first task is handed off.

## 3. Update the records

- `00-Brief/client-brief.md` — add/extend an **Our team** line in the Contact
  section (name, role, what they own).
- Affected `00-Brief/Services/*/sow.md` Operations sections — if delivery
  ownership or the client-facing contact for a service changes.
- If they take over rounds mid-flight, note the new owner in those round
  briefs.

## 4. Log the teammate

Append to (or update in) the **Team** table in
`.agents/knowledge-base/Scrolls/indexes/team-log.md`:

```markdown
| <Client Name> | <Name> | <role> | <owns> | <start date> | `A:\Clients\<Client Name>\00-Brief\Team\<slug>-onboarding.md` | onboarding |
```

Statuses: `onboarding` → `active` (access checklist green + first task
handed off) → `off-account`. Update in place; an `off-account` flip should
prompt reassigning whatever they owned (check the round briefs they're named
in).

## 5. Report

Summarize: who joined and what they own, the onboarding pack path, the
access checklist state (what's still needed and from whom), their first task,
and any mid-flight rounds that changed hands. Keep the "still needed" list
concrete — it's what blocks them from starting.
