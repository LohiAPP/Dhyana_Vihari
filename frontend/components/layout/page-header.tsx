"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export default function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-brand-deep overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-primary rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-saffron rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center md:text-left">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="space-y-6"
        >
          <div className="flex items-center justify-center md:justify-start gap-4 text-brand-saffron/60 font-body text-[10px] uppercase tracking-[0.4em]">
            <span>Dhyana Vihari</span>
            <span className="w-8 h-[1px] bg-brand-saffron/20" />
            <span>{breadcrumb}</span>
          </div>
          
          <h1 className="font-heading text-5xl md:text-8xl text-white leading-none">
            {title}
          </h1>
          
          <p className="text-white/60 font-body text-lg md:text-xl max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </motion.div>
      </div>
      
      {/* Decorative Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-saffron/20 to-transparent" />
    </div>
  );
}
