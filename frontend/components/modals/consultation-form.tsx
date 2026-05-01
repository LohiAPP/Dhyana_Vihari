"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, User, Mail, Phone, MapPin, MessageSquare } from "lucide-react";

interface ConsultationFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationForm({ isOpen, onClose }: ConsultationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      destination: formData.get("destination"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
        // Reset after some time
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 3000);
      } else {
        console.error("Submission failed");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-navy/80 backdrop-blur-md"
          />

          {/* Form Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onWheel={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            {/* Header Image/Background */}
            <div className="h-32 bg-brand-deep relative flex items-center px-8">
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
              <div className="relative z-10">
                <h2 className="font-heading text-2xl md:text-3xl text-white tracking-widest uppercase">
                  Sacred Consultation
                </h2>
                <p className="text-brand-saffron font-body text-xs uppercase tracking-[0.3em] font-bold mt-2">
                  Begin Your Journey of Transformation
                </p>
              </div>
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8 md:p-10">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-deep/60 font-bold">
                        <User size={12} /> Full Name
                      </label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="Arjun Sharma"
                        className="w-full bg-brand-light border-b border-brand-primary/20 p-3 focus:border-brand-primary outline-none transition-all font-body text-sm"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-deep/60 font-bold">
                        <Mail size={12} /> Email Address
                      </label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="arjun@example.com"
                        className="w-full bg-brand-light border-b border-brand-primary/20 p-3 focus:border-brand-primary outline-none transition-all font-body text-sm"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-deep/60 font-bold">
                        <Phone size={12} /> Phone Number
                      </label>
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="w-full bg-brand-light border-b border-brand-primary/20 p-3 focus:border-brand-primary outline-none transition-all font-body text-sm"
                      />
                    </div>

                    {/* Destination */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-deep/60 font-bold">
                        <MapPin size={12} /> Preferred Destination
                      </label>
                      <select name="destination" className="w-full bg-brand-light border-b border-brand-primary/20 p-3 focus:border-brand-primary outline-none transition-all font-body text-sm appearance-none">
                        <option>Tirupati</option>
                        <option>Varanasi</option>
                        <option>Rishikesh</option>
                        <option>Kedarnath</option>
                        <option>Others</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-deep/60 font-bold">
                      <MessageSquare size={12} /> Your Spiritual Seekings
                    </label>
                    <textarea
                      rows={3}
                      name="message"
                      placeholder="Tell us about the journey you envision..."
                      className="w-full bg-brand-light border-b border-brand-primary/20 p-3 focus:border-brand-primary outline-none transition-all font-body text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-saffron hover:bg-brand-deep text-white font-heading py-4 uppercase tracking-[0.4em] text-sm transition-all shadow-xl hover:shadow-brand-saffron/20 flex items-center justify-center gap-3 group disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      "Seeking Sanity..."
                    ) : (
                      <>
                        Request Consultation <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-20 text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-brand-saffron/10 text-brand-saffron rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send size={40} />
                  </div>
                  <h3 className="font-heading text-3xl text-brand-deep uppercase tracking-widest">
                    Grace Received
                  </h3>
                  <p className="text-brand-deep/60 font-body max-w-xs mx-auto italic">
                    Your request has been sent to our spiritual guides. We will reach out to you within 24 hours.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
