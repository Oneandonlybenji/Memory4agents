# Algorithm Hardening — codegen / aggregation (index generation)

**Generated:** 2026-07-10 · **Category 16/19** · **6 algorithms · 42 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](../ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](../ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category codegen-aggregation-index-generation`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Generators must be deterministic (same input → byte-identical output) and idempotent, and should ship a `--check` mode so CI can detect drift. Preserve any manual/hand-authored blocks across regeneration.

---

### MEMORY.md generator

- **Location:** `services/project-management/.../memory-refresh/src/index.js:226` · **Layer:** tool
- **Strategy:** Bring **MEMORY.md generator** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **MEMORY.md generator** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **MEMORY.md generator**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### repo-script-index / tools-index classification

- **Location:** `scripts/tools/repo-script-index.mjs:159` · **Layer:** tool
- **Strategy:** Bring **repo-script-index / tools-index classification** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **repo-script-index / tools-index classification** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **repo-script-index / tools-index classification**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### agent-skill-refresh parity index

- **Location:** `scripts/tools/agent-skill-refresh.mjs:124` · **Layer:** tool
- **Strategy:** Bring **agent-skill-refresh parity index** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **agent-skill-refresh parity index** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **agent-skill-refresh parity index**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### refresh-indexes dependency-ordered runner

- **Location:** `scripts/quality/refresh-indexes.mjs:8` · **Layer:** tool
- **Strategy:** Bring **refresh-indexes dependency-ordered runner** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **refresh-indexes dependency-ordered runner** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **refresh-indexes dependency-ordered runner**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### sync-claude-skills frontmatter reflow

- **Location:** `.agents/models/codex/sync-claude-skills.mjs:75` · **Layer:** tool
- **Strategy:** Bring **sync-claude-skills frontmatter reflow** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **sync-claude-skills frontmatter reflow** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **sync-claude-skills frontmatter reflow**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### DTCG token-tree flatten + validation

- **Location:** `design_system/scripts/generate-design-tokens.mjs:104` · **Layer:** site
- **Strategy:** Bring **DTCG token-tree flatten + validation** to the codegen / aggregation (index generation) hardening bar below.
- **Checklist:**
  - [ ] Confirm **DTCG token-tree flatten + validation** is deterministic: same input → identical output (sort keys, no map-iteration-order leaks)
  - [ ] Confirm a `--check`/dry-run mode exists that fails when the generated artifact is stale
  - [ ] Test that hand-authored/manual blocks survive regeneration
  - [ ] Add a round-trip test on a small fixture tree
  - [ ] Locate or create the test that covers **DTCG token-tree flatten + validation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
