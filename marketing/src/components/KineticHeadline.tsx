"use client";

import { motion, useReducedMotion } from "framer-motion";

const line1 = "The End of the";
const line2 = "Static Storefront.";

export function KineticHeadline() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <h1 className="text-balance text-4xl font-semibold tracking-tight text-[#EDEDED] sm:text-5xl lg:text-6xl">
        {line1} {line2}
      </h1>
    );
  }

  return (
    <h1 className="text-balance text-4xl font-semibold tracking-[-0.04em] text-[#EDEDED] sm:text-5xl lg:text-6xl">
      <motion.span
        className="block overflow-hidden"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } },
        }}
      >
        {line1.split(" ").map((word) => (
          <span key={word} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "100%" },
                show: { y: 0 },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </motion.span>
      <motion.span
        className="mt-1 block overflow-hidden text-[#EDEDED]"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.05, delayChildren: 0.35 } },
        }}
      >
        {line2.split(" ").map((word) => (
          <span key={word} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block bg-gradient-to-r from-[#EDEDED] to-[#a1a1aa] bg-clip-text text-transparent"
              variants={{
                hidden: { y: "100%" },
                show: { y: 0 },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </motion.span>
    </h1>
  );
}
