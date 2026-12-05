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
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Layers,
  Cpu,
  Plane,
  Truck,
  Hotel,
  UtensilsCrossed,
  Sparkles,
  ExternalLink
} from "lucide-react";

export interface PortfolioProject {
  id: string;
  tabLabel: string;
  clientName: string;
  logoBadge: string;
  logoBadgeBg?: string;
  logoBadgeColor?: string;
  bgColor: string;
  textColor: string;
  subtextColor: string;
  badgeBg: string;
  summary: string;
  metrics: {
    stat?: string;
    label: string;
    icon?: React.ComponentType<{ size?: number; className?: string }>;
  }[];
  visualType: "phone" | "plane" | "hotel" | "logistics" | "iot";
  phoneMockup?: {
    appName: string;
    screenTitle: string;
    screenSubtitle: string;
    activeMetric: string;
    cardItems: string[];
    tag?: string;
  };
}

const PROJECTS: PortfolioProject[] = [
  {
    id: "americana",
    tabLabel: "Americana Group",
    clientName: "Americana Group",
    logoBadge: "Americana",
    logoBadgeBg: "#dc2626",
    logoBadgeColor: "#ffffff",
    bgColor: "#ffffff",
    textColor: "#111827",
    subtextColor: "#4b5563",
    badgeBg: "rgba(0, 0, 0, 0.06)",
    summary: "Engineered a predictive logistics intelligence core for the QSR giant.",
    metrics: [
      { stat: "100%", label: "increase in dispatch automation" },
      { stat: "4X", label: "improvement in operational standards" }
    ],
    visualType: "logistics",
    phoneMockup: {
      appName: "Americana Logistics",
      screenTitle: "Order #8491 Dispatched",
      screenSubtitle: "KFC & Pizza Hut Hubs • 142 Kitchens Active",
      activeMetric: "14 Min Avg Fleet Delivery",
      cardItems: ["AI Predictive Route Dispatched", "Live Cold-Chain Temperature 4°C", "Dynamic Hub Rebalancing Active"],
      tag: "REAL-TIME DISPATCH"
    }
  },
  {
    id: "flynas",
    tabLabel: "Flynas",
    clientName: "Flynas",
    logoBadge: "flynas",
    logoBadgeBg: "#0d9488",
    logoBadgeColor: "#ffffff",
    bgColor: "#cbf2eb",
    textColor: "#083344",
    subtextColor: "#164e63",
    badgeBg: "rgba(8, 51, 68, 0.08)",
    summary: "Re-engineered the digital passenger journey with an AI-native mobile ecosystem to recover market edge.",
    metrics: [
      { label: "AI-driven booking & smart itinerary management", icon: Sparkles },
      { label: "Seamless UX restoring digital competitiveness", icon: TrendingUp }
    ],
    visualType: "plane",
    phoneMockup: {
      appName: "flynas Flight Suite",
      screenTitle: "Boarding Flight XY-204",
      screenSubtitle: "Riyadh (RUH) ✈ Dubai (DXB) • Gate 14B",
      activeMetric: "Seat 4A • Priority Boarding",
      cardItems: ["Digital Biometric Pass Issued", "Smart Baggage Tracking: On Aircraft", "In-flight Meal AI Selected"],
      tag: "AI PASSENGER UX"
    }
  },
  {
    id: "empire-hotels",
    tabLabel: "Empire Hotels",
    clientName: "Empire Hotels",
    logoBadge: "Empire",
    logoBadgeBg: "#171717",
    logoBadgeColor: "#facc15",
    bgColor: "#facc15",
    textColor: "#000000",
    subtextColor: "rgba(0, 0, 0, 0.75)",
    badgeBg: "rgba(0, 0, 0, 0.08)",
    summary: "Developed a blockchain-powered hospitality platform to enable transparent, verified, and intermediary-free hotel bookings.",
    metrics: [
      { label: "Blockchain-secured reservation management", icon: ShieldCheck },
      { label: "Reduced dependency on third-party booking channels", icon: TrendingUp }
    ],
    visualType: "hotel",
    phoneMockup: {
      appName: "Empire VIP Concierge",
      screenTitle: "Suite 1402 Reserved",
      screenSubtitle: "Encrypted Ledger Key: Confirmed",
      activeMetric: "$240 Saved vs OTAs",
      cardItems: ["Touchless Smart Check-in", "Dining Credit: $150 USD", "Private Spa Reserved 4:00 PM"],
      tag: "BLOCKCHAIN RESERVATIONS"
    }
  },
  {
    id: "sonny",
    tabLabel: "Sonny's Enterprises",
    clientName: "Sonny's Enterprises",
    logoBadge: "SONNY'S",
    logoBadgeBg: "#1e3a8a",
    logoBadgeColor: "#60a5fa",
    bgColor: "#2563eb",
    textColor: "#ffffff",
    subtextColor: "rgba(255, 255, 255, 0.8)",
    badgeBg: "rgba(255, 255, 255, 0.15)",
    summary: "Architected an IoT telemetry cloud platform connecting 10,000+ commercial automated wash locations in real-time.",
    metrics: [
      { stat: "99.99%", label: "Telemetry Uptime Across Distributed Sensors" },
      { stat: "<200ms", label: "Sensor-to-Cloud Command Response" }
    ],
    visualType: "iot",
    phoneMockup: {
      appName: "Sonny's IoT Core",
      screenTitle: "Tunnel #4 Telemetry Active",
      screenSubtitle: "Water Recycling Efficiency: 94.8%",
      activeMetric: "12,400 Washes Today",
      cardItems: ["Predictive Motor Maintenance OK", "Chemical Dosing Calibrated", "Zero Pressure Drop Detected"],
      tag: "INDUSTRIAL IOT"
    }
  },
  {
    id: "kfc",
    tabLabel: "KFC",
    clientName: "KFC Global",
    logoBadge: "KFC",
    logoBadgeBg: "#be123c",
    logoBadgeColor: "#ffffff",
    bgColor: "#e11d48",
    textColor: "#ffffff",
    subtextColor: "rgba(255, 255, 255, 0.85)",
    badgeBg: "rgba(255, 255, 255, 0.15)",
    summary: "Designed and rolled out next-gen self-ordering kiosks and real-time kitchen display orchestration for 2,400+ locations.",
    metrics: [
      { stat: "+28%", label: "Average Order Value via AI Recommendations" },
      { stat: "3.2M", label: "Peak Daily Transactions Processed" }
    ],
    visualType: "phone",
    phoneMockup: {
      appName: "KFC Express Kiosk",
      screenTitle: "Zinger Box Meal Added",
      screenSubtitle: "Smart Upsell: Peri-Peri Fries & Krusher",
      activeMetric: "38s Total Checkout Time",
      cardItems: ["Kitchen Display Orchestrated", "Contactless NFC Payment", "Loyalty Points Multiplied 2X"],
      tag: "DIGITAL QSR"
    }
  },
  {
    id: "diabeticu",
    tabLabel: "DiabeticU",
    clientName: "DiabeticU",
    logoBadge: "DiabeticU",
    logoBadgeBg: "#ffffff",
    logoBadgeColor: "#4338ca",
    bgColor: "#4338ca",
    textColor: "#ffffff",
    subtextColor: "rgba(255, 255, 255, 0.8)",
    badgeBg: "rgba(255, 255, 255, 0.15)",
    summary: "Modernized a diabetes management platform with secure cloud infrastructure and compliance-ready operations, connecting customers, doctors, and medical providers in a single ecosystem.",
    metrics: [
      { stat: "30%", label: "reduction in infrastructure costs" },
      { stat: "30-min", label: "environment provisioning with integrated storage" }
    ],
    visualType: "phone",
    phoneMockup: {
      appName: "DiabeticU Care",
      screenTitle: "Daily Glucose Log",
      screenSubtitle: "Real-time CGM Sync: Normal (108 mg/dL)",
      activeMetric: "99.4% Health Score",
      cardItems: ["Insulin Dosage Auto-logged", "Dietary Intake Analysis", "Specialist Connected"],
      tag: "HEALTH CLOUD"
    }
  },
  {
    id: "honda",
    tabLabel: "Honda",
    clientName: "Honda",
    logoBadge: "HONDA",
    logoBadgeBg: "#dc2626",
    logoBadgeColor: "#ffffff",
    bgColor: "#18181b",
    textColor: "#ffffff",
    subtextColor: "rgba(255, 255, 255, 0.7)",
    badgeBg: "rgba(255, 255, 255, 0.12)",
    summary: "Built a unified mobility engagement platform connecting customers, dealers, retailers, and employees in a single high-availability ecosystem.",
    metrics: [
      { label: "Various stakeholder groups connected through one platform", icon: Layers },
      { label: "Centralized engagement and service management", icon: Cpu }
    ],
    visualType: "phone",
    phoneMockup: {
      appName: "Honda Connect",
      screenTitle: "Smart Fleet Telematics",
      screenSubtitle: "Live Vehicle Diagnostics: 100% Operational",
      activeMetric: "1.4M+ Connected Drivers",
      cardItems: ["Scheduled Service Express", "EV Charging Station Map", "Digital Key Authenticated"],
      tag: "SMART MOBILITY"
    }
  },
  {
    id: "ikea",
    tabLabel: "IKEA",
    clientName: "IKEA",
    logoBadge: "IKEA",
    logoBadgeBg: "#facc15",
    logoBadgeColor: "#0038cc",
    bgColor: "#1d4ed8",
    textColor: "#ffffff",
    subtextColor: "rgba(255, 255, 255, 0.8)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
    summary: "Engineered next-gen 3D spatial commerce and AR furniture visualization for 20M+ global app sessions with sub-second asset streaming.",
    metrics: [
      { stat: "+38%", label: "Increase in AR Checkout Conversion" },
      { stat: "4.8★", label: "Global App Store rating with 1M+ reviews" }
    ],
    visualType: "phone",
    phoneMockup: {
      appName: "IKEA Studio 3D",
      screenTitle: "Living Room AR Scan",
      screenSubtitle: "KIVIK Sofa (Anthracite) Placed",
      activeMetric: "100% Scale Accuracy",
      cardItems: ["Spatial Dimensions Validated", "In-Stock Nearby Store", "Direct 1-Click Checkout"],
      tag: "SPATIAL AR COMMERCE"
    }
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
      <div className="pt-20 sm:pt-24 pb-4 px-6 max-w-7xl mx-auto text-center relative z-10">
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
          height: `calc(100vh - 64px + ${(total - 1) * 52}vh)`
        }}
      >
        {/* Sticky Stage below 64px global navbar */}
        <div className="sticky top-[64px] min-h-[calc(100vh-64px)] w-full overflow-x-clip flex flex-col justify-center py-6 sm:py-8">
          <div className="max-w-7xl mx-auto w-full px-6 relative z-10 flex flex-col items-center">

            {/* Tab Strip with Navigation Arrows (Generously spaced above Avi's hair) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center gap-2 sm:gap-3 mb-6 shrink-0 max-w-full"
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
              <div className="relative w-full max-w-[460px] mx-auto pt-[168px] sm:pt-[186px]">
                <div className="relative w-full h-[500px] sm:h-[540px]">
                  {/* Stationary Peeking Avi centered above the active card slot */}
                  <Mascot
                    variant="avi-peeking"
                    glow="blue"
                    delay={0.15}
                    className="absolute bottom-[calc(100%-26px)] sm:bottom-[calc(100%-28px)] left-1/2 -translate-x-1/2 w-[215px] sm:w-[245px] z-40 pointer-events-none"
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 shrink-0">
              <button
                onClick={() => {
                  onNavigate("case-studies");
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
      aria-label={isCenter ? `Open ${project.clientName} case study` : `Focus ${project.clientName}`}
      onClick={() => {
        if (!isInteractive) return;
        if (isCenter) {
          onNavigate("case-studies");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          onSelectIndex(Math.max(0, Math.min(total - 1, index)));
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (isCenter) {
            onNavigate("case-studies");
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
      className={`rounded-[32px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative shadow-2xl border border-black/10 transition-shadow duration-300 ${
        isCenter ? "h-[500px] sm:h-[540px]" : "h-[465px] sm:h-[500px]"
      }`}
      style={{
        background: project.bgColor,
        color: project.textColor
      }}
    >
      {/* Top Header: Logo Badge + Client Name + Unobstructed View Case Study CTA */}
      <div className="relative z-10 mb-5 flex items-center justify-between gap-2">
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
            onNavigate("case-studies");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 motion-safe:transition-transform motion-safe:hover:scale-105 motion-safe:active:scale-95 motion-reduce:transform-none cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          style={{ backgroundColor: project.badgeBg }}
          title={`View ${project.clientName} Case Study`}
        >
          <span>View case study</span>
          <ArrowUpRight size={13} />
        </button>
      </div>

      {/* Summary Narrative */}
      <div className="relative z-10 mb-5">
        <p
          className="text-sm sm:text-base font-medium leading-relaxed font-sans"
          style={{ color: project.subtextColor }}
        >
          {project.summary}
        </p>
      </div>

      {/* Key Metrics / Features Grid */}
      <div
        className="relative z-10 grid grid-cols-2 gap-4 mb-5 pt-4 border-t"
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

      {/* Visual Component: Phone Frame or Dynamic Illustration */}
      <div className="relative z-10 mt-auto pt-2 flex justify-center">
        {project.visualType === "plane" ? (
          /* Flynas Ascending Plane Visual */
          <div className="w-full relative h-[175px] rounded-2xl overflow-hidden flex flex-col justify-end items-center bg-white/40 border border-white/60 p-4 shadow-inner">
            <div className="absolute top-3 left-4 text-xs font-semibold text-cyan-950 bg-white/80 px-2.5 py-0.5 rounded-full">
              Live fleet operations
            </div>

            {/* Airplane Graphic Illustration */}
            <motion.div
              initial={{ x: -30, y: 20 }}
              animate={{ x: [0, 6, 0], y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative flex items-center justify-center"
            >
              <Plane size={68} className="text-cyan-900 drop-shadow-lg transform -rotate-12" />
            </motion.div>

            {/* Flight telemetry bar */}
            <div className="w-full bg-white/95 rounded-xl p-2.5 flex items-center justify-between text-xs text-neutral-800 shadow-xs mt-1">
              <span className="font-semibold">RUH ✈ DXB</span>
              <span className="text-teal-700 font-semibold">On schedule • 99.8% CSAT</span>
            </div>
          </div>
        ) : (
          /* Realistic Curved Smartphone Cutout */
          <div className="w-full max-w-[280px] bg-neutral-950 border-4 border-neutral-900 rounded-t-[32px] pt-2 px-3 pb-0 shadow-2xl overflow-hidden">
            {/* Dynamic Island / Speaker Pill */}
            <div className="w-20 h-3.5 bg-black rounded-full mx-auto mb-2 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
            </div>

            {/* Screen View */}
            <div className="bg-white rounded-t-2xl p-3.5 text-black text-left min-h-[152px] shadow-inner">
              <div className="flex items-center justify-between text-xs font-medium text-neutral-600 mb-1.5">
                <span className="truncate">{project.phoneMockup?.appName || "BePrompter Core"}</span>
                <span className="text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded shrink-0">
                  {project.phoneMockup?.tag || "Active"}
                </span>
              </div>

              <div className="text-xs sm:text-sm font-black text-neutral-900 mb-0.5 leading-snug truncate">
                {project.phoneMockup?.screenTitle}
              </div>
              <div className="text-xs text-neutral-500 mb-2 font-normal line-clamp-1">
                {project.phoneMockup?.screenSubtitle}
              </div>

              {/* Metric pill */}
              <div className="inline-block bg-neutral-100 border border-neutral-200 text-neutral-800 px-2 py-0.5 rounded-md text-xs font-medium mb-2">
                {project.phoneMockup?.activeMetric}
              </div>

              {/* Micro Status Items */}
              <div className="space-y-1">
                {project.phoneMockup?.cardItems.slice(0, 2).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 text-[10px] text-neutral-700 bg-neutral-50 p-1 rounded-md border border-neutral-100 font-medium"
                  >
                    <CheckCircle2 size={11} className="text-emerald-600 shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
