"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Layers,
  Mail,
  Sparkles,
  SplitSquareHorizontal,
} from "lucide-react";

const items = [
  { id: "hero", label: "Intro", icon: Sparkles },
  { id: "dual", label: "Dual", icon: SplitSquareHorizontal },
  { id: "services", label: "Services", icon: Layers },
  { id: "proof", label: "Proof", icon: LayoutGrid },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

export function FloatingDock() {
  function scrollTo(id: string) {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <nav
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0A0A0A]/80 px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl md:gap-2"
        aria-label="Section navigation"
      >
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => scrollTo(id)}
            className={cn(
              "flex items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium text-[#EDEDED]/70 transition-colors hover:bg-white/[0.06] hover:text-[#EDEDED] md:px-4"
            )}
          >
            <Icon className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </nav>
    </motion.div>
  );
}
