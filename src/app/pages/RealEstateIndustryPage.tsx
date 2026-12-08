import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, MessageCircle, Settings, Globe, Database, Bot, Calendar } from "lucide-react";
import { MagneticButton } from "@/app/components/ui/MagneticButton";
import { TiltCard } from "@/app/components/ui/TiltCard";

function AnimReveal({ children, className = "", delay = 0, direction = "up" as "up" | "left" | "right" }: { children: React.ReactNode; className?: string; delay?: number; direction?: "up" | "left" | "right" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const variants = {
    hidden: { opacity: 0, y: direction === "up" ? 40 : 0, x: direction === "left" ? -40 : direction === "right" ? 40 : 0 },
    visible: { opacity: 1, y: 0, x: 0, transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] } },
  };
  return (
    <motion.div ref={ref} className={className} initial="hidden" animate={inView ? "visible" : "hidden"} variants={variants}>
      {children}
    </motion.div>
  );
}

function SplitText({ text, className = "", stagger = 0.03, delay = 0 }: { text: string; className?: string; stagger?: number; delay?: number }) {
  return (
    <span className={className} style={{ display: "inline-block" }}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}
          initial={{ opacity: 0, y: 80, rotateX: -40 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.6, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
}

function WarpDivider() {
  return (
    <div className="relative h-px bg-neutral-200 overflow-hidden z-10">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-400 to-transparent opacity-50" />
    </div>
  );
}

function GlobalBuildingBg() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-white">
      <motion.div style={{ y: y1 }} className="absolute inset-0">
        <motion.img
          src="/assets/kvatam-home-desktop.webp"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.04 }}
          transition={{ duration: 1.5 }}
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white" />
    </div>
  );
}

const SERVICES_CYCLE = [
  "PROPERTY LEAD GENERATION",
  "WHATSAPP AUTOMATION",
  "AI SALES AGENTS",
  "PROPERTY WEBSITES",
  "WORKFLOW AUTOMATION",
];

export function RealEstateIndustryPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <div className="text-neutral-900 bg-white selection:bg-neutral-900 selection:text-white font-sans relative min-h-screen">
      <GlobalBuildingBg />
      
      {/* ── HERO SECTION ── */}
      <section ref={heroRef} className="relative min-h-[90vh] flex flex-col justify-center border-b border-neutral-100 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col lg:flex-row items-center gap-10 lg:gap-20 pb-8 sm:pb-16">
          <div className="lg:w-1/2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="font-heading leading-[0.94] uppercase select-none text-neutral-900 mb-6 font-black" style={{ fontSize: "clamp(2.25rem, 8.5vw, 6rem)" }}>
                <SplitText text="TURN PROPERTY" /><br />
                <SplitText text="ENQUIRIES INTO" /><br />
                <SplitText text="SITE VISITS." />
              </h1>
              <p className="text-neutral-600 text-base max-w-md leading-relaxed mb-10 font-sans">
                AI-powered lead generation, WhatsApp automation, CRM workflows and sales agents built around your real-estate business.
              </p>

              <div className="flex flex-wrap gap-4">
                <MagneticButton
                  onClick={() => onNavigate("contact")}
                  className="bg-neutral-900 hover:bg-black text-white text-xs font-heading font-black tracking-widest uppercase px-8 py-4 rounded-sm shadow-sm"
                >
                  GET A FREE AI WORKFLOW AUDIT
                </MagneticButton>
                <MagneticButton
                  onClick={() => {
                    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="border border-neutral-300 text-neutral-800 hover:border-black text-xs font-heading font-black tracking-widest uppercase px-8 py-4 rounded-sm"
                >
                  SEE HOW IT WORKS
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full">
            {/* Interactive Workflow Visualization */}
            <TiltCard>
              <motion.div 
                className="relative w-full aspect-square md:aspect-[4/3] border border-neutral-200 p-6 flex flex-col justify-center overflow-hidden bg-white/90 backdrop-blur-xl rounded-xl shadow-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
              >
                <div className="relative z-10 flex flex-col gap-3.5 max-w-sm mx-auto w-full">
                  {[
                    { label: "PROPERTY ENQUIRY", icon: Globe, delay: 0 },
                    { label: "AI RESPONSE", icon: Bot, delay: 1.5 },
                    { label: "QUALIFICATION", icon: Settings, delay: 3 },
                    { label: "CRM PIPELINE", icon: Database, delay: 4.5 },
                    { label: "FOLLOW-UP", icon: MessageCircle, delay: 6 },
                    { label: "SITE VISIT", icon: Calendar, delay: 7.5 },
                  ].map((step, idx) => (
                    <motion.div
                      key={idx}
                      className="flex items-center gap-4 bg-neutral-50 border border-neutral-200 px-4 py-3 rounded-lg shadow-xs"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ 
                        opacity: [0.7, 1, 0.7], 
                        x: [-5, 0, -5],
                      }}
                      transition={{ 
                        duration: 2, 
                        delay: step.delay, 
                        repeat: Infinity, 
                        repeatDelay: 7.5,
                      }}
                    >
                      <step.icon size={16} className="text-sky-600" />
                      <span className="text-neutral-900 font-mono font-bold tracking-widest text-[11px] uppercase">{step.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <div className="bg-neutral-900 overflow-hidden py-3 text-white">
        <div className="flex gap-10 whitespace-nowrap" style={{ animation: "marquee 28s linear infinite", willChange: "transform" }}>
          {[...SERVICES_CYCLE, ...SERVICES_CYCLE, ...SERVICES_CYCLE].map((s, i) => (
            <span key={i} className="text-white text-xs font-mono font-bold tracking-[0.25em] uppercase shrink-0 flex items-center gap-10">
              {s} <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
            </span>
          ))}
        </div>
      </div>

      <WarpDivider />

      {/* =========================================================
          SECTION 2: THE PROBLEM
          ========================================================= */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#fafafa] relative overflow-hidden border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <AnimReveal>
              <h2 className="text-neutral-900 leading-[0.94] mb-6 font-heading font-black" style={{ fontSize: "clamp(2rem, 7vw, 4.5rem)" }}>
                YOUR NEXT LEAD IS<br />ALREADY WAITING.
              </h2>
              <div className="flex flex-col gap-4 mb-10 border-l-2 border-neutral-300 pl-6">
                {[
                  "NEW ENQUIRY",
                  "SALESPERSON BUSY",
                  "RESPONSE DELAYED",
                  "NO FOLLOW-UP",
                  "LEAD GOES COLD"
                ].map((step, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-neutral-400" />
                    <span className="text-neutral-600 text-xs font-mono font-bold tracking-widest uppercase">{step}</span>
                  </div>
                ))}
              </div>
              <h3 className="text-neutral-900 leading-[0.94] mb-4 font-heading font-black" style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)" }}>
                WE AUTOMATE THE GAP.
              </h3>
              <p className="text-neutral-600 text-base max-w-md leading-relaxed font-sans">
                BePrompter connects lead capture, AI qualification, CRM and automated follow-ups into a single seamless workflow. Your leads are engaged instantly, qualified automatically, and handed to sales when they are ready to buy.
              </p>
            </AnimReveal>
            <AnimReveal delay={0.2} direction="left">
               <TiltCard>
                 <div className="w-full aspect-square md:aspect-[4/3] bg-white border border-neutral-200 p-8 flex items-center justify-center relative overflow-hidden rounded-xl shadow-md">
                   <div className="relative z-10 flex flex-col gap-5 w-full max-w-sm">
                      <div className="bg-neutral-50 border border-neutral-200 p-4 rounded"><p className="text-neutral-500 text-xs font-bold font-mono">10:00 AM - WhatsApp Enquiry</p></div>
                      <div className="bg-neutral-50 border border-neutral-200 p-4 rounded"><p className="text-neutral-500 text-xs font-bold font-mono">11:30 AM - Salesperson Available</p></div>
                      <div className="bg-neutral-50 border border-neutral-200 p-4 rounded"><p className="text-neutral-500 text-xs font-bold font-mono">11:35 AM - Reply Sent</p></div>
                      <div className="bg-red-50 border border-red-200 p-4 rounded"><p className="text-red-700 text-xs font-bold font-mono uppercase text-center tracking-widest">Lead Lost to Competitor</p></div>
                   </div>
                 </div>
               </TiltCard>
            </AnimReveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: FLAGSHIP PRODUCT (THE REAL ESTATE AI LEAD SYSTEM)
          ========================================================= */}
      <section id="real-estate-ai-system" className="py-16 sm:py-28 lg:py-36 bg-white relative border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full text-center mb-12 sm:mb-20">
          <AnimReveal>
            <h2 className="text-neutral-900 leading-[0.94] mb-4 font-heading font-black" style={{ fontSize: "clamp(2.15rem, 8vw, 5rem)" }}>
              THE REAL ESTATE<br />AI LEAD SYSTEM
            </h2>
            <p className="text-neutral-500 text-sm font-mono font-bold tracking-[0.25em] uppercase">
              FROM FIRST ENQUIRY TO BOOKED SITE VISIT.
            </p>
          </AnimReveal>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-neutral-200 hidden md:block" />
          {[
            { step: "01", title: "AD / WEBSITE / WHATSAPP", desc: "A prospect sees your property ad and clicks to enquire on WhatsApp or your website." },
            { step: "02", title: "LEAD CAPTURE", desc: "The lead's contact information is instantly captured in your database." },
            { step: "03", title: "AI RESPONSE", desc: "Within seconds, an AI agent replies to the prospect, introducing the project." },
            { step: "04", title: "LEAD QUALIFICATION", desc: "The AI asks qualifying questions: budget, preferred location, property type (e.g., 3BHK)." },
            { step: "05", title: "CRM", desc: "The qualified data is pushed directly to your CRM (Salesforce, Zoho, etc.)." },
            { step: "06", title: "AUTOMATED FOLLOW-UP", desc: "If the lead goes cold, an automated follow-up sequence triggers to re-engage them." },
            { step: "07", title: "SALES TEAM ALERT", desc: "Once a lead is marked HOT, a notification is sent to the assigned salesperson." },
            { step: "08", title: "SITE VISIT", desc: "The salesperson takes over to finalize and book the site visit." },
          ].map((item, idx) => (
            <AnimReveal key={idx} delay={0.1}>
              <div className={`flex flex-col md:flex-row items-center gap-8 mb-16 ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className={`md:w-1/2 flex ${idx % 2 === 0 ? "justify-end text-right" : "justify-start text-left"}`}>
                  <div className="max-w-xs bg-neutral-50 border border-neutral-200 p-6 rounded-xl shadow-xs">
                    <h3 className="text-neutral-900 font-heading font-black mb-2 tracking-widest text-lg uppercase">{item.title}</h3>
                    <p className="text-neutral-600 text-sm leading-relaxed font-sans">{item.desc}</p>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-white border-2 border-neutral-900 shadow-sm flex items-center justify-center shrink-0 z-10 relative">
                  <span className="text-neutral-900 font-mono font-bold text-xs">{item.step}</span>
                </div>
                <div className="md:w-1/2" />
              </div>
            </AnimReveal>
          ))}
        </div>
      </section>

      <WarpDivider />

      {/* =========================================================
          SECTION 4: FIVE SERVICES ONLY
          ========================================================= */}
      <section className="py-24 lg:py-32 bg-[#fafafa] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <AnimReveal className="mb-16">
            <h2 className="text-neutral-900 leading-[0.92] mb-4 font-heading font-black" style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)" }}>
              OUR CORE SERVICES
            </h2>
            <p className="text-neutral-500 text-sm font-mono font-bold tracking-[0.25em] uppercase">
              BUILT FOR REAL ESTATE
            </p>
          </AnimReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                title: "PROPERTY LEAD GENERATION", 
                desc: "Generate qualified property enquiries through conversion-focused campaigns, landing pages and AI-assisted lead qualification.", 
                caps: ["lead-generation campaigns", "property landing pages", "enquiry forms", "AI lead qualification", "lead source tracking", "lead routing", "conversion funnels"]
              },
              { 
                title: "WHATSAPP & CRM AUTOMATION", 
                desc: "Capture, qualify and follow up with property enquiries automatically so fewer opportunities are forgotten.", 
                caps: ["WhatsApp lead capture", "instant responses", "AI qualification", "CRM integration", "automated follow-ups", "lead assignment", "site-visit reminders", "lead status tracking"]
              },
              { 
                title: "AI PROPERTY SALES AGENTS", 
                desc: "AI agents that answer buyer questions, qualify prospects and hand serious buyers to your sales team.", 
                caps: ["property questions", "budget collection", "location preference", "property type", "purchase timeline", "lead qualification", "property information", "appointment scheduling", "human handoff"]
              },
              { 
                title: "PROPERTY WEBSITES & LEAD FUNNELS", 
                desc: "Turn property traffic into enquiries and site visits with conversion-focused websites and landing pages.", 
                caps: ["property listings", "project pages", "property landing pages", "enquiry forms", "WhatsApp CTA", "call CTA", "lead capture", "analytics", "CRM integration", "site-visit booking"]
              },
              { 
                title: "WORKFLOW AUTOMATION", 
                desc: "Connect leads, CRM, WhatsApp and sales operations into one automated workflow.", 
                caps: ["Lead → CRM", "CRM → WhatsApp", "New enquiry → salesperson notification", "Qualified lead → sales team", "Site visit → reminder", "Inactive lead → follow-up", "Form submission → CRM"]
              }
            ].map((s, i) => (
              <AnimReveal key={s.title} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <div className="border border-neutral-200 bg-white p-8 h-full rounded-xl shadow-xs hover:shadow-md transition-shadow">
                    <h3 className="text-neutral-900 font-heading font-black mb-4 tracking-widest text-lg uppercase">{s.title}</h3>
                    <p className="text-neutral-600 text-sm leading-relaxed mb-6 font-sans">{s.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {s.caps.map(c => (
                        <span key={c} className="bg-neutral-50 border border-neutral-200 text-neutral-600 text-[10px] px-2 py-1 uppercase tracking-wider font-mono font-semibold rounded">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </AnimReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: HOW WE WORK
          ========================================================= */}
      <section id="how-it-works" className="py-16 sm:py-24 lg:py-32 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <AnimReveal className="mb-12 sm:mb-16">
            <h2 className="text-neutral-900 leading-[0.94] mb-4 font-heading font-black" style={{ fontSize: "clamp(2rem, 7vw, 4.5rem)" }}>
              FROM PROBLEM TO DEPLOYMENT.
            </h2>
            <p className="text-neutral-500 text-sm font-mono font-bold tracking-[0.25em] uppercase">
              HOW WE WORK
            </p>
          </AnimReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-neutral-200">
            {[
              { n: "01", title: "DISCOVER", desc: "We understand your current lead and sales workflow." },
              { n: "02", title: "DESIGN",   desc: "We identify where AI and automation can remove repetitive work." },
              { n: "03", title: "BUILD",    desc: "We build and integrate the system around your existing tools." },
              { n: "04", title: "OPTIMIZE", desc: "We monitor, improve and refine the workflow after deployment." },
            ].map((p, i) => (
              <motion.div
                key={p.n}
                className="p-8 border-b md:border-b-0 md:border-r border-neutral-200 last:border-r-0 group hover:bg-neutral-50 transition-colors"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <p className="text-neutral-200 font-heading font-black leading-none mb-4 group-hover:text-neutral-300 transition-colors" style={{ fontSize: "3.5rem" }}>{p.n}</p>
                <h3 className="text-neutral-900 font-heading font-black mb-2 text-xl tracking-widest uppercase">{p.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed font-sans">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: WHO WE SERVE & CTA
          ========================================================= */}
      <section className="py-16 sm:py-28 lg:py-36 bg-neutral-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <AnimReveal>
            <h2 className="text-neutral-900 font-heading font-black leading-[0.94] mb-6" style={{ fontSize: "clamp(2rem, 7.5vw, 5.5rem)" }}>
              HOW MANY LEADS ARE YOU LOSING TO MANUAL FOLLOW-UP?
            </h2>
            <h3 className="text-neutral-600 font-heading font-black leading-[0.96] mb-8 uppercase tracking-widest" style={{ fontSize: "clamp(1.25rem, 4vw, 2.5rem)" }}>
              SHOW US YOUR SALES WORKFLOW.
            </h3>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed mb-10 sm:mb-12 max-w-2xl mx-auto font-sans">
              Let's identify where your current lead workflow can be automated. Tell us how you currently handle property enquiries, and we'll identify where AI and automation could improve your workflow.
            </p>
            
            <div className="flex justify-center">
               <MagneticButton
                 onClick={() => onNavigate("contact")}
                 className="inline-flex items-center gap-3 bg-neutral-900 text-white text-xs sm:text-sm font-heading font-black tracking-widest uppercase px-6 sm:px-12 py-4 sm:py-5 rounded-sm shadow-sm hover:bg-black transition-colors"
               >
                 GET A FREE AI WORKFLOW AUDIT <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
               </MagneticButton>
            </div>
          </AnimReveal>
        </div>
      </section>

    </div>
  );
}
