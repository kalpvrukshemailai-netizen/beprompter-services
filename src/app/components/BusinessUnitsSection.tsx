import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Sparkles, Globe, Cpu, Workflow, ShieldCheck, X, CheckCircle2 } from "lucide-react";

interface BusinessUnit {
  id: string;
  name: string;
  logoPrefix?: string;
  logoSuffix?: string;
  badge: string;
  tagline: string;
  description: string;
  stats: string;
  capabilities: string[];
  linkText: string;
  targetPage: string;
}

const BUSINESS_UNITS: BusinessUnit[] = [
  {
    id: "prompter-ai",
    name: "PrompterAi",
    logoPrefix: "Prompter",
    logoSuffix: "Ai",
    badge: "Specialized AI Lab",
    tagline: "Autonomous Agent Orchestration & Proprietary LLM Pipelines",
    description: "Our dedicated artificial intelligence research and engineering wing. We engineer domain-tuned generative models, deterministic agentic guardrails, and computer vision workflows for enterprise scale.",
    stats: "99.98% Model Precision • <180ms Latency",
    capabilities: [
      "Custom Fine-Tuned Domain LLMs",
      "Multi-Agent Autonomous Orchestration",
      "Real-Time Voice & Conversation Synthesis",
      "Zero-Data-Retention Enterprise Enclaves"
    ],
    linkText: "Know more about PrompterAi",
    targetPage: "services:3"
  },
  {
    id: "beprompter-digital",
    name: "BePrompter DIGITAL",
    logoPrefix: "BePrompter",
    logoSuffix: "DIGITAL",
    badge: "High-Performance Web & Funnels",
    tagline: "Smart Conversion Infrastructure & Web Platforms",
    description: "Engineering digital experiences engineered for maximum customer acquisition. High-performance Next-gen web apps, dynamic AI-personalized landing funnels, and enterprise SaaS user interfaces.",
    stats: "3.8x Conversion Lift • 99+ Core Web Vitals",
    capabilities: [
      "AI-Personalized Dynamic Landing Pages",
      "Sub-second Edge-Rendered Web Applications",
      "Full-Funnel Behavioral Analytics & Heatmaps",
      "Bespoke Client Portals & Dashboards"
    ],
    linkText: "Know more about BePrompter DIGITAL",
    targetPage: "services:2"
  },
  {
    id: "beprompter-automation",
    name: "BePrompter AUTOMATION",
    logoPrefix: "BePrompter",
    logoSuffix: "AUTOMATION",
    badge: "Enterprise RPA & Workflow",
    tagline: "WhatsApp-to-CRM Engines & Internal Intelligence",
    description: "The enterprise operations automation backbone. We bridge WhatsApp, phone lines, email, ERP, and CRM systems (HubSpot, Salesforce, Supabase) with zero human data-entry latency.",
    stats: "70%+ OpEx Savings • Zero Lost Leads",
    capabilities: [
      "2-Way Real-Time WhatsApp-to-CRM Sync",
      "Internal Knowledge Brain (Secure RAG)",
      "Automated Invoicing & Document Extraction",
      "Deterministic Multi-Department Triggers"
    ],
    linkText: "Know more about BePrompter AUTOMATION",
    targetPage: "services:1"
  }
];

interface BusinessUnitsSectionProps {
  onNavigate: (page: string) => void;
  variant?: "standalone" | "embedded";
  className?: string;
  theme?: "light" | "dark";
}

export function BusinessUnitsSection({
  onNavigate,
  variant = "standalone",
  className = "",
  theme = "light"
}: BusinessUnitsSectionProps) {
  const [selectedUnit, setSelectedUnit] = useState<BusinessUnit | null>(null);

  const handleUnitClick = (unit: BusinessUnit) => {
    setSelectedUnit(unit);
  };

  const handleNavigateToUnit = (page: string) => {
    setSelectedUnit(null);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isLight = theme === "light";

  return (
    <div className={`w-full ${className}`}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
        <div>
          <h3 className={`text-base md:text-lg font-bold tracking-tight ${isLight ? "text-neutral-900" : "text-white"}`}>
            Business Units Under BePrompter Group
          </h3>
        </div>
        <p className={`text-xs font-sans max-w-sm ${isLight ? "text-neutral-600" : "text-white/50"}`}>
          Three specialized divisions operating in synergy to engineer full-stack AI, digital, and automation supremacy.
        </p>
      </div>

      {/* 3 Horizontal Cards (White Main, Black Secondary) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        {BUSINESS_UNITS.map((unit, idx) => (
          <motion.div
            key={unit.id}
            whileHover={{ y: -3, scale: 1.01 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={() => handleUnitClick(unit)}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl p-6 transition-all flex flex-col justify-between min-h-[145px] ${
              isLight
                ? "bg-white hover:bg-neutral-50 border border-neutral-200 hover:border-black/40 shadow-sm hover:shadow-md"
                : "bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 hover:border-white/30 backdrop-blur-xl shadow-lg"
            }`}
          >
            {/* Top row: Brand Logo & Badge */}
            <div className="relative z-10 flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                {/* Logo Mark */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                  isLight
                    ? "bg-neutral-100 border border-neutral-200 text-neutral-900"
                    : "bg-white/10 border border-white/20 text-white"
                }`}>
                  {idx === 0 && <Cpu size={18} className={isLight ? "text-neutral-900" : "text-cyan-300"} />}
                  {idx === 1 && <Globe size={18} className={isLight ? "text-neutral-900" : "text-blue-300"} />}
                  {idx === 2 && <Workflow size={18} className={isLight ? "text-neutral-900" : "text-emerald-300"} />}
                </div>

                {/* Brand Typographic Identity */}
                <div className="flex flex-col">
                  <div className="flex items-baseline">
                    <span className={`font-black text-lg tracking-tight ${isLight ? "text-black" : "text-white"}`}>
                      {unit.logoPrefix}
                    </span>
                    <span className={`text-lg tracking-tight ml-0.5 font-bold ${
                      isLight ? "text-neutral-600" : "text-white/80"
                    }`}>
                      {unit.logoSuffix}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                isLight
                  ? "bg-neutral-100 group-hover:bg-black group-hover:text-white text-neutral-600 border border-neutral-200"
                  : "bg-white/5 group-hover:bg-white/20 border border-white/10 text-white/50 group-hover:text-white"
              }`}>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>

            {/* Bottom link: "Know more about [Unit] ↗" */}
            <div className={`relative z-10 pt-3 border-t flex items-center justify-between text-xs ${
              isLight ? "border-neutral-100" : "border-white/10"
            }`}>
              <span className={`underline underline-offset-4 font-bold transition-all ${
                isLight
                  ? "text-neutral-900 group-hover:text-black decoration-neutral-300 group-hover:decoration-black"
                  : "text-white/80 group-hover:text-white decoration-white/40 group-hover:decoration-white"
              }`}>
                {unit.linkText}
              </span>
              <span className={`text-[11px] font-mono ${isLight ? "text-neutral-400" : "text-white/40"}`}>
                0{idx + 1}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Detail Modal */}
      <AnimatePresence>
        {selectedUnit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl bg-white border border-neutral-200 rounded-3xl p-7 md:p-8 shadow-2xl text-black overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedUnit(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Header */}
              <div className="mb-6">
                <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-1 text-black">
                  {selectedUnit.name}
                </h3>
                <p className="text-neutral-600 text-sm font-medium">
                  {selectedUnit.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-neutral-600 text-sm leading-relaxed mb-6 font-sans">
                {selectedUnit.description}
              </p>

              {/* Core Capabilities */}
              <div className="mb-6 bg-neutral-50 border border-neutral-200 rounded-2xl p-4">
                <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3 flex items-center gap-2">
                  <ShieldCheck size={14} className="text-black" />
                  Core Competencies & SLA
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedUnit.capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-800">
                      <CheckCircle2 size={14} className="text-black shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benchmark Stat */}
              <div className="flex items-center justify-between text-xs font-mono text-neutral-500 border-t border-neutral-100 pt-4 mb-6">
                <span>Performance Benchmark:</span>
                <span className="text-black font-bold">{selectedUnit.stats}</span>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleNavigateToUnit(selectedUnit.targetPage)}
                  className="flex-1 bg-black hover:bg-neutral-800 text-white font-bold py-3.5 px-6 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-md cursor-pointer"
                >
                  Explore {selectedUnit.name} Solutions
                  <ArrowUpRight size={14} />
                </button>
                <button
                  onClick={() => handleNavigateToUnit("contact")}
                  className="bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-black font-medium py-3.5 px-6 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Consult Lead Engineer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
