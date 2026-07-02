"use client";

import { useState } from "react";

const items = [
  {
    question: "What is likethat?",
    answer:
      "A Claude Code skill plus two subagents. Point it at repositories or websites whose design you like; it reads their design DNA and establishes a fitting design system in the project you run it in — tokens, fonts, components, and a DESIGN.md.",
  },
  {
    question: "Is this a website cloner?",
    answer:
      "No. A clone reproduces one page pixel-for-pixel. likethat treats references as palettes: it decomposes their design by dimension, filters everything against your service's tone, and synthesizes something new.",
  },
  {
    question: "What can I use as a reference?",
    answer:
      "Local repository paths, live URLs, or a mix — layout from a repo, color and type from two sites. One analyzer runs per reference, in parallel.",
  },
  {
    question: "What does it write into my repo?",
    answer:
      "docs/likethat/DESIGN.md, one DNA report per reference, updated global stylesheet and font entry, representative components, and a temporary preview route. Paths are detected, never assumed.",
  },
  {
    question: "Do I have to answer its questions?",
    answer:
      "No. If you step away, it proceeds with the recommended options plus what it can read from your repo, and flags every assumption at the top of its final report. It only comes back to you when two references genuinely conflict and your context can't settle it.",
  },
  {
    question: "Was this page really made with likethat?",
    answer:
      "Yes. This entire landing page — tokens, components, copy, even the preview route — came from one request: analyze mastra.ai, init a Next.js app, and build a landing page in the new style. The DESIGN.md and DNA report from that run are in the repo, unedited.",
  },
  {
    question: "Which tools does it support?",
    answer:
      "Claude Code natively, and generated command files for Cursor, Codex, Windsurf, Gemini CLI, OpenCode, Copilot, Amazon Q, Continue, and Augment.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-6">
        <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.12em] text-spectrum-b">
          FAQ
        </p>
        <h2 className="font-display text-[32px] font-semibold tracking-[-0.01em] text-heading sm:text-[40px]">
          Frequently asked questions
        </h2>
        <div className="mt-10 rounded-[24px] border-2 border-[#161616] bg-surface-1 px-6 sm:px-8">
          <div className="divide-y divide-border-soft">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-[17px] font-medium text-heading">
                      {item.question}
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className={`shrink-0 text-subtle transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </button>
                  {isOpen && (
                    <p className="max-w-[65ch] pb-6 text-[15px] leading-relaxed text-muted">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
