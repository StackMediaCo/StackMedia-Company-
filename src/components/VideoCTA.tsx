'use client';

import React from 'react';
import { BrandButton } from './ui/BrandButton';

interface VideoCTAProps {
  onOpenContact: () => void;
}

export default function VideoCTA({ onOpenContact }: VideoCTAProps) {
  return (
    <section 
      id="video-cta-section" 
      className="w-full max-w-none m-0 p-0 relative overflow-hidden select-none"
    >
      <div className="relative w-full min-h-[400px] md:min-h-[500px] bg-neutral-950 flex items-center justify-center">
        
        {/* Framer Video Container with exact styling */}
        <div 
          className="framer-1y03uu7-container absolute inset-0 w-full h-full z-0" 
          style={{ opacity: 1 }}
        >
          <video 
            src="https://framerusercontent.com/assets/YtekTW7BN46cGv4XJmGo8L4TS6g.mp4" 
            loop 
            preload="auto" 
            muted 
            playsInline 
            style={{
              cursor: 'auto',
              width: '100%',
              height: '100%',
              borderRadius: '0px',
              display: 'block',
              objectFit: 'cover',
              backgroundColor: 'rgba(0, 0, 0, 0)',
              objectPosition: '50% 50%'
            }} 
            autoPlay
          />
        </div>

        {/* Elegant overlay for overlay readability and high visual polish */}
        <div className="absolute inset-0 bg-neutral-950/70 z-10 pointer-events-none" />

        {/* Interactive content layer */}
        <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 space-y-6 max-w-3xl mx-auto py-20">
          <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
            Unified Scaling Ecosystem
          </span>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white uppercase leading-none">
            Ready to start scaling?
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-sans font-normal antialiased">
            Establish your customized growth framework and deploy high-conversion models matched precisely to your sector.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <BrandButton 
              variant="arrow"
              label="Initialize Workspace"
              onClick={onOpenContact}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
