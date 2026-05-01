"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-brand-deep border-t border-brand-blue/20 pt-20 pb-10 px-6 md:px-12 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-brand-sky/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Brand Column */}
        <div className="space-y-6">
          <Link href="/" className="flex flex-col">
            <span className="font-heading text-2xl text-brand-blue tracking-widest uppercase leading-none">
              Dhyana Vihari
            </span>
            <span className="text-[10px] text-white tracking-[0.3em] uppercase opacity-80">
              Tours & Travel
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs font-body">
            Embark on a sacred journey of self-discovery and spiritual awakening. We curate ultra-premium pilgrimages that blend divine reverence with modern aviation-standard luxury.
          </p>
          <div className="flex items-center space-x-4">
            <Link href="#" className="p-2 border border-brand-blue/20 rounded-full text-brand-blue hover:bg-brand-blue hover:text-white transition-all">
              <Instagram size={18} />
            </Link>
            <Link href="#" className="p-2 border border-brand-blue/20 rounded-full text-brand-blue hover:bg-brand-blue hover:text-white transition-all">
              <Facebook size={18} />
            </Link>
            <Link href="#" className="p-2 border border-brand-blue/20 rounded-full text-brand-blue hover:bg-brand-blue hover:text-white transition-all">
              <Twitter size={18} />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="font-heading text-lg text-brand-sky tracking-widest uppercase">Quick Links</h4>
          <ul className="space-y-4">
            {["Services", "Offerings", "Destinations", "Testimonials", "Contact Us"].map((link) => (
              <li key={link}>
                <Link href="#" className="text-white/70 hover:text-brand-gold transition-colors text-sm uppercase tracking-wider font-body font-bold">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="font-heading text-lg text-brand-sky tracking-widest uppercase">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 group">
              <Phone className="text-brand-gold mt-1 group-hover:scale-110 transition-transform" size={18} />
              <div className="flex flex-col font-body">
                <span className="text-[10px] text-brand-sky uppercase tracking-widest font-bold">Call Us</span>
                <span className="text-white text-sm">+91 90000 00000</span>
              </div>
            </li>
            <li className="flex items-start gap-3 group">
              <Mail className="text-brand-gold mt-1 group-hover:scale-110 transition-transform" size={18} />
              <div className="flex flex-col font-body">
                <span className="text-[10px] text-brand-sky uppercase tracking-widest font-bold">Email</span>
                <span className="text-white text-sm">contact@dhyanavihari.com</span>
              </div>
            </li>
            <li className="flex items-start gap-3 group">
              <MapPin className="text-brand-gold mt-1 group-hover:scale-110 transition-transform" size={18} />
              <div className="flex flex-col font-body">
                <span className="text-[10px] text-brand-sky uppercase tracking-widest font-bold">Office</span>
                <span className="text-white text-sm">Sacred Enclave, Near Temple Road,<br/>Spiritual Gateway, India</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="font-heading text-lg text-brand-sky tracking-widest uppercase">Newsletter</h4>
          <p className="text-white/60 text-sm font-body">Receive divine updates and sacred itinerary announcements.</p>
          <form className="flex flex-col gap-3">
            <input 
              suppressHydrationWarning
              type="email" 
              placeholder="Email Address" 
              className="bg-brand-blue/10 border border-brand-blue/20 p-3 text-white text-sm focus:outline-none focus:border-brand-sky/50 transition-all font-body"
            />
            <button 
              suppressHydrationWarning
              className="bg-brand-gold text-white p-3 text-xs uppercase tracking-widest font-heading hover:bg-brand-blue transition-all shadow-xl hover:shadow-brand-gold/20"
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/40 text-[10px] uppercase tracking-widest font-body">
          &copy; 2026 Dhyana Vihari Tours & Travel. All Rights Reserved.
        </p>
        <div className="flex gap-8 font-body">
          <Link href="#" className="text-white/40 text-[10px] uppercase tracking-widest hover:text-brand-sky transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-white/40 text-[10px] uppercase tracking-widest hover:text-brand-sky transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
