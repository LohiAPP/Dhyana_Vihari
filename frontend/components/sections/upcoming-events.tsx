"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Calendar, ArrowRight, MapPin, Star } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface UpcomingEventsProps {
  events: any[];
}

export default function UpcomingEvents({ events }: UpcomingEventsProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  if (events.length === 0) return null;

  return (
    <section id="upcoming-events" className="py-24 bg-brand-light relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-saffron/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-brand-saffron font-body text-sm uppercase tracking-[0.5em] mb-4 block font-bold"
            >
              Divine Timeline
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-6xl text-brand-deep leading-tight"
            >
              Upcoming <span className="text-brand-saffron italic">Sacred Events</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-brand-deep/60 mt-6 font-body text-lg leading-relaxed italic"
            >
              Join our community in these specially curated spiritual gatherings and auspicious journeys.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Link 
              href="/destinations" 
              className="group flex items-center gap-3 text-brand-deep font-heading text-sm uppercase tracking-widest hover:text-brand-saffron transition-colors"
            >
              Explore All Journeys <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div 
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-brand-primary/5 flex flex-col md:flex-row h-full"
            >
              {/* Event Image */}
              <div className="relative w-full md:w-2/5 aspect-square md:aspect-auto overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-brand-saffron text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-brand-saffron/20">
                    Auspicious
                  </div>
                </div>
              </div>

              {/* Event Content */}
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-brand-saffron">
                      <Calendar size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">
                        {event.eventDate ? new Date(event.eventDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : 'TBA'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-brand-deep/40">
                      <Star size={12} className="fill-brand-saffron text-brand-saffron" />
                      <span className="text-[10px] font-bold tracking-tighter">{event.rating}</span>
                    </div>
                  </div>

                  <h3 className="font-heading text-2xl md:text-3xl text-brand-deep group-hover:text-brand-saffron transition-colors mb-4">
                    {event.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-brand-deep/60 mb-6">
                    <MapPin size={14} className="text-brand-primary" />
                    <span className="text-xs font-body italic">{event.location}</span>
                  </div>

                  <p className="text-brand-deep/50 text-sm font-body line-clamp-3 leading-relaxed mb-8">
                    {event.description}
                  </p>
                </div>

                <Link 
                  href={`/destinations/${event.id}`}
                  className="inline-flex items-center gap-4 text-brand-deep font-heading text-xs uppercase tracking-widest font-bold group/btn"
                >
                  <span className="relative">
                    View Event Details
                    <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-brand-saffron transition-all duration-300 group-hover/btn:w-full" />
                  </span>
                  <div className="w-10 h-10 rounded-full border border-brand-primary/10 flex items-center justify-center group-hover/btn:bg-brand-saffron group-hover/btn:border-brand-saffron group-hover/btn:text-white transition-all">
                    <ArrowRight size={16} />
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
