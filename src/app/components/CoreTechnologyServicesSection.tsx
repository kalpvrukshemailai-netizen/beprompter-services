import React, { useState } from "react";
import { motion } from "motion/react";
import { Mascot } from "@/app/components/Mascot";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Smartphone,
  Megaphone,
  Search,
  ChevronRight
} from "lucide-react";

interface ServiceColumn {
  id: string;
  index: string;
  title: string;
  categoryTag: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  slaMetric: string;
  items: {
    label: string;
    targetPage: string;
    description: string;
  }[];
}

const SERVICE_COLUMNS: ServiceColumn[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    categoryTag: "WORDPRESS & SHOPIFY",
    description: "High-converting e-commerce stores and custom web platforms built on WordPress and Shopify for fast load times and sales.",
    icon: Globe,
    slaMetric: "WordPress & Shopify Native",
    items: [
      { label: "WordPress Development", targetPage: "services/wordpress-development", description: "Custom WordPress websites, themes, plugins, and speed engineering." },
      { label: "Shopify Development", targetPage: "services/shopify-development", description: "Custom Shopify themes, Liquid storefronts, and app integrations." },
      { label: "Custom Web Platforms", targetPage: "services/custom-web-platforms", description: "Responsive landing pages and high-speed modern web experiences." },
      { label: "Store Speed & Checkout CRO", targetPage: "services/store-speed-cro", description: "Core Web Vitals tuning and conversion-focused storefront UX." },
    ]
  },
  {
    id: "app-development",
    index: "02",
    title: "App Development",
    categoryTag: "FLUTTER & REACT NATIVE",
    description: "Production iOS and Android mobile applications engineered with Flutter and React Native from a unified codebase.",
    icon: Smartphone,
    slaMetric: "iOS & Android Dual Release",
    items: [
      { label: "Flutter App Development", targetPage: "services/flutter-app-development", description: "Smooth 60fps cross-platform apps built with Dart & Flutter." },
      { label: "React Native Development", targetPage: "services/react-native-development", description: "Native-feel iOS and Android apps powered by React Native." },
      { label: "UI/UX & Store Publishing", targetPage: "services/app-store-publishing", description: "End-to-end mobile design, App Store, and Play Store launch." },
      { label: "App Backend & API Sync", targetPage: "services/app-backend-apis", description: "Real-time databases, push notifications, and payment gateways." },
    ]
  },
  {
    id: "marketing",
    index: "03",
    title: "Marketing",
    categoryTag: "META ADS & AI VIDEO",
    description: "Performance-driven Meta and paid ad campaigns paired with scroll-stopping AI video generation to scale qualified leads.",
    icon: Megaphone,
    slaMetric: "Full-Funnel ROAS Growth",
    items: [
      { label: "Meta & Ad Marketing", targetPage: "services/meta-ad-marketing", description: "Targeted Facebook, Instagram, and paid acquisition ad campaigns." },
      { label: "AI Video Generation", targetPage: "services/ai-video-generation", description: "High-impact AI commercial videos, reels, and product explainers." },
      { label: "Ad Creative & Testing", targetPage: "services/performance-ad-creatives", description: "Rapid hook variations, UGC-style reels, and creative optimization." },
      { label: "Pixel & Conversion Tracking", targetPage: "services/meta-pixel-capi-tracking", description: "Server-side CAPI tracking, attribution, and retargeting funnels." },
    ]
  },
  {
    id: "seo-services",
    index: "04",
    title: "SEO Services",
    categoryTag: "SEARCH & ORGANIC GROWTH",
    description: "Comprehensive SEO optimization to rank your store, website, and service pages higher on Google and capture compounding traffic.",
    icon: Search,
    slaMetric: "Technical & On-Page SEO",
    items: [
      { label: "SEO Optimization", targetPage: "services/seo-optimization", description: "Full-site keyword strategy, search intent mapping, and ranking growth." },
      { label: "Shopify & WordPress SEO", targetPage: "services/shopify-wordpress-seo", description: "Product schema, collection architecture, and organic search SEO." },
      { label: "Technical SEO Audits", targetPage: "services/technical-seo-audits", description: "Crawl health, Core Web Vitals, sitemaps, and structured data." },
      { label: "On-Page & Content SEO", targetPage: "services/on-page-content-seo", description: "Search-optimized copy, internal linking, and authority building." },
    ]
  }
];

export function CoreTechnologyServicesSection({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const handleNavigate = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-20 lg:py-28 bg-neutral-50 border-t border-neutral-200 relative overflow-hidden">
      {/* Background Architectural Hairline Grid */}
      <div className="absolute inset-0 bg-radial-grid opacity-20 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">

        {/* Section Header: Pure High-End Agency Typography */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-black text-neutral-950 tracking-tight leading-[0.98] mb-4 uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Technology Services Built<br />
              <span className="text-neutral-500 font-extrabold">Around Your Business Goals</span>
            </h2>

            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto font-normal">
              From WordPress and Shopify storefronts to Flutter and React Native mobile apps, Meta ad marketing, AI video generation, and SEO optimization — built to grow your business.
            </p>
          </motion.div>
        </div>

        {/* ══════════════════════════════════════════════════════════
            4-COLUMN SERVICE ARCHITECTURE + FULL-HEIGHT LEANING MASCOT ON CARD 01
            ══════════════════════════════════════════════════════════ */}
        <div className="lg:pl-[285px] xl:pl-[310px]">
          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
            <Mascot
              variant="self-leaning"
              glow="light"
              delay={0.12}
              className="hidden lg:block absolute top-0 bottom-0 right-[calc(100%-14px)] h-full z-20"
              imgClassName="h-full w-auto max-w-none object-contain object-bottom"
            />
            {SERVICE_COLUMNS.map((col, idx) => {
              const Icon = col.icon;
              const isHovered = hoveredCard === col.id;

              return (
                <div key={col.id} className="relative flex flex-col">
                  {idx === 0 && (
                    <Mascot
                      variant="avi-peeking"
                      glow="light"
                      delay={0.12}
                      className="lg:hidden absolute bottom-full right-9 sm:right-11 translate-y-[9px] w-[86px] sm:w-[98px] z-20"
                    />
                  )}
                  <motion.div
                    onMouseEnter={() => setHoveredCard(col.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    initial={{ opacity: 0, y: 45, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.75,
                      delay: idx * 0.18,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    whileHover={{ y: -6 }}
                    className={`group relative flex-1 rounded-2xl bg-white border transition-colors duration-200 flex flex-col justify-between overflow-hidden ${isHovered
                    ? "border-neutral-950 shadow-md"
                    : "border-neutral-200 shadow-xs"
                    }`}
                >
                  {/* Machined Top Edge Bar */}
                  <div className={`h-1 w-full transition-colors duration-200 ${isHovered ? "bg-neutral-950" : "bg-neutral-200"}`} />

                  <div className="p-6 xl:p-7 flex flex-col justify-between h-full">

                    {/* Top Header Block: Index, Minimalist Icon & Category Tag */}
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        {/* Machined Charcoal Icon Box */}
                        <div className="w-12 h-12 rounded-xl bg-neutral-950 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
                          <Icon size={22} strokeWidth={1.8} />
                        </div>

                        {/* Editorial Index Badge */}
                        <span className="text-xs font-semibold text-neutral-400">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Technical Category Label */}
                      <span className="text-xs font-medium text-neutral-600 block mb-2 font-sans">
                        {col.categoryTag}
                      </span>

                      {/* Column Heading */}
                      <h3
                        className="text-2xl font-black tracking-tight text-neutral-950 mb-3 leading-tight uppercase group-hover:text-black transition-colors"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        {col.title}
                      </h3>

                      {/* Description */}
                      <p className="text-neutral-600 text-xs sm:text-[13px] leading-relaxed mb-6 font-sans font-normal">
                        {col.description}
                      </p>
                    </div>

                    {/* Structured Technical Offerings List */}
                    <div className="border-t border-neutral-100 pt-3 space-y-1">
                      {col.items.map((item) => {
                        const isItemHovered = activeItem === `${col.id}-${item.label}`;

                        return (
                          <div
                            key={item.label}
                            onMouseEnter={() => setActiveItem(`${col.id}-${item.label}`)}
                            onMouseLeave={() => setActiveItem(null)}
                            onClick={() => handleNavigate(item.targetPage)}
                            className={`py-2 px-2.5 rounded-lg flex items-center justify-between cursor-pointer transition-colors duration-150 ${isItemHovered
                              ? "bg-neutral-100"
                              : "hover:bg-neutral-50"
                              }`}
                          >
                            <span
                              className={`text-xs sm:text-[13px] font-bold tracking-wide transition-colors ${isItemHovered ? "text-neutral-950" : "text-neutral-700"
                                }`}
                              style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.02em" }}
                            >
                              {item.label}
                            </span>

                            <ChevronRight
                              size={14}
                              className={`transition-transform duration-150 ${isItemHovered ? "text-neutral-950 translate-x-0.5" : "text-neutral-400"
                                }`}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Card Footer: SLA Metric & Button-in-Button Action Pill */}
                    <div className="pt-6 mt-4 border-t border-neutral-100 flex items-center justify-between">
                      <div>
                        <span className="block text-[11px] text-neutral-500 font-sans">
                          SLA benchmark
                        </span>
                        <span className="text-xs font-semibold text-neutral-800 font-sans">
                          {col.slaMetric}
                        </span>
                      </div>

                      <button
                        onClick={() => handleNavigate("services")}
                        className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-950 text-neutral-700 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-2xs group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                        title="Explore offerings"
                      >
                        <ArrowUpRight size={14} className="group-hover/btn:scale-110 transition-transform duration-150" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleNavigate(`services/${col.id}`)}
                      className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-950 text-neutral-700 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-2xs group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                      title={`Explore ${col.title}`}
                    >
                      <ArrowUpRight size={14} className="group-hover/btn:scale-110 transition-transform duration-150" />
                    </button>
                  </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Callout Strip */}
        <div className="mt-14 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
            <p className="text-xs text-neutral-600 font-sans">
              Need custom enterprise architecture? Direct lead architect engagement available within 24 hours.
            </p>
          </div>
          <button
            onClick={() => handleNavigate("contact")}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 hover:text-black underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <span>Request technical audit</span>
            <ArrowRight size={13} />
          </button>
        </div>

      </div>
    </section>
  );
}
