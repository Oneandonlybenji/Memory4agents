# WA-AAS Sales Send YAML Index — Report

> Companion report for [`wa-aas-sales-send-yaml-index.md`](../../../../Scrolls/indexes/wa-aas-sales-send-yaml-index.md).

## Purpose / what it catalogs

An inventory (generated 2026-06-02) of the 34 YAML files present in the **"WA-AAS Sales Send" workspace** — a distinct checkout/variant of this repo, not necessarily this exact working tree — excluding dependency folders, test-result artifacts, and generated site-breakdown reports. It groups YAML by role: governance manifests (`module-catalog.yml`, `architecture-map.yml`, `boundaries.yml`, `dependency-graph.yml`, `ownership.yml`, `task-queue.yml`, `codex.yaml`, `qodana.yaml`), runtime/Docker Compose files, chat-gateway Micronaut config, App-Shell registry YAML (apps/navigation/permissions/feature-flags), memory workflow definitions (including `sales_outbound_campaign.yaml`), agent-safety YAML, and a handful of stray `pnpm-workspace.yaml` stubs in sandbox template folders.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** point-in-time inventory of a **named sibling workspace** ("WA-AAS Sales Send"), not of the checkout this report is being written in. Per this session's own working memory, "WA-AAS_Sales_send" is a separate live-deploy checkout used for the leadcarvan backend/checkout flow — this index is scoped to that other tree's YAML surface, dated 2026-06-02.

## Coverage & known gaps

Coverage is broad for its stated scope (34 files across governance/runtime/App-Shell/workflow/agent-safety categories) and the file is self-aware about naming drift, noting in "Practical Findings" that YAML still contains "transitional path language" around `platform/app-registry` vs `services/App-Shell/platform/app-registry`. The bigger risk is scope confusion: because this index describes a *different checkout* than the one most agents will be working in day-to-day, path references here (e.g. `launch/compose.yaml`, `services/App-Shell/platform/app-registry/*.yml`) should be verified against the actual repo an agent is editing before being treated as current — they may or may not match this checkout's tree depending on which one is active. Dated over a month before "today"; treat all counts/paths as historical snapshot evidence for that other workspace, not live truth for this one.

## How to use it

Use this primarily as background on what YAML the Sales-Send workspace variant carries and how its governance/runtime/App-Shell YAML is organized — useful if reconciling drift between that checkout and this one. Before acting on any specific path or file it names, confirm which checkout is actually in scope for the current task (this repo vs the sibling Sales-Send tree) — don't assume `services/App-Shell/platform/app-registry/apps.yml` exists verbatim here without checking.
