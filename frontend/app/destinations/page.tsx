export const dynamic = "force-dynamic";

import PageHeader from "@/components/layout/page-header";
import { getDestinations } from "@/lib/actions/destinations";
import { MapPin, Star, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/sections/cta";
import { getCategories } from "@/lib/actions/categories";
import DestinationsGallery from "@/components/sections/destinations-gallery";

export const metadata = {
  title: "Explore Destinations | Dhyana Vihari",
  description: "Browse our curated collection of sacred destinations across India. From the Himalayas to the golden coasts.",
};

export default async function DestinationsPage() {
  const [destinations, categories] = await Promise.all([
    getDestinations(),
    getCategories()
  ]);

  return (
    <main>
      <PageHeader 
        title="Sacred Journeys"
        subtitle="Explore our curated collection of holy places, ancient temples, and serene retreats."
        breadcrumb="Destinations"
      />

      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <DestinationsGallery 
            destinations={destinations} 
            categories={categories} 
          />
        </div>
      </section>

      <CTA />
    </main>
  );
}
