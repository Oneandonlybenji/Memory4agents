export const meta = {
  name: 'ryg-scout',
  description: 'Scout one or more RYG checklists (red roadmap milestones or yellow worked-on buckets) for counted tasks that are already genuinely complete, and check them off — each adversarially verified before any edit.',
  whenToUse: 'Driven by the /red and /yellow commands. Given a resolved list of checklists, find counted line-start "- [ ]" bullets that are code-verifiably already done and flip them to [x].',
  phases: [
    { title: 'Scout', detail: 'read-only: propose completed line-start bullets with concrete evidence' },
    { title: 'Verify+Apply', detail: 'adversarially refute each proposal; apply [x] only to survivors' },
  ],
}

// --- Input: { checklists: [{ key, path }], bucketLabel?, root? } passed as Workflow args ---
// (also tolerates a bare array of { key, path })
const input = Array.isArray(args) ? { checklists: args } : (args && typeof args === 'object' ? args : {})
const CHECKLISTS = Array.isArray(input.checklists) ? input.checklists.filter((c) => c && c.path) : []
const ROOT = input.root || '.'
const BUCKET = input.bucketLabel || 'selected checklists'

if (!CHECKLISTS.length) {
  log('No checklists provided. Invoke via the /red or /yellow command, which resolves a bucket into a checklist list and passes it as args.checklists.')
  return { error: 'no-input', checked: 0 }
}

log(`Scouting ${CHECKLISTS.length} checklist(s) from ${BUCKET}.`)

const PROPOSAL_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['countedBullets', 'proposals'],
  properties: {
    countedBullets: {
      type: 'array',
      description: 'Every line-start "- [ ]" bullet the RYG generator counts (NOT table-cell "<br>- [ ]" items, NOT "| [ ] |" inventory rows). Exact bullet text. For very large checklists, you may report the count and a representative subset rather than every one.',
      items: { type: 'string' },
    },
    proposals: {
      type: 'array',
      description: 'Counted bullets that appear genuinely, code-verifiably DONE. Empty is valid and common.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['bullet', 'evidence', 'discreteAndVerifiable'],
        properties: {
          bullet: { type: 'string', description: 'Exact counted bullet text proposed as done.' },
          evidence: { type: 'string', description: 'Concrete file:line / module-catalog entry / config proving the discrete thing is done.' },
          discreteAndVerifiable: { type: 'boolean', description: 'true only if a discrete, code-verifiable fact (not audit/a11y/ops/judgment work).' },
        },
      },
    },
  },
}

const APPLY_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['checkedOff', 'rejected', 'fileEdited'],
  properties: {
    checkedOff: {
      type: 'array',
      description: 'Bullets that survived refutation and were flipped to [x].',
      items: {
        type: 'object', additionalProperties: false, required: ['bullet', 'evidence'],
        properties: { bullet: { type: 'string' }, evidence: { type: 'string' } },
      },
    },
    rejected: {
      type: 'array',
      description: 'Proposals refuted and left unchecked, with reason.',
      items: {
        type: 'object', additionalProperties: false, required: ['bullet', 'reason'],
        properties: { bullet: { type: 'string' }, reason: { type: 'string' } },
      },
    },
    fileEdited: { type: 'boolean', description: 'true if at least one [ ] -> [x] edit was written.' },
  },
}

const scoutPrompt = (c) => `You are scouting ONE checklist in the WA-AAS monorepo to find tasks that are ALREADY genuinely complete but still marked open, so they can be checked off (advancing the checklist; a checklist whose every counted bullet becomes done can later be archived green).

Repo root: ${ROOT}
Target file (relative to root): ${c.path}

CRITICAL — which tasks count:
The RYG generator (services/project-management/project-mangement-service/checklist-refresh, run via "bun run checklists:refresh") counts ONLY bullet-form checkboxes: a "-" or "*" bullet followed by "[..]" at the start of a line (leading indentation allowed). It does NOT count:
  - table-cell tasks written as "...<br>- [ ] ..." inside a markdown table cell
  - inventory rows written as "| [ ] | ... |"
Only line-start "- [ ]" bullets change classification/percent-complete. Focus exclusively on those.

Do this:
1. Use Bash 'grep -n "^- \\[ \\]" <file>' (and "^  - \\[ \\]" for nested) to list the exact open counted bullets. Some checklists are very large (hundreds to thousands of bullets, 100KB+ inventory tables) — DO NOT read the whole file; read only the slices needed. If there are more than ~60 open bullets, this is a poor automation target: report the count and scan only the ones whose text names a discrete, checkable artifact.
2. For each open counted bullet, decide if it is a DISCRETE, CODE-VERIFIABLE fact that is already TRUE. Gather evidence against the real codebase with Grep/Glob/Bash/Read (file:line, module-catalog.yml entry, config, generated artifact, existing test).
3. HARD BAR: propose a bullet as done ONLY with concrete evidence the discrete thing is complete. Tasks that are audits, accessibility checks, ops/deploy gates (staging URL, credentials, migration sign-off, alert verification), or open-ended judgment work MUST be left out unless you can point to concrete proof they are satisfied. An empty proposals list is a correct and expected answer.

Return the structured object. Do NOT edit any file in this stage.`

const applyPrompt = (c, proposal) => `You are the adversarial verifier + applier for ONE checklist file.

Repo root: ${ROOT}
Target file (relative to root): ${c.path}

A scout proposed the following open counted line-start "- [ ]" bullets as already-complete. For EACH proposal, try hard to REFUTE it: re-check the evidence independently against the codebase, and default to REJECT if the claim is not clearly, discretely true, or if the bullet is really an audit/a11y/ops/judgment task rather than a verifiable fact.

Scout output:
countedBullets = ${JSON.stringify(proposal.countedBullets)}
proposals = ${JSON.stringify(proposal.proposals)}

Steps:
1. For each proposal, independently verify with Grep/Glob/Bash/Read. Keep it ONLY if the discrete claim survives a genuine refutation attempt with concrete evidence.
2. For every SURVIVING bullet, edit ${c.path} to flip that exact line-start "- [ ]" to "- [x]". Match the bullet text exactly. Only touch line-start bullets — never table-cell "<br>- [ ]" items and never "| [ ] |" inventory rows.
3. If no proposal survives, edit nothing.

Return the structured object describing what you checked off and what you rejected.`

phase('Scout')
const results = await pipeline(
  CHECKLISTS,
  (c) => agent(scoutPrompt(c), { label: `scout:${c.key || c.path}`, phase: 'Scout', schema: PROPOSAL_SCHEMA }).then((p) => ({ c, p })),
  (scout, c) => {
    if (!scout || !scout.p) return { c, apply: null, countedBullets: [] }
    const proposal = scout.p
    if (!proposal.proposals || proposal.proposals.length === 0) {
      return { c, apply: { checkedOff: [], rejected: [], fileEdited: false }, countedBullets: proposal.countedBullets }
    }
    return agent(applyPrompt(c, proposal), { label: `apply:${c.key || c.path}`, phase: 'Verify+Apply', schema: APPLY_SCHEMA })
      .then((apply) => ({ c, apply, countedBullets: proposal.countedBullets }))
  }
)

const summary = results.filter(Boolean).map((r) => ({
  checklist: r.c.key || r.c.path,
  path: r.c.path,
  countedBullets: r.countedBullets || [],
  checkedOff: r.apply ? r.apply.checkedOff : [],
  rejected: r.apply ? r.apply.rejected : [],
  fileEdited: r.apply ? r.apply.fileEdited : false,
}))

const totalChecked = summary.reduce((n, s) => n + (s.checkedOff ? s.checkedOff.length : 0), 0)
const filesMoved = summary.filter((s) => s.fileEdited).length
log(`Done: ${totalChecked} bullet(s) checked off across ${filesMoved}/${summary.length} checklist(s).`)

return { bucket: BUCKET, totalChecked, filesMoved, scanned: summary.length, summary }
