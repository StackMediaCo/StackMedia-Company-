'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowUpRight, Check, Send, Inbox, Star } from 'lucide-react';

interface ContactPageProps {
  onSuccess?: () => void;
}

export default function ContactPage({ onSuccess }: ContactPageProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    emailAddress: "",
    projectDetails: "",
    acceptTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!formData.emailAddress.trim() || !formData.emailAddress.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.acceptTerms) {
      setErrorMessage("Please accept the terms and privacy policy to proceed.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    // Simulate high-end agency delivery pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      if (onSuccess) {
        onSuccess();
      }
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] font-sans pt-28 pb-20 overflow-hidden relative">
      
      {/* Decorative premium floating element that mimics the organic hand/mesh form from the screenshot */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-zinc-800/10 to-amber-500/[0.03] blur-3xl pointer-events-none select-none" />
      <div className="absolute top-[15%] left-[30vw] pointer-events-none select-none z-10 hidden lg:block">
        {/* Modernist 3D-styled geometric paperplane outline or floating hand abstraction in SVG */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [2, 5, 2]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative opacity-35"
        >
          {/* Elegant structural cursor shape that acts as an interaction anchor */}
          <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 150 C80 90, 120 70, 160 80 C150 110, 120 140, 80 160 Z" fill="url(#glass-grad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <circle cx="160" cy="80" r="12" fill="#F5F5F5" className="animate-pulse" />
            <path d="M160 80 L90 120" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="4 4" />
            <defs>
              <linearGradient id="glass-grad" x1="50" y1="150" x2="160" y2="80" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" stopOpacity="0.08" />
                <stop offset="1" stopColor="white" stopOpacity="0.01" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-20">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Display Headline, Big CTA & Bottom Link Pairs) */}
          <div className="lg:col-span-5 space-y-16 lg:sticky lg:top-28">
            
            <div className="space-y-6">
              <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase font-bold block">
                get in touch
              </span>
              <p className="text-zinc-400 font-sans text-sm sm:text-base tracking-tight font-light max-w-sm">
                Let's make something amazing, together.
              </p>
            </div>

            {/* Huge display typography to match the exact "just send it." visual weight */}
            <div className="space-y-0 relative">
              <h1 className="text-[64px] sm:text-[90px] font-sans font-black tracking-[-0.05em] uppercase text-white leading-[0.85]">
                just<br />
                send it<span className="text-zinc-650">.</span>
              </h1>
            </div>

            {/* Bottom column links/info matching exact screenshot modules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-zinc-900">
              
              {/* You don't like forms? Column */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-500 block">
                    You don't like forms?
                  </span>
                  <p className="text-[11.5px] leading-relaxed text-zinc-400 font-light">
                    StackMedia is a performance-driven agency creating custom conversions, pipelines, and search architectures for amazing teams.
                  </p>
                </div>
                <div>
                  <a
                    href="mailto:say_hi@compose.com"
                    className="inline-flex items-center space-x-1 px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-full text-xs text-white tracking-wide transition-all cursor-pointer font-sans"
                  >
                    <span>say_hi@compose.com</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Looking for support / work? Column */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-500 block">
                    Looking to do great work?
                  </span>
                  <p className="text-[11.5px] leading-relaxed text-zinc-400 font-light">
                    We are constantly recruiting high-performing media experts, conversion-rate engineers, and top-tier designers.
                  </p>
                </div>
                <div>
                  <a
                    href="#careers"
                    onClick={(e) => { e.preventDefault(); alert("Careers module configured: Please email your portfolio directly to say_hi@compose.com."); }}
                    className="inline-flex items-center space-x-1 px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-full text-xs text-white tracking-wide transition-all cursor-pointer font-sans"
                  >
                    <span>Job Openings</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column (Top 3-Column Pitch & Bottom High-Fidelity Contact Form) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Top Row: Strategy, Design, Development Pillars precisely matching visual reference */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-12 border-b border-zinc-900 text-left">
              
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-bold">
                  Strategy.
                </h4>
                <p className="text-[11.5px] leading-relaxed text-zinc-500 font-light">
                  Build a reliable brand foundation that aligns design, aesthetic and strategy for premium ROI metrics.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-bold">
                  Design.
                </h4>
                <p className="text-[11.5px] leading-relaxed text-zinc-500 font-light">
                  Design that fortifies the connection between your brand and customers with flawless, sleek interfaces.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-bold">
                  Development.
                </h4>
                <p className="text-[11.5px] leading-relaxed text-zinc-500 font-light">
                  Development that pushes digital boundaries while enabling top speed, performance, and responsive indexing.
                </p>
              </div>

            </div>

            {/* Bottom Portion: High Contrast Refokus-Style Form */}
            <div>
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-[#0e0e0e] border border-emerald-950 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl"
                  >
                    <div className="w-16 h-16 bg-emerald-950/50 border border-emerald-900 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white tracking-tight">Transmission Received!</h3>
                      <p className="text-zinc-400 text-xs sm:text-sm font-light max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out. Our growth engineers have queued your dossier. We normally dispatch analysis reports in 12-24 hours.
                      </p>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitSuccess(false);
                          setFormData({
                            fullName: "",
                            company: "",
                            emailAddress: "",
                            projectDetails: "",
                            acceptTerms: false
                          });
                        }}
                        className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-850 rounded-full text-xs text-white border border-zinc-800 tracking-wider uppercase font-semibold transition-colors"
                      >
                        Send another transmission
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8 font-sans">
                    
                    {/* Form Header error display */}
                    {errorMessage && (
                      <div className="p-4 bg-rose-950/40 border border-rose-900 rounded-2xl text-rose-300 text-xs flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Field 1: Full Name */}
                    <div className="space-y-2.5">
                      <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Liam Sterling"
                        className="w-full bg-[#141414] border border-zinc-900 focus:border-zinc-700 rounded-2xl px-5 py-4 text-sm text-white placeholder-zinc-650 outline-none transition-all duration-200"
                        required
                      />
                    </div>

                    {/* Field 2: Company */}
                    <div className="space-y-2.5">
                      <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Acme Corporation"
                        className="w-full bg-[#141414] border border-zinc-900 focus:border-zinc-700 rounded-2xl px-5 py-4 text-sm text-white placeholder-zinc-650 outline-none transition-all duration-200"
                      />
                    </div>

                    {/* Field 3: Email Address */}
                    <div className="space-y-2.5">
                      <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="emailAddress"
                        value={formData.emailAddress}
                        onChange={handleInputChange}
                        placeholder="e.g. liam@acme.com"
                        className="w-full bg-[#141414] border border-zinc-900 focus:border-zinc-700 rounded-2xl px-5 py-4 text-sm text-white placeholder-zinc-650 outline-none transition-all duration-200"
                        required
                      />
                    </div>

                    {/* Field 4: Tell us about your project */}
                    <div className="space-y-2.5">
                      <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                        Tell us about your project
                      </label>
                      <textarea
                        name="projectDetails"
                        value={formData.projectDetails}
                        onChange={handleInputChange}
                        rows={5}
                        placeholder="Describe your active conversion obstacles, platform specs, scaling targets..."
                        className="w-full bg-[#141414] border border-zinc-900 focus:border-zinc-700 rounded-2xl p-5 text-sm text-white placeholder-zinc-650 outline-none transition-all duration-200 resize-none"
                      />
                    </div>

                    {/* Privacy terms checkbox exactly matched layout wise */}
                    <div className="flex items-start space-x-3 pt-2">
                      <div className="flex items-center h-5">
                        <input
                          id="acceptTerms"
                          name="acceptTerms"
                          type="checkbox"
                          checked={formData.acceptTerms}
                          onChange={handleCheckboxChange}
                          className="w-4 h-4 bg-[#141414] border border-zinc-900 text-white rounded cursor-pointer accent-white"
                        />
                      </div>
                      <div className="text-xs text-zinc-500">
                        <label htmlFor="acceptTerms" className="cursor-pointer select-none">
                          I hereby accept StackMedia General Terms and Privacy Policy.
                        </label>
                      </div>
                    </div>

                    {/* Submit Pill Button matching design guidelines */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative inline-flex items-center justify-center space-x-2 bg-transparent hover:bg-white text-white hover:text-black py-3 px-8 rounded-full cursor-pointer transition-all duration-350 select-none font-semibold text-xs tracking-wider uppercase border border-zinc-750 hover:border-white disabled:opacity-50"
                      >
                        <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>

                  </form>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
