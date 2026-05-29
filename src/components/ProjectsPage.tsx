import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ArrowUpRight, 
  Instagram, 
  Twitter, 
  Dribbble, 
  Github, 
  CheckCircle2, 
  Sparkles,
  Award,
  Calendar,
  Layers,
  FileText
} from "lucide-react";
import { projectsData, CaseStudy } from "../data/projects";
import { BrandButton } from "./ui/BrandButton";

interface ProjectsPageProps {
  onOpenContact: () => void;
}

export default function ProjectsPage({ onOpenContact }: ProjectsPageProps) {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);

  // Scroll to top when a project is selected
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedProject]);

  return (
    <div id="projects-page-container" className="pt-28 pb-24 bg-white text-zinc-950 font-sans min-h-screen">
      <AnimatePresence mode="wait">
        {!selectedProject ? (
          /* ==================== Grid Listing Page ==================== */
          <motion.div
            key="listing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-16"
          >
            {/* Header section inspired by Compose reference */}
            <div className="space-y-6 pt-4">
              <span className="text-[11px] sm:text-xs font-sans tracking-[0.2em] font-bold text-zinc-400 uppercase block">
                Our Project
              </span>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-[-0.025em] text-neutral-900 leading-[1.12]">
                    Crafting Success,<br />One Project at a Time
                  </h1>
                </div>
                <div className="lg:col-span-4 lg:pt-2">
                  <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed tracking-wide font-light">
                    At Compose, we're passionate about transforming brands through impactful digital
                    strategies, each project uniquely crafted to reflect our client's vision and achieve
                    measurable results. Take a look at some of our proudest projects and see how we
                    turn ideas into impactful experiences.
                  </p>
                </div>
              </div>

              {/* Interaction Indicators Row: Social circles + Scroll explorer */}
              <div className="flex items-center justify-between border-b border-zinc-150 pb-8 pt-4">
                <div className="flex items-center space-x-3">
                  <a 
                    href="https://dribbble.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Dribbble className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Twitter className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex items-center space-x-2 text-[10px] font-sans tracking-[0.18em] uppercase text-zinc-400 font-semibold select-none">
                  <span>Scroll to explore</span>
                  <span className="animate-bounce">↓</span>
                </div>
              </div>
            </div>

            {/* 8-Grid Project Collection block exactly mirroring the user's screenshots */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {projectsData.map((project, index) => {
                // Determine layout column spanning for dynamic card aesthetic similar to premium websites (optional)
                // Just using 3-grid layout as standard which looks incredibly clean and accommodates all 8 projects beautifully
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                    onClick={() => setSelectedProject(project)}
                    className="group cursor-pointer space-y-4"
                  >
                    {/* Image frame */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/50 shadow-sm">
                      <img
                        src={project.image}
                        alt={`${project.client} display case`}
                        className="w-full h-full object-cover transform group-hover:scale-[1.04] transition-all duration-705 ease-out"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/15 duration-300 transition-colors" />
                      
                      {/* Interactive click overlay tag */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm text-[10px] font-sans font-bold tracking-widest text-neutral-900 uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-1 border border-zinc-200/40">
                        <span>View case</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </div>
                    </div>

                    {/* Meta Row: Client (left) & Year (right) */}
                    <div className="flex items-center justify-between text-[11px] font-sans font-semibold tracking-widest text-[#8a8a8f] uppercase">
                      <span>{project.client}</span>
                      <span>{project.year}</span>
                    </div>

                    {/* Headline Case study Title */}
                    <h3 className="text-lg sm:text-xl font-sans font-semibold leading-snug text-neutral-900 group-hover:text-black transition-colors tracking-tight">
                      {project.title}
                    </h3>
                  </motion.div>
                );
              })}
            </div>
            
            {/* Elegant prompt footer */}
            <div className="pt-16 border-t border-zinc-100 text-center max-w-xl mx-auto space-y-4">
              <h4 className="text-xl font-sans font-bold text-neutral-900">Have a custom idea in mind?</h4>
              <p className="text-zinc-500 text-xs sm:text-sm">
                Connect with our core brand consulting squad to draft an intensive ROI digital model customized purely for your market share goal.
              </p>
              <BrandButton
                variant="arrow"
                label="Initiate Audit Roadmap"
                onClick={onOpenContact}
                className="mt-2"
              />
            </div>
          </motion.div>
        ) : (
          /* ==================== Detailed Case Study Page ==================== */
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12"
          >
            {/* Back to Grid Navigation Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="inline-flex items-center space-x-2 bg-[#F5F5F5] hover:opacity-95 active:scale-95 text-[#080808] font-sans font-bold tracking-wider text-xs px-5 py-3 rounded-full cursor-pointer transition-all border border-neutral-200 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-[#080808]" />
              <span>Back to Projects</span>
            </button>

            {/* Title & Categorization Block */}
            <div className="space-y-4 pt-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-widest uppercase font-bold text-[#080808] bg-[#F5F5F5] px-3.5 py-1.5 rounded-full w-fit border border-neutral-200/50">
                <Sparkles className="w-3.5 h-3.5 text-[#080808]" />
                <span>{selectedProject.category} Case Study</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
                {selectedProject.title}
              </h1>

              <p className="text-zinc-500 text-lg sm:text-xl font-sans font-light leading-relaxed max-w-4xl">
                {selectedProject.tagline}
              </p>
            </div>

            {/* Big Cinematic Banner Image */}
            <div className="relative aspect-[16/9] w-full rounded-2xl md:rounded-[28px] overflow-hidden shadow-2xl bg-zinc-100 border border-zinc-200">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.client} interactive representation`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent" />
            </div>

            {/* Core Project Metadata Panel & Deliverables List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-zinc-150">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 block uppercase">Client Partner</span>
                <span className="font-sans font-bold text-base text-zinc-800">{selectedProject.client}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 block uppercase">Target Horizon Year</span>
                <span className="font-sans font-bold text-base text-zinc-800">{selectedProject.year}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 block uppercase">Industry Focus</span>
                <span className="font-sans font-bold text-base text-zinc-800">{selectedProject.category}</span>
              </div>
            </div>

            {/* Dual Column Layout: Narratives vs. Performance Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
              
              {/* Left Segment: Challenges & Strategy Details (8 columns) */}
              <div className="lg:col-span-8 space-y-10">
                
                {/* Section: Overview */}
                <div className="space-y-3.5">
                  <div className="flex items-center space-x-2 text-zinc-900 font-sans font-bold text-sm uppercase tracking-wide">
                    <FileText className="w-4.5 h-4.5 text-zinc-400" />
                    <span>Project Narrative Overview</span>
                  </div>
                  <p className="text-zinc-600 text-[14.5px] sm:text-base leading-relaxed font-light">
                    {selectedProject.overview}
                  </p>
                </div>

                {/* Section: Challenge */}
                <div className="space-y-3.5 bg-[#F5F5F5] border border-neutral-200/60 p-6 sm:p-8 rounded-2xl">
                  <h3 className="text-[#080808] font-sans font-bold text-sm tracking-wide uppercase flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#080808]" />
                    <span>Specific Brand Obstacle</span>
                  </h3>
                  <p className="text-zinc-650 text-[14px] sm:text-[15px] leading-relaxed font-light">
                    {selectedProject.challenge}
                  </p>
                </div>

                {/* Section: Strategy */}
                <div className="space-y-3.5">
                  <h3 className="text-zinc-900 font-sans font-bold text-sm tracking-wide uppercase flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Propel Growth Solution & Strategy</span>
                  </h3>
                  <p className="text-zinc-600 text-[14.5px] sm:text-base leading-relaxed font-light">
                    {selectedProject.strategy}
                  </p>
                </div>

                {/* Section: Deliverables Checklist */}
                <div className="space-y-3 pt-4">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#8a8a8f] block uppercase">Scope of Deliverables produced</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center space-x-2.5 bg-zinc-50 border border-zinc-150 p-3 rounded-xl">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#080808] shrink-0" />
                        <span className="text-zinc-700 font-sans text-xs sm:text-[13px] font-medium leading-none">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Segment: Spectacular Big KPI Metrics & Callout Column (4 columns) */}
              <div className="lg:col-span-4 space-y-6 lg:border-l lg:border-zinc-200 lg:pl-8">
                
                <div className="space-y-4">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#8a8a8f] uppercase flex items-center space-x-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Proven Performance Metrics</span>
                  </h3>

                  {/* Vertical dynamic KPI block showcase */}
                  <div className="space-y-4">
                    {selectedProject.metrics.map((metric, mIdx) => (
                      <div 
                        key={mIdx} 
                        className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-5 text-left hover:border-zinc-950 transition-colors"
                      >
                        <div className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900 tracking-tight leading-none mb-1.5">
                          {metric.value}
                        </div>
                        <div className="text-[10px] sm:text-[10.5px] font-sans font-bold tracking-[0.12em] text-zinc-400 block uppercase">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conversions callout section */}
                <div className="bg-[#080808] text-[#F5F5F5] rounded-2xl p-6 space-y-4 shadow-xl border border-neutral-800">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#F5F5F5] block uppercase">Conversion Partner</span>
                    <h4 className="text-base font-sans font-bold">Build a similar campaign for your business?</h4>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Every blueprint we deploy is engineered specifically around target growth parameters.
                  </p>
                  <BrandButton
                    variant="arrow"
                    label="Discuss Campaign Roadmap"
                    onClick={onOpenContact}
                    className="w-full justify-center"
                  />
                </div>

              </div>

            </div>

            {/* Bottom Section with CTA Back and Next suggestion */}
            <div className="pt-16 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-6">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center space-x-2 text-zinc-650 hover:text-[#080808] font-sans text-xs uppercase font-bold tracking-widest transition-colors cursor-pointer text-zinc-600"
              >
                <span>← Back to all projects</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  // Simply rotate to next project
                  const curIdx = projectsData.findIndex(p => p.id === selectedProject.id);
                  const nextIdx = (curIdx + 1) % projectsData.length;
                  setSelectedProject(projectsData[nextIdx]);
                }}
                className="inline-flex items-center space-x-2 bg-[#F5F5F5] hover:opacity-95 text-[#080808] font-sans text-xs uppercase font-bold tracking-widest px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-sm border border-zinc-200"
              >
                <span>NEXT CASE STUDY</span>
                <ArrowRight className="w-4 h-4 text-[#080808]" />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Minimal Arrow Icon Helper
function ArrowRight({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24" 
      strokeWidth={2.5} 
      stroke="currentColor" 
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}
