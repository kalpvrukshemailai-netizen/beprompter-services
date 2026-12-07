"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  onEyebrowClick?: () => void;
  className?: string;
}

export function Hero({
  eyebrow = "Innovate Without Limits",
  title,
  subtitle,
  ctaLabel = "Explore Now",
  ctaHref = "#",
  onCtaClick,
  onEyebrowClick,
  className = ""
}: HeroProps) {
  return (
    <section
      id="hero"
      className={`relative mx-auto w-full pt-36 sm:pt-40 pb-24 px-6 text-center md:px-8 min-h-[calc(100dvh-40px)] flex flex-col justify-center overflow-hidden bg-[linear-gradient(to_bottom,#ffffff,#ffffff_50%,#e8ecf4_90%)] dark:bg-[linear-gradient(to_bottom,#000,#0000_30%,#898e8e_78%,#ffffff_99%_50%)] rounded-b-xl ${className}`}
    >
      {/* Grid BG */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-80 h-[600px] w-full bg-[linear-gradient(to_right,#e9edf5_1px,transparent_1px),linear-gradient(to_bottom,#e9edf5_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:6rem_5rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"
      />

      {/* Radial Horizon Accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[calc(100%-90px)] lg:top-[calc(100%-150px)] z-0 h-[500px] w-[700px] md:h-[500px] md:w-[1100px] lg:h-[750px] lg:w-[140%] -translate-x-1/2 rounded-[100%] border border-[#0B5CFF]/25 bg-white dark:bg-black bg-[radial-gradient(closest-side,#ffffff_82%,#0a0f1d)] dark:bg-[radial-gradient(closest-side,#000_82%,#ffffff)] animate-fade-up"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Eyebrow */}
        {eyebrow && (
          <a
            href={ctaHref}
            onClick={(e) => {
              if (onEyebrowClick) {
                e.preventDefault();
                onEyebrowClick();
              }
            }}
            className="group inline-block"
          >
            <span className="text-sm text-gray-600 dark:text-gray-400 mx-auto px-5 py-2 bg-gradient-to-tr from-zinc-300/10 via-gray-400/10 to-transparent border-2 border-gray-300/35 dark:border-white/10 rounded-3xl w-fit tracking-tight uppercase flex items-center justify-center">
              {eyebrow}
              <ChevronRight className="inline w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        )}

        {/* Title */}
        <h1 className="animate-fade-in -translate-y-4 text-balance bg-gradient-to-br from-black from-30% to-black/45 bg-clip-text py-6 text-5xl font-semibold leading-none tracking-tighter text-transparent opacity-0 sm:text-6xl md:text-7xl lg:text-8xl dark:from-white dark:to-white/40">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in mb-12 -translate-y-4 text-balance text-lg tracking-tight text-gray-600 dark:text-gray-400 opacity-0 md:text-xl max-w-3xl mx-auto">
          {subtitle}
        </p>

        {/* CTA */}
        {ctaLabel && (
          <div className="flex justify-center">
            {onCtaClick ? (
              <Button
                type="button"
                onClick={onCtaClick}
                className="mt-[-20px] w-fit md:w-56 h-11 px-7 rounded-full z-20 tracking-tight text-center text-base font-medium cursor-pointer bg-[#0A0F1D] hover:bg-[#0B5CFF] text-white"
              >
                {ctaLabel}
              </Button>
            ) : (
              <Button
                asChild
                className="mt-[-20px] w-fit md:w-56 h-11 px-7 rounded-full z-20 tracking-tight text-center text-base font-medium bg-[#0A0F1D] hover:bg-[#0B5CFF] text-white"
              >
                <a href={ctaHref}>{ctaLabel}</a>
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Bottom Fade */}
      <div
        aria-hidden
        className="pointer-events-none animate-fade-up relative mt-20 sm:mt-24 opacity-0 [perspective:2000px] after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,var(--background)_10%,transparent)]"
      />
    </section>
  );
}

export default Hero;
