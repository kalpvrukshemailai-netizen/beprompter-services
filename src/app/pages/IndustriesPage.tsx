import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, PlusCircle } from "lucide-react";

export interface IndustryItem {
  id: string;
  name: string;
  desc: string;
  services?: string[];
  tag?: string;
  accent?: string;
}

// ─── Real Industry Data (Ready to populate) ───
export const INDUSTRIES: IndustryItem[] = [];

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function IndustriesPage({
  onNavigate,
  initialIndustry
}: {
  onNavigate: (p: string) => void;
  initialIndustry?: string;
}) {
  return (
    <div className="bg-white min-h-screen text-neutral-900" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* ─── Hero Section ─── */}
      <section className="pt-32 pb-20 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-700 text-xs font-semibold tracking-wider uppercase mb-6">
              <Sparkles size={13} className="text-[#0B5CFF]" />
              <span>Target Verticals</span>
            </div>
            <h1
              className="text-neutral-950 font-black tracking-tight leading-[0.95] mb-8"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.75rem, 6vw, 5.5rem)" }}
            >
              TAILORED AI SYSTEMS<br />FOR SPECIALIZED DOMAINS.
            </h1>
            <p className="text-neutral-600 text-lg md:text-xl leading-relaxed max-w-2xl">
              We engineer specialized autonomous agents, CRM workflows, and intelligent copilots tailored to the exact regulatory and operational demands of our partner industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Industries Grid / Readiness Section ─── */}
      <section className="py-24 bg-neutral-50/60 border-b border-neutral-100 min-h-[450px] flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          {INDUSTRIES.length === 0 ? (
            <FadeIn>
              <div className="max-w-2xl mx-auto text-center p-12 bg-white rounded-3xl border border-dashed border-neutral-300 shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0B5CFF] flex items-center justify-center mx-auto mb-6">
                  <PlusCircle size={28} />
                </div>
                <h3
                  className="text-2xl font-black text-neutral-900 mb-3 tracking-tight"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  READY FOR REAL INDUSTRY DATA
                </h3>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto">
                  All placeholder industries have been cleared. Tell us the real industries, specific workflows, and features you want featured here.
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-widest bg-neutral-100 px-4 py-2 rounded-full">
                  <span>Awaiting Real Industry Specification</span>
                </div>
              </div>
            </FadeIn>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {INDUSTRIES.map((ind, i) => (
                <FadeIn key={ind.id} delay={i * 0.08}>
                  <div className="p-8 bg-white rounded-2xl border border-neutral-200 shadow-xs hover:shadow-md transition-shadow">
                    <h3 className="text-2xl font-black text-neutral-900 mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                      {ind.name}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                      {ind.desc}
                    </p>
                    {ind.services && ind.services.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-100">
                        {ind.services.map((s) => (
                          <span key={s} className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-neutral-100 text-neutral-700">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="py-20 bg-neutral-950 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2
              className="text-3xl md:text-5xl font-black tracking-tight mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              NEED A CUSTOM INDUSTRY SOLUTION?
            </h2>
            <p className="text-neutral-400 text-base md:text-lg mb-10 max-w-xl mx-auto">
              Our engineering team builds custom workflows for proprietary verticals. Connect directly with our lead architects.
            </p>
            <button
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-3 bg-[#0B5CFF] hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full shadow-lg transition-colors cursor-pointer"
            >
              Consult an AI Architect <ArrowRight size={14} />
            </button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
