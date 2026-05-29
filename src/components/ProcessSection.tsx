"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Compass, Cpu, LineChart, Check, Sparkles, HelpCircle } from "lucide-react";

interface Step {
  num: string;
  title: string;
  subtitle: string;
  duration: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  deliverables: string[];
}

export default function ProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const steps: Step[] = [
    {
      num: "01",
      title: "Discover & Custom Audit",
      subtitle: "Uncovering performance bottleneck leakage pipelines",
      duration: "Days 1–5",
      icon: Search,
      description: "We deep-dive into your analytics accounts, historical pixel logs, conversion funnels, and organic keyword positions. No boilerplate recommendations—we pinpoint exactly where currency is dropping out of your brand flow.",
      deliverables: [
        "Full channel attribution log trace",
        "Meta pixel & conversion API health audit",
        "Keyword vacuum blueprint list",
        "Competitor ad creative tear-downs"
      ]
    },
    {
      num: "02",
      title: "Tactical Execution Blueprint",
      subtitle: "Assembling customized, multi-channel ecosystems",
      duration: "Days 6–10",
      icon: Compass,
      description: "Our core growth engineers model and build customized strategic blueprints. We map target buyer personas against explicit search intent and cinematic short-form video hooks to capture audiences.",
      deliverables: [
        "Conversion rate design recommendation wireframe",
        "CRM & trigger workflows roadmap configuration",
        "Paid ad media copy & creative concept scripts",
        "Localized organic target-grid SEO matrix"
      ]
    },
    {
      num: "03",
      title: "System Integration & Launch",
      subtitle: "Deploying and fine-tuning optimized traffic assets",
      duration: "Days 11–15",
      icon: Cpu,
      description: "We configure the real operational assets. This includes building high-conversion pages, deploying semantic index content updates, launching hyper-targeted ad creatives, and testing raw multi-platform attribution.",
      deliverables: [
        "Live Next.js/Shopify high-conversion landing assets",
        "Google, Meta & TikTok campaign live activation",
        "GHL integrations & live custom nurture automation",
        "Active organic structured data schema code deployment"
      ]
    },
    {
      num: "04",
      title: "Scale & Compelling Optimization",
      subtitle: "Compounding growth returns using real signals",
      duration: "Ongoing",
      icon: LineChart,
      description: "We continuously refine and cycle. Based on real incoming traffic signals, we prune underperforming keywords, expand budgets on high-margin winners, and scale content volume aggressively to capture the market.",
      deliverables: [
        "Weekly direct attribution telemetry reports",
        "A/B split-testing variants for key offer funnels",
        "Ad creative fatigue cycle replacement list",
        "Continuous organic local domain link building"
      ]
    }
  ];

  return (
    <section 
      id="process-animated-steps" 
      className="w-full max-w-none m-0 px-0"
    >
      <div className="bg-neutral-950 border-y border-neutral-900 rounded-none pt-[100px] pb-[100px] pl-6 md:pl-[150px] pr-6 md:pr-[150px] space-y-12 text-white relative overflow-hidden">
        
        {/* Subtle Background Accent Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-zinc-800/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-zinc-900/45 blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-900 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span className="text-xs sm:text-[13px] font-mono uppercase tracking-widest font-extrabold text-neutral-400">
                Operational Framework
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight leading-tight">
              Our Growth Process
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base font-sans font-medium max-w-2xl">
              An incredibly systematic, structured pathway engineered to align target audiences, conversion pipelines, and post-purchase loops.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-[11px] font-mono font-bold text-neutral-400 bg-neutral-900 py-1.5 px-3 rounded-lg border border-neutral-850">
            <Sparkles className="w-3.5 h-3.5 text-zinc-300" />
            <span>Click phases to inspect details</span>
          </div>
        </div>

        {/* Dynamic Dual-Layout: Left side steps progression list, Right side details panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          
          {/* Steps List Column (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = idx === activeStepIndex;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  type="button"
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 select-none cursor-pointer flex items-center space-x-4 ${
                    isActive
                      ? "bg-white border-white text-neutral-950 shadow-md"
                      : "bg-neutral-900/60 border-neutral-850 text-neutral-300 hover:border-neutral-800 hover:bg-neutral-900"
                  }`}
                >
                  {/* Step Number Badge */}
                  <span className={`text-xs font-mono font-black py-1 px-2.5 rounded-full ${
                    isActive ? "bg-neutral-950 text-white" : "bg-neutral-800 text-neutral-300"
                  }`}>
                    {step.num}
                  </span>

                  {/* Core Title / Duration */}
                  <div className="flex-1 space-y-0.5">
                    <h3 className="font-sans font-extrabold text-sm sm:text-base tracking-tight leading-tight">
                      {step.title}
                    </h3>
                    <p className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${
                      isActive ? "text-neutral-500" : "text-neutral-400"
                    }`}>
                      {step.duration}
                    </p>
                  </div>

                  {/* Icon indicator */}
                  <div className={`p-2 rounded-xl shrink-0 ${
                    isActive ? "bg-neutral-50" : "bg-neutral-950 border border-neutral-850"
                  }`}>
                    <StepIcon className={`w-4 h-4 ${isActive ? "text-neutral-950" : "text-neutral-300"}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Panel Column (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-neutral-900/40 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-6 min-h-[360px] flex flex-col justify-between"
              >
                <div className="space-y-4">
                  
                  {/* Active Indicator Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-zinc-400 border border-neutral-850 bg-neutral-950/60 px-3 py-1 rounded-full font-bold">
                      SYSTEM PHASE {steps[activeStepIndex].num}
                    </span>
                    <span className="text-zinc-400 font-mono text-xs font-bold bg-white/5 py-1 px-2 rounded-lg">
                      {steps[activeStepIndex].duration}
                    </span>
                  </div>

                  {/* Process Subtitle Detail */}
                  <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white tracking-tight leading-snug">
                    {steps[activeStepIndex].subtitle}
                  </h3>

                  {/* Process Comprehensive Paragraph */}
                  <p className="text-sm text-neutral-300 font-sans leading-relaxed">
                    {steps[activeStepIndex].description}
                  </p>

                </div>

                {/* Micro Deliverables Checklists */}
                <div className="space-y-3 pt-6 border-t border-neutral-900">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-extrabold">
                    Primary Phase Deliverables:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                    {steps[activeStepIndex].deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5">
                        <div className="w-5 h-5 rounded-full bg-emerald-950/40 border border-emerald-900/60 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                        </div>
                        <span className="text-xs text-neutral-200 font-sans font-medium line-clamp-1">
                          {item}
                        </span>
                      </div>
                    ))}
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
