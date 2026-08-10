# Notes

- The first version is intentionally local-first. It stages and copies the Bun command, while the script itself still runs from the developer shell.
- `scripts/quality/run-wcag-audit.mjs` now includes `/sandbox/tools/tokeneyesyou-com` in the sandbox seed paths.
- The UI now hydrates its queue from a compact latest-report summary generated from `reports/wcag/wcag-audit-*.json`.
- The page shows a missing-route state when the latest artifact does not include `/sandbox/tools/tokeneyesyou-com`, which keeps coverage gaps visible instead of falling back to starter data.
