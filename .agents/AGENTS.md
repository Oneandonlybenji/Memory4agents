# AGENTS.md

## Repo identity

WA-AAS is a Bun + Turborepo monorepo with explicit architectural layers declared in `repo.manifest.json`.
Build inside the existing architecture. Do not create new root-level folders unless a task explicitly asks for it.

## Read this first

Before editing, read:

1. `repo.manifest.json`
2. `launch/boundaries.yml`
3. The relevant entry in `module-catalog.yml` (whole-read it only for repo-wide ownership work)
4. The nearest relevant `README.md` in the area you are changing

To find an existing topical index fast, open [`INDEX.md`](INDEX.md) — the master index of every `.agents/` index, each link-integrity rated 🟢/🟡/🔴. Regenerate it after adding or moving an index with `bun run index:check:write`.

Before turning a user request into a new task list or checklist, search the canonical checklist directories for existing in-progress work:

```bash
rg -n -i "<area|feature|route|service|task keywords>" .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps/*scrolls/checklists
rg -n "^- \\[ \\]" .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps/*scrolls/checklists
```

If a matching open checklist item already exists, continue and update that checklist instead of creating duplicate task planning.

**Track your work in a checklist.** For any multi-step or multi-file task, work against a checklist in the canonical lanes (`.agents/Scrolls/checklists/` or `.agents/knowledge-base/Scrolls/apps/<App>scrolls/checklists/`) — adopt the matching open one, or create one when none fits. Keep it as the live record of what you are doing: capture the steps as `- [ ]` items up front, and mark each `- [x]` the moment you finish it (not in a batch at the end), adding new items as scope emerges. A reader should be able to open the checklist mid-task and see exactly what is done, in progress, and remaining. Skip this only for genuinely trivial one-step changes, where a checklist file would be clutter.

If a nested `AGENTS.md` exists closer to the files you will edit, treat it as the more specific instruction source.

## Repo routing

- `apps/`: user-facing frontend workspaces and app-local assets
- `services/`: backend runtimes, pipelines, and service-owned operational tooling
- `libraries/`: shared runtime libraries, contracts, data helpers, content/schema packages, and checked-in artifacts (e.g. `libraries/artifacts/`)
- `design_system/base`: design-system source (tokens, styles) — surfaced via symlink from `apps/app-shell-app/design_system`
- `env/`: environment and infrastructure contracts
- `launch/`: root runtime config, compose, `boundaries.yml`, tsconfig, and lint config

Use `module-catalog.yml` to locate the owning module, path, owner, and status before creating a new file or moving code.

## Architecture rules

Follow `launch/boundaries.yml` exactly:

- `apps/**` must not import `services/**`
- `apps/subapps/*/**` must not import other subapps directly
- `domains/**` must stay pure and must not import app, service, platform, or infra code
- `infra/**` must not import product code from `apps/**` or `services/**`

Keep apps, services, domains, libraries, platform, tools, and infra separate.
Prefer generated clients/contracts over hand-written duplicates.

## Estimate cost up front (tokens + time)

Before non-trivial work, state a rough token budget and wall-clock estimate so scope can be corrected early; re-estimate if scope grows. Both are order-of-magnitude — pick a tier, don't bill.

- **Tokens** (≈ 4 chars/token): Light < 30k (single-file edit, one `rg` + read), Moderate 30–150k (multi-file change in one module + scoped checks), Heavy 150k+ (cross-cutting, full `build`/`qa` logs, multi-agent fan-out).
- **Time** (wall-clock; builds dominate): Quick < 1 min (edits, `lint`/`check-types`/`test:changed`), Short 1–5 min (`qa:fast`, single Next app build), Long 5 min+ (full `build`/`qa`, backend build via chat-gateway ~16 min cold).

Surprise costs: whole-reading a big index (grep `.agents/MEMORY.md` ~18k tokens instead of reading it) and cold builds (warn before any Long-tier build).

## Verification

Run the smallest relevant checks for the area you changed. Run broader repo checks when the change affects shared architecture, routing, contracts, or workspace layout.

Core repo checks:

- `bun run check:repo-structure`
- `bun run lint`
- `bun run check-types`
- `bun run test:changed`

Targeted checks to use when relevant:

- `bun run quality:shell`
- `bun run qa:fast`
- `bun run security:secrets`

Use app-, service-, or package-local `test`, `lint`, and `check-types` scripts where they exist.
Add or update tests with every feature.

## Docs and ADRs

Update the nearest README when behavior, ownership, commands, or placement rules change.
Add or update an ADR when making an architectural decision that changes boundaries, ownership, runtime policy, or data flow.

Generated reports, audits, indexes, strategies, machine-readable exports, run evidence, and report helper scripts belong under `.agents/reports/<category>/`, not directly under `.agents/reports/` and not in the repo root. Use `.agents/reports/README.md` for the category map and `.agents/reports/REPORTS_MANIFEST.csv` when tracing old flat paths. Common routing:

- App-specific reports: `.agents/reports/app-chat/`, `app-crm/`, `app-customer-success/`, `app-finance/`, `app-game/`, `app-product/`, or `app-project-management/`.
- App Shell, frontend, design-system, Creative, UI, performance, and image reports: `.agents/reports/frontend-and-design/`.
- Docker, CI/CD, Cloudflare, server launcher, build, script, and platform ops reports: `.agents/reports/platform-and-devops/`.
- Database, RLS, SQL, SOC, security, and compliance reports: `.agents/reports/data-security-compliance/`.
- Agent/model plans: `.agents/reports/agents-and-models/`.
- CSV/JSON outputs: `.agents/reports/data-exports/`.
- Screenshots, HARs, diagnostics, logs, and run evidence: `.agents/reports/evidence-and-runs/`.
- Report support scripts: `.agents/reports/scripts-and-tools/`.

New app-specific checklist Markdown belongs under `.agents/knowledge-base/Scrolls/apps/<App>scrolls/checklists/` (the old `.agents/apps/<App>scrolls/` lane was retired 2026-07-22). Other active standalone execution checklists belong under `.agents/Scrolls/checklists/`; promote stable repo-wide checklist-shaped references to `.agents/knowledge-base/Scrolls/checklists/`. Do not create app-, service-, package-, design-system-, or tmp-local checklist files. If preserving source provenance matters, place the checklist under `by-source/<original-repo-path>/` inside the correct Scrolls checklist area.

Checklist-shaped report artifacts may live under `.agents/reports/checklists/`, but active execution checklists should use the Scrolls checklist locations above unless the user explicitly asks for a report-lane checklist.

For specialized frontend work, use the shared `.agents/agents/.agent.frontend/`
pod plus the owning app pod. Use an app-local `ui-agent.md` or `ux-agent.md`
only when that file already exists; do not create duplicate per-app agent files
solely for naming parity.

## Figma, Plugin, And Design System Checklist

Before creating or changing Figma, plugin, UI, or design-system work, run this sweep and apply the relevant items.

Figma plugin readiness:

- Check whether the local Figma bundle is a real plugin or only a generated Next prototype.
- If real plugin work is requested, require `manifest.json`, `main`, `ui`, `documentAccess: "dynamic-page"`, explicit least-privilege `networkAccess`, and typed plugin/UI messaging.
- Do not store secrets in plugin or UI code.
- Use shared plugin data namespaces when metadata must be persisted.

Figma best practices:

- Reuse existing Figma libraries, variables, styles, and components before creating new ones.
- Use Code Connect mappings for production React components where a live Figma file is available.
- Ask for a node-specific Figma URL when Code Connect or component inspection needs one.

Design-system alignment:

- Prefer `@wa-aas/design-system-base` tokens and `@wa-aas/ui` components.
- Keep generated Figma tokens isolated until promoted into stable semantic/component tokens.
- Avoid raw generated colors in production UI.
- Keep app-specific CSS scoped to app roots.

Critical app sweep:

- Check `apps/app-shell-app`, `apps/chat-app`, `apps/crm-app`, `apps/creative-app`, `apps/finance-app`, `apps/project-management-app`, `apps/tech-app`, `libraries/platform/public-ui`, `libraries/platform/ui`, and `design_system/base`.
- Verify keyboard access, accessible names, focus-visible states, target sizes, dark mode, forced-colors, reduced-motion, and responsive states.

Checklist placement rule:

- New active design-system execution checklists belong under `.agents/Scrolls/checklists/`; durable checklist-shaped references belong under `.agents/knowledge-base/Scrolls/checklists/`.
- App-specific checklist Markdown belongs under `.agents/knowledge-base/Scrolls/apps/<App>scrolls/checklists/`.
- Do not create local checklist files under app/design-system folders unless the user explicitly asks for implementation documentation there too.

ADR locations already exist in this repo, including:

- `.agents/Scrolls/architecture/adrs/`
- service-local ADR files under the owning subtree

Prefer extending the ADR/doc location already used by the area you are changing.

## Completion checklist

- Code is placed in the allowed folder.
- Imports respect `launch/boundaries.yml`.
- Tests and checks pass, or a clear reason is documented.
- README/docs/ADR updates are included when needed.
- No secrets are committed.
