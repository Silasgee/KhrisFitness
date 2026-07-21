"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FloatingCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  /** Positioning classes — grid item on mobile, absolute on lg. */
  positionClass?: string;
  /** Tailwind rotation utility, applied on lg only (e.g. "lg:rotate-[-10deg]"). */
  rotationClass?: string;
  /** Entrance stagger delay in seconds. */
  entranceDelay?: number;
  /** Float-loop phase offset in seconds. */
  floatDelay?: number;
}

/**
 * A floating stat card: dark gradient, backdrop blur, soft glow, subtle
 * rotation and a gentle infinite float. Three motion layers keep the
 * entrance, the float loop and the static rotation from fighting over
 * the same transform.
 */
export function FloatingCard({
  icon: Icon,
  label,
  value,
  positionClass,
  rotationClass,
  entranceDelay = 0,
  floatDelay = 0,
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: entranceDelay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("z-30", positionClass)}
    >
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{
          duration: 4.5,
          delay: floatDelay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className={cn(
            "relative flex w-full flex-col gap-4 rounded-[22px] p-4",
            "sm:w-[128px]",
            "bg-gradient-to-b from-[#252e18]/85 to-[#0c0f08]/90 backdrop-blur-md",
            "border border-lime/15",
            "shadow-[0_18px_45px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(255,255,255,0.05)]",
            rotationClass,
          )}
        >
          {/* soft inner lime glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[22px] bg-[radial-gradient(120%_80%_at_20%_0%,rgba(200,240,49,0.14),transparent_60%)]"
          />
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-lime shadow-[0_0_16px_-2px_rgba(200,240,49,0.65)]">
            <Icon className="h-[18px] w-[18px] text-[#0d1400]" strokeWidth={2.4} />
          </span>
          <div className="relative flex flex-col">
            <span className="text-[12px] font-medium tracking-wide text-lime/70">
              {label}
            </span>
            <span className="font-display text-2xl font-bold leading-tight text-white">
              {value}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
