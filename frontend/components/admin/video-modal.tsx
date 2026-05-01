"use client";

import { useState, useEffect } from "react";
import { X, Save, Loader2, Youtube, Play, Image as ImageIcon } from "lucide-react";
import { createVideo } from "@/lib/actions/videos";
import { getYoutubeId, getYoutubeThumbnail } from "@/lib/utils";
import Image from "next/image";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  const [loading, setLoading] = useState(false);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [previewThumb, setPreviewThumb] = useState<string | null>(null);

  // Update preview when URL changes
  useEffect(() => {
    const id = getYoutubeId(youtubeUrl);
    if (id) {
      setPreviewThumb(getYoutubeThumbnail(id));
    } else {
      setPreviewThumb(null);
    }
  }, [youtubeUrl]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    try {
      const res = await createVideo(formData);
      if (res.success) {
        setYoutubeUrl("");
        onClose();
      } else {
        alert(res.error || "Failed to save video");
      }
    } catch (error) {
      console.error("Save Error:", error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-[2.5rem] w-full max-w-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="px-8 pt-8 pb-6 border-b border-gray-50 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
                 <Youtube size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Add Spiritual Video</h2>
           </div>
            <button 
              onClick={onClose} 
              suppressHydrationWarning
              className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400"
            >
              <X size={20} />
            </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Thumbnail Preview Area */}
          <div className="relative aspect-video bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-100 overflow-hidden flex flex-col items-center justify-center group">
             {previewThumb ? (
                <>
                  <Image src={previewThumb} alt="Preview" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                     <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                        <Play size={24} fill="currentColor" />
                     </div>
                  </div>
                </>
             ) : (
                <div className="text-center space-y-3 opacity-40">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                      <ImageIcon size={28} className="text-gray-300" />
                   </div>
                   <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Thumbnail Preview</p>
                </div>
             )}
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">YouTube URL</label>
              <input 
                name="youtubeUrl"
                required
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                suppressHydrationWarning
                className="w-full h-14 px-6 bg-gray-50 border border-transparent focus:border-red-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-gray-900"
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Video Title</label>
              <input 
                name="title"
                required
                suppressHydrationWarning
                className="w-full h-14 px-6 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-gray-900"
                placeholder="e.g. Morning Aarti at Varanasi"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Description</label>
              <textarea 
                name="description"
                rows={3}
                suppressHydrationWarning
                className="w-full p-6 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900 resize-none"
                placeholder="A brief overview of the video content..."
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading || !previewThumb}
            suppressHydrationWarning
            className="w-full h-14 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-gray-200 hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-30"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Establish Video Record
          </button>
        </form>
      </div>
    </div>
  );
}
