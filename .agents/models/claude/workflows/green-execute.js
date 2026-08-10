export const meta = {
  name: 'green-execute',
  description: 'Execute real work to advance checklists toward green: implement the concretely-doable open bullets, verify, and flip ONLY verified boxes. Verification-gated, lock-coordinated, never auto-commit, never auto-archive.',
  whenToUse: 'Driven by the /green command (easy-wins, catch-up, focus modes). Given a resolved checklist list + concurrency policy, do the remaining work safely.',
  phases: [
    { title: 'Execute', detail: 'claim lock, implement doable open bullets, run checks' },
    { title: 'Verify', detail: 'independently confirm; flip only verified boxes; release lock' },
  ],
}

// --- Input: { checklists:[{key,path}], mode, policy, owner, lockRoot, ttlMin, root } ---
const input = (args && typeof args === 'object' && !Array.isArray(args)) ? args : {}
const CHECKLISTS = Array.isArray(input.checklists) ? input.checklists.filter((c) => c && c.path) : []
const MODE = input.mode || 'execute'
const POLICY = input.policy === 'worktree-parallel' ? 'worktree-parallel' : 'inplace-sequential'
const ROOT = input.root || '.'
const OWNER = input.owner || 'green-swarm'
const LOCK_ROOT = input.lockRoot || 'services/App-Shell/repo-markdown-ingestor/reports/.swarm-locks'
const TTL = input.ttlMin || 180
const LOCK = '.agents/models/claude/green-lock.sh'

if (!CHECKLISTS.length) {
  log('No checklists provided. Invoke via /green, which resolves a mode into a checklist list + policy.')
  return { error: 'no-input' }
}
if (CHECKLISTS.length > 5) {
  log(`Refusing ${CHECKLISTS.length} checklists: bounded swarm batches may contain at most five.`)
  return { error: 'batch-limit', batchLimit: 5, requested: CHECKLISTS.length }
}

log(`green-execute: mode=${MODE} policy=${POLICY} owner=${OWNER} on ${CHECKLISTS.length} checklist(s).`)

const EXEC_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['skipped', 'implemented', 'filesChanged', 'checksRun'],
  properties: {
    skipped: { type: 'boolean', description: 'true if the lock was held by another terminal (do nothing).' },
    skipReason: { type: 'string' },
    implemented: {
      type: 'array', description: 'Open counted bullets you actually did the work for (NOT yet flipped).',
      items: {
        type: 'object', additionalProperties: false, required: ['bullet', 'whatYouDid', 'evidence'],
        properties: { bullet: { type: 'string' }, whatYouDid: { type: 'string' }, evidence: { type: 'string' } },
      },
    },
    deferred: {
      type: 'array', description: 'Open bullets left undone with why (pointer-to-other-checklist, ops/deploy gate, vague audit, too large, out of scope).',
      items: {
        type: 'object', additionalProperties: false, required: ['bullet', 'reason'],
        properties: { bullet: { type: 'string' }, reason: { type: 'string' } },
      },
    },
    filesChanged: { type: 'array', items: { type: 'string' } },
    checksRun: { type: 'array', items: { type: 'string' }, description: 'Verification commands you ran and their pass/fail.' },
    branchNote: { type: 'string', description: 'For worktree policy: the branch/worktree the changes live on.' },
    residualRisk: { type: 'string' },
  },
}

const VERIFY_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['flipped', 'disputed', 'lockReleased'],
  properties: {
    flipped: { type: 'array', items: { type: 'string' }, description: 'Bullets independently confirmed done and flipped to [x].' },
    disputed: {
      type: 'array', description: 'Implemented claims that did NOT survive independent verification (left unchecked).',
      items: {
        type: 'object', additionalProperties: false, required: ['bullet', 'reason'],
        properties: { bullet: { type: 'string' }, reason: { type: 'string' } },
      },
    },
    reachedComplete: { type: 'boolean', description: 'true if every counted bullet in the file is now [x] (archivable to green).' },
    lockReleased: { type: 'boolean' },
  },
}

const lockEnv = `GREEN_LOCK_ROOT='${LOCK_ROOT}'`

const execPrompt = (c) => `You are completing real work on ONE checklist in the WA-AAS monorepo to advance it toward green. This writes real code/docs — stay inside the architecture and boundaries.

Repo root: ${ROOT}
Target checklist (relative to root): ${c.path}
Concurrency policy: ${POLICY}
You are owner id: ${OWNER}

STEP 0 — CLAIM THE LOCK (cross-terminal coordination):
Run: ${lockEnv} bash ${LOCK} claim '${c.path}' '${OWNER}' ${TTL}
- If stdout starts with "LOCKED", another terminal owns it: STOP. Return { skipped: true, skipReason: "<the LOCKED line>", implemented: [], deferred: [], filesChanged: [], checksRun: [] }. Do not touch the file.
- If stdout starts with "CLAIMED", you own it; continue. Keep the lock held — DO NOT release it (the verify stage releases it).
${POLICY === 'worktree-parallel'
    ? '(You are running in an isolated git worktree, so your edits are private to this branch — safe to edit freely.)'
    : '(You are editing the shared working tree. Touch only files needed for THIS checklist; another terminal may be working elsewhere.)'}

STEP 1 — PICK WORK:
List the open counted bullets: grep -n "^- \\[ \\]" ${c.path} (and "^  - \\[ \\]" for nested). Only line-start "- [ ]" bullets count — ignore table-cell "<br>- [ ]" and "| [ ] |" rows.
Select ONLY bullets that are concrete, scoped, and genuinely doable NOW. EXCLUDE: bullets that are pointers to other checklists ("Finish X checklist"), ops/deploy gates (staging URL, credentials, migration sign-off, alerts), and vague/judgment audits. Put every excluded bullet in "deferred" with the reason.

STEP 2 — IMPLEMENT:
Do the work for the selected bullets. Honor launch/boundaries.yml, prefer generated contracts/reuse over duplication, follow the nearest README/skill conventions. Add/update tests where the change warrants. Do NOT flip any checkbox yet. Do NOT commit. Do NOT promote module status or archive anything.

STEP 3 — SELF-CHECK:
Run the smallest relevant verification (e.g. package-local lint / check-types / test on changed files; bun run check:repo-structure if you touched structure). Record exact commands + pass/fail in checksRun.

Return the structured object. List in "implemented" ONLY bullets whose work you completed AND whose checks passed. Leave the lock held.`

const verifyPrompt = (c, exec) => `You are the independent verifier for ONE checklist. A previous agent implemented work and is holding a cross-terminal lock. Confirm before any box is flipped, then release the lock.

Repo root: ${ROOT}
Target checklist (relative to root): ${c.path}
Owner id (for lock release): ${OWNER}
Claimed implementations: ${JSON.stringify(exec.implemented || [])}
Files changed: ${JSON.stringify(exec.filesChanged || [])}
Checks the implementer ran: ${JSON.stringify(exec.checksRun || [])}
Implementer branch/worktree note: ${JSON.stringify(exec.branchNote || '')}

Steps:
1. For each claimed bullet, INDEPENDENTLY verify the work is real and complete: inspect the changed files in the implementer's named worktree when one is present, re-run the smallest relevant check there, and confirm boundaries aren't violated. Default to DISPUTE if not clearly, verifiably done.
2. For every bullet that SURVIVES, edit ${c.path} to flip that exact line-start "- [ ]" to "- [x]". Only line-start bullets — never table-cell "<br>- [ ]" or "| [ ] |" rows. Put non-survivors in "disputed" (leave them unchecked).
3. Check whether EVERY counted bullet in the file is now [x] (grep -c "^- \\[ \\]" should be 0 among counted lines) → set reachedComplete.
4. RELEASE THE LOCK: run ${lockEnv} bash ${LOCK} release '${c.path}' and set lockReleased=true.
Do NOT commit and do NOT archive — regeneration/archival is the human's call.

Return the structured object.`

async function executeOne(c, isolation) {
  const exec = await agent(execPrompt(c), { label: `exec:${c.key || c.path}`, phase: 'Execute', schema: EXEC_SCHEMA, ...(isolation ? { isolation } : {}) })
  return { c, exec, isolation }
}

async function verifyOne({ c, exec }) {
  if (!exec || exec.skipped) {
    return { checklist: c.key || c.path, path: c.path, skipped: true, skipReason: exec ? exec.skipReason : 'agent-null', flipped: [], implemented: exec ? exec.implemented : [] }
  }
  const verdict = await agent(verifyPrompt(c, exec), { label: `verify:${c.key || c.path}`, phase: 'Verify', schema: VERIFY_SCHEMA })
  return { checklist: c.key || c.path, path: c.path, skipped: false, implemented: exec.implemented, deferred: exec.deferred, filesChanged: exec.filesChanged, checksRun: exec.checksRun, flipped: verdict ? verdict.flipped : [], disputed: verdict ? verdict.disputed : [], reachedComplete: verdict ? verdict.reachedComplete : false, lockReleased: verdict ? verdict.lockReleased : false, residualRisk: exec.residualRisk }
}

let executions = []
if (POLICY === 'worktree-parallel') {
  // Reuse two independent writer slots across a maximum five-checklist batch.
  phase('Execute')
  for (let index = 0; index < CHECKLISTS.length; index += 2) {
    const writerBatch = CHECKLISTS.slice(index, index + 2)
    executions.push(...await parallel(writerBatch.map((c) => () => executeOne(c, 'worktree'))))
  }
} else {
  // In-tree: strictly sequential so concurrent agents never clobber the shared working tree.
  phase('Execute')
  for (const c of CHECKLISTS) {
    executions.push(await executeOne(c, null))
  }
}

// One QA role verifies worker handoffs sequentially after implementation finishes.
phase('Verify')
const results = []
for (const execution of executions) {
  results.push(await verifyOne(execution))
}

const clean = results.filter(Boolean)
const flippedTotal = clean.reduce((n, r) => n + (r.flipped ? r.flipped.length : 0), 0)
const implementedTotal = clean.reduce((n, r) => n + (r.implemented ? r.implemented.length : 0), 0)
const skipped = clean.filter((r) => r.skipped).length
const completed = clean.filter((r) => r.reachedComplete).map((r) => r.path)
log(`green-execute done: implemented=${implementedTotal} flipped=${flippedTotal} skipped(locked)=${skipped} reachedComplete=${completed.length}`)

return { mode: MODE, policy: POLICY, scanned: clean.length, implementedTotal, flippedTotal, skipped, completed, results: clean }
