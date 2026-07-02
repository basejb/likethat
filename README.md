English · [한국어](README.ko.md)

# likethat

> Steal the mood, not the pixels.

![likethat — one command turns a reference site into your own design system](docs/hero.png)

Point it at one or more repositories or websites whose design you like — `/likethat https://mastra.ai` — and it makes your project look *like that*. It reads their colors, fonts, spacing, radii, shadows, motion, layout, and wording, then writes a version that fits the project you run it in — straight into that project's code. It ships as a Claude Code skill plus two subagents.

It does not copy any single reference file-for-file or pixel-for-pixel. It reads the style values from every reference, asks you a few questions about the project it is running in, picks and adjusts values that fit that project, writes them to a design-system document, and edits your code to use them.

**See it on itself:** the landing page in [`site/`](site/) and the design docs in [`docs/likethat/`](docs/likethat/) were produced by running this skill on this very repository, with [mastra.ai](https://mastra.ai) as the reference — one command, from empty directory to built landing page.

## Quick start

```bash
# 1. Get the skill
git clone https://github.com/basejb/likethat
cd likethat

# 2. Install it into ~/.claude/ (a copy, not a symlink — works in every repository,
#    and keeps working after you delete this clone)
node scripts/install-global.mjs

# 3. Run it in the project you want restyled
cd ~/your-project
claude
> /likethat https://mastra.ai
```

Using Cursor, Codex, Windsurf, Gemini CLI, OpenCode, Copilot, Amazon Q, Continue, or Augment instead? Copy the matching command file from this repo's platform directory (`.cursor/`, `.codex/`, …) into your project — each one is generated from the same SKILL.md.

## What it produces

Every output path is relative to the repository you run the skill in (or, in a monorepo, the app/package you pick). Nothing is written outside that repository.

- `docs/likethat/DESIGN.md` — the chosen colors, fonts, spacing scale, radii, shadows, motion, layout rules, component list, and copy wording, each with a note on which reference it came from and what was changed.
- `docs/likethat/dna/<name>.md` — one report per reference, listing the style values read from it. `<name>` is the repo folder name, or the slugified hostname for a URL (`linear.app` → `linear-app`).
- The repository's global stylesheet — updated with the chosen color, spacing, radius, and motion values.
- The repository's root layout / font entry — updated with the chosen fonts.
- The repository's components directory — representative components updated or created to use the chosen values.
- A preview route (framework-appropriate) — one page showing the colors, fonts, spacing, radii, and components together. It is a temporary review page; delete it before shipping.

Target paths are detected, not assumed — see [Where files are written](#where-files-are-written).

## Files in this repository

```
.claude/
  skills/likethat/SKILL.md     # the skill (Phase 0-5 steps)
  agents/design-analyzer.md    # subagent: reads one reference, writes a report. Read-only. Never edits a reference.
  agents/design-applier.md     # subagent: applies one part of DESIGN.md to your code, in its own git worktree
scripts/
  sync-skills.mjs              # regenerates the per-platform command files below
  install-global.mjs           # copies the skill + subagents into ~/.claude/ for use in any repository
site/                          # this project's landing page — built by running likethat on itself
docs/likethat/                 # the DESIGN.md + DNA report from that run (dogfooding showcase)
.codex .github .cursor .windsurf .gemini .opencode .augment .continue .amazonq
                               # generated command files, one per platform
```

## How to run it

Run the skill in the repository you want the styles written into (Claude Code or another supported tool). Pass one or more reference sources as arguments — local repo paths, website URLs, or a mix:

```
/likethat <reference-1> [<reference-2> ...]
```

Each argument is sorted automatically: an argument that starts with `http://` or `https://` is read as a website; anything else is read as a local repository path.

### Examples

```bash
# One local repository
/likethat ~/Repositories/linear-clone

# Several local repositories (values are combined per category)
/likethat ~/Repositories/app-a ~/Repositories/app-b

# A website you want the look of
/likethat https://linear.app

# Mixed — layout from a repo, colors and type from two sites
/likethat ~/Repositories/my-app https://vercel.com https://stripe.com

# No arguments — the skill asks you for the references in step 1
/likethat
```

A URL is read for its colors, fonts, spacing, and wording — not reproduced page-for-page. For an exact copy of a page, use a clone skill instead.

## Steps the skill runs

1. **Questions.** Asks what the project does, who uses it, and which direction you want (with a "read the references and suggest" option). If you don't answer, it proceeds with the recommended options and flags the assumptions in its final report.
2. **Read references.** Runs one `design-analyzer` subagent per reference, in parallel. Each writes a report to `docs/likethat/dna/<name>.md`.
   - Local repository: reads config, stylesheet, and component files.
   - Website: reads computed styles and a screenshot when a browser MCP tool is available; otherwise reads the page HTML and CSS with WebFetch.
3. **Choose values.** Uses your answers from step 1 to pick and adjust values across all reports. Asks you again only when two references point in opposite directions and your answers do not settle it (each option comes with a 3-color, 1-font preview).
4. **Write and apply.** Writes `docs/likethat/DESIGN.md`, then edits the global stylesheet, the font entry, and representative components to use the chosen values. Component work fans out to parallel `design-applier` subagents (git worktrees when available; exclusive file ownership otherwise).
5. **Preview and build.** Creates the preview route, runs the repository's build to confirm it passes, and screenshots the result for a polish pass.

If the repository has no web app yet and you asked for one ("init a Next.js landing page"), the skill scaffolds a fresh app first (in a subdirectory when the repo root holds other files) and targets it.

## Where files are written

Paths are detected in step 0, not hardcoded. The skill finds the repository's real global stylesheet and root layout / font entry, for example:

| Setup | Global stylesheet | Layout / font entry |
|-------|-------------------|---------------------|
| Next.js App Router | `src/app/globals.css` | `src/app/layout.tsx` |
| Next.js Pages Router | `styles/globals.css` | `pages/_app.tsx` |
| Vite | `src/index.css` | `src/main.tsx` |
| Remix | app CSS | `app/root.tsx` |
| Astro | layout CSS | `src/layouts/*.astro` |

In a monorepo (`workspaces`, `apps/`, `packages/`, or `pnpm-workspace.yaml`), the skill lists the candidate apps/packages and asks which one to write into before it writes anything. If it finds no web entry points it can target, it asks you where to put the files instead of creating any at the repository root.

## After editing the skill

If you change `SKILL.md` or a subagent file, run both:

```bash
node scripts/sync-skills.mjs       # regenerate the per-platform command files
node scripts/install-global.mjs    # update the global copy in ~/.claude/
```

## License

[MIT](LICENSE)
