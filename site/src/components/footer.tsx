const REPO = "https://github.com/basejb/likethat";

export function Footer() {
  return (
    <footer className="border-t border-border-soft">
      <div className="mx-auto max-w-[1120px] px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8 justify-between">
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="spectrum-line rounded-[3px] block h-[14px] w-[14px] rotate-45"
              />
              <span className="font-display font-semibold text-heading text-[17px]">
                likethat
              </span>
            </a>
            <p className="mt-4 text-[15px] text-muted max-w-sm">
              Reads the design DNA of references you admire and writes a
              version that fits your project.
            </p>
          </div>

          <div className="flex gap-16 text-[15px]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
                Project
              </div>
              <a
                href={REPO}
                className="text-muted hover:text-heading transition-colors duration-150 block py-1"
              >
                GitHub
              </a>
              <a
                href={`${REPO}#readme`}
                className="text-muted hover:text-heading transition-colors duration-150 block py-1"
              >
                README
              </a>
              <a
                href={`${REPO}/blob/main/scripts/install-global.mjs`}
                className="text-muted hover:text-heading transition-colors duration-150 block py-1"
              >
                Install script
              </a>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
                Output
              </div>
              <a
                href={`${REPO}/blob/main/docs/likethat/DESIGN.md`}
                className="text-muted hover:text-heading transition-colors duration-150 block py-1"
              >
                DESIGN.md
              </a>
              <a
                href={`${REPO}/tree/main/docs/likethat/dna`}
                className="text-muted hover:text-heading transition-colors duration-150 block py-1"
              >
                DNA reports
              </a>
              <a
                href="/design-preview"
                className="text-muted hover:text-heading transition-colors duration-150 block py-1"
              >
                Preview route
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border-soft mt-10 pt-6">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            © 2026 LIKETHAT
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            <span className="font-mono text-[11px] tracking-[0.14em] text-success/80">
              BUILD PASSING
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
