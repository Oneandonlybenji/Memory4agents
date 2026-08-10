# Launchpad App Load Status Index (2026-06-25) — Report

> Companion report for [`LAUNCHPAD_APP_LOAD_STATUS_INDEX_2026-06-25.md`](../../../../Scrolls/indexes/LAUNCHPAD_APP_LOAD_STATUS_INDEX_2026-06-25.md).

## Purpose / what it catalogs
A dated, one-shot investigation snapshot (2026-06-25) of every shell-visible subapp's local load status from a specific checkout: Chat, CRM, Projects, Customer Success, Finance, Creative, Product, Legal, Tools, Tech, Game. For each app it records the port probe result, launcher-profile coverage, package dependency state, current blocked/gap status, and a possible fix. It also lists cross-app blockers (restricted socket binding, missing App Shell package deps, CRM's `gsap` resolution failure through mirrored motion components, an incomplete `launchpad` dev profile) and a recommended fix order.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated, point-in-time investigation report (dated, tied to a specific checkout path and a specific run's command output) — not something the generic `index:check:write` generator regenerates content for. That command only maintains link integrity for the `.agents` master index; it will not re-run the probes or refresh the load-status table itself.

## Coverage & known gaps
Covers the 11 manifest-declared subapps as of 2026-06-25 and is explicit about being blocked by environment limits (no listener sockets in that shell), so several "Blocked" rows reflect the probe environment rather than proven runtime failure. It is dated and tied to one checkout (`.../f6d57a3b8...`); by 2026-07-11 several of the blockers it names (App Shell deps, CRM gsap resolution, launchpad profile coverage) may have shifted — this pass did not re-verify current state against the filesystem, so treat the specific pass/fail rows as historical evidence, not current truth.

## How to use it
Reach for this when investigating why a subapp fails to load locally, or before re-running a similar load-status probe (its "Commands Run" and "Recommended Fix Order" sections are directly reusable). Read the whole thing once — it's a single incident report, not a large index — rather than grepping, since the narrative context (which blocker caused which app to fail) matters more than any single row.
