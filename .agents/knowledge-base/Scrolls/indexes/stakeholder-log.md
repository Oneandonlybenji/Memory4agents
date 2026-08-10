# Stakeholder Log

Log of the client-side people we work with, one row per person per client.
**Appended by three sibling commands**: `/new-stakeholder`
(`.agents/models/claude/commands/new-stakeholder.md` — decision-makers, with
a full state-of-engagement briefing pack), `/new-poc`
(`.agents/models/claude/commands/new-poc.md` — day-to-day contact changes,
with comms/approval rerouting and a working-with-us one-pager), and
`/new-dmaker` (`.agents/models/claude/commands/new-dmaker.md` — the account's
**main decision-maker** / economic buyer, with an executive briefing; at most
one `active` main decision-maker per client). One person = one row; if
someone shows up via more than one command, update the existing row's `Owns`
rather than double-entering. Update rows in place (`active → former`);
a `former` flip is the cue to run the matching command for the successor.

Per-stakeholder source of truth is the briefing pack at
`A:\Clients\<Client Name>\00-Brief\Stakeholders\<slug>-briefing.md` (WSL:
`/mnt/a/Clients/<Client Name>/00-Brief/Stakeholders/<slug>-briefing.md`).
Current contact/approver routing lives in the client's `client-brief.md` and
the active SOWs (`00-Brief/Services/*/sow.md`) — this log is the roster, not
the routing. Clients roster: [clients-index.md](clients-index.md).

## Stakeholders

| Client | Stakeholder | Role | Owns | Added | Replaces | Briefing pack (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

<!-- /new-stakeholder appends rows above this line. Row template:
| Acme Co | Jane Doe | Marketing Director | approvals | 2026-07-03 | Bob Smith | `A:\Clients\Acme Co\00-Brief\Stakeholders\jane-doe-briefing.md` | active |
-->
