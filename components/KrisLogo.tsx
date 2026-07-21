import { cn } from "@/lib/cn";

/**
 * Minimalist geometric "K" mark rendered in the lime accent.
 * A clean vertical stem plus a single chevron arm — premium and simple.
 */
export function KrisLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="Kris Fitness"
      className={cn("h-8 w-8", className)}
    >
      {/* vertical stem */}
      <rect x="4.5" y="4" width="5.2" height="24" rx="2.2" fill="#C8F031" />
      {/* upper + lower diagonal arms as one solid chevron */}
      <path
        d="M11.5 16.2 L23.2 4.4 L30 4.4 L18.4 16 L30 27.6 L23.2 27.6 Z"
        fill="#C8F031"
      />
    </svg>
  );
}
