"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { ArrowLeftRight } from "lucide-react";

const beforeSteps = [
  "Cart",
  "Sign in",
  "Address",
  "Shipping",
  "Billing",
  "Review",
  "Discount",
  "Upsell",
  "Insurance",
  "Payment",
  "3DS",
  "Confirm",
];

export function ProofSlider() {
  const [pos, setPos] = useState(50);

  return (
    <section id="proof" className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:px-16">
      <Reveal>
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#EDEDED] md:text-4xl">
          Proof: before vs after
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#EDEDED]/65">
          Drag the slider. Same revenue goal—fewer steps, faster trust, higher
          completion.
        </p>
      </Reveal>

      <Reveal className="mt-12" delay={0.05}>
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0A0A0A]">
          {/* After layer (full) */}
          <div className="relative min-h-[320px] p-6 md:min-h-[360px] md:p-10">
            <div className="absolute right-6 top-6 text-xs font-medium uppercase tracking-wider text-emerald-400/90">
              After
            </div>
            <div className="flex h-full flex-col justify-center">
              <p className="max-w-xl text-lg font-medium leading-relaxed text-[#EDEDED] md:text-xl">
                “Ship to my office, use my saved card, and confirm in one
                tap—no maze.”
              </p>
              <p className="mt-4 text-sm text-[#EDEDED]/50">
                Conversational checkout · 2 sentences · agent-ready context
              </p>
            </div>
          </div>

          {/* Before layer (clipped) */}
          <div
            className="absolute inset-0 bg-[#111] p-6 md:p-10"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <div className="absolute right-6 top-6 text-xs font-medium uppercase tracking-wider text-amber-400/90">
              Before
            </div>
            <div className="pr-4 pt-10">
              <p className="mb-4 text-sm font-medium text-[#EDEDED]/70">
                12-step checkout
              </p>
              <ol className="grid grid-cols-2 gap-2 text-[11px] text-[#EDEDED]/45 sm:grid-cols-3 md:grid-cols-4">
                {beforeSteps.map((s, i) => (
                  <li
                    key={s}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2 py-1.5"
                  >
                    {i + 1}. {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Divider + handle */}
          <div
            className="pointer-events-none absolute inset-y-0 bottom-0 top-0 w-px bg-white/20"
            style={{ left: `${pos}%` }}
          />
          <div
            className="absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-white/[0.15] bg-[#0A0A0A] shadow-lg"
            style={{ left: `${pos}%` }}
          >
            <ArrowLeftRight className="h-5 w-5 text-[#EDEDED]" />
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Compare before and after checkout"
          />
        </div>
      </Reveal>
    </section>
  );
}
