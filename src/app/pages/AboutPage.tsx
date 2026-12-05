import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  Lock,
  Megaphone,
  Search,
  ShieldCheck,
  Smartphone,
  Terminal,
  Zap
} from "lucide-react";
import { Mascot } from "@/app/components/Mascot";
import {
  AnimatedContainer,
  FeatureCard,
  type FeatureType
} from "@/app/components/ui/grid-feature-cards";
import { AsciiDissolveComparison } from "@/app/components/ui/ascii-dissolve-comparison";
import TextRevealFAQs from "@/app/components/ui/text-reveal-faqs";

function FadeIn({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

const STUDIO_MILESTONES = [
  {
    id: "origin",
    year: "2015",
    label: "01 · Engineering Roots",
    headline: "Built custom commerce and web architecture before the AI wave.",
    summary:
      "We started by fixing slow websites and fragile checkout systems for growing retail brands. Instead of relying on bloated templates, we engineered lean codebases that loaded in under a second and converted reliably under peak campaign traffic.",
    highlights: [
      "Custom storefront architecture & payment bridge integrations",
      "First high-volume multi-warehouse inventory sync pipelines",
      "Established direct founder-to-engineer sprint delivery"
    ],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Software engineering workspace running code and architecture benchmarks"
  },
  {
    id: "scale",
    year: "2020",
    label: "02 · Mobile & Cloud Expansion",
    headline: "Expanded into cross-platform apps, ERP connectors, and enterprise cloud.",
    summary:
      "As clients grew past storefronts into full ecosystems, disconnected contractors became their biggest bottleneck. We unified iOS/Android app teams with backend infrastructure specialists so mobile releases, APIs, and CRM automation moved together.",
    highlights: [
      "Flutter & React Native production apps across retail & logistics",
      "Real-time ERP, courier, and CRM webhook orchestration",
      "99.98% execution reliability across high-concurrency rollouts"
    ],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Cross-functional engineering and strategy collaboration around laptops"
  },
  {
    id: "unified",
    year: "2024+",
    label: "03 · Connected AI & Growth Studio",
    headline: "Combined software engineering, AI creative, paid acquisition, and SEO under one roof.",
    summary:
      "Today, BePrompter operates as one connected execution partner. The engineers optimizing your checkout speed sit alongside the AI video strategists running Meta CAPI and technical SEO—turning scattered channels into one measurable revenue engine.",
    highlights: [
      "Unified Web, App, Paid Social & Technical SEO execution pods",
      "AI commercial video pipelines & server-side conversion attribution",
      "150+ applied AI & automation deployments shipped in production"
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Live telemetry and acquisition growth analytics screen"
  }
];

const CORE_PRINCIPLES: FeatureType[] = [
  {
    title: "Weekly Working Software",
    icon: Terminal,
    description:
      "No months-long black-box retainers. Every Friday brings deployed staging builds, live commits, and clear telemetry you can inspect."
  },
  {
    title: "Zero Agency Handoff Gaps",
    icon: Layers,
    description:
      "Your frontend developers, backend architects, ad buyers, and SEO leads plan inside the same sprint cycle—so pixels, schemas, and speed never break."
  },
  {
    title: "Full Repo & Account Ownership",
    icon: Lock,
    description:
      "Every line of source code, cloud environment, Meta ad account, and analytics property stays 100% under your legal and technical control."
  },
  {
    title: "Measured in Margin & Speed",
    icon: Zap,
    description:
      "We evaluate launches by checkout conversion, sub-second TTFB, ROAS stability, and reduced manual operations—never vanity impressions."
  }
];

const EXECUTION_PODS = [
  {
    id: "web",
    name: "Web & Commerce Pod",
    tag: "STOREFRONTS · PLATFORMS · API",
    route: "services/web-development",
    icon: Globe,
    summary:
      "High-converting Shopify, WooCommerce, and custom React/Next.js builds engineered for fast loads and frictionless checkout.",
    stack: ["Next.js", "Shopify Liquid", "WooCommerce", "Stripe / Razorpay"]
  },
  {
    id: "app",
    name: "Mobile App Pod",
    tag: "IOS · ANDROID · REALTIME SYNC",
    route: "services/app-development",
    icon: Smartphone,
    summary:
      "Smooth 60fps cross-platform iOS and Android applications wired straight into push engagement, wallets, and ERP inventory.",
    stack: ["Flutter", "React Native", "Supabase", "Push & Deep Links"]
  },
  {
    id: "growth",
    name: "Marketing & AI Video Pod",
    tag: "META CAPI · AI REELS · CRO",
    route: "services/marketing-and-ai-video",
    icon: Megaphone,
    summary:
      "Data-backed Meta & paid acquisition campaigns fueled by rapid AI video hook production and accurate server-side conversion events.",
    stack: ["Meta Ads", "AI Video Hooks", "Server CAPI", "Landing CRO"]
  },
  {
    id: "seo",
    name: "Technical SEO & Search Pod",
    tag: "INDEXING · SCHEMA · GEO",
    route: "services/seo-services",
    icon: Search,
    summary:
      "Clean URL topology, automated JSON-LD schema, Core Web Vitals optimization, and AI-search readiness that builds compounding traffic.",
    stack: ["Technical Audits", "JSON-LD Schema", "Core Web Vitals", "Programmatic SEO"]
  }
];

const ABOUT_FAQS = [
  {
    id: "why-one-team",
    question: "Why combine software engineering, AI marketing, and SEO inside one firm?",
    answer:
      "Most growth stalls live in the cracks between vendors: marketers blame slow landing pages, developers break tracking tags during releases, and SEO asks wait six months for engineering bandwidth. Having one team own the code and acquisition stack eliminates those delays."
  },
  {
    id: "ownership",
    question: "Do we keep 100% ownership of code, designs, and ad accounts?",
    answer:
      "Yes. All repositories are created directly in your GitHub/GitLab organization, infrastructure runs inside your cloud accounts, and every Meta/Google ad and Search Console property remains wholly owned by your company from day one."
  },
  {
    id: "sprint-cadence",
    question: "How quickly can a sprint pod start and ship our first milestone?",
    answer:
      "Following architecture scoping, dedicated engineering pods mobilize within 5 business days. Most engagements deliver interactive prototypes or initial production modules within the first 2 weeks, followed by weekly Friday releases."
  },
  {
    id: "team-communication",
    question: "Who do founders and product leads actually talk to week-to-week?",
    answer:
      "You work directly in Slack/Teams with the lead architect and pod specialists shipping your work—never passed down a chain of non-technical account managers."
  }
];

export function AboutPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(2);
  const [selectedPodId, setSelectedPodId] = useState<string>("web");

  const activeMilestone = STUDIO_MILESTONES[activeMilestoneIdx];

  const handleGo = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="bg-white text-[#0A0F1D] min-h-screen overflow-x-clip"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ═════════════════════════════════════════════════════════════
          1. HERO SECTION: Light Editorial Architecture + Avi Showcase
         ═════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[88dvh] bg-[#F4F7FD] border-b border-neutral-200 pt-28 pb-16 lg:pt-32 lg:pb-20 flex items-center overflow-hidden">
        {/* Ambient Studio Radial Depth */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 64% 55% at 76% 42%, rgba(11, 92, 255, 0.08), transparent 65%), radial-gradient(ellipse 42% 40% at 18% 82%, rgba(56, 189, 248, 0.07), transparent 60%)"
          }}
        />

        <div className="max-w-7xl mx-auto w-full px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy & Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#0B5CFF] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#0B5CFF]" />
                <span>About BePrompter · Est. 2015</span>
              </div>

              <h1
                className="font-black uppercase tracking-tight text-[#0A0F1D] leading-[0.93]"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "clamp(2.85rem, 6vw, 5.25rem)"
                }}
              >
                One Senior Team For <br />
                Every Layer Of{" "}
                <span className="text-[#0B5CFF]">Digital Growth.</span>
              </h1>

              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-[60ch]">
                Founders should not have to coordinate four separate agencies to ship a store, launch a mobile app, scale paid video ads, and rank organically. BePrompter brings architecture, AI automation, and measurable acquisition into one unified team.
              </p>

              {/* CTA Strip */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <motion.button
                  onClick={() => handleGo("contact")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#0B5CFF] hover:bg-blue-700 text-white text-sm font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-blue-600/20 inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Schedule Strategy Call</span>
                  <ArrowUpRight size={15} />
                </motion.button>

                <motion.button
                  onClick={() => handleGo("services")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/80 hover:bg-white border border-neutral-300 text-neutral-900 text-sm font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Explore Service Divisions</span>
                  <ArrowRight size={15} />
                </motion.button>
              </div>

              {/* Clean Tabular Metrics Ribbon */}
              <div className="pt-8 mt-4 border-t border-neutral-200/90 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {[
                  { stat: "11+", label: "Years Building Systems" },
                  { stat: "3,000+", label: "Production Releases" },
                  { stat: "4 Pods", label: "Connected Disciplines" },
                  { stat: "99.98%", label: "Uptime SLA Tracked" }
                ].map((m) => (
                  <div key={m.label}>
                    <div
                      className="text-2xl sm:text-3xl font-black text-[#0A0F1D] tabular-nums tracking-tight"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {m.stat}
                    </div>
                    <div className="text-xs text-neutral-500 font-medium mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Showcase Card: Frosted Liquid Glass Studio Card + Avi Creator */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[32px] p-6 sm:p-8 bg-white/75 backdrop-blur-xl border border-white shadow-[0_28px_60px_-24px_rgba(11,25,65,0.16)] overflow-hidden">
                {/* Ambient liquid gradient glow inside frame */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full blur-2xl opacity-60"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(11,92,255,0.22), rgba(56,189,248,0.08) 65%, transparent)"
                  }}
                />

                <div className="relative z-10 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-neutral-500 mb-4">
                  <span className="inline-flex items-center gap-2 text-[#0A0F1D] font-semibold">
                    <Cpu size={14} className="text-[#0B5CFF]" />
                    <span>Architecture + AI Growth</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0B5CFF] font-semibold">
                    Live Ops
                  </span>
                </div>

                {/* Mascot Frame */}
                <div className="relative flex justify-center items-end pt-4 pb-2 min-h-[340px] sm:min-h-[380px] rounded-2xl bg-gradient-to-b from-[#EAF0FB] to-[#F7F9FE] border border-blue-100/70 overflow-hidden">
                  <Mascot
                    variant="creator"
                    glow="blue"
                    delay={0.2}
                    className="relative z-10 w-auto"
                    imgClassName="h-[320px] sm:h-[360px] w-auto object-contain mx-auto"
                  />
                </div>

                <div className="relative z-10 mt-5 grid grid-cols-2 gap-3 text-left">
                  <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      Delivery Model
                    </div>
                    <div className="text-sm font-semibold text-neutral-900 mt-0.5">
                      Weekly Production Sprints
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      Engineering Footprint
                    </div>
                    <div className="text-sm font-semibold text-neutral-900 mt-0.5">
                      35+ Industry Verticals
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          2. STORY & EVOLUTION: Interactive Chapter Explorer + Photo
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Manifesto & Interactive Timeline Buttons */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <FadeIn>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0B5CFF] font-semibold block mb-3">
                  01 · Studio Evolution
                </span>
                <h2
                  className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-neutral-950 leading-[0.96] mb-5"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Built To Eliminate Fragmented Tech &amp; Marketing.
                </h2>
                <p className="text-neutral-600 text-base leading-relaxed max-w-[55ch]">
                  Over eleven years of shipping commerce platforms and mobile products taught us a simple lesson: code performs best when the team building it also measures conversion and growth.
                </p>
              </FadeIn>

              {/* Interactive Chapter Tabs */}
              <div className="space-y-2.5 pt-2" role="tablist" aria-label="Company milestones">
                {STUDIO_MILESTONES.map((item, idx) => {
                  const active = idx === activeMilestoneIdx;
                  return (
                    <button
                      key={item.id}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveMilestoneIdx(idx)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${active
                          ? "bg-[#0A0F1D] border-[#0A0F1D] text-white shadow-lg"
                          : "bg-neutral-50/70 hover:bg-neutral-100 border-neutral-200 text-neutral-800"
                        }`}
                    >
                      <div>
                        <span
                          className={`text-[11px] font-mono uppercase tracking-widest block ${active ? "text-blue-400" : "text-neutral-400"
                            }`}
                        >
                          {item.label}
                        </span>
                        <span className="font-semibold text-sm sm:text-base mt-0.5 block">
                          {item.year} — {item.id === "origin" ? "Web Foundations" : item.id === "scale" ? "Apps & Cloud ERP" : "Unified AI Growth"}
                        </span>
                      </div>
                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-transform ${active ? "text-blue-400 translate-x-0.5" : "text-neutral-400"
                          }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Clean Photograph + Animated Chapter Detail */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-8"
                >
                  {/* Clean edge-matched photo with zero text caption overlay beneath */}
                  <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[16/10] shadow-sm">
                    <img
                      src={activeMilestone.image}
                      alt={activeMilestone.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0B5CFF] text-xs font-mono font-semibold uppercase tracking-wider">
                      <span>Era {activeMilestone.year}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 leading-snug">
                      {activeMilestone.headline}
                    </h3>

                    <p className="text-neutral-600 text-base leading-relaxed max-w-[65ch]">
                      {activeMilestone.summary}
                    </p>

                    <div className="pt-4 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {activeMilestone.highlights.map((pt) => (
                        <div
                          key={pt}
                          className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-xs sm:text-sm text-neutral-800 font-medium leading-relaxed"
                        >
                          {pt}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          3. OPERATING PRINCIPLES: Obsidian Dashed Grid Architecture
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-[#070B16] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <AnimatedContainer className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-semibold block mb-3">
                02 · How We Build
              </span>
              <h2
                className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Engineering Discipline Over Hype
              </h2>
            </div>
            <p className="text-neutral-400 text-sm sm:text-base max-w-md leading-relaxed">
              Every project runs on clear sprint contracts, clean repositories, and telemetry tied directly to revenue.
            </p>
          </AnimatedContainer>

          <AnimatedContainer
            delay={0.15}
            className="grid grid-cols-1 divide-x divide-y divide-dashed divide-white/15 border border-dashed border-white/15 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CORE_PRINCIPLES.map((item) => (
              <FeatureCard key={item.title} feature={item} />
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          4. INTERACTIVE COMPARISON: Vendor Chaos vs One Team
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6">
          <AsciiDissolveComparison
            problemsTitle="Multi-Agency Silos"
            solutionsTitle="The BePrompter Model"
            problems={[
              "Developers and marketers working out of separate agencies who never inspect each other's work.",
              "Months wasted in ticket queues just to fix checkout speed or connect server tracking.",
              "Vanity reports hiding broken attribution across store, mobile app, and Meta Ads."
            ]}
            solutions={[
              "One dedicated engineering & growth pod shipping web, app, ads, and SEO together.",
              "Sub-second production deploys wired directly into CAPI telemetry and CRM webhooks.",
              "Full GitHub, cloud, and ad-account ownership with transparent weekly releases."
            ]}
          />
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          5. LEADERSHIP & PODS: Asymmetric Spotlight + Pod Matrix
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-[#F6F8FC] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <FadeIn className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0B5CFF] font-semibold block mb-3">
              03 · Leadership &amp; Execution Pods
            </span>
            <h2
              className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-neutral-950"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              The Builders Behind BePrompter
            </h2>
          </FadeIn>

          {/* Spotlight Leadership Row paired with Avi Mascot */}
          <FadeIn>
            <div className="rounded-3xl bg-white border border-neutral-200 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B5CFF] text-white font-black text-lg flex items-center justify-center shadow-sm">
                    SP
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-950">
                      Shaurya Pratap
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#0B5CFF] font-semibold">
                      Founder, CEO &amp; Principal Architect
                    </p>
                  </div>
                </div>

                <p className="text-neutral-600 text-base leading-relaxed max-w-[60ch]">
                  Directly oversees system design, autonomous workflow guardrails, and technical delivery standards across client implementations—working side-by-side with founders from discovery architecture to production go-live.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    "Distributed Web Systems",
                    "AI Workflow Orchestration",
                    "High-Speed Commerce",
                    "Full-Funnel Telemetry"
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-medium text-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-gradient-to-br from-[#EDF3FF] to-[#F7F9FE] border-t lg:border-t-0 lg:border-l border-neutral-200 h-full flex items-end justify-center pt-8 px-6 min-h-[280px]">
                <Mascot
                  variant="self"
                  glow="blue"
                  delay={0.15}
                  className="w-auto"
                  imgClassName="h-[260px] sm:h-[290px] w-auto object-contain mx-auto"
                />
              </div>
            </div>
          </FadeIn>

          {/* 4 Specialized Execution Pods (Interactive 2x2 Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXECUTION_PODS.map((pod) => {
              const Icon = pod.icon;
              const isSelected = selectedPodId === pod.id;
              return (
                <div
                  key={pod.id}
                  onMouseEnter={() => setSelectedPodId(pod.id)}
                  onClick={() => handleGo(pod.route)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleGo(pod.route);
                    }
                  }}
                  className={`group rounded-3xl p-7 sm:p-8 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${isSelected
                      ? "bg-[#0A0F1D] border-[#0A0F1D] text-white shadow-xl"
                      : "bg-white border-neutral-200 text-neutral-900 hover:border-neutral-300 shadow-2xs"
                    }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${isSelected
                            ? "bg-[#0B5CFF] text-white"
                            : "bg-blue-50 text-[#0B5CFF]"
                          }`}
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full ${isSelected
                            ? "bg-white/10 text-blue-300"
                            : "bg-neutral-100 text-neutral-500"
                          }`}
                      >
                        <span>Explore pod</span>
                        <ArrowUpRight size={13} />
                      </span>
                    </div>

                    <div
                      className={`text-[11px] font-mono uppercase tracking-widest mb-1.5 ${isSelected ? "text-blue-400" : "text-neutral-400"
                        }`}
                    >
                      {pod.tag}
                    </div>
                    <h3
                      className="text-2xl font-black uppercase tracking-tight mb-3"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {pod.name}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-6 ${isSelected ? "text-neutral-300" : "text-neutral-600"
                        }`}
                    >
                      {pod.summary}
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap gap-2 pt-4 border-t ${isSelected ? "border-white/10" : "border-neutral-200"
                      }`}
                  >
                    {pod.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs font-mono px-2.5 py-1 rounded-lg ${isSelected
                            ? "bg-white/10 text-neutral-200"
                            : "bg-neutral-100 text-neutral-700"
                          }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          6. COMPANY & COLLABORATION FAQS
         ═════════════════════════════════════════════════════════════ */}
      <TextRevealFAQs
        title="Working with BePrompter"
        subtitle="Clear answers on ownership, sprint delivery, and how our engineering pods plug into your business."
        items={ABOUT_FAQS}
        onContactClick={() => handleGo("contact")}
      />

      {/* ═════════════════════════════════════════════════════════════
          7. BOTTOM STRATEGY CALL BANNER
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#070B16] text-white border-t border-white/10 relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 50% 0%, rgba(11, 92, 255, 0.22), transparent 70%)"
          }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6">
          <FadeIn>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-semibold mb-2">
              <ShieldCheck size={14} />
              <span>Ready to consolidate your digital stack</span>
            </div>
            <h2
              className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Let&apos;s Architect Your Next Release Together.
            </h2>
            <p className="text-neutral-300 text-base sm:text-lg max-w-2xl mx-auto mt-4">
              Bring us your technical bottleneck or acquisition goal. We will map the storefront, app, AI creative, or SEO sprint roadmap directly on a strategy call.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <motion.button
                onClick={() => handleGo("contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 bg-[#0B5CFF] hover:bg-blue-500 text-white font-semibold text-sm px-8 py-4 rounded-full shadow-lg shadow-blue-600/25 transition-colors cursor-pointer"
              >
                <span>Schedule Strategy Call</span>
                <ArrowUpRight size={16} />
              </motion.button>
              <motion.button
                onClick={() => handleGo("portfolio")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white hover:bg-white/10 font-semibold text-sm px-8 py-4 rounded-full transition-colors cursor-pointer"
              >
                <span>View Enterprise Work</span>
                <Code2 size={15} />
              </motion.button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
export default AboutPage;
