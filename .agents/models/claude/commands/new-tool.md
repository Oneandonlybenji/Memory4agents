---
description: Interview me for a new tool, create or backfill its launch capsule, and optionally graduate it into an Airtable-backed writable tool or native App Shell page
argument-hint: [tool-name] [optional-airtable-url]
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, AskUserQuestion, Skill(db-change, design-tokens, verify)
---

Create or continue a tool under `tool/<slug>/`. Default to the current
launch-capsule flow: `tools:create` creates the business/runtime contract,
generic landing page, sandbox micro-app validation files, and Docker compose
registry entry. Use the Airtable `_tool-template` path only when the user
explicitly needs a writable CRUD tool backed by an Airtable intake run.
Optional args: **$ARGUMENTS** (tool name and/or Airtable URL).

Primary scripts:

- `bun run tools:doctor` — read-only audit of tool folders, launch capsules,
  compose/runtime files, sandbox manifests, and App Shell graduation readiness.
- `bun run tools:create -- --slug <slug> --name "<Name>"` — deterministic
  launch capsule + generic runtime scaffold.
- `bun run tools:build-from-idea -- <slug> --dry-run` — App Shell graduation
  planner from `tool/<slug>/launch.json`.

Writable CRUD scaffold: **`tool/_tool-template/`** (see its README).
`tool/event-management/` and `tool/personal-workbench/` are the reference
bespoke runtimes.

## 0. Check for existing work

```bash
rg -ni --no-ignore --hidden "<tool name|base id|keywords>" \
  .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps/*scrolls/checklists tool/
```

If an open checklist or an existing intake run matches, continue it instead of
duplicating. Track this build in
`.agents/Scrolls/checklists/tool-folder-launchpad-integration-checklist-2026-07-04.md`
(new round) or a tool-specific checklist for large builds.

Run the doctor before deciding whether to create, backfill, or graduate:

```bash
bun run tools:doctor -- --slug <slug>
```

## 1. Interview (ask before building)

Use `AskUserQuestion` for anything not already given:

1. **Tool name + slug** — folder becomes `tool/<slug>/`.
2. **Lifecycle path** — launch capsule/generic runtime, native App Shell page,
   or writable Airtable CRUD runtime.
3. **Business workflow** — persona, problem, primary action, success metric,
   inputs, outputs, sensitive fields, owner, and category.
4. **Auth/billing posture** — `session-onboarding`, `platform-admin`, or
   `local-only`; billing mode `none`, `deferred`, `test-required`, or
   `paid-required`.
5. **Airtable URL and credentials** — only for writable Airtable CRUD tools.
   If needed, confirm `AIRTABLE_API_KEY` (or `AIRTABLE_PAT`/`AIRTABLE_TOKEN`) is
   set before intake. Without it, stop and ask for the key.
6. **Records + hub table** — only for Airtable CRUD tools; decide
   `--fetch-records` vs schema-only and the master-detail hub table.

Do not manually pick a port. `tools:create` and
`tool/scripts/generate-tool-compose.mjs` preserve `ports.generated.json` and
claim the next stable 45xx slot.

## 2. Create or backfill the launch capsule

For a normal launch capsule:

```bash
bun run tools:create -- \
  --slug <slug> \
  --name "<Tool Name>" \
  --category "<Category>" \
  --description "<one-line summary>" \
  --persona "<primary user>" \
  --problem "<painful workflow>" \
  --primary-action "<main action>" \
  --success-metric "<proof metric>"
```

For an existing tool folder with missing capsule/runtime files:

```bash
bun run tools:create -- --slug <slug> --name "<Tool Name>" --backfill-missing
```

Then:

```bash
bun run tools:doctor -- --slug <slug>
bun run tools:index:check
```

## 3. Airtable-only path: run intake and instantiate writable CRUD

Skip this section unless the user asked for an Airtable-backed writable tool.

```bash
bun run --cwd services/App-Shell/model-management airtable:intake -- \
  --airtable-url <url> --fetch-metadata --fetch-records --plan-only
```

Runs land in `tool/airtable-intake/<base-slug>/`: `manifest.json`,
`metadata.json`, `sql/`, `docker/`, `ui/`, `agent-prompt.md`, and (with
`--fetch-records`) `records/<tableId>.json` dumps. Verify `metadata.status`
is `fetched` before continuing; drop `--fetch-records` for schema-only. Keep
record dumps out of git; they routinely contain PII.

Validate generated SQL in the review sandbox, never live Postgres:

```bash
docker compose -f tool/airtable-intake/compose.yml up -d --force-recreate
docker logs airtable-intake-review | grep intake-review   # WARNINGs = broken SQL
```

The run must load as schema `airtable_<slug>` with no warnings.

Instantiate the writable template over the launch capsule:

```bash
cp -r tool/_tool-template/{Dockerfile,serve.mjs,public,scripts,data} tool/<slug>/
INTAKE_DIR=tool/airtable-intake/<base-slug> BASE_NAME="<Tool Name>" HUB_TABLE="<Hub>" \
  bun tool/<slug>/scripts/build-seed.mjs
bun tool/<slug>/scripts/vendor-tokens.mjs        # fresh DS token snapshot
```

Then:
- Build `data/seed.example.json`: rerun build-seed with
  `RECORDS_DIR= OUT_PATH=tool/<slug>/data/seed.example.json` (schema-only, no
  PII) — that file is committed; the real `seed.json` stays gitignored via the
  template's `data/.gitignore`.
- Smoke it uncontainerized: `bun tool/<slug>/serve.mjs` and click through the UI.

The SPA is schema-driven and already DS-styled (vendored tokens + ui-kit
component patterns); customize copy/branding only if asked. If you touch
styling, honor the `design-tokens` skill — component CSS consumes DS
variables, never raw values.

## 4. Containerize + verify

For writable Airtable CRUD tools:

```bash
docker compose -f tool/<slug>/compose.yml up -d --build
bun run tools:doctor -- --slug <slug>
bun tool/scripts/smoke-tool.mjs <slug> <port>
```

The smoke script is the acceptance gate: container healthy, API + SPA serve,
and a POST-to-host-seed-to-DELETE round trip proves the bind mount.

For generic launch capsules, use the fleet lane instead:

```bash
bun run tools:docker:check
bun run tools:docker:up
bun run tools:docker:smoke
```

## 5. Wire in + record

1. **Native App Shell page** (optional — ask): run
   `bun run tools:build-from-idea -- <slug> --dry-run`, review the generated
   prompt, then run without `--dry-run` only when the user wants App Shell
   graduation.
2. **Tools catalog**: native pages register with `href`; sandbox carryover
   entries use `path`. Do not duplicate routes.
3. **Tools indexes**: run `bun run tools:index:check`; run
   `bun run tools:index` only when refresh is explicitly part of the change.
4. **Checklist**: mark the round's items done as you finish them.
5. **Verify** per the `verify` skill: `node --check` on touched scripts,
   `bun run tools:doctor -- --check`, `bun run tools:index:check`, and
   `bun run security:secrets`. Add sandbox/App Shell lint or type checks when
   catalog or UI files changed.
