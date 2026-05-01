"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, MapPin, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DestinationsGalleryProps {
  destinations: any[];
  categories: any[];
}

export default function DestinationsGallery({ destinations, categories }: DestinationsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredDestinations = activeCategory === "all"
    ? destinations
    : destinations.filter(dest => 
        dest.categories.some((cat: any) => cat.id === activeCategory)
      );

  return (
    <div className="space-y-12">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
            activeCategory === "all"
              ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/20"
              : "bg-brand-light text-brand-deep hover:bg-brand-primary/10"
          }`}
        >
          All Locations
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              activeCategory === cat.id
                ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/20"
                : "bg-brand-light text-brand-deep hover:bg-brand-primary/10"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredDestinations.map((dest: any) => (
            <motion.div
              layout
              key={dest.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group relative flex flex-col bg-brand-light rounded-[3rem] overflow-hidden transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-primary/5 active:scale-[0.98]"
            >
              {/* Image Area */}
              <div className="relative h-72 overflow-hidden">
                <Image 
                  src={dest.image} 
                  alt={dest.name} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent opacity-60" />
                
                <div className="absolute top-6 left-6 flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full">
                   <Star size={12} className="fill-brand-saffron text-brand-saffron" />
                   <span className="text-[10px] font-bold text-brand-deep uppercase tracking-tighter">{dest.rating}</span>
                </div>

                {/* Category Tags */}
                <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                  {dest.categories.slice(0, 2).map((cat: any) => (
                    <span key={cat.id} className="px-3 py-1 bg-brand-primary/80 backdrop-blur-md text-white text-[8px] font-bold uppercase tracking-widest rounded-full">
                      {cat.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-10 space-y-4 flex flex-col flex-grow">
                <div className="space-y-1">
                  <span className="text-brand-primary/60 font-body text-[10px] uppercase tracking-[0.3em] font-bold block">
                    {dest.location}
                  </span>
                  <h3 className="font-heading text-3xl text-brand-deep group-hover:text-brand-primary transition-colors">
                    {dest.name}
                  </h3>
                </div>

                <p className="text-brand-deep/50 text-sm leading-relaxed line-clamp-3 font-body">
                  {dest.description.replace(/<[^>]*>/g, '')}
                </p>

                <div className="pt-6 mt-auto">
                  <Link 
                    href={`/destinations/${dest.id}`}
                    className="flex items-center justify-between w-full h-14 px-8 bg-white border border-brand-primary/5 rounded-2xl group/btn hover:bg-brand-primary hover:text-white transition-all transform duration-500 shadow-sm"
                  >
                     <span className="font-heading text-[10px] uppercase tracking-[0.2em] font-bold">Journey Details</span>
                     <ArrowRight size={18} className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredDestinations.length === 0 && (
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="py-32 text-center space-y-6"
         >
            <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mx-auto text-brand-primary/20">
              <Sparkles size={40} />
            </div>
            <p className="text-brand-deep/30 italic font-body text-lg">No sacred destinations found in this category yet...</p>
         </motion.div>
      )}
    </div>
  );
}
