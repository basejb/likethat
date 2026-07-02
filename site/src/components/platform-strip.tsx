const PLATFORMS: Array<{ name: string; className?: string }> = [
  { name: "Claude Code" },
  { name: "Cursor", className: "tracking-[-0.01em]" },
  { name: "Codex", className: "font-mono text-[14px]" },
  { name: "Windsurf" },
  { name: "Gemini CLI", className: "font-mono text-[14px]" },
  { name: "OpenCode" },
  { name: "Copilot" },
  { name: "Amazon Q" },
  { name: "Continue", className: "italic" },
  { name: "Augment" },
];

export function PlatformStrip() {
  return (
    <section className="border-y border-border-soft">
      <div className="mx-auto max-w-[1120px] px-6 py-10">
        <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
          Ships as commands for
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {PLATFORMS.map((p) => (
            <span
              key={p.name}
              className={`text-[15px] font-medium text-[#5c5c5c] transition-colors duration-150 hover:text-muted ${p.className ?? ""}`}
            >
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
