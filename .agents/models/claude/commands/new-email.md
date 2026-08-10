---
description: Email creative refresh for an existing client — refresh interview, dated round folder, email-builder workspace, email brief + round log
argument-hint: [client-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Skill(copywriting, hallmark), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Run an **email creative refresh round** for an existing client. Optional
client name: **$ARGUMENTS**.

Deliverables, in order: resolve the client → refresh interview → dated round
folder under the client's asset tree → build workspace (in-repo email builder,
Figma optional for concepting) → `email-brief.md` → a row in the email-refresh
log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client`.
- Round ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug is
  a short lowercase-kebab name for the round (e.g. `july-newsletter`,
  `winback-flow`).

## 1. Refresh interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given. Cover:

1. **Round name & why now** — short slug; what's driving the refresh (list
   fatigue, new offer, seasonal, a new flow to build).
2. **Email types & volume** — one-off campaign(s), newsletter issue(s), or an
   automation/flow sequence (welcome, winback, abandoned cart) — and how many
   emails in total. Each email becomes a checklist row in the brief.
3. **Audience & sending** — which list/segment, and **where these will be
   sent from**: the client's own ESP (Klaviyo, Mailchimp, Beehiiv, …) meaning
   the deliverable is exported HTML/copy, or our Mailgun-backed pipeline
   meaning the deliverable is saved messages ready to send.
4. **Content** — the offer, subject-line angles to test, must-say and
   must-not-say lines, CTA + destination URL.
5. **References & deadline** — past emails that performed (paths or links),
   style references, and the send date.

## 2. Create the round folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Emails/<round-id>"/{01-Inputs,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Inputs` | past winners, copy docs, source assets/images for this round |
| `02-Working` | drafts, WIP HTML exports, screenshots for review |
| `03-Final` | approved emails — exported HTML + final copy, one subfolder per email |

When the round ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Emails/<round-id>/`.

If the user named past winners, copy them into `01-Inputs` now.

## 3. Build workspace

**Primary: the in-repo visual email builder** — this is what actually
produces email-safe HTML here, not Figma.

- Editor route: `/creative/email-manager/builder` (creative app; feature code
  at `apps/creative-app/src/app/features/email-builder/`).
- Create one saved message per email in the round, named
  `<Client Name> — <round-id> — <email name>` so they group in the message
  list. Save goes to `POST /backend/email/messages` (compiled HTML + doc
  JSON); the SendDialog covers Mailgun sends when we own delivery.
- Serializer guarantees table-based/inline-styled output and preserves merge
  tags like `{{first_name}}` — author copy with the client's ESP merge-tag
  syntax if they send from their own ESP, and note the syntax in the brief.
- Requires the creative app (and backend for save/send) running — if they're
  not up, note the message names as `pending` in the brief and continue; the
  builder step can be picked up next session.

**Optional: Figma for concepting.** If the user wants visual concepts first,
add a page named `Emails — <round-id>` to the client's Figma file (same
MCP-first / paste-the-link-back flow as `/new-ads` step 3). Skip entirely for
copy-led rounds.

## 4. Write the email brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Emails/<round-id>/email-brief.md`:

```markdown
# <Client Name> — Email Refresh <round-id>

- **Created:** <YYYY-MM-DD>
- **Send date:** <deadline>
- **Sending via:** <client ESP name | our Mailgun pipeline>
- **Builder messages:** <names or "pending">
- **Figma page:** <url | "skipped — copy-led">
- **Round folder:** A:\Clients\<Client Name>\03-Design\Emails\<round-id>\

## Why this round
<list fatigue / new offer / seasonal / new flow>

## Audience
<list/segment, size if known, merge-tag syntax to use>

## Content
<offer, subject-line angles to test, must-say / must-not-say, CTA + destination URL>

## References
<past winners (now in 01-Inputs), style references>

## Deliverable checklist
- [ ] <email name> — <campaign|newsletter|flow step> — subject drafted
- [ ] <email name> — built in email builder
- [ ] <email name> — HTML exported to 03-Final
- [ ] ...
```

Build the checklist from the types × volume answers — subject / built /
exported rows per email so the round has a real burn-down.

For subject lines and body copy, invoke the **`copywriting`** skill; for a
net-new visual direction, **`hallmark`**.

## 5. Log the round

Append a row to the **Rounds** table in
`.agents/knowledge-base/Scrolls/indexes/email-refresh-log.md`:

```markdown
| <Client Name> | <round-id> | <YYYY-MM-DD> | <send date> | <ESP | Mailgun> | `A:\Clients\<Client Name>\03-Design\Emails\<round-id>\` | open |
```

Statuses: `open` → `shipped` (sent, or HTML handed off; `03-Final` copied to
`04-Deliverables`) → `archived`. Update the row in place as the round moves.

## 6. Report

Summarize: client, round folder path, builder message names (or pending),
Figma page (or skipped), brief path, the deliverable checklist, and the send
date. List anything pending so the round can be picked up cleanly next
session.
