# App Shell Proxy Alerts — Report

> Companion report for [`.agents/Scrolls/indexes/ALERTS.md`](../../../../Scrolls/indexes/ALERTS.md).

## Purpose / what it catalogs
A short, hand-written triage reference for the App Shell auth/session proxy's alert system. It documents the three `proxyAlert` query-param values the proxy appends to `/login` redirects (`no_session`, `session_check_failed`, `session_check_rejected`), the matching server-side log lines to grep for, the three source files involved (`src/proxy.ts`, `src/app/components/auth/SignInPage.tsx`, `src/lib/auth/proxyAlerts.ts`), and a 4-step quick-triage checklist for on-call debugging.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (per the batch assignment; this only checks/regenerates link integrity, not the alert content itself)
- **Check:** `bun run index:check`
- **Kind:** hand-curated — this is a small runbook/reference doc, not a generated catalog. It has no links at all (0 structural), so `index:check` only confirms the file exists/parses.

## Coverage & known gaps
Master index rates it 🟢 100% (0 structural links — expected, since it's prose, not a link table). The content itself was not cross-checked against the current proxy source in this pass; no obvious gaps observed, but note that "known" here means "the file is internally consistent," not "the three referenced source paths still match the live proxy implementation." Given the repo's known history of App Shell/routing moves (see `.agents/MEMORY.md` entries on hydration/gate bugs), it's worth spot-checking `src/proxy.ts` and `src/lib/auth/proxyAlerts.ts` still exist at those paths next time this doc is touched.

## How to use it
Reach for this when triaging a `/login?proxyAlert=...` redirect or an App Shell auth-proxy failure. It's short enough to read in full rather than grep — start at "Quick triage" for the 4-step checklist, then use "Redirect alert query params" to map the specific `proxyAlert` value back to its trigger condition and log message.
