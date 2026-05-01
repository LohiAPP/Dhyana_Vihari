import PageHeader from "@/components/layout/page-header";
import ConsultationForm from "@/components/modals/consultation-form";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import CTA from "@/components/sections/cta";

export const metadata = {
  title: "Contact Us | Dhyana Vihari",
  description: "Get in touch with Dhyana Vihari for your next spiritual journey or pilgrimage consultation.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader 
        title="Get in Touch"
        subtitle="Our team of spiritual travel consultants is here to help you plan your perfect sacred journey."
        breadcrumb="Contact"
      />

      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Details Side */}
          <div className="space-y-12">
            <div className="space-y-6">
              <span className="text-brand-primary font-body text-sm uppercase tracking-[0.4em] font-bold">Connect With Us</span>
              <h2 className="font-heading text-4xl md:text-5xl text-brand-deep leading-tight">
                Plan Your Path to <span className="text-brand-primary italic">Peace.</span>
              </h2>
              <p className="text-brand-deep/60 leading-relaxed text-lg">
                Whether you have a specific destination in mind or need guidance choosing a retreat, we are here to support your spiritual aspirations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4 p-6 bg-brand-light rounded-2xl border border-brand-primary/5">
                <div className="p-3 bg-white text-brand-primary rounded-xl shadow-sm h-fit">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-heading text-brand-deep text-lg">Phone</h4>
                  <p className="text-brand-deep/60 text-sm mt-1">+91 90000 00000</p>
                  <p className="text-brand-deep/60 text-sm">Mon - Sat: 9am - 7pm</p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-brand-light rounded-2xl border border-brand-primary/5">
                <div className="p-3 bg-white text-brand-primary rounded-xl shadow-sm h-fit">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-heading text-brand-deep text-lg">Email</h4>
                  <p className="text-brand-deep/60 text-sm mt-1">info@dhyanavihari.com</p>
                  <p className="text-brand-deep/60 text-sm">support@dhyanavihari.com</p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-brand-light rounded-2xl border border-brand-primary/5 col-span-1 md:col-span-2">
                <div className="p-3 bg-white text-brand-primary rounded-xl shadow-sm h-fit">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-heading text-brand-deep text-lg">Our Abode</h4>
                  <p className="text-brand-deep/60 text-sm mt-1">No. 123, Spiritual Plaza, Heritage Street</p>
                  <p className="text-brand-deep/60 text-sm">Banjara Hills, Hyderabad, India - 500034</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inline Form Side */}
          <div className="bg-brand-deep p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
             
             <div className="relative z-10 space-y-8">
                <div>
                   <h3 className="font-heading text-3xl text-white">Direct Inquiry</h3>
                   <p className="text-white/50 text-sm mt-2 font-body italic">Fill out the form below and we'll respond within 24 hours.</p>
                </div>
                
                {/* We use the ConsultationForm component but we might need to modify it to work inline or just create a simple version here */}
                {/* For speed, I'll implement the form fields directly to match the theme perfectly */}
                <form action="/api/inquiries" method="POST" className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Full Name</label>
                         <input name="name" required className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-brand-saffron/40 transition-all text-sm" placeholder="Your Name" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Phone Number</label>
                         <input name="phone" required className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-brand-saffron/40 transition-all text-sm" placeholder="+91" />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Destination</label>
                      <input name="destination" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-brand-saffron/40 transition-all text-sm" placeholder="e.g. Varanasi" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Your Message</label>
                      <textarea name="message" rows={4} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-brand-saffron/40 transition-all text-sm resize-none" placeholder="How can we help you?" />
                   </div>
                   <button type="submit" className="w-full py-5 bg-brand-saffron text-white font-heading text-sm uppercase tracking-[0.2em] hover:bg-brand-primary transition-all shadow-xl">
                      Submit Inquiry
                   </button>
                </form>
             </div>
          </div>

        </div>
      </section>

      <CTA />
    </main>
  );
}
