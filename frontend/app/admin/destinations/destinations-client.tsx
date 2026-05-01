"use client";

import { useState } from "react";
import { 
  Plus, 
  MapPin, 
  Star, 
  Trash2, 
  Edit2, 
  RefreshCw,
  Loader2,
  Calendar,
  Bell
} from "lucide-react";
import Image from "next/image";
import DestinationModal from "@/components/admin/destination-modal";
import { deleteDestination, syncFromStatic } from "@/lib/actions/destinations";
import { showcaseDestinations } from "@/lib/data";

interface DestinationsClientProps {
  initialDestinations: any[];
}

export default function DestinationsClient({ initialDestinations }: DestinationsClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<any>(null);
  const [syncing, setSyncing] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleEdit = (dest: any) => {
    setSelectedDestination(dest);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedDestination(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this destination? This action cannot be undone.")) return;
    
    setIsDeleting(id);
    try {
      await deleteDestination(id);
    } catch (error) {
      console.error("Delete Error:", error);
      alert("Failed to delete destination.");
    } finally {
      setIsDeleting(null);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      await syncFromStatic(showcaseDestinations);
      alert("Successfully synced 15 destinations from static data!");
    } catch (error) {
      alert("Sync failed.");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Destinations</h1>
          <p className="text-gray-500 mt-2">Manage sacred locations and featured journeys.</p>
        </div>
        <div className="flex gap-4">
            <button 
              onClick={handleAdd}
              className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-gray-800 transition-all active:scale-[0.98]"
            >
                <Plus size={18} /> Add Destination
            </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
        {initialDestinations.length === 0 ? (
          <div className="py-24 text-center space-y-8">
            <div className="space-y-4">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
                  <MapPin size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Destination Database Empty</h3>
                <p className="text-gray-400 text-sm max-w-sm mx-auto italic">
                    Your database has no destination records. Would you like to sync from the current static frontend data?
                </p>
            </div>
            
            <div className="flex justify-center">
                <button 
                  onClick={handleSync}
                  disabled={syncing}
                  className="flex items-center gap-3 px-8 py-4 bg-blue-50 text-blue-600 rounded-2xl text-sm font-bold hover:bg-blue-100 transition-all group disabled:opacity-50"
                >
                    {syncing ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                    )}
                    Sync from Static (lib/data.ts)
                </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-50">
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Preview</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Name & Location</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Rating</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Created</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {initialDestinations.map((dest) => (
                  <tr key={dest.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-8 py-4">
                       <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 shadow-sm">
                          {dest.image ? (
                            <Image src={dest.image} alt="" fill className="object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-300">
                               <Plus size={16} />
                            </div>
                          )}
                       </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-gray-900 leading-none">{dest.name}</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1 font-medium">
                            <MapPin size={10} /> {dest.location}
                        </span>
                        {dest.isEvent && (
                          <div className="flex items-center gap-1.5 mt-2 px-2 py-0.5 bg-brand-saffron/10 text-brand-saffron rounded-md w-fit border border-brand-saffron/20">
                            <Bell size={10} className="fill-brand-saffron" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Upcoming Event</span>
                            {dest.eventDate && (
                              <>
                                <span className="w-1 h-1 bg-brand-saffron/30 rounded-full" />
                                <span className="text-[10px] font-bold tracking-tight">
                                  {new Date(dest.eventDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </span>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full w-fit">
                        <Star size={12} className="fill-amber-500 text-amber-500" />
                        <span className="text-xs font-bold text-amber-700">{dest.rating}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <span suppressHydrationWarning className="text-xs text-gray-400 font-medium">
                         {new Date(dest.createdAt).toLocaleDateString()}
                       </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => handleEdit(dest)}
                            suppressHydrationWarning
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(dest.id)}
                            disabled={isDeleting === dest.id}
                            suppressHydrationWarning
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          >
                            {isDeleting === dest.id ? (
                               <Loader2 size={18} className="animate-spin text-red-600" />
                            ) : (
                               <Trash2 size={18} />
                            )}
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DestinationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        destination={selectedDestination} 
      />
    </div>
  );
}
