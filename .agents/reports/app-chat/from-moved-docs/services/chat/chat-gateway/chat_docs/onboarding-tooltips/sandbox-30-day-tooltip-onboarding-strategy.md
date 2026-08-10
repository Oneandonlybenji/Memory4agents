# Sandbox 30-Day Tooltip Onboarding Strategy

App: `apps/sandbox`  
Primary job: help builders explore experiments, validate tools, review design and tech surfaces, and move stable work into owning apps.

## Tooltip Rules

- Make the sandbox feel like a lab: explain what to try, what to inspect, and when to graduate work.
- Do not encourage production setup inside sandbox unless the surface is explicitly a mirrored tool.
- Every tooltip event should include `tooltip_id`, `tooltip_day`, `sandbox_area`, `experiment_type`, `graduation_target`, and `optimization_goal`.

## 30-Day Cadence

| Day | Tooltip Moment | Tooltip Copy | CTA | Success Signal |
| --- | --- | --- | --- | --- |
| 1 | Sandbox home | Start by choosing whether you are testing a tool, route, design, or workflow. | Choose area | Area opened |
| 2 | App sidebar | Use the sidebar as a map of experiments, not as a production IA model. | Browse sections | Section viewed |
| 3 | Tools page | Tool pages are best for narrow jobs; capture what should graduate afterward. | Open tool | Tool opened |
| 4 | Tech workspace | Review tech surfaces when you need implementation or platform context. | Open tech | Tech page viewed |
| 5 | Events manager | Use event tools to verify instrumentation before moving behavior into an app. | Open events | Event page viewed |
| 6 | API docs | Check API docs before assuming a sandbox page has backend parity. | Open API docs | API docs viewed |
| 7 | Design system | Use design pages to compare component behavior before applying it elsewhere. | Open design system | Design viewed |
| 8 | Camera tool | Test capture flows here before attaching them to creative or chat workflows. | Open camera | Camera viewed |
| 9 | Video editor | Validate video editing interactions before promoting them to Creative. | Open video editor | Video tool viewed |
| 10 | Workflow builder | Use workflow experiments to test logic before connecting real customer data. | Open workflow | Workflow viewed |
| 11 | Agent builder | Define the agent job and handoff point before testing prompts. | Open agent builder | Agent viewed |
| 12 | Voice assistant | Test voice experience with controlled inputs before app integration. | Open voice | Voice tool viewed |
| 13 | Social accounts | Keep social account experiments separate from production credentials. | Review social | Social page viewed |
| 14 | Trigger links | Use trigger links to test routing and attribution behavior. | Open trigger links | Trigger viewed |
| 15 | Micro-apps | Micro-apps should prove one focused experience before becoming a full route. | Open micro-app | Micro-app viewed |
| 16 | Responsive QA lab | Check desktop and mobile behavior before exporting a pattern. | Run QA | QA viewed |
| 17 | Niche library | Use niche pages to ground CRM, creative, finance, and project workflows in a market. | Open niche | Niche viewed |
| 18 | CRM mirrored pages | Treat mirrored CRM pages as migration references, not source ownership. | Open CRM mirror | Mirror viewed |
| 19 | Finance mirrored pages | Move stable finance behavior into Finance once it has product value. | Open finance mirror | Mirror viewed |
| 20 | Project mirrored pages | Move stable project behavior into Projects when it becomes operational. | Open project mirror | Mirror viewed |
| 21 | Core pages | Use core pages to test broad navigation and information architecture. | Open core page | Core viewed |
| 22 | Performance pages | Review speed and budget surfaces before adding heavier experiments. | Open performance | Performance viewed |
| 23 | Hooks/tools pages | Use hooks pages to validate reusable behavior before packaging. | Open hooks | Hooks viewed |
| 24 | Route management | Capture route intent, owner, and graduation target before adding more paths. | Review route | Route metadata viewed |
| 25 | Object library | Store reusable objects here only until the owning app is clear. | Review objects | Object viewed |
| 26 | Workload experiments | Use workload pages to test agent and meeting concepts before operational use. | Open workload | Workload viewed |
| 27 | Legal experiments | Legal prototypes should graduate to CRM legal routes when stable. | Open legal | Legal viewed |
| 28 | Experiment review | Mark experiments as keep, graduate, merge, or retire. | Review experiments | Review action |
| 29 | Migration note | Write the owning app, data needs, and missing events before promotion. | Add migration note | Note saved |
| 30 | Lab habit | Keep a weekly sandbox review so experiments do not become hidden product debt. | Set routine | Repeat session |

## Retention Logic

- If users repeatedly open the same sandbox tool, prompt them to document graduation criteria.
- If users hit mirrored app routes, point them to the owning app unless they are testing migration parity.
- If experiment review is overdue, prioritize keep/graduate/retire prompts over new-feature discovery.
