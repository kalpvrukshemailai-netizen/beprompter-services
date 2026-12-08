"use client";

import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export interface HeroSecondaryCta {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface HeroStatItem {
  val: string;
  label: string;
}

export interface HeroProps {
  variant?: "centered" | "split";
  theme?: "light" | "dark";
  eyebrow?: string;
  title: string;
  titleHighlight?: string;
  titleFontFamily?: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  secondaryCta?: HeroSecondaryCta;
  onEyebrowClick?: () => void;
  media?: React.ReactNode;
  stats?: HeroStatItem[];
  className?: string;
}

export function Hero({
  variant = "centered",
  theme = "light",
  eyebrow = "Innovate Without Limits",
  title,
  titleHighlight,
  titleFontFamily,
  subtitle,
  ctaLabel = "Explore Now",
  ctaHref = "#",
  onCtaClick,
  secondaryCta,
  onEyebrowClick,
  media,
  stats,
  className = ""
}: HeroProps) {
  const isSplit = variant === "split";
  const isDark = theme === "dark";

  const renderEyebrow = () => {
    if (!eyebrow) return null;
    return (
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
        <span
          className={`text-xs sm:text-sm px-4 sm:px-5 py-2 backdrop-blur-sm border rounded-3xl w-fit tracking-tight uppercase inline-flex items-center justify-center transition-colors ${
            isDark
              ? "text-neutral-300 bg-white/[0.04] border-white/15 hover:border-white/35"
              : "text-gray-600 bg-white/80 border-gray-300/60 hover:border-[#0B5CFF]/40 shadow-[0_1px_4px_rgba(10,15,29,0.04)]"
          }`}
        >
          {eyebrow}
          <ChevronRight className="inline w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </a>
    );
  };

  const renderPrimaryCta = () => {
    if (!ctaLabel) return null;
    const btnClasses = isSplit
      ? "w-fit h-11 px-6 sm:px-7 rounded-full z-20 tracking-tight text-center text-xs sm:text-sm font-semibold cursor-pointer bg-[#0A0F1D] hover:bg-[#0B5CFF] text-white inline-flex items-center gap-2 transition-colors"
      : isDark
      ? "w-fit md:w-52 h-11 px-7 rounded-md z-20 tracking-tight text-center text-base font-medium cursor-pointer bg-neutral-200 hover:bg-white text-neutral-950 inline-flex items-center justify-center gap-2 shadow-lg transition-colors"
      : "w-fit md:w-56 h-11 px-7 rounded-full z-20 tracking-tight text-center text-base font-medium cursor-pointer bg-[#0A0F1D] hover:bg-[#0B5CFF] text-white inline-flex items-center justify-center gap-2 transition-colors";

    if (onCtaClick) {
      return (
        <Button type="button" onClick={onCtaClick} className={btnClasses}>
          <span>{ctaLabel}</span>
          {isSplit && <ArrowRight className="w-4 h-4" />}
        </Button>
      );
    }
    return (
      <Button asChild className={btnClasses}>
        <a href={ctaHref}>
          <span>{ctaLabel}</span>
          {isSplit && <ArrowRight className="w-4 h-4" />}
        </a>
      </Button>
    );
  };

  const renderSecondaryCta = () => {
    if (!secondaryCta) return null;
    if (secondaryCta.onClick) {
      return (
        <Button
          type="button"
          variant="outline"
          onClick={secondaryCta.onClick}
          className="w-fit h-11 px-6 rounded-full z-20 tracking-tight text-xs sm:text-sm font-semibold cursor-pointer border-neutral-300 bg-white/80 hover:bg-white hover:border-[#0B5CFF]/50 text-[#0A0F1D]"
        >
          {secondaryCta.label}
        </Button>
      );
    }
    return (
      <Button
        asChild
        variant="outline"
        className="w-fit h-11 px-6 rounded-full z-20 tracking-tight text-xs sm:text-sm font-semibold border-neutral-300 bg-white/80 hover:bg-white hover:border-[#0B5CFF]/50 text-[#0A0F1D]"
      >
        <a href={secondaryCta.href || "#"}>{secondaryCta.label}</a>
      </Button>
    );
  };

  const sectionBg = isDark
    ? "bg-[linear-gradient(to_bottom,#000000_0%,#050608_42%,#898e8e_86%,#ffffff_100%)]"
    : "bg-[linear-gradient(to_bottom,#ffffff_0%,#f7f9fe_58%,#e7edf8_96%)]";

  const gridBg = isDark
    ? "bg-[linear-gradient(to_right,rgba(255,255,255,0.085)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.085)_1px,transparent_1px)]"
    : "bg-[linear-gradient(to_right,#e6ebf5_1px,transparent_1px),linear-gradient(to_bottom,#e6ebf5_1px,transparent_1px)]";

  const horizonStyle = isDark
    ? "border-t border-white/25 bg-black bg-[radial-gradient(closest-side,#000000_82%,#ffffff)]"
    : "border border-[#0B5CFF]/25 bg-white bg-[radial-gradient(closest-side,#ffffff_82%,#0a0f1d)]";

  return (
    <section
      id="hero"
      className={`relative mx-auto w-full ${
        isSplit
          ? "min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-28 lg:pt-28 pb-10 sm:pb-12 lg:pb-14 px-4 sm:px-6 text-left rounded-none"
          : "pt-28 sm:pt-44 pb-20 sm:pb-32 px-4 sm:px-6 text-center md:px-8 min-h-[100dvh] flex flex-col justify-center rounded-none"
      } overflow-hidden ${sectionBg} ${className}`}
    >
      {/* Architectural Hairline Grid BG */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 z-0 opacity-85 ${
          isSplit ? "h-full" : "h-[620px]"
        } w-full ${gridBg} bg-[size:6rem_5rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]`}
      />

      {/* Radial Horizon Accent */}
      <div
        aria-hidden
        className={`pointer-events-none absolute left-1/2 ${
          isSplit
            ? "top-[calc(100%-26px)] lg:top-[calc(100%-36px)] h-[420px] w-[760px] md:w-[1180px] lg:h-[620px] lg:w-[140%]"
            : "top-[calc(100%-90px)] lg:top-[calc(100%-135px)] h-[500px] w-[700px] md:h-[500px] md:w-[1100px] lg:h-[750px] lg:w-[140%]"
        } -translate-x-1/2 z-0 rounded-[100%] ${horizonStyle} animate-fade-up`}
      />

      {isSplit ? (
        <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between">
          <div className="my-auto py-4 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div>{renderEyebrow()}</div>

              <h1
                className="animate-fade-in opacity-0 text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.02] sm:leading-[0.96] tracking-tight text-[#0A0F1D] font-normal"
                style={titleFontFamily ? { fontFamily: titleFontFamily } : undefined}
              >
                {title}
                {titleHighlight && (
                  <>
                    <br />
                    <em className="text-[#0B5CFF] italic font-normal">{titleHighlight}</em>
                  </>
                )}
              </h1>

              <p className="animate-fade-in opacity-0 text-neutral-600 text-base sm:text-lg leading-relaxed max-w-[48ch]">
                {subtitle}
              </p>

              {(ctaLabel || secondaryCta) && (
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  {renderPrimaryCta()}
                  {renderSecondaryCta()}
                </div>
              )}
            </div>

            {/* Right Visual Column */}
            {media && (
              <div className="lg:col-span-6 animate-fade-up opacity-0">
                {media}
              </div>
            )}
          </div>

          {/* 4-Metric Hairline Strip */}
          {stats && stats.length > 0 && (
            <div className="mt-6 lg:mt-8 pt-6 lg:pt-7 border-t border-neutral-300/80 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 relative z-20">
              {stats.map((item) => (
                <div key={item.label}>
                  <div
                    className="text-3xl sm:text-4xl lg:text-[2.65rem] text-[#0A0F1D] leading-none tabular-nums"
                    style={titleFontFamily ? { fontFamily: titleFontFamily } : undefined}
                  >
                    {item.val}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mt-2">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 max-w-5xl mx-auto">
          {renderEyebrow()}

          {/* Title */}
          <h1
            className={`animate-fade-in text-balance bg-clip-text py-4 sm:py-6 text-4xl font-semibold leading-none tracking-tighter text-transparent opacity-0 sm:text-6xl md:text-7xl lg:text-8xl ${
              isDark
                ? "bg-gradient-to-br from-white from-30% to-white/45"
                : "bg-gradient-to-br from-black from-30% to-black/45"
            }`}
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p
            className={`animate-fade-in mb-10 text-balance text-lg tracking-tight opacity-0 md:text-xl max-w-3xl mx-auto ${
              isDark ? "text-neutral-300/90" : "text-gray-600"
            }`}
          >
            {subtitle}
          </p>

          {/* CTA */}
          {ctaLabel && <div className="flex justify-center pt-1">{renderPrimaryCta()}</div>}
        </div>
      )}
    </section>
  );
}

export default Hero;
