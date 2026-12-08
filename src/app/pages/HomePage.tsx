import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Zap,
  MessageSquare,
  Database,
  Cpu,
  Monitor,
  Shield,
  ShieldCheck,
  TrendingUp,
  Lock,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Globe,
  Building2,
  PhoneCall,
  Activity,
  Server,
  FileCode2,
  Search,
  HelpCircle,
  Clock,
  Award,
  BarChart3,
  Quote,
  ShieldAlert,
  Sliders,
  Send,
  Users
} from "lucide-react";

import { CoreTechnologyServicesSection } from "@/app/components/CoreTechnologyServicesSection";
import { InnovationPortfolioSection } from "@/app/components/InnovationPortfolioSection";
import { HaloRingHero } from "@/app/components/ui/halo-ring-hero";
import TestimonialMarquee from "@/app/components/ui/marquee-01";
import {
  AnimatedContainer,
  FeatureCard,
  type FeatureType
} from "@/app/components/ui/grid-feature-cards";
import TextRevealFAQs from "@/app/components/ui/text-reveal-faqs";
import { Elias, type EliasBook } from "@/app/components/ui/elias-author-hero";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// Fade in animation wrapper
function FadeIn({
  children,
  delay = 0,
  className = ""
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const heroBooks: EliasBook[] = [
    {
      label: "Division 01",
      title: "Web Development & Stores",
      page: "services/web-development",
      coverLines: ["Web", "Systems"],
      topics: ["Shopify", "React", "APIs"],
      art: "lamp",
      colors: { cover: "#e6eefc", type: "#0a0f1d", spine: "#0b5cff" },
      chapter: "Architecture 01",
      chapterTitle: "Built to convert fast",
      text: "Custom Next.js frontends, Shopify storefronts, and zero-friction checkout engines wired straight into your ERP and payments."
    },
    {
      label: "Division 02",
      title: "App Development",
      page: "services/app-development",
      coverLines: ["Mobile", "Apps"],
      topics: ["iOS", "Android", "Realtime"],
      art: "path",
      colors: { cover: "#eae7fb", type: "#16143b", spine: "#4f46e5" },
      chapter: "Architecture 02",
      chapterTitle: "Smooth on every device",
      text: "Production iOS and Android apps with sub-100ms sync, push retention flows, and clean offline-first engineering."
    },
    {
      label: "Division 03",
      title: "Marketing & AI Video",
      page: "services/marketing-and-ai-video",
      coverLines: ["Growth", "& AI"],
      topics: ["Meta Ads", "AI Reels", "CRO"],
      art: "sunrise",
      colors: { cover: "#fae8df", type: "#1f120e", spine: "#ea580c" },
      chapter: "Architecture 03",
      chapterTitle: "Creative at scale",
      text: "AI-produced ad hooks, Meta & Google conversion campaigns, and server-side CAPI tracking built for predictable ROAS."
    },
    {
      label: "Division 04",
      title: "Technical & AI SEO",
      page: "services/seo-services",
      coverLines: ["Search", "Engine"],
      topics: ["Schema", "GEO", "Speed"],
      art: "days",
      colors: { cover: "#e0f2fe", type: "#0a1c2e", spine: "#0284c7" },
      chapter: "Architecture 04",
      chapterTitle: "Own every search",
      text: "Clean SSR indexing, Core Web Vitals tuning, and structured schema so both Google and AI search engines recommend you first."
    }
  ];


  // ══════════════════════════════════════════════════════════
  // SECTION 5: High-level Company Metrics
  // ══════════════════════════════════════════════════════════
  const COMPANY_METRICS = [
    { value: "2025", label: "Founded & Established", sub: "Established in 2025" },
    { value: "1,700+", label: "Specialists & AI Architects", sub: "Global engineering talent" },
    { value: "3,000+", label: "Delivered Enterprise Solutions", sub: "Web, Cloud & Autonomous Mobile" },
    { value: "150+", label: "Production AI & Multi-Agent Deployments", sub: "Enterprise scale" },
    { value: "35+", label: "Global Industry Domains Served", sub: "Cross-sector expertise" },
    { value: "99.98%", label: "Uptime & Execution SLA", sub: "Mission-critical reliability" }
  ];

  const CLIENT_LOGOS = [
    "Google", "BCG", "American Express", "Domino's", "PVR", "Yum! Brands", "KFC", "Adidas", "IKEA", "Honda"
  ];

  const WHY_BETTER_FEATURES: FeatureType[] = [
    {
      title: "Four divisions, one team",
      icon: Layers,
      description:
        "Websites, mobile apps, Meta/AI video ads, and SEO share one engineering lead—never four disconnected agencies blaming each other."
    },
    {
      title: "Speed built into every commit",
      icon: Zap,
      description:
        "Sub-1.5s headless stores and 60fps native apps without 40 heavy plugins or bloated page builders slowing checkout."
    },
    {
      title: "100% code & account ownership",
      icon: Lock,
      description:
        "You own your Git repositories, Shopify/cloud servers, ad accounts, and CAPI containers from day one with zero lock-in."
    },
    {
      title: "Attribution & growth wired in",
      icon: TrendingUp,
      description:
        "Every build ships ready for server-side Meta CAPI, GA4 revenue tracking, and structured schema rather than tacked on later."
    },
    {
      title: "Weekly shippable milestones",
      icon: Clock,
      description:
        "Live staging previews, fixed delivery timelines, and direct Slack or WhatsApp communication instead of opaque monthly retainers."
    },
    {
      title: "Hardened production reliability",
      icon: ShieldCheck,
      description:
        "Type-safe React, strict automated QA, edge caching, and active post-launch monitoring tuned for flash-sale traffic spikes."
    }
  ];

  const HOME_FAQS = [
    {
      id: "one-team",
      question: "How does working with BePrompter differ from hiring separate agencies?",
      answer:
        "Most brands lose months coordinating a storefront developer, an app contractor, an ad buyer, and an SEO consultant who work in silos. At BePrompter, all four divisions plan from the same roadmap—so your checkout speed, tracking events, AI creatives, and search architecture reinforce each other."
    },
    {
      id: "timeline",
      question: "How fast can we launch a website, mobile app, or growth campaign?",
      answer:
        "Most Shopify Plus, WordPress, and custom web builds ship their first production milestone in 2 to 5 weeks. Mobile apps take 4 to 8 weeks, while Meta ad creatives and server-side CAPI tracking go live inside 7 days."
    },
    {
      id: "ownership",
      question: "Do we keep full ownership of our source code and ad accounts?",
      answer:
        "Yes—100%. Every repository, Figma file, cloud infrastructure account, Meta Pixel, and CAPI container lives under your organization's ownership with clean handoff documentation."
    },
    {
      id: "integrations",
      question: "Can you integrate our store with ERP, couriers, and CRM workflows?",
      answer:
        "Yes. We build direct idempotent bridges between Shopify/WordPress, Razorpay or Stripe, Shiprocket, Zoho/HubSpot CRMs, and automated WhatsApp order updates so zero manual spreadsheet work remains."
    },
    {
      id: "engagement",
      question: "How are projects scoped and priced?",
      answer:
        "Every engagement starts with a clear fixed-scope technical & growth plan covering deliverables, weekly sprint milestones, and exact timeline before any code starts."
    }
  ];



  return (
    <div className="bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white min-h-screen overflow-x-clip font-sans">

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION: Liquid Editorial Showcase with Centered Avi
      ───────────────────────────────────────────────────────────── */}
      <Elias
        hideNavbar
        showSplash={false}
        centerPortrait
        onNavigate={onNavigate}
        name={{ first: "DIGITAL", last: "SOLUTIONS" }}
        nameScale={{ first: 245, last: 158 }}
        intro={{
          roles: ["Web", "Apps", "AI Ads", "SEO"],
          headline: ["We engineer sites,", "apps & growth stacks", "built to scale"],
          description:
            "A founder shouldn't manage four agencies. BePrompter connects your website, app, ads, and SEO under one senior team."
        }}
        primaryCta={{ label: "Explore services", page: "services" }}
        portrait={{
          src: "/images/mascot/businessman.png",
          alt: "Avi — BePrompter Digital Architect",
          width: 339,
          height: 934
        }}
        books={heroBooks}
        bookCard={{
          href: "#services",
          open: "Open playbook",
          close: "Next service division",
          folio: "BP"
        }}
        letter={{
          eyebrow: "Delivery brief",
          greeting: "Dear founder,",
          stamp: "BEPROMPTER",
          postmark: "SPRINT 01",
          seal: "BP",
          sealing: "Sealing brief",
          counter: "Brief",
          messages: [
            "Clean code, server tracking, and fast checkouts belong in one sprint cycle — not split across five disconnected freelancers.",
            "Every storefront, mobile app, and campaign we ship ships with full repo ownership, transparent milestones, and measurable SLA.",
            "Show us your bottleneck today. We will wire the web stack, automate your CRM ops, and launch your growth engine in weeks."
          ]
        }}
        socialLinks={[
          { label: "Services", href: "#services", page: "services" },
          { label: "Portfolio", href: "#portfolio", page: "portfolio" },
          { label: "Contact", href: "#contact", page: "contact" }
        ]}
      />

      {/* Enterprise Client Logos Ribbon */}
      <div className="relative z-10 w-full border-t border-b border-neutral-200 bg-white/90 backdrop-blur-md py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <span className="text-xs font-medium text-neutral-500 whitespace-nowrap">
            Trusted by enterprise leaders:
          </span>
          <div className="flex items-center flex-wrap justify-center gap-4 sm:gap-10 text-neutral-500 text-xs font-medium">
            {CLIENT_LOGOS.slice(0, 7).map((logo, idx) => (
              <span
                key={idx}
                className="hover:text-neutral-950 transition-colors duration-150 cursor-default select-none"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CORE TECHNOLOGY SERVICES (Screenshot 2: 4 Tall Columns)
      ───────────────────────────────────────────────────────────── */}
      <CoreTechnologyServicesSection onNavigate={onNavigate} />

      {/* ─────────────────────────────────────────────────────────────
          4. CASE STUDIES & INNOVATION PORTFOLIO (Screenshot 1: 3D Deck)
      ───────────────────────────────────────────────────────────── */}
      <InnovationPortfolioSection onNavigate={onNavigate} />

      {/* ─────────────────────────────────────────────────────────────
          5. COMPANY METRICS & KEY HIGHLIGHTS
      ───────────────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-28 bg-neutral-50 border-t border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <h2
              className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Engineering Scale &amp; Impact
            </h2>
            <p className="text-neutral-600 text-sm font-sans mt-2">
              Over a decade of delivering transformative technology platforms for Fortune 500s and disruptive ventures.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-6">
            {COMPANY_METRICS.map((m, i) => (
              <FadeIn key={m.label} delay={i * 0.06}>
                <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-6 text-center shadow-xs hover:shadow-md transition-shadow h-full flex flex-col justify-between">
                  <span
                    className="text-2xl sm:text-4xl font-black text-neutral-900 tracking-tight block mb-2"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {m.value}
                  </span>
                  <div>
                    <span className="text-xs font-semibold text-neutral-900 block mb-1">
                      {m.label}
                    </span>
                    <span className="text-[11px] text-neutral-500 font-sans block leading-tight">
                      {m.sub}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. CLIENT TESTIMONIALS MARQUEE & SOCIAL PROOF
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 lg:py-28 bg-white text-neutral-900 relative border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-950 tracking-tight mb-3">
              Trusted by founders &amp; engineering leads
            </h2>
            <p className="text-neutral-500 text-sm sm:text-base font-sans">
              Direct feedback from teams we ship storefronts, apps, and growth systems with.
            </p>
          </div>

          <div className="mb-16">
            <TestimonialMarquee />
          </div>

          {/* Enterprise Client Logo Marquee */}
          <div className="pt-8 border-t border-neutral-100 text-center">
            <p className="text-xs text-neutral-400 mb-8 font-medium">
              Trusted by global brands and high-scale enterprises
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-75">
              {CLIENT_LOGOS.map((brand) => (
                <span
                  key={brand}
                  className="text-lg sm:text-xl font-bold tracking-tight text-neutral-400 hover:text-neutral-900 transition-colors cursor-default select-none"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. WHY BEPROMPTER IS BETTER
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 bg-[#070B16] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <AnimatedContainer className="max-w-2xl">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                Why BePrompter is better
              </h2>
              <p className="text-neutral-400 mt-3 text-sm sm:text-base leading-relaxed">
                Clean engineering and paid acquisition built as one system—eliminating the agency delays, plugin bloat, and broken tracking that stall growth.
              </p>
            </AnimatedContainer>

            <button
              type="button"
              onClick={() => {
                onNavigate("contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white text-neutral-950 hover:bg-neutral-200 px-6 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 self-start md:self-auto"
            >
              <span>Book a strategy call</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          <AnimatedContainer
            delay={0.15}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-x divide-dashed divide-white/15 border border-dashed border-white/15"
          >
            {WHY_BETTER_FEATURES.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. 3D HALO RING SHOWCASE (WebGL Card Ring & Studio Dive)
      ───────────────────────────────────────────────────────────── */}
      <section className="border-t border-white/10 bg-white">
        <HaloRingHero onNavigate={onNavigate} />
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. HOMEPAGE FAQS
      ───────────────────────────────────────────────────────────── */}
      <TextRevealFAQs
        title="Common questions"
        subtitle="Everything teams ask before launching a web, app, ad, or SEO build with BePrompter."
        items={HOME_FAQS}
        onContactClick={() => {
          onNavigate("contact");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="bg-[#070A10]"
      />

    </div>
  );
}

