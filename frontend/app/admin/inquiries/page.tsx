export const dynamic = "force-dynamic";

import { getInquiries } from "@/lib/actions/inquiries";
import { 
  Calendar, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Clock,
  Search,
  Filter
} from "lucide-react";

export default async function InquiriesPage() {
  const inquiries = await getInquiries();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Inquiries</h1>
          <p className="text-gray-500 mt-2">Manage lead captures and spiritual consultations.</p>
        </div>
        <div className="flex gap-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Search leads..." 
                    className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all w-64 shadow-sm"
                />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all shadow-sm">
                <Filter size={16} /> Filter
            </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
        {inquiries.length === 0 ? (
          <div className="py-32 text-center space-y-4">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
              <MessageSquare size={40} className="text-gray-200" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">No inquiries yet</h3>
            <p className="text-gray-400 text-sm max-w-xs mx-auto">When users submit the consultation form on the website, they will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-50">
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Date</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Contact</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Destination</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Status</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {inquiries.map((item: any) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-gray-900">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-1 font-semibold">
                          <Clock size={10} /> {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-gray-900">{item.name}</span>
                        <div className="flex gap-4">
                           <span className="text-xs text-gray-400 flex items-center gap-1"><Mail size={12} /> {item.email}</span>
                           <span className="text-xs text-gray-400 flex items-center gap-1"><Phone size={12} /> {item.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                        <MapPin size={10} /> {item.destination}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        item.status === 'new' ? "bg-amber-50 text-amber-600" : "bg-green-50 text-green-600"
                      )}>
                        {item.status === 'new' ? <Clock size={10} /> : <CheckCircle2 size={10} />}
                        {item.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                       <button className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function MessageSquare({ size, className }: { size: number, className: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
}

// Helper to keep code clean since we are in a server component
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
