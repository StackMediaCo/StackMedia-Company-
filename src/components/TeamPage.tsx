'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowUpRight, Plus, Sparkles, Star } from 'lucide-react';
import { BrandButton } from './ui/BrandButton';

interface TeamPageProps {
  onOpenContact: () => void;
}

export default function TeamPage({ onOpenContact }: TeamPageProps) {
  const teamMembers = [
    {
      name: "Lauren Thompson",
      role: "Team Lead",
      company: "at fabrica®",
      description: "Blends aesthetics with functionality to create designs that not only look great but drive results.",
      imageUrl: "https://framerusercontent.com/images/aPl6cE0jS1YZHwAFXXw61N1JkQI.jpg?width=375&height=540"
    },
    {
      name: "Michael Wilson",
      role: "Full Stack Developer",
      company: "at fabrica®",
      description: "Transforms ideas into seamless, high-performing websites with clean code and attention to detail.",
      imageUrl: "https://framerusercontent.com/images/9EtXT1aFvual1dmNauTJSO1YmE.jpg?width=375&height=540"
    },
    {
      name: "Sarah Johnson",
      role: "Creative Director",
      company: "at fabrica®",
      description: "Crafts compelling narratives that connect with audiences and strengthen brand identity.",
      imageUrl: "https://framerusercontent.com/images/2tiQFkd5S2BAWIEShaSCdLTiY.jpg?width=375&height=540"
    },
    {
      name: "Christopher Miller",
      role: "UX/UI Designer",
      company: "at fabrica®",
      description: "Keeps everything on track, ensuring smooth collaboration and timely delivery.",
      imageUrl: "https://framerusercontent.com/images/33ZiQHiNM5s1AOYU8Ejc9IMhc84.jpg?width=375&height=540"
    }
  ];

  return (
    <div id="team-page-container" className="pt-28 pb-24 bg-white text-zinc-950 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-16">
        
        {/* Dynamic header section inspired by Framer markup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-zinc-100 pb-12">
          
          {/* Left Heading info */}
          <div className="lg:col-span-7 space-y-4">
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-neutral-950 uppercase leading-[1.05]">
              The faces <br className="hidden sm:block" />
              <span className="text-zinc-400">behind the projects.</span>
            </h1>
          </div>

          {/* Right Heading Sub-content */}
          <div className="lg:col-span-5 lg:pt-8 space-y-6">
            <p className="text-zinc-650 text-sm sm:text-base leading-relaxed font-normal antialiased">
              We believe great work comes <span className="text-neutral-950 font-semibold underline decoration-neutral-300">from collaboration.</span> That’s why we work closely with each other to ensure every project meets your goals and exceeds expectations.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-1">
                <div className="flex -space-x-2">
                  {teamMembers.map((member, i) => (
                    <img 
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                      src={member.imageUrl}
                      alt={member.name}
                    />
                  ))}
                </div>
                <span className="text-xs font-mono text-zinc-500 pl-2">Creative Minds</span>
              </div>
            </div>
          </div>

        </div>

        {/* Content Layout Grid (Split into Join Us CTA & Team Members Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Join Us Sidebar / Box (Column size 4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-[#0c0c0c] text-[#f5f5f5] rounded-3xl p-8 space-y-6 relative overflow-hidden shadow-2xl border border-neutral-800">
              {/* Dynamic decorative element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.02] rounded-bl-full pointer-events-none" />
              
              {/* Crossed Hairlines Decoration inspired by layout variant */}
              <div className="relative h-12 w-12 flex items-center justify-center">
                <div className="absolute w-full h-[1.5px] bg-white/20" />
                <div className="absolute h-full w-[1.5px] bg-white/20" />
                <Star className="w-4 h-4 text-white fill-white relative z-10" />
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-sans font-bold uppercase tracking-tight text-white">
                  Be part of our mission
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  If you’re ready to create and collaborate, we’d love to hear from you. Let's engineer conversion pipelines together.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group relative inline-flex items-center justify-center bg-white hover:bg-zinc-100 text-neutral-950 font-sans font-semibold text-xs py-3 px-6 rounded-full cursor-pointer transition-all duration-300 w-full"
                >
                  <span className="flex items-center space-x-2">
                    <span>Apply now</span>
                    <Mail className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              </div>
            </div>

            {/* Quick Metrics display */}
            <div className="bg-zinc-50 border border-zinc-100 rounded-3xl p-6 grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-zinc-400 block">HQ LOCATION</span>
                <span className="text-sm font-semibold tracking-tight text-neutral-900 block font-sans">Remote / Global</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-zinc-400 block">CURRENT SQUAD</span>
                <span className="text-sm font-semibold tracking-tight text-neutral-900 block font-sans">4 Specialists</span>
              </div>
            </div>
          </div>

          {/* Right Members Grid (Column size 8) */}
          <div className="lg:col-span-8">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-6 block border-b border-zinc-100 pb-2">
              Team Squad Roster ({teamMembers.length})
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="group relative h-[420px] rounded-3xl overflow-hidden bg-neutral-950 shadow-lg border border-neutral-900"
                >
                  {/* Background Image Layer */}
                  <div className="absolute inset-0 w-full h-full z-0 transition-all duration-500 group-hover:scale-105 select-none touch-none">
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-all duration-500"
                    />
                    {/* Shadow gradient over image bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/20 z-10" />
                  </div>

                  {/* Card Content Overlay Layout */}
                  <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
                    
                    {/* Top row with custom hair-crossed element and Role tags */}
                    <div className="flex items-start justify-between">
                      {/* Interactive circular cross badge */}
                      <div className="w-8 h-8 rounded-full bg-neutral-950/60 border border-neutral-800 flex items-center justify-center text-white backdrop-blur-md">
                        <Plus className="w-4 h-4 text-white group-hover:rotate-90 transition-transform duration-300" />
                      </div>
                      
                      <div className="text-right">
                        <span className="text-xs font-semibold text-white tracking-tight block">
                          {member.role}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400 block">
                          {member.company}
                        </span>
                      </div>
                    </div>

                    {/* Bottom details block that elegantly presents biography summary */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-sans font-bold text-white tracking-tight leading-none">
                        {member.name}
                      </h3>
                      
                      {/* Slide / fade description content on hover */}
                      <p className="text-zinc-300 text-xs sm:text-[13px] leading-relaxed font-light opacity-90 sm:opacity-75 group-hover:opacity-100 transition-opacity duration-300">
                        {member.description}
                      </p>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
