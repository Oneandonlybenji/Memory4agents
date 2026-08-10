<!-- burn-phase: 3 (Mid book) — set 2026-07-23 by checklist:phases --apply -->
# LinkedIn Hosted Browser Service Checklist

Use this checklist when building or auditing the LinkedIn service that reuses a remotely hosted browser session for campaign execution.

## Operating Model

- [ ] User logs in to LinkedIn inside the app.
- [ ] System captures the active browser session and cookies.
- [ ] Session is encrypted and assigned to one worker.
- [ ] Worker always runs from the same IP and location.
- [ ] Campaign tasks execute from that hosted browser.
- [ ] Results sync back to the app database.
- [ ] Document that the LinkedIn account is not ported; the remote browser session is hosted and reused.

## Policy And Risk Review

- [ ] Review LinkedIn platform terms and acceptable-use constraints before launch.
- [ ] Define allowed automation actions and prohibited actions.
- [ ] Require account-owner authorization before session capture.
- [ ] Require explicit operator approval before enabling campaign execution.
- [ ] Add kill switches for account warnings, restrictions, login challenges, and support escalation.
- [ ] Log every automated action with account, worker, campaign, target, timestamp, and result.

## Account Login System

- [ ] Build a secure LinkedIn login screen or session launcher.
- [ ] Provision one remote browser instance per LinkedIn account.
- [ ] Add a 2FA handling flow.
- [ ] Store session cookies securely.
- [ ] Store credentials and sensitive session material in an encrypted credential vault.
- [ ] Add a re-authentication flow for LinkedIn logout or expired sessions.
- [ ] Prevent session reuse across different LinkedIn accounts.
- [ ] Provide operator-visible session health status.

## Browser Hosting Layer

- [ ] Run Playwright or Puppeteer workers.
- [ ] Maintain one persistent browser profile per LinkedIn account.
- [ ] Store session profile data in a durable per-account volume.
- [ ] Add screenshot or debug view for support.
- [ ] Add browser restart recovery.
- [ ] Add worker-to-account assignment locks.
- [ ] Detect and recover from crashed browsers.
- [ ] Prevent concurrent campaign execution for the same LinkedIn account unless explicitly supported.

## IP And Proxy Layer

- [ ] Assign a dedicated IP per LinkedIn account.
- [ ] Match country and location to the account owner's expected geography.
- [ ] Support a residential proxy option.
- [ ] Support bring-your-own-proxy configuration.
- [ ] Add IP health checks.
- [ ] Never rotate IPs randomly for the same account.
- [ ] Alert if the account IP changes.
- [ ] Pause campaign execution when IP health fails.
- [ ] Record proxy, region, and IP assignment history per account.

## Campaign Execution Layer

- [ ] Build an action queue.
- [ ] Enforce daily account limits.
- [ ] Add random delay windows.
- [ ] Add sleep mode.
- [ ] Add warm-up schedules.
- [ ] Add pause and resume controls.
- [ ] Add retry handling for failed actions.
- [ ] Stop on reply.
- [ ] Stop on warning or restriction.
- [ ] Stop on login challenge or 2FA prompt.
- [ ] Add per-action idempotency keys to prevent duplicate sends.
- [ ] Add campaign-level and account-level rate limit controls.

## Sync Back To App

- [ ] Sync connection request status.
- [ ] Sync message sent status.
- [ ] Detect replies.
- [ ] Sync inbox messages.
- [ ] Record profile visit logs.
- [ ] Sync campaign progress.
- [ ] Persist error logs.
- [ ] Link synced events to campaign, account, target profile, and worker.
- [ ] Surface failed, paused, restricted, and needs-auth states in the app.

## Verification

- [ ] Test login, 2FA, session persistence, logout, and re-authentication.
- [ ] Test worker lock behavior with two queued campaigns for the same account.
- [ ] Test IP-change detection and campaign pause.
- [ ] Test campaign pause on reply.
- [ ] Test campaign pause on warning, restriction, or login challenge.
- [ ] Test database sync for connection requests, sent messages, replies, inbox, profile visits, campaign progress, and errors.
- [ ] Test that encrypted session data cannot be read without the credential vault path.
