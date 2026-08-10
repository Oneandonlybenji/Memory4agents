# Product ↔ Cross-App Integration — Improvement Strategy

_Status: proposal · 2026-06-10 · scope: how the product surface connects to CRM, creative, project-management, finance, customer-success_

## TL;DR — the recommendation

The product surface already has **one mechanism that works**: a frontend **deep-link handoff** where a product offer carries route paths (`crmPath`, `chatPath`, `projectManagementPath`) into other apps and the user clicks through. This is proven end-to-end for the Solar / Your Solar Info niche.

**Improve _that_ mechanism — don't replace it with the event/workflow platform.** The Temporal event-workflow infra (`WORKFLOW_DOMAIN` events → router → outbox → workflow) looks like the "grown-up" pattern the other apps use, but it is **~80% non-functional today**: of ~15 routed workflow types, only 3 have real implementations; the rest resolve to `PlatformEventDynamicWorkflow`, a verified no-op that registers a signal handler and `await`s for 30 days doing nothing (`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventDynamicWorkflow.kt:9-38`). Telling product to emit `WORKFLOW_DOMAIN` events to "match the other apps" would add a `product.*` prefix to a graveyard.

So the strategy is staged by **confidence and proven value**, not by sophistication:

| Phase | What | Why now |
| --- | --- | --- |
| **1. Harden the handoff contract** | Type and validate the cross-app links; add a shared linkage object + back-references | The links are bare strings today; this is real, shippable, and fixes the actual weakness |
| **2. Make handoffs bidirectional & observable** | Target apps resolve the linkage, render "came from product", emit a real receipt event | Closes the loop so CRM/projects/creative know _which offer_ spawned a record |
| **3. Event-driven escalation — only where a consumer exists** | Promote a handoff to a backend event _only_ when a concrete consumer does real work | Avoids stub theater; each event must earn its place |
| **Gated. Finance & customer-success** | Define the contract shape now, wire surfaces later | Deferral is a _documented decision_, not an oversight — gated on data existing |

---

## Where things actually stand (verified)

**The working mechanism — frontend deep-link handoff.** Product owns its data behind `/backend/product` (Kotlin library in chat-gateway). Each offer record embeds navigation pointers into other surfaces:

```ts
// libraries/contracts/product/src/index.ts:102-123
interface ProductApiOfferRecord {
  crmPath: string;                 // "/crm/niches?selected=niche-solar-residential"
  chatPath: string;                // "/chat?niche=solar&nicheId=..."
  projectManagementPath: string;   // "/projects/tasks?project=...&nicheId=..."
  projectRoot: string;
  // no financePath, no successPath
}
interface ProductApiCreativeActionRecord {
  actionType: "creative-import" | "crm-review" | "chat-room" | "project-task" | string;
  targetPath: string;
}
```

The product UI renders these as buttons (`apps/product-app/src/app/pages/OfferManagementPage.tsx`); the user clicks and lands in the target app, which owns the operation. Proven for Solar (`.agents/Scrolls/archive/checklists/YOUR_SOLAR_INFO_CROSS_APP_LINKAGE_CHECKLIST.md`, 100% complete for CRM/Chat/Projects).

**What's suboptimal about it — this is the real target:**

1. **The links are untyped, unvalidated strings.** `crmPath` is a bare `string`. Nothing guarantees it points at a real CRM route, nothing validates the query params, and a route rename in `crm-tool` silently breaks the handoff with no compile-time signal.
2. **The handoff is one-directional and amnesiac.** Product points _at_ CRM, but when CRM creates a contact from that click, **CRM cannot tell which offer sent the user**. There is no shared linkage id, no back-reference. You can't answer "show me every CRM record that originated from product offer X."
3. **No receipt / observability.** Product emits `product.navigation.viewed` (analytics lane only). Nothing records that a handoff was _completed_ on the receiving side. The funnel from "offer → clicked → record created in target app" is invisible.
4. **Creative actions declare intent but nothing consumes the intent.** `actionType: "creative-import"` is a label; there's no contract for what creative does on receipt.

**What is _not_ a gap (don't "fix" these):**

- **Finance and customer-success have no product pointers — on purpose.** The Solar linkage checklist (lines 70-79) records the decision: finance gets no dedicated surface "until live Finance workflow data exists"; customer-success comes "after CRM/Chat runtime proof creates real support handoff data." The finance/CS contracts are even imported in `apps/product-app/src/app/tsconfig.json` but intentionally unused. These are **gated, not forgotten.**
- **The event/Temporal platform is not under-adopted by product specifically — it's under-built globally.** See TL;DR. Joining it today buys nothing.

---

## Phase 1 — Harden the handoff contract (do this first; real and shippable)

Goal: make cross-app links typed, validated, and carry a durable linkage identity. No backend workflow work.

1. **Replace bare-string paths with a typed `CrossAppHandoff` contract** in `libraries/contracts/product` (or a new `libraries/contracts/cross-app` shared by all surfaces):
   ```ts
   interface CrossAppHandoff {
     target: "crm" | "chat" | "projects" | "creative" | "finance" | "customer-success";
     route: string;            // still a string, but built by a typed route helper
     linkageId: string;        // stable id for this product→target relationship
     sourceRef: { app: "product"; entity: "offer" | "catalog" | "sku"; id: string };
     intent?: string;          // replaces ProductApiCreativeActionRecord.actionType
   }
   ```
2. **Build routes through the target app's exported route helpers**, not hand-assembled query strings, so a rename in `crm-tool` is a compile error in the contract layer, not a silent 404. (The boundary rule forbids `apps/**` importing each other, but route _builders_ belong in each app's published `*-contracts` package — that's the allowed shared layer.)
3. **Stamp a `linkageId` on every handoff** so the relationship has identity before the user even clicks. This is the seed for Phase 2's back-reference.
4. **Add a contract test** asserting every emitted handoff resolves to a known route in the target contract (extend `apps/product-app/src/app/route-contract.test.ts`).

Exit criteria: every cross-app link is typed, carries a `linkageId` + `sourceRef`, and is covered by a test that breaks if a target route disappears.

## Phase 2 — Close the loop (bidirectional + observable)

Goal: the receiving app knows where the user came from, and the completed handoff is visible.

1. **Target apps resolve the `linkageId`** on arrival (read it from the query param) and persist it on whatever they create — the CRM contact, the project task, the creative asset gets a `sourceLinkage: { app: "product", offerId, linkageId }`.
2. **Render provenance** in the target app ("Created from product offer ‹name›") so the link is human-visible both directions.
3. **Emit one real receipt event** — `product.handoff.completed` — written by the _target_ app when it creates a record from a linkage. This is an analytics/operational event with a real consumer (the funnel report), **not** a `WORKFLOW_DOMAIN` event routed to a stub.
4. **Add a back-reference read path**: product can query "records spawned from offer X" by `linkageId`. This is the first genuinely new capability for the user.

Exit criteria: from a product offer you can see which CRM/project/creative records it produced, and vice versa.

## Phase 3 — Event-driven escalation, gated on a real consumer

Only after Phases 1–2, and only per-handoff where automation earns its place.

- **Rule: no event without a consumer that does real work.** A handoff graduates from "user clicks a link" to "backend event triggers automation" **only** when there is a concrete activity to run on receipt (e.g. auto-create the project task instead of making the user click). Until that activity exists, stay on the deep-link.
- If/when you do add a `WORKFLOW_DOMAIN` event, implement a **real** workflow (model it on the 3 that exist — `CrmSnapshotImportWorkflowImpl`, `FinanceSnapshotIngestionWorkflowImpl`), not the dynamic stub. Wiring the catalog entry + router branch is the easy 20%; the workflow impl is the part that matters.
- Track separately: the platform-level decision of whether to finish or retire `PlatformEventDynamicWorkflow` is **out of scope for product** — flag it to the platform owners rather than building on top of it.

## Gated track — Finance & Customer-Success

Honor the documented deferral; don't slot these in as oversights.

- **Now:** define the `CrossAppHandoff` shape for `finance` and `customer-success` targets (cheap, contract-only) so they're ready.
- **Trigger to build the surfaces:** the preconditions already written down — finance once "live Finance workflow data exists"; CS once "CRM/Chat runtime proof creates real support handoff data." When a phase ships that produces that data, the gate opens.
- If you believe a gate should open _now_, make that argument explicitly against its precondition — don't silently wire it up.

---

## Sequencing & cost

- **Phase 1:** moderate, contract + product-app only, no backend runtime. Highest value-to-risk.
- **Phase 2:** moderate-heavy, touches each target app (crm/projects/creative) to persist + render the linkage; coordinate per owning team.
- **Phase 3:** per-handoff, heavy only where a real workflow is built; otherwise skip.
- **Gated track:** trivial contract work now; surface work deferred behind stated conditions.

## Open questions for the user

1. **Scope of Phase 1's contract** — keep it in `libraries/contracts/product`, or promote a shared `libraries/contracts/cross-app` that all surfaces import? (Recommend shared, since the linkage object is symmetric.)
2. **Who owns the back-reference store** in Phase 2 — does product query each target app's API, or is there a shared linkage table? (Affects the boundary story.)
3. **Is the finance/CS deferral still correct** as of today, or has live finance/support data arrived that opens the gate?
