"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Star, ArrowRight, ShieldCheck, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: any;
}

export default function QuickViewModal({ isOpen, onClose, destination }: QuickViewModalProps) {
  if (!isOpen || !destination) return null;

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-12">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-deep/80 backdrop-blur-xl" 
        />
        
        {/* Modal Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative bg-white w-full max-w-5xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
        >
          {/* Image Side */}
          <div className="relative w-full lg:w-[45%] h-64 lg:h-auto overflow-hidden">
            <Image 
              src={destination.image} 
              alt={destination.name} 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent lg:hidden" />
            
            <div className="absolute top-6 left-6 z-10">
               <span className="px-4 py-1 bg-brand-saffron text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full shadow-lg">
                  Sacred Route
               </span>
            </div>
            
            <div className="absolute bottom-6 left-6 lg:hidden z-10">
               <h2 className="text-3xl font-heading text-white">{destination.name}</h2>
               <div className="flex items-center gap-2 text-brand-saffron text-xs uppercase tracking-widest mt-1">
                  <MapPin size={12} /> {destination.location}
               </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="flex-1 flex flex-col p-8 lg:p-12 overflow-y-auto no-scrollbar max-h-[70vh] lg:max-h-[85vh]">
            <div className="flex justify-between items-start mb-8">
               <div className="hidden lg:block space-y-2">
                  <h2 className="text-5xl font-heading text-brand-deep tracking-tighter">
                     {destination.name}
                  </h2>
                  <div className="flex items-center gap-4 text-brand-primary text-sm uppercase tracking-[0.3em] font-bold">
                     <span className="flex items-center gap-1"><MapPin size={14} /> {destination.location}</span>
                     <span className="w-1 h-1 bg-brand-primary/30 rounded-full" />
                     <span className="flex items-center gap-1 text-amber-500"><Star size={14} className="fill-amber-500" /> {destination.rating} Rating</span>
                  </div>
               </div>
               <button 
                 onClick={onClose}
                 className="p-3 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-brand-deep ml-auto lg:ml-0"
               >
                 <X size={24} />
               </button>
            </div>

            {/* Rich Text Description */}
            <div 
              className="prose prose-brand max-w-none mb-12"
            >
               <h4 className="font-heading text-brand-deep uppercase tracking-widest text-xs mb-4">The Path of Devotion</h4>
               <div 
                 className="text-brand-deep/70 text-lg leading-relaxed font-body"
                 dangerouslySetInnerHTML={{ __html: destination.description }} 
               />
            </div>

            {/* Quick Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
               <div className="flex gap-4 items-start p-4 bg-brand-light rounded-2xl border border-brand-primary/5">
                  <div className="p-2 bg-white rounded-xl shadow-sm text-brand-primary">
                     <ShieldCheck size={20} />
                  </div>
                  <div>
                     <p className="text-sm font-bold text-brand-deep">Secure Darshan</p>
                     <p className="text-[10px] text-brand-deep/50 uppercase tracking-wider">Priority Access Included</p>
                  </div>
               </div>
               <div className="flex gap-4 items-start p-4 bg-brand-light rounded-2xl border border-brand-primary/5">
                  <div className="p-2 bg-white rounded-xl shadow-sm text-brand-primary">
                     <Calendar size={20} />
                  </div>
                  <div>
                     <p className="text-sm font-bold text-brand-deep">Curated Itinerary</p>
                     <p className="text-[10px] text-brand-deep/50 uppercase tracking-wider">Aviation Standards</p>
                  </div>
               </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-auto flex flex-col sm:flex-row gap-4">
               <Link 
                 href={`/destinations/${destination.id}`}
                 onClick={onClose}
                 className="flex-[2] py-5 bg-brand-deep text-white font-heading text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-brand-primary transition-all shadow-xl shadow-brand-deep/10 rounded-2xl"
               >
                  Full Journey Details <ArrowRight size={18} />
               </Link>
               <button 
                 onClick={onClose}
                 className="flex-1 py-5 border border-brand-primary/10 text-brand-deep font-heading text-xs uppercase tracking-[0.2em] hover:bg-gray-50 transition-all rounded-2xl"
               >
                  Maybe Later
               </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
