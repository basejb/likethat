import type { ReactNode } from "react";
import {
  TerminalMock,
  DnaReportMock,
  DiffMock,
  SpectrumLine,
  Backdrop,
} from "@/components/visuals";

/* TEMPORARY design-system preview route — delete before shipping. */

type Swatch = { name: string; value: string };

const SWATCH_GROUPS: Array<{ label: string; swatches: Swatch[] }> = [
  {
    label: "base / surfaces",
    swatches: [
      { name: "background", value: "#050505" },
      { name: "surface-1", value: "#0a0a0a" },
      { name: "surface-2", value: "#101010" },
      { name: "surface-3", value: "#161616" },
      { name: "surface-4", value: "#1c1c1c" },
    ],
  },
  {
    label: "text",
    swatches: [
      { name: "foreground", value: "#d6d6d6" },
      { name: "heading", value: "#f2f2f2" },
      { name: "muted", value: "#949494" },
      { name: "subtle", value: "#6e6e6e" },
    ],
  },
  {
    label: "borders",
    swatches: [
      { name: "border-soft", value: "#ffffff12" },
      { name: "border-strong", value: "#ffffff1f" },
      { name: "border-solid", value: "#2b2b2b" },
    ],
  },
  {
    label: "accent / spectrum",
    swatches: [
      { name: "primary", value: "oklch(0.74 0.17 295)" },
      { name: "spectrum-a", value: "#8b5cf6" },
      { name: "spectrum-b", value: "#22d3ee" },
      { name: "spectrum-c", value: "#a3e635" },
      { name: "success", value: "#9cff76" },
    ],
  },
];

const SPACING_STEPS = [4, 8, 12, 16, 24, 32, 48, 64];

const RADII = [
  { label: "10px", className: "rounded-[10px]" },
  { label: "14px — panel", className: "rounded-[14px]" },
  { label: "24px — card", className: "rounded-[24px]" },
  { label: "full — pill", className: "rounded-full" },
];

function Section({
  label,
  note,
  children,
}: {
  label: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-mono text-[12px] uppercase tracking-[0.12em] text-spectrum-b">
        {label}
      </h2>
      {note ? <p className="mt-1 text-[14px] text-subtle">{note}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function SwatchCard({ swatch }: { swatch: Swatch }) {
  return (
    <div>
      <div
        className="h-16 rounded-[14px] border border-border-soft"
        style={{ backgroundColor: swatch.value }}
      />
      <p className="mt-2 font-mono text-[12px] text-foreground">{swatch.name}</p>
      <p className="font-mono text-[11px] text-subtle">{swatch.value}</p>
    </div>
  );
}

export default function DesignPreviewPage() {
  return (
    <div>
      <p className="border-b border-border-soft bg-surface-2 px-6 py-2 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-spectrum-b">
        Temporary design preview — delete before shipping
      </p>

      <main className="mx-auto max-w-[1120px] space-y-16 px-6 py-16">
        <Section label="Colors" note="All color tokens from globals.css @theme.">
          <div className="space-y-8">
            {SWATCH_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                  {group.label}
                </p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {group.swatches.map((swatch) => (
                    <SwatchCard key={swatch.name} swatch={swatch} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section label="Typography">
          <div className="space-y-10">
            <div>
              <p className="mb-2 font-mono text-[11px] text-subtle">
                display · 64px · Bricolage Grotesque 600 · tracking tight
              </p>
              <p className="font-display text-[64px] font-semibold leading-[1.05] tracking-tight text-heading">
                Steal the mood, not the pixels.
              </p>
            </div>
            <div>
              <p className="mb-2 font-mono text-[11px] text-subtle">
                h2 · 40px · Bricolage Grotesque 600 · two-tone
              </p>
              <p className="font-display text-[40px] font-semibold leading-[1.1] tracking-tight text-heading">
                Extract the DNA. <span className="text-muted">Fit it to your service.</span>
              </p>
            </div>
            <div>
              <p className="mb-2 font-mono text-[11px] text-subtle">
                body · 17px · Inter 400
              </p>
              <p className="max-w-[640px] text-[17px] leading-relaxed text-foreground">
                likethat reads one or more references — repos you admire, sites
                whose mood you like — and synthesizes a design system that
                actually belongs to your product. Tokens, typography, spacing,
                and motion land in your codebase, not a moodboard.
              </p>
            </div>
            <div>
              <p className="mb-2 font-mono text-[11px] text-subtle">
                mono · 15px · JetBrains Mono 400
              </p>
              <p className="font-mono text-[15px] text-foreground">
                <span className="text-spectrum-b">❯</span> /likethat
                https://mastra.ai ../linear-clone
              </p>
            </div>
            <div>
              <p className="mb-2 font-mono text-[11px] text-subtle">
                eyebrow · 12px · JetBrains Mono · uppercase · 0.12em
              </p>
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-spectrum-b">
                How it works
              </p>
            </div>
          </div>
        </Section>

        <Section label="Spacing" note="4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px scale.">
          <div className="space-y-3">
            {SPACING_STEPS.map((step) => (
              <div key={step} className="flex items-center gap-4">
                <span className="w-12 shrink-0 font-mono text-[11px] text-subtle">
                  {step}px
                </span>
                <div
                  className="spectrum-line h-2 rounded-full opacity-60"
                  style={{ width: `${step}px` }}
                />
              </div>
            ))}
          </div>
        </Section>

        <Section label="Radius" note="10px small, 14px panel, 24px card, pill.">
          <div className="flex flex-wrap gap-8">
            {RADII.map((r) => (
              <div key={r.label}>
                <div
                  className={`h-16 w-16 border border-border-strong bg-surface-3 ${r.className}`}
                />
                <p className="mt-2 font-mono text-[11px] text-subtle">{r.label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section label="Buttons">
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              className="h-12 rounded-full border-2 border-border-solid bg-surface-3 px-6 font-semibold text-heading transition-colors duration-150 hover:bg-surface-4"
            >
              Get started
            </button>
            <button
              type="button"
              className="h-12 rounded-full bg-white px-6 font-semibold text-black transition-opacity duration-150 hover:opacity-90"
            >
              Install the skill
            </button>
            <button
              type="button"
              className="h-12 rounded-full border-2 border-border-solid bg-surface-3 px-6 font-mono text-[14px] text-heading transition-colors duration-150 hover:bg-surface-4"
            >
              <span className="text-spectrum-b">❯</span> /likethat
            </button>
            <a
              href="#"
              className="font-medium text-muted transition-colors duration-150 hover:text-heading"
            >
              Read the docs ↗
            </a>
          </div>
        </Section>

        <Section label="Gradient &amp; texture">
          <div className="space-y-8">
            <p className="spectrum-text font-display text-[40px] font-semibold leading-[1.1] tracking-tight">
              Violet to cyan to lime — the DNA strand.
            </p>
            <SpectrumLine />
            <div className="grain relative h-32 overflow-hidden rounded-[24px] border border-border-soft bg-surface-1">
              <Backdrop />
            </div>
          </div>
        </Section>

        <Section label="Mockups" note="Shared visual primitives from @/components/visuals.">
          <div className="grid gap-6 lg:grid-cols-3">
            <TerminalMock />
            <DnaReportMock />
            <DiffMock />
          </div>
        </Section>
      </main>
    </div>
  );
}
