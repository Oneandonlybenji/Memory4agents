---
description: Onboard a new client — intake interview, A:\Clients asset folder, Figma project, brief + roster index
argument-hint: [client-name]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, ToolSearch, Task, Skill, WebSearch, WebFetch, mcp__claude_ai_Figma__authenticate, mcp__claude_ai_Figma__complete_authentication
---

Onboard a new client end-to-end. Optional name: **$ARGUMENTS**.

Deliverables, in order: intake answers → local asset folder on the A: drive →
competitor scan (`competitor-scan.md`) → Figma project (MCP if possible,
link-back fallback) → `client-brief.md` in the client folder → a row in the
committed roster index.

## 0. Preflight

- Confirm the A: drive is mounted: `test -d /mnt/a/Clients` (create `Clients/`
  if the drive is there but the folder is not). If `/mnt/a` is missing, stop
  and tell the user the A: volume isn't mounted in WSL.
- Derive the folder name from the client name: keep spaces and capitalization,
  but strip Windows-invalid characters (`< > : " / \ | ? *`) and trailing dots.
- If `/mnt/a/Clients/<Client Name>/` already exists, stop and ask — never
  overwrite an existing client folder.

## 1. Intake interview

Use `AskUserQuestion` (multiple rounds are fine, 4 questions max each). Skip
anything already given in `$ARGUMENTS` or the conversation. Cover:

1. **Basics** — client/company name, main contact (name + email/phone),
   industry, existing website.
2. **Scope & services** — what we're doing for them (branding, web, social,
   video, …), key deliverables, target deadline.
3. **Brand inputs** — existing brand assets (colors/fonts/logo) or starting
   fresh; style references they like; competitors to note.
4. **Commercials** — budget/package, billing contact, payment terms.

Free-text answers matter more than option picks here — offer sensible options
but expect "Other" text for contacts, scope, and budget.

## 2. Create the asset folder (A: drive)

Create the numbered pipeline under `/mnt/a/Clients/<Client Name>/`:

```bash
mkdir -p "/mnt/a/Clients/<Client Name>"/{00-Brief,01-Brand,02-Assets/Footage,03-Design,04-Deliverables,05-Archive}
```

| Folder | Holds |
| --- | --- |
| `00-Brief` | intake answers, contracts, notes |
| `01-Brand` | logos, fonts, brand guides |
| `02-Assets` | photos, video, raw media from the client — raw video lands in `02-Assets/Footage/`, the source library `/new-video` rounds pull from |
| `03-Design` | working files, exports from Figma |
| `04-Deliverables` | final files sent to the client |
| `05-Archive` | old versions, superseded work |

Verify with `ls` before moving on; 9p/drvfs writes occasionally need a retry.

## 3. Competitor research (deep, fanned out)

Produce `00-Brief/competitor-scan.md` — a source-backed competitive packet, not
a bare list. This reuses the established schema in
`.agents/Scrolls/research/company-research-process.md` (`marketPosition`,
`technographics`, `webPresence`, reviews) so the output stays consistent with
CRM company enrichment.

> **Budget — Heavy tier.** Deep research runs ≈ 100–150k tokens **per
> competitor** and a few minutes each. Cap it: research at most the **top 3**
> competitors deeply; list any others by name only. State this budget to the
> user before firing so they can trim the list.

1. **Assemble the target list.**
   - Start from the competitors named in intake (§1.3).
   - If none were named (or fewer than 3), **discover** them: `WebSearch` for
     the client's core service + industry + location (e.g. `"<industry>
     companies near <city>"`, `"<client offer> alternatives"`) and pick the
     top few real rivals. Confirm the shortlist with the user via
     `AskUserQuestion` before spending the research budget.
   - Cap at **3 deep** targets; keep the rest as name-only mentions.

2. **Fan out — one subagent per competitor (do NOT research inline).** Running
   deep-research serially in this session floods it with raw search results and
   blocks onboarding. Instead spawn a `general-purpose` subagent per competitor
   (send them in one message so they run concurrently). Give each a
   **fully-specified** prompt so `deep-research` doesn't stop to ask its own
   clarifying questions — include: the competitor name + domain, the client's
   name/industry/offer for context, and the exact schema fields to fill. Tell
   each subagent to invoke the `deep-research` skill (or `WebSearch`/`WebFetch`
   directly) and to **return only** the finished profile — cited, and with a
   confidence flag — mapped to these fields:

   - `identity` — legal/brand name, domain, HQ, socials.
   - `marketPosition` — positioning, target segments, differentiators,
     stated pricing/packaging, the gap the client can exploit.
   - `technographics` — visible stack (CMS, analytics, payments, chat).
   - `webPresence` — traffic/rank signal, top pages, content angles.
   - `reputation` — review rating + count, recurring praise/complaints.
   - `sources` — cited URLs + a per-profile A–D confidence score.

3. **Assemble** the returned profiles into
   `/mnt/a/Clients/<Client Name>/00-Brief/competitor-scan.md`: one `##` section
   per competitor with the fields above, a top **"Where <Client> wins"** summary
   of exploitable gaps across all rivals, and a name-only list of any
   uncovered competitors. Keep raw provider payloads out — store normalized
   facts with source + confidence, matching the research-process implementation
   notes.

4. If the user declined research or named no competitors and discovery found
   none, skip honestly and record "competitor scan: skipped" — never block
   onboarding on it.

## 4. Figma file (in the fixed clients project)

All client design files live in one Figma project — the **Figma clients
project** URL at the top of the clients index
(`.agents/knowledge-base/Scrolls/indexes/clients-index.md`). Each new client
gets a new design file there named `<Client Name>`. Figma's public REST API
cannot create files, so this step is MCP-first with a manual fallback — never
guess at undocumented endpoints.

1. `ToolSearch` for `+figma`. If only `authenticate` tools are present, ask
   the user to run `/mcp` and authenticate "claude.ai Figma", then re-run
   `ToolSearch`.
2. Inspect the tools that appear. If any can create a file in a team project,
   use it (target the clients project) and record the resulting file URL.
3. **Fallback (expected case):** give the user the clients-project link with
   the exact steps: *open the project → New design file → name it
   `<Client Name>` → copy the file URL*. Then ask for the file URL back via
   `AskUserQuestion` (they'll paste it as "Other" text).
4. Whatever the path, end this step holding a Figma file URL (or an explicit
   "skipped" if the user defers it — record that honestly).

## 5. Write the brief

Write `/mnt/a/Clients/<Client Name>/00-Brief/client-brief.md`:

```markdown
# <Client Name> — Client Brief

- **Onboarded:** <YYYY-MM-DD>
- **Figma file:** <url or "pending">
- **Asset folder:** A:\Clients\<Client Name>\
- **CRM record:** <link/id or "pending">

## Contact
<name, email, phone, role>

## Company
<industry, website, one-line description>

## Scope & services
<services, key deliverables, deadline>

## Brand
<existing assets or "from scratch", colors/fonts, style references>
Competitors: see [`competitor-scan.md`](./competitor-scan.md) <or "none / skipped">

## Commercials
<budget/package, billing contact, payment terms>

## Notes
<anything else from the interview>
```

## 6. Register in the roster index

Append a row to the **Active clients** table in
`.agents/knowledge-base/Scrolls/indexes/clients-index.md` (committed lane —
this is what future sessions read):

```markdown
| <Client Name> | <YYYY-MM-DD> | [Figma](<url>) | `A:\Clients\<Client Name>\` | pending | active |
```

## 7. CRM record (optional — never block on it)

A "client" in the CRM is a **`crm_companies`** row (there is no `crm_clients`
table; migration: `services/chat/chat-gateway/src/main/resources/db/migration/crm/V33__create_crm_schema.sql`).
Two real creation paths exist — pick by what's actually up:

1. **Backend running + CRM-write session available:**
   `POST /backend/crm/companies` with `{"name": "<Client Name>"}` (all other
   fields optional — `FrontendCompanyWriteRequest`). This is the preferred
   path: it emits the `company.created` lifecycle event + webhook fan-out.
   Handler: `AirtableCrmFrontendResourceController.createCompany`. The
   endpoint requires a session token with CRM write access — do not try to
   forge one; only use this path when a valid session is at hand.
2. **Only Postgres up** (`docker compose -f launch/compose.yaml ps postgres`):
   insert directly into `crm_companies`, modeled on
   `apps/app-shell-app/platform-ops/scripts/dev/backfill-docker-crm-data.mjs`
   (it shows how to resolve `organization_id`/`workspace_id` and exec psql).
   No auth needed, but this bypasses lifecycle events — note that in the brief.
3. **Neither up (the usual ad-hoc case):** leave the index's CRM column as
   `pending` and say so in the report. Onboarding never waits on the CRM —
   the brief + clients index are the system of record until the CRM row lands.

When a CRM record is created, update the CRM column in the clients index and
the `CRM record` line in the brief.

### 7a. Attach the research to the CRM company

If — and only if — a CRM write path from above is live, persist the §3 research
so it lives on the company record, not just in the brief file. There are two
homes; prefer the enrichment endpoint when the backend is up.

**Preferred (backend up) — the enrichment timeline.** `POST /backend/crm/companies/{companyRecordKey}/enrichment/attach`
lands the research packet in `crm_company_enrichment_results` under the
`competitor-research` provider, so it shows in the company detail **enrichment
timeline UI** (not just generic custom fields). Same session auth as the other
CRM writes (`requireCrmWriteAccess`). Body:

```jsonc
{
  "data": { /* the research packet, company-research-process.md shape */ },
  "summary": "optional — derived from data.identity/firmographics if omitted",
  "confidenceScore": 0.9   // optional, [0,1], defaults 0.9
  // providerRecordKey omitted → the competitor-research provider is auto-used
}
```

Re-attaching overwrites in place (one timeline entry per provider). Send one
`attach` call for the client company (with `marketPosition.competitors` = the
scanned rivals + the "Where <Client> wins" summary) and one per deep-researched
competitor company (its own full packet). Create the competitor `crm_companies`
rows first (§7 paths) if they don't exist yet.

**Fallback — `custom_fields_json`.** If the `attach` endpoint isn't available
(older backend, or psql-only), persist the same packet into the company's
`custom_fields_json` via `customFields` on `FrontendCompanyWriteRequest`, under
a stable `research` key, shaped by
`.agents/Scrolls/research/company-research-process.md`:

```jsonc
customFields: {
  research: {
    marketPosition: { competitors: [ /* [{name, domain, positioning, differentiator, gap, confidence}] */ ],
                      differentiators: [...], targetSegments: [...] },
    technographics: { ... }, webPresence: { ... }, reputation: { ... },
    sources: [ /* cited URLs */ ], scannedAt: "<YYYY-MM-DD>", scanScore: "A|B|C|D"
  }
}
```

**Which company gets what:**
- **The client company** gets `research.marketPosition.competitors` = the
  scanned rivals (name + domain + one-line gap) plus the "Where <Client> wins"
  summary. This is the row created in §7 paths 1–2.
- **Each deeply-researched competitor** (§3, top 3) should get its **own**
  `crm_companies` row with its full research packet in `customFields.research`.
  Create them the same way (`POST /backend/crm/companies` or the psql path),
  tag `customFields.relationshipToClient = "competitor"` and
  `customFields.competitorOf = "<Client Name>"` so the link is queryable
  (there is no first-class competitor relation table yet — this is the
  interim representation).

**The full-replace gotcha — do not skip.** `PUT /backend/crm/companies/{recordKey}`
replaces every column from the request body and replaces `custom_fields_json`
wholesale; it does **not** merge. To attach research to a company that already
exists (e.g. a competitor already in the CRM), you MUST:

1. `GET /backend/crm/companies/{recordKey}` and read its current `customFields`
   + all flat fields.
2. Deep-merge your `research` object into the existing `customFields` map.
3. `PUT` the **full** object back — every existing flat field unchanged, plus
   the merged `customFields`. A partial PUT silently nulls the omitted fields.

For a company you just created in this run, a single create call already
carries `customFields`, so no read-merge is needed. Only the update path needs
the GET→merge→PUT dance.

On the psql-only path, `custom_fields_json` is a plain JSONB column — write the
same object with `jsonb` set/merge (`custom_fields_json = custom_fields_json ||
'<research>'::jsonb`) modeled on `backfill-docker-crm-data.mjs`.

The `attach` endpoint (preferred path) has no full-replace hazard — it upserts
only its own timeline row and never touches the company's other fields, so no
GET→merge dance is needed there. The gotcha above applies only to the
`custom_fields_json` fallback via `PUT`.

## 8. Report

Summarize: folder path created, competitor scan (targets researched + where the
client wins, or skipped), Figma file URL, brief path, index row added, CRM
status — including whether research was attached to the client/competitor
company `custom_fields_json` (§7a) or left pending. List anything skipped or
pending so the user can finish it later.
