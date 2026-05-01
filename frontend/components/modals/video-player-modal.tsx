"use client";

import { motion } from "framer-motion";
import { X, Youtube, Send, Info } from "lucide-react";
import { useEffect } from "react";
import { getYoutubeId } from "@/lib/utils";

interface VideoPlayerModalProps {
  video: any;
  onClose: () => void;
}

export default function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const videoId = getYoutubeId(video.youtubeUrl);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-navy/95 backdrop-blur-xl"
      />

      {/* Player Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        onWheel={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-black rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(212,175,55,0.1)] border border-white/5"
      >
        <div className="aspect-video w-full bg-neutral-900 overflow-hidden">
          {videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title={video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white/20 space-y-4">
               <Youtube size={64} />
               <p className="font-heading tracking-widest uppercase">Video unavailable</p>
            </div>
          )}
        </div>

        {/* Info Panel under Video */}
        <div className="p-8 md:p-12 bg-zinc-950/50 backdrop-blur-md">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="flex-1 space-y-4">
                 <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-brand-saffron rounded-full animate-pulse" />
                    <p className="text-brand-saffron font-bold text-[10px] uppercase tracking-[0.4em]">Now Experience</p>
                 </div>
                 <h2 className="text-2xl md:text-4xl font-heading text-white tracking-widest leading-tight uppercase">
                   {video.title}
                 </h2>
                 <p className="text-white/50 font-body text-sm italic leading-relaxed max-w-3xl">
                    {video.description}
                 </p>
              </div>
              
              <button
                onClick={onClose}
                className="w-14 h-14 bg-white/5 hover:bg-brand-saffron hover:text-brand-navy rounded-full flex items-center justify-center text-white transition-all duration-500 shadow-xl border border-white/10"
              >
                <X size={24} />
              </button>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
