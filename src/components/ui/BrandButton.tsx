'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface BrandButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'dot' | 'arrow';
  label: string;
}

export function BrandButton({ variant, label, className = '', ...props }: BrandButtonProps) {
  if (variant === 'dot') {
    return (
      <button
        {...props}
        className={`group relative overflow-hidden inline-flex items-center justify-center bg-black hover:bg-neutral-900 text-white font-sans font-medium text-[13px] sm:text-sm px-6 py-2.5 sm:px-8 sm:py-3 rounded-full cursor-pointer shadow-md active:scale-[0.98] transition-all duration-300 outline-none border border-neutral-900 select-none ${className}`}
      >
        <span className="flex items-center space-x-2.5">
          <span className="tracking-tight">{label}</span>
          {/* Dot that blinks on hover */}
          <span className="relative flex h-2 w-2 items-center justify-center">
            {/* Blinking layer with group-hover animation */}
            <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 group-hover:animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white group-hover:animate-[pulse_1s_infinite]" />
          </span>
        </span>
      </button>
    );
  }

  // Variant is 'arrow'
  return (
    <button
      {...props}
      className={`group relative overflow-hidden inline-flex items-center justify-center bg-black hover:bg-neutral-900 text-white font-sans font-medium text-[13px] sm:text-sm pl-6 pr-2 py-2 sm:pl-7 sm:pr-2.5 sm:py-[9px] rounded-full cursor-pointer shadow-md active:scale-[0.98] transition-all duration-300 border border-neutral-900 outline-none select-none ${className}`}
    >
      <span className="flex items-center space-x-3 justify-between w-full">
        <span className="tracking-tight">{label}</span>
        {/* White circular badge with black arrow */}
        <span className="w-8 h-8 rounded-full bg-white hover:bg-neutral-50 text-black flex items-center justify-center transition-all duration-300 shrink-0 shadow-sm">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" />
        </span>
      </span>
    </button>
  );
}
