import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Camera,
  Code2,
  Cpu,
  Film,
  Flame,
  Globe,
  Headphones,
  Instagram,
  Layers,
  Megaphone,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users
} from "lucide-react";
import { Mascot } from "@/app/components/Mascot";
import { Hero } from "@/app/components/ui/hero-1";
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

interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  department: "engineering" | "growth";
  bio: string;
  skills: string[];
  accentBg: string;
  accentText: string;
}

const LEADERSHIP = [
  {
    id: "shaurya",
    initials: "SP",
    name: "Shaurya Pratap",
    title: "Co-Founder · CEO & CTO",
    badge: "Engineering & Systems Architect",
    bio: "Architected BePrompter's core engineering infrastructure and designed over 15+ production systems spanning beprompter.in, beprompter.services, and BePrompter AI. Documents live engineering builds, product launches, and company insights on his founder vlogging channel.",
    stats: [
      { value: "15+", label: "Projects Designed & Shipped" },
      { value: "10K", label: "Peak MAU · beprompter.in" }
    ],
    highlights: [
      "Core Architecture · beprompter.in & beprompter.services",
      "BePrompter AI Multi-Model Platform",
      "Founder Vlogging Channel & Live Build Logs"
    ],
    featuredImage: "/images/mascot/creator.png"
  },
  {
    id: "kavya",
    initials: "KS",
    name: "Kavya Shah",
    title: "Co-Founder · CSO & CFO",
    badge: "Sales, Marketing & AI Media Lead",
    bio: "Leads BePrompter's overall sales strategy, finance, and high-reach marketing operations. Directed and built 50+ AI videos and shorts, scaling BePrompter's organic campaigns to over 20M+ impressions across Reddit communities.",
    stats: [
      { value: "20M+", label: "Reddit Impressions Led" },
      { value: "50+", label: "AI Videos & Shorts Built" }
    ],
    highlights: [
      "Sales & Marketing Leadership Across BePrompter",
      "20M+ Impressions Organic Reddit Distribution",
      "50+ High-Impact AI Videos & Animation Shorts"
    ],
    featuredImage: "/images/mascot/businessman.png"
  }
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ranjeet",
    initials: "RP",
    name: "Ranjeet Prajapati",
    role: "Executive Engineer",
    department: "engineering",
    bio: "Engineers high-converting Shopify storefronts and builds responsive Flutter interface architectures tailored for speed and clean commerce experiences.",
    skills: ["Shopify Architecture", "Flutter Design", "Frontend Systems"],
    accentBg: "bg-blue-50 text-[#0B5CFF]",
    accentText: "text-[#0B5CFF]"
  },
  {
    id: "hemaksh",
    initials: "HS",
    name: "Hemaksh Soni",
    role: "App Developer Executive",
    department: "engineering",
    bio: "Specializes in cross-platform mobile engineering across React Native and Flutter paired with scalable backend database architecture and API management.",
    skills: ["React Native", "Flutter", "Backend DB Management"],
    accentBg: "bg-indigo-50 text-indigo-700",
    accentText: "text-indigo-700"
  },
  {
    id: "priyanshu",
    initials: "PP",
    name: "Priyanshu Patel",
    role: "Sales & Distribution Lead",
    department: "growth",
    bio: "Drives outbound and partner sales execution while expanding BePrompter's owned media and organic distribution channels across target markets.",
    skills: ["Sales Execution", "Marketing Ops", "Distribution Channels"],
    accentBg: "bg-emerald-50 text-emerald-700",
    accentText: "text-emerald-700"
  },
  {
    id: "himanshu",
    initials: "HT",
    name: "Himanshu Tiwari",
    role: "Executive Sales Rep & Engineer",
    department: "growth",
    bio: "Bridges technical engineering knowledge directly into client consultations—helping founders scope actionable web, app, and AI automation plans.",
    skills: ["Technical Sales", "Client Scoping", "Solution Engineering"],
    accentBg: "bg-sky-50 text-sky-700",
    accentText: "text-sky-700"
  },
  {
    id: "suraj",
    initials: "SS",
    name: "Suraj Suthar",
    role: "Executive Sales Rep & Engineer",
    department: "growth",
    bio: "Combines hands-on engineering fluency with consultative sales execution to guide clients smoothly from architecture discovery to live launch.",
    skills: ["Technical Sales", "Pipeline Conversion", "Systems Engineering"],
    accentBg: "bg-amber-50 text-amber-800",
    accentText: "text-amber-700"
  },
  {
    id: "sanjay",
    initials: "SB",
    name: "Sanjay Bansal",
    role: "Research Executive",
    department: "growth",
    bio: "Provides critical service and sales market research across verticals—equipping the sales and leadership teams with precise, high-converting intelligence.",
    skills: ["Market Research", "Sales Intelligence", "Service Strategy"],
    accentBg: "bg-violet-50 text-violet-700",
    accentText: "text-violet-700"
  }
];

const DIVISIONS = [
  {
    id: "be-ai",
    num: "01",
    tag: "AI WORKSPACE & PROMPT NETWORK",
    name: "BePrompter AI & beprompter.in",
    metric: "10K Peak MAU",
    summary:
      "Our flagship AI workspace and prompt social media platform where creators discover prompts, collaborate with Project Brain persistent memory, and publish workflows — reaching a peak of 10,000 monthly active users.",
    points: [
      "Prompt social media feed & creator discovery community",
      "Multi-model AI orchestration & persistent Project Brain",
      "Built in-house as proof of our own consumer-scale engineering"
    ],
    image: "/assets/beprompter-feed-desktop.webp",
    imageAlt: "BePrompter AI prompt social platform interface",
    actionLabel: "Visit beprompter.in",
    href: "https://www.beprompter.in/",
    route: "portfolio/beprompter-ai"
  },
  {
    id: "be-services",
    num: "02",
    tag: "CLIENT ENGINEERING & GROWTH STUDIO",
    name: "BePrompter Services",
    metric: "15+ Core Builds",
    summary:
      "Our B2B execution arm engineering Shopify and custom storefronts, Flutter & React Native mobile applications, Meta CAPI & AI video campaigns, and technical SEO architectures for ambitious brands.",
    points: [
      "Web Development (Shopify, WooCommerce & Custom Stacks)",
      "Cross-platform iOS & Android Apps + Backend Databases",
      "AI Video Creative, Meta Ads & Technical SEO Growth"
    ],
    image: "/assets/beprompter-studio-desktop.webp",
    imageAlt: "BePrompter studio engineering showcase",
    actionLabel: "Explore Service Divisions",
    route: "services"
  },
  {
    id: "be-media",
    num: "03",
    tag: "OWNED MEDIA & ORGANIC ENGINE",
    name: "Distribution & Media Wing",
    metric: "20M+ Impressions",
    summary:
      "We do not rely solely on cold outreach — BePrompter runs its own content distribution ecosystem spanning Instagram animations, AI short films, our podcast, Shaurya Pratap's founder vlog, and viral Reddit launches.",
    points: [
      "50+ custom AI videos & animated Instagram reels",
      "20M+ impressions generated organically across Reddit",
      "Founder vlogging & podcast conversations building trust in public"
    ],
    image: "/assets/social-veer-elegance-grid.webp",
    imageAlt: "BePrompter Instagram & content distribution showcase",
    actionLabel: "View Social Showcase",
    route: "portfolio/social-media-management"
  }
];

const DISTRIBUTION_CHANNELS = [
  {
    id: "instagram",
    icon: Instagram,
    eyebrow: "Animation & AI Reels",
    title: "BePrompter Instagram Channel",
    stat: "50+ AI Videos",
    description:
      "Animated storytelling, visual experiments, and 50+ custom AI shorts showcasing what modern creative engineering looks like.",
    cta: "Follow @beprompter.ai",
    href: "https://www.instagram.com/beprompter.ai/"
  },
  {
    id: "reddit",
    icon: Flame,
    eyebrow: "Organic Viral Distribution",
    title: "Reddit Launch Engine",
    stat: "20M+ Impressions",
    description:
      "Deep community-led launches and product breakdowns spearheaded by Kavya Shah, earning over 20 million organic impressions.",
    cta: "See BePrompter AI",
    route: "portfolio/beprompter-ai"
  },
  {
    id: "podcast",
    icon: Headphones,
    eyebrow: "Long-Form Conversations",
    title: "The BePrompter Podcast",
    stat: "Engineering & Growth",
    description:
      "Candid episodes unpacking AI workflows, software architecture, growth experiments, and building digital products that convert.",
    cta: "Connect with Host",
    route: "contact"
  },
  {
    id: "vlog",
    icon: Camera,
    eyebrow: "Founder Build Logs",
    title: "Shaurya Pratap Vlogging Channel",
    stat: "15+ Projects Documented",
    description:
      "Unfiltered behind-the-scenes vlogs from our CEO & CTO covering architecture decisions, live product coding, and team milestones.",
    cta: "Follow Build Journey",
    route: "portfolio"
  }
];

const ABOUT_FAQS = [
  {
    id: "divisions",
    question: "How do BePrompter's three divisions work together?",
    answer:
      "BePrompter AI & beprompter.in (our 10K MAU AI prompt platform) pushes our internal R&D daily; BePrompter Services brings that exact production speed to client websites, mobile apps, and AI video marketing; and our Distribution Wing proves our marketing frameworks in the real world across Instagram, Reddit (20M+ impressions), podcasts, and founder vlogs."
  },
  {
    id: "team-structure",
    question: "Who works directly on client projects?",
    answer:
      "You collaborate directly with BePrompter's founders (Shaurya Pratap for architecture and Kavya Shah for growth/strategy) alongside our specialized executive engineers, mobile developers, research analyst, and sales engineers — never disconnected outsourced contractors."
  },
  {
    id: "ownership",
    question: "Do clients own 100% of the code, mobile apps, and ad accounts?",
    answer:
      "Yes. Every storefront, Flutter/React Native codebase, backend database, Meta pixel, and AI video creative asset stays 100% under your legal and technical ownership."
  },
  {
    id: "start-timeline",
    question: "How quickly can BePrompter kick off a build or growth sprint?",
    answer:
      "Our research and sales engineering team scopes requirements cleanly within days of your discovery call so engineering and creative execution begin immediately."
  }
];

export function AboutPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [teamFilter, setTeamFilter] = useState<"all" | "engineering" | "growth">("all");
  const [activeDivisionIdx, setActiveDivisionIdx] = useState(0);

  const activeDivision = DIVISIONS[activeDivisionIdx];

  const visibleTeam = useMemo(() => {
    if (teamFilter === "all") return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.department === teamFilter);
  }, [teamFilter]);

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
          COVER PAGE: Architectural Editorial Hero
         ═════════════════════════════════════════════════════════════ */}
      <Hero
        eyebrow="About BePrompter · Est. 2015"
        title="Led by builders. Scaled across AI, code & media."
        subtitle="BePrompter unites our 10K MAU AI platform (beprompter.in), client engineering division (beprompter.services), and 20M+ impression organic media engine under one roof."
        ctaLabel="Meet Leadership & Team"
        ctaHref="#leadership"
        onEyebrowClick={() => {
          document.getElementById("leadership")?.scrollIntoView({ behavior: "smooth" });
        }}
        onCtaClick={() => {
          document.getElementById("leadership")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* ═════════════════════════════════════════════════════════════
          1. LEADERSHIP FIRST: Co-Founders & Company Proof Metrics
         ═════════════════════════════════════════════════════════════ */}
      <section
        id="leadership"
        className="relative bg-[#F4F7FD] border-y border-neutral-200 py-20 lg:py-24 overflow-hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 55% at 75% 28%, rgba(11, 92, 255, 0.09), transparent 65%), radial-gradient(ellipse 45% 42% at 15% 85%, rgba(56, 189, 248, 0.08), transparent 60%)"
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-14">
          {/* Header Intro Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-4"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#0B5CFF] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#0B5CFF]" />
                <span>01 · Leadership &amp; Co-Founders</span>
              </div>

              <h2
                className="font-black uppercase tracking-tight text-[#0A0F1D] leading-[0.94]"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "clamp(2.4rem, 4.8vw, 4rem)"
                }}
              >
                The Founders Steering Engineering &amp; Growth.
              </h2>

              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-[64ch]">
                BePrompter was built on a straightforward principle: engineer real software systems in-house, prove distribution organically at scale, and deploy that unified capability for partner businesses.
              </p>
            </motion.div>

            {/* Headline Company Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 grid grid-cols-2 gap-4 bg-white/80 backdrop-blur-md border border-white rounded-3xl p-5 shadow-sm"
            >
              {[
                { val: "15+", label: "Shipped Systems" },
                { val: "10K", label: "Peak MAU · beprompter.in" },
                { val: "50+", label: "AI Videos & Shorts" },
                { val: "20M+", label: "Reddit Impressions" }
              ].map((m) => (
                <div key={m.label} className="p-2">
                  <div
                    className="text-2xl sm:text-3xl font-black text-[#0A0F1D] tabular-nums tracking-tight"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {m.val}
                  </div>
                  <div className="text-[11px] text-neutral-500 font-medium leading-tight mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* TWO CO-FOUNDERS SHOWCASE GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {LEADERSHIP.map((founder, idx) => (
              <motion.article
                key={founder.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.15 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="relative rounded-[32px] bg-white/85 backdrop-blur-xl border border-white shadow-[0_24px_56px_-22px_rgba(11,25,65,0.14)] overflow-hidden flex flex-col justify-between p-7 sm:p-9"
              >
                <div>
                  {/* Top Badge Row */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#0A0F1D] text-white font-black text-xl flex items-center justify-center shadow-md shrink-0">
                        {founder.initials}
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-mono uppercase tracking-[0.18em] text-[#0B5CFF] font-semibold">
                          {founder.title}
                        </span>
                        <h2
                          className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950 leading-none mt-1"
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                          {founder.name}
                        </h2>
                      </div>
                    </div>

                    <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-blue-50 text-[#0B5CFF] text-[11px] font-mono font-semibold shrink-0">
                      {founder.badge}
                    </span>
                  </div>

                  {/* Narrative Bio */}
                  <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-6">
                    {founder.bio}
                  </p>

                  {/* Stats Pair */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {founder.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-2xl bg-[#F4F7FD] border border-blue-100/80 px-4 py-3"
                      >
                        <div
                          className="text-2xl sm:text-3xl font-black text-[#0B5CFF] tabular-nums"
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                          {st.value}
                        </div>
                        <div className="text-xs text-neutral-600 font-medium">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlights Strip */}
                <div className="pt-4 border-t border-neutral-200/80 flex flex-wrap gap-2">
                  {founder.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1.5 rounded-xl bg-neutral-100 text-neutral-800 text-xs font-medium"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Direct Founder CTA Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                onClick={() => handleGo("portfolio")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#0B5CFF] hover:bg-blue-700 text-white text-sm font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-blue-600/20 inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>Explore 15+ Shipped Work &amp; Portfolio</span>
                <ArrowUpRight size={15} />
              </motion.button>
              <motion.button
                onClick={() => handleGo("contact")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>Schedule Strategy Call</span>
                <ArrowRight size={15} />
              </motion.button>
            </div>

            <a
              href="https://www.beprompter.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-600 hover:text-[#0B5CFF] transition-colors"
            >
              <span>Platform · beprompter.in</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          2. HEADS & CORE TEAM SECTION (Engineering, Sales, Research, Apps)
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <FadeIn className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#0B5CFF] font-semibold mb-3">
                <Users size={14} />
                <span>02 · Executive Heads &amp; Core Team</span>
              </div>
              <h2
                className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-neutral-950"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                The Engineers, Researchers &amp; Growth Operators
              </h2>
              <p className="text-neutral-600 text-base mt-3 leading-relaxed">
                Every storefront, mobile app, market insight, and distribution campaign runs through dedicated in-house specialists.
              </p>
            </FadeIn>

            {/* Filter Pills */}
            <div
              role="group"
              aria-label="Filter team by function"
              className="inline-flex items-center p-1 rounded-full bg-neutral-100 border border-neutral-200 self-start md:self-auto"
            >
              {[
                { id: "all", label: "All Team (06)" },
                { id: "engineering", label: "Engineering & Apps" },
                { id: "growth", label: "Sales, Research & Growth" }
              ].map((tab) => {
                const active = teamFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTeamFilter(tab.id as "all" | "engineering" | "growth")}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#0A0F1D] text-white shadow-xs"
                        : "text-neutral-600 hover:text-neutral-950"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Col Clean Cards Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleTeam.map((member, idx) => (
                <motion.article
                  key={member.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl bg-[#F8FAFD] hover:bg-white border border-neutral-200/90 hover:border-blue-200 p-7 flex flex-col justify-between transition-colors shadow-2xs hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div
                        className={`w-12 h-12 rounded-2xl font-black text-base flex items-center justify-center shrink-0 ${member.accentBg}`}
                      >
                        {member.initials}
                      </div>
                      <div>
                        <h3
                          className="text-2xl font-black uppercase tracking-tight text-neutral-950 leading-none"
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                          {member.name}
                        </h3>
                        <p
                          className={`text-xs font-mono uppercase tracking-wider font-semibold mt-1 ${member.accentText}`}
                        >
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                      {member.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200/80 flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-white border border-neutral-200 text-[11px] font-mono text-neutral-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          3. THE STORY OF BEPROMPTER & ITS 3 CORE DIVISIONS
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-[#F6F8FC] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: The Story + 3 Division Selector */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <FadeIn>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0B5CFF] font-semibold block mb-3">
                  03 · Our Story &amp; 3 Divisions
                </span>
                <h2
                  className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-neutral-950 leading-[0.95] mb-5"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Three Divisions Powering One Ecosystem.
                </h2>
                <p className="text-neutral-600 text-base leading-relaxed">
                  What began as engineering custom products and AI workspaces evolved into three tightly connected divisions — building AI software for creators (`beprompter.in`), shipping client platforms (`beprompter.services`), and distributing content across the open web.
                </p>
              </FadeIn>

              {/* 3 Interactive Division Tabs */}
              <div className="space-y-3 pt-2" role="tablist" aria-label="BePrompter 3 Core Divisions">
                {DIVISIONS.map((div, idx) => {
                  const active = idx === activeDivisionIdx;
                  return (
                    <button
                      key={div.id}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDivisionIdx(idx)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                        active
                          ? "bg-[#0A0F1D] border-[#0A0F1D] text-white shadow-lg"
                          : "bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-900"
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[11px] font-mono uppercase tracking-widest block ${
                            active ? "text-blue-400" : "text-neutral-400"
                          }`}
                        >
                          Division {div.num} · {div.metric}
                        </span>
                        <span className="font-semibold text-base mt-0.5 block">
                          {div.name}
                        </span>
                      </div>
                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-transform ${
                          active ? "text-blue-400 translate-x-0.5" : "text-neutral-400"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Selected Division Live Showcase */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDivision.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-sm"
                >
                  <div className="aspect-[16/10] w-full bg-neutral-100 overflow-hidden border-b border-neutral-200">
                    <img
                      src={activeDivision.image}
                      alt={activeDivision.imageAlt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="p-7 sm:p-9 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#0B5CFF] font-semibold">
                        Division {activeDivision.num} · {activeDivision.tag}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0B5CFF] text-xs font-mono font-semibold">
                        {activeDivision.metric}
                      </span>
                    </div>

                    <h3
                      className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {activeDivision.name}
                    </h3>

                    <p className="text-neutral-600 text-base leading-relaxed">
                      {activeDivision.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      {activeDivision.points.map((pt) => (
                        <div
                          key={pt}
                          className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-xs text-neutral-800 font-medium leading-relaxed"
                        >
                          {pt}
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap gap-3">
                      <button
                        onClick={() => handleGo(activeDivision.route)}
                        className="inline-flex items-center gap-2 bg-[#0A0F1D] hover:bg-[#0B5CFF] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
                      >
                        <span>{activeDivision.actionLabel}</span>
                        <ArrowUpRight size={14} />
                      </button>
                      {activeDivision.href && (
                        <a
                          href={activeDivision.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 border border-neutral-300 hover:border-neutral-950 text-neutral-800 text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                        >
                          <span>Open Live App</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          4. DISTRIBUTION CHANNELS: Instagram, Podcast, Vlogs & Reddit
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-[#070B16] text-white border-b border-white/10 relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 85% 25%, rgba(11, 92, 255, 0.16), transparent 65%)"
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <FadeIn>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-semibold mb-2">
                  <Radio size={14} />
                  <span>04 · Owned Media &amp; Distribution Ecosystem</span>
                </div>
                <h2
                  className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[0.96]"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Storytelling That Builds Organic Demand At Scale.
                </h2>
                <p className="text-neutral-300 text-base leading-relaxed max-w-[62ch] mt-3">
                  From animated AI reels on Instagram and 20M+ Reddit impressions to our BePrompter podcast and Shaurya Pratap&apos;s founder vlogging channel — distribution sits right at the center of our company DNA.
                </p>
              </FadeIn>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Mascot
                variant="self"
                glow="blue"
                delay={0.15}
                className="w-auto"
                imgClassName="h-[220px] w-auto object-contain"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DISTRIBUTION_CHANNELS.map((ch, idx) => {
              const Icon = ch.icon;
              return (
                <FadeIn key={ch.id} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 p-6 flex flex-col justify-between transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                          <Icon size={18} />
                        </div>
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-white/10 text-blue-200">
                          {ch.stat}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                        {ch.eyebrow}
                      </div>
                      <h3
                        className="text-xl font-black uppercase tracking-tight text-white mb-2.5"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        {ch.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-6">
                        {ch.description}
                      </p>
                    </div>

                    {ch.href ? (
                      <a
                        href={ch.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-white transition-colors"
                      >
                        <span>{ch.cta}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ) : ch.route ? (
                      <button
                        type="button"
                        onClick={() => handleGo(ch.route!)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-white transition-colors cursor-pointer self-start"
                      >
                        <span>{ch.cta}</span>
                        <ArrowUpRight size={13} />
                      </button>
                    ) : null}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          5. SILO VS UNIFIED EXECUTION COMPARISON
         ═════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6">
          <AsciiDissolveComparison
            problemsTitle="Fragmented Vendors"
            solutionsTitle="The BePrompter Team"
            problems={[
              "Separate freelancers for Shopify, Flutter/React Native apps, paid marketing, and technical research.",
              "Slow handoffs with zero alignment between sales positioning and what engineers ship.",
              "Agencies optimizing vanity clicks without real product experience or organic distribution proof."
            ]}
            solutions={[
              "Leadership who have personally engineered 15+ systems and reached 20M+ organic impressions.",
              "Sales engineers, research analysts, Shopify/Flutter developers, and backend pros working in sync.",
              "Full technical ownership backed by insights from operating our own 10K MAU AI platform."
            ]}
          />
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          6. COMPANY & COLLABORATION FAQS
         ═════════════════════════════════════════════════════════════ */}
      <TextRevealFAQs
        title="Questions About Working With Us"
        subtitle="Clear answers about our team structure, project ownership, and three divisions."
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
              <span>Work directly with our founders &amp; engineering pods</span>
            </div>
            <h2
              className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Let&apos;s Build &amp; Distribute Your Next Release.
            </h2>
            <p className="text-neutral-300 text-base sm:text-lg max-w-2xl mx-auto mt-4">
              Whether you need a Shopify storefront, Flutter or React Native mobile app, AI shorts &amp; Meta ads, or full-funnel research — talk directly with our team.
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
                <span>Explore Full Portfolio</span>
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
