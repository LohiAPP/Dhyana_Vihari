"use client";

import { useState } from "react";
import { 
  Plus, 
  Video, 
  Play, 
  Trash2, 
  Clock, 
  ExternalLink 
} from "lucide-react";
import Image from "next/image";
import { deleteVideo } from "@/lib/actions/videos";
import VideoModal from "@/components/admin/video-modal";

interface VideosClientProps {
  initialVideos: any[];
}

export default function VideosClient({ initialVideos }: VideosClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this video?")) {
      setIsDeleting(id);
      try {
        await deleteVideo(id);
      } catch (error) {
        console.error("Delete failed:", error);
      } finally {
        setIsDeleting(null);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Spiritual Cinema</h1>
          <p className="text-gray-500 mt-2">Curate and manage your collection of spiritual and cultural videos.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          suppressHydrationWarning
          className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-gray-800 transition-all active:scale-[0.98]"
        >
          <Plus size={18} /> Add Video
        </button>
      </div>

      {initialVideos.length === 0 ? (
        <div className="py-24 text-center border-2 border-dashed border-gray-100 rounded-[2rem] bg-white">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200 mb-4">
            <Video size={32} />
          </div>
          <p className="text-gray-400 font-medium italic">Your cinema is currently empty...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialVideos.map((video) => (
            <div key={video.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:border-blue-100 transition-all duration-500">
               {/* Thumbnail Preview */}
               <div className="relative aspect-video overflow-hidden">
                  <Image 
                    src={video.thumbnail} 
                    alt={video.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                        <Play size={20} fill="currentColor" />
                     </div>
                  </div>
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                     <Clock size={10} /> {new Date(video.createdAt).toLocaleDateString()}
                  </div>
               </div>

               <div className="p-6">
                  <div className="flex justify-between items-start gap-4 mb-3">
                     <h3 className="font-bold text-gray-900 leading-tight line-clamp-1">{video.title}</h3>
                     <a 
                       href={video.youtubeUrl} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="text-gray-400 hover:text-blue-500 transition-colors"
                     >
                        <ExternalLink size={16} />
                     </a>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-6 min-h-[40px]">
                     {video.description}
                  </p>
                  
                  <button 
                    onClick={() => handleDelete(video.id)}
                    disabled={isDeleting === video.id}
                    suppressHydrationWarning
                    className="w-full flex items-center justify-center gap-2 py-3 text-red-500 bg-red-50 rounded-xl text-xs font-bold hover:bg-red-100 transition-all active:scale-[0.98] disabled:opacity-50"
                  >
                    {isDeleting === video.id ? (
                       <span className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                       <Trash2 size={14} />
                    )}
                    Remove Video
                  </button>
               </div>
            </div>
          ))}
        </div>
      )}

      <VideoModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
