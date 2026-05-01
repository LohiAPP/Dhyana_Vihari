"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useConsultation } from "@/components/providers/consultation-provider";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Offerings", href: "/#offerings" },
  { name: "Destinations", href: "/destinations" },
  { name: "About Us", href: "/about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openConsultation } = useConsultation();
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (pathname.startsWith("/admin")) return null;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12",
        !isHome 
          ? "bg-white/90 backdrop-blur-xl border-b border-gray-100 py-3 shadow-sm"
          : isScrolled 
            ? "bg-white/90 backdrop-blur-xl border-b border-brand-primary/10 py-3 shadow-sm" 
            : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex flex-col">
          <span className={cn(
            "font-heading text-xl md:text-2xl tracking-widest uppercase leading-none transition-all",
            (!isHome || isScrolled) ? "text-brand-primary" : "text-white"
          )}>
            Dhyana Vihari
          </span>
          <span className={cn(
            "text-[10px] tracking-[0.3em] uppercase transition-opacity",
            (!isHome || isScrolled) ? "text-brand-deep/80 opacity-80" : "text-white/80 opacity-100"
          )}>
            Tours & Travel
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "font-body text-sm uppercase tracking-widest transition-colors relative group",
                (!isHome || isScrolled) ? "text-brand-deep/80 hover:text-brand-primary" : "text-white hover:text-brand-saffron"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-brand-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <button 
            suppressHydrationWarning
            onClick={openConsultation}
            className="px-6 py-2 bg-brand-saffron text-white font-heading text-sm uppercase tracking-widest hover:bg-brand-deep transition-all shadow-lg hover:shadow-brand-saffron/20"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <Link href="tel:+919000000000" className={isScrolled ? "text-brand-primary" : "text-white"}>
            <Phone size={20} />
          </Link>
          <button 
            suppressHydrationWarning
            onClick={() => setMobileMenuOpen(true)} 
            className={(!isHome || isScrolled) ? "text-brand-primary" : "text-white"}
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-light z-[60] flex flex-col p-10"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="font-heading text-2xl text-brand-primary tracking-widest">DHYANA VIHARI</span>
              <button 
                suppressHydrationWarning
                onClick={() => setMobileMenuOpen(false)} 
                className="text-brand-primary"
              >
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-brand-deep text-3xl font-heading tracking-widest border-b border-brand-primary/10 pb-4"
                >
                  {link.name}
                </Link>
              ))}
              <button 
                suppressHydrationWarning
                onClick={() => {
                  setMobileMenuOpen(false);
                  openConsultation();
                }}
                className="w-full py-4 bg-brand-saffron text-white font-heading text-xl uppercase tracking-widest mt-10 shadow-xl"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
