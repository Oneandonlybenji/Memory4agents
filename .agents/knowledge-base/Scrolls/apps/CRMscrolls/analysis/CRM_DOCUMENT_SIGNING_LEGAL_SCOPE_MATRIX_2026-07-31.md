# CRM Document Signing Legal Scope Matrix - 2026-07-31

Status: Draft engineering matrix. Counsel approval is required before production claims say "compliant".
Source refresh: 2026-08-01.
Owner lane: CRM documents, `apps/crm-app` and `/backend/crm/documents`.
Related checklist: `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md`.

This matrix is not legal advice. It defines the conservative product scope the CRM engineering team
should enforce until legal/compliance approves broader jurisdictions, document classes, or signature
assurance levels.

## Official Source Anchors Refreshed

- U.S. E-SIGN Act general validity, consent, retention, reproducibility, notarization, and definitions:
  `https://uscode.house.gov/view.xhtml?req=%28title%3A15+section%3A7001+edition%3Aprelim%29`
- U.S. E-SIGN Act specific exceptions:
  `https://uscode.house.gov/view.xhtml?req=%28title%3A15+section%3A7003+edition%3Aprelim%29`
- U.S. E-SIGN Act definitions:
  `https://uscode.house.gov/view.xhtml?req=%28title%3A15+section%3A7006+edition%3Aprelim%29`
- Uniform Law Commission Electronic Transactions Act materials:
  `https://www.uniformlaws.org/committees/community-home?CommunityKey=2c04b76c-2b7d-4399-977e-d5876ba7e034`
- Uniform Law Commission UETA final act document page:
  `https://www.uniformlaws.org/viewdocument/final-act-21?CommunityKey=2c04b76c-2b7d-4399-977e-d5876ba7e034`
- NIST SP 800-63-4 digital identity guidance:
  `https://pages.nist.gov/800-63-4/sp800-63.html`
- European Commission eIDAS overview:
  `https://digital-strategy.ec.europa.eu/en/policies/eidas-regulation`
- European Commission eSignature building-block page:
  `https://esignature.ec.europa.eu/`
- EUR-Lex Regulation (EU) No 910/2014 legal text:
  `https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A32014R0910`

## Launch Scope Decision

- Initial jurisdiction: United States only.
- Initial customer segment: B2B/commercial agreements only.
- Initial signature level: in-house basic/simple electronic signature only.
- Initial assurance path: email OTP, SMS OTP, access code, SSO, or identity-verification provider according to template risk policy; no template may default to unauthenticated signing unless legal/compliance explicitly marks it low risk.
- Initial EU/UK scope: excluded. Any EU/UK workflow that needs advanced or qualified signature treatment must use a qualified trust-service provider path and must not be represented as supported by the in-house signer.
- Initial regulated/consumer scope: excluded unless counsel approves a template-specific exception and the template compliance checklist is completed.

## Requirement Matrix

| Requirement area | Engineering scope | Product/control requirement | Current evidence | Launch status |
| --- | --- | --- | --- | --- |
| E-SIGN general legal effect | U.S. interstate/foreign commerce transactions only | Product copy may say in-house electronic signature, not certified/qualified/notarized signature. | Signing-level copy is already rendered in sender and signer flows. | Blocked pending legal sign-off. |
| Consent to electronic records | All signer workflows | Show electronic delivery, paper-copy option, withdrawal process, hardware/software requirements, records request path, consent version/hash, and final sign intent. | Consent text/payload and backend rejection for missing consent are implemented. | Blocked pending legal sign-off and exact final-review requirement. |
| Retention and reproducibility | All sent/completed/declined documents | Preserve accurate, accessible, reproducible final artifact, audit trail, source/final hashes, and export packet for the approved retention period. | Immutable HTML export, audit certificate, UTC timestamps, source/final hashes, attachment evidence, delivery evidence, and integrity API exist. | Blocked pending canonical artifact and backup/restore proof. |
| E-SIGN exceptions | All templates | Block classes listed in the blocked-document matrix below unless counsel approves a provider/alternate path. | Product warning copy exists; template compliance checklist exists. | Blocked pending enforceable template controls. |
| UETA/state equivalents | U.S. state-specific launch | Counsel must approve each state/jurisdiction and note any state-specific requirements, exclusions, notices, or industry overlays before customer launch in that state. | Matrix row exists; no state approvals recorded. | Blocked pending counsel-completed state permitlist. |
| Industry-specific rules | Regulated industries | Regulated finance, healthcare, legal, insurance, housing, employment, consumer notices, and similar templates require separate counsel review and may require provider-backed workflows. | Template compliance checklist requires document-type review. | Blocked unless template-specific approval exists. |
| Identity assurance | All templates | Use risk-tier policy mapped to authentication method and evidence. Refer to NIST SP 800-63-4 as the control vocabulary for identity proofing, authentication, and federation risk decisions. | Auth events, OTP/access-code hardening, public endpoint rate limiting, and security monitoring are partially implemented. | Blocked pending policy-driven auth tier enforcement. |
| EU/UK/eIDAS | Future EU/UK workflows | Do not claim advanced or qualified e-signature support through the in-house flow. Qualified signature needs qualified certificate/provider path. | Product copy disclaims qualified/certified/trust-service status. | Excluded from initial launch. |

## Blocked Document Classes

The in-house signer must not be enabled for these classes without counsel approval and a completed
template review record:

- Wills, codicils, testamentary trusts, estate-planning documents, or similar testamentary records.
- Adoption, divorce, family-law, custody, or domestic-relations records.
- Court orders, pleadings, briefs, notices, official court documents, or records required for court proceedings.
- Notices of utility cancellation or termination.
- Primary-residence default, acceleration, repossession, foreclosure, eviction, or right-to-cure notices.
- Health-insurance, health-benefit, life-insurance cancellation, termination, or similar benefits notices, excluding only categories counsel approves.
- Product recall or material product-failure notices involving health or safety risk.
- Hazardous-material, pesticide, toxic-material, or dangerous-material transportation/handling documents.
- Notarized, acknowledged, verified, sworn, witnessed, or recordable documents unless the required notarial/witness path is implemented and approved.
- UCC, negotiable-instrument, transferable-record, mortgage, real-estate transfer, lending, consumer-credit, healthcare, legal-services, employment, insurance, government-benefit, or other regulated templates unless counsel approves the specific workflow.
- Any document whose source law requires paper delivery, wet ink, special proximity, special font/layout, specific delivery method, or provider-grade certificate/audit controls not implemented by the CRM.

## U.S. State Permitlist Gate

Initial launch must use a permitlist, not an all-U.S. default. Legal/compliance must complete one row
per state or territory before customer use there.

| Jurisdiction | UETA/equivalent source reviewed | State-specific exceptions reviewed | Industry overlays reviewed | Launch approved by counsel | Approval date |
| --- | --- | --- | --- | --- | --- |
| Alabama | Pending counsel review | Pending | Pending | No | |
| Alaska | Pending counsel review | Pending | Pending | No | |
| Arizona | Pending counsel review | Pending | Pending | No | |
| Arkansas | Pending counsel review | Pending | Pending | No | |
| California | Pending counsel review | Pending | Pending | No | |
| Colorado | Pending counsel review | Pending | Pending | No | |
| Connecticut | Pending counsel review | Pending | Pending | No | |
| Delaware | Pending counsel review | Pending | Pending | No | |
| District of Columbia | Pending counsel review | Pending | Pending | No | |
| Florida | Pending counsel review | Pending | Pending | No | |
| Georgia | Pending counsel review | Pending | Pending | No | |
| Hawaii | Pending counsel review | Pending | Pending | No | |
| Idaho | Pending counsel review | Pending | Pending | No | |
| Illinois | Pending counsel review | Pending | Pending | No | |
| Indiana | Pending counsel review | Pending | Pending | No | |
| Iowa | Pending counsel review | Pending | Pending | No | |
| Kansas | Pending counsel review | Pending | Pending | No | |
| Kentucky | Pending counsel review | Pending | Pending | No | |
| Louisiana | Pending counsel review | Pending | Pending | No | |
| Maine | Pending counsel review | Pending | Pending | No | |
| Maryland | Pending counsel review | Pending | Pending | No | |
| Massachusetts | Pending counsel review | Pending | Pending | No | |
| Michigan | Pending counsel review | Pending | Pending | No | |
| Minnesota | Pending counsel review | Pending | Pending | No | |
| Mississippi | Pending counsel review | Pending | Pending | No | |
| Missouri | Pending counsel review | Pending | Pending | No | |
| Montana | Pending counsel review | Pending | Pending | No | |
| Nebraska | Pending counsel review | Pending | Pending | No | |
| Nevada | Pending counsel review | Pending | Pending | No | |
| New Hampshire | Pending counsel review | Pending | Pending | No | |
| New Jersey | Pending counsel review | Pending | Pending | No | |
| New Mexico | Pending counsel review | Pending | Pending | No | |
| New York | Pending counsel review | Pending | Pending | No | |
| North Carolina | Pending counsel review | Pending | Pending | No | |
| North Dakota | Pending counsel review | Pending | Pending | No | |
| Ohio | Pending counsel review | Pending | Pending | No | |
| Oklahoma | Pending counsel review | Pending | Pending | No | |
| Oregon | Pending counsel review | Pending | Pending | No | |
| Pennsylvania | Pending counsel review | Pending | Pending | No | |
| Rhode Island | Pending counsel review | Pending | Pending | No | |
| South Carolina | Pending counsel review | Pending | Pending | No | |
| South Dakota | Pending counsel review | Pending | Pending | No | |
| Tennessee | Pending counsel review | Pending | Pending | No | |
| Texas | Pending counsel review | Pending | Pending | No | |
| Utah | Pending counsel review | Pending | Pending | No | |
| Vermont | Pending counsel review | Pending | Pending | No | |
| Virginia | Pending counsel review | Pending | Pending | No | |
| Washington | Pending counsel review | Pending | Pending | No | |
| West Virginia | Pending counsel review | Pending | Pending | No | |
| Wisconsin | Pending counsel review | Pending | Pending | No | |
| Wyoming | Pending counsel review | Pending | Pending | No | |

## Signature-Level Decision

- The CRM in-house flow is approved only as a basic/simple electronic-signature workflow after counsel signs the template and jurisdiction matrix.
- Advanced, qualified, notarized, witnessed, sworn, identity-proofed, or regulated workflows require a separate provider-backed path.
- The in-house workflow must not use wording that implies a certified trust-service provider, qualified trust service, qualified certificate, notarization, remote online notarization, or guaranteed legal sufficiency.

## Product Enforcement Required Before Launch

- [ ] Template create/edit requires selected jurisdiction, document class, risk tier, authentication method, and signature level.
- [ ] Send action blocks any template whose jurisdiction/document class is not approved in this matrix.
- [ ] Send action blocks any template requiring provider-backed signature when no provider-backed workflow exists.
- [ ] Compliance admins can view legal scope, approved jurisdictions, excluded classes, approver, and approval date.
- [ ] Changes to legal text, merge fields, pricing, signer roles, routing, authentication, retention, processors, consent copy, or artifact format require a new template compliance review.

## Legal Approval Record

- Legal owner:
- Compliance owner:
- Engineering owner:
- Product owner:
- Support owner:
- Launch approver:
- Approved jurisdictions:
- Approved document classes:
- Approved identity/authentication tiers:
- Approved provider-backed exceptions:
- Approval date:
- Open waivers:
