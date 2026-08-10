# CRM Operational Runbook

## Incident Classes

1. Workspace degraded
2. Session/auth failure spike
3. Critical mutation failure
4. Provider auth failure
5. Review backlog growth
6. Service-run failure spike

## First Response

1. Confirm whether failures are isolated to `crm-tool` or shared across shell/backend.
2. Check `/backend/session/check`, `/backend/profile`, and `/backend/crm`.
3. Check integrations and service-run health for degraded providers or dead-letter growth.
4. Check `/backend/crm/review-queue`, `/backend/service-runs/status`, and `/backend/service-runs/outcomes`.
5. For provider failures, confirm credential owner scope and last successful live probe before rotating secrets.

## Immediate Rollback Controls

Apply the smallest control first:

1. Disable public signing with `NEXT_PUBLIC_CRM_DISABLE_PUBLIC_SIGNING=true`.
2. Disable document creation with `NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION=true`.
3. Disable integrations with `NEXT_PUBLIC_CRM_DISABLE_INTEGRATIONS=true`.

## Recovery Checks

Do not clear the incident until:

- CRM bootstrap returns to live mode
- auth recovery alerts stop recurring
- document/signing mutation failures return to baseline
- webhook/runtime health is healthy or explicitly acknowledged
- service-run failure rate and review backlog are back under threshold
- provider auth failures have a passing probe or the provider is explicitly disabled

## Twilio-Only Provider Profile

The current reduced production profile is `twilio-only`. It enables live CRM plus Twilio phone validation while Apollo, People Data Labs, Wappalyzer, Similarweb, Google Places, Hunter, and ZeroBounce stay disabled/deferred.

Provider probe failures must classify as `auth`, `permission`, `validation`, `rate-limit`, `retryable`, or `provider-down`. Respect provider `Retry-After` headers when present; otherwise use bounded exponential backoff and stop before duplicate write risk.

## Follow-Up

- Capture the failing endpoint family, failure kind, and route surface from `crm.operational.alert`.
- Link the incident to the affected kill switch if one was used.
- Remove temporary disable flags after production checks recover.
