#!/usr/bin/env node
/**
 * Installs the likethat skill and its subagents into the user's global
 * ~/.claude/ so they are usable from any project (Claude Code only).
 * Copies (not symlinks) — safe if this repo is later deleted.
 *
 * Usage: node scripts/install-global.mjs [--dry-run]
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HOME = homedir();
const dryRun = process.argv.includes('--dry-run');

const COPIES = [
  ['.claude/skills/likethat/SKILL.md', '.claude/skills/likethat/SKILL.md'],
  ['.claude/agents/design-analyzer.md', '.claude/agents/design-analyzer.md'],
  ['.claude/agents/design-applier.md', '.claude/agents/design-applier.md'],
];

let done = 0;
for (const [src, destRel] of COPIES) {
  const from = join(ROOT, src);
  const to = join(HOME, destRel);
  if (!existsSync(from)) {
    console.error(`Error: source missing: ${src}`);
    process.exit(1);
  }
  if (dryRun) {
    console.log(`  would copy ${src} -> ${to}`);
    continue;
  }
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, readFileSync(from, 'utf8'), 'utf8');
  console.log(`  ✓ ${to}`);
  done++;
}
console.log(dryRun ? '\nDry run complete.' : `\nInstalled ${done} files into ~/.claude/`);
