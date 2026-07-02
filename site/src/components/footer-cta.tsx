"use client";

import { useRef, useState } from "react";

const INSTALL_COMMAND = "node scripts/install-global.mjs";

export function FooterCta() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable — ignore
    }
  };

  return (
    <section id="get-started" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 grain">
        <div
          className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse, rgba(139,92,246,0.10), rgba(34,211,238,0.05) 50%, transparent 70%)",
          }}
        />
      </div>
      <div className="relative z-10 mx-auto max-w-[1120px] px-6 py-28 text-center md:py-36">
        <h2 className="font-display text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] text-heading sm:text-[52px]">
          Give your project
          <br />
          <span className="spectrum-text">a mood that fits.</span>
        </h2>
        <p className="mt-5 text-[17px] text-muted">
          Install once. Run it in any repository.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <div className="group flex h-12 items-center gap-3 rounded-full border-2 border-border-solid bg-surface-3 pl-5 pr-4 font-mono text-[15px] text-heading transition-colors duration-150 hover:border-[#3a3a3a]">
            <span className="text-spectrum-b">❯</span>
            <span>{INSTALL_COMMAND}</span>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy install command"
              className="flex items-center"
            >
              {copied ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="text-success"
                >
                  <path d="M2.5 8l3.5 3.5L12.5 4" />
                </svg>
              ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="text-subtle transition-colors duration-150 group-hover:text-muted"
                >
                  <rect x="5" y="5" width="8" height="8" rx="1.5" />
                  <path d="M10 5V3.5A1.5 1.5 0 0 0 8.5 2h-5A1.5 1.5 0 0 0 2 3.5v5A1.5 1.5 0 0 0 3.5 10H5" />
                </svg>
              )}
            </button>
          </div>
          <a
            href="https://github.com/basejb/likethat"
            className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors duration-150 hover:bg-[#e4e4e4]"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
