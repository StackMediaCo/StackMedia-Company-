import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  Play, 
  X, 
  Instagram, 
  Twitter, 
  Dribbble, 
  Github, 
  ArrowRight,
  TrendingUp,
  Award,
  Users,
  Briefcase,
  History,
  Sparkles,
  Clock,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  Info
} from "lucide-react";
import { BrandButton } from "./ui/BrandButton";

interface AboutPageProps {
  onOpenContact: () => void;
}

export default function AboutPage({ onOpenContact }: AboutPageProps) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [activePillar, setActivePillar] = useState("attribution");
  
  // Stateful engines for Story, Why Us interactive graphs, and Team filter systems
  const [activeStoryYear, setActiveStoryYear] = useState("2026");
  const [budget, setBudget] = useState(20000);
  const [loadTime, setLoadTime] = useState(4.5);
  const [activeDept, setActiveDept] = useState("all");
  const [selectedTeamMember, setSelectedTeamMember] = useState<any | null>(null);

  const pillars = [
    {
      id: "attribution",
      title: "Absolute Attribution Precision",
      tagline: "Uncompromising accuracy in marketing metrics.",
      desc: "Traditional marketing channels inflate ROI stats by double-counting overlapping conversions. We deploy a multi-channel CRM integration paired with redundant server-side Meta Conversions API (CAPI) pixel tracking. Your returns are matched directly to real revenue before victory is claimed.",
      metric: "99.8% Accuracy",
      metricLabel: "Attribution Integrity",
      bullets: ["Redundant server CAPI audits", "Attribution data purification", "Dynamic UTM tracking standards"]
    },
    {
      id: "speed",
      title: "Lightning-Fast Frontends",
      tagline: "Every millisecond delayed is a buyer lost.",
      desc: "A beautiful layout means nothing if it takes forever to load on mobile grids. We maintain a zero-bloat standard for custom product pages. That means instant-load scripts, automated lightweight code bundles, and sub-1.5 second Largest Contentful Paint (LCP) benchmarks.",
      metric: "< 1.4s LCP",
      metricLabel: "First Paint Benchmark",
      bullets: ["Compacted assets delivery", "Zero layout shift guarantee", "Global Edge CDN routing"]
    },
    {
      id: "connection",
      title: "Humanized Storytelling",
      tagline: "Ditching empty corporate stock photos for actual connections.",
      desc: "Modern viewport audiences ignore generic stock images and artificial representations. We build native-looking organic videos and localized messaging assets that feel human, blending seamlessly into premium social spaces and establishing instant credibility.",
      metric: "4.2x CTR",
      metricLabel: "Social Click-Through",
      bullets: ["Real user test videos", "Natural layout styles", "Empathetic messaging focus"]
    },
    {
      id: "iterative",
      title: "Scientific Hypothesis Optimization",
      tagline: "A continuous flow of progressive tests.",
      desc: "Deploying a static style layout and waiting is guesswork. We execute high-frequency split tests concurrently—altering header hooks, button locations, form fields, and backgrounds to continuously refine conversion outcomes.",
      metric: "+145%",
      metricLabel: "Average Scaling Gains",
      bullets: ["Concurrent header validation", "Dynamic progressive intake", "Frequent campaign scaling audits"]
    }
  ];

  const stats = [
    { number: "260", suffix: "+", label: "Campaigns Launched" },
    { number: "5", suffix: "x", label: "Client ROI" },
    { number: "10M", suffix: "+", label: "Total Audience Reach" },
    { number: "98", suffix: "%", label: "Client Satisfaction" }
  ];

  const brandLogos = [
    "Sitemark", "Glossy", "Leafe", "Automation", "Penta", "Chain"
  ];

  // Interactive Chronological Journey and Milestones Database - Our Story
  const storyTimeline = [
    {
      year: "2021",
      title: "The Genesis: Signal Loss Defiance",
      summary: "Founded in London to rewrite performance marketing rules as third-party browser cookies began to crumble.",
      details: "As strict device privacy updates dismantled browser-based pixels, Compose was formed by a core group of three developer-strategists. Our pioneer project rebuilt tracking capabilities for an apparel boutique, demonstrating that direct server-to-server data pipelines could preserve attribution integrity and save thousands in CAC bleed.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      milestones: [
        { label: "Founded Location", value: "London, UK" },
        { label: "Founding Specialists", value: "3 Engineers" },
        { label: "Signal Match Lift", value: "98% Retained" }
      ]
    },
    {
      year: "2023",
      title: "The Speed Shift & Framer Integration",
      summary: "Discarding sluggish visual template engines to engineer custom, ultra-fast web interfaces.",
      details: "Recognizing that loading speed directly dictates customer bounce metrics, we fully committed to modern static framework builds—guaranteeing Largest Contentful Paint (LCP) speeds below 1.5 seconds. We developed interactive volumetric calculators and progressive application funnels that converted at up to double traditional landing pages.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      milestones: [
        { label: "Loading Standard", value: "< 1.4s LCP" },
        { label: "Portals Deployed", value: "48+ Brands" },
        { label: "LTV Conversion Improvement", value: "+178%" }
      ]
    },
    {
      year: "2025",
      title: "Enterprise Server CAPI Scaling",
      summary: "Standardizing custom Conversions API networks across major ad platforms and CRM endpoints.",
      details: "We built specialized, secure server proxies to bypass browser blocks, allowing campaigns to run with absolute, deduplicated event matching. Our portfolio expanded across complex enterprise segments, scaling client programs and securing sustainable returns on major advertising visual networks.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
      milestones: [
        { label: "Managed Volume", value: "$12M+ Annually" },
        { label: "Integrated Pipelines", value: "120+ Active Sites" },
        { label: "Validation System Reliability", value: "99.8% Perfect" }
      ]
    },
    {
      year: "2026",
      title: "Present Day: Unified Growth Ecosystems",
      summary: "Harnessing progressive optimization to build durable, compounding client retention systems.",
      details: "Today, Compose operates at the peak of creative and technical synthesis. We do not launch simple ad campaigns; we architect unified growth environments. By compiling ultra-fast frontends, server proxies, organic social pipelines, and continuous A/B user flow studies, we turn standard budgets into predictable multipliers. Our scientific, high-conviction approach guarantees measurable authority for our client partners.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
      milestones: [
        { label: "Total Managed Returns", value: "5.4x ROI Avg" },
        { label: "Global Enterprise Partners", value: "65+ Clients" },
        { label: "Audience Conversions Met", value: "10M+ Users" }
      ]
    }
  ];

  // Enriched Team Database categorized by department for strict filter engines
  const teamMembers = [
    {
      id: "sophia-vance",
      name: "Sophia Vance",
      role: "CEO & Co-Founder",
      dept: "strategy",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
      certifications: ["Ex-Stripe Growth Lead", "Forbes 30 Under 30"],
      bio: "Sophia established Compose to replace standard agency gossip with cold, immutable numbers. She advises world-class brands on visual tracking structures, building reliable client scaling formulas.",
      quote: "Our client partners don't invest in simple layouts—they trust us to secure their long-term digital market authority.",
      socials: ["twitter", "instagram"]
    },
    {
      id: "jane-mills",
      name: "Jane Mills",
      role: "Director of Interface Engineering",
      dept: "engineering",
      image: "https://framerusercontent.com/images/w97VjVZi5sfMh3689AOYRHrC0M.jpg",
      certifications: ["React Core Contributor", "Framer Motion Specialist"],
      bio: "Jane drives our visual design systems down to microsecond execution. She orchestrates our clean frontend architectures, maintaining strict sub-1.4s Largest Contentful Paint benchmarks across all customized portals.",
      quote: "Digital quality isn't about cluttering elements—it's about perfecting spacing, typography, and viewport speed.",
      socials: ["behance", "dribbble", "twitter"]
    },
    {
      id: "julio-bricks",
      name: "Julio Bricks",
      role: "Lead Interactive Designer",
      dept: "creative",
      image: "https://framerusercontent.com/images/F4lZ7yalGrGQ6QH3p8OgWFAEKU.jpg",
      certifications: ["Awwwards Jury Member 2024", "Figma Design Partner"],
      bio: "Julio specializes in merging upscale, elite aesthetics with high-performance metrics. He is the visual brain behind our custom layouts, ensuring client trust elements align perfectly across all dynamic grids.",
      quote: "High luxury is expressed through spacious negative visual air, high-fidelity pairs, and quiet, deliberate layouts.",
      socials: ["behance", "dribbble", "instagram"]
    },
    {
      id: "klara-klarsson",
      name: "Klara Klarsson",
      role: "Head of Programmatic Media Strategy",
      dept: "strategy",
      image: "https://framerusercontent.com/images/F6bfabhFmBUvadmV2XBcG5rix0.jpg",
      certifications: ["Meta Certified Buying Director", "Google Analytics Platinum IQ"],
      bio: "Klara designs hyper-targeted programmatic pipelines, tracking first-party purchase actions directly back to real-revenue spreadsheets. She prevents double-counting overlap leaks.",
      quote: "In programmatic media systems, unless returns are direct to the bank before claiming victory, you are gambling.",
      socials: ["instagram", "twitter"]
    },
    {
      id: "marcus-vance",
      name: "Marcus Vance",
      role: "Principal Systems tracking Architect",
      dept: "engineering",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      certifications: ["AWS Cloud Security Architect", "Kubernetes Lead dev Partner"],
      bio: "Marcus commands backend signal preservation engines. He designs our redundant hosting proxies and custom Conversions API (CAPI) servers to handle high-volume institutional transaction signals.",
      quote: "In a privacy-first social ecosystem, a dropped client pixel signal is not a glitch—it's direct financial waste.",
      socials: ["github", "twitter"]
    },
    {
      id: "ichiro-wang",
      name: "Ichiro Wang",
      role: "Creative Director of Cinematic Media",
      dept: "creative",
      image: "https://framerusercontent.com/images/uXuKKD2oMuWF46orFkSDTQq9FM.jpg",
      certifications: ["Red Dot Design Grand Prix Winner", "Ex-Art Lead @ Nike"],
      bio: "Ichiro leverages advanced cinematic camera techniques and natural layout trends to design brand storytelling elements that convert standard scroll-by interest into long-term active collectors.",
      quote: "Every visual second in a mobile viewport must command unhurried credibility and aesthetic weight.",
      socials: ["behance", "dribbble"]
    },
    {
      id: "jane-jimenez",
      name: "Jane Jimenez",
      role: "Lead Business Success Architect",
      dept: "strategy",
      image: "https://framerusercontent.com/images/vnot3goXG148LVKblS0yLcuFps.jpg",
      certifications: ["HubSpot Platinum Certified Expert"],
      bio: "Jane coordinates strategic alignment between client internal workflows and Compose technology systems, deploying custom CRM automations and qualifying progressive leads.",
      quote: "Intake workflows should serve the visitor, offering immediate interactive diagnostics in standard time.",
      socials: ["twitter"]
    },
    {
      id: "simon-fay",
      name: "Simon Fay",
      role: "Senior React & Motion Developer",
      dept: "engineering",
      image: "https://framerusercontent.com/images/2GjMi2fQSfkPsL6TIMno9ZoE84A.jpg",
      certifications: ["TypeScript Interactive Mastery Award"],
      bio: "Simon codes our beautiful tactile calculators, custom sliders, and high-frequency progressive forms. He is passionate about making technical telemetry look gorgeous and light.",
      quote: "A screen layout should respond immediately and intuitively to human touches, guiding with clear intention.",
      socials: ["github", "dribbble"]
    },
    {
      id: "elena-rostova",
      name: "Elena Rostova",
      role: "Lead Verbal Strategist & Copywriter",
      dept: "creative",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      certifications: ["Ex-Senior Copy lead @ Condé Nast"],
      bio: "Elena crafts the brand voice guidelines that unify each client partner's physical aesthetic. She replaces standard visual hype and jargon with quiet, highly authentic messaging structures.",
      quote: "Exacting copy does not demand attention; it rewards it. True luxury branding is confident, crisp, and quiet.",
      socials: ["instagram"]
    }
  ];

  const positions = [
    {
      title: "Senior Software Developer",
      type: "Remote",
      desc: "Join our dynamic tech team, leading the development of innovative software solutions. Bring your expertise to the forefront of digital transformation.",
      reqs: ["8+ Years React/TypeScript Experience", "Strong knowledge of state management patterns", "Excellent micro-animations/motion engineering skills"]
    },
    {
      title: "Digital Marketing Manager",
      type: "Full Time",
      desc: "Shape the online presence of our brand. Lead strategic digital marketing initiatives and drive impactful campaigns to engage and grow our audience.",
      reqs: ["Direct programmatic and performance ad experience", "Strong attribution mapping capability", "Ability to design content pipelines"]
    },
    {
      title: "UX/UI Designer",
      type: "Remote",
      desc: "Elevate user experiences through intuitive and visually appealing designs. Collaborate with cross-functional teams to create seamless digital interactions.",
      reqs: ["Strong portfolio demonstrating elegant typography", "Vast experience in custom responsive layouts", "Knowledge of Framer/Figma integrations"]
    }
  ];

  return (
    <div id="about-page-root" className="pt-28 pb-24 bg-white text-zinc-950 font-sans min-h-screen">
      
      {/* 1. Page Header matching mockup */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
        <span className="text-[11px] sm:text-xs font-sans tracking-[0.2em] font-bold text-zinc-400 uppercase block">
          ABOUT US
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-[-0.025em] text-neutral-900 leading-[1.12]">
              Crafting Digital Connections <br />That Drive Growth
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-2">
            <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed tracking-wide font-light">
              At Compose, we blend creativity, data, and strategy to elevate brands in the digital space. Our team of experts is dedicated to building engaging, results-driven campaigns that turn brand stories into unforgettable experiences.
            </p>
          </div>
        </div>

        {/* Interaction Social Links and Explore Indicator Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-150 pb-8 pt-4 gap-6">
          <div className="flex items-center space-x-3">
            <a href="https://behance.net" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-650 hover:text-zinc-950 transition-colors bg-white">
              <Dribbble className="w-3.5 h-3.5" />
            </a>
            <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-650 hover:text-zinc-950 transition-colors bg-white">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-650 hover:text-zinc-950 transition-colors bg-white">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-650 hover:text-zinc-950 transition-colors bg-white">
              <Github className="w-3.5 h-3.5" />
            </a>
          </div>

          <a 
            href="#explore-about"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#080808] hover:opacity-80 transition-opacity"
          >
            <span>Scroll to Explore</span>
            <ArrowUpRight className="w-4 h-4 rotate-90" />
          </a>
        </div>
      </section>

      {/* 2. WHO WE ARE introduction & story section */}
      <section id="explore-about" className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-20 divide-y divide-zinc-150 space-y-24">
        
        {/* Who We Are Context Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16">
          <div className="lg:col-span-4 space-y-6">
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] font-bold text-zinc-400 uppercase block">
              AGENCY ESSENCE
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
              A dynamic collective built to drive real-world impact.
            </h2>
            <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
              We started with a basic concept: rejection of vanity metrics. High organic reach, simple site visitors, and soft clicks mean nothing if they fail to scale checkout volume. At Compose, we blend modern server-to-server data architecture with high-IQ creative campaigns to build reliable conversion engines.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="aspect-[4/3] rounded-2.5xl overflow-hidden border border-zinc-200 shadow-md bg-zinc-50 relative group">
              <img 
                src="https://framerusercontent.com/images/m38UL9Tw5sO88dHbj1c3QK3b1pI.jpg" 
                alt="Compose primary strategy team meeting" 
                className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-105 duration-700 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-zinc-100 flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-900">Performance Ops</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xl sm:text-2xl text-neutral-900 leading-snug tracking-tight font-medium">
              We translate sophisticated telemetry and luxury engineering into simple, compounding scale.
            </h3>
            <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
              By aligning design craftsmanship with strict signal preservation guidelines, we minimize checkout roadblocks, optimize programmatic budgets comprehensively, and build durable trust between high-end brands and digital collectors.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <BrandButton
                variant="arrow"
                label="CONNECT WITH US"
                onClick={onOpenContact}
              />
              <a 
                href="#jobs-section"
                className="bg-white hover:bg-zinc-50 text-[#080808] border border-zinc-150 text-[11px] font-sans font-bold uppercase tracking-widest px-6 py-4 rounded-full transition-all inline-flex items-center"
              >
                OUR VACANCIES
              </a>
            </div>
          </div>
        </div>

        {/* INTERACTIVE STORY TIMELINE (Our Story) */}
        <div className="pt-24 pb-16 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-1.5 bg-zinc-50 border border-zinc-150 px-3 py-1.5 rounded-full">
              <History className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-[10px] font-mono tracking-widest font-bold text-zinc-500 uppercase">
                CHRONOLOGICAL EVOLUTION
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900 tracking-tight">
              Our Story: Years of Defying the Cookie Decay
            </h2>
            <p className="text-zinc-550 text-xs sm:text-sm font-light leading-relaxed">
              Explore our milestone timeline. Click on the corresponding nodes to view our historical transformation from a small studio task force into a global growth ecosystem.
            </p>
          </div>

          {/* Timeline selectors Ribbon */}
          <div className="relative max-w-4xl mx-auto px-4">
            {/* Background tracking pipeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-zinc-100 -translate-y-1/2 rounded-full" />
            
            <div className="relative flex justify-between items-center z-10">
              {storyTimeline.map((item) => {
                const isActive = activeStoryYear === item.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveStoryYear(item.year)}
                    className="flex flex-col items-center space-y-3 focus:outline-none group cursor-pointer"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 transition-all flex items-center justify-center font-sans font-bold text-sm sm:text-base ${
                      isActive
                        ? "bg-[#080808] border-[#080808] text-white shadow-md scale-110"
                        : "bg-white border-zinc-200 text-zinc-400 hover:border-zinc-800 hover:text-zinc-800"
                    }`}>
                      {item.year}
                    </div>
                    <span className={`text-[10px] sm:text-xs font-mono tracking-wider transition-colors uppercase font-bold ${
                      isActive ? "text-[#080808]" : "text-zinc-405 group-hover:text-zinc-700"
                    }`}>
                      {isActive ? "ACTIVE STAGE" : "VIEW MILE"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Story Card details */}
          <div className="max-w-5xl mx-auto bg-zinc-50/50 border border-zinc-150 rounded-3xl p-6 sm:p-10 shadow-sm overflow-hidden min-h-[380px] flex items-stretch">
            <AnimatePresence mode="wait">
              {storyTimeline.map((item) => {
                if (item.year !== activeStoryYear) return null;
                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full"
                  >
                    {/* Story explanation text (7 cols) */}
                    <div className="lg:col-span-7 space-y-6 flex flex-col justify-between h-full">
                      <div className="space-y-4">
                        <span className="text-[10px] font-mono tracking-widest font-extrabold text-emerald-500 uppercase flex items-center space-x-1.5">
                          <Clock className="w-3 h-3" />
                          <span>Milestone Achieved - Year {item.year}</span>
                        </span>
                        <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-neutral-900 tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-neutral-700 text-xs sm:text-[13px] leading-relaxed font-semibold">
                          "{item.summary}"
                        </p>
                        <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
                          {item.details}
                        </p>
                      </div>

                      {/* Timeline specific statistics block */}
                      <div className="grid grid-cols-3 gap-3 pt-6 border-t border-zinc-200/85">
                        {item.milestones.map((mil, mIdx) => (
                          <div key={mIdx} className="space-y-1 bg-white border border-zinc-150/80 rounded-xl p-3 shadow-inner text-center">
                            <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 block uppercase leading-none">
                              {mil.label}
                            </span>
                            <span className="text-[11px] sm:text-xs font-sans font-extrabold text-[#080808] tracking-tight block">
                              {mil.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Story Visual Frame (5 cols) */}
                    <div className="lg:col-span-5 h-[280px] lg:h-full min-h-[250px] relative rounded-2xl overflow-hidden border border-zinc-200 mt-4 lg:mt-0">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover filter brightness-[0.98]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-neutral-950/10" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* WHY US: THE SCIENCE OF CONVERSION (Leakage Simulator) */}
        <div className="pt-24 pb-12 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-1.5 bg-zinc-50 border border-zinc-150 px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-[10px] font-mono tracking-widest font-bold text-zinc-500 uppercase">
                WHY CHOOSE COMPOSE
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900 tracking-tight">
              Why Us: The Relativistics of Marketing Leakage
            </h2>
            <p className="text-zinc-550 text-xs sm:text-sm font-light leading-relaxed">
              Most agencies burn campaign cash on sluggish, cookie-reliant visual grids. Below, slide the variables to see how third-party signal decay and speed roadblocks bleed dry standard budgets—and how our server optimization transforms waste into compounding returns.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
            {/* Left: Interactive Variables Control Box (5 cols) */}
            <div className="lg:col-span-5 bg-white border border-zinc-150 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm space-y-8">
              <h3 className="font-sans font-bold text-base sm:text-lg text-neutral-900 border-b border-zinc-100 pb-4">
                Simulate Your Current Setup
              </h3>

              {/* Slider 1: Monthly Budget */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold tracking-wider text-zinc-500 uppercase">
                    Monthly Campaign Ad Budget
                  </span>
                  <span className="text-sm font-sans font-extrabold text-neutral-900">
                    ${budget.toLocaleString()}
                  </span>
                </div>
                <input 
                  type="range"
                  min="5000"
                  max="150000"
                  step="5000"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-[#080808] cursor-pointer bg-zinc-100 h-1.5 rounded-lg"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-450">
                  <span>$5K</span>
                  <span>$75K</span>
                  <span>$150K</span>
                </div>
              </div>

              {/* Slider 2: Current load load speed */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold tracking-wider text-zinc-500 uppercase">
                    Reported Page Load Duration
                  </span>
                  <span className={`text-sm font-sans font-extrabold ${loadTime > 3.0 ? "text-rose-500 animate-pulse" : "text-[#080808]"}`}>
                    {loadTime} seconds
                  </span>
                </div>
                <input 
                  type="range"
                  min="1.0"
                  max="8.0"
                  step="0.1"
                  value={loadTime}
                  onChange={(e) => setLoadTime(Number(e.target.value))}
                  className="w-full accent-[#080808] cursor-pointer bg-zinc-100 h-1.5 rounded-lg"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-450">
                  <span>1.0s (Fast)</span>
                  <span>4.5s (Average)</span>
                  <span>8.0s (Heavy)</span>
                </div>
              </div>

              {/* Quick warning context */}
              {loadTime > 3.0 && (
                <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-start space-x-3">
                  <AlertTriangle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0 animate-bounce" />
                  <p className="text-[11px] font-sans text-rose-700 leading-normal font-light">
                    Your current loading speed triggers customer bounce patterns of up to <strong>{Math.round((loadTime - 1.5) * 8)}%</strong> before assets populate completely.
                  </p>
                </div>
              )}
            </div>

            {/* Right: Immersive Graph & Calculator comparison (7 cols) */}
            <div className="lg:col-span-7 bg-zinc-950 text-[#F5F5F5] border border-neutral-900 rounded-3xl p-6 sm:p-10 shadow-md flex flex-col justify-between space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#080808] rounded-full blur-3xl -mr-20 -mt-20 select-none opacity-45" />

              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest font-extrabold text-emerald-400 uppercase block">
                  RELATIVISTIC GRAPH ANALYSIS
                </span>
                <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white tracking-tight leading-snug">
                  Where DOES Your Campaign Capital Accumulate?
                </h3>
              </div>

              {/* RENDER DYNAMIC CUSTOM COMPARATIVE SVG GRAPH */}
              <div className="space-y-6 pt-4">
                
                {/* 1. Bar for Standard Agency Model */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-zinc-400 font-bold flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span>Sluggish Cookie & CMS Decay</span>
                    </span>
                    <span className="font-mono text-rose-400 font-bold uppercase tracking-wider">
                      Ad Bleed: ${(Math.round(budget * 0.38) + Math.round(Math.max(0, (loadTime - 1.5) * 0.08) * budget)).toLocaleString()}/Mo
                    </span>
                  </div>
                  <div className="w-full bg-neutral-900 h-8 rounded-full overflow-hidden p-1 border border-neutral-800 flex items-center">
                    <motion.div 
                      className="bg-gradient-to-r from-rose-500 to-amber-500 h-full rounded-full"
                      animate={{ 
                        width: `${Math.min(100, Math.max(15, (((Math.round(budget * 0.38) + Math.round(Math.max(0, (loadTime - 1.5) * 0.08) * budget)) / budget) * 100)))}%`
                      }}
                      transition={{ type: "spring", stiffness: 60 }}
                    />
                  </div>
                </div>

                {/* 2. Bar for Compose Performance Model */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-zinc-400 font-bold flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span>Compose Server-to-Server Pipeline</span>
                    </span>
                    <span className="font-mono text-emerald-400 font-bold uppercase tracking-wider">
                      Data Standard: 99.8% Perfect
                    </span>
                  </div>
                  <div className="w-full bg-neutral-900 h-8 rounded-full overflow-hidden p-1 border border-neutral-800 flex items-center">
                    <motion.div 
                      className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full"
                      animate={{ width: "99%" }}
                    />
                  </div>
                </div>

              </div>

              {/* Summary Indicators banner */}
              <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2.5xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
                <div>
                  <span className="text-[10px] font-mono tracking-widest font-extrabold text-zinc-455 block uppercase">
                    ESTIMATED ANNUAL RETAINED CAPITAL
                  </span>
                  <span className="text-2xl sm:text-3xl font-sans font-extrabold text-emerald-400 tracking-tight leading-none block mt-1.5">
                    ${((Math.round(budget * 0.38) + Math.round(Math.max(0, (loadTime - 1.5) * 0.08) * budget)) * 12).toLocaleString()}
                  </span>
                </div>
                <BrandButton
                  variant="arrow"
                  label="Audit My Conversion"
                  onClick={onOpenContact}
                />
              </div>

            </div>
          </div>
        </div>

      </section>

      {/* Strategic Core Philosophies & Value Pillars Section */}
      <section className="bg-zinc-50 border-t border-b border-zinc-150 py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-16">
          <div className="space-y-4">
            <span className="text-[11px] sm:text-xs font-sans tracking-[0.2em] font-bold text-zinc-400 uppercase block">
              OPERATIONAL FRAMEWORK
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
                  Strategic Core Philosophies & Value Pillars
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
                  How we operate under the hood. We reject empty marketing jargon to focus purely on engineering reliable, measurable growth structures for our client partners.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-4">
            {/* Left: Interactive selector links list (5 columns) */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
              {pillars.map((p) => {
                const isActive = activePillar === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePillar(p.id)}
                    className={`w-full text-left p-6.5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start space-x-4 group ${
                      isActive
                        ? "bg-white border-zinc-200 shadow-md"
                        : "bg-transparent border-transparent hover:bg-zinc-100/65"
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full mt-2.5 shrink-0 transition-colors ${
                      isActive ? "bg-[#080808]" : "bg-zinc-350 group-hover:bg-[#080808]/50"
                    }`} />
                    <div className="space-y-1">
                      <h4 className={`font-sans font-bold text-base sm:text-lg tracking-tight transition-colors ${
                        isActive ? "text-neutral-900" : "text-zinc-500 group-hover:text-neutral-900"
                      }`}>
                        {p.title}
                      </h4>
                      <p className={`text-xs font-sans font-light leading-normal transition-colors ${
                        isActive ? "text-zinc-500" : "text-zinc-400 group-hover:text-zinc-500"
                      }`}>
                        {p.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Pillar Details (7 columns) */}
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-50 rounded-full blur-3xl -mr-16 -mt-16 select-none" />
              
              <AnimatePresence mode="wait">
                {pillars.map((p) => {
                  if (p.id !== activePillar) return null;
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-8 h-full flex flex-col justify-between"
                    >
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono tracking-widest font-bold text-zinc-400 uppercase block">
                            Core Practice
                          </span>
                          <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-neutral-900 tracking-tight leading-snug">
                            {p.title}
                          </h3>
                        </div>

                        <p className="text-zinc-655 text-xs sm:text-sm font-light leading-relaxed">
                          {p.desc}
                        </p>

                        <div className="space-y-3 pt-2">
                          <span className="text-[10px] font-mono tracking-widest font-bold text-[#8a8a8f] block uppercase">
                            Operational Guidelines
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {p.bullets.map((bullet, idx) => (
                              <div key={idx} className="flex items-center space-x-2 bg-zinc-50 border border-zinc-150 py-2.5 px-3 rounded-xl">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#080808]" />
                                <span className="text-neutral-700 font-sans text-xs font-semibold leading-none">{bullet}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Callout Metric element */}
                      <div className="border-t border-zinc-100 pt-6 mt-8 flex items-center justify-between">
                        <div>
                          <span className="text-[28px] sm:text-3xl font-sans font-bold text-neutral-900 tracking-tight leading-none">
                            {p.metric}
                          </span>
                          <span className="text-[10px] font-sans font-bold tracking-[0.11em] text-zinc-400 uppercase block mt-1">
                            {p.metricLabel}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenContact}
                          className="inline-flex items-center space-x-1 border border-zinc-200 hover:border-zinc-955 bg-zinc-50 group hover:bg-white px-4 py-2.5 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider text-[#080808] transition-all"
                        >
                          <span>Review Specs</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 duration-200 transition-transform" />
                        </button>
                      </div>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Cinematic Video and Stats Block Section */}
      <section className="w-full bg-[#080808] text-[#F5F5F5] py-20 shadow-xl overflow-hidden relative border-y border-neutral-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-16">
          
          {/* Main Video Banner row */}
          <div className="relative rounded-[28px] overflow-hidden group border border-neutral-800 aspect-video max-h-[480px]">
            <img 
              src="https://framerusercontent.com/images/TxO5XpnQsavpNTgr2AJAYLoKLc.jpg" 
              alt="Discover Compose strategy video showcase placeholder" 
              className="w-full h-full object-cover filter brightness-[0.65]"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 bg-neutral-950/20 mix-blend-multiply" />

            <div className="absolute inset-0 flex flex-col justify-center items-center p-6 space-y-4 text-center z-10">
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F5F5F5] text-[#080808] rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 cursor-pointer transition-transform duration-300"
              >
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#080808] ml-1" />
              </button>
              
              <p className="max-w-xl text-xs sm:text-sm font-sans tracking-wide text-zinc-300">
                Discover how Compose transforms brands through innovative digital strategies and captivating storytelling.
              </p>
            </div>
          </div>

          {/* stats subtitle descriptive sentence */}
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-lg sm:text-xl md:text-2xl font-light text-zinc-300 leading-relaxed">
              Dive into our studio's core – numbers that mirror our dedication, creativity, and pursuit of excellence. These stats offer a glimpse into our design prowess and its real-world impact.
            </h3>
          </div>

          {/* Real-time statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y divide-zinc-800 md:divide-y-0 md:divide-x divide-zinc-800/80 pt-6">
            {stats.map((stat, sIdx) => (
              <div key={sIdx} className="text-center space-y-2 pt-6 md:pt-0">
                <div className="flex items-baseline justify-center">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-white tracking-tighter">
                    {stat.number}
                  </span>
                  <span className="text-xl sm:text-2xl text-zinc-400 font-bold ml-0.5">
                    {stat.suffix}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] tracking-wide text-zinc-400 font-light">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Brand logos scroll bar */}
      <section className="bg-zinc-50 border-b border-zinc-150 py-10 antialiased overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center flex-wrap gap-x-12 gap-y-6">
          {brandLogos.map((logo, bIdx) => (
            <div key={bIdx} className="flex items-center space-x-2 text-zinc-400 font-bold tracking-widest text-[11px] uppercase">
              <TrendingUp className="w-3.5 h-3.5 text-zinc-300" />
              <span>{logo}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OUR TEAM Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-24 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-[10px] tracking-[0.2em] font-mono font-bold text-zinc-400 uppercase">
              OUR TEAM
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
              Crafting Digital Success with Passion & Expertise
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pt-8">
            <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
              Our team at Compose is a collective of creatives, strategists, and innovators committed to delivering digital excellence. Together, we bring a diverse set of skills and a shared passion for driving growth and building meaningful connections between brands and their audiences.
            </p>
          </div>
        </div>

        {/* 3 Columns Responsive Team Member Block Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, mIdx) => (
            <div key={mIdx} className="group relative flex flex-col pt-3 bg-white rounded-2xl border border-zinc-150 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
              
              {/* Member image frame */}
              <div className="aspect-[5/6] overflow-hidden rounded-xl bg-zinc-50 mx-3 relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Overlaid floating individual socials circles */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <div className="flex items-center space-x-2 bg-[#080808]/90 backdrop-blur-md px-4 py-2 rounded-full border border-zinc-800 shadow-lg">
                    <span className="text-[9px] font-sans font-extrabold tracking-widest text-zinc-300 uppercase mr-1">socials</span>
                    <Instagram className="w-3 h-3 text-zinc-300 hover:text-white cursor-pointer" />
                    <Twitter className="w-3 h-3 text-zinc-300 hover:text-white cursor-pointer" />
                    <Dribbble className="w-3 h-3 text-zinc-300 hover:text-white cursor-pointer" />
                  </div>
                </div>
              </div>

              {/* Member Info */}
              <div className="p-5 space-y-1">
                <h4 className="font-sans font-bold text-base sm:text-lg text-neutral-900 leading-tight">
                  {member.name}
                </h4>
                <p className="text-zinc-400 font-mono text-[11px] uppercase tracking-wider font-semibold">
                  {member.role}
                </p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 6. Open Positions Careers list */}
      <section id="jobs-section" className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-12 border-t border-zinc-150 mt-12 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h3 className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900 tracking-tight">
            Open Positions
          </h3>
          <p className="text-zinc-500 text-xs sm:text-sm font-light max-w-sm">
            We are always tracking extreme talents. If none of the listings correspond to your specs, transmit a strategic pitch directly.
          </p>
        </div>

        <div className="space-y-4">
          {positions.map((job, jIdx) => (
            <div 
              key={jIdx}
              className="bg-zinc-50/50 hover:bg-zinc-50 rounded-2xl p-6.5 border border-zinc-150 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              onClick={() => setSelectedJob(job)}
            >
              <div className="space-y-3.5 max-w-xl">
                <div className="flex items-center space-x-3">
                  <h4 className="text-base sm:text-lg font-sans font-bold text-neutral-900 group-hover:text-black transition-colors">
                    {job.title}
                  </h4>
                  <span className="text-[10px] font-mono tracking-widest font-bold uppercase bg-white text-zinc-500 border border-zinc-200 px-2.5 py-1 rounded-md">
                    {job.type}
                  </span>
                </div>
                <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
                  {job.desc}
                </p>
              </div>

              <div className="flex items-center space-x-2 text-xs font-sans tracking-widest font-extrabold text-[#080808] self-start md:self-auto uppercase">
                <span>More Details</span>
                <ArrowRight className="w-4 h-4 text-[#080808] transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* See all vacancies callout button */}
        <div className="flex justify-start">
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-[#080808] hover:bg-[#151515] active:scale-95 text-white font-sans font-bold tracking-widest text-[11px] uppercase px-8 py-4.5 rounded-full cursor-pointer transition-all duration-200 flex items-center space-x-2 shadow-sm"
          >
            <span>SEE ALL POSITIONS</span>
            <ArrowUpRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </section>

      {/* Interactive Cinematic Modals */}
      <AnimatePresence>
        
        {/* Video Player overlay popup */}
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-[#0c0c0c] border border-neutral-800 w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl relative flex flex-col items-center justify-center text-center p-8 sm:p-12 text-white"
            >
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-5 right-5 w-10 h-10 bg-neutral-900 border border-neutral-800 text-zinc-400 hover:text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-neutral-800 transition-colors"
              >
                <X className="w-5 h-5 animate-spin-once" />
              </button>

              <div className="space-y-6 max-w-lg">
                <div className="w-16 h-16 rounded-full bg-[#fbfbfb] text-[#080808] flex items-center justify-center mx-auto shadow-lg shadow-white/10 animate-pulse">
                  <Play className="w-6 h-6 fill-neutral-950 ml-1" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    Compose Interactive Broadcast
                  </span>
                  <h4 className="text-white text-xl sm:text-2xl font-sans font-bold tracking-tight">
                    "Scaling conversions through brand connection models"
                  </h4>
                  <p className="text-zinc-500 text-sm font-sans font-light leading-relaxed">
                    Hear how our experts blueprint custom acquisition metrics, interactive experiences, and sustainable attribution pipelines to yield double digit organic leaps.
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-center space-x-6 text-xs text-zinc-450 font-mono">
                  <span>Duration: 5m 45s</span>
                  <span>·</span>
                  <span>Format: 4K UHD</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Careers detail popup */}
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-white text-zinc-950 max-w-2xl w-full rounded-3xl p-8 sm:p-10 shadow-2xl relative space-y-6 border border-zinc-150"
            >
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="absolute top-5 right-5 w-10 h-10 bg-zinc-50 border border-zinc-200 text-zinc-500 hover:text-zinc-950 rounded-full flex items-center justify-center cursor-pointer hover:bg-zinc-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase bg-zinc-100 text-zinc-600 px-3 py-1.5 rounded-full inline-block">
                  Careers at Compose - {selectedJob.type}
                </span>
                <h3 className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900 tracking-tight leading-none">
                  {selectedJob.title}
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-zinc-650 text-sm leading-relaxed font-light">
                  {selectedJob.desc}
                </p>

                <div className="space-y-2.5">
                  <h5 className="font-sans font-bold text-xs uppercase tracking-widest text-neutral-400">
                    Core Specifications
                  </h5>
                  <ul className="space-y-2">
                    {selectedJob.reqs.map((req: string, rIdx: number) => (
                      <li key={rIdx} className="text-xs sm:text-sm text-neutral-800 flex items-start space-x-2 font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#080808] mt-1.5 block shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedJob(null);
                    onOpenContact();
                  }}
                  className="bg-[#080808] hover:bg-[#151515] text-[#F5F5F5] font-sans text-xs uppercase tracking-widest font-extrabold px-6 py-4 rounded-full flex-grow text-center transition-all cursor-pointer"
                >
                  Apply to {selectedJob.title}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-sans text-xs uppercase tracking-widest px-6 py-4 rounded-full text-center transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
