"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Search, ShoppingBag } from "lucide-react";
import { Reveal } from "./Reveal";

const pillars = [
  {
    title: "Agentic commerce",
    sub: "Stripe · OpenAI ACP",
    body: "Wire checkout and catalog data so agents can complete purchases with trust—structured payloads, not brittle scrapes.",
    icon: ShoppingBag,
  },
  {
    title: "Generative UI systems",
    sub: "Adaptive checkout",
    body: "Components that adapt to intent, cart, and risk—fewer steps, clearer totals, faster time-to-payment.",
    icon: LayoutTemplate,
  },
  {
    title: "AEO for catalogs",
    sub: "Answer Engine Optimization",
    body: "Product surfaces that surface in search and assistants—clean entities, crisp answers, less hallucination risk.",
    icon: Search,
  },
] as const;

export function ServicesPillars() {
  return (
    <section
      id="services"
      className="border-y border-white/[0.06] bg-[#080808] py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <Reveal>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#EDEDED] md:text-4xl">
            Three pillars
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#EDEDED]/65">
            ROI in three words: conversion, speed, trust. Pick a lane—we ship
            systems that move the needle.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04]">
                  <p.icon className="h-5 w-5 text-[#EDEDED]" strokeWidth={1.5} />
                </div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#EDEDED]/45">
                  {p.sub}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#EDEDED]">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#EDEDED]/60">
                  {p.body}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
