import { execFileSync } from 'node:child_process'
import process from 'node:process'

const pattern = /^(?:feat|fix|chore|refactor|docs)\/AGC-\d+-[a-z0-9]+(?:-[a-z0-9]+)*$/

const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim()

if (branch && branch !== 'main' && !pattern.test(branch)) {
  console.error(`Branch name "${branch}" is not valid.

Use <type>/AGC-<task number>-<short-name>, for example feat/AGC-10-shot-ingest
Types: feat, fix, chore, refactor, docs

Rename it with: git branch -m <new-name>`)
  process.exit(1)
}
