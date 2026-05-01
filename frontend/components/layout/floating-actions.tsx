"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, MessageCircle } from "lucide-react";

export default function FloatingActions() {
  const pathname = usePathname();
  const [showBackToTop, setShowBackToTop] = useState(false);

  if (pathname.startsWith("/admin")) return null;
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
      
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll Progress Indicator (Top) */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60]">
        <motion.div 
          className="h-full bg-brand-gold origin-left"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        {/* WhatsApp Button */}
        <motion.a
          href="https://wa.me/919000000000"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-colors gold-glow"
        >
          <MessageCircle size={28} />
        </motion.a>

        {/* Back To Top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={scrollToTop}
              className="w-14 h-14 bg-brand-navy border border-brand-gold text-brand-gold rounded-full flex items-center justify-center shadow-2xl hover:bg-brand-gold hover:text-brand-navy transition-all duration-300"
            >
              <ArrowUp size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
