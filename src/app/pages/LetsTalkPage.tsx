import { motion } from "motion/react";
import { Phone, Calendar } from "lucide-react";

export function LetsTalkPage() {
  return (
    <div className="bg-white min-h-screen text-neutral-900 pt-32 pb-24 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-100 opacity-60 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-neutral-900 leading-[0.92] mb-6 font-black" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
            LET'S <span className="text-neutral-400">TALK</span>
          </h1>
          <p className="text-neutral-600 text-lg leading-relaxed max-w-xl mx-auto mb-16" style={{ fontFamily: "'Inter', sans-serif" }}>
            Choose the most convenient way to connect with our automation experts. We're ready to help scale your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Option 1: Call Us */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative bg-[#fafafa] border border-neutral-200 rounded-2xl p-10 flex flex-col items-center text-center h-full shadow-xs hover:shadow-md hover:border-neutral-300 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-white border border-neutral-200 flex items-center justify-center mb-6 shadow-xs group-hover:scale-105 transition-transform">
              <Phone size={24} className="text-neutral-900" />
            </div>
            <h2 className="text-2xl font-black text-neutral-900 mb-4 uppercase tracking-wider" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Call Us Directly</h2>
            <p className="text-neutral-600 text-sm mb-8 flex-grow" style={{ fontFamily: "'Inter', sans-serif" }}>
              Need immediate assistance or prefer a quick chat? Call our team right now.
            </p>
            <a
              href="tel:+918200851975"
              className="bg-neutral-900 hover:bg-black text-white text-xs font-black tracking-widest uppercase px-8 py-4 transition-all shadow-sm rounded-sm w-full block"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              +91 8200851975
            </a>
          </motion.div>

          {/* Option 2: Book a Meeting */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative bg-[#fafafa] border border-neutral-200 rounded-2xl p-10 flex flex-col items-center text-center h-full shadow-xs hover:shadow-md hover:border-neutral-300 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center mb-6 text-sky-600 shadow-xs group-hover:scale-105 transition-transform">
              <Calendar size={24} className="text-sky-600" />
            </div>
            <h2 className="text-2xl font-black text-neutral-900 mb-4 uppercase tracking-wider" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Book a Strategy Call</h2>
            <p className="text-neutral-600 text-sm mb-8 flex-grow" style={{ fontFamily: "'Inter', sans-serif" }}>
              Schedule a dedicated 30-minute meeting to discuss your goals in depth via Google Meet.
            </p>
            <button
              onClick={() => window.open("https://cal.id/kalpvruksh-ai", "_blank")}
              className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-black tracking-widest uppercase px-8 py-4 transition-all shadow-sm rounded-sm w-full"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              SCHEDULE NOW
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
