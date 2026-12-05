"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { Check, CheckCircle2, GripVertical, TriangleAlert } from "lucide-react";

export interface AsciiDissolveComparisonProps {
  problemsTitle?: string;
  solutionsTitle?: string;
  problems: string[];
  solutions: string[];
  className?: string;
}

const ASCII_DENSE = ["@", "#", "%", "&", "$", "W", "M"];
const ASCII_MID = ["*", "+", "=", "/", "?", "x", "~"];
const ASCII_SPARSE = [":", "-", ".", "·", "'", "`"];

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function AsciiDissolveComparison({
  problemsTitle = "Common Bottlenecks",
  solutionsTitle = "With BePrompter",
  problems,
  solutions,
  className = ""
}: AsciiDissolveComparisonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splitRef = useRef(0.5);
  const draggingRef = useRef(false);
  const hasPlayedIntroRef = useRef(false);

  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const splitMv = useMotionValue(0.5);
  const [splitPct, setSplitPct] = useState(50);
  const [mode, setMode] = useState<"before" | "split" | "after">("split");
  const [isDragging, setIsDragging] = useState(false);

  // Sync motion value to React state & ref cleanly
  useEffect(() => {
    const unsub = splitMv.on("change", (latest) => {
      const clamped = clamp01(latest);
      splitRef.current = clamped;
      setSplitPct(clamped * 100);
    });
    return () => unsub();
  }, [splitMv]);

  // Intro dissolve sweep once when scrolled into view:
  // Desktop sweeps 86% -> 16% -> 50% (Split comparison); small mobile sweeps 92% -> 4% ("After" readable full width)
  useEffect(() => {
    if (!isInView || hasPlayedIntroRef.current) return;
    hasPlayedIntroRef.current = true;

    const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
    if (prefersReduced) {
      const restTarget = isMobile ? 0.04 : 0.5;
      splitMv.set(restTarget);
      setMode(isMobile ? "after" : "split");
      return;
    }

    splitMv.set(0.9);
    const controls = animate(splitMv, isMobile ? [0.9, 0.04] : [0.9, 0.16, 0.5], {
      duration: isMobile ? 1.4 : 2.1,
      times: isMobile ? [0, 1] : [0, 0.48, 1],
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        setMode(isMobile ? "after" : "split");
      }
    });

    return () => controls.stop();
  }, [isInView, prefersReduced, splitMv]);

  // Animate split target smoothly when clicking segmented modes
  const animateToMode = (nextMode: "before" | "split" | "after") => {
    setMode(nextMode);
    const target = nextMode === "before" ? 0.94 : nextMode === "after" ? 0.06 : 0.5;
    if (prefersReduced) {
      splitMv.set(target);
      return;
    }
    animate(splitMv, target, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1]
    });
  };

  // Update mode indicator dynamically based on dragged position
  const updateModeFromSplit = (ratio: number) => {
    if (ratio >= 0.72) setMode("before");
    else if (ratio <= 0.28) setMode("after");
    else setMode("split");
  };

  const scrubFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = clamp01((clientX - rect.left) / Math.max(1, rect.width));
    splitMv.stop();
    splitMv.set(ratio);
    updateModeFromSplit(ratio);
  };

  // Retina Canvas2D ASCII Dissolve Matrix around the active seam
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTick = 0;

    const CELL_W = 11;
    const CELL_H = 15;
    const BAND_RADIUS = 108;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const renderAsciiSeam = (time: number) => {
      rafId = requestAnimationFrame(renderAsciiSeam);

      // Cap glyph churn around ~16fps for clean crisp retro-terminal shimmer without burning CPU
      if (time - lastTick < 62 && !draggingRef.current) return;
      lastTick = time;

      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const seamX = splitRef.current * width;
      const startCol = Math.max(0, Math.floor((seamX - BAND_RADIUS) / CELL_W));
      const endCol = Math.min(Math.ceil(width / CELL_W), Math.ceil((seamX + BAND_RADIUS) / CELL_W));
      const rows = Math.ceil(height / CELL_H);

      ctx.font = '600 12px ui-monospace, "IBM Plex Mono", SFMono-Regular, Menlo, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const frameSeed = prefersReduced ? 1 : Math.floor(time / 70);

      for (let c = startCol; c <= endCol; c++) {
        const cx = c * CELL_W + CELL_W * 0.5;
        const dist = Math.abs(cx - seamX);
        if (dist > BAND_RADIUS) continue;

        const norm = dist / BAND_RADIUS; // 0 at seam -> 1 at outer edge
        const densityThreshold = Math.pow(1 - norm, 1.35);

        for (let r = 0; r < rows; r++) {
          // Deterministic fast hash per grid cell + gentle time seed
          let h = ((c * 374761393 + r * 668265263 + frameSeed * 1442695041) ^ 0x5bf03635) >>> 0;
          h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
          const rand = (h & 0xffff) / 0xffff;

          if (rand > densityThreshold * 0.92) continue;

          const cy = r * CELL_H + CELL_H * 0.5;
          const charSeed = (h >>> 16) & 0xff;
          const glyph =
            norm < 0.28
              ? ASCII_DENSE[charSeed % ASCII_DENSE.length]
              : norm < 0.62
              ? ASCII_MID[charSeed % ASCII_MID.length]
              : ASCII_SPARSE[charSeed % ASCII_SPARSE.length];

          const isLeftBlueSide = cx < seamX;
          const alpha = Math.max(0.14, Math.min(0.95, (1 - norm) * 0.95));

          if (isLeftBlueSide) {
            ctx.fillStyle =
              norm < 0.25 && charSeed % 5 === 0
                ? `rgba(191, 219, 254, ${alpha})`
                : `rgba(255, 255, 255, ${alpha * 0.9})`;
          } else {
            ctx.fillStyle =
              norm < 0.25 && charSeed % 4 === 0
                ? `rgba(52, 211, 153, ${alpha})`
                : norm < 0.45 && charSeed % 6 === 0
                ? `rgba(59, 130, 246, ${alpha})`
                : `rgba(229, 231, 235, ${alpha * 0.78})`;
          }

          ctx.fillText(glyph, cx, cy);
        }
      }
    };

    rafId = requestAnimationFrame(renderAsciiSeam);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [prefersReduced]);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Control Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-600 font-semibold">
            Before vs After Architecture
          </span>
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-950 mt-0.5">
            Bottlenecks dissolved into clean engineering
          </h3>
        </div>

        {/* Interactive Mode Switcher */}
        <div
          role="group"
          aria-label="Comparison view mode"
          className="inline-flex items-center p-1 rounded-full bg-neutral-100 border border-neutral-200 self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => animateToMode("before")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === "before"
                ? "bg-[#165DFC] text-white shadow-xs"
                : "text-neutral-600 hover:text-neutral-950"
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => animateToMode("split")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === "split"
                ? "bg-white text-neutral-950 shadow-xs border border-neutral-200/80"
                : "text-neutral-600 hover:text-neutral-950"
            }`}
          >
            ASCII Split
          </button>
          <button
            type="button"
            onClick={() => animateToMode("after")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === "after"
                ? "bg-[#14161A] text-white shadow-xs"
                : "text-neutral-600 hover:text-neutral-950"
            }`}
          >
            After · BePrompter
          </button>
        </div>
      </div>

      {/* Main Comparison Surface */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          scrubFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          scrubFromClientX(e.clientX);
        }}
        onPointerUp={(e) => {
          if (!draggingRef.current) return;
          draggingRef.current = false;
          setIsDragging(false);
          e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
          setIsDragging(false);
        }}
        className={`relative rounded-3xl overflow-hidden border border-neutral-200 shadow-xl select-none min-h-[340px] sm:min-h-[360px] ${
          isDragging ? "cursor-grabbing" : "cursor-ew-resize"
        }`}
      >
        {/* LAYER B (BASE): Dark Obsidian "After · With BePrompter" */}
        <div className="relative z-0 bg-[#14161A] text-white p-6 sm:p-8 lg:p-10 min-h-[340px] sm:min-h-[360px] grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Ghost Left Column space when split is active; centered or right-aligned cleanly */}
          <div className="hidden md:flex flex-col justify-center opacity-25 pointer-events-none select-none pr-6">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-400 mb-2">
              Legacy state replaced
            </span>
            <p className="text-4xl lg:text-5xl font-bold tracking-tight text-white/40">
              After
            </p>
          </div>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-xs font-semibold">
              <CheckCircle2 size={14} />
              <span>{solutionsTitle}</span>
            </div>

            <ul className="space-y-3">
              {solutions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-neutral-100 leading-relaxed bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3"
                >
                  <Check className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* LAYER A (TOP WIPED): Cobalt Blue "Before · Common Bottlenecks" */}
        <div
          aria-hidden={splitPct < 6}
          className="absolute inset-0 z-10 bg-[#165DFC] text-white p-6 sm:p-8 lg:p-10 min-h-[340px] sm:min-h-[360px] grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
          style={{
            clipPath: `inset(0 ${Math.max(0, 100 - splitPct)}% 0 0)`
          }}
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold">
              <TriangleAlert size={14} />
              <span>{problemsTitle}</span>
            </div>

            <ul className="space-y-3">
              {problems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-blue-50 leading-relaxed bg-black/15 border border-white/15 rounded-xl px-4 py-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Focal "Before" watermark across right side when scrubbed right */}
          <div className="hidden md:flex flex-col justify-center items-end opacity-30 pointer-events-none select-none pl-6 text-right">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-blue-100 mb-2">
              Without unified systems
            </span>
            <p className="text-4xl lg:text-5xl font-bold tracking-tight text-white/60">
              Before
            </p>
          </div>
        </div>

        {/* Subtle Center Typography Seam Label (Before / After cross-dissolve like 21st.dev preview) */}
        <div
          aria-hidden
          className="hidden md:flex absolute inset-0 z-[15] pointer-events-none items-center justify-center"
        >
          <span
            className="text-2xl lg:text-3xl font-semibold tracking-tight text-white/85 drop-shadow"
            style={{
              opacity: Math.max(0, 1 - Math.abs(splitPct - 50) / 38)
            }}
          >
            {splitPct >= 50 ? "Before" : "After"}
          </span>
        </div>

        {/* CANVAS ASCII DISSOLVE FRONTIER BAND */}
        <canvas
          ref={canvasRef}
          aria-hidden
          className="absolute inset-0 z-20 pointer-events-none"
        />

        {/* VERTICAL DIVIDER LINE & DRAGGABLE SLIDER HANDLE */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Drag or use arrow keys to wipe ASCII comparison between Bottlenecks and BePrompter"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(splitPct)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              const next = clamp01(splitRef.current - 0.08);
              splitMv.stop();
              splitMv.set(next);
              updateModeFromSplit(next);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              const next = clamp01(splitRef.current + 0.08);
              splitMv.stop();
              splitMv.set(next);
              updateModeFromSplit(next);
            }
          }}
          className="absolute inset-y-0 z-30 w-px bg-white/75 shadow-[0_0_16px_rgba(255,255,255,0.65)] focus-visible:outline-none"
          style={{ left: `${splitPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-neutral-950 shadow-xl border border-neutral-200 flex items-center justify-center hover:scale-110 transition-transform">
            <GripVertical size={15} />
          </div>
        </div>
      </div>

      <p className="text-xs text-neutral-500 text-center sm:text-left font-mono">
        Drag the ASCII seam or toggle Before / After above to dissolve between states.
      </p>
    </div>
  );
}

export default AsciiDissolveComparison;
