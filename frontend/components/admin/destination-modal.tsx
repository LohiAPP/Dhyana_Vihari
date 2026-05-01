"use client";

import { useState, useEffect, useRef } from "react";
import { X, Upload, Loader2, Image as ImageIcon, MapPin, Star, AlignLeft, Calendar, Bell } from "lucide-react";
import { createDestination, updateDestination } from "@/lib/actions/destinations";
import Image from "next/image";
import RichTextEditor from "./rich-text-editor";
import { getCategories } from "@/lib/actions/categories";
import { Check, ChevronDown } from "lucide-react";

interface DestinationModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination?: any; // If provided, we are in Edit mode
}

export default function DestinationModal({ isOpen, onClose, destination }: DestinationModalProps) {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [allCategories, setAllCategories] = useState<any[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<string[]>([]);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isEvent, setIsEvent] = useState(false);
  const [eventDate, setEventDate] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    async function loadData() {
      const cats = await getCategories();
      setAllCategories(cats);
    }
    loadData();
  }, []);

  useEffect(() => {
    if (destination?.image) {
      setPreview(destination.image);
    } else {
      setPreview(null);
    }
    
    if (destination?.description) {
      setDescription(destination.description);
    } else {
      setDescription("");
    }

    if (destination?.categories) {
      setSelectedCategoryIds(destination.categories.map((c: any) => c.id));
    } else {
      setSelectedCategoryIds([]);
    }

    if (destination?.subcategories) {
      setSelectedSubcategoryIds(destination.subcategories.map((s: any) => s.id));
    } else {
      setSelectedSubcategoryIds([]);
    }

    setIsEvent(destination?.isEvent || false);
    setEventDate(destination?.eventDate ? new Date(destination.eventDate).toISOString().split('T')[0] : "");
  }, [destination]);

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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    
    // Add multiple values for categories and subcategories
    selectedCategoryIds.forEach(id => formData.append("categories", id));
    selectedSubcategoryIds.forEach(id => formData.append("subcategories", id));
    
    try {
      if (destination) {
        await updateDestination(destination.id, formData);
      } else {
        await createDestination(formData);
      }
      onClose();
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {destination ? "Edit Destination" : "Add New Destination"}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {destination ? "Update existing sacred journey details." : "Create a new entry for your spiritual showcase."}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-900">
            <X size={24} />
          </button>
        </div>

        <form 
          onSubmit={handleSubmit} 
          onWheel={(e) => e.stopPropagation()}
          className="px-8 py-8 space-y-8 max-h-[75vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent pr-4"
        >
          {/* Image Upload Area */}
          <div className="space-y-4">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Main Image</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-3xl h-64 flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden group
                ${preview ? 'border-blue-200 bg-blue-50/10' : 'border-gray-200 hover:border-blue-400 bg-gray-50/50 hover:bg-gray-50'}
              `}
            >
              {preview ? (
                <div className="absolute inset-0">
                  <Image src={preview} alt="Preview" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-bold flex items-center gap-2">
                       <Upload size={20} /> Change Photo
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mx-auto text-gray-400 group-hover:text-blue-500 transition-colors">
                    <Upload size={28} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-900">Click or drag to upload</p>
                    <p className="text-xs text-gray-400">High resolution JPG or PNG (Max 5MB)</p>
                  </div>
                </div>
              )}
              <input 
                ref={fileInputRef}
                type="file" 
                name="image" 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Name */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <ImageIcon size={14} className="text-blue-500" /> Destination Name
              </label>
              <input 
                name="name" 
                defaultValue={destination?.name}
                required
                placeholder="e.g. Tirupati"
                className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
              />
            </div>

            {/* Location */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <MapPin size={14} className="text-blue-500" /> Location
              </label>
              <input 
                name="location" 
                defaultValue={destination?.location}
                required
                placeholder="e.g. Andhra Pradesh"
                className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
              />
            </div>

            {/* Rating */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <Star size={14} className="text-amber-500" /> Rating (0.0 - 5.0)
              </label>
              <input 
                name="rating" 
                type="number" 
                step="0.1" 
                min="0" 
                max="5"
                defaultValue={destination?.rating || 4.5}
                className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
              />
            </div>

            <div className="space-y-3">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Display Size</label>
               <select 
                 name="size" 
                 defaultValue={destination?.size || "small"}
                 className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all appearance-none"
               >
                 <option value="small">Small Card</option>
                 <option value="large">Featured (Large Row)</option>
               </select>
            </div>
          </div>

          {/* Event Toggle & Date */}
          <div className="bg-brand-saffron/5 border border-brand-saffron/20 rounded-3xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-brand-saffron font-bold uppercase tracking-widest text-xs">
                  <Bell size={14} /> Upcoming Event
                </div>
                <p className="text-xs text-gray-500">Mark this journey as an upcoming spiritual event on the main page.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsEvent(!isEvent)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isEvent ? 'bg-brand-saffron' : 'bg-gray-200'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isEvent ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
              <input type="hidden" name="isEvent" value={isEvent.toString()} />
            </div>

            {isEvent && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <Calendar size={14} className="text-brand-saffron" /> Event Date
                </label>
                <input 
                  type="date"
                  name="eventDate" 
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-white border border-brand-saffron/20 p-4 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-brand-saffron outline-none transition-all"
                />
              </div>
            )}
          </div>

          {/* Category Selection */}
          <div className="space-y-4">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Categories & Subcategories</label>
            {allCategories.length === 0 ? (
              <div className="p-4 bg-gray-50 border border-dashed border-gray-200 rounded-2xl text-center">
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">No Categories Available</p>
                 <p className="text-[9px] text-gray-400 mt-1">If you just added these models, please restart your dev server.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {allCategories.map((cat) => {
                  const isSelected = selectedCategoryIds.includes(cat.id);
                  return (
                    <div key={cat.id} className="border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300">
                      <div 
                        className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50/50' : 'bg-gray-50/50 hover:bg-gray-50'}`}
                        onClick={() => {
                          setSelectedCategoryIds(prev => 
                            prev.includes(cat.id) ? prev.filter(id => id !== cat.id) : [...prev, cat.id]
                          );
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${isSelected ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300 bg-white'}`}>
                            {isSelected && <Check size={12} strokeWidth={4} />}
                          </div>
                          <span className="text-sm font-bold text-gray-900">{cat.name}</span>
                        </div>
                        
                        {cat.subcategories.length > 0 && (
                          <button 
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedCategory(expandedCategory === cat.id ? null : cat.id);
                            }}
                            className={`p-1.5 hover:bg-white rounded-lg transition-transform duration-300 ${expandedCategory === cat.id ? 'rotate-180' : ''}`}
                          >
                            <ChevronDown size={16} className="text-gray-400" />
                          </button>
                        )}
                      </div>

                      {expandedCategory === cat.id && cat.subcategories.length > 0 && (
                        <div className="p-4 bg-white border-t border-gray-50 flex flex-wrap gap-2 animate-in slide-in-from-top-2 duration-300">
                          {cat.subcategories.map((sub: any) => {
                            const isSubSelected = selectedSubcategoryIds.includes(sub.id);
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => {
                                  setSelectedSubcategoryIds(prev => 
                                    prev.includes(sub.id) ? prev.filter(id => id !== sub.id) : [...prev, sub.id]
                                  );
                                }}
                                suppressHydrationWarning
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                                  isSubSelected 
                                  ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100' 
                                  : 'bg-white border-gray-100 text-gray-400 hover:border-blue-200 hover:text-blue-600'
                                }`}
                              >
                                {sub.name}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
              Journey Description
            </label>
            <div className="min-h-[200px]">
              {mounted ? (
                <RichTextEditor 
                  value={description} 
                  onChange={setDescription} 
                  placeholder="Tell seekers about this spiritual location..."
                />
              ) : (
                <div className="w-full h-[200px] bg-gray-50 border border-dashed border-gray-200 rounded-2xl animate-pulse" />
              )}
            </div>
            <input type="hidden" name="description" value={description} />
          </div>

          {/* Footer Actions */}
          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-8 py-4 bg-gray-100 text-gray-600 rounded-2xl text-sm font-bold hover:bg-gray-200 transition-all active:scale-[0.98]"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-[2] px-8 py-4 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Saving Changes...
                </>
              ) : (
                destination ? "Update Destination" : "Create Destination"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
