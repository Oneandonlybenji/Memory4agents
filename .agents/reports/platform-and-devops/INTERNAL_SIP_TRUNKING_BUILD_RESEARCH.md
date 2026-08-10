# Internal SIP Trunking Build Research

Date: 2026-06-12
Repo: WA-AAS Sales Send

## Short Recommendation

Build WA-AAS as an internal trunking control plane first, not as a full carrier on day one.

The practical first version should let WA-AAS customers bring a phone number, connect a SIP endpoint, route inbound/outbound calls, log recordings/events, and bill usage while PSTN termination, number ownership, STIR/SHAKEN attestation, emergency calling, and carrier interconnect stay with licensed upstreams such as Twilio, Infobip, Bandwidth, Telnyx, Sinch, or a wholesale carrier.

Owning the full Twilio/Infobip-style stack means owning three separate businesses:

1. SIP/media infrastructure.
2. Telecom product/control plane.
3. Regulatory/compliance operations.

The first two are buildable in this repo. The third must be treated as a launch gate, not an engineering cleanup item.

## Current WA-AAS Starting Point

The repo already has a Twilio client integration surface:

- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioWebhookController.kt` exposes Twilio phone-number, billing, call-log, browser voice token, outbound call, SMS, inbound voice, inbound SMS, and call-status webhook endpoints.
- `launch/env/registry.mjs` defines Twilio account SID, auth token, from number, inbound owner, SMS webhook, voice webhook, and call-status webhook configuration.
- `launch/env/README.md` explicitly keeps Twilio secrets out of frontend variables and routes provider work through the backend.
- `services/chat/chat-gateway/chat_docs/platform/team-profile-integrations-inventory.md` already models `twilio` as a backend-managed team integration with user/org/workspace/team scopes.

That means the natural WA-AAS path is to add a provider-neutral telephony layer beside the current Twilio adapter, then progressively move SIP and media ownership behind that layer.

## What Twilio/Infobip SIP Trunking Actually Provides

A competitive SIP trunking product is not just a SIP server. It needs:

- Trunk lifecycle: create/update/delete trunks, SIP domains, origination URIs, termination URIs, auth, IP ACLs, codec settings, DTMF/fax settings, status.
- Termination: customer SIP infrastructure sends outbound calls to the platform, and the platform routes those calls to the PSTN.
- Origination: PSTN calls to platform-owned or upstream-owned DIDs are forwarded to customer SIP infrastructure.
- Routing: priority/weight failover, regional routing, tenant policies, number-to-route binding, emergency-route exceptions.
- Security: SIP digest auth, IP allowlists, TLS signaling, SRTP where possible, fraud controls, topology hiding, rate limits, geo permissions.
- Media: RTP/SRTP relay, NAT traversal, transcoding only where required, recording, call quality metrics, packet loss/jitter/latency visibility.
- Product APIs: trunk management, number search/order/port, call logs, recordings, billing, webhooks, event streaming.
- Compliance: E911, STIR/SHAKEN/robocall mitigation, caller ID rules, consent/recording disclosure, retention, lawful-process response, fraud response.

Twilio documents the core trunk model as a termination SIP URI for outbound PSTN traffic and origination SIP URIs for calls from Twilio numbers toward customer infrastructure. It also requires authentication by IP ACL and/or credentials for termination. Infobip documents similar static, registered, and authenticated trunk models, including service-address requirements for US-based SIP trunks.

## Recommended Architecture

### 1. Product/control plane

Add a new `telephony` domain in the backend:

- `telephony_accounts`: tenant, status, compliance state, allowed countries, billing profile.
- `telephony_trunks`: trunk ID, tenant, SIP domain, auth mode, allowed IPs, username hash, transport, codecs, status.
- `telephony_numbers`: E.164 number, provider, capabilities, emergency address state, route binding, porting state.
- `telephony_routes`: inbound/outbound rules, priority, weight, failover target, caller ID policy.
- `telephony_calls`: call ID, tenant, trunk, from/to, direction, status, timestamps, provider IDs, quality metrics.
- `telephony_events`: normalized webhook/SIP event stream.
- `telephony_usage`: billable seconds, recording minutes, storage, per-country rate, cost, margin.

Expose backend APIs under a provider-neutral path such as `/backend/telephony/...`, while leaving existing `/backend/twilio/...` intact as a provider adapter.

### 2. SIP signaling edge

Use a proven SIP proxy at the edge:

- Kamailio or OpenSIPS for SIP proxying, registration, routing, ACLs, rate limiting, topology hiding, and trunk dispatch.
- Asterisk or FreeSWITCH only where WA-AAS needs PBX/application behavior such as IVR, conference, voicemail, queueing, or call-control scripts.
- Do not hand-roll SIP parsing, transaction state, retransmits, NAT handling, or SDP rewriting in Kotlin/Node.

Suggested first stack:

- Kamailio as public SIP edge.
- rtpengine as media relay.
- Existing chat-gateway as the control plane and webhook/event API.
- PostgreSQL for trunk/number/route state.
- Redis/NATS/Kafka-style event bus for call-state updates if call volume grows.
- Existing Twilio adapter as one upstream carrier adapter, with Infobip/Bandwidth/Telnyx adapters added later.

### 3. Media layer

Run media separately from API services:

- RTP/SRTP relay with rtpengine.
- Explicit UDP media port ranges and firewall rules.
- Per-call media allocation and teardown from SIP edge logic.
- Call quality probes: MOS-ish score, jitter, packet loss, round-trip time, codec, media IP pair.
- Recording only through an explicit policy layer, with jurisdiction-aware consent controls.

### 4. Carrier/upstream layer

Initial version should route PSTN through upstream providers:

- Outbound PSTN: WA-AAS SIP edge -> upstream BYOC/SIP trunk -> PSTN.
- Inbound PSTN: upstream DID -> WA-AAS SIP edge -> customer SIP endpoint/browser phone/AI agent.
- Emergency calls: upstream emergency service until WA-AAS has its own E911 provider integration and legal approval.
- STIR/SHAKEN: upstream signs/attests initially; WA-AAS stores caller-ID authority evidence and passes required headers.

Only move toward direct carrier interconnect after call volume and compliance budget justify it.

## Phased Build Plan

### Phase 0: Strategy and safety gates

- Decide exact product: internal-only WA-AAS phone system, customer BYOC platform, or resale trunking provider.
- Pick launch countries. Start with US/Canada only if E911, STIR/SHAKEN, robocall mitigation, tax, and calling consent are explicitly owned.
- Choose upstream providers and confirm whether their terms allow resale, BYOC, AI calling, recording, emergency calling, and customer subaccounting.
- Create abuse policy: KYC/KYB, per-tenant CPS, daily spend limits, destination geo permissions, high-risk prefix blocks, traceback response process.

### Phase 1: Provider-neutral telephony facade

- Create `/backend/telephony` APIs for numbers, calls, trunks, call logs, recordings, and usage.
- Map current Twilio services behind provider-neutral interfaces.
- Keep Twilio webhooks but normalize events into `telephony_events`.
- Add tenant-level permissions aligned with existing chat integration owner scopes.
- Add readiness checks that fail visibly when upstream credentials, webhooks, or emergency routing are missing.

### Phase 2: Internal SIP edge MVP

- Deploy Kamailio + rtpengine in a lab network.
- Support SIP trunk registration or IP-auth trunking for one internal customer endpoint.
- Route inbound calls from an upstream test number to the SIP endpoint.
- Route outbound calls from the SIP endpoint to upstream PSTN through a test trunk.
- Record SIP ladder traces and call quality metrics.
- Add trunk status into WA-AAS UI/API.

### Phase 3: Customer trunk beta

- Add per-tenant SIP domains or trunk IDs.
- Add IP allowlists, digest credentials, TLS, codec policy, CPS/concurrency caps.
- Add route priority/weight failover.
- Add per-number inbound route binding.
- Add CDR export and usage billing.
- Add fraud locks: spend thresholds, international enablement, anomalous call pattern detection.

### Phase 4: Production trunking surface

- Multi-region SIP edge with health-aware failover.
- Upstream carrier redundancy.
- Porting workflow and number inventory abstraction.
- Recording retention policies and deletion workflows.
- Call analytics and real-time dashboard.
- API keys/webhooks for customer automation.
- Support runbooks for SIP trace, RTP trace, failed call debugging, and carrier escalations.

### Phase 5: Carrier-grade ownership

Do this only if WA-AAS intentionally becomes a telecom provider:

- Legal review for interconnected VoIP, reseller, or carrier status.
- FCC Robocall Mitigation Database filing and update process if applicable.
- STIR/SHAKEN SPC token/certificate path if originating/signing directly.
- E911 provider integration and location management.
- Numbering/porting relationships and OCN/SPID path if directly owning numbers.
- Federal/state telecom taxes, USF/499, CPNI/privacy, lawful-process, and outage-reporting obligations.

## Build vs Buy Decision

Build internally:

- WA-AAS telephony control plane.
- Provider abstraction.
- Call logs, usage, recordings, routing, tenant policies.
- SIP edge integration with Kamailio/OpenSIPS and rtpengine.
- Admin/debug tools and customer-facing setup workflow.

Buy or partner initially:

- PSTN termination/origination.
- Phone numbers and porting.
- E911.
- STIR/SHAKEN attestation/signing.
- Telecom tax calculation/remittance.
- Fraud analytics if volume grows faster than internal controls.

Avoid initially:

- Direct PSTN interconnect.
- Direct number inventory ownership.
- DIY 911 routing.
- DIY STIR/SHAKEN signing decisions.
- Writing a custom SIP stack.

## WA-AAS Implementation Shape

New code should probably land as:

- Backend domain: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/telephony/...` or a new dedicated service if ownership grows beyond chat.
- Adapter boundary: `TelephonyProvider`, with `TwilioTelephonyProvider` first and later `InfobipTelephonyProvider`, `BandwidthTelephonyProvider`, etc.
- Config: extend `launch/env/registry.mjs` with provider-neutral telephony keys only after deciding which keys are production-required.
- UI: use the existing chat phone panel as the first consumer, but keep trunk administration in a backend/admin settings surface, not inside the dialer.

First concrete engineering slice:

1. Create provider-neutral models for `TelephonyNumber`, `TelephonyCall`, `TelephonyRecording`, `TelephonyUsage`, and `TelephonyProviderStatus`.
2. Wrap current Twilio number/call-log/call-token/start-call APIs behind `/backend/telephony`.
3. Normalize Twilio voice/SMS/call-status webhooks into a provider-neutral event table.
4. Add a lab-only SIP trunk object model without live SIP edge routing.
5. Add a checklist/runbook for the Kamailio + rtpengine lab deployment.

## Compliance Gates Before Any Customer Launch

- E911: customer location collection/update flow, emergency route, callback number, PSAP/ALI path through upstream, user disclosures, acknowledgment records.
- STIR/SHAKEN/robocall mitigation: decide whether WA-AAS is only a customer of upstream providers, a reseller, an intermediate provider, a gateway provider, or an originating voice service provider.
- Caller ID: enforce caller-ID ownership/authorization before allowing outbound presentation.
- Recording: per-jurisdiction consent policy and UI/API proof of disclosure.
- Abuse/fraud: KYC/KYB, rate limits, destination limits, spend locks, traceback response within required windows where applicable.
- Privacy/security: CPNI-like safeguards if applicable, least-privilege access to call logs/recordings, retention/deletion controls.
- Tax/billing: communications taxes, service address/place of primary use, invoice line items, rating disputes.

## External References Checked

- Twilio Elastic SIP Trunking: https://www.twilio.com/docs/sip-trunking
- Twilio SIP trunking IP ranges/ports: https://www.twilio.com/docs/sip-trunking/ip-addresses
- Twilio regional SIP trunks: https://www.twilio.com/docs/global-infrastructure/regional-sip-trunks
- Infobip SIP trunking: https://www.infobip.com/docs/voice-and-video/sip-trunking
- Infobip SIP trunk setup: https://www.infobip.com/docs/voice-and-video/sip-trunking/set-up-sip-trunk
- IETF RFC 3261 SIP: https://datatracker.ietf.org/doc/html/rfc3261
- IETF RFC 3550 RTP: https://datatracker.ietf.org/doc/html/rfc3550
- IETF RFC 3711 SRTP: https://datatracker.ietf.org/doc/html/rfc3711
- Kamailio rtpengine module: https://www.kamailio.org/docs/modules/5.3.x/modules/rtpengine.html
- Kamailio topology hiding module: https://www.kamailio.org/docs/modules/5.7.x/modules/topoh.html
- rtpengine manual: https://rtpengine.readthedocs.io/en/latest/rtpengine.html
- Asterisk PJSIP configuration relationships: https://docs.asterisk.org/Configuration/Channel-Drivers/SIP/Configuring-res_pjsip/PJSIP-Configuration-Sections-and-Relationships/
- 47 CFR 9.11 E911 service: https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-9/subpart-D/section-9.11
- 47 CFR 64.6305 robocall mitigation and certification: https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-HH/section-64.6305

