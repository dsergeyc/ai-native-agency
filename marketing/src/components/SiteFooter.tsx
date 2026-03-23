"use client";

import { MagneticButton } from "./MagneticButton";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-white/[0.06] bg-[#080808] px-6 py-16 md:px-12 lg:px-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="text-lg font-semibold text-[#EDEDED]">AI Native Agency</p>
          <p className="mt-1 text-sm text-[#EDEDED]/50">
            Functional minimalism · Agentic commerce
          </p>
        </div>
        <MagneticButton
          href="mailto:dsergeyc@gmail.com?subject=AI%20Native%20Agency"
          className="rounded-full bg-[#EDEDED] px-6 py-3 text-sm font-semibold text-[#0A0A0A]"
        >
          Let&apos;s talk
        </MagneticButton>
      </div>
      <p className="mx-auto mt-12 max-w-7xl text-xs text-[#EDEDED]/35">
        © {new Date().getFullYear()} AI Native Agency
      </p>
    </footer>
  );
}
