import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  type MotionValue
} from "motion/react";
import { Mascot } from "@/app/components/Mascot";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  Globe,
  Building2,
  HeartPulse,
  Cpu,
  Smartphone,
  Share2
} from "lucide-react";

export interface PortfolioProject {
  id: string;
  slug: string;
  tabLabel: string;
  clientName: string;
  logoBadge: string;
  logoBadgeBg?: string;
  logoBadgeColor?: string;
  bgColor: string;
  textColor: string;
  subtextColor: string;
  badgeBg: string;
  categoryLabel: string;
  domain: string;
  summary: string;
  previewImage: string;
  previewAlt: string;
  metrics: {
    stat?: string;
    label: string;
    icon?: React.ComponentType<{ size?: number; className?: string }>;
  }[];
}

const PROJECTS: PortfolioProject[] = [
  {
    id: "veer-elegance",
    slug: "veer-elegance",
    tabLabel: "Veer Elegance",
    clientName: "Veer Elegance",
    logoBadge: "VEER",
    logoBadgeBg: "#4d2813",
    logoBadgeColor: "#fbf5ef",
    bgColor: "#fbf5ef",
    textColor: "#211a16",
    subtextColor: "#5c4a3e",
    badgeBg: "rgba(113, 60, 27, 0.10)",
    categoryLabel: "E-Commerce Experience",
    domain: "veerelegance.com",
    summary:
      "A modern jewellery storefront designed around everyday elegance, collection discovery, and a refined mobile shopping experience.",
    previewImage: "/assets/veer-home-desktop.webp",
    previewAlt: "Veer Elegance desktop storefront preview",
    metrics: [
      { label: "Custom online jewellery storefront & checkout", icon: Globe },
      { label: "Fast mobile collections & product discovery", icon: Smartphone }
    ]
  },
  {
    id: "kvatam",
    slug: "kvatam",
    tabLabel: "Kvatam & Co",
    clientName: "Kvatam & Co",
    logoBadge: "KVATAM",
    logoBadgeBg: "#d4af7a",
    logoBadgeColor: "#0c1424",
    bgColor: "#0c1424",
    textColor: "#f8fafc",
    subtextColor: "rgba(226, 232, 240, 0.82)",
    badgeBg: "rgba(212, 175, 122, 0.20)",
    categoryLabel: "Diamond Trade Experience",
    domain: "kvatam.vercel.app",
    summary:
      "A focused digital presence for rough and polished diamond trading, unifying the showroom, stone specifications, and trade enquiries.",
    previewImage: "/assets/kvatam-home-desktop.webp",
    previewAlt: "Kvatam & Co diamond showroom desktop preview",
    metrics: [
      { label: "Rough & polished diamond showroom showcase", icon: Sparkles },
      { label: "Direct stone inspection & trade enquiry flow", icon: Layers }
    ]
  },
  {
    id: "up-away",
    slug: "up-away",
    tabLabel: "Up& Away",
    clientName: "Up& Away",
    logoBadge: "UP&AWAY",
    logoBadgeBg: "#be123c",
    logoBadgeColor: "#ffffff",
    bgColor: "#fff1f2",
    textColor: "#4c0519",
    subtextColor: "#881337",
    badgeBg: "rgba(190, 18, 60, 0.12)",
    categoryLabel: "Celebration E-Commerce",
    domain: "balloon.beprompter.services",
    summary:
      "A playful luxury storefront for curated balloon bouquets, occasion collections, custom bouquet building, and celebration enquiries.",
    previewImage: "/assets/upaway-home-desktop.webp",
    previewAlt: "Up& Away celebration storefront preview",
    metrics: [
      { label: "Curated bouquet collections & occasion filtering", icon: Sparkles },
      { label: "Custom celebration builder & order enquiries", icon: Globe }
    ]
  },
  {
    id: "hsk-builders",
    slug: "hsk-builders",
    tabLabel: "HSK Builders",
    clientName: "HSK Builders",
    logoBadge: "HSK",
    logoBadgeBg: "#f59e0b",
    logoBadgeColor: "#111827",
    bgColor: "#171717",
    textColor: "#fafafa",
    subtextColor: "rgba(212, 212, 216, 0.85)",
    badgeBg: "rgba(255, 255, 255, 0.14)",
    categoryLabel: "Architectural Real Estate",
    domain: "hsk.beprompter.services",
    summary:
      "A restrained digital residence showcase for HSK Builder Group in Ahmedabad, pairing architectural precision and RERA property comparison.",
    previewImage: "/assets/hsk-home-desktop.webp",
    previewAlt: "HSK Builders architectural residence preview",
    metrics: [
      { label: "Interactive RERA project comparison matrix", icon: Building2 },
      { label: "Private client architectural consultation flow", icon: Layers }
    ]
  },
  {
    id: "aaroh",
    slug: "aaroh",
    tabLabel: "Aaroh",
    clientName: "Aaroh",
    logoBadge: "AAROH",
    logoBadgeBg: "#ea580c",
    logoBadgeColor: "#ffffff",
    bgColor: "#ffedd5",
    textColor: "#431407",
    subtextColor: "#7c2d12",
    badgeBg: "rgba(234, 88, 12, 0.14)",
    categoryLabel: "Connected Hardware & D2C",
    domain: "aarohs.com",
    summary:
      "A warm, tactile launch experience for Aaroh One — an ultrasonic home height-tracking device with 0.1 cm precision and OLED clarity.",
    previewImage: "/assets/aaroh-home-desktop.webp",
    previewAlt: "Aaroh One hardware product launch preview",
    metrics: [
      { stat: "0.1 cm", label: "Ultrasonic hardware measurement precision" },
      { label: "Interactive CAD explorer & direct D2C launch", icon: Cpu }
    ]
  },
  {
    id: "advait-clinic",
    slug: "advait-clinic",
    tabLabel: "Advait Clinic",
    clientName: "Advait Clinic",
    logoBadge: "ADVAIT",
    logoBadgeBg: "#047857",
    logoBadgeColor: "#ecfdf5",
    bgColor: "#ecfdf5",
    textColor: "#064e3b",
    subtextColor: "#047857",
    badgeBg: "rgba(4, 120, 87, 0.12)",
    categoryLabel: "Holistic Healthcare",
    domain: "the-advait-clinico.netlify.app",
    summary:
      "A serene digital wellness presence integrating bilingual Ayurvedic storytelling, treatment discovery, and instant WhatsApp & clinic booking.",
    previewImage: "/assets/advait-home-desktop.webp",
    previewAlt: "Advait Clinic healthcare platform preview",
    metrics: [
      { stat: "5,000+", label: "Patients treated via integrated clinic workflows" },
      { label: "Bilingual EN/HI care & instant WhatsApp booking", icon: HeartPulse }
    ]
  },
  {
    id: "beprompter-ai",
    slug: "beprompter-ai",
    tabLabel: "BePrompter AI",
    clientName: "BePrompter AI",
    logoBadge: "BE AI",
    logoBadgeBg: "#ffffff",
    logoBadgeColor: "#0b5cff",
    bgColor: "#0b5cff",
    textColor: "#ffffff",
    subtextColor: "rgba(239, 246, 255, 0.88)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
    categoryLabel: "AI Creator Platform",
    domain: "beprompter.in",
    summary:
      "An integrated AI workspace combining multi-model prompt orchestration, persistent Project Brain memory, BE-Coin economy, and creator publishing.",
    previewImage: "/assets/beprompter-feed-desktop.webp",
    previewAlt: "BePrompter AI creator platform preview",
    metrics: [
      { label: "Fusion multi-model AI workspace & studio", icon: Cpu },
      { label: "Project Brain persistent memory & BE-Coin system", icon: Sparkles }
    ]
  },
  {
    id: "social-media-management",
    slug: "social-media-management",
    tabLabel: "Social Media",
    clientName: "Social Growth",
    logoBadge: "4 BRANDS",
    logoBadgeBg: "#f5f5f4",
    logoBadgeColor: "#171717",
    bgColor: "#1c1917",
    textColor: "#fafaf9",
    subtextColor: "rgba(231, 229, 228, 0.82)",
    badgeBg: "rgba(255, 255, 255, 0.14)",
    categoryLabel: "Creative & Social Direction",
    domain: "4 managed Instagram accounts",
    summary:
      "Content strategy, reel production, and cohesive visual grids across Veer Elegance, Veer Arts, Maruti Super Store, and Kvatam & Co.",
    previewImage: "/assets/social-veer-elegance-grid.webp",
    previewAlt: "Managed Instagram brand grids preview",
    metrics: [
      { stat: "4", label: "Distinct brand identities & visual grids" },
      { label: "Editorial campaigns, bilingual flyers & reels", icon: Share2 }
    ]
  }
];

export function InnovationPortfolioSection({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [activeIndex, setActiveIndex] = useState(0); // Americana Group is index 0
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const total = PROJECTS.length;

  // Scroll runway pinned while scrolling through all cards cleanly, then passes to next section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 64px", "end end"]
  });

  const rawProgress = useTransform(scrollYProgress, [0, 1], [0, Math.max(1, total - 1)]);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 75,
    damping: 22,
    mass: 0.8
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.max(0, Math.min(total - 1, Math.round(latest * (total - 1))));
    setActiveIndex((prev) => (prev !== idx ? idx : prev));
  });

  const scrollToCard = useCallback(
    (targetIdx: number) => {
      const clamped = ((targetIdx % total) + total) % total;
      const el = sectionRef.current;
      if (!el) return;

      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const scrollStart = sectionTop - 64;
      const scrollEnd = sectionTop + el.offsetHeight - window.innerHeight;
      const runway = Math.max(1, scrollEnd - scrollStart);
      const targetY = scrollStart + (clamped / Math.max(1, total - 1)) * runway;

      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [total]
  );

  const handlePrev = useCallback(() => {
    scrollToCard(activeIndex - 1);
  }, [activeIndex, scrollToCard]);

  const handleNext = useCallback(() => {
    scrollToCard(activeIndex + 1);
  }, [activeIndex, scrollToCard]);

  const handleSelect = useCallback(
    (idx: number) => {
      scrollToCard(idx);
    },
    [scrollToCard]
  );

  // Keyboard Left / Right arrow navigation synchronized with the scroll deck animation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const onScreen = rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.55;
      const focusedInside = el.contains(document.activeElement);
      if (!onScreen && !focusedInside) return;

      e.preventDefault();
      if (e.key === "ArrowRight") handleNext();
      else handlePrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section
      aria-label="Innovation portfolio showcase"
      className="relative bg-neutral-950 text-white border-t border-neutral-800"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top Section Heading (scrolls naturally into view before pinning the interactive deck) */}
      <div className="pt-14 sm:pt-24 pb-3 sm:pb-4 px-4 sm:px-6 max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-3 uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Innovation, Engineered by BePrompter
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            Transformative enterprise solutions delivering measurable multi-million dollar business outcomes.
          </p>
        </motion.div>
      </div>

      {/* Scroll Runway for Sticky Card Deck */}
      <div
        ref={sectionRef}
        tabIndex={0}
        className="relative outline-none"
        style={{
          height: `calc(100svh - 64px + ${(total - 1) * 44}svh)`
        }}
      >
        {/* Sticky Stage below 64px global navbar */}
        <div className="sticky top-[64px] min-h-[calc(100svh-64px)] w-full overflow-x-clip flex flex-col justify-center py-4 sm:py-8">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 relative z-10 flex flex-col items-center">

            {/* Tab Strip with Navigation Arrows (Generously spaced above Avi's hair) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6 shrink-0 max-w-full"
            >
              {/* Left Arrow Button */}
              <button
                onClick={handlePrev}
                className="w-9 h-9 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center bg-white/5 text-white/80 hover:text-white transition-[colors,transform] duration-150 shrink-0 cursor-pointer motion-safe:hover:scale-105 motion-safe:active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Previous Case Study"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Project Tabs inside dark pill track */}
              <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-neutral-900 border border-neutral-800 overflow-x-auto scrollbar-hide max-w-full">
                {PROJECTS.map((proj, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={proj.id}
                      onClick={() => handleSelect(idx)}
                      className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isActive
                          ? "text-black"
                          : "text-neutral-400 hover:text-white hover:bg-white/5"
                      }`}
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activePortfolioTabPill"
                          className="absolute inset-0 bg-white rounded-full shadow-lg -z-10"
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                      <span>{proj.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={handleNext}
                className="w-9 h-9 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center bg-white/5 text-white/80 hover:text-white transition-[colors,transform] duration-150 shrink-0 cursor-pointer motion-safe:hover:scale-105 motion-safe:active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Next Case Study"
              >
                <ChevronRight size={16} />
              </button>
            </motion.div>

            {/* Scroll-Synchronized Continuous Fanned Arc Carousel + Peeking Avi with generous clear headroom */}
            <div className="relative w-full flex items-center justify-center">
              <div className="relative w-full max-w-[460px] mx-auto pt-[112px] sm:pt-[186px]">
                <div className="relative w-full h-[400px] sm:h-[540px]">
                  {/* Stationary Peeking Avi centered above the active card slot */}
                  <Mascot
                    variant="avi-peeking"
                    glow="blue"
                    delay={0.15}
                    className="absolute bottom-[calc(100%-20px)] sm:bottom-[calc(100%-28px)] left-1/2 -translate-x-1/2 w-[155px] sm:w-[245px] z-40 pointer-events-none"
                    imgClassName="w-full h-auto"
                  />

                  {PROJECTS.map((project, idx) => (
                    <ScrollDeckCard
                      key={project.id}
                      project={project}
                      index={idx}
                      total={total}
                      activeIndex={activeIndex}
                      smoothProgress={smoothProgress}
                      hoveredIndex={hoveredIndex}
                      setHoveredIndex={setHoveredIndex}
                      onSelectIndex={handleSelect}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Controls / CTA Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-5 sm:pt-8 shrink-0">
              <button
                onClick={() => {
                  onNavigate("portfolio");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-3 bg-white text-black hover:bg-neutral-100 text-sm font-semibold px-7 py-3 rounded-full shadow-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore all enterprise case studies</span>
                <ArrowUpRight size={15} />
              </button>

              <div className="inline-flex items-center gap-2 text-xs text-neutral-400 select-none">
                <span className="font-mono text-neutral-300">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <span aria-hidden>·</span>
                <span>Scroll, click side cards, or use ← / → keys</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   Continuous Scroll-Scrubbed Fanned Card
   Moves smoothly across the 3D arc directly with smoothProgress
───────────────────────────────────────────────────────────── */
function ScrollDeckCard({
  project,
  index,
  total,
  activeIndex,
  smoothProgress,
  hoveredIndex,
  setHoveredIndex,
  onSelectIndex,
  onNavigate
}: {
  project: PortfolioProject;
  index: number;
  total: number;
  activeIndex: number;
  smoothProgress: MotionValue<number>;
  hoveredIndex: number | null;
  setHoveredIndex: (idx: number | null) => void;
  onSelectIndex: (idx: number) => void;
  onNavigate: (page: string) => void;
}) {
  const offset = useTransform(smoothProgress, (p) => index - p);
  const x = useTransform(offset, (o) => o * 410);
  const y = useTransform(offset, (o) => Math.min(Math.abs(o), 2) * 40);
  const rotateZ = useTransform(offset, (o) => {
    const clamped = Math.max(-1.8, Math.min(1.8, o));
    return clamped * 12;
  });
  const scale = useTransform(offset, (o) => 1 - Math.min(Math.abs(o), 2) * 0.1);
  const opacity = useTransform(offset, (o) => {
    const d = Math.abs(o);
    if (d <= 0.15) return 1;
    if (d <= 1.05) return 0.9;
    if (d <= 1.85) return Math.max(0, 0.9 * (1 - (d - 1.05) / 0.8));
    return 0;
  });
  const zIndex = useTransform(offset, (o) => Math.round(30 - Math.abs(o) * 8));

  const isCenter = index === activeIndex;
  const isAdjacent = Math.abs(index - activeIndex) === 1;
  const isInteractive = isCenter || isAdjacent;
  const isHovered = hoveredIndex === index;

  return (
    <motion.div
      role="button"
      tabIndex={isInteractive ? 0 : -1}
      aria-label={isCenter ? `Open ${project.clientName} project` : `Focus ${project.clientName}`}
      onClick={() => {
        if (!isInteractive) return;
        if (isCenter) {
          onNavigate(`portfolio/${project.slug}`);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          onSelectIndex(Math.max(0, Math.min(total - 1, index)));
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (isCenter) {
            onNavigate(`portfolio/${project.slug}`);
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            onSelectIndex(index);
          }
        }
      }}
      onMouseEnter={() => {
        if (isInteractive) setHoveredIndex(index);
      }}
      onMouseLeave={() => {
        if (hoveredIndex === index) setHoveredIndex(null);
      }}
      className={`absolute inset-x-0 top-0 rounded-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
        isInteractive ? "cursor-pointer pointer-events-auto" : "pointer-events-none"
      }`}
      style={{
        x,
        y,
        rotateZ,
        scale: isHovered && isInteractive ? 1.02 : scale,
        opacity,
        zIndex: isHovered && isAdjacent ? 26 : zIndex,
        transformOrigin: "bottom center",
        willChange: "transform, opacity"
      }}
    >
      <FannedCardContent project={project} isCenter={isCenter} onNavigate={onNavigate} />
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Individual Fanned Card Renderer
   Matches Screenshot 5: Clean branded card with metrics & device frame
───────────────────────────────────────────────────────────── */
function FannedCardContent({
  project,
  isCenter,
  onNavigate
}: {
  project: PortfolioProject;
  isCenter: boolean;
  onNavigate: (page: string) => void;
}) {
  return (
    <div
      className={`rounded-2xl sm:rounded-[32px] p-4 sm:p-8 flex flex-col justify-between overflow-hidden relative shadow-2xl border border-black/10 transition-shadow duration-300 ${
        isCenter ? "h-[400px] sm:h-[540px]" : "h-[376px] sm:h-[500px]"
      }`}
      style={{
        background: project.bgColor,
        color: project.textColor
      }}
    >
      {/* Top Header: Logo Badge + Client Name + Unobstructed View Case Study CTA */}
      <div className="relative z-10 mb-3 sm:mb-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="px-3 py-1 rounded-xl flex items-center justify-center font-bold text-xs shadow-xs shrink-0"
            style={{
              backgroundColor: project.logoBadgeBg || "black",
              color: project.logoBadgeColor || "white"
            }}
          >
            {project.logoBadge}
          </div>
          <span className="font-bold text-xl tracking-tight truncate" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
            {project.clientName}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(`portfolio/${project.slug}`);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 motion-safe:transition-transform motion-safe:hover:scale-105 motion-safe:active:scale-95 motion-reduce:transform-none cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          style={{ backgroundColor: project.badgeBg }}
          title={`Open ${project.clientName} Showcase`}
        >
          <span>View project</span>
          <ArrowUpRight size={13} />
        </button>
      </div>

      {/* Summary Narrative */}
      <div className="relative z-10 mb-3.5">
        <p
          className="text-sm sm:text-base font-medium leading-relaxed font-sans line-clamp-3"
          style={{ color: project.subtextColor }}
        >
          {project.summary}
        </p>
      </div>

      {/* Key Highlights / Metrics Grid */}
      <div
        className="relative z-10 grid grid-cols-2 gap-4 mb-4 pt-3.5 border-t"
        style={{ borderColor: project.badgeBg }}
      >
        {project.metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <div key={i} className="flex flex-col">
              {m.stat ? (
                <span
                  className="text-2xl sm:text-3xl font-black tracking-tight mb-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {m.stat}
                </span>
              ) : Icon ? (
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center mb-1 shadow-xs"
                  style={{ backgroundColor: project.badgeBg }}
                >
                  <Icon size={16} />
                </div>
              ) : null}
              <span
                className="text-xs font-sans leading-snug font-medium"
                style={{ color: project.subtextColor }}
              >
                {m.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Real Portfolio Showcase Frame */}
      <div className="relative z-10 mt-auto pt-2">
        <div className="w-full rounded-t-2xl overflow-hidden border border-black/15 bg-neutral-950 shadow-2xl">
          <div className="flex items-center justify-between px-3 py-1.5 bg-neutral-900/95 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/30" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="ml-2 text-[10px] font-mono text-neutral-300 truncate max-w-[165px]">
                {project.domain}
              </span>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">
              {project.categoryLabel}
            </span>
          </div>
          <div className="h-[168px] sm:h-[192px] w-full overflow-hidden bg-neutral-900">
            <img
              src={project.previewImage}
              alt={project.previewAlt}
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
