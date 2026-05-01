"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicAbout from "@/components/sections/cinematic-about";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect for Hero
      gsap.to(".hero-bg", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-text", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Text animations on load
      gsap.fromTo(
        ".hero-title",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power3.out", delay: 0.5 }
      );

      gsap.fromTo(
        ".hero-desc",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power3.out", delay: 1 }
      );

      gsap.fromTo(
        ".hero-sub",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power3.out", delay: 1.5 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-brand-light">
      
      {/* SECTION 1: HERO (PARALLAX + CINEMATIC) */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with Ken Burns & Parallax */}
        <div className="hero-bg absolute inset-0 -z-10 scale-110 animate-kenburns">
          <Image
            src="https://images.unsplash.com/photo-1518241393678-e5a212560501?auto=format&fit=crop&w=1920&q=80"
            alt="Spiritual Sunrise"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/80 via-brand-deep/60 to-brand-light" />
        </div>

        {/* Floating Particles (Subtle) */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-brand-primary rounded-full animate-float" />
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-brand-saffron rounded-full animate-float [animation-delay:2s]" />
          <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-white rounded-full animate-float [animation-delay:4s]" />
        </div>

        {/* Content */}
        <div className="hero-text text-center max-w-4xl px-6 text-white space-y-6 z-10">
          <h1 className="hero-title font-heading text-4xl md:text-7xl text-brand-primary tracking-wider leading-tight">
            A Journey Guided by <br /> Wisdom & Gratitude
          </h1>
          <p className="hero-desc font-body text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto italic">
            "With heartfelt gratitude to Brahmarshi Patriji, the founder of the Pyramid Spiritual Societies Movement, who has shown the spiritual path and made lakhs of people aware of the importance of meditation..."
          </p>
          <div className="hero-sub pt-4">
            <span className="text-brand-saffron font-heading text-xl md:text-2xl tracking-widest block mb-2">My name is</span>
            <span className="text-white font-bold text-3xl md:text-4xl tracking-wide">Prasad Pilla</span>
          </div>
        </div>
      </section>

      {/* SECTIONS 2-6 */}
      <CinematicAbout />

      {/* Add global styles for Ken Burns if not present */}
      <style jsx global>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-kenburns {
          animation: kenburns 20s ease-out infinite alternate;
        }
      `}</style>

    </main>
  );
}
