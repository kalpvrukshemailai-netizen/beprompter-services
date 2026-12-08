"use client";

import React, { useState, useCallback, useMemo } from "react";
import { motion } from "motion/react";
import { cn } from "@/app/components/ui/utils";

export const CARD3D_THEMES = {
  primary: "from-slate-700 via-slate-800 to-slate-900",
  secondary: "from-blue-600 via-blue-700 to-blue-800",
  accent: "from-purple-600 via-purple-700 to-purple-800",
  success: "from-emerald-600 via-emerald-700 to-emerald-800",
  warning: "from-amber-600 via-amber-700 to-amber-800",
  danger: "from-red-600 via-red-700 to-red-800",
  info: "from-cyan-600 via-cyan-700 to-cyan-800",
  neutral: "from-gray-600 via-gray-700 to-gray-800",
} as const;

export type ThemeType = keyof typeof CARD3D_THEMES;

interface MousePos {
  readonly x: number;
  readonly y: number;
}

export interface Card3DProps {
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
  badges?: string[];
  theme?: ThemeType;
  gradient?: string;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal" | "premium";
  disabled?: boolean;
  loading?: boolean;
}

export interface CardData {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
  badges?: string[];
  theme?: ThemeType;
  gradient?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export interface Card3DListProps {
  cards: CardData[];
  className?: string;
  columns?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg" | "xl";
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal" | "premium";
  animated?: boolean;
  staggerDelay?: number;
}

const SIZES = {
  sm: "h-64",
  md: "h-80",
  lg: "h-96",
} as const;

const VARIANTS = {
  default: "shadow-lg hover:shadow-2xl",
  minimal: "shadow-md hover:shadow-lg border border-white/10",
  premium: "shadow-xl hover:shadow-2xl ring-1 ring-white/20",
} as const;

const GRIDS = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
} as const;

const GAPS = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8",
  xl: "gap-10",
} as const;

const containerVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
      duration: 0.5,
      ease: [0.23, 1, 0.32, 1] as const,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -15, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 12, mass: 0.7 },
  },
};

/**
 * Reusable static Card3D visual surface (CSS dot-matrix grid, geometric concentric square,
 * glass edge lighting, icon + live indicator + content), optimized for CardDeal strips
 * without SVG pattern duplication or container-query reflow.
 */
export function Card3DSurface({
  initials,
  avatar,
  icon,
  kicker,
  title,
  description,
  badges = [],
  accentHex = "#0B5CFF",
}: {
  patternKey?: string;
  initials: string;
  avatar?: string;
  icon: React.ReactNode;
  kicker: string;
  title: string;
  description: string;
  badges?: string[];
  accentHex?: string;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        backgroundColor: avatar ? "#0B1222" : "rgba(11, 18, 38, 0.74)",
        color: "var(--deal-ink, #F8FAFC)",
        WebkitBackdropFilter: avatar ? undefined : "blur(18px) saturate(165%)",
        backdropFilter: avatar ? undefined : "blur(18px) saturate(165%)",
        boxShadow:
          "inset 0 1.5px 1px rgba(255, 255, 255, 0.56), inset 0 -1.5px 2px rgba(205, 235, 255, 0.22), 0 18px 40px -12px rgba(7, 12, 28, 0.45)",
      }}
    >
      {/* Full-Component Cover Portrait when provided — kept crisp without milky haze */}
      {avatar && (
        <>
          <img
            src={avatar}
            alt={title}
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-[50%_22%]"
            draggable={false}
          />
          {/* Clean lower-third dark scrim only — keeps portrait upper-mid 100% sharp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,10,24,0.12) 0%, rgba(6,10,24,0) 24%, rgba(6,10,24,0) 46%, rgba(6,10,24,0.78) 74%, rgba(6,10,24,0.96) 100%)",
            }}
          />
        </>
      )}

      {/* Liquid Glass Chromatic Depth Wash (non-photo cards only so photos stay crisp) */}
      {!avatar && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(120% 90% at 15% 0%, ${accentHex}42, transparent 60%), linear-gradient(145deg, rgba(255,255,255,0.2) 1%, rgba(255,255,255,0.04) 44%, rgba(6,17,25,0.24) 66%, rgba(255,255,255,0.14) 100%)`,
          }}
        />
      )}

      {/* Subtle Architectural Matrix when no full cover */}
      {!avatar && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 opacity-20"
            style={{
              backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 -left-5 w-20 h-20 rounded-xl border border-white/20 flex items-center justify-center opacity-45"
          >
            <div className="w-10 h-10 rounded-md border border-white/20" />
          </div>
        </>
      )}

      {/* Liquid Glass Specular Outer Rim + Top Specular Glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] border border-white/35"
        style={{
          boxShadow: "inset 0 1px 1px rgba(255,255,255,0.6), inset 0 -1px 1px rgba(231,255,255,0.2)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
      />

      {/* Inner Card Content Structure */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-5">
        {/* Top Row: Liquid-Glass Monogram + Icon Badge + Corner Beacon */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold tracking-wider border border-white/40 bg-black/35 text-white"
              style={{
                WebkitBackdropFilter: "blur(12px) saturate(150%)",
                backdropFilter: "blur(12px) saturate(150%)",
                boxShadow: "inset 0 1px 1px rgba(255,255,255,0.48)",
              }}
            >
              {initials}
            </div>
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center opacity-95 border border-white/30 bg-black/25 text-white"
              style={{
                WebkitBackdropFilter: "blur(10px)",
                backdropFilter: "blur(10px)",
              }}
            >
              {icon}
            </div>
          </div>

          <span className="mt-1 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.95)]" />
        </div>

        {/* Bottom Content: Role Kicker + Name + Bio + Liquid-Glass Badges */}
        <div className="space-y-1 sm:space-y-1.5">
          <div>
            <div className="font-mono uppercase tracking-[0.14em] text-[9px] sm:text-[10px] font-semibold text-blue-200/95 truncate">
              {kicker}
            </div>
            <h3
              className="text-base sm:text-xl font-semibold leading-tight tracking-tight mt-0.5 text-white drop-shadow-sm"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {title}
            </h3>
          </div>

          <p
            className={cn(
              "text-[11px] sm:text-xs leading-relaxed text-white/85",
              avatar ? "line-clamp-2" : "line-clamp-3"
            )}
          >
            {description}
          </p>

          {badges.length > 0 && (
            <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-0.5">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="text-[9px] sm:text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-white/15 border border-white/30 text-white"
                  style={{
                    WebkitBackdropFilter: "blur(8px)",
                    backdropFilter: "blur(8px)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const Card3D = React.forwardRef<HTMLDivElement, Card3DProps>(
  (
    {
      title,
      subtitle,
      description,
      image,
      icon,
      badges,
      theme = "primary",
      gradient,
      onClick,
      className,
      size = "md",
      variant = "default",
      disabled = false,
      loading = false,
    },
    ref
  ) => {
    const [mousePos, setMousePos] = useState<MousePos>({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    const finalGradient = useMemo(
      () => gradient || CARD3D_THEMES[theme],
      [gradient, theme]
    );
    const patternId = useMemo(
      () => `pattern-${theme}-${title.replace(/\s+/g, "-").toLowerCase()}`,
      [theme, title]
    );

    const handleMove = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePos({
          x: (x / rect.width - 0.5) * 25,
          y: (y / rect.height - 0.5) * -25,
        });
      },
      [disabled]
    );

    const handleEnter = useCallback(() => {
      if (disabled) return;
      setHovered(true);
    }, [disabled]);

    const handleLeave = useCallback(() => {
      if (disabled) return;
      setHovered(false);
      setMousePos({ x: 0, y: 0 });
    }, [disabled]);

    const handleClick = useCallback(() => {
      if (disabled || loading || !onClick) return;
      onClick();
    }, [disabled, loading, onClick]);

    return (
      <motion.div
        ref={ref}
        className={cn(
          "group relative w-full overflow-hidden rounded-2xl transform-gpu transition-all duration-500 ease-out",
          SIZES[size],
          VARIANTS[variant],
          onClick && !disabled && !loading && "cursor-pointer",
          disabled && "opacity-50 cursor-not-allowed",
          loading && "pointer-events-none",
          className
        )}
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        animate={{
          rotateX: disabled ? 0 : mousePos.y,
          rotateY: disabled ? 0 : mousePos.x,
          z: disabled ? 0 : hovered ? 30 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 35, mass: 0.8 }}
        whileTap={
          disabled || !onClick
            ? {}
            : {
                scale: 0.98,
                rotateX: mousePos.y + 3,
                rotateY: mousePos.x + 3,
              }
        }
        onClick={handleClick}
        style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
        role={onClick ? "button" : "article"}
        tabIndex={onClick && !disabled ? 0 : -1}
      >
        <motion.div
          className={cn(
            "absolute inset-0 rounded-2xl",
            image ? "" : `bg-gradient-to-br ${finalGradient}`
          )}
          animate={{ scale: hovered ? 1.02 : 1 }}
          transition={{ duration: 0.4 }}
          style={{ transform: "translateZ(-10px)" }}
        >
          {image && (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500"
              loading="lazy"
            />
          )}
        </motion.div>

        <div className="absolute inset-0 overflow-hidden rounded-2xl opacity-20">
          <svg
            className="absolute -top-4 -right-4 w-32 h-32 text-white/30"
            viewBox="0 0 100 100"
          >
            <defs>
              <pattern
                id={patternId}
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill={`url(#${patternId})`} />
          </svg>

          <motion.div
            className="absolute -bottom-4 -left-4 w-24 h-24 opacity-30"
            animate={{ rotate: hovered ? 180 : 0 }}
            transition={{ duration: 0.8 }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-white/40">
              <rect
                x="20"
                y="20"
                width="60"
                height="60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                rx="8"
              />
              <rect
                x="35"
                y="35"
                width="30"
                height="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                rx="4"
              />
            </svg>
          </motion.div>
        </div>

        <motion.div
          className="relative z-20 flex h-full flex-col justify-between p-6 text-white"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="flex justify-between items-start">
            {icon && <div className="text-3xl opacity-90">{icon}</div>}
            <div className="h-2.5 w-2.5 rounded-full bg-white/50 backdrop-blur-sm" />
          </div>

          <div className="space-y-2.5">
            {subtitle && (
              <div className="text-[11px] font-mono uppercase tracking-widest text-white/75">
                {subtitle}
              </div>
            )}
            <h3 className="text-xl font-semibold tracking-tight drop-shadow-md">
              {title}
            </h3>
            <p className="text-sm text-white/85 leading-relaxed line-clamp-3">
              {description}
            </p>
            {badges && badges.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {badges.map((b) => (
                  <span
                    key={b}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15"
                  >
                    {b}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    );
  }
);

Card3D.displayName = "Card3D";

export const Card3DList: React.FC<Card3DListProps> = ({
  cards,
  className,
  columns = 3,
  gap = "md",
  size = "md",
  variant = "default",
  animated = true,
  staggerDelay = 0.08,
}) => {
  const gridClass = useMemo(() => GRIDS[columns], [columns]);
  const gapClass = useMemo(() => GAPS[gap], [gap]);

  const customVariants = useMemo(
    () => ({
      ...containerVariants,
      visible: {
        ...containerVariants.visible,
        transition: {
          ...containerVariants.visible.transition,
          staggerChildren: staggerDelay,
        },
      },
    }),
    [staggerDelay]
  );

  return (
    <motion.div
      className={cn("relative grid w-full", gridClass, gapClass, className)}
      variants={animated ? customVariants : undefined}
      initial={animated ? "hidden" : undefined}
      animate={animated ? "visible" : undefined}
      style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
    >
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          variants={animated ? itemVariants : undefined}
          custom={index}
          whileInView={animated ? "visible" : undefined}
          initial={animated ? "hidden" : undefined}
          viewport={
            animated ? { once: true, margin: "-50px", amount: 0.2 } : undefined
          }
          style={{ transformStyle: "preserve-3d" }}
        >
          <Card3D
            title={card.title}
            subtitle={card.subtitle}
            description={card.description}
            image={card.image}
            icon={card.icon}
            badges={card.badges}
            theme={card.theme}
            gradient={card.gradient}
            onClick={card.onClick}
            size={size}
            variant={variant}
            disabled={card.disabled}
            loading={card.loading}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};
