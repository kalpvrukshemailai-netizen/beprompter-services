import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  CreditCard,
  Globe,
  Pause,
  Play,
  Search,
  ShoppingBag,
  Smartphone,
  Target,
  Video,
} from "lucide-react";
import beLogo from "@/imports/BE-logo.jpeg";

interface StackNode {
  id: string;
  name: string;
  shortName: string;
  division: string;
  serviceSlug: string;
  divisionSlug: string;
  role: string;
  desc: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  deliverables: string[];
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  accentClass: string;
}

const STACK_NODES: StackNode[] = [
  {
    id: "shopify-plus",
    name: "Shopify Plus & Headless",
    shortName: "Shopify Plus",
    division: "Web Development",
    serviceSlug: "services/shopify-plus-headless",
    divisionSlug: "services/web-development",
    role: "Hydrogen, Next.js & Checkout Extensibility",
    desc: "Edge-rendered storefronts paired with multi-currency Markets, Checkout UI extensions, and zero-downtime ERP inventory webhooks.",
    primaryMetricLabel: "Edge API response",
    primaryMetricValue: "< 400ms",
    secondaryMetricLabel: "Flash-sale capacity",
    secondaryMetricValue: "10K+ orders/hr",
    deliverables: [
      "Custom Hydrogen / Next.js Storefronts",
      "Checkout Extensibility & Functions",
      "Multi-Region Shopify Markets Sync",
      "Automated Flow & Bundle Logic",
    ],
    icon: ShoppingBag,
    accentClass: "text-emerald-400",
  },
  {
    id: "woocommerce",
    name: "WooCommerce & Custom Web",
    shortName: "Woo & Web",
    division: "Web Development",
    serviceSlug: "services/woocommerce-development",
    divisionSlug: "services/web-development",
    role: "High-Speed PHP 8, React & Custom Platforms",
    desc: "Clean, bloat-free WooCommerce stores and React/TypeScript web platforms engineered for sub-1.5s mobile loads and sticky cart conversion.",
    primaryMetricLabel: "Mobile page load",
    primaryMetricValue: "< 1.5s",
    secondaryMetricLabel: "Checkout uplift",
    secondaryMetricValue: "3.1x faster",
    deliverables: [
      "Zero Page-Builder Custom Themes",
      "One-Page Conversion Checkouts",
      "Courier, Shiprocket & CRM Sync",
      "Cloudflare Full-Page Edge Cache",
    ],
    icon: Code2,
    accentClass: "text-blue-400",
  },
  {
    id: "mobile-apps",
    name: "React Native & Flutter Apps",
    shortName: "Mobile Apps",
    division: "App Development",
    serviceSlug: "services/react-native-development",
    divisionSlug: "services/app-development",
    role: "iOS & Android Production Engineering",
    desc: "Native-feel cross-platform applications running at 60fps with offline caching, biometric auth, push notifications, and real-time backend sync.",
    primaryMetricLabel: "Frame budget",
    primaryMetricValue: "60 fps",
    secondaryMetricLabel: "Shared codebase",
    secondaryMetricValue: "iOS + Android",
    deliverables: [
      "Unified TypeScript / Dart Architecture",
      "Biometric Auth & Deep Linking",
      "Realtime WebSockets & Push Flows",
      "App Store & Play Console Release",
    ],
    icon: Smartphone,
    accentClass: "text-cyan-400",
  },
  {
    id: "payments-erp",
    name: "Payments & ERP Bridges",
    shortName: "Pay & ERP",
    division: "Web Development",
    serviceSlug: "services/payment-erp-integrations",
    divisionSlug: "services/web-development",
    role: "Razorpay, Stripe, Zoho & Warehouse Sync",
    desc: "Fault-tolerant payment gateways, subscription billing, GST invoicing, and automated order dispatch pipelines with idempotent retries.",
    primaryMetricLabel: "Webhook delivery",
    primaryMetricValue: "99.98%",
    secondaryMetricLabel: "Order sync",
    secondaryMetricValue: "Real-time",
    deliverables: [
      "Stripe, Razorpay & UPI Orchestration",
      "ERP, Tally & Inventory Two-Way Sync",
      "Automated WhatsApp Order Updates",
      "Idempotent Webhook Audit Logs",
    ],
    icon: CreditCard,
    accentClass: "text-indigo-400",
  },
  {
    id: "meta-capi",
    name: "Meta Ads & Server CAPI",
    shortName: "Meta CAPI",
    division: "Marketing",
    serviceSlug: "services/meta-pixel-capi-tracking",
    divisionSlug: "services/marketing",
    role: "Server-Side Attribution & Lead Funnels",
    desc: "Bypass browser iOS signal loss with Stape/Cloudflare server-side Conversions API, event deduplication, and full-funnel CRM feedback.",
    primaryMetricLabel: "Signal match rate",
    primaryMetricValue: "9.4 / 10",
    secondaryMetricLabel: "Event dedupe",
    secondaryMetricValue: "100% Clean",
    deliverables: [
      "Browser + Server CAPI Deduplication",
      "Custom Purchase & Lead Event Match",
      "CRM Offline Conversion Feedback",
      "Real-Time ROAS Attribution",
    ],
    icon: Target,
    accentClass: "text-sky-400",
  },
  {
    id: "ai-video",
    name: "AI Video & Ad Creatives",
    shortName: "AI Video",
    division: "Marketing",
    serviceSlug: "services/ai-video-generation",
    divisionSlug: "services/marketing",
    role: "Commercial Reels & High-CTR Variations",
    desc: "Studio-grade AI commercial videos, UGC-style product hooks, and rapid creative testing sprints engineered to lower CPA.",
    primaryMetricLabel: "Creative velocity",
    primaryMetricValue: "5x Faster",
    secondaryMetricLabel: "Hook testing",
    secondaryMetricValue: "Multi-variant",
    deliverables: [
      "AI Product Commercials & Motion",
      "3-Second Scroll-Stop Hook Variants",
      "Localization & Voiceover Pipelines",
      "Direct Meta & Reels Aspect Ratios",
    ],
    icon: Video,
    accentClass: "text-violet-400",
  },
  {
    id: "google-ads",
    name: "Google Ads & Search Capture",
    shortName: "Google Ads",
    division: "Marketing",
    serviceSlug: "services/google-paid-search-ads",
    divisionSlug: "services/marketing",
    role: "High-Intent Search, Shopping & PMax",
    desc: "Capture ready-to-buy demand across Search and Shopping feeds backed by conversion-tuned landing pages and negative keyword sculpting.",
    primaryMetricLabel: "Feed accuracy",
    primaryMetricValue: "99.9%",
    secondaryMetricLabel: "Intent focus",
    secondaryMetricValue: "High-ROAS",
    deliverables: [
      "Merchant Center & Feed Optimization",
      "Exact-Match Search Architecture",
      "Dedicated Landing Page Alignment",
      "GA4 & Offline Revenue Import",
    ],
    icon: Globe,
    accentClass: "text-blue-400",
  },
  {
    id: "technical-seo",
    name: "Technical SEO & Schema",
    shortName: "Tech SEO",
    division: "SEO Services",
    serviceSlug: "services/technical-seo-audits",
    divisionSlug: "services/seo-services",
    role: "Core Web Vitals, Crawlability & Rich Snippets",
    desc: "Architectural SEO fixes—from indexation hygiene and programmatic JSON-LD schema to Core Web Vitals optimization for organic compounding.",
    primaryMetricLabel: "Lighthouse score",
    primaryMetricValue: "95+",
    secondaryMetricLabel: "Structured data",
    secondaryMetricValue: "JSON-LD",
    deliverables: [
      "Crawl Budget & Indexation Cleanup",
      "Product, FAQ & Local Schema Markup",
      "LCP, INP & CLS Vitals Tuning",
      "Programmatic Landing Architecture",
    ],
    icon: Search,
    accentClass: "text-teal-400",
  },
];

const DIVISION_PILLARS = [
  {
    title: "Web Development",
    desc: "Shopify Plus headless builds, WooCommerce speed engineering, and custom React platforms.",
    page: "services/web-development",
  },
  {
    title: "App Development",
    desc: "Cross-platform Flutter and React Native apps backed by resilient APIs and App Store shipping.",
    page: "services/app-development",
  },
  {
    title: "Marketing & AI Video",
    desc: "Meta & Google paid acquisition paired with AI video creatives and server-side CAPI tracking.",
    page: "services/marketing",
  },
  {
    title: "SEO Services",
    desc: "Technical audits, structured JSON-LD schema, storefront SEO, and local authority growth.",
    page: "services/seo-services",
  },
];

export function EnterpriseIntegrationsSection({
  onNavigate,
}: {
  onNavigate: (page: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activeNode = STACK_NODES[activeIndex];
  const ActiveIcon = activeNode.icon;

  useEffect(() => {
    if (!isPlaying) return;
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STACK_NODES.length);
    }, 3600);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const navigateTo = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const leftItems = STACK_NODES.slice(0, 4);
  const rightItems = STACK_NODES.slice(4, 8);

  return (
    <section className="py-20 lg:py-28 bg-white border-t border-neutral-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="rounded-3xl bg-[#050811] border border-white/10 p-6 sm:p-10 lg:p-14 relative overflow-hidden text-white shadow-2xl">
          {/* Ambient radial highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-56"
            style={{
              background:
                "radial-gradient(50% 100% at 50% 0%, rgba(37, 99, 235, 0.22), transparent)",
            }}
          />

          {/* Header */}
          <div className="max-w-2xl mx-auto text-center mb-10 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.08] mb-4">
              Every part of your digital stack, connected
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-6">
              Instead of disconnected freelancers for your storefront, mobile app, paid ads, and SEO, our teams build and wire every layer into one measurable growth engine.
            </p>
            <button
              onClick={() => navigateTo("contact")}
              className="text-blue-400 hover:text-blue-300 text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Discuss your architecture</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Signal Track Hub */}
          <div className="relative py-8 sm:py-10 my-2 flex items-center justify-center">
            <div className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center">
              <svg
                className="w-full h-full max-w-4xl overflow-visible"
                aria-hidden="true"
                viewBox="0 0 1000 180"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="stackBlueGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.12" />
                    <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.95" />
                    <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.12" />
                  </linearGradient>
                </defs>

                <path
                  d="M 80,24 C 240,24 300,90 455,90"
                  stroke="url(#stackBlueGradient)"
                  strokeWidth="1.5"
                  strokeOpacity={activeIndex < 4 ? "0.9" : "0.25"}
                />
                <path
                  d="M 80,156 C 240,156 300,90 455,90"
                  stroke="url(#stackBlueGradient)"
                  strokeWidth="1.5"
                  strokeOpacity={activeIndex < 4 ? "0.9" : "0.25"}
                />
                <path
                  d="M 90,90 L 910,90"
                  stroke="url(#stackBlueGradient)"
                  strokeWidth="1.75"
                />
                <path
                  d="M 545,90 C 700,90 760,24 920,24"
                  stroke="url(#stackBlueGradient)"
                  strokeWidth="1.5"
                  strokeOpacity={activeIndex >= 4 ? "0.9" : "0.25"}
                />
                <path
                  d="M 545,90 C 700,90 760,156 920,156"
                  stroke="url(#stackBlueGradient)"
                  strokeWidth="1.5"
                  strokeOpacity={activeIndex >= 4 ? "0.9" : "0.25"}
                />

                <circle
                  cx={
                    activeIndex < 4
                      ? 145 + activeIndex * 78
                      : 585 + (activeIndex - 4) * 78
                  }
                  cy={90}
                  r="4"
                  fill="#93c5fd"
                >
                  <animate
                    attributeName="opacity"
                    values="0.35;1;0.35"
                    dur="1.4s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>

            <div className="relative z-10 w-full max-w-4xl flex items-center justify-between px-1 sm:px-4">
              {/* Left 4 nodes: Web & App Engineering */}
              <div className="flex items-center gap-2 sm:gap-3.5 flex-1 justify-end pr-2.5 sm:pr-6">
                {leftItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = activeIndex === idx;
                  return (
                    <motion.button
                      type="button"
                      key={item.id}
                      onClick={() => setActiveIndex(idx)}
                      whileHover={{ scale: 1.1, y: -3 }}
                      animate={{
                        scale: isActive ? 1.14 : 1,
                        y: isActive ? -4 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 420, damping: 26 }}
                      className={`relative w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center cursor-pointer transition-colors ${
                        isActive
                          ? "bg-[#0D1426] border-2 border-blue-400 shadow-lg shadow-blue-500/20 z-20"
                          : "bg-white/[0.04] border border-white/10 hover:border-white/30 opacity-75 hover:opacity-100"
                      }`}
                      title={item.name}
                      aria-label={`Inspect ${item.name}`}
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.7}
                        className={item.accentClass}
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* Center Brand Hub */}
              <motion.button
                type="button"
                key={activeIndex}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 0.35 }}
                onClick={() => navigateTo("services")}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white text-neutral-950 shadow-2xl flex flex-col items-center justify-center p-2.5 border border-white/80 relative z-30 shrink-0 cursor-pointer"
                title="Explore all BePrompter services"
              >
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#050811] motion-safe:animate-pulse" />
                <img
                  src={beLogo}
                  alt="BePrompter"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover border border-black/10"
                />
                <span className="text-[11px] font-semibold tracking-tight text-neutral-950 mt-1.5">
                  BePrompter
                </span>
              </motion.button>

              {/* Right 4 nodes: Growth, AI Video & SEO */}
              <div className="flex items-center gap-2 sm:gap-3.5 flex-1 justify-start pl-2.5 sm:pl-6">
                {rightItems.map((item, localIdx) => {
                  const globalIdx = localIdx + 4;
                  const Icon = item.icon;
                  const isActive = activeIndex === globalIdx;
                  return (
                    <motion.button
                      type="button"
                      key={item.id}
                      onClick={() => setActiveIndex(globalIdx)}
                      whileHover={{ scale: 1.1, y: -3 }}
                      animate={{
                        scale: isActive ? 1.14 : 1,
                        y: isActive ? -4 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 420, damping: 26 }}
                      className={`relative w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center cursor-pointer transition-colors ${
                        isActive
                          ? "bg-[#0D1426] border-2 border-blue-400 shadow-lg shadow-blue-500/20 z-20"
                          : "bg-white/[0.04] border border-white/10 hover:border-white/30 opacity-75 hover:opacity-100"
                      }`}
                      title={item.name}
                      aria-label={`Inspect ${item.name}`}
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.7}
                        className={item.accentClass}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Detail Panel */}
          <div className="mt-4 mb-12 max-w-4xl mx-auto relative z-20 text-left">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 motion-safe:animate-pulse" />
                <span className="text-neutral-400">Active layer:</span>
                <span className="text-white font-medium">
                  {activeNode.shortName} ({activeIndex + 1} of {STACK_NODES.length})
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + STACK_NODES.length) % STACK_NODES.length
                    )
                  }
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous stack layer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  aria-label={isPlaying ? "Pause rotation" : "Resume rotation"}
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % STACK_NODES.length)
                  }
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Next stack layer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white/[0.04] border border-white/12 p-5 sm:p-7"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-black/60 border border-white/15 flex items-center justify-center shrink-0">
                      <ActiveIcon
                        size={20}
                        strokeWidth={1.7}
                        className={activeNode.accentClass}
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                          {activeNode.name}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-[11px] font-medium">
                          {activeNode.division}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-xs mt-0.5">
                        {activeNode.role}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo(activeNode.serviceSlug)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-950 hover:bg-neutral-200 text-xs font-semibold transition-colors shrink-0 cursor-pointer self-start sm:self-center"
                  >
                    <span>Explore {activeNode.shortName}</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>

                <div className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-neutral-300 text-sm leading-relaxed">
                      {activeNode.desc}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeNode.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/35 border border-white/10 text-neutral-200 text-xs"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-blue-400 shrink-0"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
                    <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                      <span className="block text-[11px] text-neutral-400">
                        {activeNode.primaryMetricLabel}
                      </span>
                      <span className="text-xl sm:text-2xl font-semibold text-white tracking-tight mt-0.5 block">
                        {activeNode.primaryMetricValue}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                      <span className="block text-[11px] text-neutral-400">
                        {activeNode.secondaryMetricLabel}
                      </span>
                      <span className="text-xl sm:text-2xl font-semibold text-blue-300 tracking-tight mt-0.5 block">
                        {activeNode.secondaryMetricValue}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Selector Tabs */}
                <div className="pt-4 border-t border-white/10 grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                  {STACK_NODES.map((item, idx) => {
                    const isCurrent = activeIndex === idx;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setActiveIndex(idx)}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-medium transition-colors text-center truncate cursor-pointer ${
                          isCurrent
                            ? "bg-blue-500/20 text-blue-300 border border-blue-400/40"
                            : "bg-white/[0.04] text-neutral-400 hover:text-white hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        {item.shortName}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4-Division Dashed Architectural Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-dashed divide-white/15 border border-dashed border-white/15 relative z-10 text-left">
            {DIVISION_PILLARS.map((pillar) => (
              <button
                type="button"
                key={pillar.title}
                onClick={() => navigateTo(pillar.page)}
                className="p-5 sm:p-6 hover:bg-white/[0.03] transition-colors text-left cursor-pointer group flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-white font-medium text-sm sm:text-base">
                      {pillar.title}
                    </h4>
                    <ArrowUpRight
                      size={14}
                      className="text-neutral-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    />
                  </div>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
