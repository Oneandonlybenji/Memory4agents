# Social Accounts Disposition Checklist

Status 2026-07-01: **legacy/superseded** — `pages/tools/SocialAccountsPage.tsx` (1,070 L); `/tools/social-accounts` redirects to `/creative/studios/social-account-ops`. Accounts/Multilogin profiles hardcoded; API-key input present but never used. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Decide retire-or-port: delete the sandbox page or extract anything social-account-ops lacks before deleting.
- [ ] Remove the dead import/route wiring once retired.
- [ ] Update `tool/social-accounts/README.md` to point at the creative studio as canonical.
- [ ] If the Multilogin integration is still wanted: wire the API key to real endpoints in the creative studio (Creativescrolls checklist), with the key stored server-side, never client-side.
