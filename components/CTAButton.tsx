"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface CTAButtonProps {
  label: string;
  href?: string;
  className?: string;
  /** Show the triple-chevron accent (used by the big hero CTA). */
  chevrons?: boolean;
}

/**
 * Bright lime pill CTA with a soft glow that intensifies on hover.
 * Reused for the primary "Let's Start" hero action.
 */
export function CTAButton({
  label,
  href = "#",
  className,
  chevrons = true,
}: CTAButtonProps) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5",
        "font-display text-[15px] font-semibold text-[#0d1400]",
        "shadow-[0_0_28px_-4px_rgba(200,240,49,0.55)]",
        "transition-shadow duration-300 hover:shadow-[0_0_44px_0px_rgba(200,240,49,0.7)]",
        className,
      )}
    >
      {label}
      {chevrons && (
        <span className="flex items-center -space-x-2.5 transition-transform duration-300 group-hover:translate-x-1">
          <ChevronRight className="h-4 w-4" strokeWidth={3} />
          <ChevronRight className="h-4 w-4 opacity-70" strokeWidth={3} />
          <ChevronRight className="h-4 w-4 opacity-40" strokeWidth={3} />
        </span>
      )}
    </motion.a>
  );
}
