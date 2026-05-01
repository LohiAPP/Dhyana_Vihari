"use client";

import { useState, useEffect } from "react";
import { X, Save, Loader2, PlusCircle } from "lucide-react";
import { createSubcategory, updateSubcategory } from "@/lib/actions/categories";

interface SubcategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  subcategory?: any;
  parentCategory: any;
}

export default function SubcategoryModal({ isOpen, onClose, subcategory, parentCategory }: SubcategoryModalProps) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (subcategory) {
      setName(subcategory.name);
    } else {
      setName("");
    }
  }, [subcategory, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentCategory) return;
    
    setLoading(true);
    try {
      if (subcategory) {
        await updateSubcategory(subcategory.id, name);
      } else {
        await createSubcategory(parentCategory.id, name);
      }
      onClose();
    } catch (error) {
      console.error("Save Error:", error);
      alert("Failed to save subcategory.");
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
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                 <PlusCircle size={20} />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl font-bold text-gray-900 leading-tight">
                  {subcategory ? "Edit Subcategory" : "New Subcategory"}
                </h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">
                   In {parentCategory?.name}
                </p>
              </div>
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
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Subcategory Name</label>
            <input 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              suppressHydrationWarning
              className="w-full h-14 px-6 bg-gray-50 border border-transparent focus:border-green-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-gray-900"
              placeholder="e.g. Dravidian Architecture"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            suppressHydrationWarning
            className="w-full h-14 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-gray-200 hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {subcategory ? "Update Subcategory" : "Create Subcategory"}
          </button>
        </form>
      </div>
    </div>
  );
}
