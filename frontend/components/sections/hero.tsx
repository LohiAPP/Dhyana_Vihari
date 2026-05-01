"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useConsultation } from "@/components/providers/consultation-provider";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { openConsultation } = useConsultation();
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Mouse follow glow effect
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      gsap.to(".mouse-glow", {
        x: clientX,
        y: clientY,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    // GSAP Parallax for the foreground text
    gsap.to(titleRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      y: 100,
      opacity: 0.5,
      scale: 0.9,
    });

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-deep">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 hero-gradient-overlay z-10" />
        <Image
          src="/hero_temple_sunrise_1776141990068.png"
          alt="Sacred Temple at Sunrise"
          fill
          sizes="100vw"
          priority
          className="object-cover transition-transform duration-1000"
        />
      </motion.div>

      {/* Floating Particles / Glow Overlay */}
      <div className="mouse-glow fixed w-[500px] h-[500px] bg-brand-sky/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2 z-20" />

      {/* Content */}
      <div className="relative z-30 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-brand-saffron font-body text-sm md:text-base font-bold uppercase tracking-[0.8em] mb-6 block premium-text-shadow">
            Welcome to Dhyana Vihari
          </span>
          <h1 
            ref={titleRef}
            className="font-heading text-5xl md:text-8xl text-brand-light mb-8 leading-tight tracking-tight premium-text-shadow"
          >
            Sacred Journeys.<br />
            <span className="text-brand-saffron italic">Divine</span> Experiences.
          </h1>
          <p className="text-brand-light/90 font-body text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed italic premium-text-shadow">
            "Awaken your soul through pilgrimage, devotion, and spiritual exploration."
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link 
              href="/destinations"
              className="px-10 py-4 bg-brand-saffron text-white font-heading text-sm uppercase tracking-widest hover:bg-brand-primary transition-all shadow-xl hover:shadow-brand-saffron/20 relative group overflow-hidden flex items-center justify-center"
            >
              <span className="relative z-10">Explore Tours</span>
              <div className="absolute inset-0 bg-brand-primary translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </Link>
            <button 
              suppressHydrationWarning
              onClick={openConsultation}
              className="px-10 py-4 border border-brand-saffron/40 text-brand-saffron font-heading text-sm uppercase tracking-widest hover:border-brand-saffron transition-all backdrop-blur-sm"
            >
              Book Consultation
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4"
      >
        <span className="text-brand-sky/60 text-[10px] uppercase tracking-[0.3em] font-body">Scroll to Explore</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-sky/60 to-transparent" />
      </motion.div>
    </section>
  );
}
