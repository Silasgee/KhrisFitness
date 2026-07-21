"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { KrisLogo } from "@/components/KrisLogo";
import { cn } from "@/lib/cn";

const NAV_LINKS = ["Home", "About", "Features", "Service", "Exercise"] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-40 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5"
    >
      {/* Logo */}
      <a href="#" className="flex items-center gap-2">
        <KrisLogo className="h-7 w-7 sm:h-8 sm:w-8" />
        <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
          Kris<span className="text-white/90"> Fitness</span>
        </span>
      </a>

      {/* Center nav (desktop) */}
      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
        {NAV_LINKS.map((link, i) => (
          <a
            key={link}
            href="#"
            className={cn(
              "relative text-[13px] font-medium transition-colors",
              i === 0 ? "text-white" : "text-white/45 hover:text-white/80",
            )}
          >
            {link}
            {i === 0 && (
              <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-lime" />
            )}
          </a>
        ))}
      </nav>

      {/* Right actions (desktop) */}
      <div className="hidden items-center gap-3 lg:flex">
        <a
          href="#"
          className="rounded-full border border-lime/30 bg-[#212b13] px-5 py-2 text-[13px] font-medium text-[#dcecb3] shadow-[0_0_20px_-6px_rgba(200,240,49,0.4)] transition-colors hover:bg-[#28351a]"
        >
          Contact Us
        </a>
        <a
          href="#"
          className="rounded-full border border-white/10 bg-[#141414] px-5 py-2 text-[13px] font-medium text-white shadow-[0_0_20px_-8px_rgba(200,240,49,0.5)] transition-colors hover:border-lime/30"
        >
          Get Started
        </a>
      </div>

      {/* Mobile toggle */}
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141414] text-white lg:hidden"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 top-[calc(100%+8px)] z-50 flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#101010]/95 p-4 backdrop-blur-xl lg:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <a
                key={link}
                href="#"
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  i === 0
                    ? "bg-white/5 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white",
                )}
              >
                {link}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <a
                href="#"
                className="rounded-full border border-lime/30 bg-[#212b13] px-5 py-2.5 text-center text-sm font-medium text-[#dcecb3]"
              >
                Contact Us
              </a>
              <a
                href="#"
                className="rounded-full border border-white/10 bg-[#141414] px-5 py-2.5 text-center text-sm font-medium text-white"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
