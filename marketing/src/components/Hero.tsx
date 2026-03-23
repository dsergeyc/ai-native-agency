"use client";

import { KineticHeadline } from "./KineticHeadline";
import { AgenticJsonLd } from "./AgenticJsonLd";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-28 md:grid-cols-2 md:gap-16 md:px-12 lg:px-16 lg:pt-32"
    >
      <div className="flex flex-col justify-center gap-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#EDEDED]/45">
          AI Native Agency · Commerce systems
        </p>
        <KineticHeadline />
        <p className="max-w-xl text-pretty text-[15px] leading-relaxed text-[#EDEDED]/65 md:text-base">
          Stop shipping static storefronts. We design conversion paths that work
          for humans and for agents—fewer steps, faster checkout, measurable lift.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton
            href="#dual"
            className="rounded-full bg-[#EDEDED] px-6 py-3 text-sm font-semibold text-[#0A0A0A] shadow-lg transition-shadow hover:shadow-xl"
          >
            See the dual interface
          </MagneticButton>
          <MagneticButton
            href="#proof"
            className="rounded-full border border-white/[0.12] px-6 py-3 text-sm font-semibold text-[#EDEDED] hover:bg-white/[0.04]"
          >
            Before / after
          </MagneticButton>
        </div>
      </div>
      <div className="relative">
        <div
          className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-transparent to-violet-500/10 blur-2xl"
          aria-hidden
        />
        <AgenticJsonLd />
      </div>
    </section>
  );
}
