---
description: Lead magnet for an existing client — problem research, magnet folder, Figma page in the client's file, leadmag brief + log
argument-hint: [client-name] [topic]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, WebSearch, WebFetch, Skill(copywriting, hallmark, deep-research), mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Build a **lead magnet** for an existing client. Optional client name and/or
topic: **$ARGUMENTS**.

Deliverables, in order: resolve the client → magnet interview → problem
research (`research.md`) → magnet folder under the client's asset tree → a
**new page in the client's Figma file** carrying the research + outline →
`leadmag-brief.md` → a row in the lead-magnet log.

## 0. Resolve the client

- Read the roster: `.agents/knowledge-base/Scrolls/indexes/clients-index.md`.
- Match `$ARGUMENTS` against the Active clients table; if no argument or no
  match, `AskUserQuestion` with the active clients as options.
- The client folder `/mnt/a/Clients/<Client Name>/` must already exist. If it
  doesn't, stop and point the user at `/new-client` — this command builds a
  magnet for onboarded clients, it does not onboard.
- Magnet ID: `<YYYY-MM-DD>-<slug>` where the date is `date +%F` and the slug
  is a short lowercase-kebab name for the magnet (from the interview; e.g.
  `hiring-checklist`, `roi-calculator`, `pricing-guide`).

## 1. Magnet interview

Use `AskUserQuestion` (multiple rounds fine, 4 questions max each). Skip
anything already given in `$ARGUMENTS` or the conversation. Cover:

1. **The problem** — the single painful problem the magnet solves for the
   client's audience, in the audience's words. This drives the research step;
   push for specificity ("can't price jobs profitably", not "needs help with
   business").
2. **Audience** — who downloads it (role, industry, sophistication level) and
   where they'll encounter it (site, ads, social, email).
3. **Format** — checklist, guide/ebook, template, worksheet, calculator,
   quiz, swipe file, mini-course. Offer options but expect "Other".
4. **Funnel & CTA** — what the magnet feeds into (booking call, email list,
   tripwire offer), the CTA inside the magnet, and the delivery mechanism
   (landing page, email gate).
5. **Constraints & deadline** — brand assets to honor (check
   `01-Brand/` in the client folder), page-count/length expectations,
   must-say / must-not-say lines, ship date.

## 2. Research the problem

Research the problem before outlining — the magnet's value is that it
resolves a real, sharply-stated pain. Fan out `WebSearch`/`WebFetch` across:

- **Pain language** — how the audience describes the problem (forums, Reddit,
  reviews of competing products, "how do I …" queries). Capture verbatim
  phrasing; it feeds headlines and section titles.
- **Existing answers** — the top-ranking articles/lead magnets on the topic:
  what they cover, where they're thin, what the client can credibly add.
- **Evidence** — 3–5 stats, benchmarks, or studies (with source URLs) that
  make the problem concrete and the magnet citable.
- **Competitor magnets** — what nearby competitors gate behind email; note
  format and angle so this one differentiates.

If the user asks for a deeper pass (or the topic is contested/technical),
invoke the **`deep-research`** skill with the problem statement instead of
hand-rolling the fan-out.

Write the findings to
`/mnt/a/Clients/<Client Name>/03-Design/Lead-Magnets/<leadmag-id>/01-Research/research.md`
(create the folder tree in step 3 first if needed) with sections: **Problem
statement**, **Audience pain language** (quoted), **Evidence** (stat + source
URL list), **Competing content & gaps**, **Angle recommendation**. Every
claim that came from the web keeps its source URL — this file is what goes on
the Figma page.

## 3. Create the magnet folder

Under the client's existing pipeline (`03-Design` is the working lane):

```bash
mkdir -p "/mnt/a/Clients/<Client Name>/03-Design/Lead-Magnets/<leadmag-id>"/{01-Research,02-Working,03-Final}
```

| Folder | Holds |
| --- | --- |
| `01-Research` | `research.md`, source captures, competitor magnet references |
| `02-Working` | outline drafts, WIP copy, Figma exports in progress |
| `03-Final` | the shipped magnet (PDF/asset) + landing-page copy |

When the magnet ships, copy `03-Final` to
`/mnt/a/Clients/<Client Name>/04-Deliverables/Lead-Magnets/<leadmag-id>/` —
deliverables stay the client-facing lane.

## 4. Outline + copy

Draft the magnet outline from the research: working title (use the audience's
pain language), 5–9 sections, and the in-magnet CTA from the interview. Invoke
the **`copywriting`** skill for the title/cover/landing-page copy, and
**`hallmark`** if a net-new visual direction is needed beyond the client's
brand assets. Save the outline as `02-Working/outline.md`.

## 5. New page in the client's Figma file

The magnet lives in the client's design file (the **Figma file** column of
the roster row) on a **new page** named `Lead Magnet — <leadmag-id>`.

1. `ToolSearch` for `+figma`. If only `authenticate` tools are present, ask
   the user to run `/mcp` and authenticate "claude.ai Figma", then re-run
   `ToolSearch`.
2. If the tools can create a page and add content in the client's file:
   create the page, then place **two text frames** on it — the research
   summary (problem statement, top pain quotes, evidence list with sources)
   and the outline (title + sections + CTA) — so design work starts with the
   thinking on the canvas. Record the page URL (the `?node-id=` link).
3. **Fallback (expected case):** give the user the client's Figma file link
   with the steps: *open the file → add a page named
   `Lead Magnet — <leadmag-id>` → paste in `research.md` + `outline.md`
   (paths given) → copy the page link*. Ask for the URL back via
   `AskUserQuestion`.
4. If the roster row has no Figma file at all, fall back to the clients
   project (URL at the top of the clients index) and have the user create the
   client file first — then update the roster row.

## 6. Write the leadmag brief

Write `/mnt/a/Clients/<Client Name>/03-Design/Lead-Magnets/<leadmag-id>/leadmag-brief.md`:

```markdown
# <Client Name> — Lead Magnet <leadmag-id>

- **Created:** <YYYY-MM-DD>
- **Ship date:** <deadline>
- **Figma page:** <url or "pending">
- **Magnet folder:** A:\Clients\<Client Name>\03-Design\Lead-Magnets\<leadmag-id>\

## Problem & audience
<problem statement, audience, where they encounter it>

## Format & funnel
<format, what it feeds into, delivery mechanism, in-magnet CTA>

## Research summary
<angle recommendation + 3–5 key findings; full detail in 01-Research/research.md>

## Outline
<working title + section list; full detail in 02-Working/outline.md>

## Deliverable checklist
- [ ] Research on Figma page
- [ ] Outline approved
- [ ] Design draft in Figma
- [ ] Final export in 03-Final
- [ ] Landing page / gate copy
- [ ] Copied to 04-Deliverables
```

Adjust the checklist to the format (a calculator or quiz adds build/embed
rows; a PDF doesn't).

## 7. Log the magnet

Append a row to the **Magnets** table in
`.agents/knowledge-base/Scrolls/indexes/leadmag-log.md`:

```markdown
| <Client Name> | <leadmag-id> | <format> | <YYYY-MM-DD> | <ship date> | [Figma](<url>) | `A:\Clients\<Client Name>\03-Design\Lead-Magnets\<leadmag-id>\` | open |
```

Statuses: `open` → `shipped` (final export delivered, `03-Final` copied to
`04-Deliverables`) → `archived`. Update the row in place as the magnet moves.

## 8. Report

Summarize: client, problem statement, magnet folder path, research highlights,
Figma page URL, brief path, the deliverable checklist, and the ship date. List
anything pending (Figma page, unanswered research questions) so the magnet can
be picked up cleanly next session.
