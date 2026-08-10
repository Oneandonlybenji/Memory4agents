<!-- burn-phase: 3 (Mid book) — set 2026-07-23 by checklist:phases --apply -->
# Internal SIP Trunking P0 Foundation Checklist

Date: 2026-06-12
Source: `.agents/reports/platform-and-devops/INTERNAL_SIP_TRUNKING_BUILD_RESEARCH.md`
Priority: P0
Status: Draft

## Goal

Create the provider-neutral telephony foundation and safety gates before WA-AAS accepts any customer SIP trunking traffic.

## Definition Of Done

- [ ] WA-AAS has a written product scope for internal phone, BYOC, or resale trunking.
- [ ] PSTN, 911, STIR/SHAKEN, numbering, and tax responsibilities are assigned to upstream providers or explicitly blocked.
- [ ] Current Twilio behavior is wrapped behind a provider-neutral telephony interface without breaking existing `/backend/twilio/...` routes.
- [ ] A lab-only trunk model exists in data/API shape, but no customer production SIP edge is exposed.
- [ ] Compliance and abuse controls are launch blockers, not post-launch cleanup.

## Product Scope

- [ ] Decide the first product shape: internal-only WA-AAS phone system, customer BYOC, or resale trunking provider.
- [ ] Pick initial launch geography and document excluded countries/regions.
- [ ] Document whether AI calling, browser softphone, human calling, recording, and SMS/MMS are in the first launch.
- [ ] Define customer profile allowed at launch, including KYB/KYC requirements.
- [ ] Define explicit non-goals: direct carrier interconnect, DIY 911, direct number ownership, DIY STIR/SHAKEN signing.

## Upstream Provider And Legal Gate

- [ ] Choose at least two candidate upstreams for PSTN termination/origination.
- [ ] Confirm upstream terms allow resale, BYOC, AI calling, call recording, customer subaccounting, and emergency calling.
- [ ] Document who owns E911, emergency address validation, callback number, PSAP/ALI path, and user disclosures.
- [ ] Document who owns STIR/SHAKEN attestation/signing and robocall mitigation filings.
- [ ] Confirm caller-ID presentation rules and proof required before a customer can use a number.
- [ ] Confirm telecom tax/service-address handling for the first geography.
- [ ] Create a "do not launch" legal/compliance signoff row for production customer traffic.

## Current Twilio Surface Inventory

- [ ] Inventory `TwilioWebhookController.kt` endpoints for phone numbers, billing, call logs, recordings, outbound calls, voice tokens, SMS, inbound voice, inbound SMS, and call status.
- [ ] Inventory Twilio runtime config in `launch/env/registry.mjs`.
- [ ] Inventory frontend callers in `apps/chat-app` that assume Twilio names or routes.
- [ ] Inventory integration-scoped permissions using `requireChatIntegrationOwnerWriteAccess()`.
- [ ] Document which existing behavior must remain stable while `/backend/telephony/...` is added.

## Provider-Neutral Domain Design

- [ ] Design `telephony_accounts` with tenant, status, compliance state, allowed countries, and billing profile.
- [ ] Design `telephony_trunks` with trunk ID, tenant, SIP domain, auth mode, allowed IPs, username hash, transport, codecs, and status.
- [ ] Design `telephony_numbers` with E.164 number, provider, capabilities, emergency address state, route binding, and porting state.
- [ ] Design `telephony_routes` with inbound/outbound rules, priority, weight, failover target, and caller-ID policy.
- [ ] Design `telephony_calls` with call ID, tenant, trunk, from/to, direction, status, timestamps, provider IDs, and quality metric placeholders.
- [ ] Design `telephony_events` as the normalized webhook/SIP event stream.
- [ ] Design `telephony_usage` for billable seconds, recording minutes, storage, rate, cost, and margin.

## Backend API Foundation

- [ ] Define `/backend/telephony/provider-status`.
- [ ] Define `/backend/telephony/numbers`.
- [ ] Define `/backend/telephony/calls`.
- [ ] Define `/backend/telephony/calls/{callId}/recording`.
- [ ] Define `/backend/telephony/trunks` as lab-only initially.
- [ ] Define `/backend/telephony/routes` as lab-only initially.
- [ ] Define `/backend/telephony/usage`.
- [ ] Preserve `/backend/twilio/...` as a provider adapter route until all callers are migrated.

## Provider Adapter Boundary

- [ ] Create a `TelephonyProvider` design with number list, call log list, start call, issue browser token, load recording, and usage summary.
- [ ] Map current Twilio services into `TwilioTelephonyProvider`.
- [ ] Keep Twilio webhook verification provider-specific.
- [ ] Normalize Twilio events into provider-neutral call/message events.
- [ ] Add adapter-level errors that fail visibly when credentials, webhook URLs, or required provider fields are missing.

## Security And Abuse Gate

- [ ] Define per-tenant CPS and concurrent call limits.
- [ ] Define daily spend and balance thresholds.
- [ ] Define destination geo permissions and high-risk prefix blocks.
- [ ] Define caller-ID ownership verification.
- [ ] Define recording access controls and retention/deletion defaults.
- [ ] Define fraud lock and manual unlock workflow.
- [ ] Define traceback/abuse response owner and SLA.

## Verification

- [ ] Unit tests cover provider-neutral model serialization.
- [ ] Unit tests cover Twilio-to-telephony status mapping.
- [ ] Endpoint tests cover auth/permission enforcement for `/backend/telephony/...`.
- [ ] Env checks prove provider secrets stay out of frontend builds.
- [ ] Static route inventory shows both existing Twilio routes and new telephony routes.
- [ ] No production SIP ports or public SIP DNS records are enabled by P0.

## Evidence Log

- [ ] Product/legal scope doc:
- [ ] Provider terms reviewed:
- [ ] API/model implementation PR or commit:
- [ ] Test command and result:
- [ ] Env/security check result:
- [ ] Remaining launch blockers:
