export const dynamic = "force-dynamic";

import { getStats } from "@/lib/actions/inquiries";
import { 
  Users, 
  MessageSquare, 
  Map as MapIcon, 
  TrendingUp,
  Clock,
  CheckCircle2
} from "lucide-react";

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    { name: "Total Inquiries", value: stats.inquiryCount, icon: MessageSquare, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "New Leads", value: stats.newInquiries, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { name: "Destinations", value: stats.destinationCount, icon: MapIcon, color: "text-green-600", bg: "bg-green-50" },
    { name: "Conversion Rate", value: "0%", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
        <p className="text-gray-500 mt-2">Welcome back. Here is what&apos;s happening with Dhyana Vihari.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.name} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{card.name}</p>
              <h3 className="text-3xl font-extrabold text-gray-900">{card.value}</h3>
            </div>
            <div className={`${card.bg} ${card.color} p-4 rounded-xl group-hover:scale-110 transition-transform`}>
              <card.icon size={28} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Inquiries Snippet */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Recent Inquiries</h3>
            <button className="text-xs font-bold text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors">View All</button>
          </div>
          <div className="p-6">
            {stats.inquiryCount === 0 ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                  <MessageSquare size={32} />
                </div>
                <p className="text-gray-400 text-sm italic">No inquiries received yet.</p>
              </div>
            ) : (
              <p className="text-sm text-gray-500">Feature coming soon...</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
          <h3 className="font-bold text-gray-900 underline decoration-blue-500 decoration-4 underline-offset-8 mb-8">Quick Actions</h3>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl group transition-all text-sm font-semibold text-gray-700">
              Add New Destination
              <MapIcon size={18} className="text-gray-400 group-hover:text-blue-600" />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl group transition-all text-sm font-semibold text-gray-700">
              Clear All Notifications
              <CheckCircle2 size={18} className="text-gray-400 group-hover:text-green-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
