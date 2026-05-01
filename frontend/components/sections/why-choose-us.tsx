"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Map, Heart, Users, Sparkles } from "lucide-react";

import { features } from "@/lib/data";

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 md:py-32 bg-white px-6 md:px-12 border-t border-brand-primary/5">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        
        {/* Left Side: Title & Description */}
        <div className="lg:w-1/3 space-y-6">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-brand-primary font-body text-sm uppercase tracking-[0.4em] block font-bold"
          >
            Why Choose Us
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl text-brand-deep leading-tight"
          >
            The Dhyana Vihari <br/>
            <span className="text-brand-primary italic">Difference</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-brand-deep/60 text-lg leading-relaxed"
          >
            We don't just organize tours; we facilitate sacred encounters. Our commitment to modern luxury and devotion ensures a journey like no other.
          </motion.p>
        </div>

        {/* Right Side: Features Grid */}
        <div 
          ref={ref}
          className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 + 0.5 }}
              className="flex gap-6 items-start group"
            >
              <div className="p-4 bg-brand-light rounded-2xl group-hover:bg-brand-primary transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-brand-primary/20">
                <feature.icon className="text-brand-primary group-hover:text-white transition-colors" size={28} />
              </div>
              <div className="space-y-2">
                <h4 className="font-heading text-lg text-brand-deep group-hover:text-brand-primary transition-colors">{feature.title}</h4>
                <p className="text-brand-deep/50 text-sm leading-relaxed font-body">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
