import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Home,
  Info,
  Layers,
  Building2,
  Factory,
  Handshake,
  ShieldCheck,
  Phone,
  MessageCircle,
  Lock,
  ChevronRight,
  Globe,
  ArrowUpRight,
} from "lucide-react";

interface SitemapPageProps {
  onNavigate: (page: string) => void;
}

// ─── Site structure ──────────────────────────────────────────────────────────

const SITE_SECTIONS = [
  {
    category: "Main",
    color: "#0284c7",
    pages: [
      {
        icon: Home,
        label: "Home",
        page: "home",
        url: "https://beprompter.services/",
        desc: "AI automation for business growth — WhatsApp Bots, CRM, Landing Pages.",
      },
      {
        icon: Info,
        label: "About",
        page: "about",
        url: "https://beprompter.services/about",
        desc: "The team, mission, and values behind BePrompter.",
      },
      {
        icon: Layers,
        label: "Services",
        page: "services",
        url: "https://beprompter.services/services",
        desc: "Full suite of AI services: WhatsApp Bots, CRM, Smart Pages, Brain AI.",
      },
      {
        icon: Globe,
        label: "Portfolio",
        page: "portfolio",
        url: "https://beprompter.services/portfolio",
        desc: "Selected digital experiences, e-commerce platforms, apps, and brand growth work.",
      },
    ],
  },
  {
    category: "Solutions",
    color: "#7c3aed",
    pages: [
      {
        icon: Building2,
        label: "Real Estate AI",
        page: "real-estate",
        url: "https://beprompter.services/real-estate",
        desc: "AI purpose-built for real estate agents, brokers, and developers.",
      },
      {
        icon: Factory,
        label: "Industries",
        page: "industries",
        url: "https://beprompter.services/industries",
        desc: "How BePrompter serves retail, healthcare, D2C, and service industries.",
      },
      {
        icon: Handshake,
        label: "Agency Partners",
        page: "agency-partners",
        url: "https://beprompter.services/agency-partners",
        desc: "White-label AI automation for digital agencies and consultancies.",
      },
    ],
  },
  {
    category: "Contact & Trust",
    color: "#ea580c",
    pages: [
      {
        icon: Phone,
        label: "Contact",
        page: "contact",
        url: "https://beprompter.services/contact",
        desc: "Book a free AI strategy call with BePrompter's lead engineers.",
      },
      {
        icon: MessageCircle,
        label: "Let's Talk",
        page: "lets-talk",
        url: "https://beprompter.services/lets-talk",
        desc: "Start a conversation — describe your challenge and we'll respond fast.",
      },
      {
        icon: ShieldCheck,
        label: "Security & Trust",
        page: "trust",
        url: "https://beprompter.services/trust",
        desc: "SOC-2 aligned infrastructure, encryption, and data privacy practices.",
      },
    ],
  },
  {
    category: "Legal",
    color: "#64748b",
    pages: [
      {
        icon: Lock,
        label: "Privacy Policy",
        page: "privacy-policy",
        url: "https://beprompter.services/privacy-policy",
        desc: "How we collect, use, and protect your personal data.",
      },
    ],
  },
];

// Also list the four core services (sub-links within /services)
const SERVICE_LINKS = [
  { label: "AI WhatsApp Customer Acquisition Bot", anchor: "whatsapp-bot", url: "https://beprompter.services/services#whatsapp-bot" },
  { label: "WhatsApp-to-CRM Automation Engine", anchor: "crm-engine", url: "https://beprompter.services/services#crm-engine" },
  { label: "AI Smart Landing Pages", anchor: "landing-pages", url: "https://beprompter.services/services#landing-pages" },
  { label: "Internal Brain AI Knowledge System", anchor: "brain-ai", url: "https://beprompter.services/services#brain-ai" },
];

// ─── Animation helpers ───────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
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
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export function SitemapPage({ onNavigate }: SitemapPageProps) {
  const navigate = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-white text-neutral-900 min-h-screen">

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-16 px-6 border-b border-neutral-100 overflow-hidden">
        {/* Subtle dot/grid lines */}
        <div
          className="absolute inset-0 z-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <FadeIn>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400 mb-6">
              <button onClick={() => navigate("home")} className="hover:text-black transition-colors">
                Home
              </button>
              <ChevronRight size={12} />
              <span className="text-neutral-800 font-semibold">Sitemap</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <div className="flex items-center gap-4 mb-4">
              <Globe size={32} strokeWidth={1.8} className="text-sky-600" />
              <h1
                className="text-4xl md:text-6xl font-black tracking-tight text-neutral-900"
                style={{ fontFamily: "'Barlow Condensed', 'Barlow', sans-serif" }}
              >
                SITE MAP
              </h1>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-neutral-600 text-base md:text-lg max-w-xl leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Every page on <span className="text-neutral-900 font-semibold">beprompter.services</span> — organised by section. Click any link to navigate directly.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── SITEMAP GRID ── */}
      <section className="py-20 px-6 bg-[#fafafa]">
        <div className="max-w-5xl mx-auto space-y-16">
          {SITE_SECTIONS.map((section, si) => (
            <FadeIn key={section.category} delay={si * 0.06}>
              <div>
                {/* Section heading */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-1.5 h-6 rounded-full"
                    style={{ backgroundColor: section.color }}
                  />
                  <h2
                    className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 font-bold"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {section.category}
                  </h2>
                </div>

                {/* Page cards */}
                <div
                  className={`grid gap-px bg-neutral-200 border border-neutral-200 rounded-xl overflow-hidden shadow-xs ${section.pages.length === 1
                      ? "grid-cols-1"
                      : section.pages.length === 2
                        ? "grid-cols-1 md:grid-cols-2"
                        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    }`}
                >
                  {section.pages.map((p) => {
                    const Icon = p.icon;
                    return (
                      <motion.div
                        key={p.label}
                        className="bg-white group relative cursor-pointer"
                        whileHover={{ backgroundColor: "#f8fafc" }}
                        transition={{ duration: 0.15 }}
                        onClick={() => navigate(p.page)}
                      >
                        <div className="p-7 flex flex-col gap-4 h-full">
                          {/* Icon + label row */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
                                style={{ backgroundColor: `${section.color}12`, borderColor: `${section.color}30` }}
                              >
                                <Icon
                                  size={16}
                                  strokeWidth={1.8}
                                  style={{ color: section.color }}
                                />
                              </div>
                              <h3
                                className="text-sm font-semibold text-neutral-900 group-hover:text-black transition-colors"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {p.label}
                              </h3>
                            </div>
                            <ArrowUpRight
                              size={15}
                              className="text-neutral-400 group-hover:text-black shrink-0 mt-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                            />
                          </div>

                          {/* Description */}
                          <p
                            className="text-neutral-600 text-xs leading-relaxed"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {p.desc}
                          </p>

                          {/* URL */}
                          <div className="mt-auto pt-3 border-t border-neutral-100">
                            <span
                              className="text-[10px] font-mono text-neutral-400 group-hover:text-neutral-600 transition-colors break-all"
                            >
                              {p.url}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          ))}

          {/* ── Services deep-links ── */}
          <FadeIn delay={0.3}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-6 rounded-full bg-sky-600" />
                <h2
                  className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 font-bold"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Services — Individual Offerings
                </h2>
              </div>

              <div className="border border-neutral-200 rounded-xl overflow-hidden divide-y divide-neutral-200 bg-white shadow-xs">
                {SERVICE_LINKS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    className="bg-white group flex items-center justify-between gap-4 px-6 py-4 cursor-pointer"
                    whileHover={{ backgroundColor: "#f8fafc" }}
                    onClick={() => navigate(`services`)}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="text-xs font-mono text-neutral-400 w-5 shrink-0 font-bold"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="text-sm text-neutral-800 font-medium group-hover:text-black transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {s.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[11px] font-mono text-neutral-400 hidden md:block">
                        {s.url}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* ── XML Sitemap reference ── */}
          <FadeIn delay={0.35}>
            <div className="border border-neutral-200 rounded-xl p-6 bg-white shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p
                  className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-1 font-bold"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  For Search Engines
                </p>
                <p
                  className="text-sm text-neutral-700"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  The machine-readable XML sitemap is available at:
                </p>
                <a
                  href="https://beprompter.services/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-600 text-xs font-mono hover:underline mt-1 block font-medium"
                >
                  https://beprompter.services/sitemap.xml
                </a>
              </div>
              <a
                href="https://beprompter.services/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 border border-neutral-300 hover:border-black px-5 py-2.5 text-xs font-mono uppercase tracking-widest text-neutral-800 hover:text-black transition-colors rounded-sm"
              >
                View XML <ArrowUpRight size={12} />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-neutral-200 py-24 px-6 bg-white">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className="text-3xl md:text-5xl font-black tracking-tight mb-5 text-neutral-900"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              CAN'T FIND WHAT YOU NEED?
            </h2>
            <p
              className="text-neutral-600 text-base mb-10"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Talk to our team directly — we respond fast.
            </p>
            <button
              onClick={() => navigate("contact")}
              className="inline-flex items-center gap-3 bg-neutral-900 text-white px-8 py-4 text-sm font-bold tracking-wide hover:bg-black transition-colors rounded-sm shadow-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get in Touch
              <ArrowUpRight size={16} />
            </button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
