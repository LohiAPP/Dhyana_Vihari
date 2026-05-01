"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, Sunrise, Cloud, Waves, History, ArrowRight } from "lucide-react";

import { offerings } from "@/lib/data";

export default function Offerings() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <section id="offerings" className="py-24 md:py-32 bg-brand-light px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-brand-primary font-body text-sm uppercase tracking-[0.5em] mb-4 block font-bold"
          >
            Sacred Paths
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-6xl text-brand-deep"
          >
            Spiritual Tour <span className="text-brand-primary italic">Offerings</span>
          </motion.h2>
        </div>

        <div 
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {offerings.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
              className="group relative bg-white p-8 md:p-10 border border-brand-primary/5 hover:border-brand-primary/20 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-xl"
            >
              {/* Background Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-sky/5 rounded-full blur-3xl group-hover:bg-brand-sky/15 transition-all duration-700" />
              
              <item.icon className="text-brand-saffron mb-8 group-hover:scale-110 transition-transform duration-500" size={40} strokeWidth={1.5} />
              
              <h3 className="font-heading text-2xl text-brand-deep mb-4 group-hover:text-brand-primary transition-colors">
                {item.title}
              </h3>
              
              <p className="text-brand-deep/60 text-sm leading-relaxed mb-8 font-body">
                {item.description}
              </p>
              
              <button 
                suppressHydrationWarning
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-primary font-bold group/btn"
              >
                Learn More 
                <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>

              {/* Decorative Border */}
              <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-brand-saffron group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
