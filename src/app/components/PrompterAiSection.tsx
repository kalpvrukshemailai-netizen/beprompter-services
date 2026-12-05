import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot,
  Cpu,
  Database,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Workflow,
  Eye,
  Mic,
  FileSearch,
  Server,
  Zap,
  Lock,
  Layers,
  Scale,
  GitBranch,
  Terminal,
  Activity,
  HardDrive
} from "lucide-react";

interface AiPillar {
  id: "agentic" | "multimodal" | "data-platform";
  tabLabel: string;
  badge: string;
  headline: string;
  accentColor: string;
  glowColor: string;
  tagline: string;
  description: string;
  guarantees: string[];
  capabilities: {
    icon: React.ComponentType<{ size?: number; className?: string }>;
    title: string;
    description: string;
    metric: string;
    metricLabel: string;
    tag: string;
  }[];
}

const PILLARS: AiPillar[] = [
  {
    id: "agentic",
    tabLabel: "Agentic AI",
    badge: "ENTERPRISE AGENTIC ORCHESTRATION",
    headline: "Autonomous Multi-Agent Systems & Copilots",
    accentColor: "#0066ff",
    glowColor: "rgba(0, 102, 255, 0.15)",
    tagline: "Deterministic supervisor-worker topologies that execute complex enterprise workflows without human intervention.",
    description: "Move beyond single prompt-response chatbots. We architect distributed multi-agent systems where specialized LLM workers collaborate under strict deterministic guardrails to qualify leads, execute CRM reconciliations, resolve customer support, and trigger cross-departmental operations.",
    guarantees: [
      "Zero-Hallucination Guardrails",
      "Deterministic Schema Enforcement",
      "Human-in-the-Loop Escalation",
      "Air-Gapped Private VPC Enclave"
    ],
    capabilities: [
      {
        icon: Workflow,
        title: "Supervisor-Worker Swarms",
        description: "Hierarchical agent networks where supervisor agents decompose complex business tasks and orchestrate specialized sub-agents.",
        metric: "<180ms",
        metricLabel: "Execution Latency",
        tag: "TOPOLOGY"
      },
      {
        icon: ShieldCheck,
        title: "Deterministic Guardrail Engine",
        description: "Pre-execution semantic validator banning hallucinations, verifying JSON schemas, and enforcing enterprise compliance before external transmission.",
        metric: "100%",
        metricLabel: "Schema Accuracy",
        tag: "RELIABILITY"
      },
      {
        icon: Zap,
        title: "Bi-Directional Tool Calling",
        description: "Direct API execution into Salesforce, HubSpot, SAP, PostgreSQL, Stripe, and telephony platforms with 2-way real-time state synchronization.",
        metric: "2-Way",
        metricLabel: "Real-Time Sync",
        tag: "CONNECTIVITY"
      },
      {
        icon: GitBranch,
        title: "Human-in-the-Loop Triggers",
        description: "Configurable confidence scoring thresholds that automatically route ambiguous edge cases to human operators with full audit trails.",
        metric: "100%",
        metricLabel: "Audit Trail",
        tag: "GOVERNANCE"
      }
    ]
  },
  {
    id: "multimodal",
    tabLabel: "Multimodal AI",
    badge: "COMPUTER VISION & REAL-TIME SPEECH",
    headline: "Vision, Voice & Document Intelligence",
    accentColor: "#7c3aed",
    glowColor: "rgba(124, 58, 237, 0.15)",
    tagline: "Unified foundation models that simultaneously process complex PDFs, high-fidelity speech, and visual sensor streams.",
    description: "Bridge the gap between raw physical documents, voice calls, and digital execution. We deploy enterprise OCR pipelines for automated invoice and KYC parsing, sub-300ms ultra-realistic conversational voice agents, and spatial catalog recognition.",
    guarantees: [
      "Sub-300ms Audio Latency",
      "99.94% Document Field Precision",
      "Multi-Dialect Speech Synthesis",
      "SOC-2 Type II Certified OCR"
    ],
    capabilities: [
      {
        icon: FileSearch,
        title: "Zero-Shot Document Extraction",
        description: "Extract structured tabular JSON from blurry invoices, medical records, property deeds, and handwriting with zero manual template tuning.",
        metric: "99.94%",
        metricLabel: "Extraction Precision",
        tag: "VISION OCR"
      },
      {
        icon: Mic,
        title: "Conversational Telephony Voice",
        description: "Ultra-low-latency voice agents handling inbound customer service, appointment scheduling, and outbound qualification with natural human cadence.",
        metric: "<280ms",
        metricLabel: "Voice Response",
        tag: "SPEECH"
      },
      {
        icon: Eye,
        title: "Cross-Modal Vector Search",
        description: "Unified multimodal embedding models allowing users to search large product inventories and blueprints using text, images, or sketches.",
        metric: "0.96",
        metricLabel: "Cosine Match",
        tag: "SEMANTIC SEARCH"
      },
      {
        icon: Layers,
        title: "Real-Time Visual Stream Analytics",
        description: "Edge-deployed vision pipelines for automated inventory verification, defect detection, and retail store customer heatmapping.",
        metric: "60 FPS",
        metricLabel: "Edge Inference",
        tag: "EDGE VISION"
      }
    ]
  },
  {
    id: "data-platform",
    tabLabel: "Data-to-AI Platforms",
    badge: "ENTERPRISE RAG & VECTOR INFRASTRUCTURE",
    headline: "Model-Ready Data Foundations & Private RAG",
    accentColor: "#059669",
    glowColor: "rgba(5, 150, 105, 0.15)",
    tagline: "Transform unstructured enterprise knowledge into clean, vector-indexed, low-latency production intelligence.",
    description: "Your AI is only as powerful as the data architecture feeding it. We build private, SOC-2 compliant vector databases (pgvector, Pinecone, Qdrant), high-throughput ETL pipelines, and air-gapped VPC enclaves ensuring zero proprietary data leaks to public foundation models.",
    guarantees: [
      "Zero Public Model Training",
      "Air-Gapped Private VPCs",
      "Sub-50ms Vector Retrieval",
      "Full Role-Based Access Control"
    ],
    capabilities: [
      {
        icon: Database,
        title: "Enterprise Internal Brain (RAG)",
        description: "Hybrid dense & sparse semantic retrieval indexing millions of internal SOPs, contracts, product specs, and customer interaction logs.",
        metric: "<45ms",
        metricLabel: "Retrieval Latency",
        tag: "VECTOR SEARCH"
      },
      {
        icon: Lock,
        title: "Air-Gapped Private VPC Enclaves",
        description: "Dedicated private tenant deployments on AWS Bedrock or Azure OpenAI with zero data retention, guaranteeing your IP is never trained upon.",
        metric: "0%",
        metricLabel: "Public Leaks",
        tag: "SECURITY"
      },
      {
        icon: Server,
        title: "Streaming ETL & Feature Stores",
        description: "Real-time streaming ingestion pipelines continuously synchronizing Postgres, Snowflake, and Salesforce data into model-ready embeddings.",
        metric: "Sub-Second",
        metricLabel: "Sync Speed",
        tag: "DATA PIPELINE"
      },
      {
        icon: Activity,
        title: "Automated Evaluation & Drift CI/CD",
        description: "Continuous automated LLM-as-a-judge scoring frameworks that benchmark accuracy, hallucination drift, and prompt latency in production.",
        metric: "99.98%",
        metricLabel: "Benchmark Score",
        tag: "OBSERVABILITY"
      }
    ]
  }
];

export function PrompterAiSection({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [activeTab, setActiveTab] = useState<"agentic" | "multimodal" | "data-platform">("agentic");

  const currentPillar = PILLARS.find((p) => p.id === activeTab) || PILLARS[0];

  return (
    <section className="py-16 lg:py-24 bg-white text-neutral-900 relative overflow-hidden border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-900 uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              PrompterAi
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm font-sans mt-2 max-w-xl">
              Our specialized artificial intelligence research and digital engineering wing architecting production-grade enterprise systems.
            </p>
          </div>

          {/* Interactive 3-Pillar Tab Pill Switcher with Sliding Active Background */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-neutral-100 border border-neutral-200 shadow-xs shrink-0 overflow-x-auto scrollbar-hide">
            {PILLARS.map((p) => {
              const isActive = activeTab === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(p.id)}
                  className={`relative px-4 sm:px-6 py-2 rounded-full text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                    isActive
                      ? "text-white"
                      : "text-neutral-600 hover:text-black hover:bg-neutral-200/60"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePrompterAiTab"
                      className="absolute inset-0 rounded-full shadow-md -z-10"
                      style={{ backgroundColor: p.accentColor }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span>{p.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Pillar Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPillar.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-neutral-50 border border-neutral-200 rounded-3xl p-7 sm:p-10 lg:p-12 shadow-sm"
          >
            {/* Top Row: Tagline & Strategic Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-8 border-b border-neutral-200/80 items-start">
              
              {/* Left: Headline & Description */}
              <div className="lg:col-span-8 space-y-4">
                <h3
                  className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-900 uppercase leading-tight"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {currentPillar.headline}
                </h3>

                <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed font-sans max-w-3xl">
                  {currentPillar.description}
                </p>
              </div>

              {/* Right: Verified Enterprise Guarantees Checklist */}
              <div className="lg:col-span-4 bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-neutral-500 block mb-3">
                    Architectural guarantees
                  </span>
                  <div className="space-y-2.5">
                    {currentPillar.guarantees.map((g, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-neutral-800">
                        <CheckCircle2
                          size={15}
                          style={{ color: currentPillar.accentColor }}
                          className="shrink-0"
                          aria-hidden="true"
                        />
                        <span>{g}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                  <span>SLA delivery model</span>
                  <span className="font-semibold text-neutral-900">Production Pod</span>
                </div>
              </div>

            </div>

            {/* Bottom Row: 4 Production Architectural Modules */}
            <div className="pt-8">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold text-neutral-500">
                  Production engineering modules
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: currentPillar.accentColor }}
                >
                  Active system specs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {currentPillar.capabilities.map((cap, i) => {
                  const Icon = cap.icon;

                  return (
                    <motion.div
                      key={i}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white border border-neutral-200/90 rounded-2xl p-5 shadow-xs hover:shadow-md transition-[box-shadow,transform] duration-200 flex flex-col justify-between group"
                    >
                      {/* Top: Icon + Tag */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 shadow-xs border"
                            style={{
                              backgroundColor: `${currentPillar.accentColor}12`,
                              borderColor: `${currentPillar.accentColor}25`,
                              color: currentPillar.accentColor
                            }}
                          >
                            <Icon size={18} strokeWidth={2.2} />
                          </div>

                          <span className="text-[11px] font-medium text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                            {cap.tag}
                          </span>
                        </div>

                        {/* Title */}
                        <h4
                          className="text-base sm:text-lg font-black tracking-tight text-neutral-900 uppercase mb-2"
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                          {cap.title}
                        </h4>

                        {/* Description */}
                        <p className="text-neutral-600 text-xs leading-relaxed font-sans mb-4">
                          {cap.description}
                        </p>
                      </div>

                      {/* Bottom Metric Badge */}
                      <div
                        className="pt-3 border-t border-neutral-100 flex items-center justify-between"
                      >
                        <span className="text-[11px] text-neutral-500">
                          {cap.metricLabel}
                        </span>
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded-md"
                          style={{
                            backgroundColor: `${currentPillar.accentColor}12`,
                            color: currentPillar.accentColor
                          }}
                        >
                          {cap.metric}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTAs Bar */}
              <div className="mt-8 pt-6 border-t border-neutral-200/70 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      onNavigate("services:3");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-black text-white text-xs font-semibold px-6 py-3 rounded-full shadow-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                  >
                    <span>Explore {currentPillar.tabLabel} blueprint</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>

                  <button
                    onClick={() => {
                      onNavigate("contact");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 border border-neutral-300 hover:border-black text-neutral-800 text-xs font-semibold px-6 py-3 rounded-full transition-colors duration-150 cursor-pointer bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                  >
                    Consult AI architect
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  <span>Production-ready &bull; ISO & SOC-2 verified</span>
                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
