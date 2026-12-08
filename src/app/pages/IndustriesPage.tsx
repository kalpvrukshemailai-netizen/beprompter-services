import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, PlusCircle } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Spotlight } from "@/app/components/ui/spotlight";
import { SplineScene } from "@/app/components/ui/splite";
import { WhiteContactOrbitButton } from "@/app/components/ui/microkit-white-contact-orbit-button";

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
      {/* ─── Interactive 3D Spline Hero Section ─── */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Card className="w-full min-h-[480px] lg:h-[580px] bg-black/[0.96] border-neutral-800 relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl">
            <Spotlight
              className="-top-40 left-0 md:left-60 md:-top-20"
              size={340}
              fill="#ffffff"
            />

            <div className="flex flex-col lg:flex-row h-full">
              {/* Left Content */}
              <div className="flex-1 p-6 sm:p-12 lg:p-14 relative z-10 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-neutral-200 text-xs font-semibold tracking-wider uppercase mb-5 sm:mb-6 w-fit">
                  <Sparkles size={13} className="text-blue-400" />
                  <span>Target Verticals · Interactive 3D</span>
                </div>
                <h1
                  className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.04] sm:leading-[1.02] bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Tailored AI systems for specialized domains.
                </h1>
                <p className="mt-4 sm:mt-5 text-neutral-300 text-sm sm:text-lg leading-relaxed max-w-lg">
                  We engineer specialized autonomous agents, CRM workflows, and intelligent copilots tailored to the exact regulatory and operational demands of our partner industries.
                </p>
                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
                  <WhiteContactOrbitButton
                    label="Consult Architect"
                    onClick={() => onNavigate("contact")}
                  />
                </div>
              </div>

              {/* Right 3D Spline Canvas */}
              <div className="flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-full relative">
                <SplineScene
                  scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                  className="w-full h-full"
                />
              </div>
            </div>
          </Card>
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
