export const dynamic = "force-dynamic";

import { getDestinationById, getDestinations } from "@/lib/actions/destinations";
import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPin, Star, Calendar, Users, Info, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import CTA from "@/components/sections/cta";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const dest = await getDestinationById(id);
  
  if (!dest) return { title: "Destination Not Found" };
  
  return {
    title: `${dest.name} | Dhyana Vihari`,
    description: dest.description,
  };
}

// Generate static params for faster loading of initial routes
export async function generateStaticParams() {
  const destinations = await getDestinations();
  return destinations.map((dest: any) => ({
    id: dest.id,
  }));
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { id } = await params;
  const dest = await getDestinationById(id);

  if (!dest) notFound();

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden bg-brand-deep">
        <Image 
          src={dest.image} 
          alt={dest.name} 
          fill 
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/20 to-transparent" />
        
        <div className="absolute inset-x-0 bottom-0 py-20 px-6 md:px-12">
          <div className="max-w-7xl mx-auto space-y-6">
             <Link 
               href="/destinations" 
               className="flex items-center gap-2 text-brand-saffron font-body text-xs uppercase tracking-widest hover:translate-x-[-4px] transition-transform w-fit"
             >
                <ArrowLeft size={16} /> Back to Destinations
             </Link>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="px-4 py-1 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full">
                    Sacred Path
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-brand-saffron border border-white/10">
                    <Star size={12} className="fill-brand-saffron" />
                    <span className="text-[10px] font-bold uppercase">{dest.rating} Rating</span>
                  </div>
                </div>
                
                <h1 className="font-heading text-6xl md:text-9xl text-white leading-none">
                  {dest.name}
                </h1>
                
                <div className="flex items-center gap-2 text-white/80 font-body text-xl uppercase tracking-widest">
                  <MapPin size={20} className="text-brand-saffron" />
                  {dest.location}
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-8">
              <h2 className="font-heading text-4xl text-brand-deep border-b border-brand-primary/10 pb-8">
                 About this <span className="text-brand-primary italic">Sacred Journey</span>
              </h2>
              <div 
                className="text-brand-deep/70 text-lg leading-relaxed first-letter:text-5xl first-letter:font-heading first-letter:text-brand-primary first-letter:mr-3 first-letter:float-left prose prose-brand max-w-none"
                dangerouslySetInnerHTML={{ __html: dest.description }}
              />
              <p className="text-brand-deep/70 text-lg leading-relaxed">
                 Experience the spiritual grandeur of {dest.name}, a place where ancient traditions come alive. Dhyana Vihari ensures your pilgrimage is not just a trip, but a profound connection with divinity. We handle every detail, from the sacred darshans to the most comfortable retreats, allowing your heart to remain in a state of prayer.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="p-8 bg-brand-light rounded-[2rem] space-y-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm">
                     <ShieldCheck size={24} />
                  </div>
                  <h4 className="font-heading text-xl text-brand-primary">Divine Guidance</h4>
                  <p className="text-brand-deep/60 text-sm leading-relaxed">
                     Expert spiritual guides who understand the deep history and significance of every temple ritual.
                  </p>
               </div>
               <div className="p-8 bg-brand-light rounded-[2rem] space-y-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm">
                     <Calendar size={24} />
                  </div>
                  <h4 className="font-heading text-xl text-brand-primary">Curated Itinerary</h4>
                  <p className="text-brand-deep/60 text-sm leading-relaxed">
                     Thoughtfully timed visits to ensure presence during the most auspicious hours of prayer and aarti.
                  </p>
               </div>
            </div>
          </div>

          {/* Sidebar / CTA */}
          <div className="lg:col-span-1">
             <div className="sticky top-32 space-y-8">
                <div className="bg-brand-deep p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
                   {/* Decoration */}
                   <div className="absolute top-0 right-0 w-32 h-32 bg-brand-saffron/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                   
                   <div className="relative z-10 space-y-8 text-center pt-4">
                      <div>
                        <span className="text-brand-saffron text-[10px] uppercase tracking-[0.4em] font-bold block mb-4">Inquiry for {dest.name}</span>
                        <h3 className="font-heading text-3xl">Begin Your <br/> Journey Today</h3>
                      </div>
                      
                      <p className="text-white/60 text-sm italic font-body">
                         Packages include premium stays, sacred darshans, and dedicated spiritual guidance.
                      </p>

                      <button className="w-full py-5 bg-brand-saffron text-white font-heading text-sm uppercase tracking-widest hover:bg-brand-primary transition-all shadow-xl shadow-brand-saffron/10">
                         Request Consultation
                      </button>

                      <div className="flex items-center justify-center gap-6 pt-4 border-t border-white/5 opacity-60">
                         <div className="text-center">
                            <Users size={20} className="mx-auto mb-2 text-brand-saffron" />
                            <span className="text-[10px] uppercase tracking-tighter block">Premium <br/> Groups</span>
                         </div>
                         <div className="text-center">
                            <Info size={20} className="mx-auto mb-2 text-brand-saffron" />
                            <span className="text-[10px] uppercase tracking-tighter block">Full <br/> Support</span>
                         </div>
                      </div>
                   </div>
                </div>
                
                <div className="p-8 border border-brand-primary/10 rounded-[2rem] bg-brand-light/50">
                    <h4 className="font-heading text-brand-deep mb-4 uppercase tracking-widest text-sm">Best Time to Visit</h4>
                    <p className="text-brand-deep/60 text-sm">Most sacred and pleasant between October and March. Special festival darshans available throughout the year.</p>
                </div>
             </div>
          </div>

        </div>
      </section>

      <CTA />
    </main>
  );
}
