# mastra-ai Design DNA

## Source
https://mastra.ai/ · extraction: browser-mcp+webfetch

## Stack Detection
- Framework: **Next.js** — `/_next/image`, `/_next/static/media`, `__NEXT_DATA__` markers present in markup
- Tailwind: evident from transition value `cubic-bezier(0.4, 0, 0.2, 1)` at `0.15s` (Tailwind's default `ease-in-out`/`transition-colors` signature); version not observable → N/A
- shadcn: N/A (not observable from markup)
- CSS approach: heavy CSS custom properties (~420 vars on `:root`, incl. namespaced `--ds-*` design-system tokens like `--ds-nav-height`, `--ds-layout-content-v1/v2`) + utility classes

## Tokens

### Colors
- **Base:** near-black page bg `#020202` (`--bg`); body fg `rgb(217,217,217)` / `--foreground #d9d9d9`; headings `#f0f0f0`
- **Surface/bg scale (elevation via lightness steps):** `#070707 → #080808 → #0a0a0a → #0d0d0d → #0f0f0f → #121212 → #141414 → #161616 → #171717 → #1a1a1a → #292929`
- **Text scale:** `#5c5c5c #707070 #757575 #939393 #999 #a9a9a9 #d9d9d9 #e6e6e6 #f5f5f5 #fff` (nav links `#939393`)
- **Neutrals:** `#404040 #727272 #a0a0a0 #d4d4d4 #e4e4e4 #fafafa`
- **Primary/brand:** `--primary: #18fb6f` (bright green) — used sparingly as accent (eyebrow text, callout border, status dot), not for button fills
- **Accents:** `--accent1 #00c758` (green), `--accent2 #fb2c36` (red), `--accent3 #3080ff` / `--accent5 #54a2ff` (blues), `--accent6 #f99c00` (orange); each has `*Dark`/`*Darker` very dark tinted-background variants (e.g. `accent1Dark #0a2613`)
- **Notice:** success `#9cff76`, destructive `#ff555d`, warning `#f1e758`, info `#64cfff`
- **Borders:** `--border1 #ffffff12`, `--border2 #ffffff1c` (alpha whites), `--border-1 #343434`; `--surface-overlay-soft #ffffff0a`
- **Semantic mapping:** bg=near-black, fg=light gray (not pure white), primary=neon green accent, muted=`#939393`/`#707070`, borders=low-alpha white; primary action button = **inverted** white bg / black text ("Sign Up")
- Light variant: N/A (dark-only site)

### Typography
- **Families:** `"greed"` (custom sans) for everything — headings and body; `"commitMono"` (monospace) for code/commands ("npm create mastra", footer status labels). No Google Fonts links observed (self-hosted).
- **Scale:** h1 68px/74.8px; h2 40px/44px; body 17px/23.12px; h3 17px/23.8px; nav/buttons 15px
- **Weights:** distinctive intermediate weights — h1/h2 **520**, h3 **450**, buttons/nav 500, pill CTAs 600
- **Letter-spacing:** body 0.255px (slightly loose); eyebrows ALL-CAPS with wide tracking ("LIVE WORKSHOP", "GET WEEKLY UPDATES:")

### Spacing
- Buttons: 9px 16px padding (nav), 0 21–24px h-padding at ~48px height (pill CTAs)
- Nav: 60px (`--ds-nav-height: 60px`, ~38px inner)
- Sections: very generous vertical breathing room — large empty bands between hero, logo strip, and centered statement headlines
- Explicit numeric scale: N/A

### Border radius
- Buttons (nav): 10px
- Pill CTAs / command pill: 50–51px (full pill)
- Cards (feature tabs): **40px** — signature extra-large card rounding; FAQ container and footer frame use similar large radii
- Inputs: pill-shaped (footer email input)

### Shadow/elevation, borders
- Shadow: `--shadow-main-frame: 0 14px 48px -36px #000000d9` — one soft, tight dark frame shadow; elevation mostly conveyed by bg-lightness steps + borders instead of shadows
- Card borders: **2px** solid, barely-lighter-than-bg (`#161616` on `#0f0f0f`); pill buttons 2px `#1a1a1a`/`#2b2b2b`
- FAQ rows: hairline dividers inside one large rounded container

### Motion
- Transitions: `0.15s cubic-bezier(0.4, 0, 0.2, 1)` on colors (fast, subtle color-only hovers)
- Keyframes/scroll animation: N/A (not observable)

## Layout Patterns
- Content widths tokenized: `--ds-layout-content-v1: 1120px`, `--ds-layout-content-v2: 1328px` (two container tiers)
- Sticky top nav (60px) persistent across the whole page; logo left, nav center-left, GitHub star count + Login/Sign Up right
- Hero: two-column — left-aligned headline/copy/CTA, decorative illustration right; logo strip pinned at hero bottom
- Mid-page: full-width centered statement headlines; asymmetric two-column resource-card grids; footer = 6-column link grid inside one giant rounded "frame" card inset from viewport edges
- Full-bleed product-UI mockup bands bleed past card edges
- Breakpoints: N/A (captured at 1440px only)

## Component Conventions
- **Command pill CTA** as primary hero action: monospace `npm create mastra` + copy icon in a 50px-radius pill — terminal command as button
- **Pill secondary buttons** ("Get Started", "Documentation"): dark bg `#171717`, 2px `#2b2b2b` border, radius 51px, weight 600
- **Inverted primary** ("Sign Up"): white bg / black text vs dark "Login" — contrast pair in nav
- **Big-radius bordered cards** (40px, 2px border) containing product screenshots or icon+label tabs (e.g. "Traces", "Datasets")
- **Green eyebrow + green left-border callout** pattern for announcements ("LIVE WORKSHOP" / "Build a Co-Working Agent with Mastra · Join us →")
- **Two-tone headlines:** first sentence white `#f0f0f0`, remainder muted gray
- Muted text-links with arrow glyphs: "Quickstart ↗", "Explore observability ↗"
- FAQ accordion: rows with right chevrons inside a single large rounded container
- Resource cards: date + title + one-line description; book card with cover thumbnail
- Footer status indicators in monospace with colored dots: "● FULLY OPERATIONAL" (green)
- Variant naming: N/A (not observable from markup)

## Voice & Copy Tone
- Confident, terse, developer-native. Hero: **"Build more capable agents"** + "Mastra is the modern TypeScript framework for AI-powered applications and agents."
- Section headings are short declarative sentence-stacks: "Workflows. Memory. Harness. Mastra agents have the tools you need to ship fast."
- CTAs: imperative or nouny, 1–3 words — "Get Started", "Documentation", "Explore the framework"; primary CTA is literally the install command `npm create mastra`
- FAQ questions in plain conversational form: "What is Mastra?", "Is Mastra an agent builder?"
- No emoji; occasional arrow glyphs (→, ↗); speaks to developers with product terms (evals, traces, MCP, workflows) unexplained

## Visual Language & Imagery
- **Backgrounds:** near-black with faint **dotted organic path/loop line decorations** meandering across the hero; no gradient mesh or aurora glow
- **Hero illustration:** grayscale **grainy/noise-textured 3D metaball blob** with white outline, faint colored (purple/orange) line traces beneath — monochrome 3D + grain as the signature motif
- **Product imagery:** real dark-UI mockups — eval/trace data tables with red-tinted error rows, dashboard tabs (Traces, Datasets) — presented full-bleed inside big-radius bordered cards
- **Logo strip:** grayscale/white wordmarks (Replit, Marsh, Sanity, SoftBank, WorkOS, Brex, Factorial, Elastic) on black
- **Icons:** thin-stroke outline icons (trace/tree glyphs, chevrons, copy icon, arrow glyphs); GitHub mark + star count in nav
- **Density:** balanced — large text-only statement sections alternating with screenshot-heavy card bands; lots of dark negative space

## One-Line Mood Summary
"This reference's mood is near-black terminal-noir — neon-green accents used sparingly on a dense gray elevation scale, custom sans at odd weights (520) with monospace command pills, extra-large 40px card radii, grainy monochrome 3D blobs, and terse ship-fast developer copy."
