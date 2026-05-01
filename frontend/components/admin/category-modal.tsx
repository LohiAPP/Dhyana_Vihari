"use client";

import { useState, useEffect } from "react";
import { X, Save, Loader2, Tag } from "lucide-react";
import { createCategory, updateCategory } from "@/lib/actions/categories";

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: any;
}

export default function CategoryModal({ isOpen, onClose, category }: CategoryModalProps) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (category) {
      setName(category.name);
    } else {
      setName("");
    }
  }, [category, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (category) {
        await updateCategory(category.id, name);
      } else {
        await createCategory(name);
      }
      onClose();
    } catch (error) {
      console.error("Save Error:", error);
      alert("Failed to save category.");
    } finally {
      setLoading(false);
    }
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="px-8 pt-8 pb-6 border-b border-gray-50 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                 <Tag size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                {category ? "Edit Category" : "New Category"}
              </h2>
           </div>
           <button 
             onClick={onClose} 
             suppressHydrationWarning
             className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400"
           >
             <X size={20} />
           </button>
        </div>

        <form 
          onSubmit={handleSubmit} 
          onWheel={(e) => e.stopPropagation()}
          className="p-8 space-y-6"
        >
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Category Name</label>
            <input 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              suppressHydrationWarning
              className="w-full h-14 px-6 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-gray-900"
              placeholder="e.g. Ancient Temples"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            suppressHydrationWarning
            className="w-full h-14 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-gray-200 hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {category ? "Update Category" : "Create Category"}
          </button>
        </form>
      </div>
    </div>
  );
}
