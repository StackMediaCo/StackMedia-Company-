'use client';

import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Play, Compass, MessageSquare } from "lucide-react";

interface AboutUsProps {
  onOpenContact?: () => void;
  onNavigateToTeam?: () => void;
}

export default function AboutUs({ onOpenContact, onNavigateToTeam }: AboutUsProps) {
  return (
    <section 
      id="about-us-section" 
      className="w-full bg-[#f6f6f6] py-14 sm:py-20 lg:py-24 border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
        
        {/* Main Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-200/60 pb-8">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-400 uppercase font-bold block">
              strategic model
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-neutral-950 uppercase leading-none">
              Who are we<span className="text-zinc-400">?</span>
            </h2>
          </div>
          <p className="text-zinc-500 font-sans text-sm sm:text-[14.5px] max-w-md leading-relaxed font-light font-sans">
            We are a modern, high-intensity growth accelerator engineering robust conversion systems and brand pipelines for ambitious digital teams.
          </p>
        </div>

        {/* Bento Grid layout directly matching reference design layout, spacing, and styling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* =========================================================================
              LEFT COLUMN: TALL COLUMN COLLAPSED AS TWO DYNAMIC CARDS (3 COLS)
             ========================================================================= */}
          <div className="lg:col-span-3 flex flex-col gap-5 justify-between">
            
            {/* Card 1a: Strategic Services (Tall-ish Layout) */}
            <motion.div
              whileHover="hover"
              initial="initial"
              className="group relative rounded-[28px] bg-[#EBEBEB] p-6.5 flex flex-col justify-between h-[340px] border border-zinc-300/45 overflow-hidden transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-base sm:text-[17px] font-sans font-black uppercase text-neutral-950 leading-tight tracking-tight max-w-[125px]">
                  Strategic Services
                </h3>
                <motion.div 
                  variants={{
                    initial: { x: 0, y: 0 },
                    hover: { x: 3, y: -3 }
                  }}
                  transition={{ type: "spring", stiffness: 350 }}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-neutral-950 shadow-sm cursor-pointer select-none"
                  onClick={onOpenContact}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </motion.div>
              </div>

              {/* Animated Interactive Spiral Coil Vector - mimicking the screenshot's complex 3D wire coils */}
              <div className="my-auto flex items-center justify-center relative h-36">
                <motion.svg
                  width="130"
                  height="110"
                  viewBox="0 0 130 110"
                  className="text-neutral-950"
                  animate={{
                    scaleY: [1, 1.08, 1.02, 1.1, 1],
                    scaleX: [1, 0.97, 1.03, 0.95, 1],
                    rotate: [2, -2, 3, -1, 2]
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <g fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.8">
                    {/* Multi-layered elliptical coils representing high tension 3D geometric spring */}
                    {Array.from({ length: 9 }).map((_, i) => {
                      const yCenter = 15 + i * 10;
                      return (
                        <ellipse 
                          key={i} 
                          cx="65" 
                          cy={yCenter} 
                          rx="45" 
                          ry="12" 
                          className="opacity-75"
                          style={{
                            strokeDasharray: i % 2 === 0 ? "none" : "3 1"
                          }}
                        />
                      );
                    })}
                    {/* Connecting vertical spine to enhance structural rigidity */}
                    <path d="M65, 12 L65, 102" strokeDasharray="2 2" opacity="0.35" />
                  </g>
                </motion.svg>
              </div>

              {/* Styled capsule pills aligned exactly like screenshot */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {["conversion ads", "ROI analytics", "UGC hooks"].map((pill, pIdx) => (
                  <span 
                    key={pIdx}
                    className="px-2 py-1 bg-white/70 border border-zinc-300/30 rounded-full text-[9px] font-mono tracking-wider text-neutral-850 uppercase select-none font-semibold"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Card 1b: Growth Assistant & Staircase Scrupture Block */}
            <motion.div
              whileHover="hover"
              className="group relative rounded-[28px] bg-white p-6.5 flex flex-col justify-between h-[230px] border border-zinc-200 shadow-sm overflow-hidden"
            >
              <div>
                <span className="text-[9px] font-mono tracking-[0.18em] text-zinc-400 block uppercase mb-1">
                  authority navigator
                </span>
                <p className="text-xs sm:text-[13px] leading-snug font-sans font-semibold text-neutral-800 tracking-tight">
                  Your trusted wingman in a hyper competitive digital space.
                </p>
              </div>

              {/* Abstract Slate Stepped block vector representing the 3D block at bottom of Card 1b */}
              <div className="h-24 flex items-end justify-center overflow-hidden relative">
                <motion.svg
                  width="110"
                  height="80"
                  viewBox="0 0 110 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-neutral-900"
                  variants={{
                    hover: { y: -2, scale: 1.03 }
                  }}
                  transition={{ type: "spring", stiffness: 220 }}
                >
                  {/* Step 1 - Lowest Step */}
                  <polygon points="10,65 35,52 65,65 40,78" fill="#ECECEC" stroke="#CCCCCC" strokeWidth="0.75" />
                  <polygon points="10,65 40,78 40,74 10,61" fill="#D5D5D5" />
                  <polygon points="40,78 65,65 65,61 40,74" fill="#B8B8B8" />

                  {/* Step 2 - Middle Step */}
                  <polygon points="30,48 55,35 85,48 60,61" fill="#C5C5C5" stroke="#999999" strokeWidth="0.75" />
                  <polygon points="30,48 60,61 60,57 30,44" fill="#B3B3B3" />
                  <polygon points="60,61 85,48 85,44 60,57" fill="#A1A1A1" />

                  {/* Step 3 - Top Step */}
                  <polygon points="50,30 75,17 100,30 75,43" fill="#1A1A1A" stroke="#000000" strokeWidth="0.75" />
                  <polygon points="50,30 75,43 75,39 50,26" fill="#111111" />
                  <polygon points="75,43 100,30 100,26 75,39" fill="#050505" />
                </motion.svg>
              </div>
            </motion.div>

          </div>

          {/* =========================================================================
              RIGHT GRID AREA: COMBINED HORIZONTAL & LARGE ACCENT BOXES (9 COLS)
             ========================================================================= */}
          <div className="lg:col-span-9 flex flex-col gap-5 justify-between">
            
            {/* Top Row Grid inside Right Area (Video & learning material cards) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              
              {/* Card 2: Video Discovery Brief (Col span 7) */}
              <motion.div
                whileHover="hover"
                initial="initial"
                className="md:col-span-7 group relative rounded-[28px] bg-white p-6.5 flex flex-col justify-between h-[230px] border border-zinc-200 shadow-sm overflow-hidden"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-wider text-emerald-650 font-bold uppercase block">
                      Video Discovery
                    </span>
                    <h4 className="text-base sm:text-lg font-sans font-black uppercase text-neutral-950">
                      Live Briefings
                    </h4>
                  </div>
                  
                  <motion.div 
                    variants={{
                      initial: { x: 0, y: 0 },
                      hover: { x: 3, y: -3 }
                    }}
                    transition={{ type: "spring", stiffness: 350 }}
                    className="w-8 h-8 rounded-full bg-[#f6f6f6] border border-zinc-200 flex items-center justify-center text-neutral-950 cursor-pointer select-none"
                    onClick={onOpenContact}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Floating 3D sphere resting inside curved torus drawing on side */}
                <div className="absolute right-4 bottom-4 w-44 h-28 pointer-events-none select-none">
                  <motion.svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 160 110"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Torus base outline */}
                    <motion.ellipse 
                      cx="90" 
                      cy="72" 
                      rx="48" 
                      ry="22" 
                      stroke="#CCCCCC" 
                      strokeWidth="1"
                      animate={{
                        rotate: [0, 2, -2, 0]
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                    <ellipse cx="90" cy="74" rx="35" ry="14" stroke="#E1E1E1" strokeWidth="0.75" strokeDasharray="3 3" />
                    
                    {/* Floating Sphere */}
                    <motion.circle 
                      cx="80" 
                      cy="50" 
                      r="16" 
                      fill="url(#sphere-shading)" 
                      stroke="#AAAAAA" 
                      strokeWidth="0.5"
                      animate={{
                        y: [-5, 5, -5]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    <defs>
                      <radialGradient id="sphere-shading" cx="30%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="70%" stopColor="#DFDFDF" />
                        <stop offset="100%" stopColor="#A8A8A8" />
                      </radialGradient>
                    </defs>
                  </motion.svg>
                </div>

                <div className="relative z-10 max-w-[210px]">
                  <p className="text-[12.5px] leading-relaxed text-zinc-500 font-light">
                    Running live conversion diagnostics and mapping strategic buyer-loops in Google Meet or Slack.
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Learning Vault (Col span 5) */}
              <motion.div
                whileHover="hover"
                initial="initial"
                className="md:col-span-5 group relative rounded-[28px] bg-white p-6.5 flex flex-col justify-between h-[230px] border border-zinc-200 shadow-sm overflow-hidden"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-wider text-zinc-400 font-bold uppercase block">
                      Learning Materials
                    </span>
                    <h4 className="text-base sm:text-lg font-sans font-black uppercase text-neutral-950 max-w-[130px] leading-tight">
                      Growth Vault
                    </h4>
                  </div>

                  <motion.div 
                    variants={{
                      initial: { x: 0, y: 0 },
                      hover: { x: 3, y: -3 }
                    }}
                    transition={{ type: "spring", stiffness: 350 }}
                    className="w-8 h-8 rounded-full bg-[#f6f6f6] border border-zinc-200 flex items-center justify-center text-neutral-950 cursor-pointer select-none"
                    onClick={onNavigateToTeam}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Floating cubes vector to resemble education model block */}
                <div className="absolute right-2 bottom-4 w-32 h-24 pointer-events-none select-none opacity-45 sm:opacity-80">
                  <motion.svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    animate={{
                      y: [3, -3, 3],
                      rotate: [1, -2, 1]
                    }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {/* Cube 1 */}
                    <polygon points="50,15 70,7 90,15 70,23" fill="#FFFFFF" stroke="#999999" strokeWidth="0.5" />
                    <polygon points="50,15 70,23 70,38 50,30" fill="#E8E8E8" stroke="#999999" strokeWidth="0.5" />
                    <polygon points="70,23 90,15 90,30 70,38" fill="#CCCCCC" stroke="#999999" strokeWidth="0.5" />

                    {/* Cube 2 (Lower Left) */}
                    <polygon points="25,40 40,34 55,40 40,46" fill="#FBFBFB" stroke="#B8B8B8" strokeWidth="0.5" />
                    <polygon points="25,40 40,46 40,58 25,52" fill="#EAEAEA" stroke="#B8B8B8" strokeWidth="0.5" />
                    <polygon points="40,46 55,40 55,52 40,58" fill="#D0D0D0" stroke="#B8B8B8" strokeWidth="0.5" />
                  </motion.svg>
                </div>

                <div className="space-y-4 relative z-10">
                  {/* Pills styled exactly matching reference */}
                  <div className="flex flex-wrap gap-1.5 max-w-[140px]">
                    {["video", "courses", "guides", "playbooks"].map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-zinc-100 border border-zinc-200/50 rounded-full text-[8.5px] font-mono lowercase tracking-wide text-zinc-650"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Bottom Row Grid inside Right Area (The large high-fidelity Black Card) */}
            <motion.div
              whileHover="hover"
              initial="initial"
              className="group relative rounded-[32px] bg-[#0c0c0c] text-white p-8 sm:p-10 flex flex-col md:flex-row justify-between items-stretch min-h-[320px] overflow-hidden border border-neutral-850 shadow-2xl"
            >
              {/* Left Details block inside Black Card */}
              <div className="md:w-[48%] flex flex-col justify-between space-y-6 relative z-10">
                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-[#bdf242] font-semibold uppercase block pointer-events-none">
                    growth philosophy
                  </span>
                  <h3 className="text-3xl sm:text-4xl lg:text-[40px] font-sans font-black uppercase text-white leading-[1.05] tracking-tight">
                    We simplify <br />
                    brand growth.
                  </h3>
                </div>

                <div className="space-y-1">
                  <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed font-light">
                    We empower visionary teams to act independently and build custom conversion pipelines directly, bypassing bloated legacy agency commission overhead where it is not required.
                  </p>
                </div>
              </div>

              {/* Center right: Gorgeous, interlocking isometric cubes SVG structure (with animation on hover) */}
              <div className="md:w-[46%] flex items-center justify-center relative h-56 md:h-auto mt-6 md:mt-0 select-none">
                <motion.svg
                  width="200"
                  height="180"
                  viewBox="0 0 200 180"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white"
                  variants={{
                    hover: { scale: 1.04, rotate: 1 }
                  }}
                  transition={{ type: "spring", stiffness: 180, damping: 15 }}
                >
                  <g fill="none" stroke="currentColor" strokeWidth="1">
                    {/* Isometric block 1 (Lowest Central) */}
                    <polygon points="100,105 130,88 160,105 130,122" fill="#141414" strokeWidth="1.25" />
                    <polygon points="100,105 130,122 130,152 100,135" fill="#0C0C0C" strokeWidth="1.25" opacity="0.9" />
                    <polygon points="130,122 160,105 160,135 130,152" fill="#1B1B1B" strokeWidth="1.25" opacity="0.9" />

                    {/* Isometric block 2 (Left Mid) */}
                    <g opacity="0.95">
                      <polygon points="50,75 80,58 110,75 80,92" fill="#1F1F1F" strokeWidth="1.25" />
                      <polygon points="50,75 80,92 80,122 50,105" fill="#111111" strokeWidth="1.25" />
                      <polygon points="80,92 110,75 110,105 80,122" fill="#252525" strokeWidth="1.25" />
                    </g>

                    {/* Isometric block 3 (Right Mid) */}
                    <g opacity="0.9">
                      <polygon points="110,55 140,38 170,55 140,72" fill="#111111" strokeWidth="1.25" />
                      <polygon points="110,55 140,72 140,102 110,85" fill="#0A0A0A" strokeWidth="1.25" />
                      <polygon points="140,72 170,55 170,85 140,102" fill="#1E1E1E" strokeWidth="1.25" />
                    </g>

                    {/* Dotted geometric projection guidelines wrapping blocks to resemble screenshot CAD style */}
                    <path d="M50,75 L100,105 M110,55 L160,105 M130,152 L80,122" stroke="#FFFFFF" strokeDasharray="3 3" opacity="0.15" />
                    <circle cx="50" cy="75" r="2.5" fill="#FFFFFF" opacity="0.5" className="animate-pulse" />
                    <circle cx="160" cy="105" r="2.5" fill="#FFFFFF" opacity="0.5" className="animate-pulse" />
                    <circle cx="140" cy="38" r="2.5" fill="#FFFFFF" opacity="0.5" className="animate-pulse" />
                  </g>
                </motion.svg>

                {/* Arrow up-right at Top Right (Strict white matching reference) */}
                <motion.div 
                  variants={{
                    initial: { x: 0, y: 0 },
                    hover: { x: 3, y: -3 }
                  }}
                  transition={{ type: "spring", stiffness: 350 }}
                  className="absolute top-0 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer select-none"
                  onClick={onOpenContact}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </motion.div>

                {/* Minimalist round social icons bottom right matching exactly */}
                <div className="absolute bottom-0 right-0 flex items-center space-x-2 relative z-20">
                  {[
                    { id: "vk", path: "M1 1.5 C2 2.5 4 4.5 5 4 C6 3.5 7 1.5 7 1.5", comp: Compass },
                    { id: "play", path: "", comp: Play },
                    { id: "tg", path: "", comp: MessageSquare },
                  ].map((ic, iIdx) => (
                    <motion.button
                      key={iIdx}
                      type="button"
                      whileHover={{ scale: 1.15, rotate: 5, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={onOpenContact}
                      className="w-8 h-8 rounded-full border border-neutral-800 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center text-white cursor-pointer transition-transform duration-200"
                    >
                      {React.createElement(ic.comp, { 
                        className: "w-3.5 h-3.5",
                        // Make play icon look filled
                        fill: ic.id === "play" ? "currentColor" : "none"
                      })}
                    </motion.button>
                  ))}
                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
