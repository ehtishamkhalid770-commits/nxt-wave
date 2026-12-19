import { useId } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** The abstract N: two stems joined by a forward-moving wave, with a signal node. */
export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--electric)" />
          <stop offset="1" stopColor="var(--cyan)" />
        </linearGradient>
      </defs>
      <path
        d="M6 25V7c9 0 11 18 20 18V7"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="26" cy="7" r="2.4" fill="var(--foreground)" />
    </svg>
  );
}

/** Wordmark. Colours follow the surface it sits on, so it works on dark and light backgrounds. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {!compact && (
        <span className="font-display text-[1.05rem] leading-none tracking-tight text-foreground">
          <span className="font-bold">NXT</span>
          <span className="font-medium text-foreground/80"> Wave Group</span>
        </span>
      )}
      <span className="sr-only">{compact ? site.name : ""}</span>
    </span>
  );
}
