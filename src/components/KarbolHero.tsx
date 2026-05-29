import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Send, CheckCircle2, MessageSquare, Sparkles, X, Star } from "lucide-react";
import StackMediaLogo from "./StackMediaLogo";
import { BrandButton } from "./ui/BrandButton";

// List of target perfect-for client categories with custom theme colors 
const categories = [
  { text: "AI Startups", color: "text-[#F5F5F5]" },
  { text: "SaaS & Tech", color: "text-[#F5F5F5]" },
  { text: "E-commerce", color: "text-[#F5F5F5]" },
  { text: "Enterprise Brands", color: "text-[#F5F5F5]" },
  { text: "Digital Growth", color: "text-[#F5F5F5]" }
];

// Curated list of trusted brand partners with high-fidelity visual alignment
const brandPartners = [
  { name: "velto", prefix: "◇", suffix: "" },
  { name: "sonar", prefix: "✦", suffix: "" },
  { name: "BLOOM", prefix: "❃", suffix: "" },
  { name: "TENQ", prefix: "⬡", suffix: "" },
  { name: "9north", prefix: "", suffix: "↗" }
];

interface KarbolHeroProps {
  onOpenContact: () => void;
}

export default function KarbolHero({ onOpenContact }: KarbolHeroProps) {
  const [currentIdx, setCurrentIdx] = useState(0);

  // Smooth vertical carousel effect for the categories
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % categories.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="karbol-hero-section" className="w-full p-0 m-0">
      {/* Immersive Laptop Screen Cover Shape Container with Display-grade Layout */}
      <div className="relative h-full min-h-[620px] lg:min-h-[700px] w-full bg-[#050505] overflow-hidden border-b border-neutral-900 flex flex-col justify-between p-6 sm:p-12 lg:p-16 pt-24 sm:pt-32 lg:pt-36">
        
        {/* Ambient Video & Poster Background Integration */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden select-none pointer-events-none">
          <video
            src="https://framerusercontent.com/assets/HNyLpx7UFbzpUWYPWRRVpLdnLM.mp4"
            loop
            preload="auto"
            poster="https://framerusercontent.com/images/lq2sNWk1NFcyyy9l3aLxf2PQ.png?width=2732&height=1440"
            muted
            playsInline
            autoPlay
            className="w-full h-full object-cover opacity-65 mix-blend-screen scale-[1.03]"
            id="bg-hero-video"
          />
          {/* Radial mask overlay ensuring high color contrast for white dynamic elements */}
          <div className="absolute inset-0 bg-radial from-transparent via-[#050505]/80 to-[#020202] z-10" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#020202] to-transparent z-10" />
        </div>

        {/* Core Hero Content Layout - Placed in safe foreground layer */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch pt-12 md:pt-16 h-full flex-grow max-w-7xl mx-auto w-full">
          
          {/* Left Column Content Block (65% Spanning Viewport Width) */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-4 sm:gap-5 py-6">
            
            {/* Branded Vector Logo and Large Dynamic Headings */}
            <div className="space-y-6 sm:space-y-8">

              {/* AI touch badge pill */}
              <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full text-emerald-400 text-[10px] font-mono tracking-wider uppercase font-bold self-start select-none animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Advanced Neural Media & AI Performance Engine</span>
              </div>

              {/* Spectacular STACK MEDIA logo */}
              <div className="flex items-center select-none mb-1 max-w-[200px] sm:max-w-[240px]">
                <StackMediaLogo className="h-[52px] sm:h-[64px] text-white" />
              </div>
              
              {/* Spectacular Bold Heading Title Replication */}
              <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-display font-bold text-white tracking-[-0.03em] leading-[1.1] transition-all duration-300">
                AI-driven strategies that <br />spark exponential growth.
              </h1>

              {/* Elegant Accent Custom Line Separator */}
              <div className="w-full h-[1px] bg-neutral-800/80 my-5" />

              {/* Sub-text Context description */}
              <p className="text-[#bfbfbf] text-sm sm:text-base leading-relaxed font-sans font-light max-w-xl">
                Stack Media is a performance-first, AI-empowered digital growth partner helping brands scale through neural market intelligence, predictive audience engineering, and hyper-optimized creative automation.
              </p>
            </div>

            {/* Elegant Static Brand Pill representing exact design in screenshot */}
            <div className="pt-1">
              <div className="inline-flex flex-wrap items-center bg-[#0d0d0d]/45 backdrop-blur-md border border-neutral-800/80 rounded-2xl px-5 py-3.5 gap-x-6 gap-y-3 shadow-xl">
                <span className="text-xs font-sans tracking-wide text-zinc-400 font-medium whitespace-nowrap">
                  Trusted by:
                </span>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-zinc-300 text-[13px] font-medium tracking-wide">
                  {brandPartners.map((brand, bIdx) => (
                    <div 
                      key={bIdx} 
                      className="flex items-center space-x-1 hover:text-white transition-all duration-200 cursor-pointer select-none"
                    >
                      {brand.prefix && (
                        <span className="text-zinc-500 text-[14px] font-light">
                          {brand.prefix}
                        </span>
                      )}
                      <span className="font-display font-medium tracking-wider uppercase text-xs sm:text-[13px]">
                        {brand.name}
                      </span>
                      {brand.suffix && (
                        <span className="text-zinc-500 text-[10px]">
                          {brand.suffix}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column Layout Container (35% Spanning Viewport Width) */}
          <div className="lg:col-span-5 flex flex-col justify-start lg:pl-12">
            
            {/* Dynamic Slogan rotating container */}
            <div className="lg:mt-32 space-y-3 lg:text-left self-start lg:self-stretch">
              <p className="text-sm sm:text-base font-sans font-medium tracking-wide text-[#bfbfbf]">
                Perfect for:
              </p>
              
              {/* Dynamic scrolling slide block */}
              <div className="h-[52px] sm:h-[68px] overflow-hidden relative flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIdx}
                    initial={{ y: 38, opacity: 0, scale: 0.96 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: -38, opacity: 0, scale: 0.96 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 120, 
                      damping: 15,
                      mass: 0.8
                    }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-white select-none"
                  >
                    {categories[currentIdx].text}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Custom Interactive Profile contact widget (Floating Bottom right) */}
            <div className="mt-8 lg:mt-12 self-stretch">
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] flex items-center justify-between gap-4 border border-white/90">
                
                {/* Profile info column */}
                <div className="flex items-center space-x-3">
                  <div className="relative shrink-0">
                    <img 
                      src="https://framerusercontent.com/images/ie2puKNWFO3ROHrMHHAfhPnFKU.jpg?width=128" 
                      alt="Emma Carter"
                      className="w-10 h-10 rounded-full object-cover border border-zinc-100 select-none pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                    {/* Vibrant Notification Badge */}
                    <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="absolute inset-0 bg-red-400 rounded-full animate-pulse" />
                    </span>
                  </div>

                  <div className="leading-tight">
                    <h4 className="text-zinc-900 font-sans font-medium text-[13px] sm:text-sm tracking-tight">
                      Emma Carter
                    </h4>
                    <p className="text-zinc-500 font-sans text-[11px] leading-tight mt-0.5">
                      Customer Success
                    </p>
                  </div>
                </div>

                {/* Contact CTA button (Invert styling - Black background) */}
                <BrandButton
                  variant="dot"
                  label="Contact us"
                  onClick={onOpenContact}
                  className="!text-[11px] sm:!text-xs !px-4 !py-2 sm:!px-[18px] sm:!py-[10px]"
                />

              </div>
              
              {/* Premium footer branding metadata - Styled with Made in Framer look */}
              <div className="mt-3 flex justify-end select-none">
                <div className="bg-neutral-900/60 border border-neutral-800 px-3 py-1.5 rounded-full inline-flex items-center space-x-1.5 text-[10px] font-sans font-light text-zinc-400 hover:text-white hover:bg-neutral-900 transition-all cursor-pointer">
                  <div className="w-1.5 h-1.5 relative">
                    <span className="absolute inset-0 bg-[#F5F5F5] rounded-sm rotate-45" />
                  </div>
                  <span>Made in React &amp; Motion</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
