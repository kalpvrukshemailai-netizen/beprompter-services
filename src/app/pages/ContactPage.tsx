import { useState } from "react";
import { motion } from "motion/react";
import { supabase } from "@/lib/supabase";
import { MapPin } from "lucide-react";
import {
  ContactSection,
  type ContactFormValues,
} from "@/app/components/ui/contact";

const SERVICES_LIST = [
  "Website / Shopify",
  "Mobile App (Flutter / RN)",
  "WhatsApp AI Bot",
  "WhatsApp-to-CRM",
  "AI Video & Meta Ads",
  "Technical SEO",
  "Internal Brain KB",
  "Custom Development",
  "Other",
];

// Existing Google Apps Script backup endpoint
const SHEET_ENDPOINT =
  "https://script.google.com/macros/s/AKfycby4YSqhMQ_Vv5GZs84NSbA7lh6m0EvG_I-3QpiNfbNNE4GEjuukXEOWA8Rkn7FyZquWVg/exec";

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: ContactFormValues) => {
    setLoading(true);
    setError(null);

    const selectedServices =
      data.projectType.length > 0 ? data.projectType.join(", ") : "General Inquiry";

    try {
      // 1. Insert into Supabase leads table
      const { error: supabaseError } = await supabase.from("leads").insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company_name: data.company,
        service_interest: selectedServices,
        message: data.message,
      });

      if (supabaseError) {
        console.error("Supabase Error:", supabaseError);
      }

      // 2. Insert into Google Sheets backup
      await fetch(SHEET_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submittedAt: new Date().toISOString(),
          name: data.name,
          email: data.email,
          phone: data.phone || "",
          company: data.company || "",
          service: selectedServices,
          message: data.message,
        }),
      });

      setSent(true);
    } catch {
      setError("Something went wrong. Please try again or email support@beprompter.in directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen text-neutral-900">
      <ContactSection
        kicker="BEPROMPTER TECHNOLOGY PVT. LTD. · GET IN TOUCH"
        title="We can turn your dream project into reality."
        subtitle="Need a Shopify storefront, Flutter or React Native mobile app, WhatsApp AI system, or organic distribution engine? Send us a brief and our founders will reply within one business day."
        mainMessage="Let's talk! Tell us about your build."
        contactEmail="support@beprompter.in"
        contactPhone="+91 8200851975"
        officeAddress="Shop No. 7, S.F. 3410, 3411, Behind Shethiya Building, Kalupur Chakla, Ahmedabad, Gujarat — 380001"
        hoursLabel="Mon–Fri, 9am–6pm IST"
        bookingUrl="https://cal.id/kalpvruksh-ai"
        bookingLabel="Schedule 30-min Strategy Call"
        backgroundImageSrc="/images/contact-bg.avif"
        projectTypeOptions={SERVICES_LIST}
        loading={loading}
        sent={sent}
        error={error}
        onReset={() => setSent(false)}
        onSubmit={handleSubmit}
      />

      {/* Response Time & Registered Studio Location Band */}
      <section className="bg-[#F4F7FD] border-t border-neutral-200 py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0B5CFF] font-semibold">
              TYPICAL RESPONSE TIMELINE
            </div>
            <div className="divide-y divide-neutral-100">
              {[
                ["Proposals & Architecture Audits", "Within 24 hours"],
                ["Founder Strategy Calls", "Same week"],
                ["Engineering Sprint Kickoff", "Within days"],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between py-3 text-sm">
                  <span className="text-neutral-600">{label}</span>
                  <span className="font-mono text-xs font-semibold text-[#0A0F1D] uppercase tracking-wider">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-[220px] bg-white border border-neutral-200 rounded-2xl relative overflow-hidden flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(11,92,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(11,92,255,0.06) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative z-10 text-center px-6">
              <motion.div
                className="w-12 h-12 rounded-full bg-[#F4F7FD] shadow-sm border border-blue-200 flex items-center justify-center mx-auto mb-3"
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <MapPin size={20} className="text-[#0B5CFF]" />
              </motion.div>
              <p
                className="text-[#0A0F1D] text-xl font-semibold"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Ahmedabad, India
              </p>
              <p className="text-neutral-500 text-xs font-mono uppercase tracking-wider mt-1">
                Kalupur Chakla · RoC-Ahmedabad
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
