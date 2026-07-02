import { DnaReportMock, DiffMock, WindowFrame } from "@/components/visuals";

function SwatchChip({ hex }: { hex: string }) {
  return (
    <span
      aria-hidden
      className="h-3.5 w-3.5 shrink-0 rounded-full border border-border-strong"
      style={{ backgroundColor: hex }}
    />
  );
}

function RadiusChip({ radius }: { radius: string }) {
  return (
    <span
      aria-hidden
      className="h-3.5 w-3.5 shrink-0 border border-border-strong bg-surface-3"
      style={{ borderRadius: radius }}
    />
  );
}

/** Inline synthesis window — reference values adapted into ours. */
function SynthesisMock() {
  return (
    <WindowFrame title="synthesis">
      <p className="px-4 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
        reference → yours
      </p>
      <div className="py-2">
        <div className="flex items-center gap-2 px-4 py-2 font-mono text-[11.5px]">
          <SwatchChip hex="#18fb6f" />
          <span className="text-muted">#18fb6f</span>
          <span className="text-subtle">→</span>
          <SwatchChip hex="#a78bfa" />
          <span className="text-foreground">#a78bfa</span>
          <span className="ml-auto text-subtle">primary · rehued</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 font-mono text-[11.5px]">
          <SwatchChip hex="#020202" />
          <span className="text-muted">#020202</span>
          <span className="text-subtle">→</span>
          <SwatchChip hex="#050505" />
          <span className="text-foreground">#050505</span>
          <span className="ml-auto text-subtle">bg · lifted</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 font-mono text-[11.5px]">
          <RadiusChip radius="7px" />
          <span className="text-muted">40px</span>
          <span className="text-subtle">→</span>
          <RadiusChip radius="4px" />
          <span className="text-foreground">24px</span>
          <span className="ml-auto text-subtle">radius · scaled</span>
        </div>
      </div>
    </WindowFrame>
  );
}

const CARDS: Array<{ title: string; body: string; visual: React.ReactNode }> = [
  {
    title: "One report per reference",
    body: "Colors, type, spacing, radii, motion, and voice — extracted into an auditable DNA file.",
    visual: <DnaReportMock />,
  },
  {
    title: "Applied, not suggested",
    body: "Tokens land in globals.css, fonts in your layout, components in your tree.",
    visual: <DiffMock />,
  },
  {
    title: "Your service stays the owner",
    body: "Values that don't fit your tone get adapted or dropped — nothing is adopted wholesale.",
    visual: <SynthesisMock />,
  },
];

export function FeatureShowcase() {
  return (
    <section id="output" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-6">
        <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.12em] text-spectrum-b">
          Output
        </p>
        <h2 className="font-display text-[32px] leading-[1.1] font-semibold tracking-[-0.01em] sm:text-[40px]">
          <span className="text-heading">Not a moodboard. </span>
          <span className="text-muted">Real files in your repo.</span>
        </h2>
        <p className="mt-4 max-w-[52ch] text-[17px] text-muted">
          Every run ends as code you can ship — audited reports, applied tokens,
          and a design doc your team can read.
        </p>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="overflow-hidden rounded-[24px] border-2 border-[#161616] bg-surface-1 transition-colors duration-150 hover:border-[#242424]"
            >
              <div className="p-7 pb-0">
                <h3 className="font-display text-[20px] font-semibold text-heading">
                  {card.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {card.body}
                </p>
                <div className="mt-6 -mb-3">{card.visual}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
