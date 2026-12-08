"use client";

import React, { useId, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

export interface MorphMetric {
  value: string;
  label: string;
}

export interface ReadingMorphCardProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt?: string;
  bio: string;
  metrics: MorphMetric[];
  collapsedCtaLabel?: string;
  expandedCtaLabel?: string;
  onAction?: () => void;
  className?: string;
}

const MORPH_SPRING = {
  type: "spring" as const,
  stiffness: 270,
  damping: 29,
  mass: 0.9,
};

export function ReadingMorphCard({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  bio,
  metrics,
  collapsedCtaLabel = "Read Bio",
  expandedCtaLabel = "View Work",
  onAction,
  className,
}: ReadingMorphCardProps) {
  const uid = useId();
  const [isMorphed, setIsMorphed] = useState(false);

  const visibleBottomMetrics = isMorphed ? metrics.slice(0, 3) : metrics.slice(0, 4);

  return (
    <LayoutGroup id={uid}>
      <motion.article
        layout
        transition={MORPH_SPRING}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setIsMorphed(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setIsMorphed(false);
        }}
        onClick={() => setIsMorphed((v) => !v)}
        role="button"
        tabIndex={0}
        aria-expanded={isMorphed}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsMorphed((v) => !v);
          }
        }}
        className={cn(
          "relative h-[500px] sm:h-[520px] w-full overflow-hidden rounded-[28px] cursor-pointer select-none transition-colors duration-300 shadow-[0_24px_60px_-20px_rgba(10,15,29,0.22)]",
          isMorphed
            ? "bg-white text-[#0A0F1D] border border-neutral-200 p-4 sm:p-5 flex flex-col justify-between"
            : "bg-[#0A0F1D] text-white border border-white/15 p-6 flex flex-col justify-between",
          className
        )}
      >
        {/* Portrait Media Container (morphs between full-bleed cover and framed top artwork) */}
        <motion.div
          layoutId={`portrait-${uid}`}
          transition={MORPH_SPRING}
          className={cn(
            "overflow-hidden",
            isMorphed
              ? "relative w-full h-[225px] sm:h-[240px] rounded-2xl shrink-0 bg-neutral-900"
              : "absolute inset-0 rounded-[28px] bg-[#0A0F1D]"
          )}
        >
          <img
            src={imageSrc}
            alt={imageAlt || title}
            className={cn(
              "w-full h-full object-cover object-[50%_18%] transition-transform duration-500",
              isMorphed ? "scale-[1.03]" : "scale-[1.06]"
            )}
          />
          {!isMorphed && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,8,17,0.72)_0%,rgba(5,8,17,0.12)_45%,rgba(5,8,17,0.88)_100%)]"
            />
          )}
        </motion.div>

        {!isMorphed ? (
          <>
            {/* Dark Full-Bleed Mode Top Bar */}
            <motion.div
              layout="position"
              transition={MORPH_SPRING}
              className="relative z-10 flex items-start justify-between gap-4"
            >
              <div>
                <h3
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5 font-medium">
                  {subtitle}
                </p>
              </div>

              <span className="shrink-0 inline-flex items-center px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-xs font-medium transition-colors">
                {collapsedCtaLabel}
              </span>
            </motion.div>

            {/* Dark Full-Bleed Mode Bottom Hairline Stats */}
            <motion.div
              layout="position"
              transition={MORPH_SPRING}
              className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
            >
              {visibleBottomMetrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={cn(
                    "min-w-0",
                    idx > 0 && "sm:border-l sm:border-white/25 sm:pl-3"
                  )}
                >
                  <div className="text-base sm:text-lg font-semibold text-white leading-tight truncate">
                    {m.value}
                  </div>
                  <div className="text-[11px] text-white/70 truncate mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </>
        ) : (
          <>
            {/* Morphed White Editorial Content */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.06 }}
              className="pt-4 space-y-2 flex-1"
            >
              <div>
                <h3
                  className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#0A0F1D] leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {title}
                </h3>
                <div className="text-xs font-mono uppercase tracking-wider text-[#0B5CFF] font-semibold mt-0.5">
                  {subtitle}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-3 pt-1">
                {bio}
              </p>
            </motion.div>

            {/* Morphed White Bottom Metrics & Action Pill */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.08 }}
              className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-3"
            >
              <div className="grid grid-cols-3 gap-3 sm:gap-5 flex-1 min-w-0">
                {visibleBottomMetrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className={cn(
                      "min-w-0",
                      idx > 0 && "border-l border-neutral-200 pl-3"
                    )}
                  >
                    <div className="text-sm sm:text-base font-semibold text-[#0A0F1D] leading-tight truncate">
                      {m.value}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-neutral-500 truncate mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {onAction && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAction();
                  }}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-neutral-100 hover:bg-[#0B5CFF] text-[#0A0F1D] hover:text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>{expandedCtaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </motion.div>
          </>
        )}
      </motion.article>
    </LayoutGroup>
  );
}

export default ReadingMorphCard;
