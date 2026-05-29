"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  Menu, 
  Sparkles,
  ArrowRight,
  ChevronDown,
  History,
  Users,
  Award,
  ShieldCheck
} from "lucide-react";
import KarbolHero from "./components/KarbolHero";
import CustomerSuccessDrawer from "./components/CustomerSuccessDrawer";
import StackMediaLogo from "./components/StackMediaLogo";
import AboutUs from "./components/AboutUs";
import CreativeServices from "./components/CreativeServices";
import SocialProofStrip from "./components/SocialProofStrip";
import ProcessSection from "./components/ProcessSection";
import AgencySuccess from "./components/AgencySuccess";
import ProjectsPage from "./components/ProjectsPage";
import ServicesPage from "./components/ServicesPage";
import BlogPage from "./components/BlogPage";
import AboutPage from "./components/AboutPage";
import DynamicSubPage from "./components/DynamicSubPage";
import BrandsLikeYours from "./components/BrandsLikeYours";
import VideoCTA from "./components/VideoCTA";
import TeamPage from "./components/TeamPage";
import ContactPage from "./components/ContactPage";
import { servicesHierarchy } from "./data/expandedMenuData";
import { BrandButton } from "./components/ui/BrandButton";

// Interactive service list for services demo tab
const serviceList = [
  { title: "Paid Social Engine", desc: "Targeted scaling pipelines for META, TikTok, and Google Ads.", rate: "+142% Avg ROI" },
  { title: "Conversion Engine", desc: "Ultra-fast custom Framer experiences optimized for client conversion.", rate: "5.8% Conversion Avg" },
  { title: "SEO Acquisition", desc: "Custom strategic content targeting top of funnel search intents.", rate: "+210% Organic traffic" },
  { title: "Digital Analytics", desc: "Post-cookie tracking architectures to map client retention models.", rate: "100% Data accuracy" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Custom intercept function to route drawer triggers to the magnificent Contact page tab
  const isContactOpen = false;
  const setIsContactOpen = (open: boolean) => {
    if (open) {
      setActiveTab("Contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  
  // State for active chevron flyout
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  
  // States to represent full dynamic subpages
  const [subPageId, setSubPageId] = useState("");
  const [subPageTitle, setSubPageTitle] = useState("");

  // Helper to trigger specific sub-panels
  const handleNavigateToSubPage = (id: string, title: string) => {
    setSubPageId(id);
    setSubPageTitle(title);
    setActiveTab("SubPage");
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollToScheduler = () => {
    setActiveTab("Contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Custom interaction states for demo showcases
  const [hoveredDemoService, setHoveredDemoService] = useState<number | null>(null);

  // Expanded Mobile menu categories toggle states
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white transition-colors duration-300">
      
      {/* Floating Capsule Navbar (Centers at top view-frame with luxury ambient shadow) */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-5xl">
        <div className="bg-neutral-950/85 backdrop-blur-xl border border-neutral-800 rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)]">
          
          {/* Brand Logo inside Capsule */}
          <div 
            onClick={() => {
              setActiveTab("Home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center cursor-pointer group select-none pl-1 sm:pl-2.5 py-1"
          >
            <StackMediaLogo className="h-5 sm:h-6 md:h-7.5 text-white" />
          </div>

          {/* Navigation Links centered inside capsule matching precise requested layout */}
          <nav className="hidden md:flex items-center space-x-1 py-1 px-1 bg-white/5 border border-white/10 rounded-full">
            
            {/* 1. Services Bento Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveTab("Services");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`relative px-3.5 py-1.5 text-[11px] font-sans uppercase tracking-widest rounded-full cursor-pointer select-none transition-all duration-200 flex items-center space-x-1 ${
                  activeTab === "Services" 
                    ? "bg-[#F5F5F5] text-[#080808] font-semibold shadow-sm" 
                    : "text-neutral-400 hover:text-[#F5F5F5] font-light"
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3 h-3 text-current" />
              </button>
              
              <AnimatePresence>
                {openDropdown === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 4, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-[92vw] max-w-[1080px] bg-[#0c0c0c] border border-neutral-800 rounded-3xl p-6 shadow-2xl z-50 overflow-y-auto max-h-[80vh]"
                  >
                    <div className="grid grid-cols-5 gap-5 text-left">
                      {/* Column 1: Paid Advertising */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-[#F5F5F5] block uppercase border-b border-neutral-900 pb-1">
                            Paid Advertising
                          </span>
                          <div className="flex flex-col space-y-1">
                            {servicesHierarchy["Paid Advertising"].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigateToSubPage(item.id, item.title)}
                                className="text-[10.5px] text-zinc-400 hover:text-white font-light text-left hover:translate-x-1 transition-transform truncate cursor-pointer py-0.5"
                              >
                                {item.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Column 2: SEO & Local, Email & Automation */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 block uppercase border-b border-neutral-900 pb-1">
                            SEO & Local
                          </span>
                          <div className="flex flex-col space-y-1">
                            {servicesHierarchy["SEO & Local"].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigateToSubPage(item.id, item.title)}
                                className="text-[10.5px] text-zinc-400 hover:text-white font-light text-left hover:translate-x-1 transition-transform truncate cursor-pointer py-0.5"
                              >
                                {item.title}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 block uppercase border-b border-neutral-900 pb-1">
                            Email & Automation
                          </span>
                          <div className="flex flex-col space-y-1">
                            {servicesHierarchy["Email & Automation"].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigateToSubPage(item.id, item.title)}
                                className="text-[10.5px] text-zinc-400 hover:text-white font-light text-left hover:translate-x-1 transition-transform truncate cursor-pointer py-0.5"
                              >
                                {item.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Column 3: Social Media, Branding & Creative */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 block uppercase border-b border-neutral-900 pb-1">
                            Social Media
                          </span>
                          <div className="flex flex-col space-y-1">
                            {servicesHierarchy["Social Media"].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigateToSubPage(item.id, item.title)}
                                className="text-[10.5px] text-zinc-400 hover:text-white font-light text-left hover:translate-x-1 transition-transform truncate cursor-pointer py-0.5"
                              >
                                {item.title}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 block uppercase border-b border-neutral-900 pb-1">
                            Branding & Creative
                          </span>
                          <div className="flex flex-col space-y-1">
                            {servicesHierarchy["Branding & Creative"].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigateToSubPage(item.id, item.title)}
                                className="text-[10.5px] text-zinc-400 hover:text-white font-light text-left hover:translate-x-1 transition-transform truncate cursor-pointer py-0.5"
                              >
                                {item.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Column 4: AI & Automation */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-[#10B981] block uppercase border-b border-neutral-900 pb-1 flex items-center gap-1.5 select-none font-semibold">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            AI & Automation
                          </span>
                          <div className="flex flex-col space-y-1">
                            {servicesHierarchy["AI & Automation"].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigateToSubPage(item.id, item.title)}
                                className="text-[10.5px] text-zinc-400 hover:text-white font-light text-left hover:translate-x-1 transition-transform truncate cursor-pointer py-0.5 flex items-center justify-between group"
                              >
                                <span>{item.title}</span>
                                <span className="text-[7.5px] font-mono text-emerald-400 tracking-wider bg-emerald-950/40 border border-emerald-900/60 px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity select-none mr-1 scale-90">AI</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Column 5: Development Featured block */}
                      <div className="space-y-4 bg-neutral-900/60 p-4 rounded-2xl border border-neutral-800">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-[#F5F5F5] block uppercase border-b border-neutral-800 pb-1">
                          Development
                        </span>
                        <div className="flex flex-col space-y-1.5">
                          {servicesHierarchy["Development"].map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleNavigateToSubPage(item.id, item.title)}
                              className="text-[10.5px] text-zinc-300 hover:text-white font-medium text-left hover:translate-x-1 transition-transform truncate cursor-pointer"
                            >
                              {item.title} {item.id === "framer-webflow" && <span className="text-[8px] bg-white text-black px-1 py-0.5 rounded ml-0.5">2026</span>}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Work Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown("work")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveTab("Projects");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`relative px-3.5 py-1.5 text-[11px] font-sans uppercase tracking-widest rounded-full cursor-pointer select-none transition-all duration-200 flex items-center space-x-1 ${
                  activeTab === "Projects" 
                    ? "bg-[#F5F5F5] text-[#080808] font-semibold shadow-sm" 
                    : "text-neutral-400 hover:text-[#F5F5F5] font-light"
                }`}
              >
                <span>Work</span>
                <ChevronDown className="w-3 h-3 text-current" />
              </button>
              
              <AnimatePresence>
                {openDropdown === "work" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 4, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-48 bg-neutral-950 border border-neutral-800 rounded-2xl p-2 shadow-2xl z-50 space-y-0.5"
                  >
                    {[
                      { label: "Case Studies", id: "case-studies" },
                      { label: "Result/Portfolio", id: "results-portfolio" },
                      { label: "INDUSTRIES WE SERVE", id: "industries-we-serve" }
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleNavigateToSubPage(item.id, item.label)}
                        className="w-full text-left px-3 py-2 text-[10px] font-sans uppercase tracking-wider text-nowrap rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. About Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown("about")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveTab("About");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`relative px-3.5 py-1.5 text-[11px] font-sans uppercase tracking-widest rounded-full cursor-pointer select-none transition-all duration-200 flex items-center space-x-1 ${
                  activeTab === "About" 
                    ? "bg-[#F5F5F5] text-[#080808] font-semibold shadow-sm" 
                    : "text-neutral-400 hover:text-[#F5F5F5] font-light"
                }`}
              >
                <span>About</span>
                <ChevronDown className="w-3 h-3 text-current" />
              </button>
              
              <AnimatePresence>
                {openDropdown === "about" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 4, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-44 bg-neutral-950 border border-neutral-800 rounded-2xl p-2 shadow-2xl z-50 space-y-0.5"
                  >
                    {[
                      { label: "Our Story", id: "our-story" },
                      { label: "Team Squad", id: "team", action: () => { setActiveTab("Team"); setOpenDropdown(null); window.scrollTo({ top: 0, behavior: "smooth" }); } },
                      { label: "Why Us", id: "why-us" }
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (item.action) {
                            item.action();
                          } else {
                            handleNavigateToSubPage(item.id, item.label);
                          }
                        }}
                        className="w-full text-left px-3 py-2 text-[10px] font-sans uppercase tracking-wider text-nowrap rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Resources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown("resources")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveTab("Blog");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`relative px-3.5 py-1.5 text-[11px] font-sans uppercase tracking-widest rounded-full cursor-pointer select-none transition-all duration-200 flex items-center space-x-1 ${
                  activeTab === "Blog" 
                    ? "bg-[#F5F5F5] text-[#080808] font-semibold shadow-sm" 
                    : "text-neutral-400 hover:text-[#F5F5F5] font-light"
                }`}
              >
                <span>Resources</span>
                <ChevronDown className="w-3 h-3 text-current" />
              </button>
              
              <AnimatePresence>
                {openDropdown === "resources" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 4, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-44 bg-neutral-950 border border-neutral-850 rounded-2xl p-2 shadow-2xl z-50 space-y-0.5"
                  >
                    {[
                      { label: "Insights Blog", id: "blog-link", action: () => { setActiveTab("Blog"); setOpenDropdown(null); } },
                      { label: "Free Tools", id: "free-tools" },
                      { label: "FAQs Portal", id: "faqs", action: () => { setOpenDropdown(null); handleScrollToScheduler(); } }
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (item.action) {
                            item.action();
                          } else {
                            handleNavigateToSubPage(item.id, item.label);
                          }
                        }}
                        className="w-full text-left px-3 py-2 text-[10px] font-sans uppercase tracking-wider text-nowrap rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        {item.label} {item.id === "free-tools" && <span className="text-[8px] bg-emerald-500 text-white px-1 rounded ml-1">NEW</span>}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 5. Contact Page Link (Merged) */}
            <button
              type="button"
              onClick={() => {
                setActiveTab("Contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`relative px-3.5 py-1.5 text-[11px] font-sans uppercase tracking-widest rounded-full cursor-pointer select-none transition-all duration-200 flex items-center ${
                activeTab === "Contact" 
                  ? "bg-[#F5F5F5] text-[#080808] font-bold shadow-sm" 
                  : "text-neutral-400 hover:text-[#F5F5F5] font-light"
              }`}
            >
              <span>Contact</span>
            </button>

          </nav>

          {/* Capitalize Action: Get Free Audit → */}
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => handleNavigateToSubPage("free-tools", "Free Tools")}
              className="inline-flex items-center justify-center space-x-1.5 bg-[#F5F5F5] text-[#080808] font-sans font-bold text-[10px] sm:text-xs uppercase tracking-wider px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-lg hover:bg-white active:scale-95 transition-all select-none cursor-pointer border border-neutral-250"
            >
              <span>Get Free Audit →</span>
            </button>
            
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setMobileServicesOpen(false);
                setMobileWorkOpen(false);
                setMobileAboutOpen(false);
                setMobileResourcesOpen(false);
                setMobileContactOpen(false);
              }}
              className="md:hidden p-1.5 bg-white/10 border border-white/10 rounded-full text-white cursor-pointer hover:bg-white/20"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Floating Mobile Dropdown Menu Container (Highly robust accordions mapping all items!) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 6, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              className="absolute left-0 right-0 top-full bg-neutral-950/95 backdrop-blur-xl border border-neutral-800 p-5 mt-2 rounded-2xl shadow-2xl md:hidden space-y-3 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex flex-col space-y-1">
                
                {/* Mobile: Services Accordion */}
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full px-3 py-2 text-left text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl transition-all flex items-center justify-between"
                  >
                    <span>Services</span>
                    <span className="text-xs">{mobileServicesOpen ? "▴" : "▾"}</span>
                  </button>
                  {mobileServicesOpen && (
                    <div className="pl-5 pr-2 py-1 space-y-3 bg-white/5 rounded-xl border border-white/5">
                      {Object.entries(servicesHierarchy).map(([category, items]) => (
                        <div key={category} className="space-y-1">
                          <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-500 block uppercase pt-1">
                            {category}
                          </span>
                          <div className="grid grid-cols-1 gap-1">
                            {items.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigateToSubPage(item.id, item.title)}
                                className="text-left text-xs text-neutral-400 hover:text-white py-1 block truncate"
                              >
                                {item.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile: Work Accordion */}
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setMobileWorkOpen(!mobileWorkOpen)}
                    className="w-full px-3 py-2 text-left text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl transition-all flex items-center justify-between"
                  >
                    <span>Work</span>
                    <span className="text-xs">{mobileWorkOpen ? "▴" : "▾"}</span>
                  </button>
                  {mobileWorkOpen && (
                    <div className="pl-5 py-1 flex flex-col space-y-1">
                      {[
                        { label: "Case Studies", id: "case-studies" },
                        { label: "Result/Portfolio", id: "results-portfolio" },
                        { label: "INDUSTRIES WE SERVE", id: "industries-we-serve" }
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleNavigateToSubPage(item.id, item.label)}
                          className="text-left py-1.5 text-xs text-neutral-400 hover:text-white"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile: About Accordion */}
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                    className="w-full px-3 py-2 text-left text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl transition-all flex items-center justify-between"
                  >
                    <span>About</span>
                    <span className="text-xs">{mobileAboutOpen ? "▴" : "▾"}</span>
                  </button>
                  {mobileAboutOpen && (
                    <div className="pl-5 py-1 flex flex-col space-y-1">
                      {[
                        { label: "Our Story", id: "our-story" },
                        { label: "Team Squad", id: "team" },
                        { label: "Why Us", id: "why-us" }
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            if (item.id === "team") {
                              setActiveTab("Team");
                              setMobileMenuOpen(false);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            } else {
                              handleNavigateToSubPage(item.id, item.label);
                            }
                          }}
                          className="text-left py-1.5 text-xs text-neutral-400 hover:text-white"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile: Resources Accordion */}
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                    className="w-full px-3 py-2 text-left text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl transition-all flex items-center justify-between"
                  >
                    <span>Resources</span>
                    <span className="text-xs">{mobileResourcesOpen ? "▴" : "▾"}</span>
                  </button>
                  {mobileResourcesOpen && (
                    <div className="pl-5 py-1 flex flex-col space-y-1">
                      {[
                        { label: "Insights Blog", id: "blog" },
                        { label: "Free Tools Check", id: "free-tools" },
                        { label: "FAQs", id: "faqs" }
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            if (item.id === "blog") {
                              setActiveTab("Blog");
                              setMobileMenuOpen(false);
                            } else if (item.id === "faqs") {
                              setMobileMenuOpen(false);
                              handleScrollToScheduler();
                            } else {
                              handleNavigateToSubPage(item.id, item.label);
                            }
                          }}
                          className="text-left py-1.5 text-xs text-neutral-400 hover:text-white"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile: Contact Page Tab (Merged) */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("Contact");
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`w-full px-3 py-2 text-left text-sm font-medium rounded-xl transition-all ${
                    activeTab === "Contact"
                      ? "bg-white/10 text-white font-bold"
                      : "text-neutral-405 hover:text-white"
                  }`}
                >
                  Contact
                </button>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Container */}
      <main className="space-y-14">
        <AnimatePresence mode="wait">
          {activeTab === "SubPage" ? (
            <motion.div
              key="subpage-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <DynamicSubPage 
                subPageId={subPageId} 
                subPageTitle={subPageTitle} 
                onOpenContact={() => setIsContactOpen(true)}
                onBack={() => {
                  setActiveTab("Home");
                }}
                onNavigateToSubpage={(id, title) => {
                  setSubPageId(id);
                  setSubPageTitle(title);
                  setActiveTab("SubPage");
                }}
              />
            </motion.div>
          ) : activeTab === "Projects" ? (

            <motion.div
              key="projects-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectsPage onOpenContact={() => setIsContactOpen(true)} />
            </motion.div>
          ) : activeTab === "Services" ? (
            <motion.div
              key="services-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <ServicesPage onOpenContact={() => setIsContactOpen(true)} />
            </motion.div>
          ) : activeTab === "About" ? (
            <motion.div
              key="about-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <AboutPage onOpenContact={() => setIsContactOpen(true)} />
            </motion.div>
          ) : activeTab === "Team" ? (
            <motion.div
              key="team-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <TeamPage onOpenContact={() => setIsContactOpen(true)} />
            </motion.div>
          ) : activeTab === "Blog" ? (
            <motion.div
              key="blog-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <BlogPage onOpenContact={() => setIsContactOpen(true)} />
            </motion.div>
          ) : activeTab === "Contact" ? (
            <motion.div
              key="contact-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <ContactPage />
            </motion.div>
          ) : (
            <motion.div
              key="main-home-views"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-10"
            >
              {/* Cinematic Full Width Hero Viewport Section */}
              <section className="hero-section relative">
                <KarbolHero onOpenContact={() => setIsContactOpen(true)} />
              </section>

              {/* High-fidelity Who We Are (About Us) Section */}
              <AboutUs 
                onOpenContact={() => setIsContactOpen(true)} 
                onNavigateToTeam={() => {
                  setActiveTab("Team");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />

              {/* Minimalist Design Creative Services Card Section of Main Services */}
              <CreativeServices onGetServices={() => setIsContactOpen(true)} />

              {/* Extra high-fidelity showcase detailing sections inspired by premium design metrics */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  
                  {/* Left Content column - 62% Increase Section */}
                  <div className="lg:col-span-4 bg-white border border-neutral-200/60 rounded-3xl p-6.5 sm:p-8 space-y-6 shadow-sm">
                    <div className="space-y-1">
                      <span className="text-[#080808] font-mono text-xs uppercase tracking-wider font-bold block">
                        Featured Case Metric
                      </span>
                      <h3 className="text-neutral-950 font-display text-2xl font-semibold tracking-tight">
                        The Stack Media Conversion Blueprint
                      </h3>
                    </div>

                    {/* Massive Bold Metric */}
                    <div className="space-y-1">
                      <span className="text-5xl sm:text-6xl font-display font-bold text-neutral-900 tracking-tighter">
                        62%
                      </span>
                      <p className="text-xs font-mono font-medium text-neutral-500 uppercase tracking-wider">
                        Increase in Qualified Acquisition Pipelines
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-[#f8f8f8] rounded-xl border border-neutral-150 space-y-1.5">
                        <p className="text-neutral-800 text-sm font-medium leading-normal">
                          "I was very impressed with the service received from Stack Media. Absolute strategic execution."
                        </p>
                        <p className="text-xs font-mono text-neutral-400">
                          — Marcus Thorne, VP of Marketing
                        </p>
                      </div>

                      <BrandButton
                        variant="arrow"
                        label="View full case studies"
                        onClick={() => {
                          setActiveTab("Projects");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-full justify-center"
                      />
                    </div>
                  </div>

                  {/* Right column - Curated Interactive Agency offerings */}
                  <div className="lg:col-span-8 bg-neutral-950 text-white rounded-3xl p-6.5 sm:p-8 flex flex-col justify-between space-y-6">
                    
                    <div className="space-y-2">
                      <span className="font-mono text-xs text-[#F5F5F5] uppercase tracking-widest font-bold">
                        Core capabilities
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                        Digital strategies built to scale your conversions.
                      </h3>
                    </div>

                    {/* Grid block of responsive offerings */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {serviceList.map((service, itemIdx) => (
                        <div
                          key={itemIdx}
                          onMouseEnter={() => setHoveredDemoService(itemIdx)}
                          onMouseLeave={() => setHoveredDemoService(null)}
                          className="p-4 rounded-xl border border-neutral-900 bg-neutral-900/40 hover:bg-neutral-900 transition-all duration-300 group cursor-pointer"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-sans font-medium text-sm text-neutral-200 group-hover:text-white transition-colors">
                              {service.title}
                            </h4>
                            <span className="text-[10px] font-sans font-semibold text-[#080808] bg-[#F5F5F5] px-2.5 py-0.5 rounded border border-neutral-200 shadow-sm">
                              {service.rate}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-500 group-hover:text-neutral-400 transition-colors leading-relaxed font-light">
                            {service.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Callout action row */}
                    <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-neutral-900 gap-4">
                      <span className="text-xs font-mono text-neutral-500">
                        Ready to test performance scaling models?
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsContactOpen(true)}
                        className="text-xs font-sans font-medium text-white hover:text-[#F5F5F5] transition-colors flex items-center space-x-1 cursor-pointer select-none"
                      >
                        <span>Build custom client roadmap</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                  </div>

                </div>

              </section>

              {/* Social Proof Strip containing ratings, reviews, and platform verifications */}
              <SocialProofStrip />

              {/* Process Section containing animated growth steps */}
              <ProcessSection />

              {/* Brands Like Yours custom niche sector dashboard */}
              <BrandsLikeYours />

              {/* Video Backed Call to Action Banner Section */}
              <VideoCTA onOpenContact={() => setIsContactOpen(true)} />

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Interactive Drawer Portal */}
      <CustomerSuccessDrawer
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Exquisite Grid Footer precisely matched to visual reference */}
      <footer className="bg-zinc-100 text-[#0d0d0d] pt-20 pb-12 border-t border-zinc-200 select-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-16">
          
          {/* Big "TELL US YOUR NEW IDEAS" trigger header */}
          <div className="border-b border-zinc-300 pb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 cursor-pointer group" onClick={() => setIsContactOpen(true)}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight uppercase text-neutral-900 group-hover:translate-x-2 transition-transform duration-300">
              Tell us your new ideas
            </h2>
            <div className="w-14 h-14 rounded-full bg-neutral-950 flex items-center justify-center text-white shrink-0 group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {/* Column 1 - Brand Identity info */}
            <div className="space-y-4">
              <div className="flex items-center">
                <StackMediaLogo className="h-6.5 text-[#0d0d0d]" />
              </div>
              <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light max-w-xs">
                Optimize your success with our ROI-driven digital marketing agency. We build bespoke Conversion Engines.
              </p>
            </div>

            {/* Column 2 - Links */}
            <div className="space-y-4 text-xs">
              <h4 className="font-sans font-bold text-zinc-400 tracking-wider uppercase text-[10px]">Links</h4>
              <ul className="space-y-2.5 font-medium">
                <li>
                  <button onClick={() => { setActiveTab("Home"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-zinc-600 hover:text-black hover:underline cursor-pointer">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab("About"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-zinc-600 hover:text-black hover:underline cursor-pointer">
                    About
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab("Services"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-zinc-600 hover:text-black hover:underline cursor-pointer">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab("Projects"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-zinc-600 hover:text-black hover:underline cursor-pointer">
                    Projects
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3 - Support */}
            <div className="space-y-4 text-xs">
              <h4 className="font-sans font-bold text-zinc-400 tracking-wider uppercase text-[10px]">Support</h4>
              <ul className="space-y-2.5 font-medium text-zinc-600">
                <li>
                  <button onClick={() => setIsContactOpen(true)} className="hover:text-black hover:underline cursor-pointer">
                    Contact
                  </button>
                </li>
                <li>
                  <button onClick={handleScrollToScheduler} className="hover:text-black hover:underline cursor-pointer">
                    Book a Call
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab("Blog"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-black hover:underline cursor-pointer">
                    Blog
                  </button>
                </li>
                <li>
                  <span className="text-zinc-300 cursor-not-allowed">Careers</span>
                </li>
              </ul>
            </div>

            {/* Column 4 - Social Media */}
            <div className="space-y-4 text-xs">
              <h4 className="font-sans font-bold text-zinc-400 tracking-wider uppercase text-[10px]">Social Media</h4>
              <ul className="space-y-2.5 font-medium text-zinc-600">
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-black hover:underline">Instagram</a>
                </li>
                <li>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-black hover:underline">Twitter</a>
                </li>
                <li>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-black hover:underline">Facebook</a>
                </li>
                <li>
                  <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="hover:text-black hover:underline">Behance</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom attribution metarow */}
          <div className="pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-400 font-sans gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>001 265 847 483</span>
              <span>·</span>
              <a href="mailto:say_hi@compose.com" className="hover:text-zinc-800">say_hi@compose.com</a>
              <span>·</span>
              <span>23 Artist Avenue, Suite 456, Imaginopolis, 98765, Wonderland</span>
            </div>
            <div>
              &copy; {new Date().getFullYear()} All rights reserved. Made with &hearts; for Compose Digital templates.
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
