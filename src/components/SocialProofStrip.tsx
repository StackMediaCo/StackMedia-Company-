"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, CheckCircle2, ShieldCheck, Trophy, ChevronLeft, ChevronRight } from "lucide-react";

interface Review {
  stars: number;
  quote: string;
  author: string;
  role: string;
}

export default function SocialProofStrip() {
  const reviews: Review[] = [
    {
      stars: 5,
      quote: "Stack Media completely re-engineered our acquisition channel. Our lead cost dropped by 42% in ninety days.",
      author: "Evelyn Vance",
      role: "Growth Lead, FinTech Group"
    },
    {
      stars: 5,
      quote: "Highly professional team with absolute clarity on attribution modeling. No fluff, just scalable returns.",
      author: "Christian Berg",
      role: "Founder, Norden Supply"
    },
    {
      stars: 5,
      quote: "Our search visibility went from invisible to absolute category dominance. Exceptional execution.",
      author: "Sarah J. K.",
      role: "Head of Marketing, Clara Health"
    },
    {
      stars: 5,
      quote: "The paid advertising sequence delivered a 3.4x return on ad spend within the launch month. Incredible speed.",
      author: "Marcus Thorne",
      role: "VP of Acquisition, Apex Retail"
    },
    {
      stars: 5,
      quote: "Their short-form content flows put us in front of millions. Absolutely changed our organic interaction trajectory.",
      author: "Livia Chen",
      role: "Creative Director, Hue Cosmetics"
    },
    {
      stars: 5,
      quote: "Very calculated and data-driven approach. The GHL setups and email sequences work completely hands-free.",
      author: "Devon Patel",
      role: "Operations VP, ShipSmarter Logistics"
    },
    {
      stars: 5,
      quote: "Exceptional communication combined with top-tier technical SEO competency. Our organic revenue grew by 150%.",
      author: "Amelia Vance",
      role: "CEO, Solas Wellness"
    },
    {
      stars: 5,
      quote: "Best decision we made this year. High agency standards, clean engineering, and fully transparent reporting.",
      author: "Julian Frost",
      role: "Chief Technology Officer, Nexis SaaS"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const totalSlides = reviews.length;

  // Auto-play loop shifting by 1 position every 4.5 seconds
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(interval);
  }, [totalSlides, isHovered]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Helper to retrieve review based on slot offset (SSR-Safe approach)
  const getReviewAtOffset = (offset: number) => {
    return reviews[(currentIndex + offset) % totalSlides];
  };

  return (
    <section 
      id="social-proof-strip" 
      className="w-full max-w-none m-0 px-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-white border-y border-neutral-200/80 rounded-none pt-[100px] pb-[100px] pl-6 md:pl-[150px] pr-6 md:pr-[150px] space-y-8 shadow-xs">
        
        {/* Core Stats Overview Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-neutral-100">
          
          {/* Trustpilot / Google style Rating Block */}
          <div className="flex items-center space-x-4">
            <div className="bg-neutral-50 p-3 rounded-2xl border border-neutral-150 flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-sans font-black text-xl text-neutral-950 leading-none">4.9/5.0</span>
                <div className="flex text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
              </div>
              <p className="text-xs text-neutral-500 font-sans mt-0.5 font-medium">Verified Customer Satisfaction Index</p>
            </div>
          </div>

          {/* Retention / Performance Block */}
          <div className="flex items-center space-x-4 md:border-x md:border-neutral-100 md:px-6">
            <div className="bg-neutral-50 p-3 rounded-2xl border border-neutral-150 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-sans font-black text-xl text-neutral-950 leading-none">96.4%</span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 uppercase">
                  Elite
                </span>
              </div>
              <p className="text-xs text-neutral-500 font-sans mt-0.5 font-medium">Monthly Active Client Retention Rate</p>
            </div>
          </div>

          {/* Industry recognition Block */}
          <div className="flex items-center space-x-4 lg:pl-6">
            <div className="bg-neutral-50 p-3 rounded-2xl border border-neutral-150 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-neutral-800" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-sans font-black text-lg text-neutral-950 tracking-tight leading-none">Verified Partner</span>
              </div>
              <p className="text-xs text-neutral-500 font-sans mt-0.5 font-medium">Certified on Meta, Google & TikTok Platforms</p>
            </div>
          </div>

        </div>

        {/* Carousel Header featuring Navigation Triggers & Counter */}
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-1">
            <h3 className="text-sm font-mono uppercase tracking-widest font-extrabold text-neutral-400">
              Client Commendations
            </h3>
            <p className="text-xs text-neutral-500 font-sans font-medium">
              Real-time scaling testimonials from our eight active corporate partners.
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrev}
              type="button"
              className="p-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 active:scale-95 text-neutral-700 transition-all cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono text-neutral-400 select-none font-bold">
              {String(currentIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
            </span>
            <button
              onClick={handleNext}
              type="button"
              className="p-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 active:scale-95 text-neutral-700 transition-all cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Item Carousel Viewport */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-2 min-h-[220px]">
          
          {/* Card Slot 0 - Always visible */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`slot-0-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-between bg-zinc-50/50 hover:bg-neutral-950 hover:text-white rounded-xl p-5 border border-neutral-150 hover:border-neutral-900 transition-all duration-300 shadow-3xs group cursor-default"
            >
              <div className="space-y-3">
                <div className="flex items-center space-x-1">
                  {[...Array(getReviewAtOffset(0).stars)].map((_, sIdx) => (
                    <Star 
                      key={sIdx} 
                      className="w-3.5 h-3.5 text-amber-500 fill-amber-400 group-hover:text-amber-400 transition-colors" 
                    />
                  ))}
                </div>
                <p className="text-xs text-neutral-700 group-hover:text-neutral-200 font-sans italic font-medium leading-relaxed line-clamp-4">
                  "{getReviewAtOffset(0).quote}"
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-neutral-200/60 group-hover:border-neutral-800 flex items-center justify-between">
                <div className="min-w-0 flex-1 pr-2">
                  <h4 className="text-[11px] font-sans font-extrabold text-neutral-950 group-hover:text-white transition-colors truncate">
                    {getReviewAtOffset(0).author}
                  </h4>
                  <p className="text-[9px] font-mono text-neutral-400 font-semibold group-hover:text-neutral-500 transition-colors truncate">
                    {getReviewAtOffset(0).role}
                  </p>
                </div>
                <div className="w-5 h-5 rounded-full bg-neutral-100 group-hover:bg-neutral-905 flex items-center justify-center shrink-0 border border-neutral-200 group-hover:border-neutral-850">
                  <span className="text-[9px] font-bold text-emerald-600">✓</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Card Slot 1 - Hidden on mobile, visible on tablet and desktop */}
          <div className="hidden md:flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={`slot-1-${currentIndex}`}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="flex flex-col justify-between h-full bg-zinc-50/50 hover:bg-neutral-950 hover:text-white rounded-xl p-5 border border-neutral-150 hover:border-neutral-900 transition-all duration-300 shadow-3xs group cursor-default"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(getReviewAtOffset(1).stars)].map((_, sIdx) => (
                      <Star 
                        key={sIdx} 
                        className="w-3.5 h-3.5 text-amber-500 fill-amber-400 group-hover:text-amber-400 transition-colors" 
                      />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-700 group-hover:text-neutral-200 font-sans italic font-medium leading-relaxed line-clamp-4">
                    "{getReviewAtOffset(1).quote}"
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-neutral-200/60 group-hover:border-neutral-800 flex items-center justify-between">
                  <div className="min-w-0 flex-1 pr-2">
                    <h4 className="text-[11px] font-sans font-extrabold text-neutral-950 group-hover:text-white transition-colors truncate">
                      {getReviewAtOffset(1).author}
                    </h4>
                    <p className="text-[9px] font-mono text-neutral-400 font-semibold group-hover:text-neutral-500 transition-colors truncate">
                      {getReviewAtOffset(1).role}
                    </p>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-neutral-100 group-hover:bg-neutral-905 flex items-center justify-center shrink-0 border border-neutral-200 group-hover:border-neutral-850">
                    <span className="text-[9px] font-bold text-emerald-600">✓</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Card Slot 2 - Hidden on mobile/tablet, visible on desktop */}
          <div className="hidden lg:flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={`slot-2-${currentIndex}`}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="flex flex-col justify-between h-full bg-zinc-50/50 hover:bg-neutral-950 hover:text-white rounded-xl p-5 border border-neutral-150 hover:border-neutral-900 transition-all duration-300 shadow-3xs group cursor-default"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(getReviewAtOffset(2).stars)].map((_, sIdx) => (
                      <Star 
                        key={sIdx} 
                        className="w-3.5 h-3.5 text-amber-500 fill-amber-400 group-hover:text-amber-400 transition-colors" 
                      />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-700 group-hover:text-neutral-200 font-sans italic font-medium leading-relaxed line-clamp-4">
                    "{getReviewAtOffset(2).quote}"
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-neutral-200/60 group-hover:border-neutral-800 flex items-center justify-between">
                  <div className="min-w-0 flex-1 pr-2">
                    <h4 className="text-[11px] font-sans font-extrabold text-neutral-950 group-hover:text-white transition-colors truncate">
                      {getReviewAtOffset(2).author}
                    </h4>
                    <p className="text-[9px] font-mono text-neutral-400 font-semibold group-hover:text-neutral-500 transition-colors truncate">
                      {getReviewAtOffset(2).role}
                    </p>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-neutral-100 group-hover:bg-neutral-905 flex items-center justify-center shrink-0 border border-neutral-200 group-hover:border-neutral-850">
                    <span className="text-[9px] font-bold text-emerald-600">✓</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Card Slot 3 - Hidden on mobile/tablet, visible on desktop */}
          <div className="hidden lg:flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={`slot-3-${currentIndex}`}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.35, delay: 0.15 }}
                className="flex flex-col justify-between h-full bg-zinc-50/50 hover:bg-neutral-950 hover:text-white rounded-xl p-5 border border-neutral-150 hover:border-neutral-900 transition-all duration-300 shadow-3xs group cursor-default"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(getReviewAtOffset(3).stars)].map((_, sIdx) => (
                      <Star 
                        key={sIdx} 
                        className="w-3.5 h-3.5 text-amber-500 fill-amber-400 group-hover:text-amber-400 transition-colors" 
                      />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-700 group-hover:text-neutral-200 font-sans italic font-medium leading-relaxed line-clamp-4">
                    "{getReviewAtOffset(3).quote}"
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-neutral-200/60 group-hover:border-neutral-800 flex items-center justify-between">
                  <div className="min-w-0 flex-1 pr-2">
                    <h4 className="text-[11px] font-sans font-extrabold text-neutral-950 group-hover:text-white transition-colors truncate">
                      {getReviewAtOffset(3).author}
                    </h4>
                    <p className="text-[9px] font-mono text-neutral-400 font-semibold group-hover:text-neutral-500 transition-colors truncate">
                      {getReviewAtOffset(3).role}
                    </p>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-neutral-100 group-hover:bg-neutral-905 flex items-center justify-center shrink-0 border border-neutral-200 group-hover:border-neutral-850">
                    <span className="text-[9px] font-bold text-emerald-600">✓</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Clickable Progressive Dot Indicators */}
        <div className="flex items-center justify-center space-x-1.5 pt-1">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              type="button"
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentIndex ? "w-6 bg-neutral-950" : "w-1.5 bg-neutral-200 hover:bg-neutral-300"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Subtle Bottom Trust Signoff */}
        <div className="flex items-center justify-center space-x-2.5 pt-2 text-center text-xs font-sans text-neutral-400 font-semibold">
          <Trophy className="w-3.5 h-3.5 text-neutral-400" />
          <span>Recognized by industry leaders for transparent strategic pipeline engineering</span>
        </div>

      </div>
    </section>
  );
}
