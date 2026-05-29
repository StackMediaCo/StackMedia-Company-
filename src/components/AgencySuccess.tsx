import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface AgencySuccessProps {
  onNavigateToAbout: () => void;
}

export default function AgencySuccess({ onNavigateToAbout }: AgencySuccessProps) {
  const stats = [
    { value: "50+", label: "REGULAR CLIENTS" },
    { value: "6.2%", label: "YEARLY GROWTH RATE" },
    { value: "4.5", label: "RATED BY CLIENTS" },
    { value: "21+", label: "TEAM MEMBERS" },
  ];

  return (
    <section 
      id="agency-success-stats-section" 
      className="w-full bg-[#ffffff] py-16 sm:py-24 border-b border-zinc-200 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Statistics Bar - Centered Horizontal Layout on Desktop */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-4 md:space-x-2">
          {stats.map((stat, idx) => (
            <React.Fragment key={idx}>
              
              {/* Stat Column item */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center flex-1"
              >
                {/* Large high-contrast elegant typography */}
                <span className="text-5xl sm:text-6xl lg:text-[68px] font-sans font-light tracking-tight text-[#0d0d0d] leading-none mb-3 duration-300">
                  {stat.value}
                </span>
                
                {/* Small tracking-widest label below */}
                <span className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.2em] text-[#8c8c8c] uppercase block">
                  {stat.label}
                </span>
              </motion.div>

              {/* Responsive stylish divider matching screenshot */}
              {idx < stats.length - 1 && (
                <>
                  {/* Desktop Divider line */}
                  <div className="hidden md:block w-8 h-[1.5px] bg-zinc-200/90 self-center shrink-0" />
                  
                  {/* Mobile mini divider */}
                  <div className="block md:hidden w-12 h-[1px] bg-zinc-150 my-2" />
                </>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* CTA "About Karbol" Pill Button to Attract Clients */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-14 sm:mt-20"
        >
          <button 
            type="button"
            onClick={onNavigateToAbout}
            className="inline-flex items-center space-x-5 bg-neutral-950 hover:bg-neutral-900 text-white rounded-full pl-6 pr-2 py-2 sm:pl-7.5 sm:pr-2.5 sm:py-2.5 transition-all duration-300 cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.12)] group select-none border border-neutral-800"
          >
            {/* Elegant mix-case lettering exactly like first image */}
            <span className="font-sans text-xs sm:text-sm font-semibold tracking-wide text-[#fafafa] group-hover:text-white">
              About Karbol
            </span>
            
            {/* White Circle Arrow Button precisely styled relative to screenshot */}
            <div className="bg-white text-neutral-950 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105 shrink-0 shadow-sm">
              <ArrowUpRight className="w-4 h-4 text-neutral-950 stroke-[2.5]" />
            </div>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
