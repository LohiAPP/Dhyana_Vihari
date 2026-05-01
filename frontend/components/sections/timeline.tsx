"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

import { timelineSteps as steps } from "@/lib/data";

export default function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 md:py-40 bg-white px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-brand-primary font-body text-sm uppercase tracking-[0.4em] mb-4 block font-bold"
          >
            The Journey Experience
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-6xl text-brand-deep"
          >
            A Path of <span className="text-brand-primary italic">Transformation</span>
          </motion.h2>
        </div>

        <div 
          ref={ref}
          className="relative flex flex-col md:flex-row justify-between items-start gap-12"
        >
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[60px] left-0 w-full h-[1px] bg-brand-primary/10 z-0">
            <motion.div 
              initial={{ width: 0 }}
              animate={isInView ? { width: "100%" } : {}}
              transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
              className="h-full bg-brand-primary"
            />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 + 0.8 }}
              className="relative z-10 flex-1 group"
            >
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center text-white font-heading text-2xl mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl border border-brand-primary/20">
                  {step.number}
                </div>
                <h4 className="font-heading text-xl text-brand-deep mb-4 uppercase tracking-widest group-hover:text-brand-primary transition-colors">{step.title}</h4>
                <p className="text-brand-deep/60 text-sm leading-relaxed max-w-[250px] font-body">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -rotate-12 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[200px] font-heading text-brand-primary uppercase tracking-[1em] whitespace-nowrap">DHYANA VIHARI</span>
      </div>
    </section>
  );
}
