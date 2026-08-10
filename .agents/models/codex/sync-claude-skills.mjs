#!/usr/bin/env node
// Sync the repo-native Claude skills into the Codex skill dir (~/.codex/skills).
//
// Why a sync (copy) and not a symlink: Codex's validator
// (~/.codex/skills/.system/skill-creator/scripts/quick_validate.py) allows only
// {name, description, allowed-tools, license, metadata} in SKILL.md frontmatter,
// while the Claude skills carry `when_to_use`, `verified`, and (some) `paths` /
// `version` — keys the Claude side *requires* (`bun run skills:check` enforces
// `verified`; `paths` scopes auto-load). One shared file can't satisfy both
// schemas, so we copy and strip the Codex-disallowed keys. Re-run after editing a
// skill in the repo to re-sync — this is the drift defense.
//
// Usage:
//   node .agents/models/codex/sync-claude-skills.mjs                         # sync all
//   node .agents/models/codex/sync-claude-skills.mjs --check                 # report drift, write nothing
//   node .agents/models/codex/sync-claude-skills.mjs --skill=sites-animation # sync one without overwriting unrelated local drift
//
// Source of truth: .agents/models/claude/skills/<name>/SKILL.md (+ supporting files)

import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const SRC = join(REPO, '.agents', 'models', 'claude', 'skills')
const DST = join(homedir(), '.codex', 'skills')
const VALIDATOR = join(DST, '.system', 'skill-creator', 'scripts', 'quick_validate.py')

// The repo-native skills tracked in skills/INDEX.md + SKILLS_STRATEGY.md.
// (The vendored generic skills — fuzzing, blockchain scanners, etc. — are not ours to sync.)
const SKILLS = [
  'animation-maxxin', 'db-change', 'repo-placement', 'verify', 'design-tokens', 'contracts',
  'app-shell-structure', 'security-secrets', 'release-runtime', 'update-guardrail-flag',
  'saas-page-review', 'components', 'copywriting', 'hallmark',
  'sites-design-system', 'sites-graphics', 'sites-animation', 'sites-images', 'sites-structured-data',
  'testing', 'checklist-discipline', 'content-schemas', 'accessibility', 'forms',
  'strategy-reroll',
]

const ALLOWED = new Set(['name', 'description', 'allowed-tools', 'license', 'metadata'])
const DESC_MAX = 1024 // Codex validator limit
const CURATED_DESC_MAX = 220
const CURATED_DESC_TOTAL_MAX = 5000
const checkOnly = process.argv.includes('--check')
const requestedSkill = process.argv.find((arg) => arg.startsWith('--skill='))?.slice('--skill='.length)

if (requestedSkill && !SKILLS.includes(requestedSkill)) {
  console.error(`Unknown repo-native skill: ${requestedSkill}`)
  process.exit(2)
}

const selectedSkills = requestedSkill ? [requestedSkill] : SKILLS

// Codex forbids angle brackets in `description` and caps it at 1024 chars. Strip
// brackets, collapse whitespace, and trim to a sentence/word boundary if too long.
// NOTE: truncation is a SAFETY NET, not the intended path. The description is the
// auto-load trigger surface, and a skill's "Reach for this…" clause is usually at
// the END — so a tail-trim silently drops the trigger. If a skill trips the cap,
// tighten its source description (.agents/models/claude/skills/<name>/SKILL.md)
// under 1024 with the trigger clause intact, don't rely on this trim.
function reflowDescription(raw) {
  let t = raw.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim()
  if (t.length > DESC_MAX) {
    const cut = t.slice(0, DESC_MAX)
    const dot = cut.lastIndexOf('. ')
    const space = cut.lastIndexOf(' ')
    t = (dot > DESC_MAX * 0.7 ? cut.slice(0, dot + 1) : cut.slice(0, space)).trim()
  }
  return t
}

function wrap(text, width) {
  const out = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) { out.push(line); line = word }
    else line = line ? line + ' ' + word : word
  }
  if (line) out.push(line)
  return out
}

function normalizedDescription(text) {
  const frontmatter = text.match(/^---\n([\s\S]*?)\n---/)?.[1] || ''
  const lines = frontmatter.split('\n')
  const index = lines.findIndex((line) => line.startsWith('description:'))
  if (index < 0) return ''
  const inline = lines[index].slice('description:'.length).trim()
  const parts = /^[>|]/.test(inline) ? [] : [inline.replace(/^["']|["']$/g, '')]
  for (let i = index + 1; i < lines.length && /^\s+/.test(lines[i]); i++) {
    parts.push(lines[i].trim())
  }
  return parts.join(' ')
}

// Rewrite a SKILL.md for Codex: drop disallowed top-level frontmatter keys (with
// their indented continuations), normalize `description`, and stamp a source marker.
function normalize(text, name) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!m) return text
  const body = text.slice(m[0].length)
  const lines = m[1].split('\n')
  const out = []
  let hasMetadata = false
  for (let i = 0; i < lines.length; i++) {
    const km = lines[i].match(/^([A-Za-z0-9._-]+):(.*)$/) // top-level key
    if (!km) continue
    const key = km[1]
    const cont = []
    while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) cont.push(lines[++i])
    if (!ALLOWED.has(key)) continue
    if (key === 'metadata') hasMetadata = true
    if (key === 'description') {
      const raw = km[2].replace(/^\s*[>|][+-]?\s*/, '').trim()
      const joined = [raw, ...cont.map((l) => l.trim())].filter(Boolean).join(' ')
      out.push('description: >-')
      for (const w of wrap(reflowDescription(joined), 76)) out.push('  ' + w)
    } else {
      out.push(lines[i - cont.length])
      for (const c of cont) out.push(c)
    }
  }
  if (!hasMetadata) {
    out.push('metadata:')
    out.push(`  synced_from: wa-aas-repo .agents/models/claude/skills/${name}`)
  }
  return `---\n${out.join('\n')}\n---\n${body}`
}

let descriptionChars = 0
const problems = []
const prepared = []

for (const name of selectedSkills) {
  const srcDir = join(SRC, name)
  const dstDir = join(DST, name)
  if (!existsSync(join(srcDir, 'SKILL.md'))) {
    problems.push(`MISSING SOURCE: ${name}`)
    continue
  }
  const normalized = normalize(readFileSync(join(srcDir, 'SKILL.md'), 'utf8'), name)
  const description = normalizedDescription(normalized)
  descriptionChars += description.length
  if (description.length > CURATED_DESC_MAX) {
    problems.push(
      `DESCRIPTION BUDGET ${name}: ${description.length} chars (max ${CURATED_DESC_MAX})`,
    )
  }
  prepared.push({ name, srcDir, dstDir, normalized })
}

if (!requestedSkill && descriptionChars > CURATED_DESC_TOTAL_MAX) {
  problems.push(
    `DESCRIPTION TOTAL: ${descriptionChars} chars (max ${CURATED_DESC_TOTAL_MAX})`,
  )
}

if (problems.length) {
  console.log(
    `Curated description footprint: ${descriptionChars}/${CURATED_DESC_TOTAL_MAX} chars.`,
  )
  for (const problem of problems) console.log(`  - ${problem}`)
  process.exit(1)
}

let synced = 0, drift = 0, invalid = 0

for (const { name, srcDir, dstDir, normalized } of prepared) {
  if (checkOnly) {
    const cur = existsSync(join(dstDir, 'SKILL.md')) ? readFileSync(join(dstDir, 'SKILL.md'), 'utf8') : null
    if (cur !== normalized) { drift++; console.log(`DRIFT: ${name}`) }
    continue
  }

  // Clean re-sync: copy the whole dir, then overwrite SKILL.md with the normalized version.
  rmSync(dstDir, { recursive: true, force: true })
  cpSync(srcDir, dstDir, { recursive: true })
  writeFileSync(join(dstDir, 'SKILL.md'), normalized)
  synced++

  // Validate with Codex's own validator when available.
  if (existsSync(VALIDATOR)) {
    try {
      execFileSync('python3', [VALIDATOR, dstDir], { stdio: 'pipe' })
    } catch (e) {
      invalid++
      const msg = (e.stdout?.toString() || '') + (e.stderr?.toString() || '')
      problems.push(`INVALID ${name}: ${msg.trim().split('\n')[0]}`)
    }
  }
}

if (checkOnly) {
  console.log(
    `Curated description footprint: ${descriptionChars}/${CURATED_DESC_TOTAL_MAX} chars.`,
  )
  console.log(`\n${drift} drifted, ${prepared.length - drift} in sync.`)
  process.exit(drift ? 1 : 0)
}

console.log(
  `Curated description footprint: ${descriptionChars}/${CURATED_DESC_TOTAL_MAX} chars.`,
)
console.log(`\nSynced ${synced}/${prepared.length} skills → ${DST}`)
if (invalid) console.log(`${invalid} failed Codex validation:`)
for (const p of problems) console.log(`  - ${p}`)
process.exit(problems.length ? 1 : 0)
