"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { useState } from "react";
import QuickViewModal from "./quick-view-modal";

interface DestinationData {
  id: string;
  name: string;
  description: string;
  image: string;
  size: string;
}

export default function Destinations({ destinations }: { destinations: DestinationData[] }) {
  const [selectedQuickView, setSelectedQuickView] = useState<any>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);

  const handleQuickView = (e: React.MouseEvent, dest: any) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedQuickView(dest);
    setIsQuickViewOpen(true);
  };

  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
  });

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="destinations"
      ref={ref}
      className="py-16 md:py-20 bg-brand-navy px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-14 gap-8 px-4">
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="text-brand-saffron font-body text-sm uppercase tracking-[0.5em] block"
            >
              Exotic & Sacred Locations
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="font-heading text-4xl md:text-6xl text-white"
            >
              Featured{" "}
              <span className="text-brand-saffron italic">
                Destinations
              </span>
            </motion.h2>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-brand-saffron/40 font-body text-[10px] uppercase tracking-[0.4em] hidden md:block">
              Scroll to Explore
            </span>

            <Link 
              href="/destinations"
              className="text-brand-saffron font-body text-sm uppercase tracking-[0.2em] border-b border-brand-saffron/30 pb-2 hover:border-brand-saffron transition-all"
            >
              View All Destinations
            </Link>
          </div>
        </div>

        {/* Slider */}
        <div className="relative group">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-40 bg-brand-navy/80 backdrop-blur-md p-4 rounded-full text-brand-saffron border border-brand-saffron/20 opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center hover:bg-brand-saffron hover:text-brand-navy transition-all -ml-6"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-40 bg-brand-navy/80 backdrop-blur-md p-4 rounded-full text-brand-saffron border border-brand-saffron/20 opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center hover:bg-brand-saffron hover:text-brand-navy transition-all -mr-6"
          >
            <ChevronRight size={24} />
          </button>

          {/* Cards */}
          <div
            ref={scrollRef}
            className="flex overflow-x-auto no-scrollbar gap-6 pb-6 px-4 snap-x snap-mandatory scroll-smooth"
          >
            {destinations.map((dest, index) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  delay: index * 0.05 + 0.3,
                  duration: 0.8,
                }}
                className={`flex-shrink-0 snap-start overflow-hidden relative cursor-pointer group rounded-2xl ${dest.size === "large"
                    ? "w-[300px] md:w-[560px]"
                    : "w-[280px] md:w-[360px]"
                  } aspect-[4/5] md:aspect-[14/10]`}
              >
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 300px, 560px"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                <div className="absolute inset-0 border border-brand-saffron/0 group-hover:border-brand-saffron/30 m-4 md:m-8 rounded-xl transition-all duration-700 pointer-events-none" />

                <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 z-10">
                  <span className="text-brand-saffron/60 text-[10px] uppercase tracking-[0.3em] mb-2 block font-bold">
                    Sacred Journey
                  </span>

                  <h4 className="font-heading text-2xl md:text-4xl text-white mb-2 group-hover:text-brand-saffron transition-colors leading-tight pb-1">
                    {dest.name}
                  </h4>

                  <p className="text-white/70 text-xs md:text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 max-w-[300px] mb-4">
                    {dest.description.replace(/<[^>]*>/g, '').substring(0, 120)}...
                  </p>

                  <button 
                    onClick={(e) => handleQuickView(e, dest)}
                    className="flex items-center gap-2 px-6 py-3 bg-brand-saffron text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 shadow-xl hover:bg-brand-primary active:scale-[0.95]"
                  >
                    <Eye size={14} /> Quick Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <QuickViewModal 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
        destination={selectedQuickView} 
      />
    </section>
  );
}