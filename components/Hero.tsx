"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Flame, Dumbbell, PersonStanding } from "lucide-react";
import { FloatingCard, type FloatingCardProps } from "@/components/FloatingCard";
import { CTAButton } from "@/components/CTAButton";
import { cn } from "@/lib/cn";

const CARDS: (FloatingCardProps & { key: string })[] = [
  {
    key: "hours",
    icon: Clock,
    label: "Hours",
    value: "1.5",
    positionClass: "lg:absolute lg:top-[34%] lg:left-[15%]",
    rotationClass: "lg:rotate-[-10deg]",
    entranceDelay: 0.35,
    floatDelay: 0,
  },
  {
    key: "poses",
    icon: PersonStanding,
    label: "Poses",
    value: "20",
    positionClass: "lg:absolute lg:top-[34%] lg:right-[15%]",
    rotationClass: "lg:rotate-[10deg]",
    entranceDelay: 0.5,
    floatDelay: 0.8,
  },
  {
    key: "kcal",
    icon: Flame,
    label: "Kcal",
    value: "550",
    positionClass: "lg:absolute lg:bottom-[15%] lg:left-[16%]",
    rotationClass: "lg:rotate-[8deg]",
    entranceDelay: 0.65,
    floatDelay: 1.6,
  },
  {
    key: "sets",
    icon: Dumbbell,
    label: "Sets",
    value: "5",
    positionClass: "lg:absolute lg:bottom-[15%] lg:right-[16%]",
    rotationClass: "lg:rotate-[-8deg]",
    entranceDelay: 0.8,
    floatDelay: 2.4,
  },
];

function SideLabel({ text, side }: { text: string; side: "left" | "right" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-1.5 lg:flex",
        side === "left" ? "left-5" : "right-5",
      )}
    >
      {text.split("").map((c, i) => (
        <span
          key={i}
          className="font-display text-[11px] font-semibold tracking-[0.2em] text-white/25"
        >
          {c}
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex flex-1 flex-col lg:block">
      <SideLabel text="PREV" side="left" />
      <SideLabel text="NEXT" side="right" />

      {/* Headline — sits behind the hero image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="relative z-10 px-4 pt-3 text-center lg:absolute lg:inset-x-0 lg:top-[7%] lg:px-8"
      >
        <h1 className="font-display font-bold leading-[0.92] tracking-[-0.02em] text-cream text-[clamp(2.3rem,8.8vw,6.6rem)]">
          Sculpt <span className="text-cream/20">Your</span> Body,
          <br />
          Elevate <span className="text-cream/20">Your</span> Spirit
        </h1>
      </motion.div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-20 flex w-full justify-center lg:absolute lg:inset-0 lg:items-end lg:justify-center"
      >
        <div className="relative aspect-[720/1280] h-[44vh] max-w-[82%] sm:h-[52vh] lg:h-[82%]">
          <Image
            src="/images/hero.png"
            alt="Kris — personal trainer"
            fill
            priority
            sizes="(max-width: 1024px) 60vw, 440px"
            className="object-contain object-bottom"
            style={{
              filter: "grayscale(1) contrast(1.26) brightness(0.85)",
              WebkitMaskImage:
                "radial-gradient(40% 74% at 50% 50%, #000 42%, transparent 78%)",
              maskImage:
                "radial-gradient(40% 74% at 50% 50%, #000 42%, transparent 78%)",
            }}
          />
          {/* sink the lit background wall into the card black */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(44%_64%_at_50%_47%,transparent_36%,rgba(9,9,9,0.92)_80%)]"
          />
        </div>
      </motion.div>

      {/* Floating stat cards — 2x2 grid on mobile, positioned on lg */}
      <div className="relative z-30 mt-8 grid grid-cols-2 gap-3 px-6 sm:mx-auto sm:max-w-md lg:mt-0 lg:max-w-none lg:contents">
        {CARDS.map(({ key, ...card }) => (
          <FloatingCard key={key} {...card} />
        ))}
      </div>

      {/* Bottom row: happy spirits + CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        className="relative z-30 mt-10 flex flex-col items-center gap-6 px-6 pb-8 sm:flex-row sm:justify-between lg:absolute lg:inset-x-8 lg:bottom-7 lg:mt-0"
      >
        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[#0d0d0d]">
              <Image
                src="/images/hero.png"
                alt=""
                fill
                sizes="44px"
                className="object-cover object-top grayscale"
              />
            </div>
            <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[#0d0d0d]">
              <Image
                src="/images/hero.png"
                alt=""
                fill
                sizes="44px"
                className="scale-125 object-cover object-center grayscale"
              />
            </div>
          </div>
          <div className="leading-tight">
            <p className="font-display text-2xl font-bold text-white">12K+</p>
            <p className="text-xs text-white/50">Happy Spirits</p>
          </div>
        </div>

        <CTAButton label="Let's Start" href="#" />
      </motion.div>
    </section>
  );
}
