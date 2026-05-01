"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Clock, Share2, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import VideoPlayerModal from "../modals/video-player-modal";

interface VideoGalleryProps {
  initialVideos: any[];
}

export default function VideoGallery({ initialVideos }: VideoGalleryProps) {
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  return (
    <section className="pb-32 px-8">
      <div className="max-w-7xl mx-auto">
        {initialVideos.length === 0 ? (
          <div className="py-20 text-center border border-white/10 rounded-3xl bg-white/5">
            <p className="text-white/40 font-body italic">The sacred archives are currently being curated...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {initialVideos.map((video, index) => (
              <motion.div 
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Video Card */}
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                   <Image 
                     src={video.thumbnail} 
                     alt={video.title}
                     fill
                     className="object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   
                   {/* Overlay */}
                   <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                      <div className="space-y-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                         <h3 className="text-xl font-heading text-white tracking-widest uppercase">{video.title}</h3>
                         <p className="text-white/60 text-xs font-body line-clamp-2 italic leading-relaxed">
                            {video.description}
                         </p>
                      </div>
                   </div>

                   {/* Play Button Always Visible or Styled */}
                   <button 
                     onClick={() => setSelectedVideo(video)}
                     className="absolute inset-0 flex items-center justify-center group"
                   >
                      <div className="w-16 h-16 bg-brand-saffron rounded-full flex items-center justify-center text-brand-navy shadow-xl group-hover:scale-125 transition-transform duration-500 group-hover:bg-white">
                         <Play size={24} fill="currentColor" className="ml-1" />
                      </div>
                   </button>
                   
                   <div className="absolute top-4 right-4 flex gap-2">
                      <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-tighter">
                         Spiritual Cinema
                      </div>
                   </div>
                </div>

                <div className="mt-6 flex justify-between items-center px-2">
                   <div>
                      <h4 className="text-white/90 font-heading text-sm tracking-[0.2em] uppercase truncate max-w-[200px]">
                         {video.title}
                      </h4>
                      <p className="text-brand-saffron/60 text-[10px] font-bold uppercase tracking-[0.3em] mt-1">
                         Sacred Visuals
                      </p>
                   </div>
                   <button 
                     onClick={() => setSelectedVideo(video)}
                     className="text-white/40 hover:text-brand-saffron transition-colors"
                   >
                      <Info size={18} />
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <VideoPlayerModal 
            video={selectedVideo} 
            onClose={() => setSelectedVideo(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}
