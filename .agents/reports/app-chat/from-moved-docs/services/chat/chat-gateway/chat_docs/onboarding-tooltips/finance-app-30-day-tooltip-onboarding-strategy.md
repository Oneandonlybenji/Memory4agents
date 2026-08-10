# Finance App 30-Day Tooltip Onboarding Strategy

App: `apps/finance-app`  
Primary job: help operators understand cash position, track approvals, manage vendors, review reports, and create repeatable finance routines.

## Tooltip Rules

- Start with visibility and reconciliation before advanced board or market tools.
- Avoid showing action-heavy tooltips while financial data is loading or stale.
- Every tooltip event should include `tooltip_id`, `tooltip_day`, `finance_area`, `data_state`, `risk_level`, and `optimization_goal`.

## 30-Day Cadence

| Day | Tooltip Moment | Tooltip Copy | CTA | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | Dashboard | Start with cash position and unresolved alerts before opening detailed ledgers. | Review dashboard | Dashboard viewed |
| 2 | Accounts | Confirm account balances first; every report depends on these being trusted. | Review accounts | Account viewed |
| 3 | Cash flow | Use cash flow to spot timing risk before it becomes an approval problem. | Open cash flow | Cash flow viewed |
| 4 | Transaction log | Review recent log entries for missing category, vendor, or approval context. | Review log | Log viewed |
| 5 | Approvals | Prioritize approvals by due date, amount, and operational impact. | Open approvals | Approval viewed |
| 6 | Reports | Use reports to compare the current period against the operating plan. | Open reports | Report viewed |
| 7 | Vendors | Check vendor risk, renewals, and ownership before approving spend. | Review vendors | Vendor viewed |
| 8 | Memory | Save finance notes that explain why a decision was made, not just what changed. | Add note | Memory saved |
| 9 | Live dashboard | Use live views when the question depends on current operational data. | Open live dashboard | Live view opened |
| 10 | Account health | Check account health before committing new spend or payment timing. | Review health | Health viewed |
| 11 | Live cash flow | Watch short-term inflows and outflows before finalizing weekly approvals. | Open live cash flow | Live cash flow viewed |
| 12 | Live log | Use live log to catch recent changes that have not reached reports yet. | Review live log | Live log viewed |
| 13 | Live approvals | Clear high-risk approvals before lower-impact requests. | Review live approvals | Approval action |
| 14 | Live reports | Validate report freshness before sharing numbers outside finance. | Review live reports | Report viewed |
| 15 | Overview | Use overview to align finance, operations, and leadership on the same story. | Open overview | Overview viewed |
| 16 | Operations dashboard | Connect spend, vendor, and cash movement to operating work. | Open operations | Ops dashboard viewed |
| 17 | Ledger | Use the ledger when you need an auditable source, not a summary. | Open ledger | Ledger viewed |
| 18 | Statements | Match statements to accounts before closing the period. | Review statements | Statement viewed |
| 19 | Income | Track income by source so cash flow does not hide revenue concentration. | Review income | Income viewed |
| 20 | Expenses | Categorize expenses while context is fresh. | Review expenses | Expense updated |
| 21 | Invoices | Check invoice status before chasing payments or booking revenue. | Review invoices | Invoice viewed |
| 22 | Invoice customizer | Standardize invoice fields before sending a batch. | Customize invoice | Invoice template saved |
| 23 | Payment processors | Compare processor cost, settlement timing, and reliability together. | Review processors | Processor viewed |
| 24 | Cards | Review card ownership and limits before investigating individual expenses. | Review cards | Card viewed |
| 25 | Bank accounts | Keep bank account metadata clean for reconciliation and reporting. | Review banks | Bank account viewed |
| 26 | AR/AP | Check receivables and payables together to understand working capital. | Review AR/AP | AR/AP viewed |
| 27 | Board views | Use board views for investor, equity, liability, and shareholder context after core books are clean. | Open board view | Board viewed |
| 28 | Finance tools | Use market tools for scenario context, not as replacements for internal records. | Open finance tool | Tool viewed |
| 29 | Weekly close | Finish the week by clearing approvals, confirming cash, and noting exceptions. | Run close review | Close action |
| 30 | Operating habit | Set a recurring finance review: cash daily, approvals twice weekly, reports weekly. | Set routine | Repeat session |

## Retention Logic

- If a user only views dashboards, route them toward one concrete review action.
- If approvals are active, prioritize approval and vendor tooltips over reports.
- If finance data is stale or unavailable, show data freshness and recovery tips before workflow education.
