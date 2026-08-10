# AOV to LTV Offer Tests

Purpose: define five offer experiments that test the tradeoff between higher upfront average order value and longer customer lifetime value. Each offer includes five control levers so pricing, packaging, service load, and retention mechanics can be adjusted without changing the whole experiment.

## Measurement Rules

- AOV metric: first checkout value, including setup, annual prepay, seats, bundles, and add-ons.
- LTV metric: retained gross revenue over 12 months, expansion revenue, and renewal probability.
- Primary conversion events: `shell.pricing.plan.selected`, `shell.cart.checkout.started`, `shell.checkout.status.resolved`, `shell.checkout.onboarding.opened`, `shell.onboarding.completed`.
- Primary retention events: `retention.quarter_focus.selected`, `retention.weekly_review.completed`, `retention.saved_workflow.created`, `retention.quarter_value_recap.viewed`, `retention.renewal_summary.viewed`.
- Test one major lever at a time per traffic segment. Keep all other levers fixed for clean attribution.

## Offer 1: Annual Core Workspace Prepay

Hypothesis: a discounted annual commitment raises AOV and improves LTV by forcing a full-year adoption window.

Best fit: buyers who already know which app owns the first workflow.

| Field | Test Shape |
| --- | --- |
| Offer | Annual access to one primary workspace plus shell, onboarding, and quarterly value recaps |
| AOV Mechanism | Annual prepay |
| LTV Mechanism | Renewal readiness, quarterly habit prompts, value recap |
| Primary Risk | Higher price friction before activation |
| Success Signal | Annual checkout plus onboarding completed within 7 days |

### Control Levers

| Lever | Low | Base | High |
| --- | --- | --- | --- |
| Annual discount | 10% off monthly equivalent | 2 months free | 3 months free |
| Setup support | Self-guided onboarding | 1 setup call | 2 setup calls |
| Workspace access | 1 app | 1 app + launchpad tools | 2 app bundle |
| Payment terms | Annual upfront | Annual with 2 installments | Annual with quarterly installments |
| Renewal proof | Basic usage recap | Quarterly value recap | Quarterly value recap + renewal summary |

## Offer 2: 90-Day Activation Sprint

Hypothesis: a paid activation sprint creates higher AOV than self-serve monthly and increases LTV by getting the first workflow live faster.

Best fit: teams that need implementation help before they can become habitual users.

| Field | Test Shape |
| --- | --- |
| Offer | 90-day onboarding package with guided setup, primary app configuration, and first workflow review |
| AOV Mechanism | Upfront activation fee plus subscription |
| LTV Mechanism | Faster time to first value and reduced early churn |
| Primary Risk | Service burden can reduce margin |
| Success Signal | First workflow completed within 30 days and active use in month 2 |

### Control Levers

| Lever | Low | Base | High |
| --- | --- | --- | --- |
| Activation fee | $299 | $750 | $1,500 |
| Included calls | 1 kickoff | Kickoff + midpoint | Kickoff + midpoint + closeout |
| Workflow scope | 1 workflow | 1 workflow + data cleanup | 2 workflows + data cleanup |
| Time limit | 30 days | 90 days | 90 days with rollover review |
| Guarantee | None | Setup completion guarantee | Setup completion or credit toward annual plan |

## Offer 3: Multi-App Operating Bundle

Hypothesis: bundling multiple apps raises AOV while increasing LTV through cross-app workflow dependency.

Best fit: operators who need more than one function connected, such as CRM plus Creative, Finance plus Projects, or Chat plus CRM.

| Field | Test Shape |
| --- | --- |
| Offer | Two or three app bundle with cross-app launchpad, shared events, and quarterly workflow review |
| AOV Mechanism | Bundle price above single-app plan |
| LTV Mechanism | Cross-app data handoffs and multiple embedded habits |
| Primary Risk | Too much surface area can slow activation |
| Success Signal | Two apps used in the first 30 days, with one cross-app handoff completed |

### Control Levers

| Lever | Low | Base | High |
| --- | --- | --- | --- |
| Apps included | 2 apps | 3 apps | Full app suite |
| Bundle discount | 0% | 15% vs separate apps | 25% vs separate apps |
| Cross-app setup | Suggested handoff | Guided handoff | Guided handoff + automation |
| User seats | 1 user | 3 users | 5 users |
| Quarterly review | Self-serve recap | Product-generated recap | Recap plus strategy call |

## Offer 4: Team Expansion Pack

Hypothesis: a team-based package may produce lower initial friction than annual prepay while increasing LTV through seat expansion and shared ownership.

Best fit: teams where retention depends on multiple roles participating in the workflow.

| Field | Test Shape |
| --- | --- |
| Offer | Team package with included seats, role-based onboarding, ownership prompts, and shared workflow reporting |
| AOV Mechanism | Multi-seat checkout |
| LTV Mechanism | Collaboration dependency and internal switching costs |
| Primary Risk | Requires team adoption, not just buyer adoption |
| Success Signal | At least two active users by day 30 and shared workflow activity by day 60 |

### Control Levers

| Lever | Low | Base | High |
| --- | --- | --- | --- |
| Included seats | 2 seats | 5 seats | 10 seats |
| Seat pricing | Flat bundle | Bundle + add-on seats | Tiered volume pricing |
| Role onboarding | Generic tips | Role-based tips | Role-based tips + manager dashboard |
| Admin controls | Basic team invite | Permissions and ownership | Permissions, ownership, and security review |
| Expansion prompt | Seat limit nudge | Usage-based expansion | Usage + value recap expansion |

## Offer 5: Quarterly Growth and Operations Retainer

Hypothesis: a higher-touch quarterly retainer can produce the longest LTV by tying WA-AAS to ongoing business reviews and operational improvements.

Best fit: customers who want software plus structured operating cadence.

| Field | Test Shape |
| --- | --- |
| Offer | Quarterly retainer with app access, implementation review, value reporting, and one optimization cycle per quarter |
| AOV Mechanism | Quarterly retainer paid upfront |
| LTV Mechanism | Recurring business reviews, optimization cycles, and renewal proof |
| Primary Risk | Highest delivery burden and slower sales cycle |
| Success Signal | Quarter focus selected, weekly habit maintained, quarterly recap completed, next-quarter focus accepted |

### Control Levers

| Lever | Low | Base | High |
| --- | --- | --- | --- |
| Quarterly price | $1,500/qtr | $3,000/qtr | $7,500/qtr |
| Optimization cycles | 1 per quarter | 2 per quarter | Monthly optimization |
| Included apps | 1 primary app | 2-app operating bundle | Full suite |
| Reporting depth | Usage recap | Outcome recap | Executive QBR + renewal forecast |
| Commitment term | Quarter-to-quarter | 2-quarter minimum | Annual agreement billed quarterly |

## Test Ladder

Run these offers as a ladder from lower commitment to higher commitment:

1. 90-Day Activation Sprint
2. Annual Core Workspace Prepay
3. Team Expansion Pack
4. Multi-App Operating Bundle
5. Quarterly Growth and Operations Retainer

This ladder separates three questions:

- Can users pay more upfront when activation help is clear?
- Do multi-app and team packages increase retained usage without hurting activation?
- Does a quarterly operating cadence create enough value to justify the longest LTV motion?

## Decision Matrix

| Result | Interpretation | Next Move |
| --- | --- | --- |
| High AOV, low activation | Offer is oversold before value is clear | Add setup support or reduce scope |
| Low AOV, high activation | Entry offer works but under-monetizes value | Add annual/team upgrade prompt |
| High AOV, high service load | Revenue quality depends on delivery cost | Productize setup and templates |
| Multi-app usage, low retention | Too many surfaces without a habit | Narrow to one primary workflow |
| Team usage, high retention | Collaboration is a strong LTV driver | Push seat expansion and manager reporting |
| Quarterly recaps viewed, renewals up | Value proof is working | Build renewal summaries into shell |

## Recommended Starting Test

Start with two offers at the same time:

- `90-Day Activation Sprint` for buyers who need help getting live.
- `Annual Core Workspace Prepay` for buyers who know their first workflow.

Keep traffic, onboarding, and lifecycle events tagged by `offer_id`, `offer_family`, `aov_test_level`, `ltv_test_level`, and `primary_app` so the comparison can survive beyond checkout and into month 3, quarter 2, and renewal.
