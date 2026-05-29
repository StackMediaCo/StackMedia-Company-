"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  TrendingUp, 
  ShoppingBag, 
  Workflow, 
  Sparkles, 
  Activity, 
  Cpu, 
  Target, 
  FileCheck2,
  Users
} from "lucide-react";

interface NicheDetail {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  coreMetric: string;
  metricLabel: string;
  strategyHeading: string;
  strategyDesc: string;
  tactics: string[];
  recentProof: {
    client: string;
    quote: string;
  };
}

export default function BrandsLikeYours() {
  const [activeNicheId, setActiveNicheId] = useState("ecommerce");

  const niches: NicheDetail[] = [
    {
      id: "ecommerce",
      name: "E-Commerce Flagships",
      subtitle: "Shopify / WooCommerce brands scaling past $10M ARR",
      icon: ShoppingBag,
      coreMetric: "+38% LTV",
      metricLabel: "Average Customer Lifetime Value Lift",
      strategyHeading: "Attribution-Led Multi-Channel Conversion",
      strategyDesc: "We don't just launch ads—we engineer digital storefront flagship structures from the ground up, linking speed, custom checkout hooks, and behavioral retention drip cycles.",
      tactics: [
        "Headless Next.js storefront architectures",
        "Cart-abandonment GHL/SMS automation tracks",
        "Meta & TikTok direct ad creative flow integration",
        "One-click custom checkout optimization"
      ],
      recentProof: {
        client: "Norden Supply",
        quote: "Our ROAS scaled from 1.8 to 3.4 in exactly 60 days. The CRM flows are capturing revenue we didn't even know we were losing."
      }
    },
    {
      id: "fintech",
      name: "Fintech & SaaS",
      subtitle: "High-trust products driving user acquisition & low-churn",
      icon: Cpu,
      coreMetric: "-42% CAC",
      metricLabel: "Reduction in Customer Acquisition Cost",
      strategyHeading: "Calculated Trust Funnels & Search Domination",
      strategyDesc: "Technical software buyers demand proof. We build pristine visual landing setups paired with deep-content organic grids, structuring clear value proof steps.",
      tactics: [
        "High-performance interactive lead calculators",
        "Attribution modeling on complex post-pixel routes",
        "Technical topic authoritative SEO mapping",
        "Custom behavioral demo product micro-modules"
      ],
      recentProof: {
        client: "Vance FinTech Group",
        quote: "Our cost per validated user dropped significantly. The content loops alone positioned us as the default choice in our market."
      }
    },
    {
      id: "services",
      name: "Direct Client Services",
      subtitle: "Professional practices and enterprise services",
      icon: Workflow,
      coreMetric: "3.2x Leads",
      metricLabel: "Increase in Validated Pipeline Velocity",
      strategyHeading: "Frictionless High-Value Pipeline Automations",
      strategyDesc: "Stop chasing low-quality forms. We hook prospects with high-relevance visual interactive assessments and fully automated CRM appointment settings.",
      tactics: [
        "Go-High-Level (GHL) automated CRM trigger funnels",
        "Interactive target assessment questionnaires",
        "SMS immediate fast-response callback triggers",
        "Segmented email introductory masterclass drips"
      ],
      recentProof: {
        client: "Atlas Consulting",
        quote: "The interactive assessment qualifies our prospects before we even speak. Our closing rate jumped from 15% to 32%."
      }
    },
    {
      id: "health",
      name: "Health & Beauty",
      subtitle: "Aesthetic physical brands & specialized direct sellers",
      icon: Activity,
      coreMetric: "14.2M views",
      metricLabel: "Highly Viral Social Interaction Footprint",
      strategyHeading: "Cinematic Showcase & High-Hook Organic Ad Flow",
      strategyDesc: "Beauty and health decisions are visual. We combine high-end studio editing, storytelling formats, and creator loops to build continuous organic ad hooks.",
      tactics: [
        "Cinematic short-form video creative production",
        "Influencer seed attribution & affiliate tracking",
        "Aesthetic visual-brand system guides",
        "Highly engaging user-generated ad hooks"
      ],
      recentProof: {
        client: "Hue Cosmetics",
        quote: "We went viral on TikTok three times because of Stack's video team. Our e-store was completely cleared of inventory."
      }
    },
    {
      id: "b2b",
      name: "B2B Tech & Platforms",
      subtitle: "Infrastructure and platform providers driving pipelines",
      icon: Target,
      coreMetric: "+150% SEO",
      metricLabel: "Core Organic Search Revenue Expansion",
      strategyHeading: "Semantic Entity Interconnecting & Pipeline Velocity",
      strategyDesc: "Command Google search keywords that your buyers actively research. We map the entire buyer intent grid and deploy highly structured schema landing templates.",
      tactics: [
        "Semantic search entity optimization frameworks",
        "Enterprise whitepaper capture page builders",
        "Pristine, lightning-fast technical UI components",
        "Account-based paid remarketing sequences"
      ],
      recentProof: {
        client: "Nexis SaaS Network",
        quote: "Stack's structured entity maps rank us #1 for high-volume platform search phrases. Our inbound sales calendar is completely full."
      }
    }
  ];

  const activeNiche = niches.find(n => n.id === activeNicheId) || niches[0];

  return (
    <section 
      id="brands-like-yours-niche" 
      className="w-full max-w-none m-0 px-0"
    >
      <div className="bg-white border-y border-neutral-200/80 rounded-none pt-[100px] pb-[100px] pl-6 md:pl-[150px] pr-6 md:pr-[150px] space-y-10 shadow-xs">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-100">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#101010] uppercase bg-zinc-150 px-2.5 py-0.5 rounded">
                Niche Sectors
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-neutral-950 tracking-tight leading-snug">
              Brands Like Yours
            </h2>
            <p className="text-neutral-500 text-sm sm:text-base font-sans font-medium max-w-2xl">
              We do not build generic pages. We craft mathematically calculated conversion frameworks customized precisely for your industry's buyer dynamics.
            </p>
          </div>
          <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-neutral-400">
            <Users className="w-4 h-4" />
            <span>Click sectors to view tactics</span>
          </div>
        </div>

        {/* Outer Grid containing Selector Tabs & Dynamic Details Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Selector: Horizontal on mobile, vertical list on desktop (col-span-4) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 gap-2 scrollbar-none shrink-0">
            {niches.map((n) => {
              const NicheIcon = n.icon;
              const isActive = n.id === activeNicheId;

              return (
                <button
                  key={n.id}
                  onClick={() => setActiveNicheId(n.id)}
                  type="button"
                  className={`flex items-center space-x-3 px-4.5 py-3.5 rounded-2xl text-left border cursor-pointer select-none transition-all duration-300 min-w-[200px] sm:min-w-[220px] lg:min-w-0 ${
                    isActive
                      ? "bg-neutral-950 border-neutral-950 text-white shadow-xs"
                      : "bg-neutral-50 border-neutral-200 text-neutral-700 hover:bg-zinc-100 hover:border-neutral-300"
                  }`}
                >
                  <div className={`p-1.5 rounded-lg shrink-0 ${
                    isActive ? "bg-white/10" : "bg-white border border-neutral-200"
                  }`}>
                    <NicheIcon className={`w-4 h-4 ${isActive ? "text-white" : "text-neutral-800"}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-sans font-black text-xs sm:text-[13px] tracking-tight leading-tight">
                      {n.name}
                    </h3>
                    <p className={`text-[10px] font-mono mt-0.5 font-medium truncate ${
                      isActive ? "text-neutral-400" : "text-neutral-400"
                    }`}>
                      {n.coreMetric} Sector Highlight
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Showcase: Interactive detail box (col-span-8) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNicheId}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="bg-zinc-50/50 border border-neutral-150 rounded-2xl p-6 sm:p-8 space-y-8"
              >
                {/* Visual Accent Title & Subtitle */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-sans font-black text-neutral-900 tracking-tight">
                      {activeNiche.name}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 font-bold uppercase tracking-wide">
                      {activeNiche.subtitle}
                    </p>
                  </div>

                  {/* Core Metric Spotlight Card */}
                  <div className="bg-white border border-neutral-200 rounded-2xl px-5 py-3 text-left shadow-3xs shrink-0 flex flex-col justify-center">
                    <span className="text-2xl font-sans font-black text-neutral-950 tracking-tight leading-none">
                      {activeNiche.coreMetric}
                    </span>
                    <span className="text-[9.5px] font-mono text-neutral-400 font-bold tracking-wide uppercase mt-1">
                      {activeNiche.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Sub-Description Row */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-extrabold flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Primary Growth Engine</span>
                  </h4>
                  <p className="text-sm text-neutral-700 font-sans tracking-tight font-medium leading-relaxed">
                    {activeNiche.strategyDesc}
                  </p>
                </div>

                {/* Customized Tactics Stack */}
                <div className="space-y-3">
                  <h4 className="text-[10.5px] font-mono uppercase tracking-widest text-[#151515] font-extrabold">
                    Primary Playbooks & Tactics Implemented:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                    {activeNiche.tactics.map((t, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5 bg-white border border-neutral-150 p-2.5 rounded-xl">
                        <div className="w-5 h-5 rounded-full bg-neutral-950 flex items-center justify-center shrink-0">
                          <span className="text-[9px] font-sans font-bold text-white">✓</span>
                        </div>
                        <span className="text-xs text-neutral-800 font-sans font-semibold">
                          {t}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highly Credible Social Proof Micro quote inside Niche Box */}
                <div className="bg-white border border-neutral-200/60 p-5 rounded-xl space-y-2 mt-4 relative overflow-hidden shadow-3xs">
                  <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-5 pointer-events-none">
                    <Briefcase className="w-24 h-24 text-neutral-900" />
                  </div>
                  <p className="text-xs text-neutral-600 font-sans italic tracking-tight font-medium leading-relaxed relative z-10 pr-4">
                    "{activeNiche.recentProof.quote}"
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-100 relative z-10">
                    <span className="text-[10.5px] font-sans font-extrabold text-[#0d0d0d]">
                      {activeNiche.recentProof.client}
                    </span>
                    <span className="text-[9px] font-mono text-neutral-400 font-semibold uppercase">
                      RECENT DIRECT VERIFICATION
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
