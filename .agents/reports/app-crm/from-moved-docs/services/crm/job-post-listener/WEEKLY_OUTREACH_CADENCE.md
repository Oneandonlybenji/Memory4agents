# Weekly niche job-post outreach cadence

This cadence uses CRM niches as the search lens, job posts as the buying-intent signal, and verified people discovery as the outreach gate.

## Weekly schedule

| Day | Time ET | Owner | Step | Output |
| --- | ---: | --- | --- | --- |
| Monday | 08:00 | Listener | Pull new posts from the last 7 days for each niche keyword group. | `normalized-job-posts.json`, `listening-schedule.json` |
| Monday | 10:00 | CRM reviewer | Approve company and job-post upserts, dedupe existing accounts, reject weak matches. | Clean `crm-write-plan.json` |
| Tuesday | 09:00 | Research | Run people-search targets for approved companies only. | `people-discovery-plan.json` |
| Wednesday | 09:30 | Outreach | Draft/send service-specific outreach based on the job pain signals. | `outreach-fit.json` |
| Friday | 11:00 | Ops | Review replies, bounced contacts, stale job posts, and closed-loop notes. | Updated CRM stages and next-week suppressions |

## Niche keyword groups

| Niche | Pull terms | Primary service angle | People targets |
| --- | --- | --- | --- |
| Digital marketing and conversion | digital marketing, performance marketing, conversion tracking, SEO, paid media | Landing page and conversion tracking | CMO, Head of Growth, Marketing Operations Manager, Head of Analytics |
| Marketing operations and RevOps | marketing operations, revenue operations, Salesforce, HubSpot, lead routing, campaign operations | CRM outreach automation | VP Sales, Head of Revenue Operations, Sales Operations Manager, Revenue Operations Manager |
| Product marketing and positioning | product marketing, go-to-market, messaging, launches, competitive intelligence | Workflow automation | CMO, Head of Growth, VP Product, Product Marketing Lead |
| Field and local marketing | field marketing, event marketing, regional marketing, local marketing, market activation | Landing page and conversion tracking | Field Marketing Lead, Regional Marketing Manager, Head of Growth |
| Healthcare and life-science marketing | healthcare marketing, pharma marketing, medical communications, life sciences, patient engagement | Analytics and reporting | CMO, VP Operations, Marketing Operations Manager, Head of Analytics |
| Creative and content operations | creative director, copy, content operations, brand campaigns, campaign production | Workflow automation | Creative Director, Content Lead, Marketing Operations Manager |
| Data and analytics enablement | marketing analytics, dashboarding, attribution, reporting, data operations | Analytics and reporting | Head of Data, Head of Analytics, Revenue Operations Manager |

## Command

```bash
node services/crm/job-post-listener/src/index.js listen \
  --input services/crm/job-post-listener/examples/input/weekly-philly-marketing-niche-cadence.json \
  --output services/crm/job-post-listener/.artifacts/weekly
```

## CRM write policy

Only upsert companies and job posts from public job URLs or approved source exports. Create people-search tasks from role targets, but do not create CRM contacts from guessed names, guessed emails, or unverified LinkedIn search snippets. Create contacts only after a source URL and current company/title are verified.

## Outreach policy

Use the job description as the reason for outreach. The first message should reference the role, the operational pain in the posting, and the matching service angle. Suppress companies already in active sales conversations unless the CRM reviewer explicitly reopens the account.

