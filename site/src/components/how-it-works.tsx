import { SpectrumLine } from "@/components/visuals";

const STEPS: Array<{ number: string; title: string; body: string }> = [
  {
    number: "01",
    title: "You run it",
    body: "Type /likethat with any mix of URLs and local repo paths you want the look of.",
  },
  {
    number: "02",
    title: "It asks you three things",
    body: "What your project does, who it's for, the tone you want — or skip, and it proposes.",
  },
  {
    number: "03",
    title: "It reads, then adapts",
    body: "One analyzer per reference, in parallel. It keeps what fits your service and drops the rest.",
  },
  {
    number: "04",
    title: "It writes your code",
    body: "Tokens, fonts, and components land in your tree. The build stays green the whole time.",
  },
  {
    number: "05",
    title: "You review, it refines",
    body: "Check /design-preview and DESIGN.md. Redirect anything with one more sentence.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-6">
        <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.12em] text-spectrum-b">
          How you use it
        </p>
        <h2 className="font-display text-[32px] leading-[1.1] font-semibold tracking-[-0.01em] sm:text-[40px]">
          <span className="text-heading">One request. </span>
          <span className="text-muted">The agent carries it to shipped code.</span>
        </h2>

        <div className="relative mt-14">
          <SpectrumLine className="absolute top-1/2 left-0 right-0 -z-10 hidden opacity-40 md:block" />
          <div className="grid gap-4 md:grid-cols-5">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-[16px] border border-border-soft bg-surface-1 p-5 transition-colors duration-150 hover:border-border-strong"
              >
                <p className="font-mono text-[12px] text-spectrum-b">
                  {step.number}
                </p>
                <h3 className="font-display mt-3 text-[17px] font-semibold text-heading">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
