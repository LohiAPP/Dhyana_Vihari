export const dynamic = "force-dynamic";

import { getVideos } from "@/lib/actions/videos";
import VideoGallery from "../../components/sections/video-gallery";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

export const metadata = {
  title: "Spiritual Cinema | Dhyana Vihari",
  description: "Experience the sacred through our curated collection of spiritual journeys and rituals.",
};

export default async function VideosPage() {
  const videos = await getVideos();

  return (
    <main className="min-h-screen bg-brand-navy">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-6">
          <h1 className="font-heading text-4xl md:text-6xl text-white tracking-[0.2em] uppercase leading-tight">
            Spiritual <span className="text-brand-saffron">Cinema</span>
          </h1>
          <p className="text-white/60 font-body text-sm md:text-base max-w-2xl mx-auto tracking-widest uppercase">
            A window into the divine. Watch the sacred traditions and breathtaking landscapes of the Indian subcontinent.
          </p>
          <div className="w-24 h-1 bg-brand-saffron mx-auto" />
        </div>
      </section>

      <VideoGallery initialVideos={videos} />
      
      <Footer />
    </main>
  );
}
