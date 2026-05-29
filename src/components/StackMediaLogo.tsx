import React from "react";

interface StackMediaLogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function StackMediaLogo({ className = "h-9", iconOnly = false }: StackMediaLogoProps) {
  if (iconOnly) {
    // Elegant minimal icon-only badge representation
    return (
      <svg 
        viewBox="0 0 80 80" 
        fill="none" 
        stroke="currentColor" 
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="40" cy="40" r="31" strokeWidth="1.5" className="opacity-15" />
        <path 
          d="M32 55 L40 25 L48 55" 
          strokeWidth="2.2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="text-white"
        />
        <circle cx="40" cy="40" r="38" strokeWidth="1" strokeDasharray="3 3" className="opacity-25" />
      </svg>
    );
  }

  return (
    <div className={`flex items-center justify-center select-none shrink-0 aspect-[250/110] ${className}`}>
      {/* High-fidelity vector layout mirroring the exact custom uploaded STACK logo */}
      <svg
        viewBox="0 0 250 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-current"
      >
        <g 
          stroke="currentColor" 
          strokeWidth="3.6" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          {/* 'S' stenciled curve - elegant, thin, spaced nicely */}
          <path d="M 50 14 L 28 14 C 22 14 20 18 20 26 C 20 39 50 36 50 52 C 50 65 48 69 40 69 L 20 69" />
          
          {/* 'T' stenciled layout - perfectly calculated width */}
          <path d="M 65 14 L 95 14" />
          <path d="M 80 14 L 80 69" />
          
          {/* 'A' stenciled flat top caret - very clean line structure */}
          <path d="M 110 69 L 123 14 L 127 14 L 140 69" />
          
          {/* 'C' stenciled capsule */}
          <path d="M 185 14 L 163 14 C 157 14 155 18 155 26 L 155 57 C 155 65 157 69 163 69 L 185 69" />
          
          {/* 'K' stencil splits - slightly offset diagonal vertex to keep clear spacing */}
          <path d="M 200 14 L 200 69" />
          <path d="M 228 14 L 202 41.5 L 228 69" />
        </g>
        
        {/* 'M E D I A' tracked subtext */}
        <text
          x="125"
          y="102"
          fill="currentColor"
          fontSize="11.5"
          fontWeight="400"
          textAnchor="middle"
          fontFamily="var(--font-sans), sans-serif"
          letterSpacing="14"
          className="opacity-75 uppercase tracking-[14px] translate-x-[7px]"
        >
          MEDIA
        </text>
      </svg>
    </div>
  );
}
