"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const lines = [
  `{`,
  `  "@context": "https://schema.org",`,
  `  "@type": "CheckoutAction",`,
  `  "name": "Agentic Commerce",`,
  `  "instrument": {`,
  `    "@type": "SoftwareAgent",`,
  `    "name": "ACP · Stripe / OpenAI",`,
  `    "reads": ["JSON-LD", "catalog", "intent"]`,
  `  },`,
  `  "potentialAction": {`,
  `    "@type": "PayAction",`,
  `    "target": "conversational-checkout"`,
  `  }`,
  `}`,
];

export function AgenticJsonLd() {
  const reduce = useReducedMotion();
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => {
      setCursor((c) => (c + 1) % lines.length);
    }, 520);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.03] p-1 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-4 w-4 rounded-full bg-red-500/80" />
        <span className="h-4 w-4 rounded-full bg-amber-500/80" />
        <span className="h-4 w-4 rounded-full bg-emerald-500/80" />
        <span className="ml-3 text-xs font-medium text-[#EDEDED]/45">
          agentic-feed.jsonld
        </span>
        <motion.span
          className="ml-auto text-[10px] font-medium uppercase tracking-wider text-emerald-400/90"
          animate={reduce ? { opacity: 1 } : { opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Live
        </motion.span>
      </div>
      <pre
        className="max-h-[min(420px,52vh)] overflow-auto p-4 font-mono text-[11px] leading-relaxed text-[#EDEDED]/85 sm:text-xs"
        aria-label="Simulated Agentic JSON-LD feed"
      >
        {lines.map((line, i) => (
          <motion.div
            key={line + i}
            className="block whitespace-pre"
            animate={
              reduce
                ? {}
                : {
                    opacity: i === cursor ? 1 : i < cursor ? 0.45 : 0.25,
                    backgroundColor:
                      i === cursor
                        ? "rgba(16, 185, 129, 0.12)"
                        : "transparent",
                  }
            }
            transition={{ duration: 0.35 }}
          >
            {line}
          </motion.div>
        ))}
        {!reduce && (
          <motion.span
            className="inline-block h-4 w-2 animate-pulse bg-emerald-400/80"
            aria-hidden
          />
        )}
      </pre>
    </div>
  );
}
