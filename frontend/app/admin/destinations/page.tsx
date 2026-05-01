export const dynamic = "force-dynamic";

import { getDestinations } from "@/lib/actions/destinations";
import { ExternalLink } from "lucide-react";
import DestinationsClient from "./destinations-client";

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <div className="space-y-8">
      <DestinationsClient initialDestinations={destinations} />

      <div className="bg-blue-50/50 border border-blue-100/50 p-6 rounded-2xl flex items-start gap-4">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
             <ExternalLink size={18} />
          </div>
          <div className="space-y-1">
             <p className="text-sm font-bold text-gray-900">Live Synchronization Active</p>
             <p className="text-xs text-gray-500 leading-relaxed max-w-2xl">
                Changes made here now reflect instantly on the public site! You can upload local images, and they will be stored in your <code className="bg-gray-100 px-1 rounded text-gray-700">/public/uploads</code> folder for consistent local serving.
             </p>
          </div>
      </div>
    </div>
  );
}
