export const dynamic = "force-dynamic";

import Hero from "@/components/sections/hero";
import CinematicAbout from "@/components/sections/cinematic-about";
import Offerings from "@/components/sections/offerings";
import WhyChooseUs from "@/components/sections/why-choose-us";
import DestinationShowcase from "@/components/sections/destination-showcase";
import Destinations from "@/components/sections/destinations";
import Timeline from "@/components/sections/timeline";
import Testimonials from "@/components/sections/testimonials";
import Gallery from "@/components/sections/gallery";
import CTA from "@/components/sections/cta";

import { getDestinations } from "@/lib/actions/destinations";
import { getVideos } from "@/lib/actions/videos";
import UpcomingEvents from "@/components/sections/upcoming-events";
import VideoGallery from "@/components/sections/video-gallery";

export default async function Home() {
  const [destinations, videos] = await Promise.all([
    getDestinations(),
    getVideos()
  ]);
  
  // Sort events to the front for the showcase
  const sortedForShowcase = [...destinations].sort((a: any, b: any) => {
    if (a.isEvent && !b.isEvent) return -1;
    if (!a.isEvent && b.isEvent) return 1;
    return 0;
  });

  // Extract only upcoming events for the dedicated section
  const upcomingEvents = destinations.filter((d: any) => d.isEvent);

  return (
    <>
      <Hero />
      <CinematicAbout />
      <Offerings />

      <WhyChooseUs />
      <DestinationShowcase destinations={sortedForShowcase as any} />
      
      {upcomingEvents.length > 0 && (
        <UpcomingEvents events={upcomingEvents} />
      )}
      
      <Destinations destinations={destinations} />
      
      {videos.length > 0 && (
        <section className="bg-brand-deep py-24 md:py-40 relative overflow-hidden">
          {/* Background Text Decor */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] select-none pointer-events-none whitespace-nowrap">
            <span className="font-heading text-[30vw] text-white uppercase tracking-[0.5em]">CINEMA</span>
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 mb-20">
            <div className="text-center">
              <span className="text-brand-saffron font-body text-sm uppercase tracking-[0.5em] mb-4 block font-bold">
                Sacred Archives
              </span>
              <h2 className="font-heading text-4xl md:text-6xl text-white">
                Spiritual <span className="text-brand-saffron italic">Cinema</span>
              </h2>
              <p className="text-white/40 mt-6 font-body text-lg max-w-2xl mx-auto italic">
                Experience the divine through our curated collection of sacred visuals and heritage films.
              </p>
            </div>
          </div>
          <VideoGallery initialVideos={videos} />
        </section>
      )}

      <Timeline />
      <Testimonials />
      <Gallery />
      <CTA />
    </>
  );
}
