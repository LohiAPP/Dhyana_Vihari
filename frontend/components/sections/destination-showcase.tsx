"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Star, Play, Calendar, Bell } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { useConsultation } from "@/components/providers/consultation-provider";

interface DestinationShowcaseProps {
  destinations: {
    id: string;
    name: string;
    location: string;
    description: string;
    image: string;
    rating: number;
    isEvent: boolean;
    eventDate: Date | null;
  }[];
}

export default function DestinationShowcase({ destinations }: DestinationShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { openConsultation } = useConsultation();

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const activeDest = destinations[activeIndex];

  return (
    <section id="featured-showcase" className="relative h-screen lg:h-[90vh] min-h-[750px] w-full bg-brand-deep overflow-hidden flex flex-col pt-20">
      
      {/* --- Main Showcase Background Layer --- */}
      <div className="absolute inset-0 z-0 h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Ken Burns Effect on Background */}
            <motion.div
              animate={{
                scale: [1.05, 1.1],
                x: [0, -15],
                y: [0, -8],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
              className="relative w-full h-full"
            >
              <Image
                src={activeDest.image}
                alt={activeDest.name}
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </motion.div>
            
            {/* Cinematic Overlays */}
            <div className="absolute inset-0 bg-brand-deep/50 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/80 via-transparent to-brand-deep/60 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-transparent to-transparent z-10" />
            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] z-10" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- Main Content Stage (70-75% height) --- */}
      <div className="relative z-20 flex-[3] flex flex-col justify-center px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6 md:space-y-8"
            >
              {/* Meta Detail */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-brand-saffron/10 backdrop-blur-md px-4 py-2 border border-brand-saffron/20 rounded-full">
                   <MapPin size={16} className="text-brand-saffron" />
                   <span className="text-brand-saffron font-body text-xs uppercase tracking-[0.4em] font-bold">
                     {activeDest.location}
                   </span>
                </div>
                 <div className="flex items-center gap-2 bg-brand-deep/40 backdrop-blur-md px-4 py-2 border border-white/10 rounded-full">
                    <Star size={14} className="fill-brand-saffron text-brand-saffron" />
                    <span className="text-brand-light text-xs font-bold tracking-widest">{activeDest.rating} Rating</span>
                 </div>
                 {activeDest.isEvent && activeDest.eventDate && (
                    <div className="flex items-center gap-2 bg-brand-saffron text-white px-4 py-2 rounded-full shadow-lg shadow-brand-saffron/20 animate-pulse">
                       <Calendar size={14} />
                       <span className="text-xs font-bold uppercase tracking-wider">
                         {new Date(activeDest.eventDate).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}
                       </span>

                    </div>
                 )}
               </div>

              {/* Title & Tagline */}
              <div className="space-y-2 md:space-y-4">
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-heading text-4xl md:text-8xl lg:text-9xl text-brand-light leading-none tracking-tighter uppercase premium-text-shadow"
                >
                  {activeDest.name}
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-brand-saffron font-body text-base md:text-2xl italic tracking-wide premium-text-shadow flex items-center gap-2"
                >
                  {activeDest.isEvent ? (
                    <>
                      <Bell size={20} className="fill-brand-saffron" />
                      Upcoming Spiritual Event
                    </>
                  ) : (
                    "Featured Sacred Destination of the Month"
                  )}
                </motion.p>
              </div>

              {/* Description (Constrained Width) */}
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-brand-light/80 text-sm md:text-xl max-w-[600px] leading-relaxed font-body premium-text-shadow"
              >
                {activeDest.description}
              </motion.p>

              {/* CTA Group */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center gap-6 pt-4"
              >
                <button 
                  suppressHydrationWarning
                  onClick={openConsultation}
                  className="w-full sm:w-auto px-10 py-4 bg-brand-saffron text-white font-heading text-xs md:text-sm uppercase tracking-[0.3em] font-bold hover:bg-brand-primary transition-all shadow-xl hover:shadow-brand-saffron/20 flex items-center justify-center gap-3 group"
                >
                  Book This Journey <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <button 
                  suppressHydrationWarning
                  className="w-full sm:w-auto px-10 py-4 border border-white/20 text-brand-light font-heading text-xs md:text-sm uppercase tracking-[0.3em] hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                >
                  <Play size={16} /> Watch Film
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* --- Bottom Thumbnail Navigation Track (25-30% height) --- */}
      <div className="relative z-30 w-full flex-1 flex flex-col justify-end pb-4">
        <div className="bg-gradient-to-t from-brand-deep via-brand-deep/80 to-transparent pt-12 pb-4 px-6 md:px-12 relative group/track">
          {/* Navigation Arrows */}
          <button 
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-40 bg-brand-deep/60 backdrop-blur-md p-3 rounded-full text-white border border-white/10 opacity-0 group-hover/track:opacity-100 hidden md:flex items-center justify-center hover:bg-brand-saffron transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-40 bg-brand-deep/60 backdrop-blur-md p-3 rounded-full text-white border border-white/10 opacity-0 group-hover/track:opacity-100 hidden md:flex items-center justify-center hover:bg-brand-saffron transition-all"
          >
            <ChevronRight size={24} />
          </button>

          <div 
            ref={scrollRef}
            className="max-w-[1800px] mx-auto overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory"
          >
            <div className="flex gap-4 md:gap-6 pb-4">
              {destinations.map((dest, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  suppressHydrationWarning
                  key={dest.id}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "relative flex-shrink-0 w-[140px] md:w-[220px] aspect-[4/3] rounded-xl overflow-hidden cursor-pointer transition-all duration-500",
                    isActive 
                      ? "scale-105 border-2 border-brand-saffron shadow-[0_0_20px_rgba(229,138,44,0.3)] z-10" 
                      : "opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-105 border border-white/10"
                  )}
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 768px) 140px, 220px"
                    className="object-cover"
                  />
                  <div className={cn(
                    "absolute inset-0 transition-all duration-500",
                    isActive ? "bg-brand-deep/20" : "bg-brand-deep/40"
                  )} />
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <span className={cn(
                      "font-heading text-xs md:text-sm uppercase tracking-widest text-brand-light transition-colors",
                      isActive ? "text-brand-saffron" : "text-brand-light"
                    )}>
                      {dest.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Navigation Indicator / Meta */}
        <div className="max-w-[1800px] mx-auto mt-2 flex justify-between items-center text-brand-saffron/40 text-[10px] uppercase tracking-[0.5em] font-bold">
           <span>0{activeIndex + 1} / 0{destinations.length}</span>
           <div className="hidden md:flex gap-2">
              <div className="w-12 h-[1px] bg-brand-saffron/20" />
              <span>Cinematic Explorer</span>
           </div>
        </div>
        </div>
      </div>

      {/* --- Background Decorative Element --- */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none rotate-90">
        <span className="font-heading text-[20vw] text-brand-saffron uppercase tracking-[1em] whitespace-nowrap">PILGRIMAGE</span>
      </div>

    </section>
  );
}
