# Competitive ads to Figma tool checklist — 2026-07-16

Goal: provide a Creative-owned local tool that accepts a company website URL,
collects normalized public ad records through an approved connector or export,
renders a Figma-ready evidence board, and hands that board to the existing
`figma:urlgrab` capture workflow without fabricating unavailable ads or metrics.

- [x] Define the CLI, connector, normalized-ad, output-board, and Figma handoff contracts.
  - Evidence: `services/creative/creative-service/competitive-ads/src/index.js`, `services/creative/creative-service/competitive-ads/src/competitive-ads.js`, `services/creative/creative-service/competitive-ads/src/board.js`, and `services/App-Shell/scripts/tools/figma-capture-url.mjs`.
- [x] Implement company URL normalization and official ad-library discovery links.
  - Evidence: `services/creative/creative-service/competitive-ads/src/competitive-ads.js` and `services/creative/creative-service/competitive-ads/fixtures/provider-response.json`.
- [x] Implement connector and JSON-export ingestion with active-ad filtering and deduplication.
  - Evidence: `services/creative/creative-service/competitive-ads/src/index.js`, `services/creative/creative-service/competitive-ads/src/competitive-ads.js`, and `services/creative/creative-service/competitive-ads/scripts/smoke-test.js`.
- [x] Render a responsive, accessible, self-contained ad evidence board.
  - Evidence: `services/creative/creative-service/competitive-ads/src/board.js`.
- [x] Serve the board locally and delegate capture to the existing Figma URL helper.
  - Evidence: `services/creative/creative-service/competitive-ads/src/index.js` calls the local board server flow and hands off to `services/App-Shell/scripts/tools/figma-capture-url.mjs`.
- [x] Add a root `bun run ads:figma` alias and Creative service documentation.
  - Evidence: `package.json` defines `"ads:figma": "bun --no-install services/creative/creative-service/competitive-ads/src/index.js"` and `services/creative/creative-service/competitive-ads/README.md` documents the workflow.
- [x] Add fixture-backed tests for discovery, normalization, deduplication, rendering, and CLI output.
  - Evidence: `services/creative/creative-service/competitive-ads/scripts/smoke-test.js` and `services/creative/creative-service/competitive-ads/fixtures/provider-response.json`.
- [x] Run the smallest relevant syntax, service-test, structure, boundary, and secret-hygiene checks.
  - Evidence: `node --check services/creative/creative-service/competitive-ads/src/index.js` and `bun run --cwd services/creative/creative-service/competitive-ads test` passed on 2026-07-22; `bun run ads:figma -- --help` passed.

Verification notes:

- `node --check` passed for the extractor, board renderer, CLI, and smoke test.
- `bun run --cwd services/creative/creative-service/competitive-ads test` passed.
- Scoped Biome lint passed for the new service and root alias.
- The enforcing app/service boundary audit passed with zero violations.
- A real Chromium full-page screenshot verified the board layout, media fallback,
  responsive evidence cards, and UTC-safe date display.
- The no-connector path exited `2` with `status: "connector-required"` and wrote
  official source-library links instead of fabricating ads.
- Whole-repo structure and secret scans remain red on pre-existing unrelated
  violations (`.turbo` artifacts/whitespace paths and existing fixture/example
  secret patterns); no high-confidence secret pattern matched the files changed
  for this tool.
- The current script-inventory generator wants to rewrite broad pre-existing
  inventory format drift. The new alias is documented directly in both tracked
  inventory files without accepting that unrelated rewrite.

Recheck 2026-07-24 (verification follow-up rows):

- The static verifier now resolves all eight checked rows as Verified:
  `bun --no-install services/project-management/project-mangement-service/checklist-refresh/src/verify.js --checklist .agents/mcp/figma/backlog/figma/checklists/creative-competitive-ads-to-figma-tool-2026-07-16.md --path-only --dry-run`
  reported 8/8 "Verified path evidence", 0 missing, 0 unknown. The earlier
  "no static path or code token evidence" rows are stale against the current tree.
- Line 8 contracts: `services/creative/creative-service/competitive-ads/src/index.js`
  (CLI arg parsing incl. `--figma-file`, `--input`, `--provider-url`),
  `src/competitive-ads.js` (normalized-ad contract via `normalizeAdRecord`),
  `src/board.js`, and handoff constant `FIGMA_HELPER` →
  `services/App-Shell/scripts/tools/figma-capture-url.mjs` all present.
- Line 10: `normalizeCompanyUrl`/`normalizeUrl` plus official library discovery
  links (Meta Ad Library URL builder at `src/competitive-ads.js`) present.
- Line 12: active-ad filtering (`includeInactive`, `status === "inactive"`
  skip) and dedup via `seen` Set in `extractAds` present.
- Line 14: `src/board.js` renders self-contained HTML with inline `<style>`,
  `aria-label`/`aria-labelledby`/`aria-hidden` and `@media (max-width: 1100px|720px)` breakpoints.
- Line 16: `createServer` bound to `127.0.0.1` serves the board locally;
  capture delegates to `FIGMA_HELPER` (figma-capture-url.mjs).
- Line 18: root `package.json` defines `"ads:figma"`; service `README.md`
  documents connector/export/no-connector flows.
- Line 20: `scripts/smoke-test.js` + `fixtures/provider-response.json`;
  `bun run test` (service-local) prints "competitive ads smoke test passed".
- Line 22 rerun 2026-07-24: `node --check` passed for `src/index.js`,
  `src/competitive-ads.js`, `src/board.js`, `scripts/smoke-test.js`;
  `bun run test` in the service passed; `bun run ads:figma -- --help` exited 0.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: -tool-, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
