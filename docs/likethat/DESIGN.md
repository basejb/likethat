# likethat Design System

## Service Context (confirmed from interview + repo evidence)
- **What:** likethat — a Claude Code skill + two subagents that extract design DNA from reference repos/URLs and apply a synthesized, service-fitting design system directly into your codebase.
- **For whom:** Developers using AI coding tools (Claude Code, Cursor, Codex, Windsurf, Gemini CLI, …).
- **Tone (confirmed, recommended default — user was AFK):** Restrained, dark-first, technical developer-tool. Credible over flashy.
- **App location:** `site/` (new Next.js 16 App Router app inside the skill-distribution repo).

## Mood Statement
A near-black, quiet-confidence developer landing in the mastra.ai lineage: layered dark surfaces, pill-shaped CTAs with 2px borders, a monospace command pill as the primary call to action, grainy organic decoration, and two-tone display headlines. Where mastra is green, likethat is **spectral**: because the product's whole job is extracting color/type/spacing DNA from references, the accent system is a violet primary with a violet→cyan→lime "spectrum strand" gradient reserved for DNA visuals and headline accents. Everything else stays desaturated and restrained so the spectrum reads as *the product*, not decoration.

## Tokens (confirmed values)

### Colors (dark-first; single dark theme for the landing)
| Token | Value | Provenance |
|---|---|---|
| `--background` | `#050505` | adapted from mastra `--bg #020202`, lifted slightly |
| `--surface-1` | `#0a0a0a` | mastra bg scale |
| `--surface-2` | `#101010` | mastra `#0f0f0f/#121212` merged |
| `--surface-3` | `#161616` | mastra |
| `--surface-4` | `#1c1c1c` | mastra `#1a1a1a` |
| `--foreground` | `#d6d6d6` | mastra `#d9d9d9`, nudged |
| `--heading` | `#f2f2f2` | mastra `#f0f0f0` |
| `--muted` | `#949494` | mastra `#939393` |
| `--subtle` | `#6e6e6e` | mastra `#707070` |
| `--border-soft` | `#ffffff12` | adopted from mastra `--border1` |
| `--border-strong` | `#ffffff1f` | mastra `--border2`, +1 step |
| `--border-solid` | `#2b2b2b` | mastra button border |
| `--primary` | `oklch(0.74 0.17 295)` ≈ `#a78bfa` vivid | **replaced** mastra green — violet fits a design tool, avoids clone feel |
| `--spectrum-a / -b / -c` | `#8b5cf6` / `#22d3ee` / `#a3e635` | original — DNA spectrum motif |
| `--success` | `#9cff76` | mastra notice-success (kept for terminal output) |

### Typography
- **Display/headings:** Bricolage Grotesque (next/font Google), weights 500–600, tight leading (~1.08 display), letter-spacing −0.02em on display. *(Substitute for mastra's proprietary "greed" w520.)*
- **Body/UI:** Inter, 16–17px, line-height 1.4–1.6, letter-spacing 0.01em.
- **Mono (commands, code, labels):** JetBrains Mono. *(Substitute for commitMono.)*
- Scale: 12 (eyebrow/mono-label) · 15 (nav/UI) · 17 (body) · 20 · 24 · 32 · 40 (h2) · 56–68 (h1, clamp).
- Two-tone headline convention: lead phrase `--heading`, remainder `--muted` (from mastra "Great AI teams move fast.").
- Eyebrow: 12px mono, uppercase, letter-spacing 0.12em, spectrum/primary color, optional 2px left border callout.

### Spacing / Radius / Shadow / Motion
- Spacing: 4-base scale; section padding `py-24 md:py-36`; container gutter 24px.
- Radius: buttons/pills `9999px`; cards `24px` (adapted down from mastra's 40px — our cards are smaller); inner mockup panels `12–16px`; inputs `10px` (mastra login button).
- Borders over shadows: 1–2px `--border-soft/-strong`. One elevation shadow: `0 14px 48px -36px rgba(0,0,0,0.85)` (adopted from mastra `--shadow-main-frame`).
- Motion: color/border transitions `150ms cubic-bezier(0.4,0,0.2,1)` (adopted verbatim); backdrop aurora drift `~24s ease-in-out infinite alternate`; entrance `fade-up 0.6s` staggered; respect `prefers-reduced-motion`.

## Layout System
- Container: `max-w-[1120px]` (mastra `--ds-layout-content-v1`); wide sections `max-w-[1328px]`.
- Nav: 60px, sticky, transparent → `backdrop-blur` + border-soft on scroll; pill auth buttons right.
- Hero: left-aligned text column (~55%), visual right (~45%); stacks on mobile.
- Breakpoints: Tailwind defaults; hero stacks < md, grids 1→2→3 cols.
- z-index: backdrop 0 · content 10 · nav 50.

## Visual Language (REQUIRED)
- **Backgrounds/atmosphere:** (1) SVG **dotted organic path** field (mastra hero motif, redrawn original curves); (2) faint **spectrum aurora** radial glows (violet/cyan, ≤8% opacity) drifting slowly; (3) **grain** via SVG `feTurbulence` overlay at low opacity; (4) hairline section dividers `--border-soft`.
- **Product/feature imagery:** original SVG/CSS **app-window mockups** — (a) terminal window running `/likethat https://linear.app` with streamed analysis output lines; (b) **DNA report panel** with real token swatch rows (color chips, font names, radius values); (c) **code diff panel** showing `globals.css` tokens being applied (green added lines). NOT flat text boxes.
- **Signature motif:** the **spectrum strand** — a thin gradient line (violet→cyan→lime) used as: hero headline underline/accent word gradient, extraction "flow" line connecting reference → DNA → your app, card hover border glow.
- **Iconography:** inline stroke SVG, 1.5px stroke, 20px grid (original, lucide-style). Platform strip: text-wordmarks in muted gray (Claude Code, Cursor, Codex, Windsurf, Gemini, OpenCode, Copilot, Amazon Q — from the repo's platform dirs) mirroring mastra's grayscale logo strip.
- **Imagery density:** visual-heavy hero + feature sections; text-restrained elsewhere (mastra balance).

## Component Inventory
1. `visuals.tsx` (shared): `Backdrop` (paths+aurora+grain), `SpectrumLine`, `WindowFrame` (traffic-light chrome), `TerminalMock`, `DnaReportMock` (swatch rows), `DiffMock`, `Grain` CSS utility.
2. `Nav` — sticky, wordmark, links (How it works, Output, FAQ, GitHub), pill buttons.
3. `Hero` — eyebrow callout (2px spectrum left border), 56–68px two-tone headline with one spectrum-gradient word, sub, **command pill** `` /likethat https://mastra.ai `` (mono, radius-full, copy icon), muted "Read the docs ↗" link; right: TerminalMock→DnaReportMock composition over Backdrop.
4. `PlatformStrip` — "Ships as commands for" + 8 muted platform wordmarks.
5. `HowItWorks` — 5 numbered steps (Interview → Analyze → Synthesize → Apply → Preview) connected by a SpectrumLine; mono step numbers.
6. `FeatureShowcase` — large rounded (24px) bordered cards: "One report per reference" (DnaReportMock), "Applied, not suggested" (DiffMock), "Your service stays the owner" (token swatch adaptation visual); 2px borders, surface-2 fill, hover border-strong.
7. `Statement` — centered 40px two-tone statement section (mastra mid-page pattern).
8. `Faq` — accordion rows with chevrons inside one large rounded container (surface-1, radius 24px).
9. `FooterCta` + `Footer` — repeat command pill; footer: muted links, hairline top border.

## Voice & Labels
- Direct, technical, short. No hype adjectives. Sentence case.
- H1: "Steal the mood, not the pixels." (two-tone; "mood" gets spectrum gradient)
- Sub: "likethat reads the colors, type, spacing, and motion of the sites and repos you admire — then writes a version that fits *your* project, straight into your code."
- CTAs: "Get the skill", "Read the docs ↗"; command pill is the hero CTA.
- Eyebrow examples: `CLAUDE CODE SKILL`, `HOW IT WORKS`, `OUTPUT`.

## Application Plan (discovered paths — Phase 0)
- Target app: `site/` (Next.js 16.2.10, App Router, Tailwind v4 CSS-first, src dir). **No git repo** → appliers write disjoint files in-place instead of worktrees.
- Tokens → `site/src/app/globals.css` (Tailwind v4 `@theme inline` + `:root` vars)
- Fonts → `site/src/app/layout.tsx` (next/font/google: Bricolage Grotesque, Inter, JetBrains Mono)
- Shared visuals → `site/src/components/visuals.tsx`
- Sections → `site/src/components/{nav,hero,platform-strip,how-it-works,feature-showcase,statement,faq,footer}.tsx`
- Page composition → `site/src/app/page.tsx`
- Preview route → `site/src/app/design-preview/page.tsx` (temporary, banner-marked)
