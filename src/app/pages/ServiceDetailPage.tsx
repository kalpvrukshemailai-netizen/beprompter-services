import React from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Globe,
  HeartPulse,
  Layers,
  PhoneCall,
  ShoppingBag,
  TrendingUp,
  Truck,
  GraduationCap
} from "lucide-react";
import {
  getCategoryBySlug,
  getServiceBySlug,
  type ServiceCategory,
  type SubServiceItem
} from "@/app/data/servicesCatalog";
import {
  TiltStackScroll,
  type TiltStackCard
} from "@/app/components/ui/tilt-stack-scroll";
import {
  LiquidGlassHelixPlayer,
  type DeckPhoto
} from "@/app/components/ui/liquid-glass-helix-carousel";
import TextRevealFAQs from "@/app/components/ui/text-reveal-faqs";
import {
  AnimatedContainer,
  FeatureCard,
  type FeatureType
} from "@/app/components/ui/grid-feature-cards";
import { AsciiDissolveComparison } from "@/app/components/ui/ascii-dissolve-comparison";

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (page: string) => void;
}

const CLIENT_LOGOS = [
  "Google",
  "BCG",
  "American Express",
  "IKEA",
  "Americana",
  "KFC",
  "Adidas",
  "Honda"
];

const INDUSTRIES: FeatureType[] = [
  {
    title: "E-Commerce & D2C",
    icon: ShoppingBag,
    description: "High-concurrency storefronts, fast checkouts, and subscription retention flows."
  },
  {
    title: "Real Estate",
    icon: Building2,
    description: "Property discovery portals, IDX integrations, and automated lead routing."
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    description: "Compliant patient portals, booking workflows, and encrypted data pipelines."
  },
  {
    title: "FinTech",
    icon: TrendingUp,
    description: "Audit-ready dashboards, payment orchestration, and low-latency APIs."
  },
  {
    title: "EdTech",
    icon: GraduationCap,
    description: "Interactive learning platforms, cohort management, and progress analytics."
  },
  {
    title: "Logistics & QSR",
    icon: Truck,
    description: "Real-time fleet dispatch, multi-store ordering, and courier webhooks."
  },
  {
    title: "SaaS & AI",
    icon: Cpu,
    description: "Multi-tenant workspaces, AI workflows, usage billing, and telemetry."
  },
  {
    title: "Global Retail",
    icon: Globe,
    description: "Localized multi-currency storefronts with ERP and warehouse sync."
  }
];

export function ServiceDetailPage({ slug, onNavigate }: ServiceDetailPageProps) {
  const categoryMatch = getCategoryBySlug(slug);
  const serviceMatch = getServiceBySlug(slug);

  const fallbackCategory = getCategoryBySlug("web-development")!;
  const activeCategory: ServiceCategory =
    categoryMatch ?? serviceMatch?.category ?? fallbackCategory;
  const activeService: SubServiceItem | undefined = serviceMatch?.service;
  const isCategoryOverview = Boolean(categoryMatch && !activeService);

  // ── CATEGORY OVERVIEW PAGE (/services/web-development, etc.) ──
  if (isCategoryOverview || !activeService) {
    return (
      <div className="bg-white text-neutral-900 selection:bg-blue-600 selection:text-white min-h-screen font-sans">
        <section className="relative pt-28 pb-20 lg:pt-32 lg:pb-24 px-6 bg-[#050811] text-white overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={activeCategory.heroImage}
              alt={activeCategory.title}
              className="w-full h-full object-cover opacity-35"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-br ${activeCategory.accentGradient}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/55 to-black/75" />
          </div>

          <div className="max-w-6xl mx-auto relative z-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs text-white/70"
              >
                <button
                  onClick={() => onNavigate("services")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
                <ChevronRight size={13} className="opacity-50" />
                <span className="text-white font-semibold">
                  {activeCategory.title}
                </span>
              </nav>

              <button
                onClick={() => onNavigate("services")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md text-xs font-medium text-white cursor-pointer transition-colors"
              >
                <ArrowLeft size={13} />
                <span>All Services</span>
              </button>
            </div>

            <div className="rounded-[28px] border border-white/20 bg-black/45 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.02] text-white">
                    {activeCategory.title}
                  </h1>

                  <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                    {activeCategory.overviewBody}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => onNavigate("contact")}
                      className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-black text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full shadow-lg cursor-pointer transition-colors"
                    >
                      <span>Request a Consultation</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                  {activeCategory.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/15 bg-white/[0.08] backdrop-blur-md p-4 text-center"
                    >
                      <div
                        className="text-2xl sm:text-3xl font-black text-white tracking-tight"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        {m.stat}
                      </div>
                      <div className="text-[11px] text-white/70 mt-1 font-medium">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24 px-6 bg-neutral-50">
          <div className="max-w-6xl mx-auto space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
                  Division overview
                </h2>
                <p className="text-neutral-600 text-sm sm:text-base mt-3 leading-relaxed">
                  Select any dedicated {activeCategory.title.toLowerCase()} service
                  below to open its full standalone page.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeCategory.highlights.map((item) => (
                  <div
                    key={item}
                    className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    <span className="text-sm text-neutral-800 leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-950 mb-10">
                {activeCategory.title} services
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeCategory.services.map((sub, i) => (
                  <motion.div
                    key={sub.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.05 }}
                    onClick={() => onNavigate(`services/${sub.slug}`)}
                    className="group rounded-2xl bg-white border border-neutral-200 hover:border-neutral-950 p-7 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono font-bold text-neutral-400">
                          0{i + 1}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-neutral-100 group-hover:bg-black text-neutral-700 group-hover:text-white flex items-center justify-center transition-colors">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-neutral-950 mb-2">
                        {sub.title}
                      </h3>
                      <p className="text-neutral-600 text-sm leading-relaxed mb-5">
                        {sub.tagline}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-neutral-100 flex flex-wrap gap-1.5">
                      {sub.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ── STANDALONE FULL-LENGTH DEDICATED SERVICE PAGE (/services/woocommerce-development, etc.) ──
  const processImages = [
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=85",
    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1600&q=85",
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=85",
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1600&q=85"
  ];

  const helixSlides: DeckPhoto[] = [
    {
      src: activeService.caseStudy.image,
      title: activeService.caseStudy.title,
      alt: `${activeService.caseStudy.client} deployment`,
      credit: `${activeService.caseStudy.client} · ${activeService.caseStudy.stats
        .map((s) => `${s.value} ${s.label}`)
        .join(" · ")}`
    },
    {
      src:
        activeService.capabilities[1]?.image ??
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85",
      title: activeService.testimonial.impact,
      alt: `${activeService.testimonial.author} review`,
      credit: `“${activeService.testimonial.quote.slice(0, 115)}...” — ${
        activeService.testimonial.author
      }, ${activeService.testimonial.role}`
    },
    ...activeService.process.map((step, idx) => ({
      src: processImages[idx % processImages.length],
      title: `${step.step} · ${step.title}`,
      alt: `${step.title} phase for ${activeService.shortLabel}`,
      credit: step.desc
    }))
  ];

  const cardAccents = ["#60a5fa", "#34d399", "#f4d35e", "#a78bfa"];
  const capabilityCards: TiltStackCard[] = activeService.capabilities.map(
    (cap, idx) => {
      const metric = activeService.metrics[idx % activeService.metrics.length];
      const tech = activeService.techStack[idx % activeService.techStack.length];
      return {
        title: cap.title,
        kicker: cap.subtitle,
        description: cap.description,
        image: cap.image,
        alt: cap.title,
        tags: [...cap.bullets, tech].filter(Boolean),
        price: metric?.stat,
        priceNote: metric?.label,
        cta: "Start Scoping",
        onClick: () => onNavigate("contact"),
        accent: cardAccents[idx % cardAccents.length]
      };
    }
  );

  return (
    <div className="bg-[#050811] text-white selection:bg-blue-600 selection:text-white min-h-screen font-sans">
      {/* ── 1. FULL-BLEED CENTERED HERO COVER ── */}
      <section className="relative min-h-[100dvh] flex flex-col justify-between pt-24 pb-12 px-6 bg-[#050811] overflow-hidden">
        {/* Full-Screen Background Image + Cinematic Dark Overlay */}
        <div aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none">
          <img
            src={activeService.heroImage}
            alt={activeService.title}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-[#050811]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(37,99,255,0.22),transparent_65%)]" />
        </div>

        {/* Top Bar: Breadcrumb & Back */}
        <div className="max-w-7xl w-full mx-auto relative z-10 flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-white/75"
          >
            <button
              onClick={() => onNavigate("services")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Services
            </button>
            <ChevronRight size={13} className="opacity-50" />
            <button
              onClick={() => onNavigate(`services/${activeCategory.slug}`)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {activeCategory.title}
            </button>
            <ChevronRight size={13} className="opacity-50" />
            <span className="text-white font-semibold">
              {activeService.title}
            </span>
          </nav>

          <button
            onClick={() => onNavigate("services")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.1] hover:bg-white/[0.2] backdrop-blur-md border border-white/20 text-xs font-medium text-white cursor-pointer transition-colors"
          >
            <ArrowLeft size={13} />
            <span>All Services</span>
          </button>
        </div>

        {/* Centered Middle Hero Content */}
        <motion.div
          key={`hero-${activeService.slug}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl w-full mx-auto relative z-10 text-center space-y-6 my-auto py-16"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.04] text-white">
            {activeService.headline}
          </h1>

          <p className="text-neutral-200 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light">
            {activeService.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <motion.button
              onClick={() => onNavigate("contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-blue-600/30 cursor-pointer transition-colors"
            >
              <span>Consult Our Team</span>
              <ArrowUpRight size={15} />
            </motion.button>

            <motion.button
              onClick={() => onNavigate("contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white bg-black/35 hover:bg-white/15 backdrop-blur-md text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full cursor-pointer transition-all"
            >
              <PhoneCall size={14} />
              <span>Book Strategy Call</span>
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* ── 2. ELECTRIC BLUE GRADIENT METRICS BANNER & BRAND LOGOS ── */}
      <section className="py-14 px-6 bg-[#050811] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 p-7 sm:p-10 shadow-2xl border border-white/15">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-sm">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {activeService.shortLabel} by the numbers
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
                {activeService.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/15"
                  >
                    <div
                      className="text-3xl sm:text-4xl font-black text-white"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {m.stat}
                    </div>
                    <div className="text-xs text-blue-100/85 mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Client Logos Ribbon */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-white/45 text-xs sm:text-sm font-semibold tracking-wide">
            {CLIENT_LOGOS.map((brand) => (
              <span
                key={brand}
                className="hover:text-white transition-colors select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. TILT STACK SCROLL CAPABILITIES EXPLORER (WHITE SECTION) ── */}
      <section className="bg-white text-neutral-950">
        <TiltStackScroll
          key={activeService.slug}
          heading={`What we build in ${activeService.shortLabel}`}
          cards={capabilityCards}
        />
      </section>

      {/* ── 4. MID-PAGE BLUE CTA STRIP ── */}
      <section className="py-12 lg:py-16 px-6 bg-white text-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Need {activeService.shortLabel} built right?
              </h3>
              <p className="text-blue-100 text-sm">
                Get an actionable architecture plan, timeline, and fixed scope
                from our lead team.
              </p>
            </div>
            <button
              onClick={() => onNavigate("contact")}
              className="bg-white hover:bg-neutral-100 text-blue-700 text-xs sm:text-sm font-bold px-7 py-3.5 rounded-full shadow-lg inline-flex items-center gap-2 shrink-0 cursor-pointer transition-colors"
            >
              <span>Consult Our Experts</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ── 5. LIQUID GLASS HELIX ANIMATION (OUTCOMES & DELIVERY PROCESS) ── */}
      <section className="bg-[#11151a] text-white border-t border-white/10">
        <LiquidGlassHelixPlayer
          key={activeService.slug}
          images={helixSlides}
          label={`${activeService.shortLabel} outcomes & delivery`}
          presentation="browse"
          scrollScrub
          autoPlay={false}
          loop
          duration={24}
          side="left"
          wheelNavigation={false}
        />
      </section>

      {/* ── 8. TECH STACK & BOTTLENECKS VS SOLUTIONS (WHITE SECTION) ── */}
      <section className="py-20 lg:py-24 px-6 bg-white text-neutral-900">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Tech Stack Grid */}
          <div className="space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">
                Core stack &amp; tooling
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {activeService.techStack.map((tech) => (
                <div
                  key={tech}
                  className="p-5 rounded-2xl border border-neutral-200 bg-neutral-50 text-center flex flex-col items-center justify-center gap-2 shadow-2xs"
                >
                  <Layers size={18} className="text-blue-600" />
                  <span className="text-xs font-mono font-bold text-neutral-800">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Problems vs With BePrompter: Interactive ASCII Dissolve Comparison */}
          <AsciiDissolveComparison
            key={activeService.slug}
            problemsTitle="Common Bottlenecks"
            solutionsTitle="With BePrompter"
            problems={activeService.problems}
            solutions={activeService.solutions}
          />
        </div>
      </section>

      {/* ── 9. INDUSTRIES DASHED FEATURE GRID (DARK SECTION) ── */}
      <section className="py-20 md:py-28 px-6 bg-[#070B16] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-10">
          <AnimatedContainer className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Industries we work with
            </h2>
            <p className="text-neutral-400 mt-3 text-sm sm:text-base leading-relaxed">
              Domain-tested {activeService.shortLabel.toLowerCase()} architecture tailored to compliance, scale, and conversion speed.
            </p>
          </AnimatedContainer>

          <AnimatedContainer
            delay={0.2}
            className="grid grid-cols-1 divide-x divide-y divide-dashed divide-white/15 border border-dashed border-white/15 sm:grid-cols-2 lg:grid-cols-4"
          >
            {INDUSTRIES.map((industry) => (
              <FeatureCard key={industry.title} feature={industry} />
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* ── 10. WHY CHOOSE BEPROMPTER (WHITE SPLIT SECTION) ── */}
      <section className="py-20 lg:py-24 px-6 bg-white text-neutral-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-neutral-200 aspect-[4/3] shadow-lg">
            <img
              src={activeService.heroImage}
              alt={`Why Choose BePrompter for ${activeService.title}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
              Why teams work with us
            </h2>
            <div className="space-y-3.5">
              {activeService.whyChoose.map((reason) => (
                <div
                  key={reason}
                  className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 flex items-start gap-3"
                >
                  <CheckCircle2
                    size={18}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span className="text-sm text-neutral-800 font-medium">
                    {reason}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. TEXT REVEAL SERVICE FAQS ── */}
      <TextRevealFAQs
        key={activeService.slug}
        title="Common questions"
        subtitle={`Everything teams ask before starting ${activeService.shortLabel}.`}
        items={activeService.faqs}
        onContactClick={() => onNavigate("contact")}
      />

      {/* ── 12. BOTTOM CONSULTATION CTA ── */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white py-20 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            Ready to start your {activeService.shortLabel} project?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto">
            Talk directly with our lead architect for a clear timeline,
            deliverables plan, and growth roadmap.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <motion.button
              onClick={() => onNavigate("contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-blue-700 hover:bg-neutral-100 text-sm font-bold px-8 py-4 rounded-full inline-flex items-center gap-2.5 cursor-pointer shadow-xl"
            >
              <span>Schedule Free Consultation</span>
              <ArrowRight size={15} />
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
