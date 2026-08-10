# Visitor URL Fingerprinting Interactive Lander Checklist

Date: 2026-06-06

Owner: Creative App

Goal: build a Creative-owned interactive lander that teaches what a site can learn when someone visits a URL, using transparent, consent-forward collection and local-first demos instead of covert visitor tracking.

## Source Findings

- A URL visit exposes passive request data before page JavaScript runs: requested path/query parameters, source IP at the edge, request time, user-agent, accept and language headers, cookies for that domain, client-hint headers, referrer where policy allows, and transport/protocol traits visible to the server or CDN.
- The `Referer` header can include the previous page origin, path, and query string, but not URL fragments, and is governed by `Referrer-Policy`.
- The `User-Agent` header historically exposes browser, rendering engine, OS, vendor, and version details and is recognized as a fingerprinting concern.
- Client Hints can disclose device, network, user-agent, and preference information; high-entropy User-Agent Client Hints are requested through `navigator.userAgentData.getHighEntropyValues()` or `Accept-CH`/`Sec-CH-UA-*` headers and can be constrained by Permissions Policy.
- Active browser fingerprinting combines JavaScript/CSS-accessible values, including screen dimensions, color depth, timezone, language, platform, hardware concurrency, device memory where exposed, touch support, cookie/storage capability, font/rendering behavior, media capabilities, canvas output, WebGL capabilities, and audio processing differences.
- Fingerprinting works by combining many low-to-medium confidence signals into a more distinctive visitor profile. A single signal is usually weak; the combination is the product risk.
- Browser and privacy-tool mitigations are inconsistent. The lander must show uncertainty, missing values, randomization, and browser blocking as first-class outcomes.
- Do not build this as a hidden tracking system. Treat it as an educational diagnostic surface with explicit consent, retention limits, and a no-cross-site-tracking policy.

## Sources

- MDN Fingerprinting: https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting
- W3C Fingerprinting Guidance: https://www.w3.org/TR/fingerprinting-guidance/
- MDN User-Agent header: https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/User-Agent
- MDN Client Hints: https://developer.mozilla.org/docs/Web/HTTP/Guides/Client_hints
- MDN User-Agent Client Hints API: https://developer.mozilla.org/docs/Web/API/User-Agent_Client_Hints_API
- MDN NavigatorUAData.getHighEntropyValues: https://developer.mozilla.org/en-US/docs/Web/API/NavigatorUAData/getHighEntropyValues
- MDN Referer header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referer
- MDN Referrer-Policy header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
- EFF Cover Your Tracks privacy notes: https://coveryourtracks.eff.org/privacy
- web.dev Fingerprinting: https://web.dev/learn/privacy/fingerprinting
- OWASP OAT-004 Fingerprinting: https://owasp.org/www-project-automated-threats-to-web-applications/assets/oats/EN/OAT-004_Fingerprinting

## P0 Product Scope And Safety

- [x] Owner app is Creative: `apps/creative-app`.
- [ ] Name the experience and route, for example `/creative/landing-pages/visitor-url-fingerprint-lab`, before implementation.
- [ ] Write a one-screen disclosure that says exactly what is collected, what stays local, what is sent to the server, and how long anything is retained.
- [ ] Require an explicit "Run scan" action before active JavaScript probes run.
- [ ] Keep passive request data and active browser probes visually separated.
- [ ] Make the default demo local-only: compute and render client-side values without saving them.
- [ ] Add a separate opt-in for uploading a diagnostic snapshot.
- [ ] Do not collect real emails, names, phone numbers, auth tokens, session IDs, reset tokens, checkout secrets, or full URLs containing sensitive query values.
- [ ] Redact common sensitive query keys before display or upload: `token`, `code`, `session`, `sid`, `jwt`, `auth`, `password`, `email`, `phone`, `key`, `secret`, `signature`.
- [ ] Add a visible privacy mode that replaces exact values with categories, for example "desktop width bucket" instead of exact screen width.
- [ ] Add a "Clear demo data" control that resets local state and any server-side snapshot created by the visitor.
- [ ] Document that the result is not a stable identity guarantee and should not be used as an authentication factor by itself.

## P0 Passive URL Visit Signals

- [ ] Capture server/edge request timestamp.
- [ ] Capture normalized path and sanitized query parameter names.
- [ ] Capture source IP only as a coarse geography/network classification unless the user opts into diagnostics.
- [ ] Capture user-agent string and parse it into browser family, major version, OS family, and device class.
- [ ] Capture `Accept`, `Accept-Language`, `Accept-Encoding`, and `Sec-Fetch-*` headers when available.
- [ ] Capture low-entropy UA Client Hints sent by default, for example `Sec-CH-UA`, `Sec-CH-UA-Mobile`, and platform where available.
- [ ] Capture high-entropy UA Client Hints only when explicitly requested in the demo and label them as higher privacy impact.
- [ ] Capture referrer origin, path, and query presence according to the current `Referrer-Policy`; avoid storing full external referrer URLs by default.
- [ ] Capture cookie presence/count for the lander domain without displaying cookie values.
- [ ] Capture cache/navigation indicators available from the browser performance API without using them as persistent identity.
- [ ] Show which signals are unavailable because of direct navigation, browser policy, privacy tools, HTTPS-to-HTTP downgrade rules, or permissions policy.

## P0 Active Browser Signals

- [ ] Collect viewport size, screen size, color depth, pixel ratio, and orientation.
- [ ] Collect timezone and locale/language list.
- [ ] Collect platform, touch support, pointer type hints, hardware concurrency, and device memory where exposed.
- [ ] Collect cookie/localStorage/sessionStorage/indexedDB availability as boolean capability signals only.
- [ ] Collect media capability summary without enumerating cameras, microphones, or speaker device IDs.
- [ ] Add canvas rendering demo that shows a hash and an explanation, not the raw canvas payload.
- [ ] Add WebGL capability demo that shows vendor/renderer only when the browser exposes it and labels spoofed/blocked states.
- [ ] Add audio fingerprint demo only behind a separate "advanced probes" toggle.
- [ ] Avoid permission prompts for geolocation, camera, microphone, clipboard, contacts, or notifications.
- [ ] Avoid font enumeration that requires suspicious side effects; if font hints are included, keep them as an educational explanation unless a reviewed library is chosen.
- [ ] Hash any generated fingerprint client-side with a session salt so it is not reusable across sessions by default.

## P0 UI Experience

- [ ] First viewport must be the working scanner, not a marketing hero.
- [ ] Show a split view: "Seen before JavaScript" and "Measured after consent".
- [ ] Add signal cards with these fields: label, value/bucket, confidence, privacy impact, source, and mitigation.
- [ ] Add a live uniqueness meter that is framed as approximate entropy, not proof of identity.
- [ ] Add filters for passive, active, high-impact, blocked, and redacted signals.
- [ ] Add hover/tooltips for technical terms like referrer, client hints, canvas, WebGL, entropy, and fingerprint stability.
- [ ] Add a compare mode with two local snapshots to show how resizing, VPN use, browser changes, or privacy modes change the result.
- [ ] Add a "What changed?" diff after rescans.
- [ ] Add a copy/export button that exports only redacted demo data by default.
- [ ] Add clear empty states for browsers that block or randomize fingerprinting probes.

## P1 Backend And Data Model

- [ ] Define a `visitor_fingerprint_demo_snapshots` table only if uploads are enabled.
- [ ] Store a random snapshot ID, consent version, creation time, expiry time, redacted passive fields, redacted active fields, and coarse risk labels.
- [ ] Do not store raw IP addresses by default; store coarse network metadata or salted short-lived hashes only when needed.
- [ ] Enforce automatic expiry, for example 24 hours for uploaded demos unless a shorter retention period is chosen.
- [ ] Add an authenticated admin-only diagnostic view if support needs to inspect snapshots.
- [ ] Add rate limits so the route cannot become a bulk fingerprinting endpoint.
- [ ] Add audit events for snapshot upload, export, and deletion.
- [ ] Add backend tests proving sensitive query values and cookie values are never persisted.

## P1 Privacy, Legal, And Policy Controls

- [ ] Add a privacy notice specific to the lander route.
- [ ] Add consent copy versioning so stored snapshots record what the visitor accepted.
- [ ] Honor Global Privacy Control / `Sec-GPC` by disabling upload and third-party analytics by default for that visit.
- [ ] Disable third-party analytics autocapture on the lander unless explicitly reviewed.
- [ ] Disable session replay on the lander.
- [ ] Add CSP that limits scripts and connections to approved first-party endpoints.
- [ ] Add `Referrer-Policy: strict-origin-when-cross-origin` or stricter for the lander.
- [ ] Add `Permissions-Policy` restrictions for high-impact APIs not used by the demo.
- [ ] Add a security review note explaining why each high-entropy probe exists.

## P1 Implementation Quality

- [ ] Prefer existing shared UI components and Scrolls/app patterns for the selected owner app.
- [ ] Add a typed signal registry so every collected value has owner, source, display policy, privacy impact, and redaction behavior.
- [ ] Add unit tests for URL query redaction.
- [ ] Add unit tests for signal bucketing.
- [ ] Add unit tests for snapshot hashing and session salt behavior.
- [ ] Add integration tests for no-consent state, consented local scan, upload opt-in, export, and deletion.
- [ ] Add Playwright browser tests across desktop and mobile viewport sizes.
- [ ] Verify the page works with JavaScript disabled by showing the passive-only explanation.
- [ ] Verify the page renders correctly in at least Chromium, Firefox, and WebKit where local tooling supports it.

## P2 Interactive Education Enhancements

- [ ] Add a guided scenario mode: direct visit, ad click with UTM parameters, email link with tracking parameters, privacy browser, corporate VPN, and mobile browser.
- [ ] Add a visual request timeline: DNS/CDN/server request, headers, HTML response, JavaScript probes, optional upload.
- [ ] Add "reduce your fingerprint" educational tips without promising anonymity.
- [ ] Add a mode that demonstrates how changing exact values into buckets reduces uniqueness.
- [ ] Add a quiz or checklist lead magnet only after the diagnostic, without blocking the core tool.
- [ ] Add a shareable redacted report image or PDF.
- [ ] Add localization for privacy explanations if this becomes a public lead magnet.

## P2 Verification And Launch Gates

- [ ] Run focused unit tests for signal collection, redaction, and data model behavior.
- [ ] Run focused Playwright tests for first viewport, consent flow, scan flow, compare flow, export, and deletion.
- [ ] Inspect browser network logs and prove no active probe runs before consent.
- [ ] Inspect browser network logs and prove sensitive query/cookie values are not uploaded.
- [ ] Verify CSP, Referrer-Policy, and Permissions-Policy headers on the deployed route.
- [ ] Verify GPC behavior by sending `Sec-GPC: 1` and confirming upload/analytics are disabled.
- [ ] Capture screenshots for desktop and mobile states.
- [ ] Record final proof in this checklist before marking the lander ready.
