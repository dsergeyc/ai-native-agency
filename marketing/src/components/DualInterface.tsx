"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bot, PanelTop, Sparkles, User } from "lucide-react";
import { Reveal } from "./Reveal";

const cards = [
  {
    title: "Humans",
    subtitle: "UI that converts",
    body: "Clear hierarchy, trust, and speed—fewer fields, better outcomes. Designed for thumbs and tabs, not demos.",
    icon: User,
    accent: "from-violet-500/20 to-transparent",
  },
  {
    title: "Agents",
    subtitle: "ACP-ready surfaces",
    body: "Structured data, JSON-LD, and agentic flows so commerce agents can reason about your catalog and checkout.",
    icon: Bot,
    accent: "from-emerald-500/20 to-transparent",
  },
] as const;

function IconPulse({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04]"
      animate={
        reduce
          ? {}
          : {
              boxShadow: [
                "0 0 0 0 rgba(16,185,129,0.25)",
                "0 0 0 12px rgba(16,185,129,0)",
              ],
            }
      }
      transition={{ duration: 2.2, repeat: Infinity }}
    >
      {children}
    </motion.div>
  );
}

export function DualInterface() {
  return (
    <section
      id="dual"
      className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:px-16"
    >
      <Reveal>
        <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#EDEDED]/45">
          <PanelTop className="h-4 w-4" />
          Dual interface
        </div>
        <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-[#EDEDED] md:text-4xl">
          Built for people and for agents.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#EDEDED]/65">
          One system. Two audiences. Humans get clarity; agents get structured
          signals—so your funnel works in the browser and in the next wave of
          AI-led commerce.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8">
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${c.accent} opacity-60`}
                aria-hidden
              />
              <div className="relative flex flex-col gap-5">
                <IconPulse>
                  <c.icon className="h-7 w-7 text-[#EDEDED]" strokeWidth={1.5} />
                </IconPulse>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#EDEDED]/45">
                    {c.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#EDEDED]">
                    {c.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-relaxed text-[#EDEDED]/65">
                  {c.body}
                </p>
                <div className="flex items-center gap-2 text-xs text-[#EDEDED]/40">
                  <Sparkles className="h-4 w-4" />
                  Micro-animated · production-ready patterns
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
