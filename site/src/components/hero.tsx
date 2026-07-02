"use client";

import { useState } from "react";
import { Backdrop, TerminalMock, DnaReportMock } from "@/components/visuals";

const COMMAND = "/likethat https://mastra.ai";

function CopyGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="5" y="5" width="8" height="8" rx="1.5" />
      <path d="M10 5V3.5A1.5 1.5 0 0 0 8.5 2h-5A1.5 1.5 0 0 0 2 3.5v5A1.5 1.5 0 0 0 3.5 10H5" />
    </svg>
  );
}

function CheckGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M2.5 8l3.5 3.5L12.5 4" />
    </svg>
  );
}

export function Hero() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(COMMAND);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="relative overflow-hidden">
      <Backdrop />
      <div className="relative z-10 mx-auto grid max-w-[1120px] gap-16 px-6 pt-24 pb-20 md:pt-32 lg:grid-cols-[11fr_9fr] lg:items-center">
        {/* Left column */}
        <div>
          <div
            className="animate-fade-up border-l-2 border-spectrum-a pl-3"
            style={{ animationDelay: "0s" }}
          >
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-spectrum-b">
              Claude Code skill
            </p>
            <p className="text-[13px] text-muted">
              One command · repos or URLs as references
            </p>
          </div>

          <h1
            className="animate-fade-up mt-8 font-display text-[44px] leading-[1.05] font-semibold tracking-[-0.02em] text-heading sm:text-[56px] lg:text-[64px]"
            style={{ animationDelay: "0.1s" }}
          >
            Steal the mood,
            <br />
            not the <span className="spectrum-text">pixels</span>.
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-[46ch] text-[17px] leading-relaxed text-muted"
            style={{ animationDelay: "0.2s" }}
          >
            likethat reads the colors, type, spacing, and motion of the
            sites and repos you admire — then writes a version that fits your
            project, straight into your code.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="group flex h-12 items-center gap-3 whitespace-nowrap rounded-full border-2 border-border-solid bg-surface-3 pl-5 pr-4 font-mono text-[13px] text-heading transition-colors duration-150 hover:border-[#3a3a3a] sm:text-[15px]">
              <span className="text-spectrum-b">❯</span>
              <span>{COMMAND}</span>
              <button
                type="button"
                onClick={copy}
                aria-label="Copy command"
                className="cursor-pointer"
              >
                {copied ? (
                  <CheckGlyph className="text-success" />
                ) : (
                  <CopyGlyph className="text-subtle transition-colors duration-150 group-hover:text-muted" />
                )}
              </button>
            </div>
            <a
              href="https://github.com/basejb/likethat"
              target="_blank"
              rel="noreferrer"
              className="text-[15px] font-medium text-muted transition-colors duration-150 hover:text-heading"
            >
              Read the docs ↗
            </a>
          </div>

          <p
            className="animate-fade-up mt-8 font-mono text-[12px] tracking-wide text-subtle"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="text-spectrum-c">●</span> This page was built by
            likethat itself — one request, mastra.ai as the reference.
          </p>
        </div>

        {/* Right column */}
        <div
          className="animate-fade-up relative hidden pb-14 sm:block"
          style={{ animationDelay: "0.25s" }}
        >
          <TerminalMock className="w-[92%]" />
          <DnaReportMock className="absolute -bottom-14 right-0 w-[54%] lg:-right-4" />
        </div>
      </div>
    </section>
  );
}
