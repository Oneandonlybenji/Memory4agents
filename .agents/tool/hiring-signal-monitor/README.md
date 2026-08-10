---
title: "Hiring Signal Monitor"
description: "Agentic company hiring discovery and job-monitoring tool."
route: "/tools/hiring-signal-monitor"
category: "tools"
status: "prototype"
indexable: true
last_reviewed: "2026-04-22"
tags:
  - "jobs"
  - "ats"
  - "research"
  - "monitoring"
---

# Hiring Signal Monitor
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../../README.md): repo overview and top-level workspace map.
- [README index](../../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `apps/sandbox/tools/hiring-signal-monitor`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- This folder currently contains only generated output or files documented elsewhere.
<!-- readme:auto:folder-contents:end -->
## Goal
Create an agentic tool that finds companies that are actively hiring, identifies the positions they are hiring for, and monitors their career sites for new, changed, and closed jobs.

The safest and most durable approach is an ATS-first monitor. Use official and public job-board APIs first, then use conservative page monitoring only when a company does not expose structured data.

## Recommended architecture

```text
Company Discovery Agent
  -> Career Site Resolver
  -> ATS Fingerprinter
  -> Source Adapter
  -> Job Normalizer
  -> Deduper
  -> Change Detector
  -> Ranking Agent
  -> Alerts + Dashboard
```

## Data sources

### ATS public endpoints
- Greenhouse Job Board API: public GET endpoints for job board reads. Read endpoints do not require authentication.
- Lever Postings API: public postings endpoint that returns job lists as JSON, HTML, or XML.
- Ashby Job Postings API: public job-board endpoint at `https://api.ashbyhq.com/posting-api/job-board/{JOB_BOARD_NAME}`.
- SmartRecruiters Posting API: public endpoints for searching postings and retrieving posting detail.
- Workable: account and jobs endpoints for published jobs, plus authenticated API options for owned accounts.
- iCIMS Job Portal API: portal job search endpoint for vendors and integrated use cases.

### Job aggregator APIs
- Adzuna: search API for job ads, top companies, salary, and vacancy trends.
- USAJOBS: official federal job search API.
- Jooble: keyword, location, salary, page, and company-search API.
- Remotive: public remote jobs API with attribution and reuse rules.

### Sources to avoid as direct scrapes
- LinkedIn: LinkedIn Jobs terms prohibit automated scraping or data extraction unless expressly authorized in writing. LinkedIn's Job Posting API is restricted to approved partners and is mainly for posting jobs.
- Indeed: current public partner docs focus on job posting, employer, and disposition integrations. Treat job-search access as partner/licensed access, not raw scraping.

## Source adapter contract

```ts
type JobSourceAdapter = {
  id: string;
  label: string;
  detect(input: CareerSiteCandidate): DetectionResult;
  listJobs(source: CompanyJobSource): Promise<RawJobPosting[]>;
  normalize(raw: RawJobPosting): NormalizedJobPosting;
};
```

The first adapter set should cover:

- `greenhouse`
- `lever`
- `ashby`
- `smartrecruiters`
- `workable`
- `icims`
- `jobposting-jsonld`
- `sitemap`

## Normalized job schema

```ts
type NormalizedJobPosting = {
  externalJobId: string;
  companyId: string;
  sourceId: string;
  title: string;
  department?: string;
  location?: string;
  remoteType?: 'remote' | 'hybrid' | 'onsite' | 'unknown';
  employmentType?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  descriptionHtml?: string;
  descriptionText?: string;
  skills: string[];
  sourceUrl: string;
  applyUrl: string;
  datePosted?: string;
  validThrough?: string;
  firstSeenAt: string;
  lastSeenAt: string;
  contentHash: string;
  status: 'open' | 'closed' | 'changed';
};
```

## Monitoring rules

- Prefer ATS APIs and structured endpoints.
- Use stable job IDs where the ATS provides them.
- Deduplicate by ATS ID first, then canonical URL, then title plus company plus location hash.
- Track `firstSeenAt`, `lastSeenAt`, `contentHash`, and status transitions.
- Alert on new jobs, changed salary, changed location, changed title, closing date changes, and closed jobs.
- Poll high-priority companies every 6 to 12 hours; poll lower-priority companies daily.
- Do not bypass login walls, CAPTCHAs, anti-bot controls, or access restrictions.
- Respect `robots.txt`, site terms, rate limits, cache headers, and HTTP backoff.
- Identify the crawler with a contactable user agent.

## Agent decisions

The agent should make bounded operational decisions:

- Detect the ATS from URL patterns, script tags, API calls, page content, and hosted board links.
- Choose the strongest allowed adapter for a company.
- Fall back from API to structured data to sitemap to lightweight page diff.
- Rank companies by hiring intensity, job freshness, role match, salary signal, and source confidence.
- Lower polling frequency after repeated failures.
- Queue ambiguous or blocked sources for manual review.

## MVP scope

1. Seed company list.
2. Career site resolver.
3. ATS detection for Greenhouse, Lever, Ashby, SmartRecruiters, Workable, and iCIMS.
4. Client-visible pipeline run history.
5. Normalized mock job dataset.
6. Role, location, source, and freshness filters.
7. New/changed/closed alert queue.
8. Compliance panel showing source policy and next action.

## Later backend work

- Postgres tables for companies, sources, job postings, posting versions, source runs, and alerts.
- Queue-based polling worker.
- Real adapter implementations with rate limits.
- HTTP cache storage with ETag and Last-Modified handling.
- Diff engine for versioned descriptions and compensation changes.
- Alert delivery via email, Slack, webhook, or CRM activity.

## Sources

- [Greenhouse Job Board API](https://developers.greenhouse.io/job-board.html)
- [Lever Postings API](https://github.com/lever/postings-api)
- [Ashby Job Postings API](https://developers.ashbyhq.com/docs/public-job-posting-api)
- [SmartRecruiters Posting API](https://developers.smartrecruiters.com/docs/endpoints)
- [Workable careers API guide](https://help.workable.com/hc/en-us/articles/115012771647-Using-the-Workable-API-to-create-a-careers-page)
- [iCIMS Job Portal API](https://developer-community.icims.com/applications/applicant-tracking/job-portal)
- [Adzuna API overview](https://developer.adzuna.com/overview)
- [USAJOBS Search API](https://developer.usajobs.gov/api-reference/get-api-search)
- [Jooble REST API](https://help.jooble.org/en/support/solutions/articles/60001448238-rest-api-documentation)
- [Remotive API terms](https://remotive.com/remote-jobs/api)
- [LinkedIn Jobs Terms](https://www.linkedin.com/legal/jobs-terms-conditions)
- [Google JobPosting structured data](https://developers.google.com/search/docs/appearance/structured-data/job-posting)
- [Schema.org JobPosting](https://schema.org/JobPosting)
- [Sitemaps protocol](https://www.sitemaps.org/protocol.html)
- [Robots Exclusion Protocol, RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html)
