# Team Log

Internal roster of **our team members per client account** — one row per
person per client. **Appended by three sibling commands**: `/new-teammember`
(`.agents/models/claude/commands/new-teammember.md` — anyone joining an
account, with an onboarding pack), `/new-am`
(`.agents/models/claude/commands/new-am.md` — **the** account manager/owner,
with an AM handoff pack; at most one `active` `account manager (owner)` per
client), and `/new-rep`
(`.agents/models/claude/commands/new-rep.md` — the sales rep who sold the
deal, with a sale-to-delivery handoff note + promise-vs-SOW check). One
person = one row — promote/update an existing row rather than
double-entering. Client-side people live in
[stakeholder-log.md](stakeholder-log.md) instead — this log is our side only.

Per-person source of truth is the onboarding pack at
`A:\Clients\<Client Name>\00-Brief\Team\<slug>-onboarding.md` (WSL:
`/mnt/a/Clients/<Client Name>/00-Brief/Team/<slug>-onboarding.md`), which
carries the access checklist and first-task handoff. Update rows in place
(`onboarding → active → off-account`); an `off-account` flip should prompt
reassigning the rounds that person is named in. Clients roster:
[clients-index.md](clients-index.md).

## Team

| Client | Name | Role | Owns | Start | Onboarding pack (A:) | Status |
| --- | --- | --- | --- | --- | --- | --- |

<!-- /new-teammember appends rows above this line. Row template:
| Acme Co | Ana Cruz | Designer | /new-ads + /new-social design | 2026-07-07 | `A:\Clients\Acme Co\00-Brief\Team\ana-cruz-onboarding.md` | onboarding |
-->
