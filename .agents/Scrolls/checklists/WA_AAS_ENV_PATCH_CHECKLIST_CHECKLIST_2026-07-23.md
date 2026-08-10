---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_ENV_PATCH_CHECKLIST.md
source-basename: WA_AAS_ENV_PATCH_CHECKLIST.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/WA_AAS_ENV_PATCH_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# WA_AAS_ENV_PATCH_CHECKLIST — execution checklist

Source report: `WA_AAS_ENV_PATCH_CHECKLIST.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_ENV_PATCH_CHECKLIST.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Env Vars Patch Checklist — sections: 1) Pre-flight; 2) Add missing integration vars (from env/registry.mjs); 3) Add missing core Cloudflare vars (from env/registry.mjs); 4) Add wrapper/runtime Cloudflare vars used by deploy scripts; 5) Post-patch verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_ENV_PATCH_CHECKLIST.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm `.env` is the active file (there is no `env/.env` in this checkout).
- [ ] Snapshot current env key counts.
- [ ] Backup `.env` before patch.
- [ ] `INTEGRATION_GOOGLE_ADS_API_VERSION`
- [ ] `INTEGRATION_GOOGLE_ADS_CLIENT_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_CLIENT_SECRET`
- [ ] `INTEGRATION_GOOGLE_ADS_CUSTOMER_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_DEVELOPER_TOKEN`
- [ ] `INTEGRATION_GOOGLE_ADS_LOGIN_CUSTOMER_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_MANAGER_CUSTOMER_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_REFRESH_TOKEN`
- [ ] `INTEGRATION_META_ADS_ACCESS_TOKEN`
- [ ] `INTEGRATION_META_ADS_AD_ACCOUNT_ID`
- [ ] `INTEGRATION_META_ADS_API_VERSION`
- [ ] `INTEGRATION_META_ADS_APP_ID`
- [ ] `INTEGRATION_META_ADS_APP_SECRET`
- [ ] `INTEGRATION_META_ADS_BUSINESS_MANAGER_ID`
- [ ] `INTEGRATION_META_ADS_PIXEL_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_ACCESS_TOKEN`
- [ ] `INTEGRATION_TIKTOK_ADS_ADVERTISER_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_API_VERSION`
- [ ] `INTEGRATION_TIKTOK_ADS_APP_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_BUSINESS_CENTER_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_PIXEL_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_SECRET`
- [ ] `INTEGRATION_YOUTUBE_API_KEY`
- [ ] `INTEGRATION_YOUTUBE_API_VERSION`
- [ ] `INTEGRATION_YOUTUBE_CHANNEL_ID`
- [ ] `INTEGRATION_YOUTUBE_DEFAULT_CATEGORY_ID`
- [ ] `INTEGRATION_YOUTUBE_DEFAULT_PRIVACY_STATUS`

### Phase 3 — 1) Pre-flight

- [ ] Assess & close: `INTEGRATION_*` present in `.env`.
- [ ] Assess & close: `CLOUDFLARE_*` present in `.env`.
- [ ] Assess & close: `env/registry.mjs` integration/Cloudflare counts.

### Phase 4 — 5) Post-patch verification

- [ ] Assess & close: Managed mode: tunnel + SaaS vars are present.
- [ ] Assess & close: Quick tunnel mode: `CLOUDFLARE_TUNNEL_TOKEN` absent is allowed only if script explicitly documents/derives alternate flow.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_ENV_PATCH_CHECKLIST.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
