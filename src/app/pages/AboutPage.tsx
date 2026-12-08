import React, { useMemo, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  Code2,
  Database,
  Flame,
  Globe,
  Headphones,
  Instagram,
  MapPin,
  Shield,
  Shuffle,
  Users,
  Zap
} from "lucide-react";
import { Mascot } from "@/app/components/Mascot";
import { Hero } from "@/app/components/ui/hero-1";
import {
  BentoGrid,
  generateBento,
  type BentoVariant
} from "@/app/components/ui/bento-grid";
import { CardDeal, type DealCard } from "@/app/components/ui/card-deal";
import { Card3DSurface } from "@/app/components/ui/card-3d";
import StackingCards, { StackingCardItem } from "@/app/components/ui/stacking-cards";
import { WhiteContactOrbitButton } from "@/app/components/ui/microkit-white-contact-orbit-button";
import { ReadingMorphCard } from "@/app/components/ui/reading-morph-card";
import { AsciiDissolveComparison } from "@/app/components/ui/ascii-dissolve-comparison";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/app/components/ui/accordion";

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
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Centered single-line editorial section heading across AboutPage. */
function SectionHeader({
  title,
  description,
  tone = "light",
  children,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark" | "cobalt";
  children?: React.ReactNode;
}) {
  const titleColor = tone === "light" ? "text-[#0A0F1D]" : "text-white";
  const bodyColor =
    tone === "dark"
      ? "text-neutral-300"
      : tone === "cobalt"
      ? "text-blue-100"
      : "text-neutral-600";

  return (
    <div className="text-center max-w-5xl mx-auto space-y-5">
      <FadeIn className="space-y-4">
        <h2
          className={`text-3xl sm:text-5xl leading-[1.06] tracking-tight ${titleColor}`}
          style={{ fontFamily: SERIF }}
        >
          {title}
        </h2>
        {description && (
          <p className={`text-base leading-relaxed max-w-[56ch] mx-auto ${bodyColor}`}>
            {description}
          </p>
        )}
      </FadeIn>
      {children}
    </div>
  );
}

interface TeamMember {
  id: string;
  initials: string;
  image?: string;
  name: string;
  role: string;
  department: "engineering" | "growth";
  bio: string;
  skills: string[];
}

const LEADERSHIP = [
  {
    id: "shaurya",
    initials: "SP",
    name: "Shaurya Pratap",
    title: "Co-Founder · CEO & CTO",
    image: "/images/shaurya-pratap.jpg",
    bio: "Architected BePrompter's core engineering infrastructure and designed over 15+ production systems spanning beprompter.in, beprompter.services, and BePrompter AI. Documents live builds and company insights on his founder vlog.",
    metrics: [
      { value: "15+", label: "Systems Built" },
      { value: "10K", label: "Peak MAU" },
      { value: "3", label: "Divisions" },
      { value: "CEO & CTO", label: "Engineering" }
    ],
    ctaLabel: "View Work",
    route: "portfolio"
  },
  {
    id: "kavya",
    initials: "KS",
    name: "Kavya Shah",
    title: "Co-Founder · CSO & CFO",
    image: "/images/kavya-shah.jpg",
    bio: "Leads BePrompter's sales strategy, finance, and high-reach marketing operations. Directed and built 50+ AI videos and shorts, scaling BePrompter's organic campaigns to over 20M+ impressions across Reddit communities.",
    metrics: [
      { value: "20M+", label: "Reddit Views" },
      { value: "50+", label: "AI Videos" },
      { value: "CSO & CFO", label: "Growth & Finance" },
      { value: "Sales", label: "Revenue Lead" }
    ],
    ctaLabel: "Consult Team",
    route: "contact"
  }
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ranjeet",
    initials: "RP",
    name: "Ranjeet Prajapati",
    role: "Executive Engineer",
    department: "engineering",
    bio: "Engineers high-converting Shopify storefronts and builds responsive Flutter interface architectures tailored for speed and commerce scale.",
    skills: ["Shopify Architecture", "Flutter Design", "Storefronts"]
  },
  {
    id: "hemaksh",
    initials: "HS",
    name: "Hemaksh Soni",
    role: "App Developer Executive",
    department: "engineering",
    bio: "Specializes in cross-platform mobile engineering across React Native and Flutter paired with scalable backend database management.",
    skills: ["React Native", "Flutter", "Backend DB"]
  },
  {
    id: "priyanshu",
    initials: "PP",
    image: "/images/priyanshu-patel.jpg",
    name: "Priyanshu Patel",
    role: "Sales & Distribution Lead",
    department: "growth",
    bio: "Drives outbound and partner sales execution while expanding BePrompter's owned media and organic distribution channels.",
    skills: ["Sales Execution", "Marketing Ops", "Distribution"]
  },
  {
    id: "himanshu",
    initials: "HT",
    name: "Himanshu Tiwari",
    role: "Executive Sales Rep & Engineer",
    department: "growth",
    bio: "Bridges technical engineering fluency directly into client consultations—scoping actionable web, app, and AI automation roadmaps.",
    skills: ["Technical Sales", "Client Scoping", "Engineering"]
  },
  {
    id: "suraj",
    initials: "SS",
    name: "Suraj Suthar",
    role: "Executive Sales Rep & Engineer",
    department: "growth",
    bio: "Combines hands-on engineering expertise with consultative sales execution to guide clients smoothly from discovery to launch.",
    skills: ["Technical Sales", "Pipeline Growth", "Systems"]
  },
  {
    id: "sanjay",
    initials: "SB",
    name: "Sanjay Bansal",
    role: "Research Executive",
    department: "growth",
    bio: "Conducts deep service and sales market intelligence research across verticals—anchoring positioning and enterprise outreach.",
    skills: ["Service Research", "Sales Intel", "Market Strategy"]
  }
];

const DIVISIONS = [
  {
    id: "be-ai",
    num: "01",
    metric: "10K Peak MAU",
    tag: "AI WORKSPACE & PROMPT NETWORK",
    name: "BePrompter AI & beprompter.in",
    summary:
      "Our flagship AI workspace, prompt marketplace, and creator social platform where teams discover, share, and monetize workflows across ChatGPT, Claude, Gemini, and Midjourney — reaching a peak of 10,000 monthly active users.",
    points: [
      "Prompt marketplace for ChatGPT, Claude, Gemini & Midjourney",
      "Multi-model AI orchestration & persistent Project Brain",
      "Built in-house as proof of our consumer-scale engineering"
    ],
    image: "/assets/beprompter-feed-desktop.webp",
    imageAlt: "BePrompter AI prompt social platform preview",
    actionLabel: "Visit beprompter.in",
    href: "https://www.beprompter.in/",
    route: "portfolio/beprompter-ai"
  },
  {
    id: "be-services",
    num: "02",
    metric: "15+ Core Builds",
    tag: "CLIENT ENGINEERING & GROWTH",
    name: "BePrompter Services",
    summary:
      "Our B2B engineering division building Shopify and custom storefronts, Flutter & React Native mobile applications, Meta CAPI & AI video campaigns, and technical SEO architectures for ambitious companies.",
    points: [
      "Web Development (Shopify, WordPress & Custom Platforms)",
      "Cross-platform iOS & Android Apps + Backend Databases",
      "AI Video Creative, Meta Ads & Technical SEO Optimization"
    ],
    image: "/assets/beprompter-studio-desktop.webp",
    imageAlt: "BePrompter studio software engineering showcase",
    actionLabel: "Explore Service Divisions",
    route: "services"
  },
  {
    id: "be-media",
    num: "03",
    metric: "20M+ Impressions",
    tag: "OWNED MEDIA & DISTRIBUTION",
    name: "Distribution & Media Wing",
    summary:
      "Instead of relying purely on paid ads, BePrompter runs its own content distribution ecosystem spanning animated Instagram AI reels, 50+ AI shorts, our podcast, Shaurya Pratap's founder vlog, and viral Reddit launches.",
    points: [
      "50+ custom AI videos & animated Instagram reels",
      "20M+ organic impressions generated across Reddit",
      "Founder vlogging & podcast conversations building public trust"
    ],
    image: "/assets/social-veer-elegance-grid.webp",
    imageAlt: "BePrompter Instagram and social content distribution grid",
    actionLabel: "View Social Showcase",
    route: "portfolio/social-media-management"
  }
];

const DISTRIBUTION_CHANNELS = [
  {
    id: "instagram",
    num: "01",
    icon: Instagram,
    title: "BePrompter Instagram Animation Channel",
    meta: "50+ AI VIDEOS & REELS · @BEPROMPTER.AI",
    description:
      "Animated visual experiments, creative AI reels, and 50+ custom shorts turning complex systems into sharable motion.",
    action: "Follow @beprompter.ai",
    href: "https://www.instagram.com/beprompter.ai/"
  },
  {
    id: "reddit",
    num: "02",
    icon: Flame,
    title: "Reddit Launch & Community Engine",
    meta: "20M+ IMPRESSIONS · LED BY KAVYA SHAH",
    description:
      "Community-first organic launches and practical product stories that drove over 20 million organic impressions.",
    action: "See BePrompter AI",
    route: "portfolio/beprompter-ai"
  },
  {
    id: "podcast",
    num: "03",
    icon: Headphones,
    title: "The BePrompter Podcast",
    meta: "APPLIED AI, CODE & DISTRIBUTION",
    description:
      "Long-form conversations unpacking AI workflows, production architecture, and real lessons from shipping in the open.",
    action: "Connect with Host",
    route: "contact"
  },
  {
    id: "vlog",
    num: "04",
    icon: Camera,
    title: "Shaurya Pratap Vlogging Channel",
    meta: "15+ PROJECTS DOCUMENTED OPENLY",
    description:
      "Transparent behind-the-scenes founder build logs covering engineering trade-offs, launches, and company milestones.",
    action: "Explore Work",
    route: "portfolio"
  }
];

const ABOUT_FAQS = [
  {
    id: "divisions",
    question: "How do BePrompter's three divisions work together?",
    answer:
      "BePrompter AI & beprompter.in (our 10K MAU AI prompt platform) drives our internal R&D daily; BePrompter Services brings that same engineering speed to client websites, mobile apps, and AI video marketing; and our Distribution Wing validates our marketing frameworks in the real world across Instagram, Reddit (20M+ impressions), podcasts, and founder vlogs."
  },
  {
    id: "team-structure",
    question: "Who works directly on client projects?",
    answer:
      "You work directly with BePrompter's co-founders (Shaurya Pratap for architecture and Kavya Shah for growth/strategy) alongside our executive engineers, mobile app developers, research analyst, and sales engineers — never disconnected outsourced contractors."
  },
  {
    id: "ownership",
    question: "Do we keep 100% ownership of code, apps, and ad accounts?",
    answer:
      "Yes. Every Shopify/web repository, Flutter or React Native app codebase, backend database, Meta pixel, and AI creative asset remains 100% under your legal and technical ownership."
  },
  {
    id: "timeline",
    question: "How quickly does a sprint pod mobilize?",
    answer:
      "After discovery scoping with our research and engineering team, pods kick off within days with weekly staging releases every Friday."
  }
];

const SERIF = "'Playfair Display', Georgia, serif";
const DISPLAY = "'Barlow Condensed', sans-serif";

export function AboutPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [teamFilter, setTeamFilter] = useState<"all" | "engineering" | "growth">("all");
  const [bentoVariant, setBentoVariant] = useState<BentoVariant>("interlock");
  const [bentoSeed, setBentoSeed] = useState(17);

  const distributionChannelsById = useMemo(
    () =>
      Object.fromEntries(DISTRIBUTION_CHANNELS.map((ch) => [ch.id, ch])) as Record<
        string,
        (typeof DISTRIBUTION_CHANNELS)[number]
      >,
    []
  );

  const leftDistributionLayout = useMemo(
    () =>
      generateBento(
        2,
        2,
        bentoSeed,
        DISTRIBUTION_CHANNELS.slice(0, 2).map((ch) => ({ id: ch.id, label: ch.title })),
        "Editorial"
      ),
    [bentoSeed]
  );

  const rightDistributionLayout = useMemo(
    () =>
      generateBento(
        2,
        2,
        bentoSeed + 5,
        DISTRIBUTION_CHANNELS.slice(2, 4).map((ch) => ({ id: ch.id, label: ch.title })),
        "Editorial"
      ),
    [bentoSeed]
  );

  const renderDistributionTile = (tileId: string) => {
    const ch = distributionChannelsById[tileId];
    if (!ch) return null;
    const Icon = ch.icon;
    return (
      <div className="flex flex-col justify-between h-full gap-4 text-[#14171B]">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#14171B]/70 font-semibold">
              {ch.num} · {ch.meta}
            </div>
            <h3
              className="text-lg sm:text-xl text-[#14171B] leading-tight tracking-tight"
              style={{ fontFamily: SERIF }}
            >
              {ch.title}
            </h3>
          </div>
          <div className="w-8 h-8 rounded-xl bg-[#14171B]/10 text-[#14171B] flex items-center justify-center shrink-0">
            <Icon size={16} />
          </div>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#14171B]/15">
          <p className="text-xs sm:text-sm text-[#14171B]/85 leading-relaxed line-clamp-3">
            {ch.description}
          </p>

          {ch.href ? (
            <a
              href={ch.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14171B] hover:opacity-75 transition-opacity !no-underline"
            >
              <span>{ch.action}</span>
              <ArrowUpRight size={13} />
            </a>
          ) : ch.route ? (
            <button
              type="button"
              onClick={() => handleGo(ch.route!)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14171B] hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span>{ch.action}</span>
              <ArrowUpRight size={13} />
            </button>
          ) : null}
        </div>
      </div>
    );
  };

  const visibleTeam = useMemo(() => {
    if (teamFilter === "all") return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.department === teamFilter);
  }, [teamFilter]);

  const teamVisualMeta: Record<string, { accentHex: string; icon: React.ReactNode }> = useMemo(
    () => ({
      ranjeet: { accentHex: "#0B5CFF", icon: <Code2 className="w-4 h-4" /> },
      hemaksh: { accentHex: "#06B6D4", icon: <Database className="w-4 h-4" /> },
      priyanshu: { accentHex: "#6366F1", icon: <Zap className="w-4 h-4" /> },
      himanshu: { accentHex: "#10B981", icon: <Users className="w-4 h-4" /> },
      suraj: { accentHex: "#3B82F6", icon: <Shield className="w-4 h-4" /> },
      sanjay: { accentHex: "#8B5CF6", icon: <Globe className="w-4 h-4" /> },
    }),
    []
  );

  const dealTeamCards: DealCard[] = useMemo(
    () =>
      visibleTeam.map((member) => {
        const visual = teamVisualMeta[member.id] ?? {
          accentHex: "#0B5CFF",
          icon: <Code2 className="w-4 h-4" />,
        };
        return {
          label: `${member.name} — ${member.role}: ${member.bio}`,
          content: (
            <Card3DSurface
              initials={member.initials}
              avatar={member.image}
              icon={visual.icon}
              kicker={member.role}
              title={member.name}
              description={member.bio}
              badges={member.skills}
              accentHex={visual.accentHex}
            />
          ),
        };
      }),
    [visibleTeam, teamVisualMeta]
  );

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
          COVER PAGE: Dark Architectural Centered Hero (Matches Reference)
         ═════════════════════════════════════════════════════════════ */}
      <Hero
        variant="centered"
        theme="dark"
        eyebrow="Beprompter Technology Pvt. Ltd. · CIN U62099GJ2026PTC175198"
        title="Led by builders. Scaled across AI & media."
        subtitle="BePrompter unites our 10K MAU AI platform (beprompter.in), client engineering studio (beprompter.services), and 20M+ impression organic distribution engine under one roof."
        ctaLabel="Get Started"
        ctaHref="#leadership"
        onEyebrowClick={() => {
          document.getElementById("leadership")?.scrollIntoView({ behavior: "smooth" });
        }}
        onCtaClick={() => {
          document.getElementById("leadership")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* ═════════════════════════════════════════════════════════════
          1. LEADERSHIP ("The people who lead the work.")
         ═════════════════════════════════════════════════════════════ */}
      <section
        id="leadership"
        className="bg-[#F4F7FD] border-t border-b border-neutral-200 py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <SectionHeader
            title="The people who lead the work."
            description="Every architecture spec, growth sprint, and distribution release is led directly by BePrompter's two co-founders."
          />

          {/* Two Co-Founder Reading Morph Cards */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP.map((founder, idx) => (
              <FadeIn key={founder.id} delay={idx * 0.1}>
                <ReadingMorphCard
                  title={founder.name}
                  subtitle={founder.title}
                  imageSrc={founder.image}
                  imageAlt={`${founder.name} — ${founder.title}`}
                  bio={founder.bio}
                  metrics={founder.metrics}
                  collapsedCtaLabel="Founder Story"
                  expandedCtaLabel={founder.ctaLabel}
                  onAction={() => handleGo(founder.route)}
                />
              </FadeIn>
            ))}
          </div>

          {/* Action Footer Links */}
          <div className="max-w-5xl mx-auto pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleGo("portfolio")}
              className="bg-[#0A0F1D] hover:bg-[#0B5CFF] text-white text-xs font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Explore 15+ Shipped Portfolio</span>
              <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => handleGo("contact")}
              className="bg-white hover:bg-neutral-50 border border-neutral-300 text-[#0A0F1D] text-xs font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Schedule Strategy Call</span>
              <ArrowRight size={14} />
            </button>
            <a
              href="https://www.beprompter.in/"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono text-neutral-600 hover:text-[#0B5CFF] inline-flex items-center gap-1 transition-colors px-3 py-2"
            >
              <span>beprompter.in</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          3. CORE TEAM ("Meet the core team." — CardDeal Animation + Card3D Design)
         ═════════════════════════════════════════════════════════════ */}
      <section className="bg-white pt-20 lg:pt-24">
        <div className="max-w-7xl mx-auto px-6 pb-6">
          <SectionHeader
            title="Meet the core team."
            description="The engineers, mobile specialists, researchers, and technical sales operators executing every sprint in-house. Scroll down to deal each member onto the stage."
          >
            {/* Centered Filter Pills */}
            <div
              role="group"
              aria-label="Filter team"
              className="inline-flex flex-wrap items-center justify-center gap-2 p-1 rounded-full bg-[#F4F7FD] border border-neutral-200 w-fit mx-auto"
            >
              {[
                { id: "all", label: "All Team (06)" },
                { id: "engineering", label: "Engineering & Apps" },
                { id: "growth", label: "Sales, Research & Distribution" }
              ].map((tab) => {
                const active = teamFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTeamFilter(tab.id as "all" | "engineering" | "growth")}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#0A0F1D] text-white"
                        : "text-neutral-600 hover:text-[#0A0F1D]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </SectionHeader>
        </div>

        {/* Scroll-Driven CardDeal Animation Stage with Card3D Visual Faces */}
        <CardDeal
          cards={dealTeamCards}
          columns={visibleTeam.length <= 2 || visibleTeam.length === 4 ? 2 : 3}
          aspect={0.78}
          radius={22}
          length={visibleTeam.length <= 2 ? 3.0 : 4.2}
          tint="#0B5CFF"
          tintInk="#ffffff"
          curl={76}
          headroom={0.18}
          footroom={0.08}
          className="border-b border-neutral-200"
        >
          {/* Liquid Glass Refracting Stage Backdrop */}
          <div
            className="absolute inset-0 bg-white"
            style={{
              backgroundImage:
                "radial-gradient(48% 44% at 20% 28%, rgba(11,92,255,0.14), transparent 72%), radial-gradient(46% 46% at 80% 34%, rgba(99,102,241,0.14), transparent 72%), radial-gradient(50% 44% at 50% 78%, rgba(14,165,233,0.12), transparent 72%)",
            }}
          />

          {/* Intro Display Title (fast GPU opacity + translateY) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 pb-[4svh] text-center text-[#0A0F1D]">
            <div
              className="max-w-5xl space-y-3"
              style={{
                opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
                transform: "translate3d(0, calc(clamp(0, var(--p) - 0.01, 0.1) * -28svh), 0)",
              }}
            >
              <h3
                className="text-4xl sm:text-6xl leading-[1.05] tracking-tight text-[#0A0F1D]"
                style={{ fontFamily: SERIF }}
              >
                The people shipping{" "}
                <em className="text-[#0B5CFF] italic font-normal">
                  every sprint.
                </em>
              </h3>
              <p className="text-sm sm:text-base text-neutral-500 pt-1">
                Scroll gently to deal the roster across engineering, apps &amp; growth.
              </p>
            </div>
          </div>
        </CardDeal>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          4. STORY & 3 DIVISIONS ("One studio, three divisions.")
         ═════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-neutral-200 py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
          <SectionHeader
            title="One studio, three divisions."
            description="What began as crafting custom commerce systems evolved into an integrated ecosystem spanning consumer AI (beprompter.in), enterprise development (beprompter.services), and owned media distribution."
          />

          {/* Stacking Cards for the 3 Core Divisions */}
          <StackingCards
            totalCards={DIVISIONS.length}
            scaleMultiplier={0.04}
            className="relative flex flex-col gap-6 sm:gap-12 pb-6 lg:pb-36"
          >
            {DIVISIONS.map((div, idx) => {
              const isDark = idx === 2;
              const surfaceClass =
                idx === 0
                  ? "bg-white border-neutral-200 text-[#0A0F1D]"
                  : idx === 1
                  ? "bg-[#F4F7FD] border-blue-200/80 text-[#0A0F1D]"
                  : "bg-[#0A0F1D] border-white/15 text-white";

              return (
                <StackingCardItem
                  key={div.id}
                  index={idx}
                  topPosition={`calc(5.75rem + ${idx * 1.1}rem)`}
                  className="min-h-0 lg:min-h-[500px]"
                >
                  <div
                    className={`rounded-3xl border p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-18px_rgba(10,15,29,0.16)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center ${surfaceClass}`}
                  >
                    <div
                      className={`lg:col-span-6 rounded-2xl overflow-hidden border aspect-[16/10] ${
                        isDark
                          ? "border-white/15 bg-white/5"
                          : "border-neutral-200 bg-neutral-100"
                      }`}
                    >
                      <img
                        src={div.image}
                        alt={div.imageAlt}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                          className={`inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] font-semibold ${
                            isDark ? "text-blue-400" : "text-[#0B5CFF]"
                          }`}
                        >
                          <span>
                            {div.num} · {div.tag}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border ${
                            isDark
                              ? "border-white/15 bg-white/10 text-blue-200"
                              : "border-neutral-200 bg-white text-neutral-700"
                          }`}
                        >
                          {div.metric}
                        </span>
                      </div>

                      <h3
                        className={`text-3xl sm:text-4xl tracking-tight ${
                          isDark ? "text-white" : "text-[#0A0F1D]"
                        }`}
                        style={{ fontFamily: SERIF }}
                      >
                        {div.name}
                      </h3>

                      <p
                        className={`text-sm sm:text-base leading-relaxed ${
                          isDark ? "text-neutral-300" : "text-neutral-600"
                        }`}
                      >
                        {div.summary}
                      </p>

                      <ul className="space-y-2 pt-1">
                        {div.points.map((pt, i) => (
                          <li
                            key={pt}
                            className={`flex items-start gap-3 text-sm font-medium ${
                              isDark ? "text-neutral-200" : "text-neutral-800"
                            }`}
                          >
                            <span
                              className={`font-mono text-xs mt-0.5 ${
                                isDark ? "text-blue-400" : "text-[#0B5CFF]"
                              }`}
                            >
                              0{i + 1}
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => handleGo(div.route)}
                          className="inline-flex items-center gap-2 bg-[#0B5CFF] hover:bg-blue-700 text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
                        >
                          <span>{div.actionLabel}</span>
                          <ArrowUpRight size={14} />
                        </button>
                        {div.href && (
                          <a
                            href={div.href}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-2 border text-xs font-semibold px-6 py-3 rounded-full transition-colors ${
                              isDark
                                ? "border-white/25 hover:border-white text-white"
                                : "border-neutral-300 hover:border-neutral-900 text-neutral-800"
                            }`}
                          >
                            <span>Open Live Site</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </StackingCardItem>
              );
            })}
          </StackingCards>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          5. DISTRIBUTION ("The story doesn't end at launch.")
         ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#070B16] text-white py-20 lg:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Centered Section Headline & Controls */}
          <SectionHeader
            tone="dark"
            title="The story doesn't end at launch."
            description="From animated AI videos on Instagram and 20M+ Reddit impressions to our BePrompter podcast and Shaurya Pratap's vlogging channel — distribution lives at the center of our company."
          >
            {/* Centered Bento Mode Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {(["interlock", "classic"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={bentoVariant === option}
                  onClick={() => setBentoVariant(option)}
                  className={`rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer border ${
                    bentoVariant === option
                      ? "bg-[#0B5CFF] border-[#0B5CFF] text-white font-semibold"
                      : "bg-white/[0.06] border-white/15 text-neutral-300 hover:text-white hover:bg-white/[0.12]"
                  }`}
                >
                  {option}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setBentoSeed((s) => s + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-neutral-200 hover:bg-white/[0.12] hover:text-white transition-colors cursor-pointer"
              >
                <Shuffle size={12} />
                <span>New layout</span>
              </button>
            </div>
          </SectionHeader>

          {/* Symmetrical Ring: Left BentoGrid · Center Full Avi · Right BentoGrid */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px_minmax(0,1fr)] gap-8 lg:gap-8 items-center">
            <BentoGrid
              layout={leftDistributionLayout}
              variant={bentoVariant}
              colorOffset={0}
              className="min-h-[450px]"
              style={{ "--v-canvas": "#070B16" } as React.CSSProperties}
              renderTile={(tile) => renderDistributionTile(tile.id)}
            />

            {/* Full-Body Avi Avatar in the Center */}
            <div className="flex justify-center order-first lg:order-none">
              <Mascot
                variant="creator"
                glow="blue"
                float
                delay={0.15}
                className="w-[180px] sm:w-[210px] lg:w-[225px]"
                imgClassName="w-full h-auto"
              />
            </div>

            <BentoGrid
              layout={rightDistributionLayout}
              variant={bentoVariant}
              colorOffset={2}
              className="min-h-[450px]"
              style={{ "--v-canvas": "#070B16" } as React.CSSProperties}
              renderTile={(tile) => renderDistributionTile(tile.id)}
            />
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          6. COMPARISON ("Many vendors. Or one team.") + CORPORATE REGISTRY
         ═════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-neutral-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="space-y-10">
            <SectionHeader
              title="Many vendors. Or one team."
              description="Replace disconnected contractors and slow agencies with one aligned unit of engineers, researchers, and distribution operators."
            />

            <AsciiDissolveComparison
              problemsTitle="Fragmented Vendors"
              solutionsTitle="The BePrompter Team"
              problems={[
                "Separate freelancers for Shopify, Flutter/React Native apps, paid ads, and technical research.",
                "Slow handoffs with zero alignment between sales positioning and what engineers ship.",
                "Agencies chasing impressions without building real software or organic distribution proof."
              ]}
              solutions={[
                "Founders who have engineered 15+ systems and driven 20M+ organic impressions.",
                "Sales engineers, research analysts, Shopify/Flutter developers, and backend pros synced in one sprint.",
                "Full code and ad-account ownership backed by lessons from running a 10K MAU AI platform."
              ]}
            />
          </div>

          {/* Clean Corporate Registry Row (Beprompter Technology Pvt. Ltd.) */}
          <div className="rounded-3xl bg-[#F4F7FD] border border-neutral-200 p-7 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-neutral-200">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#0B5CFF] font-semibold">
                <Building2 size={14} />
                <span>Registered Corporate Profile · Beprompter Technology Private Limited</span>
              </div>
              <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full self-start md:self-auto">
                Active · Incorporated Mar 18, 2026
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
              <div>
                <div className="font-mono uppercase text-neutral-400">CIN &amp; Registrar</div>
                <div className="font-mono font-semibold text-[#0A0F1D] mt-1">
                  U62099GJ2026PTC175198
                </div>
                <div className="text-neutral-500 mt-0.5">Reg. 175198 · RoC-Ahmedabad</div>
              </div>
              <div>
                <div className="font-mono uppercase text-neutral-400">Capital &amp; Status</div>
                <div className="font-semibold text-[#0A0F1D] mt-1">
                  Authorized &amp; Paid-Up: ₹1,00,000
                </div>
                <div className="text-neutral-500 mt-0.5">Non-Govt Private Limited</div>
              </div>
              <div>
                <div className="font-mono uppercase text-neutral-400">Board of Directors</div>
                <div className="font-semibold text-[#0A0F1D] mt-1">
                  Shauryapratap Pramodkumar
                </div>
                <div className="font-semibold text-[#0A0F1D]">Kavya Vimalkumar Shah</div>
              </div>
              <div>
                <div className="font-mono uppercase text-neutral-400 inline-flex items-center gap-1">
                  <MapPin size={11} className="text-[#0B5CFF]" />
                  <span>Registered Office</span>
                </div>
                <div className="font-semibold text-[#0A0F1D] mt-1">
                  Kalupur Chakla, Ahmedabad
                </div>
                <div className="text-neutral-500 mt-0.5">
                  Shop 7, S.F. 3410/3411, B/h. Shethiya Bldg, GJ 380001
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          7. LIGHT EDITORIAL FAQS ("Working with us.")
         ═════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <SectionHeader
            title="Working with us."
            description="Direct answers on team access, code ownership, and sprint execution."
          />

          <div className="max-w-3xl mx-auto">
            <Accordion
              type="single"
              collapsible
              defaultValue={ABOUT_FAQS[0].id}
              className="w-full divide-y divide-neutral-200 border-t border-b border-neutral-200"
            >
              {ABOUT_FAQS.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="border-none py-1">
                  <AccordionTrigger className="text-left text-base sm:text-lg font-medium text-[#0A0F1D] hover:no-underline py-4 cursor-pointer">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-neutral-600 text-sm sm:text-base leading-relaxed pb-5">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          8. BLACK CLOSING BANNER ("Let's build & distribute your next release.")
         ═════════════════════════════════════════════════════════════ */}
      <section className="bg-black text-white py-20 lg:py-24 border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            tone="dark"
            title="Let's build & distribute your next release."
            description="Whether you need a Shopify storefront, Flutter or React Native mobile app, AI shorts & Meta ads, or research-led outbound systems — talk directly with our founders and engineering leads."
          >
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <WhiteContactOrbitButton
                label="Contact Us"
                onClick={() => handleGo("contact")}
              />
              <button
                type="button"
                onClick={() => handleGo("portfolio")}
                className="h-[50px] bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold px-7 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Explore Full Portfolio</span>
                <Code2 size={15} />
              </button>
            </div>
          </SectionHeader>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
