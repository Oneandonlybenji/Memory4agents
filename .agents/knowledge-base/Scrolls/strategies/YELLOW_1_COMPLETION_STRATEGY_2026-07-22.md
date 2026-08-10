# Yellow 1 Completion Strategy - 2026-07-22

Status: approved execution design; implementation and proof remain open in the live checklist

## Artifact chain

- Audit report: [YELLOW_1_CLOSEOUT_AUDIT_2026-07-22.md](../../../reports/checklists/YELLOW_1_CLOSEOUT_AUDIT_2026-07-22.md)
- Audit checklist: [yellow-1-closeout-audit-2026-07-22.md](../../../Scrolls/checklists/yellow-1-closeout-audit-2026-07-22.md)
- Live completion checklist: [YELLOW_1_COMPLETION_EXECUTION_CHECKLIST_2026-07-22.md](../../../Scrolls/checklists/YELLOW_1_COMPLETION_EXECUTION_CHECKLIST_2026-07-22.md)

## Objective

Bring every checklist in the 2026-07-22 Yellow 1 audit snapshot to an honest terminal disposition without mass-flipping checkboxes or confusing source proof with runtime acceptance. A terminal disposition is one of:

1. complete with verifier-readable evidence in the owning checklist;
2. superseded or folded into a named owner checklist with the old lane retired;
3. intentionally retained as an active owner checklist with every remaining blocker named, owned, dated, and assigned a retry condition.

Yellow 1 is a dynamic queue, so success is measured against the audited 117-path snapshot. Newly created yellow checklists are tracked separately and do not reopen this program unless explicitly adopted.

## Baseline

The canonical runner command was:

```bash
bun run --cwd launch checklists:codex:yellow -- --target 1 --json
```

| Metric | Audit snapshot |
| --- | ---: |
| Checklists | 117 |
| Checked rows | 2,465 |
| Open rows | 3,545 |
| Completion | 41.0% |
| Estimated Codex tokens | 30,913,000 |
| Estimated total model tokens | 46,758,000 |

The audit found 1,226 generated `Verification Follow-Up - Yellow Still` rows across 88 checklists. Thirty-six checklists contain only those generated rows, and 21 more mixed checklists have five or fewer substantive rows. Those 57 checklists are the highest-return first closure set, but their 52 substantive rows must still receive the proof lane they require.

## Target state

| Dimension | Exit target |
| --- | --- |
| Audit coverage | All 117 snapshot paths have one terminal disposition |
| Generated rechecks | Zero unexplained generated follow-ups; any retained row points to the originating item and an explicit evidence gap |
| Ownership | No source checklist is duplicated by an umbrella or shard without a named source-of-truth relationship |
| Local implementation | Focused tests/builds pass for every changed owner surface |
| Runtime | Exact checkout, mount, host, route, auth state, and revision are recorded where runtime proof is required |
| Security/data | Restricted-role, cross-tenant, RLS, DB, retention, or recovery claims have their own evidence |
| External blockers | Provider, secret, DNS, device, production, and approval blockers retain an owner, last-attempt date, and retry condition |
| Generated state | RYG refresh runs only at controlled batch boundaries after checklist evidence is stable |

## Operating principles

1. **The 117 source checklists remain authoritative.** The completion checklist coordinates batches; it does not copy the 3,545 source rows.
2. **Fix verification before editing hundreds of rows.** A checked originating row must be evaluated with its bounded nested evidence, while vague prose remains unverified.
3. **Use small batches.** A batch contains at most five source checklists unless it is a read-only generator/index family with one shared proof command.
4. **One writer per checklist.** Concurrent agents may scout different files, but they must not edit the same checklist or generated RYG index.
5. **Keep proof lanes separate.** Source/test, local HTTP, authenticated browser, backend/API, database/security, deployed/public, and external-provider evidence are not interchangeable.
6. **Close owners before umbrellas.** Focused implementation checklists close first; parent campaign and strategy rows close only after their children reconcile.
7. **Do not implement declined ownership by accident.** A `DECLINED`, duplicate, dead mirror, or native-app port row needs an explicit disposition, not a new API created only to satisfy a checkbox.
8. **Refresh at boundaries, not continuously.** Repeated refreshes before verifier stabilization recreate synthetic yellow work and obscure concurrent source changes.
9. **Preserve evidence in the owning row.** Put exact paths, commands, results, environment, dates, and blockers directly beneath the checkbox that makes the claim.

## Execution sequence

### Phase 0 - stabilize the verifier and baseline

The highest-leverage implementation seam is:

- `services/project-management/project-mangement-service/checklist-refresh/src/verify.js`
- `services/project-management/project-mangement-service/checklist-refresh/src/index.js`
- `services/project-management/project-mangement-service/checklist-refresh/scripts/verify-smoke-test.js`

There are two verifier defects to repair. First, extend parsing so a checkbox owns a bounded block of immediately indented evidence/proof lines. That context may establish an existing path or an exact passing command, but it must not turn generic narrative into success. Second, repair wrapper root discovery: `launch/` has its own `repo.manifest.json` and `module-catalog.yml`, so the launch alias currently treats `launch` as `repoRoot` and reports valid root `.agents/...` evidence as missing. `--code-root ..` does not change the root used by path-evidence resolution.

Add regression coverage for:

1. a checked row with an existing repo path in nested evidence;
2. a checked row with an exact command and passing result in nested evidence;
3. a checked row with vague narrative only;
4. a generated follow-up block that is excluded from originating-task verification;
5. a missing or stale path that remains `Missing`;
6. a nonstandard `[i]` or `[~]` marker that is reported for explicit disposition.
7. a root `.agents/...` evidence path invoked through the launch wrapper.

Dry-run the new verifier against the 36 follow-up-only checklists. Review the delta before allowing `index.js` to rewrite generated follow-up blocks. Reconcile the two files that moved ahead of the audit snapshot: `AGENTS_DOCS_REORG_PHASE_5.md` and `app-page-hydration-index-checklist-2026-07-21.md`.

**Exit gate:** regression tests pass; the 36-file dry run distinguishes proven rows from real gaps; no source checkbox is changed by inference; a fresh canonical Yellow 1 snapshot is captured.

### Phase 1 - verification-first closures

Start with the 36 follow-up-only checklists, then the 21 mixed checklists with five or fewer substantive rows. Highest-return first batch:

- `all-apps-tools-data-model-improvement-checklist-2026-07-17.md`
- `bun-build-all-scope-drift-elimination-checklist-2026-06-30.md`
- `tool-folder-launchpad-integration-checklist-2026-07-04.md`
- `starter-template-backport-checklist-2026-07-21.md`
- `design-system-consumption-drift-spark-checklist-2026-07-21.md`
- `windows-desktop-media-organizer-checklist-2026-07-15.md`

After those, process Lead Caravan evidence-only checklists, route/index generators, then the remaining verify-only lane in the audit report. For each source checklist:

1. run the path-scoped verifier;
2. run the exact owner test/build/generator command;
3. add dated evidence to the originating row;
4. leave unsupported rows open;
5. refresh only after the batch is stable;
6. record the before/after checked, substantive-open, generated-recheck, and blocker counts.

**Exit gate:** all 40 audit-classified verify-only checklists have either closed or moved to a named implementation/runtime blocker with no evidence-only ambiguity.

### Phase 2 - dispose overlaps and superseded lanes

Resolve the 23 superseded/overlap checklists before broad implementation:

- Finish the five live rows in `AGENTS_DOCS_REORG_PHASE_5.md`, then fold or retire the Phase 4 lane.
- Treat `backend-hydration-conversion-checklist-2026-07-21.md` as the parent campaign rather than a second per-page backlog.
- Disposition hydration shard 15 first, then shards 01 and 08, followed by shards 10 and 12.
- Map native-app ports and deliberately declined Product, Chat, CRM, Creative, and Projects rows to the receiving owner checklist or a documented no-op.
- Keep repo-wide improvement, routing, shared-primitives, RBAC/RLS, and CTO checklists as acceptance umbrellas only.

A lane may be retired only after its remaining rows are present in the named owner checklist or explicitly rejected with rationale. Link both directions before archival.

**Exit gate:** all 23 overlap lanes have one canonical owner; no active open row exists only in a retired or duplicate checklist.

### Phase 3 - bounded local implementation

Execute the three audit-classified bounded lanes independently:

1. `AGENTS_DOCS_REORG_PHASE_5.md`: merge residual `.agents/apps` lanes, update references, and regenerate its indexes/memory artifacts.
2. `crm-competitor-research-enrichment-2026-07-16.md`: repair the Drizzle company mirror and current `module-catalog.yml` path, compile, then prove a live round trip.
3. `PROJECTS_ADMIN_ACCORDION_COMPLETION_CHECKLIST_2026-07-21.md`: finish one approval/OAuth/SLA/email-in capability at a time with contract, app, runtime, and provider proof as applicable.

**Exit gate:** each bounded checklist is complete or its remaining item has been reclassified into the exact runtime/external lane with an owner and retry condition.

### Phase 4 - focused implementation programs

Run the 18 large local implementation checklists as separate Git lanes with selected paths and budgets. Group them by owner, but do not combine their proof:

| Program | Primary work |
| --- | --- |
| CRM | Account Play/MEDDPICC, pipeline, deferred-route behavior |
| Backend hydration | Genuine missing backend contracts and owning native-app ports |
| Platform quality | Boundary rules, strict quality gates, script metadata, mirrored components |
| Experience platform | Notifications, event instrumentation, loading experience, Chat intent/tool routing |
| Product surfaces | Game title studio, desktop organizer roadmap, project-management Kotlin generation |

Use a dedicated worktree/Git lane when the implementation touches multiple modules. Update source checklists only after the relevant changed-surface tests pass.

**Exit gate:** all 18 programs close or retain only separately classified runtime, security/data, or external blockers.

### Phase 5 - runtime, external, security, and data proof

Process the 29 runtime/external and four security/data checklists only in an environment that can produce their actual proof. Required families include:

- exact Docker bind mount, rebuilt container, HTTP, and authenticated browser behavior;
- Square keys, webhooks, Apple Pay, real-device charge/refund evidence;
- Figma and other provider OAuth/secret-store provisioning;
- public host, DNS, TLS, Lighthouse, Search Console, Bing, and share-token behavior;
- cross-tenant, wrong-owner, restricted-role, RLS, API, and DB matrices;
- SOPS recovery, branch protection, restore drills, RTO/RPO, retention, and production promotion decisions.

Do not substitute a source test for these lanes. If authority or environment access is missing, keep the source row open and record the exact external action required.

**Exit gate:** each of the 33 checklists has current proof at its required layer or a durable owner-accepted blocker with date and retry condition.

### Phase 6 - reconcile and close the audited snapshot

1. Re-run the canonical Yellow 1 runner and compare it with the 117-path audit appendix.
2. Confirm every snapshot path is complete, superseded/retired with backlinks, or an owner-accepted terminal blocker.
3. Run path-scoped verification for every checklist changed in the final batch.
4. Refresh the generated checklist index once after source state is stable.
5. Re-run coverage checks and record final counts in the audit report, strategy, and completion checklist.
6. Use the canonical Green coordinator only for genuinely complete selected checklists; archival is a separate, authorized action.

**Exit gate:** all target-state rows are satisfied and the completion checklist contains final counts plus links to each unresolved owner-accepted exception, if any.

## Proof ladder

| Lane | Minimum acceptable evidence |
| --- | --- |
| Checklist verification | From repo root: `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/verify.js --checklist .agents/Scrolls/checklists/<file>.md --path-only` plus reviewed result; restore the launch alias after Phase 0 fixes root discovery |
| Source/test | Exact changed-surface test command, exit result, date, and relevant file paths |
| Build | Owning package build/type command; document hollow or unrelated green scripts |
| Local runtime | Checkout/revision, wrapper, bind mount, host/port/route, auth state, response/rendered behavior |
| Browser | Authenticated identity/entitlement, route, desktop/mobile state, interaction, console/hydration result |
| Backend/API | Endpoint, identity, request/response, durable mutation/readback, and failure behavior |
| Database/security | Role/tenant, query or migration, expected allow/deny, persisted result, rollback/retention behavior |
| Deployed/public | Deployment revision, DNS/TLS/edge owner, route, content type/redirect, rendered browser state |
| External provider | Provider app/account, credential reference, webhook/device flow, timestamp, and owner |

## Batch accounting

At every phase boundary record:

| Metric | Required value |
| --- | --- |
| Snapshot checklists closed | Count and paths |
| Snapshot checklists transferred/retired | Count, old path, new owner path |
| Substantive open rows | Count excluding generated follow-ups |
| Generated follow-up rows | Count and verifier result distribution |
| Runtime/external blockers | Count, owner, last attempt, retry condition |
| New Yellow 1 entrants | Counted separately from the 117-path program |
| Source/index drift | Zero unexplained drift at the boundary |

## Stop conditions

- Stop a batch if its source checklist changed concurrently; re-read and re-scope before editing.
- Stop automatic checkbox edits when verifier evidence is ambiguous, stale, or points outside the exact checkout.
- Stop runtime claims when the live mount, revision, auth state, or route owner cannot be proven.
- Stop overlap retirement if any source row lacks a receiving owner or explicit no-op decision.
- Stop a large implementation batch if it crosses undeclared module boundaries or lacks a selected Git lane.
- Do not refresh while concurrent checklist writers are active or before verifier follow-up behavior is understood.
- Do not archive from Yellow; completion proof and the Green coordinator are separate gates.

## Completion decision

The program closes only when the audited 117 paths satisfy the target state. A lower global Yellow 1 count alone is not sufficient because new checklists can enter and old checklists can leave the dynamic queue. Conversely, newly created Yellow 1 work does not prevent closure of this fixed audit cohort when it is clearly accounted for separately.
