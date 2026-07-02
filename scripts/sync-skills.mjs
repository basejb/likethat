#!/usr/bin/env node

/**
 * Generates command/skill files for all supported AI coding platforms.
 * Source of truth: .claude/skills/likethat/SKILL.md
 *
 * Usage: node scripts/sync-skills.mjs
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const SKILLS = [
  {
    slug: 'likethat',
    shortDesc: 'Extract design DNA from local reference repos and synthesize a service-fitting design system',
    argHint: '<ref-repo-path-1> [<ref-repo-path-2> ...]',
    noArgsText: 'the reference repo path(s) provided by the user',
    fileContext: ['docs/likethat/**'],
  },
];

// --- Helpers ---

function write(relPath, content) {
  const full = join(ROOT, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  console.log(`  ✓ ${relPath}`);
}

// --- Generate ---

for (const skill of SKILLS) {
  const SOURCE = join(ROOT, '.claude', 'skills', skill.slug, 'SKILL.md');

  let raw;
  try {
    raw = readFileSync(SOURCE, 'utf8').replace(/\r\n/g, '\n');
  } catch {
    console.error(`Error: Source skill not found at .claude/skills/${skill.slug}/SKILL.md`);
    process.exit(1);
  }

  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    console.error(`Error: Could not parse SKILL.md frontmatter for ${skill.slug}`);
    process.exit(1);
  }

  const body = match[2];
  const { slug, shortDesc, argHint, fileContext } = skill;

  const noArgs = (text) => text.replace(/\$ARGUMENTS/g, skill.noArgsText);

  const HEADER =
    `<!-- AUTO-GENERATED from .claude/skills/${slug}/SKILL.md — do not edit directly.\n` +
    `     Run \`node scripts/sync-skills.mjs\` to regenerate. -->\n\n`;

  console.log(`Syncing ${slug} skill to all platforms...`);
  console.log(`  Source: .claude/skills/${slug}/SKILL.md\n`);

  // 1. Codex CLI — same SKILL.md format, same $ARGUMENTS syntax
  write(`.codex/skills/${slug}/SKILL.md`, raw);

  // 2. GitHub Copilot — same SKILL.md format
  write(`.github/skills/${slug}/SKILL.md`, raw);

  // 3. Cursor — plain markdown, no argument substitution support
  write(`.cursor/commands/${slug}.md`, HEADER + noArgs(body));

  // 4. Windsurf — markdown workflow
  write(`.windsurf/workflows/${slug}.md`, HEADER + noArgs(body));

  // 5. Gemini CLI — TOML format, {{args}} for arguments
  const geminiBody = body.replace(/\$ARGUMENTS/g, '{{args}}');
  write(
    `.gemini/commands/${slug}.toml`,
    `# AUTO-GENERATED from .claude/skills/${slug}/SKILL.md\n` +
      `# Run \`node scripts/sync-skills.mjs\` to regenerate.\n\n` +
      `description = "${shortDesc}"\n` +
      `name = "${slug}"\n\n` +
      `prompt = '''\n${geminiBody}\n'''\n`
  );

  // 6. OpenCode — markdown + YAML frontmatter, $ARGUMENTS works natively
  write(
    `.opencode/commands/${slug}.md`,
    `---\ndescription: "${shortDesc}"\n---\n${HEADER}${body}`
  );

  // 7. Augment Code — markdown + YAML frontmatter
  write(
    `.augment/commands/${slug}.md`,
    `---\ndescription: "${shortDesc}"\nargument-hint: "${argHint}"\n---\n${HEADER}${body}`
  );

  // 8. Continue — prompt file with invokable: true
  write(
    `.continue/commands/${slug}.md`,
    `---\nname: ${slug}\ndescription: "${shortDesc}"\ninvokable: true\n---\n${HEADER}${body}`
  );

  // 9. Amazon Q — JSON agent definition
  write(
    `.amazonq/cli-agents/${slug}.json`,
    JSON.stringify(
      {
        name: slug,
        description: shortDesc,
        prompt: noArgs(body),
        fileContext,
      },
      null,
      2
    ) + '\n'
  );

  console.log('');
}

console.log(`\nDone! Generated platform files for ${SKILLS.length} skills.`);
