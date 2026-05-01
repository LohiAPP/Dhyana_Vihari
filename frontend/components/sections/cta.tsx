"use client";

import { motion } from "framer-motion";
import { useConsultation } from "@/components/providers/consultation-provider";

export default function CTA() {
  const { openConsultation } = useConsultation();
  return (
    <section 
      id="contact"
      className="py-24 md:py-40 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #B88312 0%, #D8AF37 35%, #C47C1F 100%)"
      }}
    >
      {/* Radial Lighting / Vignette */}
      <div className="absolute inset-0 z-0 pointer-events-none" 
        style={{
          background: "radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 70%)"
        }}
      />

      {/* Textured Overlays */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

      {/* Decorative Background Text (Watermark) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.span 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.05, scale: 0.88 }}
          transition={{ duration: 2 }}
          className="font-heading text-[15vw] md:text-[20vw] text-white leading-none uppercase blur-[2px] select-none"
        >
          DIVINE
        </motion.span>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-white/70 font-body text-sm md:text-base uppercase tracking-[0.5em] mb-6 block font-bold transition-all hover:tracking-[0.6em] cursor-default">
            Your Soul&apos;s Calling
          </span>
          <h2 className="font-heading text-5xl md:text-8xl text-white mb-8 leading-[1.1] tracking-tight premium-text-shadow">
            Begin Your Divine <br />
            <span className="italic text-brand-navy/90 mix-blend-multiply opacity-80">Journey Today</span>
          </h2>
          
          {/* Subtle Divider Line */}
          <div className="w-24 h-[1px] bg-white/30 mx-auto mb-10 relative overflow-hidden">
             <motion.div 
               animate={{ x: ["-100%", "100%"] }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"
             />
          </div>

          <p className="text-white/90 font-body text-xl md:text-2xl max-w-3xl mx-auto italic leading-relaxed drop-shadow-sm">
            &quot;A sacred journey does not simply take you to a holy place - it brings you closer to the light within.&quot;
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6"
        >
          <button 
            suppressHydrationWarning
            onClick={openConsultation}
            className="w-full sm:w-auto px-12 py-5 bg-gradient-to-br from-brand-saffron to-[#D47A1F] text-white font-heading text-sm md:text-base uppercase tracking-[0.3em] font-bold transition-all duration-300 shadow-[0_10px_30px_rgba(184,131,18,0.3)] hover:shadow-[0_15px_40px_rgba(184,131,18,0.5)] hover:-translate-y-1 hover:scale-105 active:scale-95 group flex items-center justify-center gap-3 rounded-sm"
          >
            Book Your Seat Now
          </button>
          <button 
            suppressHydrationWarning
            className="w-full sm:w-auto px-12 py-5 backdrop-blur-md bg-white/10 border border-white/20 text-white font-heading text-sm md:text-base uppercase tracking-[0.3em] transition-all duration-300 hover:bg-white/20 hover:border-white/40 rounded-sm"
          >
            Download Itinerary
          </button>
        </motion.div>
      </div>
    </section>
  );
}
