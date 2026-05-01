"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-24 md:py-40 bg-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Image Side */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative aspect-[4/5] md:aspect-square group"
        >
          <div className="absolute -inset-4 border border-brand-primary/10 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-700" />
          <div className="absolute inset-0 bg-brand-primary/5 group-hover:bg-transparent transition-colors duration-700 z-10" />
          <Image
            src="/about_spiritual.png"
            alt="Dhyana Vihari Philosophy"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover rounded-sm"
          />
          <div className="absolute bottom-10 -right-10 bg-brand-deep p-8 md:p-12 z-20 max-w-xs shadow-2xl border-l-4 border-brand-saffron">
            <span className="text-brand-saffron font-heading text-4xl block mb-2 tracking-tighter">15+</span>
            <span className="text-white/60 text-[10px] uppercase tracking-[0.2em]">Years of Divine Guidance</span>
          </div>
        </motion.div>

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="space-y-8"
        >
          <div>
            <span className="text-brand-primary font-body text-sm uppercase tracking-[0.4em] mb-4 block font-bold">Our Sacred Essence</span>
            <h2 className="font-heading text-4xl md:text-6xl text-brand-deep leading-tight">
              Where Devotion Meets <span className="text-brand-primary italic">Excellence.</span>
            </h2>
          </div>
          
          <p className="text-brand-deep/70 font-body text-lg leading-relaxed">
            Welcome to <span className="text-brand-primary font-semibold">Dhyana Vihari</span>, where every journey is lovingly designed to bring the heart closer to peace, devotion, and divine connection. Step beyond routine life and enter a world of sacred temples, holy rivers, and soul-nourishing experiences.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            <div className="space-y-3">
              <h4 className="font-heading text-brand-primary text-lg uppercase tracking-wider">Our Mission</h4>
              <p className="text-brand-deep/60 text-sm leading-relaxed">
                To offer spiritually uplifting travel rooted in reverence, simplicity, and transformation.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="font-heading text-brand-primary text-lg uppercase tracking-wider">Our Vision</h4>
              <p className="text-brand-deep/60 text-sm leading-relaxed">
                To create a peaceful atmosphere for prayer, darshan, and renewed connection with the divine presence.
              </p>
            </div>
          </div>

          <Link 
            href="/about"
            className="flex items-center gap-4 group pt-8 w-fit"
          >
            <span className="w-12 h-[1px] bg-brand-primary group-hover:w-20 transition-all duration-500" />
            <span className="font-heading text-sm uppercase tracking-widest text-brand-deep group-hover:text-brand-primary transition-colors">Discover Our Story</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
