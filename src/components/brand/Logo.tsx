"use client";
import { cn } from "@/lib/utils";

export function KatalogBotLogo({
  className, compact = false, mono = false, animated = true, size = "md",
}: {
  className?: string; compact?: boolean; mono?: boolean; animated?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const stroke = mono ? "currentColor" : "var(--accent)";
  const gold = mono ? "currentColor" : "var(--accent-2)";
  const dims = { sm: 26, md: 34, lg: 44 }[size];
  const textSize = { sm: "text-base", md: "text-[22px]", lg: "text-[30px]" }[size];

  return (
    <div className={cn("inline-flex items-center gap-2 sm:gap-2.5 select-none group", className)} aria-label="KatalogBot">
      <svg
        width={dims} height={dims} viewBox="0 0 34 34" fill="none"
        className={cn(animated && "transition-transform duration-700 group-hover:rotate-[8deg] group-hover:scale-110")}
      >
        <defs>
          <linearGradient id="kb-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={gold} />
            <stop offset="50%" stopColor={stroke} />
            <stop offset="100%" stopColor={gold} />
          </linearGradient>
        </defs>

        {/* Open catalog pages */}
        <path
          d="M4 7.5c4-1.4 8.2-1.4 12.2 0v19c-4-1.4-8.2-1.4-12.2 0v-19Z"
          stroke={stroke} strokeWidth="1.4"
          className={cn(animated && "transition-all duration-500 group-hover:translate-x-[-1px]")}
        />
        <path
          d="M30 7.5c-4-1.4-8.2-1.4-12.2 0v19c4-1.4 8.2-1.4 12.2 0v-19Z"
          stroke={stroke} strokeWidth="1.4"
          className={cn(animated && "transition-all duration-500 group-hover:translate-x-[1px]")}
        />

        {/* Exhibition frame */}
        <rect x="2.5" y="4" width="29" height="26" stroke="url(#kb-grad)" strokeWidth="1.2" rx="1" opacity=".75" />

        {/* Discovery spark */}
        <g className={cn(animated && "origin-center transition-transform duration-500 group-hover:rotate-90")}>
          <circle cx="17" cy="17" r="2.2" fill="url(#kb-grad)" />
          <path d="M17 11.5v2M17 20.5v2M11.5 17h2M20.5 17h2"
            stroke={gold} strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Animated dot */}
        {animated && (
          <circle cx="17" cy="17" r="4.5" fill="none" stroke={gold} strokeWidth="0.8" opacity="0.4">
            <animate attributeName="r" values="3.5;7;3.5" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2.4s" repeatCount="indefinite" />
          </circle>
        )}
      </svg>

      {!compact && (
        <span
          className={cn("font-editorial leading-none tracking-tight", textSize)}
          style={{ color: "var(--ink)" }}
        >
          Katalog
          <span className="gold-text" style={{ color: gold }}>Bot</span>
        </span>
      )}
    </div>
  );
}

/** Kato assistant avatar with pulse */
export function KatoAvatar({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <div className={cn("relative rounded-full flex items-center justify-center", className)}
      style={{ width: size, height: size, background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}>
      <span className="text-gallery font-editorial" style={{ fontSize: size * 0.42 }}>K</span>
      <span className="absolute inset-0 rounded-full ring-accent" />
    </div>
  );
}
