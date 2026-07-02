import type { ReactNode } from "react";

/* Shared visual primitives — see docs/likethat/DESIGN.md "Visual Language" */

/** Dotted organic path field + spectrum aurora glows + grain. Absolutely fills a relative parent. */
export function Backdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`grain pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="animate-aurora absolute -top-1/4 left-1/2 h-[70%] w-[80%] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 30% 40%, rgba(139,92,246,0.10), transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(34,211,238,0.07), transparent 60%)",
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full opacity-45"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g
          stroke="#3a3a3a"
          strokeWidth="1.5"
          strokeDasharray="1 7"
          strokeLinecap="round"
        >
          <path d="M-60 220 C 180 120, 340 340, 560 260 S 900 60, 1120 180 S 1400 380, 1520 300" />
          <path d="M-40 560 C 200 480, 420 660, 660 560 S 1000 400, 1240 520 S 1440 660, 1560 600" />
          <path d="M120 -40 C 60 180, 260 320, 200 520 S 40 760, 180 940" />
          <path d="M1240 -60 C 1180 140, 1340 280, 1280 460 S 1120 700, 1260 920" />
          <circle cx="560" cy="260" r="52" />
          <circle cx="1120" cy="180" r="76" />
          <circle cx="660" cy="560" r="44" />
        </g>
      </svg>
    </div>
  );
}

/** Thin violet→cyan→lime gradient rule — the DNA strand motif. */
export function SpectrumLine({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`spectrum-line h-px w-full rounded-full ${className}`}
    />
  );
}

/** App-window chrome: traffic lights + mono title bar. */
export function WindowFrame({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] border border-border-strong bg-surface-1 shadow-frame ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-border-soft bg-surface-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
        <span className="ml-2 font-mono text-[11px] tracking-wide text-subtle">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Terminal running the skill — streamed analysis lines. */
export function TerminalMock({ className = "" }: { className?: string }) {
  return (
    <WindowFrame title="claude — likethat" className={className}>
      <div className="space-y-1.5 px-4 py-4 font-mono text-[12.5px] leading-relaxed">
        <p>
          <span className="text-spectrum-b">❯</span>{" "}
          <span className="text-heading">/likethat mastra.ai</span>
        </p>
        <p className="text-subtle"># analyzing reference…</p>
        <p className="text-muted">
          <span className="text-success">✓</span> colors&nbsp;&nbsp;12 tokens
        </p>
        <p className="text-muted">
          <span className="text-success">✓</span> type&nbsp;&nbsp;&nbsp;&nbsp;68/40/17
          · w520
        </p>
        <p className="text-muted">
          <span className="text-success">✓</span> radius&nbsp;&nbsp;pill · 40px
        </p>
        <p className="text-muted">
          <span className="text-success">✓</span> motion&nbsp;&nbsp;150ms ease
        </p>
        <p className="text-subtle"># synthesizing…</p>
        <p>
          <span className="text-spectrum-a">→</span>{" "}
          <span className="text-foreground">writing DESIGN.md</span>
        </p>
      </div>
    </WindowFrame>
  );
}

const SWATCHES = [
  { name: "--background", hex: "#050505" },
  { name: "--primary", hex: "#a78bfa" },
  { name: "--spectrum-b", hex: "#22d3ee" },
  { name: "--spectrum-c", hex: "#a3e635" },
];

/** DNA report panel — extracted token swatch rows. */
export function DnaReportMock({ className = "" }: { className?: string }) {
  return (
    <WindowFrame title="dna/mastra-ai.md" className={className}>
      <div className="px-4 py-4">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
          extracted tokens
        </p>
        <div className="space-y-2">
          {SWATCHES.map((s) => (
            <div
              key={s.name}
              className="flex items-center gap-3 rounded-lg border border-border-soft bg-surface-2 px-3 py-2"
            >
              <span
                className="h-4 w-4 shrink-0 rounded-full border border-border-strong"
                style={{ backgroundColor: s.hex }}
              />
              <span className="font-mono text-[12px] text-foreground">
                {s.name}
              </span>
              <span className="ml-auto font-mono text-[12px] text-subtle">
                {s.hex}
              </span>
            </div>
          ))}
          <div className="flex items-center gap-3 rounded-lg border border-border-soft bg-surface-2 px-3 py-2">
            <span className="font-display text-[13px] font-semibold text-heading">
              Aa
            </span>
            <span className="font-mono text-[12px] text-foreground">
              display
            </span>
            <span className="ml-auto font-mono text-[12px] text-subtle">
              Bricolage · 600
            </span>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

const DIFF_LINES: Array<{ kind: "ctx" | "add" | "del"; text: string }> = [
  { kind: "ctx", text: ":root {" },
  { kind: "del", text: "  --background: #ffffff;" },
  { kind: "add", text: "  --background: #050505;" },
  { kind: "add", text: "  --primary: oklch(0.74 0.17 295);" },
  { kind: "add", text: "  --radius-card: 24px;" },
  { kind: "add", text: "  --ease-brand: cubic-bezier(0.4, 0, 0.2, 1);" },
  { kind: "ctx", text: "}" },
];

/** Code diff panel — tokens being applied to globals.css. */
export function DiffMock({ className = "" }: { className?: string }) {
  return (
    <WindowFrame title="src/app/globals.css" className={className}>
      <div className="px-1 py-3 font-mono text-[12.5px] leading-relaxed">
        {DIFF_LINES.map((l, i) => (
          <p
            key={i}
            className={
              l.kind === "add"
                ? "bg-[#a3e63514] px-3 text-[#c8f286]"
                : l.kind === "del"
                  ? "bg-[#fb2c3612] px-3 text-[#e07a80] line-through decoration-[#e07a8066]"
                  : "px-3 text-subtle"
            }
          >
            <span className="mr-2 select-none text-subtle">
              {l.kind === "add" ? "+" : l.kind === "del" ? "-" : " "}
            </span>
            {l.text}
          </p>
        ))}
      </div>
    </WindowFrame>
  );
}
