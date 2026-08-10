# Site Breakdown → Figma output

- [x] Confirm the landing-page asset grabber and its current output contract.
  - Evidence: `services/App-Shell/scripts/tools/site-breakdown.mjs` defines `DEFAULT_OUTPUT_ROOT` and the site report output contract.
- [x] Add CLI options for a destination Figma file and capture handoff.
  - Evidence: `services/App-Shell/scripts/tools/site-breakdown.mjs` supports `--figma-file`, `--figma-node-id`, and `--figma-capture-id`; `services/App-Shell/scripts/tools/figma-capture-url.mjs` owns capture.
- [x] Generate one visual HTML board containing the site report and collected asset outputs.
  - Evidence: `services/App-Shell/scripts/tools/site-breakdown.mjs` emits the `wa-aas-figma-board` board marker.
- [x] Hand the generated board to the existing Figma URL-capture helper.
  - Evidence: `services/App-Shell/scripts/tools/site-breakdown.mjs` delegates Figma capture to `services/App-Shell/scripts/tools/figma-capture-url.mjs`.
- [x] Add focused parsing, board-generation, and CLI smoke coverage.
  - Evidence: `services/App-Shell/scripts/tools/site-breakdown.test.mjs` covers Figma option parsing, board generation, and capture request preparation; 2026-07-24: `bun test services/App-Shell/scripts/tools/site-breakdown.test.mjs` passed (7 pass, 0 fail, 141.67s — the 2026-07-22 60s wait was shorter than the suite's runtime).
- [x] Document the command and refresh generated script inventories.
  - Evidence: `services/App-Shell/scripts/bun-run-scripts.md` and `scripts/SCRIPT_INVENTORY.md` list `site:breakdown`; `package.json` defines `"site:breakdown": "bun services/App-Shell/scripts/tools/site-breakdown.mjs"`.
- [x] Run focused verification and record the result.
  - Evidence: `node --check services/App-Shell/scripts/tools/site-breakdown.mjs` and `node --check services/App-Shell/scripts/tools/figma-capture-url.mjs` passed on 2026-07-22 and again 2026-07-24; `bun test services/App-Shell/scripts/tools/site-breakdown.test.mjs` passed 2026-07-24 (7 pass, 0 fail, 141.67s).

Verification:

- `bun test services/App-Shell/scripts/tools/site-breakdown.test.mjs` — 7 passed, 0 failed.
- `node_modules/.bin/biome lint ...site-breakdown... ...figma-capture-url...` — passed after scoped cleanup.
- `bun run repo:run quality:app-service-boundaries` — 0 violations.
- `git diff --check` — passed.
- `quality:scripts:inventory:check` exceeded the 45-second scoped wait with no output; generated entries were checked directly.
- Routed `check:repo-structure` also produced no output for more than two minutes and was stopped; no feature-local failure was reported.
