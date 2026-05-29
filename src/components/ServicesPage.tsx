import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ArrowUpRight, 
  ArrowRight,
  Instagram, 
  Twitter, 
  Dribbble, 
  Github, 
  CheckCircle2, 
  Sparkles,
  HelpCircle,
  TrendingUp,
  LineChart,
  Grid
} from "lucide-react";
import { servicesData, ServiceDetail } from "../data/services";
import { BrandButton } from "./ui/BrandButton";

interface ServicesPageProps {
  onOpenContact: () => void;
}

export default function ServicesPage({ onOpenContact }: ServicesPageProps) {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Scroll to top when a service detail view is selected
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedService]);

  const testimonials = [
    {
      text: "Working with this team brought our mission to life in the digital world. Their creative approach to content and commitment to sustainable messaging helped us build an engaged community that aligns with our values.",
      name: "Daniel Smith",
      title: "CEO, EcoSolutions",
      avatar: "https://framerusercontent.com/images/IVsAVQs0FNXr15vNWWtY5tgIc.png"
    },
    {
      text: "Our brand identity and web traction reached heights we didn't imagine possible. The continuous telemetry reporting and multi-funnel SEO optimizations completely saved our digital acquisition models.",
      name: "Rachel Adams",
      title: "Founder, Travelista",
      avatar: "https://framerusercontent.com/images/NinvlYssqzrUMhd6PyE0zzj5M.png"
    },
    {
      text: "Their high-impact email designs and automated pipelines delivered an instant jump in user loyalty indicators. We gained absolute pricing power and standard authority on Google rapidly.",
      name: "John Martinez",
      title: "Operations Manager, FitLife Studios",
      avatar: "https://framerusercontent.com/images/lIZLUdflqwFtVbQZClH9L0oUzk.png"
    }
  ];

  const processSteps = [
    { name: "Discovery", progress: "0%", desc: "Diving deep into model metrics and segment parameters." },
    { name: "Planning", progress: "25%", desc: "Mapping visual positioning hierarchies and campaign targets." },
    { name: "Execution", progress: "50%", desc: "Deploying high-performance digital engines and layout systems." },
    { name: "Optimization", progress: "75%", desc: "Continuous behavioral and key A/B bid tuning modifications." },
    { name: "Reporting", progress: "100%", desc: "Analyzing multi-touch attribution channels and returns clearly." }
  ];

  return (
    <div id="services-page-container" className="pt-28 pb-24 bg-white text-zinc-950 font-sans min-h-screen">
      <AnimatePresence mode="wait">
        {!selectedService ? (
          /* ==================== Grid Listing Page ==================== */
          <motion.div
            key="listing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className=""
          >
            {/* 1. Header Hero section */}
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-8">
              <span className="text-[11px] sm:text-xs font-sans tracking-[0.2em] font-bold text-zinc-400 uppercase block">
                OUR SERVICES
              </span>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-[-0.025em] text-neutral-900 leading-[1.12]">
                    Empowering Brands with <br />Digital Marketing That Delivers
                  </h1>
                </div>
                <div className="lg:col-span-4 lg:pt-2">
                  <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed tracking-wide font-light">
                    At Compose, we offer a full suite of digital marketing services designed to grow your
                    brand, engage your audience, and deliver measurable results. Every service we provide
                    is tailored to meet the unique needs of your business, with a focus on strategy,
                    creativity, and impact.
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

            {/* 2. Tailored grid section */}
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12 mt-24">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start border-b border-neutral-100 pb-10">
                <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
                  Tailored Digital Strategies for <br />Growth and Impact
                </h2>
                <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed tracking-wide font-light lg:pt-1">
                  At Compose, our services are crafted to amplify your brand, engage your audience, and drive measurable results. From impactful content to SEO that enhances visibility, we’re here to elevate your digital presence.
                </p>
              </div>

              {/* 8 Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                {servicesData.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                    className="group cursor-pointer flex flex-col justify-between space-y-5"
                    onClick={() => setSelectedService(service)}
                  >
                    <div className="space-y-4">
                      {/* Image Frame */}
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/50 shadow-sm">
                        <img
                          src={service.image}
                          alt={`${service.title} workspace concept`}
                          className="w-full h-full object-cover transform group-hover:scale-[1.04] transition-all duration-705 ease-out"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/20 duration-300 transition-colors" />
                        
                        {/* Interactive Hover details badge */}
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-sm text-[10px] font-sans font-bold tracking-widest text-neutral-900 uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-1.5 border border-zinc-200/40">
                          <span>View service</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="space-y-2">
                        <h3 className="font-sans font-bold text-lg sm:text-xl text-neutral-900 group-hover:text-black transition-colors leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light line-clamp-3">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    {/* Bottom arrow CTA row */}
                    <button
                      type="button"
                      className="text-[11px] sm:text-xs font-sans font-bold uppercase tracking-widest text-[#080808] group-hover:underline flex items-center space-x-1 transition-colors self-start cursor-pointer"
                    >
                      <span>More Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 3. "How We Work" interactive scale block precisely modeled from specifications */}
            <div className="bg-zinc-50 border-y border-zinc-150 py-20 mt-24">
              <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  <div>
                    <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.2em] font-bold text-zinc-400 uppercase block mb-3">
                      HOW WE WORK?
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
                      Crafting Success, Step by Step
                    </h2>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed tracking-wide font-light">
                      At Compose, our process combines strategy, creativity, and data insights to drive impactful results. From discovery to reporting, we focus on transparent, collaborative steps that fuel growth for your brand.
                    </p>
                  </div>
                </div>

                {/* Performance progress line */}
                <div className="pt-8">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
                    {/* Background line running between node columns on desktops */}
                    <div className="hidden md:block absolute top-[141px] left-0 right-0 h-[1.5px] border-b border-dashed border-zinc-300 z-0" />
                    
                    {processSteps.map((step, sIdx) => (
                      <div 
                        key={step.name} 
                        className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm space-y-4 relative z-10 hover:border-zinc-500 hover:shadow-md transition-all duration-300"
                      >
                        <span className="text-xs font-mono font-bold text-neutral-400 block tracking-wide">
                          PHASE 0{sIdx + 1}
                        </span>
                        
                        <div className="space-y-1.5">
                          <h4 className="font-sans font-bold text-sm text-neutral-900 uppercase">
                            {step.name}
                          </h4>
                          <p className="text-zinc-400 text-xs leading-relaxed font-light">
                            {step.desc}
                          </p>
                        </div>

                        {/* Relative telemetry line indicator */}
                        <div className="pt-3">
                          <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono mb-1">
                            <span>Process Value</span>
                            <span className="font-semibold text-neutral-800">{step.progress}</span>
                          </div>
                          <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-[#080808] h-full rounded-full" 
                              style={{ width: step.progress }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 4. CTA Collaboration banner with Unsplash premium background - Full Width Edge to Edge */}
            <div className="w-full bg-[#080808] text-white relative overflow-hidden min-h-[440px] flex items-center py-20 sm:py-28 border-y border-neutral-900 shadow-xl">
              {/* Visual Unsplash dark backdrop */}
              <div className="absolute inset-0 z-0 select-none opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1400"
                  alt="Collage of strategy meeting"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-neutral-950/60 to-transparent" />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full mt-0">
                <div className="max-w-2xl space-y-8">
                  <div className="space-y-4">
                    <span className="text-[10px] tracking-[0.2em] font-mono font-bold text-zinc-400 uppercase">
                      GET IN TOUCH WITH COMPOSE
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#F5F5F5] leading-tight">
                      Collaboration, Work Enquiries or Just Say Hello.
                    </h2>
                    <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed max-w-xl">
                      Contact us today, and let's start creating the space you've imagined. We're here to guide you from design to construction.
                    </p>
                  </div>

                  <BrandButton
                    variant="arrow"
                    label="DROP US A LINE"
                    onClick={onOpenContact}
                  />
                </div>
              </div>
            </div>

            {/* 5. Custom premium Testimonial carousel exactly matched to Compose design */}
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-24 pb-12 mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-zinc-200 pt-16">
                
                {/* Left labels column */}
                <div className="lg:col-span-4 space-y-3">
                  <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.2em] font-bold text-zinc-400 uppercase block">
                    TESTIMONIALS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
                    Hear From Customers
                  </h2>
                </div>

                {/* Center Content / Slide Block */}
                <div className="lg:col-span-8 space-y-8 bg-zinc-50 border border-zinc-150 p-6 sm:p-10 rounded-2xl shadow-sm relative overflow-hidden">
                  
                  {/* Decorative big quote icon */}
                  <span className="text-7xl font-sans font-extrabold text-neutral-200/70 absolute top-2 right-6 select-none leading-none">
                    “
                  </span>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTestimonial}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <p className="text-neutral-800 text-sm sm:text-base leading-relaxed font-light italic">
                        "{testimonials[activeTestimonial].text}"
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center space-x-3.5 pt-2">
                        <img 
                          src={testimonials[activeTestimonial].avatar} 
                          alt={`${testimonials[activeTestimonial].name} portrait`}
                          className="w-11 h-11 rounded-full object-cover border border-zinc-200 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="text-xs sm:text-sm font-sans font-bold text-neutral-900">
                            {testimonials[activeTestimonial].name}
                          </h4>
                          <p className="text-[11px] font-sans text-neutral-400 font-medium">
                            {testimonials[activeTestimonial].title}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation dots exactly mimicking active client triggers */}
                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-zinc-200/80">
                    {testimonials.map((person, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => setActiveTestimonial(pIdx)}
                        className={`text-[10px] font-sans font-semibold tracking-wider px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                          activeTestimonial === pIdx
                            ? "bg-[#080808] text-[#F5F5F5] border-[#080808] font-bold shadow-sm"
                            : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-500 hover:text-zinc-800"
                        }`}
                      >
                        {person.name}
                      </button>
                    ))}
                  </div>

                </div>

              </div>
            </div>

          </motion.div>
        ) : (
          /* ==================== Single Page Subview Detail (Further Pages for Service) ==================== */
          <motion.div
            key="subview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-5xl mx-auto px-6 sm:px-12 lg:px-16 space-y-16"
          >
            {/* Back Nav */}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="inline-flex items-center space-x-2 bg-[#F5F5F5] hover:opacity-95 active:scale-95 text-[#080808] font-sans font-bold tracking-wider text-xs px-5 py-3 rounded-full cursor-pointer transition-all border border-neutral-200 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4 text-[#080808]" />
                <span>Back to Services</span>
              </button>
            </div>

            {/* Core Header info */}
            <div className="space-y-4 pt-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-widest uppercase font-bold text-[#080808] bg-[#F5F5F5] px-3.5 py-1.5 rounded-full w-fit border border-neutral-200/50">
                <Sparkles className="w-3.5 h-3.5 text-[#080808]" />
                <span>{selectedService.title} Capability</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
                {selectedService.title}
              </h1>
              <p className="text-zinc-500 text-sm sm:text-base leading-relaxed tracking-wide font-light max-w-3xl">
                {selectedService.tagline}
              </p>
            </div>

            {/* Grid display layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Left Column: Cover image & Stats */}
              <div className="lg:col-span-5 space-y-6">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 shadow-md">
                  <img
                    src={selectedService.image}
                    alt={`${selectedService.title} workflow display`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>

                {/* Metrics Callout */}
                <div className="bg-zinc-50 border border-zinc-150 p-6 rounded-2xl space-y-4">
                  <span className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.15em] text-neutral-400 block uppercase">
                    PROVEN BLUEPRINT PERFORMANCE KPI
                  </span>
                  
                  <div className="grid grid-cols-1 gap-4 divide-y divide-zinc-200">
                    {selectedService.metrics.map((metric, mIdx) => (
                      <div key={metric.label} className={`pt-3 ${mIdx === 0 ? "pt-0" : ""}`}>
                        <span className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900 block tracking-tight">
                          {metric.value}
                        </span>
                        <span className="text-[10px] sm:text-xs font-mono font-medium text-neutral-400 uppercase tracking-widest">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: In-depth Content Strategy description */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* Section: Overview */}
                <div className="space-y-3">
                  <h3 className="text-neutral-950 font-sans font-bold text-xs tracking-wider uppercase">
                    Service Overview
                  </h3>
                  <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
                    {selectedService.overview}
                  </p>
                </div>

                {/* Section: Specific Challenge Completed */}
                <div className="space-y-3.5 bg-[#F5F5F5] border border-neutral-200/60 p-6 sm:p-8 rounded-2xl">
                  <h3 className="text-[#080808] font-sans font-bold text-sm tracking-wide uppercase flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#080808]" />
                    <span>Specific Brand Obstacle</span>
                  </h3>
                  <p className="text-zinc-650 text-[14px] sm:text-[15px] leading-relaxed font-light">
                    {selectedService.challengeSolved}
                  </p>
                </div>

                {/* Section: Strategy Solution */}
                <div className="space-y-3">
                  <h3 className="text-neutral-950 font-sans font-bold text-xs tracking-wider uppercase">
                    Deployable Tactics
                  </h3>
                  <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
                    {selectedService.growthStrategy}
                  </p>
                </div>

                {/* Section: Pillars List */}
                <div className="space-y-4">
                  <h3 className="text-neutral-950 font-sans font-bold text-xs tracking-wider uppercase">
                    Key Execution Pillars
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.pillars.map((item, pIdx) => (
                      <div key={pIdx} className="flex items-center space-x-2.5 bg-zinc-50 border border-zinc-150 p-3 rounded-xl">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#080808] shrink-0" />
                        <span className="text-zinc-700 font-sans text-xs sm:text-[13px] font-medium leading-none">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Campaign Action Callout */}
                <div className="bg-[#080808] text-[#F5F5F5] rounded-2xl p-6 space-y-4 shadow-xl border border-neutral-800">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#F5F5F5] block uppercase">
                      Conversion Partner
                    </span>
                    <h4 className="text-base font-sans font-bold">
                      Deploy this marketing framework for your business?
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Our custom execution guidelines are calibrated specifically around target performance vectors.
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

            {/* Bottom Nav arrows split row */}
            <div className="flex items-center justify-between border-t border-zinc-100 pt-8 mt-4">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="inline-flex items-center space-x-2 text-zinc-650 hover:text-[#080808] font-sans text-xs uppercase font-bold tracking-widest transition-colors cursor-pointer text-zinc-600"
              >
                <span>← Back to all services</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const curIdx = servicesData.findIndex(s => s.id === selectedService.id);
                  const nextIdx = (curIdx + 1) % servicesData.length;
                  setSelectedService(servicesData[nextIdx]);
                }}
                className="inline-flex items-center space-x-2 bg-[#F5F5F5] hover:opacity-95 text-[#080808] font-sans text-xs uppercase font-bold tracking-widest px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-sm border border-zinc-200"
              >
                <span>NEXT SERVICE</span>
                <ArrowRight className="w-4 h-4 text-[#080808]" />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
