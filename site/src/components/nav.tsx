"use client";

import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-colors duration-150 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border-soft"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center gap-8 px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="spectrum-line rounded-[3px] block h-[14px] w-[14px] rotate-45"
          />
          <span className="whitespace-nowrap font-display font-semibold text-heading text-[17px]">
            likethat
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          <a
            href="#how-it-works"
            className="text-[15px] font-medium text-muted hover:text-heading transition-colors duration-150"
          >
            How it works
          </a>
          <a
            href="#output"
            className="text-[15px] font-medium text-muted hover:text-heading transition-colors duration-150"
          >
            Output
          </a>
          <a
            href="#faq"
            className="text-[15px] font-medium text-muted hover:text-heading transition-colors duration-150"
          >
            FAQ
          </a>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <a
            href="https://github.com/basejb/likethat"
            className="flex items-center gap-1.5 text-[15px] font-medium text-muted hover:text-heading transition-colors duration-150"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href="https://github.com/basejb/likethat"
            className="inline-flex h-10 items-center rounded-full border-2 border-border-solid bg-surface-3 px-4 text-[15px] font-semibold text-heading transition-colors duration-150 hover:border-[#3a3a3a] hover:bg-surface-4"
          >
            Docs
          </a>
          <a
            href="#get-started"
            className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-white px-4 text-[15px] font-semibold text-black transition-colors duration-150 hover:bg-[#e4e4e4]"
          >
            Get the skill
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
