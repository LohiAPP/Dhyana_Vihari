"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";

import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-40 bg-brand-light px-6 md:px-12 relative overflow-hidden">
      {/* Decorative Symbols */}
      <Quote className="absolute top-20 right-20 text-brand-primary/5 w-60 h-60 -rotate-12" />

      <div className="max-w-4xl mx-auto text-center">
        <span className="text-brand-primary font-body text-sm uppercase tracking-[0.5em] mb-8 block font-bold">Voice of Devotees</span>
        
        <div className="relative h-[400px] md:h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex flex-col items-center justify-center space-y-8"
            >
              <div className="flex gap-1">
                {[...Array(testimonials[index].rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-saffron text-brand-saffron" />
                ))}
              </div>
              
              <blockquote className="font-heading text-2xl md:text-4xl text-brand-deep leading-snug tracking-tight italic">
                "{testimonials[index].content}"
              </blockquote>

              <div className="space-y-1">
                <span className="text-brand-primary font-heading text-lg tracking-widest block">{testimonials[index].name}</span>
                <span className="text-brand-deep/40 text-[10px] uppercase tracking-[0.2em]">{testimonials[index].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              suppressHydrationWarning
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-brand-primary" : "bg-brand-primary/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
