"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicAbout() {
  const containerRef = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  const section5Ref = useRef<HTMLDivElement>(null);
  const section6Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section 2: Meditation Journey
      gsap.fromTo(
        ".journey-image",
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section2Ref.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".journey-text",
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section2Ref.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Section 3: Gurus & Gratitude
      gsap.fromTo(
        ".guru-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.3,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section3Ref.current,
            start: "top 75%",
          },
        }
      );

      // Section 4: Origin Story (Parallax Background)
      gsap.to(".origin-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: section4Ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Section 5: Mission & Experience
      gsap.fromTo(
        ".mission-card",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section5Ref.current,
            start: "top 80%",
          },
        }
      );

      // Section 6: Journeys
      gsap.fromTo(
        ".journey-card",
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: section6Ref.current,
            start: "top 85%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const gurus = [
    "Brahmarshi Patriji",
    "Dr. G.K.",
    "Srinivasa Reddy Garu",
    "Vamsi Garu",
    "Pyramid Masters"
  ];

  const missionItems = [
    "Nature exploration",
    "Meditation",
    "Spiritual knowledge",
    "Comfortable bus travel",
    "Accommodation",
    "Delicious sattvic vegetarian food",
    "Fun activities like games and songs"
  ];

  const sacredJourneys = [
    { title: "Himalayas", desc: "Mahavatar Babaji Yatra (Buddha Pournima)" },
    { title: "South India", desc: "Powerful Temples" },
    { title: "Odisha", desc: "Jagannath & Sun Temple" },
    { title: "Dwarka", desc: "Krishna's Kingdom" },
    { title: "Kamakhya", desc: "Goddess Energy" },
    { title: "Meghalaya", desc: "Nature's Paradise" }
  ];

  return (
    <div ref={containerRef} className="bg-brand-light font-body text-brand-deep overflow-hidden">
      
      {/* SECTION 2: MEDITATION JOURNEY */}
      <section ref={section2Ref} className="py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="journey-image relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80"
            alt="Meditation Journey"
            fill
            className="object-cover"
          />
        </div>
        <div className="journey-text space-y-6">
          <h2 className="font-heading text-4xl md:text-5xl text-brand-deep">A Life Dedicated to Meditation</h2>
          <p className="text-lg text-brand-deep/80 leading-relaxed">
            Since 1999, I have been practicing Pyramid Meditation and spreading awareness about the importance of meditation to many people. We have conducted numerous vegetarian rallies and meditation programs.
          </p>
        </div>
      </section>

      {/* SECTION 3: GURUS & GRATITUDE */}
      <section ref={section3Ref} className="py-24 md:py-40 bg-brand-deep text-white px-6 md:px-12 text-center relative">
        <div className="absolute bottom-0 left-1/4 right-1/4 h-[1px] bg-brand-primary/20" />


        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="font-heading text-4xl md:text-5xl text-brand-primary">Guided by Great Masters</h2>
          <p className="text-xl text-white/90 italic leading-relaxed">
            "I express my sincere gratitude to my Guru, Brahmarshi Patriji, who provided me with spiritual knowledge through meditation; to Dr. G.K., founder of Spiritual Tablets; to Srinivasa Reddy Garu, founder of Swadhyaya Yoga; to Vamsi Garu, founder of Sadguru Spiritual Movement; and to every Pyramid Master."
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-8">
            {gurus.map((guru, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(212, 175, 55, 0.4)" }}
                className="guru-item px-6 py-3 bg-white/10 rounded-full border border-brand-primary/30 backdrop-blur-sm cursor-pointer"
              >
                <span className="text-brand-primary font-semibold">{guru}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ORIGIN STORY */}
      <section ref={section4Ref} className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden bg-brand-deep">
        <div className="origin-bg absolute inset-0 -z-10">

          <Image
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80"
            alt="Origin Story"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-deep/70 backdrop-blur-sm" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center px-6 text-white space-y-6">
          <h2 className="font-heading text-4xl md:text-6xl text-brand-primary">The Birth of Dhyana Vihari</h2>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            Among the 18 principles of PSSM, “Nature Walk” is one. Personally, spending time in nature is my hobby. I had the opportunity to participate in trekking programs with Patriji. From then on, traveling with fellow meditators and going on treks created a deep connection and better understanding of these places.
          </p>
          <p className="text-brand-primary font-heading text-2xl mt-4">Established in 2013</p>
        </div>
      </section>

      {/* SECTION 5: MISSION & EXPERIENCE */}
      <section ref={section5Ref} className="py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-heading text-4xl md:text-5xl text-brand-deep">Experience the Energy of Sacred Journeys</h2>
          <p className="text-lg text-brand-saffron font-semibold italic">“Meditation means focusing on the breath”</p>
          <p className="text-brand-deep/70">We conduct these journeys with spiritual messages and supreme bliss.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {missionItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.02 }}
              className="mission-card p-8 bg-white rounded-2xl shadow-xl border border-brand-light hover:border-brand-primary/20 transition-all duration-300 flex items-center gap-4 cursor-pointer"
            >
              <div className="w-4 h-4 bg-brand-saffron rounded-full flex-shrink-0" />
              <span className="font-semibold text-lg text-brand-deep">{item}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 6: JOURNEYS */}
      <section ref={section6Ref} className="py-24 md:py-40 bg-brand-deep text-white px-6 md:px-12">

        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-brand-primary text-center mb-16">Sacred Journeys Across India</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sacredJourneys.map((journey, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(235, 138, 44, 0.3)" }}
                className="journey-card p-8 bg-brand-deep/50 rounded-2xl border border-white/10 backdrop-blur-sm cursor-pointer space-y-4"
              >
                <h3 className="font-heading text-2xl text-brand-saffron">{journey.title}</h3>
                <p className="text-white/80">{journey.desc}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-center mt-16 text-white/60 italic text-sm">
            We express our heartfelt gratitude to everyone who has participated in and supported us in these journeys.
          </p>
        </div>
      </section>

    </div>
  );
}
