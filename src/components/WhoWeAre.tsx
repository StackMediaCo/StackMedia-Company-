import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Play, Plus } from "lucide-react";
import { BrandButton } from "./ui/BrandButton";

interface WhoWeAreProps {
  onNavigateToAbout?: () => void;
  onNavigateToTeam?: () => void;
}

export default function WhoWeAre({ onNavigateToAbout, onNavigateToTeam }: WhoWeAreProps) {
  // Ultra premium real team faces matching the clean interface design
  const avatars = [
    { src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&h=120&fit=crop&crop=face", alt: "Ava" },
    { src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=face", alt: "Liam" },
    { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&h=120&fit=crop&crop=face", alt: "Chloe" },
    { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face", alt: "Marcus" },
  ];

  return (
    <section 
      id="who-are-we-reference-section" 
      className="w-full bg-[#f8f9fa] py-20 sm:p-24 lg:py-28 overflow-hidden border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Header Block with Who are we indicator and Large paragraph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left Column - Bullet Indicator with Both Navigation Buttons placed underneath */}
          <div className="lg:col-span-4 flex flex-col space-y-6 sm:space-y-8 lg:space-y-10">
            
            {/* Tag/Indicator Row */}
            <div className="flex items-center space-x-3">
              {/* Visual Overlapping circles icon inspired exactly by reference image */}
              <div className="relative w-8 h-5 shrink-0 flex items-center">
                <span className="absolute left-0 w-3.5 h-3.5 rounded-full bg-neutral-950 z-10" />
                <span className="absolute left-2.5 w-3.5 h-3.5 rounded-full border-2 border-neutral-450 bg-transparent" />
              </div>
              
              <span className="text-[13px] sm:text-sm font-sans font-bold text-neutral-900 tracking-wide uppercase">
                Who are we?
              </span>
            </div>

            {/* Quick Action Pills matching exact screenshot styles - positioned below 'Who are we?' tag */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              
              {/* About Brand Light Lime Green Pill */}
              <BrandButton
                variant="arrow"
                label="About Stack Media"
                onClick={onNavigateToAbout}
              />

              {/* Meet the Team Secondary Link */}
              <BrandButton
                variant="dot"
                label="Meet the Team"
                onClick={onNavigateToTeam}
              />

            </div>

          </div>

          {/* Right Column - Large Heading Statement configured with premium alignment and proportion */}
          <div className="lg:col-span-8">
            <h2 className="text-2xl sm:text-3.5xl lg:text-[40px] font-sans font-medium tracking-tight text-neutral-950 leading-[1.28] text-left">
              We're a dynamic digital marketing agency committed to making your business thrive. Whether you're a seasoned player in the digital landscape or just stepping into it, we have the expertise and strategies to propel your brand.
            </h2>
          </div>

        </div>

        {/* Two Visual Cards arranged side-by-side based on reference style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-16 sm:mt-20">
          
          {/* Left Card - "875+" Dark Stats Visualizer Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 relative group rounded-3xl overflow-hidden bg-neutral-950 p-8 sm:p-10 flex flex-col justify-between min-h-[300px] sm:min-h-[340px] shadow-xl border border-neutral-850"
          >
            {/* Elegant wavy lines graphic underlay matching exact layout */}
            <div className="absolute inset-0 opacity-25 select-none pointer-events-none group-hover:opacity-30 transition-opacity duration-500">
              <svg className="w-full h-full object-cover" viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,40 C30,45 20,20 60,30 C90,40 80,10 100,15 L100,100 L0,100 Z" fill="url(#wave-gradient)" />
                <path d="M0,60 C40,55 30,75 70,65 C95,58 90,85 100,90 L100,100 L0,100 Z" fill="rgba(80,80,80,0.15)" />
                <defs>
                  <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2e2e2e" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0d0d0d" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Glowing spot accent behind info */}
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#bdf242]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Content Top Column */}
            <div className="relative z-10">
              <span className="text-5xl sm:text-6xl lg:text-7xl font-sans font-bold text-white tracking-tight block">
                875 <span className="text-[#bdf242] font-semibold">+</span>
              </span>
              <p className="text-zinc-400 font-sans text-xs sm:text-[13.5px] tracking-wide mt-4 leading-relaxed max-w-[200px]">
                Project finnish with suberbly
              </p>
            </div>

            {/* Content Bottom Column - Team Avatar Cluster & Add button */}
            <div className="relative z-10 flex items-center space-x-3.5 pt-6">
              
              {/* Overlapping circle avatars */}
              <div className="flex -space-x-3">
                {avatars.map((avatar, idx) => (
                  <div 
                    key={idx} 
                    className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-neutral-950 overflow-hidden shadow-md shrink-0 block"
                  >
                    <img 
                      src={avatar.src} 
                      alt={avatar.alt} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
                
                {/* Additional green custom increment circle */}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#bdf242] text-neutral-950 border-2 border-neutral-950 flex items-center justify-center shadow-md shrink-0 z-10 select-none cursor-pointer">
                  <Plus className="w-4 h-4 text-neutral-950 stroke-[3]" />
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Card - Large Landscape Collaborate Workspace Video Testimonial layout */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-8 relative group rounded-3xl overflow-hidden bg-zinc-900 min-h-[300px] sm:min-h-[340px] flex flex-col justify-between p-6 sm:p-8 shadow-xl"
          >
            {/* Elegant high-impact digital agency team work backdrop image showing creative coworkers in high definition */}
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1531535934207-95f4cd426223?auto=format&fit=crop&w=1200&q=80"
                alt="Maxuse collaborative digital design and performance strategy team planning workspace" 
                className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.05] transition-transform duration-750 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-neutral-950/20" />
            </div>

            {/* Spacer top */}
            <div className="relative z-10" />

            {/* Centered Heading Layout exactly like reference image */}
            <div className="relative z-10 flex items-center justify-center text-center my-auto">
              <h3 className="text-3xl sm:text-4.5xl lg:text-5.5xl font-sans font-bold tracking-widest text-white select-none uppercase drop-shadow-lg">
                HOW WE WORK
              </h3>
            </div>

            {/* Testimonial Capsule hovering at bottom-right exactly matching reference picture */}
            <div className="relative z-10 self-center sm:self-end mt-auto">
              <div className="bg-white px-5 py-3 rounded-2xl flex items-center space-x-3.5 shadow-xl border border-white/90 max-w-xs transition-transform duration-300 hover:scale-[1.02]">
                
                {/* Davide Avatar Circle with transparent Play Icon layer overlay */}
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-zinc-200 shadow-sm shrink-0">
                  <img 
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80" 
                    alt="Davide Co-Founder of Maxuse" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Play circle helper styled to match the image */}
                  <div className="absolute inset-0 bg-neutral-950/20 flex items-center justify-center">
                    <div className="bg-[#bdf242] w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                      <Play className="w-2 h-2 text-neutral-950 fill-neutral-950 translate-x-[0.5px]" />
                    </div>
                  </div>
                </div>

                {/* Speaker Labels */}
                <div className="text-left shrink-0">
                  <h4 className="font-sans font-bold text-xs sm:text-[13px] text-neutral-900 tracking-tight leading-none mb-1">
                    Hear from Davide
                  </h4>
                  <p className="font-sans text-[10px] text-zinc-500 font-medium tracking-wide">
                    Co-Founder of Maxuse
                  </p>
                </div>

              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

